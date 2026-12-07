// Tab 5: Local Git Status, TypeScript + Vite Build Verification Gate, and One-Click Vercel Publish Center.
import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  GitBranch,
  GitCommitHorizontal,
  Play,
  RefreshCw,
  Rocket,
  Terminal,
  XCircle,
} from 'lucide-react';
import { usePortfolioConfig } from '../../context/PortfolioConfigContext';
import {
  GitStatusResponse,
  StudioExecStep,
  fetchGitStatus,
  runGitPublish,
  runVerifyBuild,
} from './studioApi';

interface GitPublishTabProps {
  isAr: boolean;
}

const COMMIT_PRESETS = [
  'feat(portfolio): update showcase projects & Rule-of-3 lens configuration',
  'content(projects): refine bilingual EN/AR case studies & screenshots',
  'chore(studio): sync portfolio-config.json & production assets',
];

export const GitPublishTab: React.FC<GitPublishTabProps> = ({ isAr }) => {
  const { isLocalDiskWritable, hasUnsavedLocalDraft, saveConfigToRepoDisk, showToast } =
    usePortfolioConfig();

  const [gitState, setGitState] = useState<GitStatusResponse | null>(null);
  const [isLoadingGit, setIsLoadingGit] = useState(false);

  const [isVerifyingBuild, setIsVerifyingBuild] = useState(false);
  const [buildResult, setBuildResult] = useState<{
    ok: boolean;
    steps: StudioExecStep[];
  } | null>(null);

  const [commitMessage, setCommitMessage] = useState(COMMIT_PRESETS[0]);
  const [pushOriginMirror, setPushOriginMirror] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<{
    ok: boolean;
    steps: StudioExecStep[];
  } | null>(null);

  const loadGitStatus = async () => {
    setIsLoadingGit(true);
    const res = await fetchGitStatus();
    setIsLoadingGit(false);
    setGitState(res);
  };

  useEffect(() => {
    if (isLocalDiskWritable) {
      loadGitStatus();
    }
  }, [isLocalDiskWritable]);

  const handleVerifyBuild = async () => {
    if (hasUnsavedLocalDraft) {
      await saveConfigToRepoDisk();
    }
    setIsVerifyingBuild(true);
    setBuildResult(null);
    const res = await runVerifyBuild();
    setIsVerifyingBuild(false);
    setBuildResult({ ok: res.ok, steps: res.steps });
    showToast(
      res.ok
        ? isAr
          ? 'نجح فحص TypeScript وبناء حزمة الإنتاج بنجاح!'
          : 'Typecheck & production build passed with zero errors!'
        : isAr
        ? 'فشل فحص البناء — راجع سجل المخرجات بالأسفل'
        : 'Build verification failed — inspect terminal log below',
      res.ok ? 'emerald' : 'cyan'
    );
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMsg = commitMessage.trim();
    if (trimmedMsg.length < 3) {
      showToast(
        isAr ? 'أدخل رسالة Commit واضحة (3 أحرف على الأقل)' : 'Enter a descriptive commit message',
        'cyan'
      );
      return;
    }

    if (hasUnsavedLocalDraft) {
      await saveConfigToRepoDisk();
    }

    setIsPublishing(true);
    setPublishResult(null);
    const res = await runGitPublish(trimmedMsg, pushOriginMirror);
    setIsPublishing(false);
    setPublishResult({ ok: res.ok, steps: res.steps });

    if (res.ok) {
      showToast(
        isAr
          ? 'تم الرفع إلى github main بنجاح — Vercel يحدّث الموقع الآن!'
          : 'Pushed to github main — Vercel deployment triggered!',
        'emerald'
      );
    } else {
      showToast(
        isAr
          ? `انتهى النشر بملاحظة/خطأ: ${res.error || 'راجع السجل'}`
          : `Publish reported an issue: ${res.error || 'inspect step logs'}`,
        'cyan'
      );
    }
    await loadGitStatus();
  };

  const renderStepsLog = (title: string, steps: StudioExecStep[], overallOk: boolean) => (
    <div className="rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden">
      <div className="px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>{title}</span>
        </div>
        <span
          className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
            overallOk
              ? 'bg-emerald-950/70 border border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/70 border border-rose-500/40 text-rose-300'
          }`}
        >
          {overallOk ? 'PASS' : 'FAIL'}
        </span>
      </div>

      <div dir="ltr" className="divide-y divide-zinc-800/80 text-left">
        {steps.map((st, idx) => (
          <div key={idx} className="p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                {st.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span className="text-xs font-semibold text-zinc-100">{st.step}</span>
                <span className="text-[11px] font-mono text-zinc-400 truncate">
                  $ {st.command}
                </span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-zinc-400 shrink-0">
                {st.durationMs} ms
              </span>
            </div>

            {(st.stdout || st.stderr) && (
              <pre className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800/90 font-mono text-[11px] text-zinc-300 overflow-x-auto whitespace-pre-wrap max-h-56 overflow-y-auto leading-relaxed">
                {[st.stdout, st.stderr].filter(Boolean).join('\n')}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-6 space-y-6 bg-zinc-950">
      {/* 1. Repository Telemetry & Changed Files */}
      <section className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <span>
                {isAr
                  ? 'حالة مستودع Git والملفات المتغيرة'
                  : 'Repository Working Tree & Remotes'}
              </span>
            </h2>
            {gitState && (
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-400">
                <span
                  dir="ltr"
                  className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 font-mono text-cyan-300"
                >
                  branch: {gitState.branch}
                </span>
                {gitState.lastCommit && (
                  <span dir="ltr" className="font-mono text-zinc-400 truncate max-w-md">
                    HEAD: {gitState.lastCommit}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={isLoadingGit || !isLocalDiskWritable}
            onClick={loadGitStatus}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-200 hover:border-zinc-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingGit ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث الحالة' : 'Refresh Git Status'}</span>
          </button>
        </div>

        {/* Remotes Pills */}
        {gitState && gitState.remotes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {gitState.remotes.map((r) => (
              <div
                key={r.name}
                dir="ltr"
                className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono flex items-center gap-2"
              >
                <span
                  className={
                    r.name === 'github'
                      ? 'text-emerald-400 font-semibold'
                      : 'text-cyan-300 font-semibold'
                  }
                >
                  {r.name}
                </span>
                <span className="text-zinc-400 truncate max-w-xs">{r.url}</span>
                {r.name === 'github' && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-[10px] text-emerald-300">
                    Vercel Auto-Deploy
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Changed Files List */}
        <div className="rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden">
          <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-200">
              {isAr ? 'الملفات المعدّلة / الجديدة' : 'Changed & Untracked Files'}
            </span>
            <span className="font-mono tabular-nums text-zinc-400">
              {gitState ? `${gitState.files.length} file(s)` : '—'}
            </span>
          </div>

          {!gitState || gitState.files.length === 0 ? (
            <div className="p-6 text-center text-xs text-zinc-400">
              {isAr
                ? 'شجرة العمل نظيفة تماماً — لا توجد تعديلات غير مرفوعة.'
                : 'Working tree is clean — no uncommitted changes.'}
            </div>
          ) : (
            <div
              dir="ltr"
              className="max-h-60 overflow-y-auto divide-y divide-zinc-800/60 text-left"
            >
              {gitState.files.map((f, idx) => (
                <div
                  key={`${f.path}-${idx}`}
                  className="px-4 py-2 flex items-center justify-between gap-3 text-xs font-mono"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-7 text-center px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                        f.untracked
                          ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/30'
                          : f.code.includes('D')
                          ? 'bg-rose-950/60 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {f.code}
                    </span>
                    <span className="text-zinc-200 truncate">{f.path}</span>
                  </div>
                  {f.staged && (
                    <span className="text-[10px] text-emerald-400 shrink-0">staged</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Pre-Flight Static & Production Build Verification */}
      <section className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-zinc-100">
              {isAr
                ? 'بوابة التحقق من البناء قبل النشر (tsc --noEmit + vite build)'
                : 'Pre-Flight Build Gate (tsc --noEmit + vite build)'}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {isAr
                ? 'تأكد من خلو جميع ملفات TypeScript وJSON من أي خطأ قبل الرفع إلى Vercel.'
                : 'Verify TypeScript types and production bundle compilation before pushing to Vercel.'}
            </p>
          </div>

          <button
            type="button"
            disabled={isVerifyingBuild || !isLocalDiskWritable}
            onClick={handleVerifyBuild}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              {isVerifyingBuild
                ? isAr
                  ? 'جاري فحص البناء...'
                  : 'Running tsc + vite build...'
                : isAr
                ? 'تشغيل فحص البناء الآن'
                : 'Run Build Check (tsc + vite build)'}
            </span>
          </button>
        </div>

        {buildResult &&
          renderStepsLog(
            isAr ? 'تقرير فحص البناء' : 'Build Verification Output',
            buildResult.steps,
            buildResult.ok
          )}
      </section>

      {/* 3. One-Click Git Commit & Vercel Push */}
      <section className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-emerald-400" />
            <span>
              {isAr
                ? 'النشر المباشر إلى GitHub & Vercel (mustafa-ashraf.com)'
                : 'One-Click Commit & Push to Vercel (github main)'}
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            {isAr
              ? 'يُنفذ git add للملفات المعتمدة (project-data, public, src, index.html) ثم git commit ثم git push إلى github main.'
              : 'Stages portfolio directories safely via execFile (no shell interpolation), commits, and pushes to github main (+ origin mirror).'}
          </p>
        </div>

        <form onSubmit={handlePublish} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-300 mb-1.5">
              {isAr ? 'رسالة التحديث (Commit Message)' : 'Commit Message'}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <GitCommitHorizontal className="w-4 h-4 text-zinc-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  dir="ltr"
                  type="text"
                  required
                  maxLength={240}
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder="feat(portfolio): ..."
                  className="w-full min-h-[40px] ps-9 pe-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100 focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-2">
              {COMMIT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCommitMessage(preset)}
                  dir="ltr"
                  className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 hover:border-zinc-700 font-mono text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={pushOriginMirror}
                onChange={(e) => setPushOriginMirror(e.target.checked)}
                className="w-4 h-4 accent-emerald-400"
              />
              <span>
                {isAr
                  ? 'مزامنة الرفع أيضاً مع ريموت النسخة الاحتياطية (origin main)'
                  : 'Also push mirror to secondary remote (origin main)'}
              </span>
            </label>

            <button
              type="submit"
              disabled={isPublishing || !isLocalDiskWritable}
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <Rocket className="w-4 h-4" />
              <span>
                {isPublishing
                  ? isAr
                    ? 'جاري الرفع والنشر إلى Vercel...'
                    : 'Committing & Pushing to Vercel...'
                  : isAr
                  ? 'Commit & Push إلى Vercel الآن'
                  : 'Commit & Push to Vercel (github main)'}
              </span>
            </button>
          </div>
        </form>

        {publishResult &&
          renderStepsLog(
            isAr ? 'سجل خطوات النشر إلى Git / Vercel' : 'Git Publish Execution Log',
            publishResult.steps,
            publishResult.ok
          )}
      </section>
    </div>
  );
};
