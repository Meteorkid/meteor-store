import type { AdmissionsApplication, AdmissionsWorkspace, AdmissionsWorkspaceKind } from './workspace-types';
import type { ProgrammeCard } from './programme';

export const WORKSPACE_BACKUP_FORMAT = 'meteor-admissions-workspace';

/** 本地优先工具通行的可移植备份：只包含用户自己的工作台数据，不含服务端字段。 */
export function buildWorkspaceBackup(
  kind: AdmissionsWorkspaceKind,
  year: number,
  workspace: AdmissionsWorkspace,
  exportedAt: string,
) {
  return {
    format: WORKSPACE_BACKUP_FORMAT,
    version: 1 as const,
    kind,
    year,
    exportedAt,
    workspace,
  };
}

function csvCell(value: unknown): string {
  const text = value === null || value === undefined ? '' : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(columns: ReadonlyArray<{ key: string; label: string }>, rows: ReadonlyArray<Record<string, unknown>>): string {
  return [
    columns.map(column => csvCell(column.label)).join(','),
    ...rows.map(row => columns.map(column => csvCell(row[column.key])).join(',')),
  ].join('\r\n');
}

const STAGE_LABELS: Record<AdmissionsApplication['stage'], { zh: string; en: string }> = {
  preparing: { zh: '准备中', en: 'Preparing' },
  submitted: { zh: '已提交', en: 'Submitted' },
  interview: { zh: '面试', en: 'Interview' },
  offer: { zh: '已获 offer', en: 'Offer received' },
  waitlisted: { zh: '候补', en: 'Waitlisted' },
  rejected: { zh: '未录取', en: 'Rejected' },
  accepted: { zh: '已接受', en: 'Accepted' },
  declined: { zh: '已放弃', en: 'Declined' },
};

/** 带 UTF-8 BOM，Excel 双击打开中文不乱码（参考 AdvisorRadar 的 utf-8-sig 导出）。 */
export function buildApplicationsCsv(
  applications: readonly AdmissionsApplication[],
  programmeByKey: ReadonlyMap<string, ProgrammeCard>,
  locale: 'zh' | 'en',
): string {
  const columns = locale === 'zh'
    ? [
      { key: 'university', label: '学校' }, { key: 'programme', label: '项目' }, { key: 'stage', label: '阶段' },
      { key: 'round', label: '轮次' }, { key: 'appliedOn', label: '提交日期' }, { key: 'decisionOn', label: '结果日期' },
      { key: 'offerDeadline', label: 'Offer 决定截止' }, { key: 'depositDeadline', label: '留位费截止' },
      { key: 'tuition', label: '学费' }, { key: 'scholarship', label: '奖学金' }, { key: 'notes', label: '备注' }, { key: 'updatedAt', label: '最后更新' },
    ]
    : [
      { key: 'university', label: 'University' }, { key: 'programme', label: 'Programme' }, { key: 'stage', label: 'Stage' },
      { key: 'round', label: 'Round' }, { key: 'appliedOn', label: 'Applied on' }, { key: 'decisionOn', label: 'Decision date' },
      { key: 'offerDeadline', label: 'Offer deadline' }, { key: 'depositDeadline', label: 'Deposit deadline' },
      { key: 'tuition', label: 'Tuition' }, { key: 'scholarship', label: 'Scholarship' }, { key: 'notes', label: 'Notes' }, { key: 'updatedAt', label: 'Updated at' },
    ];
  const rows = applications.map(application => {
    const programme = programmeByKey.get(application.programmeKey);
    const round = programme?.rounds.find(item => item.id === application.roundId) ?? null;
    return {
      university: programme?.university ?? '',
      programme: programme?.programmeZh || programme?.programme || application.programmeKey,
      stage: STAGE_LABELS[application.stage][locale],
      round: round?.details.roundName ?? '',
      appliedOn: application.appliedOn ?? '',
      decisionOn: application.decisionOn ?? '',
      offerDeadline: application.offerDeadline ?? '',
      depositDeadline: application.depositDeadline ?? '',
      tuition: application.tuitionText || programme?.details?.tuitionText || '',
      scholarship: application.scholarshipText,
      notes: application.notes,
      updatedAt: application.updatedAt,
    };
  });
  return `\ufeff${toCsv(columns, rows)}`;
}

function markdownCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

/** 复制给同学/自己存档的对比结论；只包含表格里已经展示的内容。 */
export function buildCompareMarkdown(
  headers: ReadonlyArray<{ name: string; university: string }>,
  rows: ReadonlyArray<{ label: string; values: readonly string[] }>,
  locale: 'zh' | 'en',
): string {
  const title = locale === 'zh' ? '横向对比' : 'Side-by-side comparison';
  const lines = [
    `# ${title}`,
    '',
    `| ${locale === 'zh' ? '项目' : 'Programme'} | ${headers.map(header => markdownCell(`${header.name} · ${header.university}`)).join(' | ')} |`,
    `|${['---', ...headers.map(() => '---')].join('|')}|`,
    ...rows.map(row => `| ${markdownCell(row.label)} | ${row.values.map(markdownCell).join(' | ')} |`),
  ];
  return lines.join('\n');
}