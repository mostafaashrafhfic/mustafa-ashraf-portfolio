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

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Visitor interactions are no longer dispatched to Telegram to prevent spam, API exhaustion, and rate-limiting
export function sendTelegramActionAlert(_actionTitle: string, _details?: string): void {
  // Safe no-op: user action tracking is handled without external chat notifications
}

export async function sendTelegramMessage(
  payload: SubmissionPayload
): Promise<{ success: boolean; chatIdFound: boolean }> {
  const cairoTime = new Date().toLocaleString('en-US', {
    timeZone: 'Africa/Cairo',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const message =
    `🚀 <b>New Portfolio Engineering Inquiry</b>\n\n` +
    `👤 <b>Name:</b> ${escapeTelegramHtml(payload.name)}\n` +
    `📧 <b>Email:</b> ${escapeTelegramHtml(payload.email)}\n` +
    `📌 <b>Project:</b> ${escapeTelegramHtml(payload.projectType)}\n\n` +
    `📝 <b>Requirements / Scope:</b>\n${escapeTelegramHtml(payload.message)}\n\n` +
    `🕒 <i>Submitted: ${cairoTime} (Cairo Time)</i>`;

  try {
    const res = await fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'inquiry', message }),
    });
    const data = (await res.json().catch(() => null)) as
      | { success?: boolean; chatIdFound?: boolean }
      | null;

    return {
      success: Boolean(res.ok && data?.success),
      chatIdFound: Boolean(data?.chatIdFound),
    };
  } catch (error) {
    console.error('Telegram submission error:', error);
    return { success: false, chatIdFound: false };
  }
}

export async function sendEmailFormSubmit(payload: SubmissionPayload): Promise<boolean> {
  try {
    const res = await fetch(FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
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

export function getWhatsAppUrl(customText?: string): string {
  const phone = PERSONAL_INFO.rawPhone;
  const text = customText || 'Hi Mustafa, I would like to discuss an AI/ML engineering project.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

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

export function getMailtoUrl(payload: {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}): string {
  const clientName = payload.name?.trim() || 'Prospective Client';
  const service = payload.projectType?.trim() || 'AI / ML System Engagement';
  const clientEmail = payload.email?.trim() || 'Not specified';
  const message =
    payload.message?.trim() ||
    'I would like to discuss system architecture, dataset feasibility, and deployment timeline.';
  const subject = `[Project Inquiry: ${service}] from ${clientName}`;
  const body =
    `Client / Organization: ${clientName}\n` +
    `Contact Work Email: ${clientEmail}\n` +
    `Engagement / Service: ${service}\n\n` +
    `Project Scope & Requirements:\n${message}`;

  return `mailto:${encodeURIComponent(PERSONAL_INFO.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
