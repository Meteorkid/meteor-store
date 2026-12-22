import type { AdmissionsProfile, AdmissionsSupervisor } from './workspace-types';
import { matchResearchAreas } from './research-match';

/**
 * 套磁/联系导师只生成可编辑的提纲，不编造论文、成绩或经历，也不自动发送。
 * 参考 SuperviScore、AdvisorRadar 和 baoyan-radar 的“草稿 + 手动确认”做法。
 */
export function buildOutreachDraft(
  supervisor: Pick<AdmissionsSupervisor, 'name' | 'title' | 'university' | 'researchAreas' | 'recentWork' | 'acceptingStatus'>,
  profile: Pick<AdmissionsProfile, 'researchInterests' | 'targetIntake' | 'publications'> | null,
  locale: 'zh' | 'en',
): string {
  const matched = matchResearchAreas(supervisor.researchAreas, profile?.researchInterests ?? '');
  const areas = (matched.length ? matched : supervisor.researchAreas).slice(0, 3);
  const areaText = areas.join(locale === 'zh' ? '、' : ', ') || (locale === 'zh' ? '您的研究方向' : 'your research areas');
  const interests = profile?.researchInterests.trim() || (locale === 'zh' ? '（请补充你的研究方向）' : '(add your research interests)');
  const intake = profile?.targetIntake.trim() || (locale === 'zh' ? '下一学年' : 'the next intake');
  const recent = supervisor.recentWork.trim().slice(0, 180);

  if (locale === 'zh') {
    const lines = [
      `主题：咨询 ${intake} 研究生名额（${areas[0] ?? '研究方向'}）`,
      '',
      `${supervisor.name} 老师，您好：`,
      '',
      `我是正在准备 ${intake} 研究生申请的学生，目前的研究兴趣是：${interests}。我在 ${supervisor.university} 的导师库中看到您的研究方向包括 ${areaText}。`,
    ];
    if (recent) lines.push(`我也留意到您近期的工作：${recent}。`);
    lines.push(
      '',
      `想向您确认：您 ${intake} 是否计划招收研究生？如果方便，我希望进一步了解您课题组的安排，并在准备完成后附上简历、成绩单和研究兴趣说明。`,
      '',
      '感谢您的时间，期待您的回复。',
    );
    return lines.join('\n');
  }

  const lines = [
    `Subject: Enquiry about ${intake} research places (${areas[0] ?? 'research area'})`,
    '',
    `Dear Professor ${supervisor.name},`,
    '',
    `I am preparing an application for ${intake} and my research interests are: ${interests}. I saw on the ${supervisor.university} supervisor directory that your research areas include ${areaText}.`,
  ];
  if (recent) lines.push(`I also noted your recent work: ${recent}.`);
  lines.push(
    '',
    `Could you confirm whether you plan to take research students for ${intake}? If helpful, I would be glad to share my CV, transcript and a short research statement once they are ready.`,
    '',
    'Thank you for your time.',
  );
  return lines.join('\n');
}