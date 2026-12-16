// Vite configuration with local-only Studio disk, media, build-check, and Git publish middleware.
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { execFile } from 'child_process';
import type { IncomingMessage, ServerResponse } from 'http';

const SAFE_SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,78}[a-z0-9])?$/;
const SAFE_ASSET_FILENAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,118}\.(webp|png|jpg|jpeg|gif|avif|svg|mp4|webm)$/i;
const DATA_URL_RE =
  /^data:(image\/(?:webp|png|jpeg|jpg|gif|avif|svg\+xml)|video\/(?:mp4|webm));base64,([A-Za-z0-9+/=\s]+)$/;

const MAX_JSON_BODY_BYTES = 1_048_576; // 1 MB for JSON config/project payloads
const MAX_ASSET_BODY_BYTES = 22_000_000; // ~22 MB base64 envelope -> up to 15 MB binary asset
const MAX_ASSET_BINARY_BYTES = 15 * 1024 * 1024; // 15 MB binary limit

interface ExecStepResult {
  step: string;
  command: string;
  ok: boolean;
  exitCode: number | null;
  durationMs: number;
  stdout: string;
  stderr: string;
}

function isStrictLocalRequest(req: IncomingMessage): boolean {
  const remoteAddress = req.socket?.remoteAddress || '';
  return (
    remoteAddress === '127.0.0.1' ||
    remoteAddress === '::1' ||
    remoteAddress === '::ffff:127.0.0.1'
  );
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function isLoopbackOriginUrl(rawUrl: string | undefined): boolean {
  if (!rawUrl) return true;
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '::1' ||
      parsed.hostname === '[::1]'
    );
  } catch {
    return false;
  }
}

function requireStudioAuth(req: IncomingMessage, res: ServerResponse): boolean {
  if (!isStrictLocalRequest(req)) {
    sendJson(res, 403, { ok: false, error: 'Forbidden: Local loopback interface required' });
    return false;
  }
  const originHeader = typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
  const refererHeader = typeof req.headers.referer === 'string' ? req.headers.referer : undefined;
  if (!isLoopbackOriginUrl(originHeader) || !isLoopbackOriginUrl(refererHeader)) {
    sendJson(res, 403, { ok: false, error: 'Forbidden: Non-local browser origin rejected' });
    return false;
  }
  if (req.headers['x-portfolio-studio'] !== '1') {
    sendJson(res, 403, { ok: false, error: 'Forbidden: X-Portfolio-Studio header required' });
    return false;
  }
  return true;
}

function readJsonBody<T = Record<string, unknown>>(
  req: IncomingMessage,
  res: ServerResponse,
  maxBytes: number
): Promise<T | null> {
  return new Promise((resolve) => {
    let rawBody = '';
    let byteCount = 0;
    let aborted = false;

    req.on('data', (chunk: Buffer | string) => {
      if (aborted) return;
      const bufLen = Buffer.isBuffer(chunk) ? chunk.byteLength : Buffer.byteLength(chunk);
      byteCount += bufLen;
      if (byteCount > maxBytes) {
        aborted = true;
        sendJson(res, 413, {
          ok: false,
          error: `Payload exceeds maximum allowed size (${Math.round(maxBytes / 1024)} KB)`,
        });
        req.destroy();
        resolve(null);
        return;
      }
      rawBody += chunk.toString();
    });

    req.on('end', () => {
      if (aborted) return;
      try {
        const parsed = JSON.parse(rawBody || '{}') as T;
        resolve(parsed);
      } catch (err) {
        sendJson(res, 400, { ok: false, error: `Invalid JSON body: ${String(err)}` });
        resolve(null);
      }
    });

    req.on('error', (err) => {
      if (!aborted) {
        aborted = true;
        sendJson(res, 400, { ok: false, error: `Stream error: ${String(err)}` });
        resolve(null);
      }
    });
  });
}

function assertInsideDirectory(baseDir: string, targetPath: string): void {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  const rel = path.relative(resolvedBase, resolvedTarget);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error('Security Error: Path traversal outside allowed directory');
  }
}

function runProcessSafe(
  step: string,
  executable: string,
  args: string[],
  cwd: string,
  timeoutMs = 120_000
): Promise<ExecStepResult> {
  const started = Date.now();
  const displayCmd = [path.basename(executable), ...args].join(' ');
  return new Promise((resolve) => {
    execFile(
      executable,
      args,
      {
        cwd,
        timeout: timeoutMs,
        maxBuffer: 8 * 1024 * 1024,
        windowsHide: true,
        shell: false,
      },
      (error, stdout, stderr) => {
        const durationMs = Date.now() - started;
        if (!error) {
          resolve({
            step,
            command: displayCmd,
            ok: true,
            exitCode: 0,
            durationMs,
            stdout: String(stdout || '').replace(/[\r\n]+$/, ''),
            stderr: String(stderr || '').replace(/[\r\n]+$/, ''),
          });
          return;
        }
        const errWithCode = error as Error & { code?: number | string };
        resolve({
          step,
          command: displayCmd,
          ok: false,
          exitCode: typeof errWithCode.code === 'number' ? errWithCode.code : 1,
          durationMs,
          stdout: String(stdout || '').replace(/[\r\n]+$/, ''),
          stderr: String(stderr || error.message || '').replace(/[\r\n]+$/, ''),
        });
      }
    );
  });
}

function portfolioStudioDiskPlugin(): Plugin {
  const rootDir = __dirname;
  const projectDataDir = path.resolve(rootDir, 'project-data');
  const publicAssetsProjectsDir = path.resolve(rootDir, 'public', 'assets', '03_projects');
  const trashDir = path.resolve(rootDir, 'node_modules', '.cache', 'portfolio-studio-trash');
  const portfolioConfigPath = path.resolve(rootDir, 'public', 'portfolio-config.json');

  return {
    name: 'portfolio-studio-local-backend',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url || '';
        const pathname = rawUrl.split('?')[0];

        if (!pathname.startsWith('/__studio/')) {
          next();
          return;
        }

        // 1. GET /__studio/ping (loopback check)
        if (pathname === '/__studio/ping') {
          if (req.method !== 'GET') {
            sendJson(res, 405, { ok: false, error: 'Method not allowed' });
            return;
          }
          if (!isStrictLocalRequest(req)) {
            sendJson(res, 403, { ok: false, writable: false, error: 'Loopback required' });
            return;
          }
          sendJson(res, 200, { writable: true, mode: 'local-dev' });
          return;
        }

        // All other /__studio/* routes strictly require loopback + X-Portfolio-Studio: 1 header
        if (!requireStudioAuth(req, res)) {
          return;
        }

        // 2. GET /__studio/projects -> reads all project-data/*.json files from disk
        if (pathname === '/__studio/projects' && req.method === 'GET') {
          try {
            if (!fs.existsSync(projectDataDir)) {
              sendJson(res, 200, { ok: true, projects: [] });
              return;
            }
            const files = fs
              .readdirSync(projectDataDir)
              .filter((f) => f.endsWith('.json'))
              .sort();

            const projects: Record<string, unknown>[] = [];
            for (const file of files) {
              const filePath = path.resolve(projectDataDir, file);
              assertInsideDirectory(projectDataDir, filePath);
              const content = fs.readFileSync(filePath, 'utf-8');
              const parsed = JSON.parse(content) as Record<string, unknown>;
              projects.push(parsed);
            }

            projects.sort((a, b) => {
              const pa = typeof a.priority === 'number' ? a.priority : 999;
              const pb = typeof b.priority === 'number' ? b.priority : 999;
              if (pa !== pb) return pa - pb;
              return String(a.slug || a.id || '').localeCompare(String(b.slug || b.id || ''));
            });

            sendJson(res, 200, { ok: true, projects });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 3. POST /__studio/projects/save -> validates slug & writes project-data/<slug>.json
        if (pathname === '/__studio/projects/save' && req.method === 'POST') {
          const body = await readJsonBody<{
            slug?: string;
            previousSlug?: string;
            project?: Record<string, unknown>;
          }>(req, res, MAX_JSON_BODY_BYTES);
          if (!body) return;

          const projectObj = (body.project || body) as Record<string, unknown>;
          const slug = String(body.slug || projectObj.slug || projectObj.id || '')
            .trim()
            .toLowerCase();

          if (!SAFE_SLUG_RE.test(slug)) {
            sendJson(res, 400, {
              ok: false,
              error: 'Invalid project slug. Use lowercase letters, numbers, and hyphens only (^[a-z0-9-]+$).',
            });
            return;
          }

          try {
            fs.mkdirSync(projectDataDir, { recursive: true });
            const targetFile = path.resolve(projectDataDir, `${slug}.json`);
            assertInsideDirectory(projectDataDir, targetFile);

            const normalizedProject = {
              ...projectObj,
              id: slug,
              slug,
            };
            delete (normalizedProject as Record<string, unknown>).previousSlug;

            fs.writeFileSync(
              targetFile,
              JSON.stringify(normalizedProject, null, 2) + '\n',
              'utf-8'
            );

            // If slug was renamed, safely archive previous file
            if (
              body.previousSlug &&
              body.previousSlug !== slug &&
              SAFE_SLUG_RE.test(body.previousSlug)
            ) {
              const oldFile = path.resolve(projectDataDir, `${body.previousSlug}.json`);
              assertInsideDirectory(projectDataDir, oldFile);
              if (fs.existsSync(oldFile)) {
                fs.mkdirSync(trashDir, { recursive: true });
                const backupFile = path.resolve(
                  trashDir,
                  `${body.previousSlug}-renamed-${Date.now()}.json`
                );
                fs.copyFileSync(oldFile, backupFile);
                fs.unlinkSync(oldFile);
              }
            }

            sendJson(res, 200, {
              ok: true,
              slug,
              savedPath: `project-data/${slug}.json`,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 4. POST /__studio/projects/delete -> moves project-data/<slug>.json to untracked cache backup
        if (pathname === '/__studio/projects/delete' && req.method === 'POST') {
          const body = await readJsonBody<{ slug?: string }>(req, res, MAX_JSON_BODY_BYTES);
          if (!body) return;

          const slug = String(body.slug || '').trim().toLowerCase();
          if (!SAFE_SLUG_RE.test(slug)) {
            sendJson(res, 400, { ok: false, error: 'Invalid project slug format.' });
            return;
          }

          try {
            const targetFile = path.resolve(projectDataDir, `${slug}.json`);
            assertInsideDirectory(projectDataDir, targetFile);

            if (!fs.existsSync(targetFile)) {
              sendJson(res, 404, { ok: false, error: `Project file project-data/${slug}.json not found.` });
              return;
            }

            fs.mkdirSync(trashDir, { recursive: true });
            const backupFile = path.resolve(trashDir, `${slug}-${Date.now()}.json`);
            fs.copyFileSync(targetFile, backupFile);
            fs.unlinkSync(targetFile);

            sendJson(res, 200, {
              ok: true,
              deletedSlug: slug,
              backupCreated: true,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 5. POST /__studio/upload-asset -> writes binary image/video to public/assets/03_projects/<slug>/<filename>
        if (pathname === '/__studio/upload-asset' && req.method === 'POST') {
          const body = await readJsonBody<{
            slug?: string;
            filename?: string;
            dataUrl?: string;
          }>(req, res, MAX_ASSET_BODY_BYTES);
          if (!body) return;

          const slug = String(body.slug || '').trim().toLowerCase();
          if (!SAFE_SLUG_RE.test(slug)) {
            sendJson(res, 400, { ok: false, error: 'Invalid project slug.' });
            return;
          }

          const rawFilename = path.basename(String(body.filename || '').trim()).replace(/\s+/g, '-');
          if (!SAFE_ASSET_FILENAME_RE.test(rawFilename) || rawFilename.includes('..')) {
            sendJson(res, 400, {
              ok: false,
              error:
                'Invalid asset filename. Allowed extensions: .webp, .png, .jpg, .jpeg, .gif, .avif, .svg, .mp4, .webm.',
            });
            return;
          }

          const dataUrl = String(body.dataUrl || '');
          const match = DATA_URL_RE.exec(dataUrl);
          if (!match) {
            sendJson(res, 400, {
              ok: false,
              error: 'Invalid dataUrl payload. Expected base64-encoded image or video data URL.',
            });
            return;
          }

          try {
            const binaryBuffer = Buffer.from(match[2], 'base64');
            if (binaryBuffer.byteLength === 0 || binaryBuffer.byteLength > MAX_ASSET_BINARY_BYTES) {
              sendJson(res, 413, {
                ok: false,
                error: 'Asset binary size must be between 1 byte and 15 MB.',
              });
              return;
            }

            const slugAssetDir = path.resolve(publicAssetsProjectsDir, slug);
            assertInsideDirectory(publicAssetsProjectsDir, slugAssetDir);
            fs.mkdirSync(slugAssetDir, { recursive: true });

            const targetAssetPath = path.resolve(slugAssetDir, rawFilename);
            assertInsideDirectory(slugAssetDir, targetAssetPath);
            fs.writeFileSync(targetAssetPath, binaryBuffer);

            const publicUrl = `/assets/03_projects/${slug}/${rawFilename}`;
            sendJson(res, 200, {
              ok: true,
              url: publicUrl,
              bytes: binaryBuffer.byteLength,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 6. POST /__studio/save -> writes public/portfolio-config.json
        if (pathname === '/__studio/save' && req.method === 'POST') {
          const parsed = await readJsonBody<Record<string, unknown>>(req, res, MAX_JSON_BODY_BYTES);
          if (!parsed) return;

          try {
            fs.writeFileSync(
              portfolioConfigPath,
              JSON.stringify(parsed, null, 2) + '\n',
              'utf-8'
            );
            sendJson(res, 200, { ok: true, savedPath: 'public/portfolio-config.json' });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 7. GET /__studio/git-status -> inspects git status --porcelain, branch, remotes, last commit
        if (pathname === '/__studio/git-status' && req.method === 'GET') {
          try {
            const [statusRes, branchRes, remotesRes, logRes] = await Promise.all([
              runProcessSafe('status', 'git', ['status', '--porcelain=v1', '-uall'], rootDir, 15_000),
              runProcessSafe('branch', 'git', ['rev-parse', '--abbrev-ref', 'HEAD'], rootDir, 10_000),
              runProcessSafe('remotes', 'git', ['remote', '-v'], rootDir, 10_000),
              runProcessSafe('lastCommit', 'git', ['log', '-1', '--oneline'], rootDir, 10_000),
            ]);

            if (!statusRes.ok) {
              sendJson(res, 500, { ok: false, error: statusRes.stderr || 'git status failed' });
              return;
            }

            const files = statusRes.stdout
              .split(/\r?\n/)
              .filter(Boolean)
              .map((line) => {
                const code = line.slice(0, 2);
                const filePath = line.slice(3).trim();
                return {
                  code: code.trim() || 'M',
                  rawCode: code,
                  path: filePath,
                  untracked: code === '??',
                  staged: code[0] !== ' ' && code[0] !== '?',
                };
              });

            const remoteMap = new Map<string, string>();
            for (const line of remotesRes.stdout.split(/\r?\n/).filter(Boolean)) {
              const parts = line.split(/\s+/);
              if (parts[0] && parts[1] && line.includes('(push)')) {
                remoteMap.set(parts[0], parts[1]);
              }
            }

            sendJson(res, 200, {
              ok: true,
              branch: branchRes.stdout.trim() || 'main',
              lastCommit: logRes.stdout.trim() || '',
              remotes: Array.from(remoteMap.entries()).map(([name, url]) => ({ name, url })),
              files,
              clean: files.length === 0,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 8. POST /__studio/verify-build -> runs TypeScript check + Vite production build via Node execFile
        if (pathname === '/__studio/verify-build' && req.method === 'POST') {
          try {
            const tscBin = path.resolve(rootDir, 'node_modules', 'typescript', 'bin', 'tsc');
            const viteBin = path.resolve(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

            const steps: ExecStepResult[] = [];

            const typecheckStep = await runProcessSafe(
              'TypeScript Check (tsc --noEmit)',
              process.execPath,
              [tscBin, '--noEmit'],
              rootDir,
              90_000
            );
            steps.push(typecheckStep);

            if (typecheckStep.ok) {
              const buildStep = await runProcessSafe(
                'Production Bundle (vite build)',
                process.execPath,
                [viteBin, 'build'],
                rootDir,
                120_000
              );
              steps.push(buildStep);
            }

            const allPassed = steps.every((s) => s.ok);
            sendJson(res, 200, {
              ok: allPassed,
              steps,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        // 9. POST /__studio/git-publish -> stages clean paths, commits with execFile, pushes github main (+ origin main)
        if (pathname === '/__studio/git-publish' && req.method === 'POST') {
          const body = await readJsonBody<{
            commitMessage?: string;
            pushOrigin?: boolean;
          }>(req, res, MAX_JSON_BODY_BYTES);
          if (!body) return;

          const commitMessage = String(body.commitMessage || '')
            .replace(/\0/g, '')
            .trim();

          if (commitMessage.length < 3 || commitMessage.length > 240) {
            sendJson(res, 400, {
              ok: false,
              error: 'Commit message must be between 3 and 240 characters.',
            });
            return;
          }

          try {
            const steps: ExecStepResult[] = [];
            const stageTargets = ['project-data', 'public', 'src', 'index.html', 'vercel.json', 'vite.config.ts'].filter(
              (relPath) => fs.existsSync(path.resolve(rootDir, relPath))
            );

            const addStep = await runProcessSafe(
              'Stage Portfolio Files',
              'git',
              ['add', '--', ...stageTargets],
              rootDir,
              30_000
            );
            steps.push(addStep);
            if (!addStep.ok) {
              sendJson(res, 200, { ok: false, steps });
              return;
            }

            // Check if staged changes exist before committing
            const diffCached = await runProcessSafe(
              'Inspect Staged Diff',
              'git',
              ['diff', '--cached', '--name-status'],
              rootDir,
              15_000
            );
            steps.push(diffCached);

            if (diffCached.stdout.length > 0) {
              const commitStep = await runProcessSafe(
                'Git Commit',
                'git',
                ['commit', '-m', commitMessage],
                rootDir,
                30_000
              );
              steps.push(commitStep);
              if (!commitStep.ok) {
                sendJson(res, 200, { ok: false, steps });
                return;
              }
            }

            // Push to primary Vercel remote: github main
            const pushGithubStep = await runProcessSafe(
              'Push to Vercel Remote (github main)',
              'git',
              ['push', 'github', 'main'],
              rootDir,
              90_000
            );
            steps.push(pushGithubStep);

            // Push to secondary mirror remote: origin main (if configured and enabled)
            if (body.pushOrigin !== false) {
              const remotesCheck = await runProcessSafe('Check Remotes', 'git', ['remote'], rootDir, 10_000);
              const remoteNames = remotesCheck.stdout.split(/\r?\n/).map((s) => s.trim());
              if (remoteNames.includes('origin')) {
                const pushOriginStep = await runProcessSafe(
                  'Push to Mirror Remote (origin main)',
                  'git',
                  ['push', 'origin', 'main'],
                  rootDir,
                  90_000
                );
                steps.push(pushOriginStep);
              }
            }

            sendJson(res, 200, {
              ok: pushGithubStep.ok,
              steps,
            });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: String(err) });
          }
          return;
        }

        sendJson(res, 404, { ok: false, error: `Unknown Studio endpoint: ${pathname}` });
      });
    },
  };
}

export default defineConfig({
  base: '/',
  appType: 'spa',
  plugins: [react(), portfolioStudioDiskPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
