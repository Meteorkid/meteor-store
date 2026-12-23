import type { ReactNode } from 'react';
import type { LocalizedProduct } from '@/data/products';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SHOW_PRICING } from '@/lib/constants';
import { hasLimitedFreeLicense } from '@/lib/software-licenses/offers';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { PAID_SOFTWARE_PRODUCT_IDS } from '@/lib/software-licenses/types';
import DownloadCard from './DownloadCard';
import { latestSnapshotRelease } from '@/data/product-changelog';

/** 下载区里的引导链接：与页面其他次级链接同一套视觉，可被键盘聚焦。 */
const licenseLinkClass =
  'rounded-sm text-violet-300 underline underline-offset-4 transition-colors hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400';

const iconMap: Record<string, { svg: ReactNode; color: string }> = {
  gitee: {
    svg: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.926c0 .982.796 1.778 1.778 1.778h4.455c.982 0 1.778-.796 1.778-1.778V14.52a.593.593 0 0 0-.593-.593h-4.453a.593.593 0 0 1-.592-.593v-1.482a.593.593 0 0 1 .593-.592h6.908a.593.593 0 0 1 .593.593v4.074a4.74 4.74 0 0 1-4.74 4.741H9.777a4.74 4.74 0 0 1-4.74-4.741V9.778a4.74 4.74 0 0 1 4.74-4.74h8.445l.852-.005z" />
      </svg>
    ),
    color: 'text-red-400',
  },
  pypi: {
    svg: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.585 11.692l4.83 2.79-4.83 2.79zm-1.005.582v5.58l-4.83-2.79zm6.84 2.208l4.83-2.79v5.58zm1.005-.582l-4.83-2.79 4.83-2.79zM9 .585l4.83 2.79L9 6.165zm-1.005.582v5.58L3.165 3.957zm6.84 2.208l4.83-2.79v5.58zm1.005-.582L11.01 0l4.83 2.793zM9.585 6.277l4.83 2.79-4.83 2.79zm-1.005.582v5.58l-4.83-2.79zm6.84 2.208l4.83-2.79v5.58zm1.005-.582l-4.83-2.79 4.83-2.79z" />
      </svg>
    ),
    color: 'text-blue-400',
  },
  npm: {
    svg: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323h13.837v13.229h-3.502v-9.727h-3.502v9.727H5.13z" />
      </svg>
    ),
    color: 'text-red-500',
  },
  dmg: {
    svg: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    color: 'text-violet-400',
  },
  zip: {
    svg: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    color: 'text-green-400',
  },
  github: {
    svg: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
    color: 'text-gray-400',
  },
};

export default async function DownloadSection({
  product,
  licenseClaimed = false,
  siteFreeEnabled = false,
  pricingHref = `/products/${product.id}#pricing`,
}: {
  product: LocalizedProduct;
  /** 当前账号是否已领过这款软件的永久激活码；由产品页查库后传入，组件本身不碰会话。 */
  licenseClaimed?: boolean;
  siteFreeEnabled?: boolean;
  pricingHref?: string;
}) {
  // 过滤掉 GitHub 图标项（商业策略调整后不再对外暴露 GitHub 源码链接）
  const downloads = product.downloads?.filter((d) => d.icon !== 'github') ?? [];
  if (!downloads.length) return null;

  const t = await getTranslations('ProductDetailPage');
  /**
   * 「下载即用、永久使用要激活码」的桌面软件才提示领码。
   * 线上 SOFTWARE_LICENSE_ENABLED=true 时 DMG 才放开成免费下载 + 7 天试用，
   * 开关关掉就跟着沉默，免得指一个不存在的入口。
   */
  const showLicenseHint = licenseClaimed || (SHOW_PRICING && isSoftwareLicensingEnabled()
    && (hasLimitedFreeLicense(product, siteFreeEnabled)
      || (PAID_SOFTWARE_PRODUCT_IDS as readonly string[]).includes(product.id)));
  const hintKey = downloads.every((download) => download.icon === 'pypi' || download.icon === 'npm')
    ? 'downloadHintPackage'
    : downloads.some((download) => download.gated) ? 'downloadHintGated' : 'downloadHint';

  return (
    <section id="download" className="mb-20 scroll-mt-24">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">Download</p>
      <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">{t('getTitle', { name: product.name })}</h2>
      <p className="mb-3 text-gray-400">{t(hintKey)}</p>
      {latestSnapshotRelease(product.id) ? (
        <p className="mb-8 text-sm text-white/50">
          {t('latestRelease', {
            tag: latestSnapshotRelease(product.id)?.tag ?? '',
            date: latestSnapshotRelease(product.id)?.published ?? '',
          })}
        </p>
      ) : (
        <div className="mb-5" />
      )}

      {/*
        开箱提示：安装包是 adhoc 签名，没做苹果公证，双击会被 Gatekeeper 拦。
        这段以前只写在 GitHub README 里，从站外点进来的人看不到，
        下载完就卡在「已损坏，无法打开」——那是整条漏斗里最贵的一次流失。
        包名必须取自 product.macBundleName，与 DMG 里的实际名一致，写错一个字符就白搭。
      */}
      {product.macBundleName && downloads.some((download) => download.icon === 'dmg' || download.icon === 'zip') ? (
        <div className="mb-6 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5">
          <p className="mb-2 text-sm font-semibold text-amber-200">{t('macInstallTitle')}</p>
          <p className="mb-3 text-sm leading-6 text-gray-300">{t('macInstallBody')}</p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-[13px] text-gray-200">
            <code>{`xattr -cr "/Applications/${product.macBundleName}"`}</code>
          </pre>
          <p className="mt-3 text-sm leading-6 text-gray-400">{t('macInstallAlt')}</p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {downloads.map((dl, i) => {
          const iconInfo = iconMap[dl.icon] || iconMap.github;
          // 下载地址一律由 /api/download 签发（私有 bucket），不在页面落地公开链接
          return (
            <div key={dl.id} className="flex flex-col">
              <DownloadCard
                productId={product.id}
                fileId={dl.id}
                pricingHref={pricingHref}
                label={dl.label}
                note={dl.note}
                icon={iconInfo.svg}
                iconColor={iconInfo.color}
                recommended={i === 0}
                gated={Boolean(dl.gated)}
                version={dl.version}
                sha256={dl.sha256}
              />
              {/*
                领取入口原本只在下方「定价方案」的免费档里，而页面顶部的主按钮直接
                把人锚点跳到本区块——下载完就以为流程结束了，装好发现只能试用 7 天，
                回头再找入口也找不到。这句把两条路接上，紧贴卡片、不额外占一屏。
                已领过就改成指路账户页，否则会引发重复领取的疑问。
              */}
              {showLicenseHint && dl.icon === 'dmg' ? (
                <p className="mt-3 px-1 text-[13px] leading-6 text-white/60">
                  {licenseClaimed
                    ? t.rich('licenseClaimOwned', {
                        account: chunks => (
                          <Link href="/account#software-licenses" className={licenseLinkClass}>
                            {chunks}
                          </Link>
                        ),
                      })
                    : t.rich(siteFreeEnabled ? 'licenseClaimNudge' : 'licenseBuyNudge', {
                        claim: chunks => (
                          <Link href={pricingHref} className={licenseLinkClass}>
                            {chunks}
                          </Link>
                        ),
                      })}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

    </section>
  );
}
