import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products, localizeProduct } from '@/data/products';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'OpenSourcePage' });

  return {
    title: t('title'),
    description: t('description'),
    ...buildOpenGraphMetadata({ title: t('title'), description: t('description'), path: `/${locale}/open-source`, locale }),
  };
}

const languageColors: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'C#': '#178600',
  Swift: '#F05138',
  'C++': '#f34b7d',
  Rust: '#DEA584',
};

const glyphPaths: Record<string, React.ReactNode> = {
  omnicrawl: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </>
  ),
  'selection-translator': (
    <>
      <path d="M4 6h8M8 6v8M6 14h4M13 8h7M16.5 8v10M14 18h5" />
    </>
  ),
  'claude-phone-control': (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M10.5 6.5h3M12 18h.01" />
    </>
  ),
  'chakra-visualizer': (
    <>
      <path d="M12 3v9l7 4M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    </>
  ),
  'cursor-source-analyzer': (
    <>
      <path d="m9 8-4 4 4 4M15 8l4 4-4 4M13 5l-2 14" />
    </>
  ),
  maclike: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M7 9h4M7 12h7" />
    </>
  ),
};

function ProjectGlyph({ id }: { id: string }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-200/80">
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {glyphPaths[id] ?? <path d="m8 6-5 6 5 6M16 6l5 6-5 6" />}
      </svg>
    </span>
  );
}

const projectMeta: Record<string, { language: string; descKey?: string }> = {
  maclike: { language: 'C#' },
  'selection-translator': { language: 'Swift' },
  omnicrawl: { language: 'Python', descKey: 'descOmnicrawl' },
  'chakra-visualizer': { language: 'TypeScript', descKey: 'descChakraVisualizer' },
  'claude-phone-control': { language: 'TypeScript', descKey: 'descClaudePhoneControl' },
  'cursor-source-analyzer': { language: 'TypeScript', descKey: 'descCursorSourceAnalyzer' },
};

export default async function OpenSourcePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'OpenSourcePage' });

  const openSourceProducts = products.filter((p) => p.license);
  const localizedProducts = openSourceProducts.map((p) =>
    localizeProduct(p, locale as Locale),
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-16 pt-6 sm:pt-8">
        <div className="mx-auto max-w-5xl">
          {/* Hero */}
          <header className="border-b border-white/10 pb-4">
            <p className="t-eyebrow mb-1.5 flex items-center gap-2 text-emerald-300">
              <span aria-hidden className="h-px w-5 bg-current opacity-60" />
              Open Source
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="t-title-2 text-white">{t('title')}</h1>
              <p className="t-footnote max-w-2xl text-pretty text-white/60">{t('description')}</p>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 t-footnote text-white/45">
              <span><strong className="font-semibold text-white/80">{localizedProducts.length}</strong> {t('projects')}</span>
              <span><strong className="font-semibold text-white/80">MIT · Apache-2.0</strong> {t('license')}</span>
            </div>
          </header>

          {/* Project grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {localizedProducts.map((product) => {
              const meta = projectMeta[product.id];
              const lang = meta?.language || 'TypeScript';
              const langColor = languageColors[lang] || '#8b949e';
              const desc = meta?.descKey ? t(meta.descKey) : product.tagline;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="glass-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="mb-2.5 flex items-center gap-3">
                      <ProjectGlyph id={product.id} />
                      <h2 className="text-base font-semibold text-white transition-colors group-hover:text-emerald-300">
                        {product.name}
                      </h2>
                    </div>
                    <p className="mb-4 text-sm leading-relaxed text-gray-400">{desc}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    {/* Language dot */}
                    <span className="flex items-center gap-1.5">
                      <span
                        className="inline-block h-3 w-3 rounded-full"
                        style={{ backgroundColor: langColor }}
                      />
                      {lang}
                    </span>

                    {/* Platforms */}
                    <span className="flex flex-wrap gap-1">
                      {product.platforms.slice(0, 3).map((p) => (
                        <span
                          key={p}
                          className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[11px]"
                        >
                          {p}
                        </span>
                      ))}
                    </span>

                    {/* License */}
                    <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 text-[11px] text-emerald-300">
                      {product.license === 'mit' ? 'MIT' : 'Apache-2.0'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="mb-4 text-gray-400">
              {t('contribute')}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-gray-200"
            >
              {t('followGithub')}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
