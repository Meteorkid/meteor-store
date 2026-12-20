import { z } from 'zod';
import { PriceError, slotByKey, termsSchema, validateTerms } from './catalog';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { recoverCreem, samePricing, syncCreem } from './creem-sync';
import { readPriceEntry, writeEntry, type Actor } from './store';

const identity = { key: z.string().max(90), revision: z.union([z.literal('initial'), z.string().uuid()]) };
export const priceCommand = z.discriminatedUnion('action', [
  z.object({ ...identity, action: z.literal('save'), terms: termsSchema }).strict(),
  z.object({ ...identity, action: z.literal('retry') }).strict(),
  z.object({
    ...identity, action: z.literal('recover'),
    observed: z.number().int().min(100).max(99_999_999).optional(),
    discountId: z.string().max(128).optional(),
  }).strict(),
]);

export async function updatePrice(command: z.infer<typeof priceCommand>, actor: Actor) {
  const slot = slotByKey.get(command.key);
  if (!slot) throw new PriceError('invalidTerms');
  if (command.action === 'save') validateTerms(slot, command.terms, slot.currency === 'CNY' ? Date.now() : undefined);
  if (slot.currency === 'CNY') {
    if (command.action !== 'save') throw new PriceError('invalidTerms');
    if (command.terms.free && !isSoftwareLicensingEnabled()) throw new PriceError('licensingDisabled', 409);
    return writeEntry(slot, command.revision, actor, () => ({ terms: command.terms }));
  }

  const entry = await readPriceEntry(slot);
  if (entry.revision !== command.revision) throw new PriceError('conflict', 409);
  if (command.action === 'save') {
    if (entry.pending) throw new PriceError('syncPending', 409);
    // 可随时关闭付款入口。单独修改已核实的同一商品链接不会改变收银台标价。
    if (samePricing(entry.terms, command.terms) && (!command.terms.enabled || entry.terms.enabled)) {
      return writeEntry(slot, command.revision, actor, current => ({
        terms: { ...command.terms, discount: current.terms.discount },
      }));
    }
    validateTerms(slot, command.terms, Date.now());
  } else if (!entry.pending || Date.now() - Date.parse(entry.pending.lastAttempt) < 45_000) {
    throw new PriceError('syncPending', 409);
  }
  if (!process.env.CREEM_API_KEY?.trim()) throw new PriceError('missingKey', 503);

  if (command.action === 'recover') {
    // 只读核对 -> 管理员确认 -> 第二次读回。没有远程回滚，核对后仍保持入口关闭。
    const terms = await recoverCreem(slot, entry);
    if (command.observed == null) return { observed: terms.regular, discountId: terms.discount?.id, sale: terms.sale };
    if (terms.regular !== command.observed || terms.discount?.id !== command.discountId) throw new PriceError('remoteDrift', 409);
    return writeEntry(slot, command.revision, actor, () => ({ terms }));
  }

  // 先持久化目标并暂停对应入口。即使进程在远端改价后退出，也能用原操作号重试。
  const reserved = await writeEntry(slot, command.revision, actor, (current, startedAt) => ({
    terms: current.terms,
    pending: command.action === 'save'
      ? { terms: command.terms, startedAt, lastAttempt: startedAt, operationId: crypto.randomUUID() }
      : { ...current.pending!, lastAttempt: startedAt },
  }));
  try {
    const confirmed = await syncCreem(slot, reserved);
    return await writeEntry(slot, reserved.revision, actor, () => ({ terms: confirmed }));
  } catch (error) {
    if (error instanceof PriceError) throw error;
    throw new PriceError('syncFailed', 502);
  }
}
