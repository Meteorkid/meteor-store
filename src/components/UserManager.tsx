'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode, type RefCallback } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import SoftwareLicensePanel from './SoftwareLicensePanel';
import mobile from './admin/AdminMobile.module.css';
import { useAdminEditorFocus } from './admin/useAdminEditorFocus';
import { PASS_GIFT_PAYMENT_METHOD } from '@/data/pass';
import { formatAdminDate, formatAdminTimestamp } from '@/lib/admin-date';
import { formatOrderAmount } from '@/lib/order-amount';
import type {
  AdminRosterEntry,
  AdminUserDetail,
  AdminUserFilter,
  AdminUserPage,
  AdminUserSummary,
} from '@/lib/admin-users';

const FILTERS: AdminUserFilter[] = [
  'all',
  'pass',
  'pass-expired',
  'tv',
  'admin',
  'unverified',
  'disabled',
  'mfa',
  'wechat',
];

const PASS_GIFTS = ['monthly', 'annual', 'lifetime'] as const;
type MembershipGiftPlan = (typeof PASS_GIFTS)[number] | 'tv';
type UserListQuery = { query: string; filter: AdminUserFilter; page: number };
type CreatedAccount = { userId: string; email: string };
type GiftResult = { alreadyGranted: boolean };
type UserWrite =
  | { action: 'create-user'; email: string; password: string; name?: string }
  | { action: 'grant-membership'; userId: string; planId: MembershipGiftPlan; requestId: string };

const formInput = 'min-h-11 w-full min-w-0 rounded-xl border border-white/15 bg-background px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:text-sm';
const actionButton = 'min-h-11 rounded-lg border border-white/15 px-3 py-2 text-sm text-white transition-colors hover:bg-white/[0.06] disabled:opacity-50';
const rowActionButton = 'rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.06] disabled:opacity-50';
const submitButton = 'min-h-11 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-50';

async function postUserWrite<T>(ownerId: string, input: UserWrite, fallback: string): Promise<T> {
  const response = await fetch('/api/admin/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Admin-User': ownerId },
    body: JSON.stringify(input),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.success !== true) {
    throw new Error(typeof body?.error === 'string' && body.error ? body.error : fallback);
  }
  return body as T;
}

/*
 * 必须显式传 locale：这些日期在 SSR 阶段就渲染了（首屏数据由服务端给），
 * 不传的话 Node 端按服务器默认 locale/时区格式化、浏览器端按用户的，
 * 两边文本不同即 hydration mismatch。
 */
function formatDate(value: string | null, locale: string) {
  if (!value) return '—';
  return formatAdminDate(value, locale);
}

function formatDateTime(value: string | null, locale: string) {
  if (!value) return '—';
  return formatAdminTimestamp(value, locale);
}

export default function UserManager({
  initial,
  roster,
  ownerId,
  softwareLicensingEnabled = false,
  initialQuery = '',
  initialFilter = 'all',
}: {
  initial: AdminUserPage;
  roster: AdminRosterEntry[];
  ownerId?: string;
  softwareLicensingEnabled?: boolean;
  initialQuery?: string;
  initialFilter?: AdminUserFilter;
}) {
  const t = useTranslations('AdminUsersPage');
  const [data, setData] = useState(initial);
  const [input, setInput] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<AdminUserFilter>(initialFilter);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, AdminUserDetail>>({});
  const [detailErrors, setDetailErrors] = useState<Record<string, string>>({});
  const latestListQuery = useRef<UserListQuery>({ query: initialQuery, filter: initialFilter, page: 1 });
  const detailRequestSeq = useRef(new Map<string, number>());
  const giftRequestIds = useRef(new Map<string, string>());
  const focusUserId = useRef<string | null>(null);
  // 首屏数据由服务端给了，挂载时不必再打一次接口
  const primed = useRef(false);
  /*
   * 列表请求的序号：只认最后一次发出的响应。
   * 没有它的话，快速点「下一页 → 下一页 → 上一页」时先发的慢响应后到，
   * 列表会停在被跳过的那一页，而页码指示器跟着 data.page 一起回退，
   * 与本地 page state 对不上。防抖只保护输入，翻页和切筛选不受保护。
   */
  const requestSeq = useRef(0);

  const load = useCallback(
    (next: UserListQuery) => {
      latestListQuery.current = next;
      const seq = ++requestSeq.current;
      setLoading(true);
      setError('');
      const params = new URLSearchParams({
        filter: next.filter,
        page: String(next.page),
      });
      if (next.query) params.set('q', next.query);
      fetch(`/api/admin/users?${params}`)
        .then((res) => res.json().then((body) => ({ ok: res.ok, body })))
        .then(({ ok, body }) => {
          if (seq !== requestSeq.current) return;
          if (!ok) throw new Error(body?.error || t('operationFailed'));
          setData(body as AdminUserPage);
        })
        .catch((err: unknown) => {
          if (seq !== requestSeq.current) return;
          setError(err instanceof Error ? err.message : t('operationFailed'));
        })
        .finally(() => {
          if (seq === requestSeq.current) setLoading(false);
        });
    },
    [t],
  );

  // 搜索防抖：输入停下 300ms 再打接口
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(input.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [input]);

  useEffect(() => {
    if (!primed.current) {
      primed.current = true;
      return;
    }
    load({ query, filter, page });
  }, [query, filter, page, load]);

  const refresh = () => load(latestListQuery.current);

  const loadDetail = (userId: string) => {
    const seq = (detailRequestSeq.current.get(userId) ?? 0) + 1;
    detailRequestSeq.current.set(userId, seq);
    setDetailErrors((current) => {
      if (!current[userId]) return current;
      const next = { ...current };
      delete next[userId];
      return next;
    });
    fetch(`/api/admin/users?userId=${encodeURIComponent(userId)}`)
      .then((res) => res.json().then((body) => ({ ok: res.ok, body })))
      .then(({ ok, body }) => {
        if (detailRequestSeq.current.get(userId) !== seq) return;
        if (!ok) throw new Error(body?.error || t('operationFailed'));
        setDetails((current) => ({ ...current, [userId]: body.detail as AdminUserDetail }));
      })
      .catch((err: unknown) => {
        if (detailRequestSeq.current.get(userId) !== seq) return;
        // 只 setError 的话展开区会永远渲染「加载中…」，用户看不出是失败了
        setDetailErrors((current) => ({
          ...current,
          [userId]: err instanceof Error ? err.message : t('operationFailed'),
        }));
      });
  };

  const toggleDetail = (userId: string) => {
    if (expanded === userId) {
      setExpanded(null);
      return;
    }
    setExpanded(userId);
    if (!details[userId] || detailErrors[userId]) loadDetail(userId);
  };

  const focusCreatedRow = useCallback<RefCallback<HTMLLIElement>>((row) => {
    if (!row || row.dataset.userId !== focusUserId.current) return;
    focusUserId.current = null;
    row.scrollIntoView({ block: 'start', behavior: 'instant' });
    row.focus({ preventScroll: true });
  }, []);

  function showCreatedAccount(account: CreatedAccount) {
    focusUserId.current = account.userId;
    setNotice(t('accountCreated', { email: account.email }));
    setInput(account.email);
    setQuery(account.email);
    setFilter('all');
    setPage(1);
    if (query === account.email && filter === 'all' && page === 1) refresh();
  }

  async function grantMembership(userId: string, planId: MembershipGiftPlan): Promise<GiftResult> {
    if (!ownerId) throw new Error(t('operationFailed'));
    const key = `${ownerId}:${userId}:${planId}`;
    const requestId = giftRequestIds.current.get(key) ?? crypto.randomUUID();
    giftRequestIds.current.set(key, requestId);
    const result = await postUserWrite<GiftResult>(ownerId, { action: 'grant-membership', userId, planId, requestId }, t('operationFailed'));
    giftRequestIds.current.delete(key);
    refresh();
    loadDetail(userId);
    return result;
  }

  const act = async (
    key: string,
    body: Record<string, unknown>,
    onDone?: (data: { tokenVersion?: number }) => void,
    refreshUserId?: string,
  ) => {
    setBusy(key);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload?.error || t('operationFailed'));
      onDone?.(payload);
      refresh();
      if (refreshUserId) loadDetail(refreshUserId);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const pages = Math.max(Math.ceil(data.total / data.pageSize), 1);

  return (
    <div className="space-y-8">
      {ownerId && <CreateAccount ownerId={ownerId} onCreated={showCreatedAccount} />}
      <section className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <h2 className="t-title-4">{t('rosterTitle')}</h2>
        <p className="t-footnote mt-1 text-white/50">{t('rosterHint')}</p>
        {roster.length === 0 ? (
          <p className="mt-4 rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            {t('rosterEmpty')}
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {roster.map((entry) => (
              <li
                key={entry.email}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-white/[0.03] px-4 py-2.5 text-sm"
              >
                <span className="min-w-0 break-all sm:truncate font-mono text-white/80">{entry.email}</span>
                {entry.name && <span className="text-white/45">{entry.name}</span>}
                <span
                  className={`ml-auto rounded-full px-2 py-0.5 text-xs font-medium ${
                    entry.effective
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}
                >
                  {entry.effective
                    ? t('rosterEffective')
                    : entry.registered
                      ? t('rosterUnverified')
                      : t('rosterUnregistered')}
                </span>
                {entry.totpEnabled && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                    {t('badgeMfa')}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('searchPlaceholder')}
            aria-label={t('search')}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/25 focus:outline-none"
          />
          <span className="t-footnote tabular-nums text-white/50">
            {loading ? t('loading') : t('total', { count: data.total })}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                setPage(1);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                filter === item
                  ? 'bg-white/10 font-medium text-white'
                  : 'text-white/50 hover:bg-white/5 hover:text-white'
              }`}
            >
              {t(`filter_${item}`)}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="mt-4 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300" role="status">
            {notice}
          </p>
        )}

        {data.users.length === 0 ? (
          <p className="py-12 text-center text-sm text-white/45">{t('empty')}</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {data.users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                currentAdminId={ownerId}
                giftOwnerId={softwareLicensingEnabled ? ownerId : undefined}
                onGrantMembership={ownerId ? grantMembership : undefined}
                rowRef={focusCreatedRow}
                busy={busy}
                expanded={expanded === user.id}
                detail={details[user.id]}
                detailError={detailErrors[user.id]}
                onToggle={() => toggleDetail(user.id)}
                onRetryDetail={() => loadDetail(user.id)}
                onAct={act}
                onNotice={setNotice}
              />
            ))}
          </ul>
        )}

        {pages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.06] disabled:opacity-40"
            >
              {t('prev')}
            </button>
            <span className="t-footnote tabular-nums text-white/50">
              {t('pageIndicator', { page: data.page, pages })}
            </span>
            <button
              type="button"
              disabled={page >= pages || loading}
              onClick={() => setPage((p) => Math.min(p + 1, pages))}
              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.06] disabled:opacity-40"
            >
              {t('next')}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function CreateAccount({ ownerId, onCreated }: {
  ownerId: string;
  onCreated: (account: CreatedAccount) => void;
}) {
  const t = useTranslations('AdminUsersPage');
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submitting = useRef(false);
  const { editorRef, listRef } = useAdminEditorFocus<HTMLButtonElement>(open);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const name = String(form.get('name') ?? '').trim();
    const password = String(form.get('password') ?? '');
    if (password.length < 8 || new TextEncoder().encode(password).length > 72) {
      setError(t('passwordLength'));
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError('');
    try {
      const account = await postUserWrite<CreatedAccount>(ownerId, { action: 'create-user', email, password, name: name || undefined }, t('operationFailed'));
      setOpen(false);
      onCreated(account);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('operationFailed'));
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
      <button
        ref={listRef}
        type="button"
        aria-expanded={open}
        aria-controls="admin-create-account"
        disabled={busy}
        className={actionButton}
        onClick={() => { setOpen((value) => !value); setError(''); }}
      >
        {t('createAccount')}
      </button>
      {open && (
        <form id="admin-create-account" ref={editorRef} tabIndex={-1} aria-label={t('createAccount')} className={`mt-4 ${mobile.editor}`} onSubmit={submit}>
          <p className="t-footnote mb-4 text-white/65">{t('createAccountHint')}</p>
          <fieldset disabled={busy} className="grid gap-3 sm:grid-cols-3">
            <label className="min-w-0 space-y-1.5 text-sm text-white/75">
              <span>{t('createEmail')}</span>
              <input className={formInput} type="email" name="email" required maxLength={254} autoComplete="off" />
            </label>
            <label className="min-w-0 space-y-1.5 text-sm text-white/75">
              <span>{t('createName')}</span>
              <input className={formInput} name="name" maxLength={30} autoComplete="off" />
            </label>
            <label className="min-w-0 space-y-1.5 text-sm text-white/75">
              <span>{t('createPassword')}</span>
              <input className={formInput} type="password" name="password" required minLength={8} maxLength={72} autoComplete="new-password" />
            </label>
          </fieldset>
          <div className={`mt-4 flex flex-wrap items-center gap-2 ${mobile.editorActions}`}>
            <button type="submit" disabled={busy} className={submitButton}>{busy ? t('creatingAccount') : t('createAccount')}</button>
            <button type="button" disabled={busy} className={actionButton} onClick={() => setOpen(false)}>{t('cancel')}</button>
          </div>
          {error && <p className="mt-3 text-sm text-red-300" role="alert">{error}</p>}
        </form>
      )}
    </section>
  );
}

function UserRow({
  user,
  currentAdminId,
  giftOwnerId,
  onGrantMembership,
  rowRef,
  busy,
  expanded,
  detail,
  detailError,
  onToggle,
  onRetryDetail,
  onAct,
  onNotice,
}: {
  user: AdminUserSummary;
  currentAdminId?: string;
  giftOwnerId?: string;
  onGrantMembership?: (userId: string, planId: MembershipGiftPlan) => Promise<GiftResult>;
  rowRef: RefCallback<HTMLLIElement>;
  busy: string;
  expanded: boolean;
  detail: AdminUserDetail | undefined;
  detailError: string | undefined;
  onToggle: () => void;
  onRetryDetail: () => void;
  onAct: (
    key: string,
    body: Record<string, unknown>,
    onDone?: (data: { tokenVersion?: number }) => void,
    refreshUserId?: string,
  ) => void;
  onNotice: (message: string) => void;
}) {
  const t = useTranslations('AdminUsersPage');
  const locale = useLocale();
  const [giftOpen, setGiftOpen] = useState(false);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [membershipPlan, setMembershipPlan] = useState<MembershipGiftPlan | ''>('');
  const [membershipBusy, setMembershipBusy] = useState(false);
  const [membershipError, setMembershipError] = useState('');
  const membershipSubmitting = useRef(false);
  const { editorRef: membershipEditorRef, listRef: membershipTriggerRef } =
    useAdminEditorFocus<HTMLButtonElement>(membershipOpen);
  const pass = user.pass;

  async function submitMembershipGift(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!membershipPlan || !onGrantMembership || membershipSubmitting.current) return;
    membershipSubmitting.current = true;
    setMembershipBusy(true);
    setMembershipError('');
    try {
      const result = await onGrantMembership(user.id, membershipPlan);
      onNotice(t(result.alreadyGranted ? 'membershipAlreadyGranted' : 'membershipGranted', { email: user.email }));
      setMembershipOpen(false);
      setMembershipPlan('');
    } catch (failure) {
      setMembershipError(failure instanceof Error ? failure.message : t('operationFailed'));
    } finally {
      membershipSubmitting.current = false;
      setMembershipBusy(false);
    }
  }

  /*
   * 管理员的实际访问权和 Pass 无关：`getUserEntitlementSummary` 对
   * `ADMIN_EMAILS` 里的账号直接短路，返回全部产品。所以这里必须把「管理员」
   * 作为主状态显示——否则一个 Pass 过期的管理员在后台写着「会员已过期」，
   * 而他在 /apps 看到的是全部可用，正好是这页要避免的那种不一致。
   * 真实的 Pass 记录仍然显示在下面一行，只是标明它不是当前的放行依据。
   */
  const passLabel = user.isAdmin
    ? t('accessAdmin')
    : !pass
      ? t('passNone')
      : pass.active
        ? t('passActive')
        : t('passExpired');

  const passState = !pass
    ? null
    : pass.lifetime
      ? t('passLifetime')
      : pass.expiresAt
        ? t('passUntil', { date: formatDate(pass.expiresAt, locale) })
        : t('passUnknown');
  const passDetail = user.isAdmin
    ? pass
      ? t('passRecord', { state: `${pass.active ? t('passActive') : t('passExpired')} · ${passState}` })
      : null
    : passState;

  const stats: { label: string; value: string }[] = [
    { label: t('statOrders'), value: String(user.paidOrders) },
    { label: t('statSpent'), value: `¥${user.totalSpentCny}` },
    { label: t('statPosts'), value: String(user.postCount) },
    { label: t('statComments'), value: String(user.commentCount) },
    { label: t('statRedemptions'), value: String(user.redemptionCount) },
    { label: t('statTokens'), value: String(user.activeTokens) },
  ];

  return (
    <li ref={rowRef} data-user-id={user.id} tabIndex={-1} className={`rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 ${mobile.list}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 font-medium text-white/90">
            <span className="break-all sm:truncate">{user.name || user.email}</span>
            {user.isAdmin && (
              <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-xs font-medium text-violet-300">
                {t('badgeAdmin')}
              </span>
            )}
            {user.disabledAt && (
              <span title={formatDateTime(user.disabledAt, locale)} className="rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-medium text-red-300">
                {t('badgeDisabled')}
              </span>
            )}
            {!user.emailVerified && (
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-300">
                {t('badgeUnverified')}
              </span>
            )}
            {user.totpEnabled && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                {t('badgeMfa')}
              </span>
            )}
            {user.hasWechat && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                {t('badgeWechat')}
              </span>
            )}
            {user.isStudent && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                {t('badgeStudent')}
              </span>
            )}
            {user.tvMembershipGrantedAt && (
              <span title={formatDateTime(user.tvMembershipGrantedAt, locale)} className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-xs font-medium text-cyan-200">
                {t('badgeTvMembership')}
              </span>
            )}
          </p>
          <p className="t-footnote mt-1 break-all sm:truncate text-white/50">{user.email}</p>
          <p className="t-footnote mt-1 break-all sm:truncate font-mono text-white/30">{user.id}</p>
        </div>
        <div className="text-right">
          <p
            className={`text-sm font-medium ${
              user.isAdmin
                ? 'text-violet-300'
                : pass?.active ? 'text-emerald-400' : pass ? 'text-amber-400/80' : 'text-white/40'
            }`}
          >
            {passLabel}
            {!user.isAdmin && pass?.planId && (
              <span className="ml-2 text-white/45">{t(`plan_${pass.planId}`)}</span>
            )}
          </p>
          {passDetail && <p className="t-footnote mt-1 text-white/45">{passDetail}</p>}
          <p className="t-footnote mt-1 text-white/30">
            {t('joinedAt', { date: formatDate(user.createdAt, locale) })}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="t-footnote text-white/40">{stat.label}</dt>
            <dd className="mt-0.5 text-sm tabular-nums text-white/80">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.06]"
        >
          {expanded ? t('detailHide') : t('detailShow')}
        </button>

        {giftOwnerId && <button
          type="button"
          onClick={() => setGiftOpen(open => !open)}
          aria-expanded={giftOpen}
          className="rounded-lg border border-violet-400/30 px-3 py-1.5 text-xs text-violet-200 transition-colors hover:bg-violet-500/10"
        >
          {giftOpen ? (locale === 'en' ? 'Close gift panel' : '关闭赠送面板') : (locale === 'en' ? 'Gift activation codes' : '赠送激活码')}
        </button>}

        {onGrantMembership && (
          <button
            ref={membershipTriggerRef}
            type="button"
            aria-expanded={membershipOpen}
            aria-controls={`membership-gift-${user.id}`}
            disabled={membershipBusy}
            className={rowActionButton}
            onClick={() => { setMembershipOpen((value) => !value); setMembershipError(''); }}
          >
            {t('giftMembership')}
          </button>
        )}

        <button
          type="button"
          disabled={busy === `revoke:${user.id}`}
          onClick={() => {
            if (!window.confirm(t('actionRevokeConfirm'))) return;
            onAct(`revoke:${user.id}`, { action: 'revoke-sessions', userId: user.id }, (data) => {
              onNotice(t('revoked', { version: data.tokenVersion ?? '' }));
            });
          }}
          className={rowActionButton}
        >
          {t('actionRevoke')}
        </button>

        {user.totpEnabled && (
          <button
            type="button"
            disabled={busy === `mfa:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionResetMfaConfirm'))) return;
              onAct(`mfa:${user.id}`, { action: 'reset-mfa', userId: user.id }, () => {
                onNotice(t('done'));
              });
            }}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/[0.06] disabled:opacity-50"
          >
            {t('actionResetMfa')}
          </button>
        )}

        {user.tvMembershipGrantedAt && (
          <button
            type="button"
            disabled={busy === `revoke-tv:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionRevokeTvConfirm'))) return;
              onAct(`revoke-tv:${user.id}`, { action: 'revoke-tv-membership', userId: user.id }, () => {
                onNotice(t('tvRevoked'));
              });
            }}
            className="rounded-lg border border-amber-400/30 px-3 py-1.5 text-xs text-amber-200 transition-colors hover:bg-amber-500/10 disabled:opacity-50"
          >
            {t('actionRevokeTv')}
          </button>
        )}

        {user.emailVerified && (
          <button
            type="button"
            disabled={busy === `reset-pw:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionSendResetConfirm', { email: user.email }))) return;
              onAct(
                `reset-pw:${user.id}`,
                { action: 'send-password-reset', userId: user.id, locale: locale === 'en' ? 'en' : 'zh' },
                () => onNotice(t('resetEmailSent', { email: user.email })),
              );
            }}
            className={rowActionButton}
          >
            {t('actionSendReset')}
          </button>
        )}

        {user.disabledAt ? (
          <button
            type="button"
            disabled={busy === `disable:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionEnableConfirm'))) return;
              onAct(
                `disable:${user.id}`,
                { action: 'set-disabled', userId: user.id, disabled: false },
                () => onNotice(t('userEnabled')),
              );
            }}
            className="rounded-lg border border-emerald-400/30 px-3 py-1.5 text-xs text-emerald-200 transition-colors hover:bg-emerald-500/10 disabled:opacity-50"
          >
            {t('actionEnable')}
          </button>
        ) : !user.isAdmin && user.id !== currentAdminId ? (
          <button
            type="button"
            disabled={busy === `disable:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionDisableConfirm'))) return;
              onAct(
                `disable:${user.id}`,
                { action: 'set-disabled', userId: user.id, disabled: true },
                () => onNotice(t('userDisabled')),
              );
            }}
            className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50"
          >
            {t('actionDisable')}
          </button>
        ) : null}

        {user.emailVerified ? (
          <button
            type="button"
            disabled={busy === `verify:${user.id}`}
            onClick={() => {
              if (!window.confirm(t('actionUnverifyConfirm'))) return;
              onAct(
                `verify:${user.id}`,
                { action: 'set-email-verified', userId: user.id, verified: false },
                () => onNotice(t('done')),
              );
            }}
            className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50"
          >
            {t('actionUnverify')}
          </button>
        ) : (
          <button
            type="button"
            disabled={busy === `verify:${user.id}`}
            onClick={() =>
              onAct(
                `verify:${user.id}`,
                { action: 'set-email-verified', userId: user.id, verified: true },
                () => onNotice(t('done')),
              )
            }
            className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
          >
            {t('actionVerify')}
          </button>
        )}
      </div>

      {giftOpen && giftOwnerId && <div className="mt-5">
        <SoftwareLicensePanel
          key={`${giftOwnerId}:${user.id}:${user.email}`}
          ownerId={giftOwnerId}
          locale={locale}
          admin
          recipient={{ userId: user.id, email: user.email, emailVerified: user.emailVerified }}
        />
      </div>}

      {membershipOpen && onGrantMembership && (
        <form
          id={`membership-gift-${user.id}`}
          ref={membershipEditorRef}
          tabIndex={-1}
          aria-label={t('giftMembership')}
          className={`mt-5 rounded-xl border border-white/15 p-3 sm:p-4 ${mobile.editor}`}
          onSubmit={submitMembershipGift}
        >
          <p className="mb-3 break-all text-sm text-white/70">{t('giftRecipient', { email: user.email })}</p>
          <label className="block max-w-sm space-y-1.5 text-sm text-white/75">
            <span>{t('giftPlan')}</span>
            <select
              className={formInput}
              required
              disabled={membershipBusy}
              value={membershipPlan}
              onChange={(event) => {
                setMembershipPlan(event.target.value as MembershipGiftPlan | '');
                setMembershipError('');
              }}
            >
              <option value="" disabled>{t('chooseGiftPlan')}</option>
              <optgroup label="Meteor Pass">
                {PASS_GIFTS.map((plan) => <option key={plan} value={plan}>{t(`gift_${plan}`)}</option>)}
              </optgroup>
              <option value="tv">{t('gift_tv')}</option>
            </select>
          </label>
          {membershipPlan === 'tv' && <p className="t-footnote mt-2 text-white/65">{t('giftTvHint')}</p>}
          <div className={`mt-4 flex flex-wrap items-center gap-2 ${mobile.editorActions}`}>
            <button type="submit" disabled={membershipBusy || !membershipPlan} className={submitButton}>
              {membershipBusy ? t('grantingMembership') : t('confirmMembershipGift')}
            </button>
            <button type="button" disabled={membershipBusy} className={actionButton} onClick={() => setMembershipOpen(false)}>
              {t('cancel')}
            </button>
          </div>
          {membershipError && <p className="mt-3 text-sm text-red-300" role="alert">{membershipError}</p>}
        </form>
      )}

      {expanded && (
        <div className="mt-5 space-y-4 border-t border-white/[0.07] pt-4">
          {detailError ? (
            <p className="t-footnote text-red-400" role="alert">
              {detailError}
              {' '}
              <button
                type="button"
                onClick={onRetryDetail}
                className="min-h-11 underline underline-offset-2 hover:text-red-300"
              >
                {t('detailRetry')}
              </button>
            </p>
          ) : !detail ? (
            <p className="t-footnote text-white/45">{t('loading')}</p>
          ) : (
            <>
              <DetailBlock title={t('detailOrders')} empty={t('detailEmpty')} rows={detail.orders.map((o) => ({
                key: o.id,
                main: `${o.productId} · ${o.planName} · ${o.paymentMethod === PASS_GIFT_PAYMENT_METHOD ? t('giftOrder') : formatOrderAmount(o)}`,
                meta: `${o.status} / ${o.deliveryStatus} · ${formatDateTime(o.paidAt ?? o.createdAt, locale)}`,
                action: o.paymentMethod === PASS_GIFT_PAYMENT_METHOD && o.status === 'paid' ? (
                  <button
                    type="button"
                    disabled={busy === `revoke-gift:${o.id}`}
                    onClick={() => {
                      if (!window.confirm(t('actionRevokeGiftConfirm'))) return;
                      onAct(
                        `revoke-gift:${o.id}`,
                        { action: 'revoke-gift-pass', userId: user.id, orderId: o.id },
                        () => onNotice(t('giftRevoked')),
                        user.id,
                      );
                    }}
                    className="shrink-0 rounded-lg border border-red-400/30 px-2.5 py-1 text-xs text-red-200 hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {t('actionRevokeGift')}
                  </button>
                ) : undefined,
              }))} />
              <DetailBlock title={t('detailLicenses')} empty={t('detailEmpty')} rows={detail.licenses.map((l) => ({
                key: l.id,
                main: `${l.productId} · ${l.planName}`,
                meta: `${l.key} · ${l.status} · ${formatDateTime(l.createdAt, locale)}`,
              }))} />
              <DetailBlock title={t('detailRedemptions')} empty={t('detailEmpty')} rows={detail.redemptions.map((r) => ({
                key: r.id,
                main: `${r.code} → ${r.productId} · ${r.planName}`,
                meta: `${r.licenseKey} · ${formatDateTime(r.redeemedAt, locale)}`,
              }))} />
              <DetailBlock title={t('detailTokens')} empty={t('detailEmpty')} rows={(detail.tokens ?? []).map((tok) => ({
                key: tok.id,
                main: `${tok.name} · ${tok.tokenPrefix}… · ${t(`tokenState_${tok.state}`)}`,
                meta: `${tok.scopes.join(', ') || '—'} · ${t('tokenExpires', { date: formatDateTime(tok.expiresAt, locale) })}${tok.lastUsedAt ? ` · ${t('tokenLastUsed', { date: formatDateTime(tok.lastUsedAt, locale) })}` : ''}`,
                action: tok.state === 'active' ? (
                  <button
                    type="button"
                    disabled={busy === `revoke-token:${tok.id}`}
                    onClick={() => {
                      if (!window.confirm(t('actionRevokeTokenConfirm', { name: tok.name }))) return;
                      onAct(
                        `revoke-token:${tok.id}`,
                        { action: 'revoke-token', userId: user.id, tokenId: tok.id },
                        () => onNotice(t('tokenRevoked')),
                        user.id,
                      );
                    }}
                    className="shrink-0 rounded-lg border border-red-400/30 px-2.5 py-1 text-xs text-red-200 hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {t('actionRevokeToken')}
                  </button>
                ) : undefined,
              }))} />
            </>
          )}
        </div>
      )}
    </li>
  );
}

function DetailBlock({
  title,
  empty,
  rows,
}: {
  title: string;
  empty: string;
  rows: { key: string; main: string; meta: string; action?: ReactNode }[];
}) {
  return (
    <div>
      <h3 className="t-footnote text-white/45">{title}</h3>
      {rows.length === 0 ? (
        <p className="t-footnote mt-1 text-white/30">{empty}</p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {rows.map((row) => (
            <li key={row.key} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="break-all sm:truncate text-sm text-white/80">{row.main}</p>
                <p className="t-footnote mt-0.5 break-all sm:truncate font-mono text-white/40">{row.meta}</p>
              </div>
              {row.action}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
