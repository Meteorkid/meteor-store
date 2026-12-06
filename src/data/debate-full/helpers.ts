import type { ClassicStage, ClassicTurn } from '@/lib/debate-classics/types';

type Side = 'aff' | 'neg' | 'host';

/** 新批次允许用 [中文, 英文, 中文, 英文…] 的扁平写法，按顺序交替正反方。 */
type TurnInput = ClassicTurn[] | string[];

function normalizeTurns(input: TurnInput, first: Side = 'aff'): ClassicTurn[] {
  if (input.length === 0 || typeof input[0] !== 'string') return input as ClassicTurn[];
  const flat = input as string[];
  const turns: ClassicTurn[] = [];
  for (let i = 0; i < flat.length; i += 2) {
    const side: Side = i % 4 === 0 ? first : first === 'aff' ? 'neg' : 'aff';
    turns.push(turn(side, flat[i], flat[i + 1] ?? ''));
  }
  return turns;
}

/** 一个发言回合。side 只标正反方，具体是谁在说写在 stage 标题里。 */
export function turn(side: Side, zh: string, en: string): ClassicTurn {
  return { side, zh, en };
}

/** 七个阶段之一。label 是导航短名，title 是本段在场上实际进行的环节。 */
export function stage(
  id: string,
  kind: ClassicStage['kind'],
  labelZh: string,
  labelEn: string,
  titleZh: string,
  titleEn: string,
  duration: string,
  turns: ClassicTurn[],
): ClassicStage {
  return {
    id,
    kind,
    label: { zh: labelZh, en: labelEn },
    title: { zh: titleZh, en: titleEn },
    duration,
    turns,
  };
}

/** 新国辩 4v4 的固定七段：正一、反一、正质、反质、自由辩、反结、正结。 */
export function xinStages(args: {
  affOpening: [string, string];
  negOpening: [string, string];
  affCross: TurnInput;
  negCross: TurnInput;
  free: TurnInput;
  negClosing: [string, string];
  affClosing: [string, string];
  affOpeningTitle?: [string, string];
  negOpeningTitle?: [string, string];
  affCrossTitle?: [string, string];
  negCrossTitle?: [string, string];
  freeTitle?: [string, string];
  negClosingTitle?: [string, string];
  affClosingTitle?: [string, string];
}): ClassicStage[] {
  return [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      args.affOpeningTitle?.[0] ?? '正方一辩立论',
      args.affOpeningTitle?.[1] ?? 'Affirmative first speaker: constructive',
      '3:30',
      [turn('aff', args.affOpening[0], args.affOpening[1])],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方立论',
      'Negative opening',
      args.negOpeningTitle?.[0] ?? '反方一辩立论',
      args.negOpeningTitle?.[1] ?? 'Negative first speaker: constructive',
      '3:30',
      [turn('neg', args.negOpening[0], args.negOpening[1])],
    ),
    stage(
      'cross-aff',
      'cross',
      '正方质询',
      'Affirmative cross',
      args.affCrossTitle?.[0] ?? '正方二辩质询 · 反方三辩应答',
      args.affCrossTitle?.[1] ?? 'Affirmative second speaker questions the negative third',
      '2:30',
      normalizeTurns(normalizeTurns(args.affCross)),
    ),
    stage(
      'cross-neg',
      'cross',
      '反方质询',
      'Negative cross',
      args.negCrossTitle?.[0] ?? '反方二辩质询 · 正方三辩应答',
      args.negCrossTitle?.[1] ?? 'Negative second speaker questions the affirmative third',
      '2:30',
      normalizeTurns(args.negCross, 'neg'),
    ),
    stage(
      'free-debate',
      'free',
      '自由辩论',
      'Free debate',
      args.freeTitle?.[0] ?? '自由辩论',
      args.freeTitle?.[1] ?? 'Free debate',
      '4:00',
      normalizeTurns(normalizeTurns(args.free)),
    ),
    stage(
      'closing-neg',
      'closing',
      '反方结辩',
      'Negative closing',
      args.negClosingTitle?.[0] ?? '反方四辩结辩',
      args.negClosingTitle?.[1] ?? 'Negative fourth speaker: closing',
      '3:30',
      [turn('neg', args.negClosing[0], args.negClosing[1])],
    ),
    stage(
      'closing-aff',
      'closing',
      '正方结辩',
      'Affirmative closing',
      args.affClosingTitle?.[0] ?? '正方四辩结辩',
      args.affClosingTitle?.[1] ?? 'Affirmative fourth speaker: closing',
      '3:30',
      [turn('aff', args.affClosing[0], args.affClosing[1])],
    ),
  ];
}

/** 综艺/1v1 的七段：两边立论、两边开杠、自由辩、两边结辩。 */
export function openStages(args: {
  affOpening: [string, string];
  negOpening: [string, string];
  affCross: TurnInput;
  negCross: TurnInput;
  free: TurnInput;
  negClosing: [string, string];
  affClosing: [string, string];
  affOpeningTitle?: [string, string];
  negOpeningTitle?: [string, string];
  affCrossTitle?: [string, string];
  negCrossTitle?: [string, string];
  freeTitle?: [string, string];
  negClosingTitle?: [string, string];
  affClosingTitle?: [string, string];
}): ClassicStage[] {
  return [
    stage('opening-aff', 'opening', '正方立论', 'Affirmative opening', args.affOpeningTitle?.[0] ?? '正方立论', args.affOpeningTitle?.[1] ?? 'Affirmative opening', '3:00', [turn('aff', args.affOpening[0], args.affOpening[1])]),
    stage('opening-neg', 'opening', '反方立论', 'Negative opening', args.negOpeningTitle?.[0] ?? '反方立论', args.negOpeningTitle?.[1] ?? 'Negative opening', '3:00', [turn('neg', args.negOpening[0], args.negOpening[1])]),
    stage('cross-aff', 'cross', '正方开杠', 'Affirmative cross', args.affCrossTitle?.[0] ?? '正方开杠 / 质询', args.affCrossTitle?.[1] ?? 'Affirmative cross-examination', '2:30', normalizeTurns(args.affCross)),
    stage('cross-neg', 'cross', '反方开杠', 'Negative cross', args.negCrossTitle?.[0] ?? '反方开杠 / 质询', args.negCrossTitle?.[1] ?? 'Negative cross-examination', '2:30', normalizeTurns(args.negCross, 'neg')),
    stage('free-debate', 'free', '自由辩论', 'Free debate', args.freeTitle?.[0] ?? '自由辩论 / 奇袭', args.freeTitle?.[1] ?? 'Free debate / surprise challenge', '4:00', normalizeTurns(args.free)),
    stage('closing-neg', 'closing', '反方结辩', 'Negative closing', args.negClosingTitle?.[0] ?? '反方结辩', args.negClosingTitle?.[1] ?? 'Negative closing', '3:00', [turn('neg', args.negClosing[0], args.negClosing[1])]),
    stage('closing-aff', 'closing', '正方结辩', 'Affirmative closing', args.affClosingTitle?.[0] ?? '正方结辩', args.affClosingTitle?.[1] ?? 'Affirmative closing', '3:00', [turn('aff', args.affClosing[0], args.affClosing[1])]),
  ];
}
