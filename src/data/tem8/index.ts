import type { Tem8Paper } from '@/lib/tem8/types';
import { mockPaperOne } from './papers/mock-01';

/**
 * 随代码上线的专八整卷。
 *
 * 目前只有一套原创模拟卷；后续加卷只需在 papers/ 下新增目录，
 * 再登记到这里。数据体检见 src/data/__tests__/tem8-papers.test.ts。
 */
export const tem8Papers: Tem8Paper[] = [mockPaperOne];
