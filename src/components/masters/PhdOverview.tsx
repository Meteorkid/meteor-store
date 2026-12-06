'use client';

import { Link } from '@/i18n/navigation';

interface PhdOverviewProps {
  locale: 'zh' | 'en';
  year: number;
  workspaceHref: string;
  catalogueHref: string;
  roundCount: number;
  schoolCount: number;
}

const TEXT = {
  zh: {
    eyebrow: '博士申请路径',
    title: '先定研究方向，再找导师和项目',
    hint: '博士与授课型硕士的决策顺序不同：研究方向与导师接收意向优先，项目、奖学金和截止日期随后。',
    supervisor: '导师库',
    supervisorTitle: '先确认谁在招生',
    supervisorHint: '按学校、研究方向和招生状态筛选，记录套磁状态与下次跟进。',
    projects: '研究型项目',
    projectsTitle: '把轮次和奖学金放在一起',
    projectsHint: '查看 MPhil / PhD 的公开轮次、材料截止和奖学金节点。',
    applications: '申请跟踪',
    applicationsTitle: '从套磁到 offer',
    applicationsHint: '记录申请、面试、推荐信和 offer，避免只靠邮件和表格。',
    open: '打开',
    supervisorMeta: '按方向筛选导师',
    projectsMeta: '{schools} 所学校 · {rounds} 个轮次',
    applicationsMeta: '准备 → 提交 → offer',
  },
  en: {
    eyebrow: 'PhD application path',
    title: 'Set the research direction before choosing a supervisor',
    hint: 'PhD decisions run in a different order from taught master’s: research fit and supervisor availability come first, then programmes, funding and deadlines.',
    supervisor: 'Supervisor library',
    supervisorTitle: 'Check who is accepting students',
    supervisorHint: 'Filter by university, research area and availability; track outreach and the next follow-up.',
    projects: 'Research programmes',
    projectsTitle: 'See rounds and funding together',
    projectsHint: 'Review published MPhil / PhD rounds, document deadlines and funding milestones.',
    applications: 'Application tracker',
    applicationsTitle: 'From outreach to offer',
    applicationsHint: 'Track applications, interviews, references and offers without relying on email threads.',
    open: 'Open',
    supervisorMeta: 'Filter by research area',
    projectsMeta: '{schools} universities · {rounds} rounds',
    applicationsMeta: 'Prepare → submit → offer',
  },
} as const;

function fill(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), template);
}

export default function PhdOverview({ locale, year, workspaceHref, catalogueHref, roundCount, schoolCount }: PhdOverviewProps) {
  const copy = TEXT[locale];
  const cards = [
    {
      step: '01',
      eyebrow: copy.supervisor,
      title: copy.supervisorTitle,
      hint: copy.supervisorHint,
      href: `${workspaceHref}&tab=supervisors`,
      tone: 'border-amber-300/20 bg-amber-400/[0.055]',
      accent: 'text-amber-200',
      meta: copy.supervisorMeta,
    },
    {
      step: '02',
      eyebrow: copy.projects,
      title: copy.projectsTitle,
      hint: copy.projectsHint,
      href: `${catalogueHref}?year=${year}&view=time`,
      tone: 'border-sky-300/20 bg-sky-400/[0.05]',
      accent: 'text-sky-200',
      meta: fill(copy.projectsMeta, { schools: schoolCount, rounds: roundCount }),
    },
    {
      step: '03',
      eyebrow: copy.applications,
      title: copy.applicationsTitle,
      hint: copy.applicationsHint,
      href: `${workspaceHref}&tab=applications`,
      tone: 'border-emerald-300/20 bg-emerald-400/[0.05]',
      accent: 'text-emerald-200',
      meta: copy.applicationsMeta,
    },
  ] as const;

  return <section aria-labelledby="phd-overview-title" className="mt-4 rounded-2xl border border-white/[0.09] bg-white/[0.018] p-3 sm:p-4">
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
        <h2 id="phd-overview-title" className="mt-1 t-title-3 text-white">{copy.title}</h2>
      </div>
      <p className="max-w-xl t-footnote leading-5 text-white/45">{copy.hint}</p>
    </div>
    <div className="mt-3 grid gap-2 md:grid-cols-3">
      {cards.map(card => <Link key={card.step} href={card.href} className={`group flex min-h-32 flex-col justify-between rounded-xl border p-3 transition-colors hover:bg-white/[0.04] ${card.tone}`}>
        <div>
          <p className={`t-eyebrow ${card.accent}`}>{card.step} · {card.eyebrow}</p>
          <h3 className="mt-1 t-title-4 text-white">{card.title}</h3>
          <p className="mt-1 t-footnote leading-5 text-white/50">{card.hint}</p>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 t-footnote text-white/40">
          <span className="tabular-nums">{card.meta}</span>
          <span className={`inline-flex items-center gap-1 ${card.accent}`}>{copy.open} <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span></span>
        </div>
      </Link>)}
    </div>
  </section>;
}
