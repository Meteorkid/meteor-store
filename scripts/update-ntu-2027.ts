/**
 * 修正 2027 NTU 项目：把误写的 MSc Computer Science 轮次改为官网现行
 * MSc Cybersecurity (Applied Cybersecurity)，并补 MSc Blockchain 申请轮次。
 *
 * 运行：npx tsx scripts/update-ntu-2027.ts
 * 只更新本脚本列出的两个轮次，不改动其他学校或历史轮次。
 */
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { mastersRounds } from '@/lib/db/schema';
import { saveMastersRound } from '@/lib/masters/service';

const now = '2026-12-12';

const cyberId = 'ntu-msc-cs-2027-august';
const blockchainId = 'ntu-msc-blockchain-2027-august';

async function main() {
  const [cyber] = await db.select().from(mastersRounds).where(eq(mastersRounds.id, cyberId)).limit(1);
  if (cyber) {
    const saved = await saveMastersRound({
      id: cyber.id,
      intakeYear: cyber.intakeYear,
      region: cyber.region,
      status: 'published',
      verifiedOn: now,
      expectedUpdatedAt: cyber.updatedAt,
      details: {
        ...cyber.details,
        programme: 'MSc in Cybersecurity (Applied Cybersecurity)',
        subject: '网络安全',
        studyMode: '全日制 1 年；兼读制 2 年',
        openingNote: 'NTU MSc Cybersecurity 官方项目页：2027 年 8 月入学 2026-10-01 开放。',
        officialUrl: 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-cybersecurity-(applied-cybersecurity',
        sourceNote: 'NTU MSc Cybersecurity (Applied Cybersecurity) 官方项目页：2027 年 8 月入学申请 2026-10-01 至 2027-03-31；项目页同时确认全日制 1 年/兼读 2 年。官方只给日期，未补时刻时区。',
      },
    });
    if (!saved) throw new Error('NTU cybersecurity round update was rejected; check updatedAt or schema');
    console.log(`updated ${saved.id}`);
  } else {
    console.log(`skip ${cyberId}: not found`);
  }

  const [blockchain] = await db.select().from(mastersRounds).where(eq(mastersRounds.id, blockchainId)).limit(1);
  if (!blockchain) {
    const saved = await saveMastersRound({
      id: blockchainId,
      intakeYear: 2027,
      region: 'singapore',
      status: 'published',
      verifiedOn: now,
      details: {
        university: '南洋理工大学',
        programme: 'MSc in Blockchain',
        subject: '金融科技',
        studyType: 'taught',
        studyMode: '全日制 1 年；兼读制 2 年',
        intakeLabel: '2027 年 8 月入学（Semester 1）',
        roundName: '2027 年 8 月入学申请',
        opensOn: '2026-09-01',
        openingState: 'open',
        openingNote: 'NTU MSc in Blockchain 官方项目页：2027 年 8 月入学申请 2026-09-01 开放。',
        deadlineOn: '2027-02-26',
        deadlineText: '26 February 2027（官方仅列日期）',
        deadlineStatus: 'confirmed',
        deadlineAt: null,
        deadlineTimeZone: null,
        mayCloseEarly: false,
        rolling: false,
        eventType: 'application',
        applicantGroup: '2027 年 8 月入学的授课型硕士申请者，含国际申请者',
        officialUrl: 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-blockchain',
        sourceNote: 'NTU MSc in Blockchain 官方项目页：2027 年 8 月入学申请 2026-09-01 至 2027-02-26；官方只给日期，未补时刻时区。',
      },
    });
    if (!saved) throw new Error('NTU blockchain round insert was rejected');
    console.log(`inserted ${saved.id}`);
  } else {
    console.log(`skip ${blockchainId}: already exists`);
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
