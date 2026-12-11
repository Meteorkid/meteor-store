import { savePhdRound } from '@/lib/phd/service';
import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * 发布香港五校计算机博士的首批 2027/28 轮次。
 *
 * 只写官网直接给出的日期或明确“滚动至名额填满”的状态：
 * - CUHK 主轮/补录、PolyU 9 月入学、HKBU 主轮/补录为官网明确日期；
 * - HKUST 常规申请没有统一截止日，保留“滚动审理”而不编日期；
 * - CityU 只发布 HKPFS 的 2026-12-01 截止，常规轮次不猜。
 *
 * 必须先于 seed-admissions-verified.ts 运行，后者会校验 P1 key 是否存在已发布轮次。
 */
const VERIFIED_ON = '2026-12-07';

const rounds: MastersRoundInput[] = [
  {
    id: 'phd-hkust-cse-2027-regular',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港科技大学',
      programme: 'PhD in Computer Science and Engineering',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年（持相关研究型硕士可 3 年）',
      intakeLabel: '2027 年秋季入学',
      applicantGroup: 'CSE 博士常规申请者；HKPFS 申请者另按奖学金轮次',
      roundName: '常规申请（滚动审理）',
      eventType: 'application',
      opensOn: null,
      openingNote: 'CSE 提前批 2026-08-15 已截止；常规申请持续处理至名额填满。',
      openingState: 'open',
      deadlineStatus: 'unverified',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '常规申请持续至名额填满，官网未设统一截止日',
      rolling: true,
      mayCloseEarly: true,
      officialUrl: 'https://cse.hkust.edu.hk/pg/admissions/recruiting/',
      sourceNote: 'HKUST CSE 2027 秋季提前批页：提前批 2026-08-15 截止，常规申请持续处理至名额填满；不把提前批日期冒充常规截止。',
    },
  },
  {
    id: 'phd-cuhk-cse-2027-main',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港中文大学',
      programme: 'PhD in Computer Science and Engineering',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3 年（持研究型硕士可 2 年）',
      intakeLabel: '2027/28 入学',
      applicantGroup: 'CUHK CSE MPhil-PhD 博士 stream 常规申请者',
      roundName: '主轮',
      eventType: 'application',
      opensOn: '2026-09-01',
      openingNote: 'CUHK 研究生院申请系统 2026-09-01 开放。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-01',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2026-12-01 主轮截止',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.cse.cuhk.edu.hk/admission/mphil-phd/regular-admission/',
      sourceNote: 'CUHK 研究生院 2027/28 申请截止页：Computer Science and Engineering 研究型项目主轮 2026-12-01。',
    },
  },
  {
    id: 'phd-cuhk-cse-2027-clearing',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港中文大学',
      programme: 'PhD in Computer Science and Engineering',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3 年（持研究型硕士可 2 年）',
      intakeLabel: '2027/28 入学',
      applicantGroup: 'CUHK CSE 博士补录申请者；仅剩名额时考虑',
      roundName: '补录轮',
      eventType: 'application',
      opensOn: null,
      openingNote: '补录仅在主轮后仍有名额时开放。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-03-31',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2027-03-31 补录截止（视名额）',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://www.cse.cuhk.edu.hk/admission/mphil-phd/regular-admission/',
      sourceNote: 'CUHK 研究生院 2027/28 申请截止页：Computer Science and Engineering 研究型项目补录 2027-03-31，视名额。',
    },
  },
  {
    id: 'phd-cityu-cs-2027-hkpfs',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港城市大学',
      programme: 'PhD in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年（持研究型硕士可 3 年）',
      intakeLabel: '2027/28 入学',
      applicantGroup: 'CityU CS 的 HKPFS 博士奖学金申请者；常规申请轮次另查项目页',
      roundName: 'HKPFS 奖学金考虑截止',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'HKPFS 需先在 RGC 系统登记，再向 CityU 提交完整申请。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-01',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2026-12-01 HKPFS 截止（香港时间 23:59）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.cityu.edu.hk/pg/hong-kong-phd-fellowship-scheme/about-the-scheme',
      sourceNote: 'CityU 2027/28 HKPFS 页面：RGC 系统登记与 CityU 完整申请均在 2026-12-01 截止；此轮只代表 HKPFS，不冒充常规申请截止。',
    },
  },
  {
    id: 'phd-polyu-comp-2027-main',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港理工大学',
      programme: 'PhD in Computing',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年（持 MPhil/研究型学位可 3 年）',
      intakeLabel: '2027 年 9 月入学',
      applicantGroup: 'PolyU COMP 博士 2027 年 9 月入学申请者',
      roundName: '2027 年 9 月入学主轮',
      eventType: 'application',
      opensOn: '2026-09-01',
      openingNote: 'PolyU 2027/28 研究型学位申请期自 2026-09-01 起。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-05-31',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2027-05-31 申请截止',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://www.polyu.edu.hk/study/pg/rpg/2027/comp',
      sourceNote: 'PolyU COMP 2027 年 9 月入学项目页：申请截止 2027-05-31；个别院系可能更早。',
    },
  },
  {
    id: 'phd-hkbu-cs-2027-main',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港浸会大学',
      programme: 'PhD in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年',
      intakeLabel: '2027 年 9 月入学',
      applicantGroup: 'HKBU CS 博士常规申请者',
      roundName: '常规轮',
      eventType: 'application',
      opensOn: '2026-09-01',
      openingNote: 'HKBU 研究生院 2027/28 申请 2026-09-01 开放。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-01',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2026-12-01 常规轮截止',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://gs.hkbu.edu.hk/programmes/doctor-of-philosophy-master-of-philosophy-department-of-computer-science',
      sourceNote: 'HKBU CS 项目页 2027/28 重要日期：常规轮 2026-12-01，补录 2027-04-15。',
    },
  },
  {
    id: 'phd-hkbu-cs-2027-clearing',
    intakeYear: 2027,
    region: 'hong-kong',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: '香港浸会大学',
      programme: 'PhD in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年',
      intakeLabel: '2027 年 9 月入学',
      applicantGroup: 'HKBU CS 博士补录申请者；视名额',
      roundName: '补录轮',
      eventType: 'application',
      opensOn: null,
      openingNote: '补录视名额开放。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-04-15',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2027-04-15 补录截止（视名额）',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://gs.hkbu.edu.hk/programmes/doctor-of-philosophy-master-of-philosophy-department-of-computer-science',
      sourceNote: 'HKBU CS 项目页 2027/28 重要日期：常规轮 2026-12-01，补录 2027-04-15；补录视名额。',
    },
  },
];

async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of rounds) {
    const saved = await savePhdRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`phd rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
