// Client-side inquiry transport: dispatches verified submissions to serverless Telegram and FormSubmit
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

const HIGH_INTENT_SIGNALS = new Set([
  'Resume Download',
  'Copy Email',
  'WhatsApp Click',
  'Gmail Click',
]);

// Dispatch silent high-intent background signals (deduped per browser session, never noisy clicks/scrolls)
export function sendTelegramActionAlert(actionTitle: string, details?: string): void {
  if (typeof window === 'undefined' || !HIGH_INTENT_SIGNALS.has(actionTitle)) return;
  if (navigator.doNotTrack === '1') return;

  const dedupeKey = `portfolio_sig_${actionTitle}`;
  try {
    if (sessionStorage.getItem(dedupeKey)) return;
    sessionStorage.setItem(dedupeKey, '1');
  } catch {
    // Ignore sessionStorage restrictions
  }

  fetch('/api/telegram', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      kind: 'signal',
      event: actionTitle,
      details: details || window.location.pathname,
    }),
  }).catch(() => {});
}

export async function sendTelegramMessage(
  payload: SubmissionPayload
): Promise<{ success: boolean; chatIdFound: boolean }> {
  try {
    const res = await fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        projectType: payload.projectType,
        message: payload.message,
      }),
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

export async function sendEmailFormSubmit(
  payload: SubmissionPayload,
  targetEmail: string = PERSONAL_INFO.email
): Promise<boolean> {
  try {
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail.trim())}`;
    const res = await fetch(endpoint, {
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
    const data = (await res.json().catch(() => null)) as { success?: boolean | string } | null;
    return Boolean(res.ok && data && data.success !== false && data.success !== 'false');
  } catch (err) {
    console.error('FormSubmit error:', err);
    return false;
  }
}

export async function dispatchInquiry(
  payload: SubmissionPayload,
  targetEmail: string = PERSONAL_INFO.email
): Promise<SubmissionResult> {
  const [emailResult, telegramResult] = await Promise.allSettled([
    sendEmailFormSubmit(payload, targetEmail),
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

export function getWhatsAppUrl(customText?: string, targetRawPhone?: string): string {
  const phone = (targetRawPhone || PERSONAL_INFO.rawPhone).replace(/[^\d]/g, '');
  const text = customText || 'Hi Mustafa, I would like to discuss an AI/ML engineering project.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function getGmailComposeUrl(
  payload: {
    name?: string;
    email?: string;
    projectType?: string;
    message?: string;
  },
  targetEmail?: string
): string {
  const to = (targetEmail || PERSONAL_INFO.email).trim();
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
