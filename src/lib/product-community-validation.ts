import { z } from 'zod';
import {
  COMMUNITY_EXTERNAL_LINK_TYPES,
  COMMUNITY_MAX_LINKS,
  COMMUNITY_POST_KINDS,
} from './product-community-constants';

/** 只放行 http/https 外链，拦截 javascript:/data:/vbscript: 等危险协议 */
export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * 校验封面图 URL：
 * - 生产/配置了 R2_PUBLIC_BASE 时，只接受该公开域名下的 https/http URL（与 CSP img-src 一致，避免裂图）；
 * - 始终拒绝 javascript:/data: 等协议，避免把 base64 塞进数据库。
 */
export function isAllowedCoverImageUrl(raw: string): boolean {
  if (!isSafeHttpUrl(raw)) return false;
  const r2Base = process.env.R2_PUBLIC_BASE?.trim();
  if (!r2Base) return true;
  try {
    const target = new URL(raw);
    const allowed = new URL(r2Base);
    return target.origin === allowed.origin;
  } catch {
    return false;
  }
}

export const CommunityExternalLinkSchema = z.object({
  type: z.enum(COMMUNITY_EXTERNAL_LINK_TYPES),
  label: z.string().trim().min(1, '链接名称不能为空').max(40, '链接名称不要超过 40 字'),
  url: z
    .string()
    .trim()
    .min(1, '链接地址不能为空')
    .max(500, '链接地址过长')
    .refine(isSafeHttpUrl, '只支持 http:// 或 https:// 链接'),
});

const coverImageUrlSchema = z
  .string()
  .trim()
  .max(500, '封面图地址过长')
  .refine((value) => value === '' || isAllowedCoverImageUrl(value), '请通过站内上传封面图')
  .transform((value) => (value === '' ? null : value))
  .nullable()
  .optional();

const basePostFields = {
  kind: z.enum(COMMUNITY_POST_KINDS),
  title: z.string().trim().min(3, '标题至少 3 个字').max(100, '标题不要超过 100 字'),
  content: z.string().trim().min(10, '正文至少 10 个字').max(20_000, '正文不要超过 20000 字'),
  coverImageUrl: coverImageUrlSchema,
  externalLinks: z
    .array(CommunityExternalLinkSchema)
    .max(COMMUNITY_MAX_LINKS, `最多添加 ${COMMUNITY_MAX_LINKS} 个外链`)
    .default([]),
  locale: z.enum(['zh', 'en']).default('zh'),
};

export const CommunityPostCreateSchema = z.object({
  ...basePostFields,
  /** 默认直接提交审核（先审后发），传 false 则先存草稿 */
  submit: z.boolean().default(true),
});

export const CommunityPostPatchSchema = z.object({
  action: z.enum(['update', 'withdraw']).default('update'),
  kind: basePostFields.kind.optional(),
  title: basePostFields.title.optional(),
  content: basePostFields.content.optional(),
  coverImageUrl: coverImageUrlSchema,
  externalLinks: basePostFields.externalLinks.optional(),
  locale: basePostFields.locale.optional(),
  submit: z.boolean().optional(),
  expectedUpdatedAt: z.string().datetime({ offset: true }).optional(),
});

export const AdminCommunityReviewSchema = z.object({
  postId: z.string().min(1),
  action: z.enum(['approve', 'reject', 'takedown']),
  expectedUpdatedAt: z.string().datetime({ offset: true }).optional(),
  note: z.string().trim().max(500, '说明不要超过 500 字').optional(),
});
