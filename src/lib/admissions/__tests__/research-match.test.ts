import { describe, expect, it } from 'vitest';
import { matchResearchAreas, researchInterestGroups } from '../research-match';

describe('导师研究方向匹配', () => {
  it('中文兴趣能命中英文方向', () => {
    const areas = ['Artificial Intelligence', 'Natural Language Processing', 'Computer Vision'];
    expect(matchResearchAreas(areas, '人工智能')).toEqual(['Artificial Intelligence']);
    expect(matchResearchAreas(areas, '自然语言处理')).toEqual(['Natural Language Processing']);
    expect(matchResearchAreas(areas, '计算机视觉')).toEqual(['Computer Vision']);
  });

  it('缩写和全称归到同一组', () => {
    expect(matchResearchAreas(['Machine Learning', 'Data Science'], 'ML')).toEqual(['Machine Learning']);
    expect(matchResearchAreas(['Human-Computer Interaction'], 'HCI')).toEqual(['Human-Computer Interaction']);
  });

  it('不把 ai 当成任意单词的子串', () => {
    expect(researchInterestGroups('fairness').has('ai')).toBe(false);
    expect(researchInterestGroups('AI').has('ai')).toBe(true);
  });

  it('保留导师方向的原始措辞，并支持未归组的具体方向', () => {
    expect(matchResearchAreas(['Federated Learning'], 'federated learning')).toEqual(['Federated Learning']);
    expect(matchResearchAreas(['Robotics'], '机器人')).toEqual(['Robotics']);
  });

  it('空兴趣不产生匹配，避免默认把所有导师标成匹配', () => {
    expect(matchResearchAreas(['Artificial Intelligence'], '')).toEqual([]);
  });
});
