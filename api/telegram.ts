interface RequestLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
}

interface ResponseLike {
  status: (code: number) => ResponseLike;
  json: (body: unknown) => unknown;
}

const MAX_BODY_CHARS = 12_000;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 160;
const MAX_PROJECT_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 4_000;
const WINDOW_MS = 15_000;
const MAX_REQUESTS_PER_IP = 5;
const MAX_TRACKED_IPS = 500;
const UPSTREAM_TIMEOUT_MS = 8_000;

const rateLimitByIp = new Map<string, number[]>();

export function escapeHtmlServer(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveClientIp(req: RequestLike): string {
  const xff = req.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  if (Array.isArray(xff) && xff[0]) {
    return xff[0].split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isIpRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitByIp.get(ip) || [];
  const recent = existing.filter((ts) => now - ts <= WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_IP) {
    rateLimitByIp.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitByIp.set(ip, recent);

  if (rateLimitByIp.size > MAX_TRACKED_IPS) {
    const oldestKey = rateLimitByIp.keys().next().value;
    if (oldestKey) rateLimitByIp.delete(oldestKey);
  }
  return false;
}

export function resetRateLimiterForTests(): void {
  rateLimitByIp.clear();
}

const ALLOWED_HIGH_INTENT_SIGNALS = new Set([
  'Resume Download',
  'Copy Email',
  'WhatsApp Click',
  'Gmail Click',
]);

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const originHeader = req.headers?.origin;
  if (typeof originHeader === 'string' && originHeader.trim()) {
    try {
      const originHost = new URL(originHeader).hostname;
      if (!originHost) {
        return res.status(403).json({ success: false, message: 'Forbidden origin' });
      }
    } catch {
      return res.status(403).json({ success: false, message: 'Invalid origin' });
    }
  }

  const clientIp = resolveClientIp(req);
  if (isIpRateLimited(clientIp)) {
    return res.status(429).json({ success: false, message: 'Too many requests. Please try again shortly.' });
  }

  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
  }

  const serializedSize = JSON.stringify(req.body).length;
  if (serializedSize > MAX_BODY_CHARS) {
    return res.status(413).json({ success: false, message: 'Payload too large' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ success: false, message: 'Telegram integration is not configured' });
  }

  const body = req.body as {
    kind?: unknown;
    event?: unknown;
    details?: unknown;
    _hp?: unknown;
    name?: unknown;
    email?: unknown;
    projectType?: unknown;
    message?: unknown;
  };

  // Silent Honeypot trap against automated form bots
  if (typeof body._hp === 'string' && body._hp.trim().length > 0) {
    return res.status(200).json({ success: true, chatIdFound: true });
  }

  const isSignalMode = body.kind === 'signal';
  const cairoTime = new Date().toLocaleString('en-US', {
    timeZone: 'Africa/Cairo',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  let safeTelegramHtml = '';

  if (isSignalMode) {
    const signalEvent = typeof body.event === 'string' ? body.event.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim().slice(0, 240) : '';
    if (!ALLOWED_HIGH_INTENT_SIGNALS.has(signalEvent)) {
      return res.status(400).json({ success: false, message: 'Unknown signal event' });
    }
    safeTelegramHtml =
      `📡 <b>Portfolio Intent Signal</b>\n` +
      `• <b>Action:</b> ${escapeHtmlServer(signalEvent)}\n` +
      (details ? `• <b>Context:</b> ${escapeHtmlServer(details)}\n` : '') +
      `🕒 <i>${escapeHtmlServer(cairoTime)} (Cairo Time)</i>`;
  } else {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const projectType =
      typeof body.projectType === 'string' && body.projectType.trim()
        ? body.projectType.trim()
        : 'General Engineering Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message || message.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({ success: false, message: 'Invalid message length' });
    }

    // Structured inquiry validation when structured fields are supplied
    const hasStructuredFields = Boolean(name || email);
    if (hasStructuredFields) {
      if (
        !name ||
        name.length > MAX_NAME_LENGTH ||
        !email ||
        email.length > MAX_EMAIL_LENGTH ||
        !email.includes('@') ||
        projectType.length > MAX_PROJECT_LENGTH
      ) {
        return res.status(400).json({ success: false, message: 'Invalid inquiry fields' });
      }
    }

    // Always escape user-controlled fields server-side before sending with parse_mode: 'HTML'
    safeTelegramHtml = hasStructuredFields
      ? `🚀 <b>New Portfolio Engineering Inquiry</b>\n\n` +
        `👤 <b>Name:</b> ${escapeHtmlServer(name)}\n` +
        `📧 <b>Email:</b> ${escapeHtmlServer(email)}\n` +
        `📌 <b>Project:</b> ${escapeHtmlServer(projectType)}\n\n` +
        `📝 <b>Requirements / Scope:</b>\n${escapeHtmlServer(message)}\n\n` +
        `🕒 <i>Submitted: ${escapeHtmlServer(cairoTime)} (Cairo Time)</i>`
      : `🚀 <b>Portfolio Inquiry</b>\n\n${escapeHtmlServer(message)}\n\n🕒 <i>${escapeHtmlServer(cairoTime)}</i>`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        chat_id: chatId,
        text: safeTelegramHtml,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        disable_notification: isSignalMode,
      }),
    });

    const result = (await telegramResponse.json().catch(() => null)) as { ok?: boolean } | null;
    const ok = Boolean(telegramResponse.ok && result?.ok);

    return res.status(ok ? 200 : 502).json({
      success: ok,
      chatIdFound: true,
    });
  } catch (error) {
    const isAbort = error instanceof Error && error.name === 'AbortError';
    console.error('Telegram API error:', isAbort ? 'Upstream timeout' : error);
    return res.status(isAbort ? 504 : 502).json({ success: false, chatIdFound: true });
  } finally {
    clearTimeout(timeoutId);
  }
}
