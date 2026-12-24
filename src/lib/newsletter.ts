import { Resend } from 'resend';

let resendClient: Resend | null = null;

function getConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || apiKey === 're_' || !audienceId) {
    throw new Error('RESEND_API_KEY or RESEND_AUDIENCE_ID is not configured');
  }
  return { apiKey, audienceId };
}

function getResend(apiKey: string) {
  if (!resendClient) resendClient = new Resend(apiKey);
  return resendClient;
}

export function isNewsletterConfigured(): boolean {
  const apiKey = process.env.RESEND_API_KEY;
  return Boolean(apiKey && apiKey !== 're_' && process.env.RESEND_AUDIENCE_ID);
}

export async function subscribeNewsletterContact(email: string): Promise<'created' | 'restored'> {
  const { apiKey, audienceId } = getConfig();
  const resend = getResend(apiKey);
  const { error } = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (!error) return 'created';
  if (!error.message?.includes('already exists')) {
    throw new Error(`Newsletter subscription failed: ${error.message}`);
  }

  const { error: updateError } = await resend.contacts.update({
    email,
    audienceId,
    unsubscribed: false,
  });
  if (updateError) {
    throw new Error(`Newsletter resubscription failed: ${updateError.message}`);
  }
  return 'restored';
}

export async function hasNewsletterContact(email: string): Promise<boolean> {
  const { apiKey, audienceId } = getConfig();
  const { data, error } = await getResend(apiKey).contacts.get({ email, audienceId });
  if (error || !data) return false;
  return !data.unsubscribed;
}

export async function unsubscribeNewsletterContact(email: string): Promise<void> {
  const { apiKey, audienceId } = getConfig();
  const { error } = await getResend(apiKey).contacts.update({
    email,
    audienceId,
    unsubscribed: true,
  });
  if (error) throw new Error(`Newsletter unsubscribe failed: ${error.message}`);
}

export interface NewsletterOverview {
  configured: boolean;
  total: number;
  subscribed: number;
  unsubscribed: number;
  hasMore: boolean;
  error: 'unavailable' | null;
}

export interface NewsletterLookupResult {
  exists: boolean;
  unsubscribed: boolean;
  createdAt: string | null;
}

/** 仅返回订阅聚合统计，绝不向后台返回联系人邮箱明文列表。 */
export async function getNewsletterOverview(): Promise<NewsletterOverview> {
  if (!isNewsletterConfigured()) {
    return { configured: false, total: 0, subscribed: 0, unsubscribed: 0, hasMore: false, error: null };
  }
  try {
    const { apiKey, audienceId } = getConfig();
    const { data, error } = await getResend(apiKey).contacts.list({ audienceId, limit: 100 });
    if (error || !data) {
      return { configured: true, total: 0, subscribed: 0, unsubscribed: 0, hasMore: false, error: 'unavailable' };
    }
    const items = data.data ?? [];
    const unsubscribed = items.filter((item) => item.unsubscribed).length;
    return {
      configured: true,
      total: items.length,
      subscribed: items.length - unsubscribed,
      unsubscribed,
      hasMore: Boolean(data.has_more),
      error: null,
    };
  } catch {
    return { configured: true, total: 0, subscribed: 0, unsubscribed: 0, hasMore: false, error: 'unavailable' };
  }
}

/** 按邮箱单点排查订阅状态（仅返回状态与创建时间，不暴露外部 ID 或其他字段）。 */
export async function lookupNewsletterContact(email: string): Promise<NewsletterLookupResult> {
  const { apiKey, audienceId } = getConfig();
  const { data, error } = await getResend(apiKey).contacts.get({
    email: email.trim().toLowerCase(),
    audienceId,
  });
  if (error || !data) {
    return { exists: false, unsubscribed: false, createdAt: null };
  }
  return {
    exists: true,
    unsubscribed: Boolean(data.unsubscribed),
    createdAt: data.created_at ?? null,
  };
}
