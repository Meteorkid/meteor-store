'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import ProductLogo from '@/components/ProductLogo';
import { formatAdminTimestamp } from '@/lib/admin-date';
import { activeAmount, isFreeProduct, priceLabels, type AdminPrice, type Currency, type PriceDashboard, type PriceTerms } from '@/lib/pricing/model';
import { useAdminEditorFocus } from './useAdminEditorFocus';
import PriceEditor from './PriceEditor';
import mobile from './AdminMobile.module.css';
import styles from './PriceManager.module.css';

type Locale = 'zh' | 'en';
const plans: Record<string, Record<Locale, string>> = {
  lifetime: { zh: '永久买断', en: 'Lifetime' },
  annual: { zh: '年付', en: 'Annual' },
  monthly: { zh: '月付', en: 'Monthly' },
};

function amount(value: number, currency: Currency) {
  return `${currency === 'USD' ? '$' : '¥'}${(value / 100).toFixed(2)}`;
}

function productName(row: AdminPrice, locale: Locale) {
  return `${priceLabels[row.productId][locale]} · ${plans[row.planId][locale]}`;
}

function Mark({ id }: { id: string }) {
  if (id === 'meteor-pass') return <span className={styles.pass} aria-hidden>✦</span>;
  const ids = id === 'mac-desktop-bundle' ? ['xisland', 'xnook'] : [id];
  return <span className={styles.logos}>{ids.map(app =>
    <ProductLogo key={app} src={`/products/${app}/logo.webp`} size={ids.length === 1 ? 36 : 28} />
  )}</span>;
}

function History({ data, locale }: { data: PriceDashboard; locale: Locale }) {
  const en = locale === 'en';
  const summary = (row: AdminPrice, terms: PriceTerms, at: string) => {
    const current = activeAmount(terms, Date.parse(at));
    const parts = [amount(terms.regular, row.currency)];
    if (current !== terms.regular) parts.push(`${en ? 'Offer' : '优惠'} ${amount(current, row.currency)}`);
    if (terms.until) parts.push(formatAdminTimestamp(terms.until, locale));
    if (terms.free) parts.push(en ? 'Free' : '限免');
    if (terms.enabled === false) parts.push(en ? 'Link off' : '链接关闭');
    return parts.join(' · ');
  };
  return (
    <section aria-labelledby="history-title" className="mt-9">
      <h2 id="history-title" className="t-title-4">{en ? 'Recent changes' : '最近调价'}</h2>
      {data.history.length === 0 && <p className="mt-3 text-sm text-white/65">{en ? 'Changes will appear here after you save.' : '暂无调价记录。保存后可在这里查看改价人和调整前后的价格。'}</p>}
      <ol className="mt-3 divide-y divide-white/10">
        {data.history.map(log => {
          const row = data.entries.find(item => item.key === log.key);
          if (!row) return null;
          return (
            <li key={log.id} className="flex flex-wrap justify-between gap-x-6 gap-y-2 py-3 text-sm">
              <div>
                <p className="font-medium">{productName(row, locale)} · {row.currency}
                  {log.action === 'pricing.sync' && <span className="ml-2 text-white/65">{en ? 'Sync requested' : '发起同步'}</span>}
                </p>
                <p className="mt-1 tabular-nums text-white/75">{summary(row, log.before, log.at)} → {summary(row, log.after, log.at)}</p>
              </div>
              <div className="t-footnote text-white/65 sm:text-right">
                <p>{log.by}</p><time dateTime={log.at}>{formatAdminTimestamp(log.at, locale)} UTC+8</time>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function PriceManager({ initial, locale }: {
  initial: PriceDashboard; locale: Locale;
}) {
  const en = locale === 'en';
  const [data, setData] = useState(initial);
  const [currency, setCurrency] = useState<Currency>('CNY');
  const [editing, setEditing] = useState<string>();
  const [notice, setNotice] = useState('');
  const [failure, setFailure] = useState('');
  const [now, setNow] = useState(initial.asOf);
  const selected = data.entries.find(row => row.key === editing);
  const { editorRef, listRef } = useAdminEditorFocus<HTMLDivElement>(!!selected, editing);
  const freeIds = data.entries.filter(row => row.terms.free).map(row => row.productId);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);

  async function refresh() {
    const response = await fetch('/api/admin/pricing', { cache: 'no-store' });
    if (!response.ok) throw new Error('unavailable');
    const updated: PriceDashboard = await response.json();
    setData(updated);
    setNow(updated.asOf);
    return updated;
  }

  if (selected) return (
    <PriceEditor
      key={selected.revision + selected.key}
      entry={selected} data={data} locale={locale} now={now}
      title={productName(selected, locale)} editorRef={editorRef}
      onBack={() => setEditing(undefined)}
      onRefresh={refresh} failure={failure} setFailure={setFailure}
      onSaved={recovered => {
        setEditing(undefined);
        setNotice(recovered
          ? (en ? 'Creem price recovered. Check discounts in Creem before enabling the link.' : '已采用核对后的 Creem 标价，链接保持关闭。请核实店铺优惠后再启用。')
          : (en ? 'Price settings saved.' : '保存成功，价格设置已更新。'));
      }}
    />
  );

  return (
    <div ref={listRef} tabIndex={-1} className={`${mobile.list} ${styles.manager}`}>
      <div className={styles.toolbar}>
        <div role="group" aria-label={en ? 'Currency' : '选择币种'} className={styles.tabs}>
          {(['CNY', 'USD'] as const).map(code => (
            <button type="button" key={code} aria-pressed={currency === code}
              onClick={() => { setCurrency(code); setNotice(''); }}>
              {code === 'CNY' ? (en ? '¥ CNY' : '¥ 人民币') : (en ? '$ USD' : '$ 美元')}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 text-sm text-white/70">
          <span>{currency === 'CNY' ? (en ? 'Alipay & WeChat Pay' : '支付宝 · 微信支付') : (en ? 'Creem · One-time payments' : 'Creem · 一次性付款')}</span>
          <Link href={currency === 'USD' ? '/pricing#international' : en ? '/pricing?currency=CNY#pricing' : '/pricing#pricing'}
            locale={currency === 'USD' ? 'en' : locale} target="_blank" rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 text-white/85 underline underline-offset-4">
            {en ? 'View pricing' : '查看定价页'} <span aria-hidden>↗</span>
          </Link>
        </div>
      </div>
      {notice && <p role="status" className={styles.note}>{notice}</p>}
      {data.siteFree && <p className={styles.note}>
        {en ? 'Site-wide free licenses override software prices. ' : '全站限免已开启，软件和效率包的付费价会在活动结束后恢复。'}
        <Link className="underline underline-offset-4" href="/admin/commerce">{en ? 'Manage offer' : '管理全站限免'}</Link>
      </p>}
      {currency === 'USD' && !data.canDeliver && <p className={styles.note}>
        {en ? 'Checkout is paused until webhook, licensing and email delivery are ready.' : '回调、软件授权或邮件服务尚未就绪，英文页暂不开放付款。'}
      </p>}
      {currency === 'USD' && !data.canSync && <p className={styles.note}>
        {en ? 'Creem API access is not configured. Prices are read-only. You can still pause a link.' : '服务器尚未配置 Creem API 密钥。美元售价暂时只读，仍可关闭付款链接。'}
      </p>}
      <section aria-label={currency} className={styles.table}>
        <div className={styles.heading} aria-hidden>
          <span>{en ? 'Product' : '产品'}</span><span>{en ? 'Plan' : '授权周期'}</span>
          <span>{en ? 'Price' : '当前售价'}</span><span>{en ? 'Status' : '状态'}</span>
        </div>
        {data.entries.filter(row => row.currency === currency).map(row => {
          const current = activeAmount(row.terms, now);
          const sale = current < row.terms.regular;
          const free = isFreeProduct(row.productId, data.siteFree, freeIds);
          const off = currency === 'USD' && (!row.terms.enabled || !row.linkAllowed);
          const state = row.pending ? (en ? 'Verify' : '待核对') : free ? (en ? 'Free' : '限免中')
            : off ? (en ? 'Link off' : '链接关闭') : sale ? (en ? 'Discount' : '优惠中') : (en ? 'Regular' : '常规价');
          return (
            <div key={row.key} className={styles.row}>
              <div className={styles.product}><Mark id={row.productId} />
                <span>{priceLabels[row.productId][locale]}</span>
              </div>
              <span className={styles.plan}>{plans[row.planId][locale]}</span>
              <div className={styles.amount}>
                <strong>{free ? (en ? 'Free' : '免费') : amount(current, currency)}</strong>
                {(sale || free) && <s>{amount(row.terms.regular, currency)}</s>}
              </div>
              <span className={styles.state} data-tone={row.pending || off ? 'warning' : free || sale ? 'offer' : 'default'}>{state}</span>
              <button type="button" className={styles.edit} aria-label={`${en ? 'Edit' : '编辑'} ${productName(row, locale)}`}
                onClick={() => { setNotice(''); setFailure(''); setEditing(row.key); }}>
                {row.pending ? (en ? 'Review' : '核对') : (en ? 'Edit' : '编辑')}
              </button>
            </div>
          );
        })}
      </section>
      <History data={data} locale={locale} />
    </div>
  );
}
