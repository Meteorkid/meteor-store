'use client';

import { useState, type FormEvent, type RefObject } from 'react';
import { activeAmount, canClaim, matchesLink, toMinor, type AdminPrice, type PriceDashboard, type PriceTerms } from '@/lib/pricing/model';
import { formatAdminTimestamp } from '@/lib/admin-date';
import mobile from './AdminMobile.module.css';
import styles from './PriceManager.module.css';

const errors: Record<string, [string, string]> = {
  licensingDisabled: ['请先启用软件授权，再开放领码。', 'Enable software licensing before offering free codes.'],
  invalidTerms: ['请输入大于零的金额，最多六位整数和两位小数。', 'Enter a positive price with up to six digits and two decimal places.'],
  invalidDiscount: ['优惠价应大于零且低于原价。', 'The sale price must be positive and below the regular price.'],
  invalidEnd: ['结束时间应晚于当前北京时间。', 'Choose a future time in UTC+8.'],
  usdMinimum: ['美元售价和优惠价最低为 $1.00。', 'USD prices must be at least $1.00.'],
  invalidLink: ['请使用这个商品的 Creem 正式付款链接，不能附加参数。', 'Use the live Creem payment link for this product without query parameters.'],
  conflict: ['这条价格已被修改，请重新载入后再编辑。', 'This price has changed. Reload before editing.'],
  missingKey: ['服务器未配置 Creem API 密钥。', 'Creem API access is not configured on the server.'],
  syncPending: ['此档位正在同步，请稍后重新核对。', 'Sync in progress. Check again shortly.'],
  remoteDrift: ['Creem 实际标价与预期不符。请先核对店铺中的商品价格，再重试。', 'Unexpected Creem price. Check the product in Creem before retrying.'],
  wrongProduct: ['Creem 返回的商品、币种、状态或付款方式不符，已停止同步。', 'Unexpected Creem product, currency, status or billing type. Sync stopped.'],
  syncFailed: ['Creem 尚未确认更新，该付款入口已暂停。请核对配置后重试。', 'Creem has not confirmed the update. This link is paused until you retry.'],
  invalidCoupon: ['未能核实 Creem 优惠码，请核对优惠设置。', 'Could not verify the Creem discount. Review the offer.'],
  rateLimit: ['操作过于频繁，请稍后重试。', 'Too many requests. Try again later.'],
  unavailable: ['无法确认保存结果，请重新载入核对。', 'Could not confirm the result. Reload to check the current price.'],
};

function dateInput(iso?: string) {
  return iso ? new Date(Date.parse(iso) + 8 * 3600_000).toISOString().slice(0, 16) : '';
}

type Props = {
  entry: AdminPrice;
  data: PriceDashboard;
  title: string;
  now: number;
  locale: 'zh' | 'en';
  editorRef: RefObject<HTMLFormElement | null>;
  onBack: () => void;
  onRefresh: () => Promise<PriceDashboard>;
  onSaved: (recovered: boolean) => void;
  failure: string;
  setFailure: (error: string) => void;
};

export default function PriceEditor({ entry, data, title, now, locale, editorRef, onBack, onRefresh, onSaved, failure: error, setFailure: setError }: Props) {
  const en = locale === 'en';
  const usd = entry.currency === 'USD';
  const symbol = usd ? '$' : '¥';
  const { pending, terms } = entry;
  const initial = pending?.terms ?? terms;
  const [regular, setRegular] = useState((initial.regular / 100).toFixed(2));
  const [sale, setSale] = useState(initial.sale && activeAmount(initial, now) < initial.regular ? (initial.sale / 100).toFixed(2) : '');
  const [end, setEnd] = useState(sale ? dateInput(initial.until) : '');
  const [free, setFree] = useState(!!initial.free);
  const [enabled, setEnabled] = useState(!!initial.enabled);
  const [link, setLink] = useState(initial.link ?? '');
  const [observed, setObserved] = useState<{ observed: number; discountId?: string; sale?: number }>();
  const waiting = !!pending && now - Date.parse(pending.lastAttempt) < 45_000;
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const eligible = canClaim(entry);
  const locked = !!pending || (usd && !data.canSync);
  const before = activeAmount(terms, now);
  const showMoney = (minor: number) => symbol + (minor / 100).toFixed(2);
  const format = (minor: number, isFree = false) => isFree ? (en ? 'Free' : '免费') : showMoney(minor);
  const proposed = free ? null : toMinor(sale || regular);

  function validate(): PriceTerms | string {
    if (pending) return pending.terms;
    if (locked) {
      const { regular, sale, until } = terms;
      return { regular, sale, until, enabled, link: link.trim() };
    }
    const value = toMinor(regular);
    if (!value) return 'invalidTerms';
    const offer = free || !sale ? undefined : toMinor(sale);
    if (offer === null || (offer && offer >= value)) return 'invalidDiscount';
    if (usd && (offer ?? value) < 100) return 'usdMinimum';
    if (usd && !matchesLink(link.trim(), entry.creemProductId!)) return 'invalidLink';
    const expires = end && offer ? Date.parse(`${end}:00+08:00`) : undefined;
    if (expires !== undefined && (!Number.isFinite(expires) || expires <= Date.now())) return 'invalidEnd';
    return {
      regular: value, sale: offer, until: expires ? new Date(expires).toISOString() : undefined,
      ...(eligible ? { free } : {}),
      ...(usd ? { link: link.trim(), enabled } : {}),
    };
  }

  async function reload() {
    setBusy(true);
    try { await onRefresh(); setError(''); setConfirming(false); }
    catch { setError('unavailable'); }
    finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const next = validate();
    if (typeof next === 'string') { setError(next); return; }
    setError('');
    if (!confirming) { setConfirming(true); return; }
    await send(pending ? 'retry' : 'save', pending ? undefined : next);
  }

  async function send(action: 'save' | 'retry' | 'recover', next?: PriceTerms) {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/pricing', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action, key: entry.key, revision: entry.revision, terms: next,
          observed: action === 'recover' ? observed?.observed : undefined,
          discountId: action === 'recover' ? observed?.discountId : undefined,
        }),
      });
      const result = await response.json();
      if (response.ok && action === 'recover' && result.observed) {
        setObserved(result);
        return;
      }
      if (!response.ok || !result.success) {
        setError(result.error ?? 'unavailable');
        setConfirming(false);
        setObserved(undefined);
        if (usd && result.error !== 'conflict') await onRefresh();
        return;
      }
      await onRefresh();
      onSaved(action === 'recover');
    } catch {
      setError('unavailable');
      setConfirming(false);
      if (usd) await onRefresh().catch(() => undefined);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} ref={editorRef} tabIndex={-1} className={`${mobile.editor} ${styles.panel} ${styles.manager}`}
      onChange={() => { setError(''); setConfirming(false); }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="t-title-3">{title}</h2>
        <span className={styles.currency}>{entry.currency}</span>
      </div>
      <p className="mt-2 text-sm text-white/70">
        {en ? 'Current' : '当前定价'} {format(before, terms.free)}
        {terms.sale && terms.until && activeAmount(terms, now) !== terms.regular &&
          ` · ${en ? 'Until' : '优惠至'} ${formatAdminTimestamp(terms.until, locale)} UTC+8`}
      </p>
      {pending && <p role="status" className={styles.note}>
        {en ? 'This checkout link is paused. Retry the same change after 45 seconds.' : '该付款链接已暂停。下方为待核对的目标价格，距上次操作 45 秒后可重试同一笔同步。'}
      </p>}
      {usd && !data.canDeliver && <p className={styles.note}>
        {en ? 'Card checkout is paused until webhook, licensing and email delivery are configured.' : '回调、授权签名或发信配置尚未齐备，英文页不会开放实际付款。'}
      </p>}
      {data.siteFree && entry.productId !== 'meteor-pass' && <p className={styles.note}>
        {en ? 'Site-wide free licensing takes priority.' : '全站限免优先，活动期间不会恢复收费。'}
      </p>}
      {usd && !data.canSync && <p className={styles.note}>
        {en ? 'Changing a USD price requires server-side Creem API access.' : '修改美元价格需要在服务器安全配置 CREEM_API_KEY。'}
      </p>}
      <fieldset disabled={busy || confirming} className="mt-6 min-w-0 space-y-5">
        <div className={styles.fields}>
          <label>{en ? 'Regular price' : '原价'} ({symbol})
            <input required inputMode="decimal" autoComplete="off" value={regular} readOnly={locked} onChange={e => setRegular(e.target.value)} />
          </label>
          <label>{en ? 'Sale price (optional)' : '优惠价（可选）'} ({symbol})
            <input inputMode="decimal" autoComplete="off" placeholder={en ? 'No discount' : '不设优惠'} value={free ? '' : sale}
              disabled={free} readOnly={locked} onChange={e => setSale(e.target.value)} />
          </label>
        </div>
        {!free && sale && <label className={styles.field}>
          {en ? 'Offer ends (UTC+8, optional)' : '优惠结束时间（北京时间，可选）'}
          <input type="datetime-local" value={end} readOnly={locked} onChange={e => setEnd(e.target.value)} />
          <small>{en ? 'The offer starts on save. Leave blank for no expiry.' : '保存后立即优惠，到期自动恢复原价。留空则持续优惠。'}</small>
        </label>}
        {eligible && <div>
          <label className={styles.check}>
            <input type="checkbox" checked={free} disabled={!data.licensing && !free} onChange={e => setFree(e.target.checked)} />
            {en ? 'Offer free lifetime licenses' : '免费领取永久激活码'}
          </label>
          <p className="text-sm leading-6 text-white/70">
            {en ? 'Pauses both payment options on this site for this product only. Existing codes remain valid.' : '仅对本产品生效，同时暂停站内人民币和美元付款入口。关闭后恢复收费，已发激活码继续有效。'}
          </p>
        </div>}
        {usd && <>
          <label className={styles.field}>
            {en ? 'Creem payment link' : 'Creem 付款链接'}
            <input required type="url" autoComplete="off" spellCheck={false} value={link} readOnly={!!pending} onChange={e => setLink(e.target.value)} />
            <small>{en ? 'Product ID' : '商品 ID'} · {entry.creemProductId}</small>
          </label>
          <label className={styles.check}>
            <input type="checkbox" disabled={!!pending || (!data.canSync && !terms.enabled)} checked={enabled} onChange={e => setEnabled(e.target.checked)} />
            {en ? 'Show payment link on English pricing page' : '在英文定价页开放此付款链接'}
          </label>
          {!entry.linkAllowed && <p className={styles.note}>{en ? 'Server settings block this link.' : '服务器环境配置已停用此链接，需先解除停用。'}</p>}
          <p className="text-sm leading-6 text-white/70">
            {en ? 'Price changes sync to Creem. Updating an offer replaces its managed discount code. Taxes are separate.' : '改价将同步到 Creem。调整优惠会替换本站为该商品创建的优惠码。税费由收银台另行计算。'}
          </p>
        </>}
      </fieldset>
      <div className={styles.preview} aria-live="polite">
        <span>{confirming ? (en ? 'Confirm change' : '确认调整') : (en ? 'Price preview' : '价格预览')}</span>
        <span className="tabular-nums">{format(before, terms.free)} → <strong>{free ? format(0, true) : proposed ? showMoney(proposed) : '—'}</strong></span>
      </div>
      {confirming && <p className="mt-3 text-sm leading-6 text-white/80">
        {usd
          ? (en ? 'Confirm these settings for this Creem product. Existing orders will not change.' : '请确认此商品的美元价格和付款入口设置。已生成的订单不受影响。')
          : (en ? 'Apply the change to new orders? Existing orders will not change.' : '确认对新订单应用这次调整？已生成的订单不受影响。')}
      </p>}
      {pending && !confirming && data.canSync && (
        <div className={styles.note}>
          <p>{observed
            ? (en ? `Creem reports ${showMoney(observed.observed)}. ${observed.sale ? `Active offer: ${showMoney(observed.sale)}. ` : ''}Use the verified terms and keep checkout paused?`
              : `Creem 标价为 ${showMoney(observed.observed)}。${observed.sale ? `已确认的优惠价为 ${showMoney(observed.sale)}。` : ''}确认采用核对结果并保持付款链接关闭？`)
            : (en ? 'If the target is wrong, read the current price from Creem. This does not change Creem.' : '如果目标价有误，可先核对 Creem 现价。此操作不会修改 Creem。')}</p>
          <button type="button" className="mt-2 min-h-11 underline underline-offset-4 disabled:opacity-60"
            disabled={busy || waiting} onClick={() => send('recover')}>
            {observed ? (en ? 'Use verified price and pause link' : '采用已核对的价格并关闭链接') : (en ? 'Check Creem price' : '核对 Creem 现价')}
          </button>
        </div>
      )}
      <div className={`mt-5 ${mobile.editorActions}`}>
        {error && <p role="alert" className="mb-3 text-sm leading-6 text-amber-200">
          {(errors[error] ?? errors.unavailable)[en ? 1 : 0]}
          <button type="button" className="ml-3 underline underline-offset-4" onClick={reload} disabled={busy}>{en ? 'Reload' : '重新载入'}</button>
        </p>}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <button type="button" className={styles.edit} onClick={confirming ? () => setConfirming(false) : onBack} disabled={busy}>
            {confirming ? (en ? 'Back' : '返回修改') : (en ? 'Cancel' : '取消')}
          </button>
          <button type="submit" disabled={busy || waiting || (!!pending && !data.canSync)} className={styles.primary}>
            {busy ? (en ? 'Saving…' : '保存中…') : confirming ? (en ? 'Confirm & save' : '确认保存')
              : pending ? (en ? 'Retry sync' : '重试同步') : (en ? 'Review changes' : '检查调整')}
          </button>
        </div>
      </div>
    </form>
  );
}
