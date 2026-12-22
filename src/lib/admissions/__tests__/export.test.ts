import { describe, expect, it } from 'vitest';
import { EMPTY_ADMISSIONS_WORKSPACE, AdmissionsApplicationSchema } from '../workspace-types';
import type { ProgrammeCard } from '../programme';
import { buildApplicationsCsv, buildCompareMarkdown, buildWorkspaceBackup, toCsv } from '../export';

const programme = {
  key: 'p_hong_kong_demo1',
  kind: 'masters',
  region: 'hong-kong',
  university: 'Example University',
  programme: 'MSc Computer Science',
  programmeZh: '计算机科学硕士',
  subject: 'Computer Science',
  studyType: 'taught',
  studyMode: 'Full-time',
  intakeLabels: ['2027 Fall'],
  rounds: [],
  nextRound: null,
  details: null,
} as unknown as ProgrammeCard;

const application = AdmissionsApplicationSchema.parse({
  programmeKey: 'p_hong_kong_demo1',
  roundId: null,
  stage: 'offer',
  appliedOn: '2026-11-01',
  decisionOn: null,
  offerDeadline: '2027-02-01',
  depositDeadline: '2027-01-15',
  tuitionText: 'HK$ 150,000',
  scholarshipText: '待定, "全额"',
  notes: '第一行\n第二行',
  updatedAt: '2026-12-20T00:00:00.000Z',
});

describe('工作台导出', () => {
  it('备份包含格式、版本与工作台数据', () => {
    const backup = buildWorkspaceBackup('masters', 2027, EMPTY_ADMISSIONS_WORKSPACE, '2026-12-22T00:00:00.000Z');
    expect(backup.format).toBe('meteor-admissions-workspace');
    expect(backup.version).toBe(1);
    expect(backup.kind).toBe('masters');
    expect(backup.workspace).toEqual(EMPTY_ADMISSIONS_WORKSPACE);
  });

  it('CSV 转义引号、逗号与换行', () => {
    const csv = toCsv([{ key: 'a', label: '名称' }, { key: 'b', label: '备注' }], [{ a: 'A,B', b: '他说"好"\n第二行' }]);
    expect(csv).toBe('名称,备注\r\n"A,B","他说""好""\n第二行"');
  });

  it('申请 CSV 带 BOM 和中文表头，使用中文专业名', () => {
    const csv = buildApplicationsCsv([application], new Map([[programme.key, programme]]), 'zh');
    expect(csv.startsWith('\ufeff')).toBe(true);
    expect(csv).toContain('学校,项目,阶段');
    expect(csv).toContain('Example University,计算机科学硕士,已获 offer');
    expect(csv).toContain('2027-01-15');
  });

  it('对比 Markdown 转义竖线并保留列顺序', () => {
    const md = buildCompareMarkdown(
      [{ name: '计算机科学硕士', university: 'A 大学' }, { name: '数据科学硕士', university: 'B 大学' }],
      [{ label: '学费', values: ['10 万 | 每年', '12 万'] }],
      'zh',
    );
    expect(md).toContain('# 横向对比');
    expect(md).toContain('| 计算机科学硕士 · A 大学 | 数据科学硕士 · B 大学 |');
    expect(md).toContain('| 学费 | 10 万 \\| 每年 | 12 万 |');
  });
});