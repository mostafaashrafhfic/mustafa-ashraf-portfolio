interface RequestLike {
  method?: string;
  body?: unknown;
}

interface ResponseLike {
  status: (code: number) => ResponseLike;
  json: (body: unknown) => unknown;
}

const MAX_MESSAGE_LENGTH = 5000;
const WINDOW_MS = 10_000;
const MAX_REQUESTS = 6;

const requestTimestamps: number[] = [];

function isRateLimited() {
  const now = Date.now();
  while (requestTimestamps.length && now - requestTimestamps[0] > WINDOW_MS) {
    requestTimestamps.shift();
  }
  if (requestTimestamps.length >= MAX_REQUESTS) return true;
  requestTimestamps.push(now);
  return false;
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  if (isRateLimited()) {
    return res.status(429).json({ success: false, message: 'Too many requests' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ success: false, message: 'Telegram integration is not configured' });
  }

  const body = req.body as { message?: unknown } | undefined;
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ success: false, message: 'Invalid message' });
  }

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const result = (await telegramResponse.json().catch(() => null)) as { ok?: boolean } | null;

    return res.status(telegramResponse.ok && result?.ok ? 200 : 502).json({
      success: Boolean(telegramResponse.ok && result?.ok),
      chatIdFound: true,
    });
  } catch (error) {
    console.error('Telegram API error:', error);
    return res.status(502).json({ success: false, chatIdFound: true });
  }
}
