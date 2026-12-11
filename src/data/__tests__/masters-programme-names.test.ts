import { describe, expect, it } from 'vitest';
import { standardChineseProgrammeName } from '@/data/masters-programme-names';

describe('standardChineseProgrammeName', () => {
  it('keeps taught masters names distinct', () => {
    expect(standardChineseProgrammeName('MSc Computer Science', '计算机科学')).toBe('计算机科学理学硕士');
    expect(standardChineseProgrammeName('MSc in Advanced Computer Science', '高级计算机科学')).toBe(
      '高级计算机科学理学硕士',
    );
  });

  it('translates research degrees by their real level, not as a masters', () => {
    expect(standardChineseProgrammeName('Computer Science PhD', '计算机科学')).toBe('计算机科学博士');
    expect(standardChineseProgrammeName('PhD Computer Science', '计算机科学')).toBe('计算机科学博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy', '计算机科学')).toBe('哲学博士（PhD）');
    expect(standardChineseProgrammeName('Doctor of Philosophy, School of Computing', '计算机科学')).toBe('计算机科学博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Engineering)', '工程学')).toBe('工程学博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Computer Science and Engineering)', '计算机科学与工程')).toBe('计算机科学与工程博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Computing and Data Science)', '计算机科学与数据科学')).toBe('计算机科学与数据科学博士');
    expect(standardChineseProgrammeName('Computing Research PhD', '计算机科学')).toBe('计算机科学博士（Computing Research）');
    expect(standardChineseProgrammeName('Computer Science (4 Year Programme) MPhil/PhD', '计算机科学')).toBe('计算机科学博士（4 年制 MPhil/PhD）');
    expect(standardChineseProgrammeName('Doctor of Philosophy (PhD Thesis: Computer Science)', '计算机科学')).toBe('计算机科学博士（PhD Thesis）');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Faculty of Information Technology)', '信息技术')).toBe('信息技术博士（Faculty of Information Technology）');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Computer Science)', '计算机科学')).toBe('计算机科学博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy (Information Systems Technology and Design)', '信息系统')).toBe('信息系统技术与设计博士');
    expect(standardChineseProgrammeName('Doctor of Philosophy - Engineering and IT', '计算机与信息系统')).toBe('工程与信息技术博士');
    expect(standardChineseProgrammeName('Computer Science MPhil/PhD', '计算机科学')).toBe(
      '计算机科学哲学硕士/博士（MPhil/PhD）',
    );
    expect(standardChineseProgrammeName('MPhil/PhD Computer Science', '计算机科学')).toBe(
      '计算机科学哲学硕士/博士（MPhil/PhD）',
    );
    expect(standardChineseProgrammeName('Computer Science Research MPhil/PhD', '计算机科学')).toBe(
      '计算机科学研究哲学硕士/博士（MPhil/PhD）',
    );
    expect(standardChineseProgrammeName('Computer Science by Research MSc', '计算机科学')).toBe(
      '计算机科学研究硕士（MSc by Research）',
    );
    expect(standardChineseProgrammeName('Computing Science PhD', '计算科学')).not.toContain('硕士');
  });
});
