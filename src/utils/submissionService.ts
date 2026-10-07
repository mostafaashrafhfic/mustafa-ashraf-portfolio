import { PERSONAL_INFO } from '../data/personal';

export interface SubmissionPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface SubmissionResult {
  emailSuccess: boolean;
  telegramSuccess: boolean;
  chatIdFound: boolean;
  message?: string;
}

const TELEGRAM_BOT_TOKEN = PERSONAL_INFO.telegramBotToken;
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

/**
 * Escapes characters for Telegram HTML mode
 */
function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// In-memory throttle to avoid duplicate notifications on rapid spam-clicking
const recentAlerts = new Map<string, number>();

/**
 * Sends a lightweight action notification to Telegram whenever a visitor interacts
 * with key contact/conversion touchpoints (WhatsApp, Gmail, CV, Drive, etc.)
 */
export function sendTelegramActionAlert(actionTitle: string, details?: string): void {
  const now = Date.now();
  const lastSent = recentAlerts.get(actionTitle);
  if (lastSent && now - lastSent < 4000) {
    return; // Throttled to max 1 alert per 4s per action type
  }
  recentAlerts.set(actionTitle, now);

  const chatId = PERSONAL_INFO.telegramChatId || '6559309961';
  const cairoTime = new Date().toLocaleString('en-US', {
    timeZone: 'Africa/Cairo',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const formattedMessage =
    `🔔 <b>تفاعل جديد في الموقع / Visitor Action</b>\n\n` +
    `⚡ <b>الحدث:</b> ${escapeTelegramHtml(actionTitle)}\n` +
    (details ? `ℹ️ <b>التفاصيل:</b> ${escapeTelegramHtml(details)}\n` : '') +
    `🕒 <i>${cairoTime} (بتوقيت القاهرة)</i>`;

  try {
    fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: formattedMessage,
        parse_mode: 'HTML',
      }),
    }).catch(() => {});
  } catch {}
}

/**
 * Resolves Telegram Chat IDs:
 * 1. Checks localStorage for a previously verified chat_id.
 * 2. Fetches recent getUpdates from the bot to detect Mustafa's chat_id dynamically.
 */
export async function resolveTelegramChatIds(): Promise<string[]> {
  const chatIds = new Set<string>();

  // 1. Hardcoded / Configured Chat ID
  if (PERSONAL_INFO.telegramChatId) {
    chatIds.add(String(PERSONAL_INFO.telegramChatId));
  }

  // 2. Cached ID from localStorage
  try {
    const cached = localStorage.getItem('portfolio_telegram_chat_id');
    if (cached) {
      chatIds.add(cached);
    }
  } catch {}

  // 2. Fetch updates from Telegram Bot API
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`, {
      method: 'GET',
    });
    if (res.ok) {
      const data = await res.json();
      if (data.ok && Array.isArray(data.result)) {
        for (const item of data.result) {
          const chatId =
            item?.message?.chat?.id ||
            item?.channel_post?.chat?.id ||
            item?.my_chat_member?.chat?.id ||
            item?.callback_query?.message?.chat?.id;
          if (chatId) {
            chatIds.add(String(chatId));
            try {
              localStorage.setItem('portfolio_telegram_chat_id', String(chatId));
            } catch {}
          }
        }
      }
    }
  } catch (err) {
    console.warn('Unable to query Telegram getUpdates:', err);
  }

  return Array.from(chatIds);
}

/**
 * Sends inquiry to Telegram Bot
 */
export async function sendTelegramMessage(
  payload: SubmissionPayload
): Promise<{ success: boolean; chatIdFound: boolean }> {
  try {
    const chatIds = await resolveTelegramChatIds();
    if (chatIds.length === 0) {
      return { success: false, chatIdFound: false };
    }

    const cairoTime = new Date().toLocaleString('en-US', {
      timeZone: 'Africa/Cairo',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const formattedMessage =
      `🚀 <b>New Portfolio Engineering Inquiry</b>\n\n` +
      `👤 <b>Name:</b> ${escapeTelegramHtml(payload.name)}\n` +
      `📧 <b>Email:</b> ${escapeTelegramHtml(payload.email)}\n` +
      `📌 <b>Project:</b> ${escapeTelegramHtml(payload.projectType)}\n\n` +
      `📝 <b>Requirements / Scope:</b>\n${escapeTelegramHtml(payload.message)}\n\n` +
      `🕒 <i>Submitted: ${cairoTime} (Cairo Time)</i>`;

    let sent = false;
    for (const chatId of chatIds) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: formattedMessage,
            parse_mode: 'HTML',
          }),
        });
        if (res.ok) {
          sent = true;
        }
      } catch (err) {
        console.error(`Telegram sendMessage failed for chat ${chatId}:`, err);
      }
    }

    return { success: sent, chatIdFound: true };
  } catch (err) {
    console.error('sendTelegramMessage error:', err);
    return { success: false, chatIdFound: false };
  }
}

/**
 * Sends inquiry via FormSubmit AJAX (Zero backend, direct to Gmail)
 */
export async function sendEmailFormSubmit(payload: SubmissionPayload): Promise<boolean> {
  try {
    const res = await fetch(FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        'Project / Service': payload.projectType,
        message: payload.message,
        _subject: `🚀 [Inquiry] ${payload.name} - ${payload.projectType}`,
        _template: 'table',
        _captcha: 'false',
      }),
    });
    return res.ok;
  } catch (err) {
    console.error('FormSubmit error:', err);
    return false;
  }
}

/**
 * Dispatches to both FormSubmit and Telegram concurrently
 */
export async function dispatchInquiry(payload: SubmissionPayload): Promise<SubmissionResult> {
  const [emailResult, telegramResult] = await Promise.allSettled([
    sendEmailFormSubmit(payload),
    sendTelegramMessage(payload),
  ]);

  const emailSuccess = emailResult.status === 'fulfilled' ? emailResult.value : false;
  const telegramData =
    telegramResult.status === 'fulfilled'
      ? telegramResult.value
      : { success: false, chatIdFound: false };

  return {
    emailSuccess,
    telegramSuccess: telegramData.success,
    chatIdFound: telegramData.chatIdFound,
  };
}

/**
 * Returns formatted WhatsApp URL with pre-filled message
 */
export function getWhatsAppUrl(customText?: string): string {
  const phone = PERSONAL_INFO.rawPhone || '201010635632';
  const text =
    customText ||
    'Hi Mustafa, I would like to discuss an AI/ML engineering project.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Constructs a direct Gmail Web Compose URL with the entire form specifications pre-filled
 */
export function getGmailComposeUrl(payload: {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}): string {
  const to = PERSONAL_INFO.email;
  const clientName = payload.name?.trim() || 'Prospective Client';
  const service = payload.projectType?.trim() || 'AI / ML System Engagement';
  const clientEmail = payload.email?.trim() || 'Not specified';
  const scope =
    payload.message?.trim() ||
    'I would like to discuss system architecture, dataset feasibility, and deployment timeline.';

  const subject = `[Project Inquiry: ${service}] from ${clientName}`;

  const body =
    `Hi Mustafa,\n\n` +
    `I would like to discuss an engineering project with you.\n\n` +
    `=============================\n` +
    `ENGINEERING INQUIRY SPECIFICATIONS\n` +
    `=============================\n` +
    `Client / Organization: ${clientName}\n` +
    `Contact Work Email: ${clientEmail}\n` +
    `Engagement / Service: ${service}\n\n` +
    `Project Scope & Requirements:\n` +
    `${scope}\n\n` +
    `Best regards,\n` +
    `${clientName}`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Constructs a standard mailto: URL as a native mail client fallback
 */
export function getMailtoUrl(payload: {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}): string {
  const to = PERSONAL_INFO.email;
  const clientName = payload.name?.trim() || 'Client';
  const service = payload.projectType?.trim() || 'AI / ML Project';
  const clientEmail = payload.email?.trim() || 'N/A';
  const scope = payload.message?.trim() || '';

  const subject = `[Inquiry: ${service}] from ${clientName}`;
  const body =
    `Client Name: ${clientName}\n` +
    `Work Email: ${clientEmail}\n` +
    `Service Type: ${service}\n\n` +
    `Project Scope:\n${scope}`;

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}


