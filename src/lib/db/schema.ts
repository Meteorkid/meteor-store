import { sql } from 'drizzle-orm';
import type { CreemReversal } from '../creem';
import { pgTable, text, integer, bigint, boolean, numeric, primaryKey, index, uniqueIndex, check, jsonb } from 'drizzle-orm/pg-core';
import type { DailyChannelId, DailyEditionChannelId, DailyContent, DailyStatus } from '../daily/types';
import type { DailyPanelSettings } from '../daily/panel-types';
import type { MastersRegion, MastersRoundDetails, MastersWatchInput } from '../masters/types';
import type {
  AdmissionsApplicationStage,
  AdmissionsPlanTaskKind,
  AdmissionsPlanTaskStatus,
  AdmissionsPriority,
  AdmissionsProfile,
  AdmissionsRequirements,
  AdmissionsSupervisorContactStatus,
  AdmissionsWorkspaceKind,
} from '../admissions/workspace-types';
import type { StudyCourseStatus, StudyDeadlineKind, StudyDeadlineStatus, StudyProblemDifficulty, StudyProblemStatus } from '../study/types';
import type { IeltsPairContent, IeltsPairSource, IeltsPairStatus, IeltsTask } from '../ielts/types';
import type { VocabularySnapshot } from '../study/vocabulary-types';
import type { TvHistoryEntry, TvProgressEntry } from '../tv/watch-state';
import type {
  CommunityExternalLink,
  CommunityPostKind,
  CommunityPostStatus,
} from '../product-community-constants';

export const mastersRounds = pgTable('masters_rounds', {
  id: text('id').primaryKey(),
  identityKey: text('identity_key').notNull(),
  intakeYear: integer('intake_year').notNull(),
  region: text('region').$type<MastersRegion>().notNull(),
  details: jsonb('details').$type<MastersRoundDetails>().notNull(),
  status: text('status').$type<'draft' | 'published'>().notNull().default('draft'),
  automationPaused: boolean('automation_paused').notNull().default(false),
  verifiedOn: text('verified_on'),
  revision: integer('revision').notNull().default(1),
  dateVersion: integer('date_version').notNull().default(1),
  dateChangedAt: text('date_changed_at'),
  previousDeadlineText: text('previous_deadline_text'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('masters_rounds_identity_idx').on(t.identityKey),
  index('masters_rounds_year_status_idx').on(t.intakeYear, t.status),
  check('masters_rounds_region_check', sql`${t.region} IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')`),
  check('masters_rounds_status_check', sql`${t.status} IN ('draft', 'published')`),
]);

export const mastersWatches = pgTable('masters_watches', {
  userId: text('user_id').notNull(),
  roundId: text('round_id').notNull(),
  status: text('status').$type<MastersWatchInput['status']>().notNull().default('preparing'),
  reminders: boolean('reminders').notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.roundId] }),
  index('masters_watches_round_idx').on(t.roundId),
  check('masters_watches_status_check', sql`${t.status} IN ('preparing', 'submitted', 'abandoned')`),
]);

export const mastersNotices = pgTable('masters_notices', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  roundId: text('round_id').notNull(),
  kind: text('kind').$type<'deadline' | 'changed'>().notNull(),
  leadDays: integer('lead_days'),
  dateVersion: integer('date_version').notNull(),
  createdAt: text('created_at').notNull(),
  readAt: text('read_at'),
}, t => [
  index('masters_notices_user_idx').on(t.userId, t.createdAt),
  check('masters_notices_kind_check', sql`${t.kind} IN ('deadline', 'changed')`),
]);

export const phdRounds = pgTable('phd_rounds', {
  id: text('id').primaryKey(),
  identityKey: text('identity_key').notNull(),
  intakeYear: integer('intake_year').notNull(),
  region: text('region').$type<MastersRegion>().notNull(),
  details: jsonb('details').$type<MastersRoundDetails>().notNull(),
  status: text('status').$type<'draft' | 'published'>().notNull().default('draft'),
  automationPaused: boolean('automation_paused').notNull().default(false),
  verifiedOn: text('verified_on'),
  revision: integer('revision').notNull().default(1),
  dateVersion: integer('date_version').notNull().default(1),
  dateChangedAt: text('date_changed_at'),
  previousDeadlineText: text('previous_deadline_text'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('phd_rounds_identity_idx').on(t.identityKey),
  index('phd_rounds_year_status_idx').on(t.intakeYear, t.status),
  check('phd_rounds_region_check', sql`${t.region} IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')`),
  check('phd_rounds_status_check', sql`${t.status} IN ('draft', 'published')`),
  check('phd_rounds_study_type_check', sql`coalesce(${t.details}->>'studyType', '') = 'research'`),
]);

export const phdWatches = pgTable('phd_watches', {
  userId: text('user_id').notNull(),
  roundId: text('round_id').notNull(),
  status: text('status').$type<MastersWatchInput['status']>().notNull().default('preparing'),
  reminders: boolean('reminders').notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.roundId] }),
  index('phd_watches_round_idx').on(t.roundId),
  check('phd_watches_status_check', sql`${t.status} IN ('preparing', 'submitted', 'abandoned')`),
]);

export const phdNotices = pgTable('phd_notices', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  roundId: text('round_id').notNull(),
  kind: text('kind').$type<'deadline' | 'changed'>().notNull(),
  leadDays: integer('lead_days'),
  dateVersion: integer('date_version').notNull(),
  createdAt: text('created_at').notNull(),
  readAt: text('read_at'),
}, t => [
  index('phd_notices_user_idx').on(t.userId, t.createdAt),
  check('phd_notices_kind_check', sql`${t.kind} IN ('deadline', 'changed')`),
]);

/**
 * 申请工作区（硕士/博士共用）。轮次是时间表，项目才是用户做决定的对象；
 * 这些表把“选校、匹配、计划、导师联系、申请/offer”从日历里拆出来。
 */
export const admissionsProfiles = pgTable('admissions_profiles', {
  userId: text('user_id').notNull(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  data: jsonb('data').$type<AdmissionsProfile>().notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.kind] }),
  check('admissions_profiles_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
]);

export const admissionsShortlist = pgTable('admissions_shortlist', {
  userId: text('user_id').notNull(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  programmeKey: text('programme_key').notNull(),
  priority: text('priority').$type<AdmissionsPriority | null>(),
  note: text('note').notNull().default(''),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.kind, t.programmeKey] }),
  index('admissions_shortlist_user_idx').on(t.userId, t.kind, t.createdAt),
  check('admissions_shortlist_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_shortlist_priority_check', sql`${t.priority} IS NULL OR ${t.priority} IN ('reach', 'match', 'safety')`),
]);

export const admissionsProgrammes = pgTable('admissions_programmes', {
  key: text('key').primaryKey(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  region: text('region').$type<MastersRegion>().notNull(),
  university: text('university').notNull(),
  programme: text('programme').notNull(),
  subject: text('subject').notNull(),
  studyType: text('study_type').$type<'taught' | 'research'>().notNull(),
  studyMode: text('study_mode').notNull().default(''),
  durationMonths: integer('duration_months'),
  tuitionText: text('tuition_text').notNull().default(''),
  currency: text('currency').notNull().default(''),
  requirements: jsonb('requirements').$type<AdmissionsRequirements>().notNull(),
  officialUrl: text('official_url').notNull(),
  sourceNote: text('source_note').notNull().default(''),
  verifiedOn: text('verified_on'),
  isDemo: boolean('is_demo').notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  index('admissions_programmes_kind_idx').on(t.kind, t.region, t.university),
  check('admissions_programmes_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_programmes_region_check', sql`${t.region} IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')`),
  check('admissions_programmes_study_type_check', sql`${t.studyType} IN ('taught', 'research')`),
]);

export const admissionsSupervisors = pgTable('admissions_supervisors', {
  id: text('id').primaryKey(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  region: text('region').$type<MastersRegion>().notNull(),
  university: text('university').notNull(),
  programmeKey: text('programme_key'),
  name: text('name').notNull(),
  title: text('title').notNull().default(''),
  researchAreas: jsonb('research_areas').$type<string[]>().notNull(),
  recentWork: text('recent_work').notNull().default(''),
  acceptingStatus: text('accepting_status').$type<'accepting' | 'not_accepting' | 'unknown'>().notNull().default('unknown'),
  officialUrl: text('official_url').notNull(),
  contactNote: text('contact_note').notNull().default(''),
  verifiedOn: text('verified_on'),
  isDemo: boolean('is_demo').notNull().default(false),
  status: text('status').$type<'draft' | 'published'>().notNull().default('draft'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  index('admissions_supervisors_kind_idx').on(t.kind, t.region, t.university),
  check('admissions_supervisors_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_supervisors_region_check', sql`${t.region} IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')`),
  check('admissions_supervisors_accepting_check', sql`${t.acceptingStatus} IN ('accepting', 'not_accepting', 'unknown')`),
  check('admissions_supervisors_status_check', sql`${t.status} IN ('draft', 'published')`),
]);

export const admissionsSupervisorContacts = pgTable('admissions_supervisor_contacts', {
  userId: text('user_id').notNull(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  supervisorId: text('supervisor_id').notNull(),
  status: text('status').$type<AdmissionsSupervisorContactStatus>().notNull().default('shortlisted'),
  note: text('note').notNull().default(''),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.kind, t.supervisorId] }),
  check('admissions_supervisor_contacts_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_supervisor_contacts_status_check', sql`${t.status} IN ('shortlisted', 'contacted', 'replied', 'closed')`),
]);

export const admissionsPlanTasks = pgTable('admissions_plan_tasks', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  programmeKey: text('programme_key'),
  taskKey: text('task_key').notNull(),
  title: text('title').notNull(),
  dueOn: text('due_on'),
  status: text('status').$type<AdmissionsPlanTaskStatus>().notNull().default('todo'),
  taskKind: text('task_kind').$type<AdmissionsPlanTaskKind>().notNull().default('other'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('admissions_plan_tasks_unique_idx').on(t.userId, t.kind, t.programmeKey, t.taskKey),
  index('admissions_plan_tasks_user_idx').on(t.userId, t.kind, t.dueOn),
  check('admissions_plan_tasks_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_plan_tasks_status_check', sql`${t.status} IN ('todo', 'doing', 'done')`),
  check('admissions_plan_tasks_task_kind_check', sql`${t.taskKind} IN ('profile', 'shortlist', 'test', 'document', 'reference', 'submission', 'interview', 'offer', 'visa', 'other')`),
]);

export const admissionsApplications = pgTable('admissions_applications', {
  userId: text('user_id').notNull(),
  kind: text('kind').$type<AdmissionsWorkspaceKind>().notNull(),
  programmeKey: text('programme_key').notNull(),
  roundId: text('round_id'),
  stage: text('stage').$type<AdmissionsApplicationStage>().notNull().default('preparing'),
  appliedOn: text('applied_on'),
  decisionOn: text('decision_on'),
  offerDeadline: text('offer_deadline'),
  depositDeadline: text('deposit_deadline'),
  tuitionText: text('tuition_text').notNull().default(''),
  scholarshipText: text('scholarship_text').notNull().default(''),
  notes: text('notes').notNull().default(''),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.kind, t.programmeKey] }),
  index('admissions_applications_user_idx').on(t.userId, t.kind, t.updatedAt),
  check('admissions_applications_kind_check', sql`${t.kind} IN ('masters', 'phd')`),
  check('admissions_applications_stage_check', sql`${t.stage} IN ('preparing', 'submitted', 'interview', 'offer', 'waitlisted', 'rejected', 'accepted', 'declined')`),
]);

export const dailyEditions = pgTable('daily_editions', {
  id: text('id').primaryKey(),
  date: text('date').notNull(),
  channel: text('channel').$type<DailyEditionChannelId>().notNull(),
  status: text('status').$type<DailyStatus>().notNull(),
  automationPaused: boolean('automation_paused').notNull().default(false),
  title: text('title').notNull(),
  summary: text('summary').notNull(),
  content: jsonb('content').$type<DailyContent>(),
  sourceKey: text('source_key'),
  error: text('error'),
  publishedAt: text('published_at'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('daily_editions_date_channel_idx').on(t.date, t.channel),
  uniqueIndex('daily_editions_source_idx').on(t.channel, t.sourceKey),
  check('daily_editions_channel_check', sql`${t.channel} IN ('english', 'papers', 'ai', 'events', 'open-source', 'competitions', 'internships')`),
  check('daily_editions_status_check', sql`${t.status} IN ('draft', 'published', 'empty', 'failed')`),
]);

export const dailyPreferences = pgTable('daily_preferences', {
  userId: text('user_id').primaryKey(),
  channels: jsonb('channels').$type<DailyChannelId[]>().notNull(),
  reminders: boolean('reminders').notNull().default(false),
  updatedAt: text('updated_at').notNull(),
  panelSettings: jsonb('panel_settings').$type<DailyPanelSettings>(),
  panelUpdatedAt: text('panel_updated_at'),
});

// 空快照也保存：09:30 后的补发不能让当天第二次重跑产生新提醒。
export const dailyReminders = pgTable('daily_reminders', {
  date: text('date').primaryKey(),
  editionIds: jsonb('edition_ids').$type<string[]>().notNull(),
  publishedAt: text('published_at').notNull(),
});

export const orders = pgTable('orders', {
  id: text('id').primaryKey(),                        // crypto.randomUUID()
  productId: text('product_id').notNull(),             // 'omnicrawl'
  planName: text('plan_name').notNull(),               // 'Starter'
  /** 产品目录里的稳定套餐 id；历史订单可为空，读取端按 planName 兼容。 */
  planId: text('plan_id'),
  email: text('email').notNull(),
  /** 下单时的登录用户 id。可为空（游客直接填邮箱下单）。有值时用于付费门控 / 授权查询。 */
  userId: text('user_id'),
  // 人民币订单金额（元，支持 ¥12.9）；海外 Creem 美元订单为 null，金额看 currency+amountMinor，禁止把美元塞进本字段。
  amountCny: numeric('amount_cny', { precision: 10, scale: 2, mode: 'number' }),
  paymentMethod: text('payment_method').notNull(),     // 'alipay' | 'wechat' | 'creem'
  /** 支付服务商：'creem' 等；历史订单为 null，按 paymentMethod 理解。 */
  paymentProvider: text('payment_provider'),
  /** 外部订单号（Creem order id），webhook 幂等与对账锚点；唯一，历史订单为 null。 */
  externalOrderId: text('external_order_id').unique(),
  /** 原币种（ISO 4217，如 'USD'）；人民币历史订单为 null。 */
  currency: text('currency'),
  /** 原币种最小单位金额（如 USD 499 = $4.99），不换算冒充人民币。 */
  amountMinor: integer('amount_minor'),
  status: text('status').default('pending').notNull(), // pending | paid | failed | refunded
  alipayTradeNo: text('alipay_trade_no'),              // 渠道交易号（历史列名，按 paymentMethod 区分）
  paidAt: text('paid_at'),                             // ISO 时间
  // 单品：monthly | annual；Meteor Pass 还会写入 lifetime（买断档）
  billingPeriod: text('billing_period').default('monthly').notNull(),
  deliveryStatus: text('delivery_status').default('pending').notNull(), // pending | processing | emailed | failed
  deliveryClaimedAt: text('delivery_claimed_at'),       // 原子交付认领时间；崩溃后允许超时重试
  accessToken: text('access_token').notNull(),  // 订单详情页访问凭证
  createdAt: text('created_at').notNull(),
}, (t) => [
  // 授权判定的热查询：status='paid' AND (user_id=? OR email=?)。
  // 两条 OR 分支各走一个索引（BitmapOr），status 作尾列让命中行直接可用。
  // 这条在 /apps/[id]、/apps、/account、/orders 每次渲染都跑。
  index('orders_user_status_idx').on(t.userId, t.status),
  index('orders_email_status_idx').on(t.email, t.status),
]);

export const licenseKeys = pgTable('license_keys', {
  id: text('id').primaryKey(),
  orderId: text('order_id').notNull().unique(),
  productId: text('product_id').notNull(),
  planName: text('plan_name').notNull(),
  email: text('email').notNull(),
  key: text('key').notNull().unique(),
  status: text('status').default('active').notNull(), // active | revoked
  createdAt: text('created_at').notNull(),
}, (t) => [
  // /account 页按邮箱列出历史授权码并按时间倒序；尾列覆盖排序，免去 sort 步骤。
  // order_id 与 key 已有 unique 约束，隐式索引够用，不再另建。
  index('license_keys_email_created_idx').on(t.email, t.createdAt),
]);

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name'),
  avatarUrl: text('avatar_url'),
  bio: text('bio'),
  /** 全站视觉主题；null 表示尚未选择，按当前设备偏好回退。 */
  themePreference: text('theme_preference'),
  emailVerified: boolean('email_verified').default(false).notNull(),
  /** 软封禁时间（ISO 字符串）；非空表示账号已封禁，拒绝登录、会话与 PAT。 */
  disabledAt: text('disabled_at'),
  /** 独立于 Meteor Pass，记录后台开通 TV 会员的时间。 */
  tvMembershipGrantedAt: text('tv_membership_granted_at'),
  isStudent: boolean('is_student').default(false).notNull(),
  studentEmail: text('student_email').unique(),
  studentVerifiedAt: text('student_verified_at'),
  createdAt: text('created_at').notNull(),
  /**
   * Token 版本号，写入会话 JWT。改密等"踢掉其他会话"操作递增它，
   * getSession 比对 session 内的 tokenVersion 与数据库当前值，
   * 不一致即视为过期——所有旧设备上持有的 token 立即失效。
   */
  tokenVersion: integer('token_version').default(0).notNull(),
  /** 博客图片已预占或已上传的总字节数；由图片账本原子维护。 */
  blogImageBytes: bigint('blog_image_bytes', { mode: 'number' }).default(0).notNull(),
  /** TOTP 两步验证密文（AES-256-GCM，密钥优先由 TOTP_ENC_KEY 派生，见 lib/totp.ts）。 */
  totpSecretEnc: text('totp_secret_enc'),
  /** 两步验证是否已确认启用。未确认的 secret 只用于绑定流程，登录不挑战。 */
  totpEnabled: boolean('totp_enabled').default(false).notNull(),
  /** 恢复码 SHA-256 哈希数组（JSON 字符串）。明文只在生成时返回一次。 */
  totpRecoveryCodes: text('totp_recovery_codes'),
  /** 微信开放平台 openid（网站应用扫码登录绑定）。唯一：一个微信只能绑定一个账号。 */
  wechatOpenid: text('wechat_openid').unique(),
  /** 微信 unionid：同一开放平台账号下跨应用唯一，预留小程序/公众号打通。 */
  wechatUnionid: text('wechat_unionid').unique(),
}, (t) => [
  check('users_blog_image_bytes_non_negative', sql`${t.blogImageBytes} >= 0`),
]);

/**
 * 管理员操作审计日志。无外键——管理员注销后记录保留作留痕（全站约定）。
 * 只记元信息与简短摘要，不落敏感全文（密钥、密码、正文）。
 */
export const adminAuditLogs = pgTable('admin_audit_logs', {
  id: text('id').primaryKey(),
  adminId: text('admin_id').notNull(),
  adminEmail: text('admin_email').notNull(),   // 快照，便于后台直接阅读
  action: text('action').notNull(),            // 点分命名，如 post.approve / order.refund
  targetType: text('target_type'),             // post | comment | report | order | license | invite_code | announcement | feedback
  targetId: text('target_id'),
  detail: text('detail'),                      // JSON 摘要
  ip: text('ip'),
  createdAt: text('created_at').notNull(),
}, (t) => [
  index('admin_audit_logs_created_idx').on(t.createdAt),
  index('admin_audit_logs_admin_idx').on(t.adminId, t.createdAt),
]);

/**
 * 博客图片对象账本。
 *
 * allocating 不计入用户计数；reserved / ready 均计入。数据库与 R2 无法共享事务，
 * 因此保留中间态供上传补偿和对账脚本安全修复。
 */
export const blogImages = pgTable('blog_images', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  objectKey: text('object_key').notNull(),
  sizeBytes: integer('size_bytes').notNull(),
  status: text('status').notNull(), // allocating | reserved | ready
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
  uploadedAt: text('uploaded_at'),
}, (t) => [
  check('blog_images_size_range', sql`${t.sizeBytes} between 1 and 5000000`),
  check('blog_images_status_valid', sql`${t.status} in ('allocating', 'reserved', 'ready')`),
  uniqueIndex('blog_images_object_key_idx').on(t.objectKey),
  index('blog_images_user_idx').on(t.userId),
  index('blog_images_status_updated_idx').on(t.status, t.updatedAt),
]);

/**
 * 博客个人访问令牌（PAT）。
 *
 * 完整令牌只在创建时返回一次，数据库仅保存 SHA-256。管理员身份不写入令牌，
 * 每次使用时都根据已验证用户邮箱与 ADMIN_EMAILS 动态计算。
 */
export const personalAccessTokens = pgTable('personal_access_tokens', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  name: text('name').notNull(),
  tokenHash: text('token_hash').notNull(),
  tokenPrefix: text('token_prefix').notNull(),
  scopes: text('scopes').array().notNull(),
  /** 创建令牌时的 users.token_version；改密或重置密码后旧令牌立即失效。 */
  tokenVersion: integer('token_version').notNull(),
  /** 1–10 的活跃槽位；撤销、过期或版本失效后释放为 null。 */
  slot: integer('slot'),
  expiresAt: text('expires_at').notNull(),
  lastUsedAt: text('last_used_at'),
  revokedAt: text('revoked_at'),
  createdAt: text('created_at').notNull(),
}, (t) => [
  check('personal_access_tokens_slot_range', sql`${t.slot} is null or ${t.slot} between 1 and 10`),
  uniqueIndex('personal_access_tokens_hash_idx').on(t.tokenHash),
  uniqueIndex('personal_access_tokens_user_slot_idx').on(t.userId, t.slot),
  index('personal_access_tokens_user_created_idx').on(t.userId, t.createdAt),
]);

/**
 * 读者提交的话题提议（半开放模式）。
 * 只做收件箱：提议不公开展示，由店主审核后自己撰写并发布成文章，
 * 因此站点不产生公开 UGC。
 */
export const topicProposals = pgTable('topic_proposals', {
  id: text('id').primaryKey(),
  sectionId: text('section_id').notNull(),             // 对应 blog-sections 里的分区 id
  title: text('title').notNull(),
  pitch: text('pitch').notNull(),                      // 为什么值得写
  submitterEmail: text('submitter_email'),             // 可选，被采用时告知
  status: text('status').default('pending').notNull(), // pending | accepted | rejected
  createdAt: text('created_at').notNull(),
});

/** 退款和争议可早于订单到达。只存验签后解析出的核对字段，不保存原始回调和买家资料。 */
export const creemReversals = pgTable('creem_reversals', {
  externalOrderId: text('external_order_id').notNull(),
  fingerprint: text('fingerprint').notNull(),
  evidence: jsonb('evidence').$type<CreemReversal>().notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  primaryKey({ columns: [t.externalOrderId, t.fingerprint] }),
]);

/** 仅在首次创建订单时记录已核验的购买告知；不回填历史订单。 */
export const creemMistakeTerms = pgTable('creem_mistake_terms', {
  orderId: text('order_id').primaryKey().references(() => orders.id),
  proofId: text('proof_id').notNull().unique(),
  version: text('version').notNull(),
  acceptedAt: text('accepted_at').notNull(),
  purchasedAt: text('purchased_at').notNull(),
  requestedAt: text('requested_at'),
  country: text('country').notNull(),
  currency: text('currency').notNull(),
  paidMinor: integer('paid_minor').notNull(),
  activatedAt: text('activated_at'),
}, t => [
  check('creem_mistake_charge_check', sql`${t.paidMinor} > 0 and ${t.currency} ~ '^[A-Z]{3}$' and ${t.country} ~ '^[A-Z]{2}$' and ${t.country} <> 'CN'`),
]);

/** 误购协商按次留痕，重新报价时旧确认链接失效。只有买家确认且收款平台回执匹配才能关闭订单。 */
export const creemRefundQuotes = pgTable('creem_refund_quotes', {
  id: text('id').primaryKey(),
  orderId: text('order_id').notNull().references(() => creemMistakeTerms.orderId),
  tokenHash: text('token_hash').notNull().unique(),
  feeMinor: integer('fee_minor').notNull(),
  billReference: text('bill_reference').notNull(),
  status: text('status').$type<'pending' | 'approved' | 'declined' | 'cancelled' | 'processing' | 'settled'>().notNull(),
  createdBy: text('created_by').notNull(),
  createdAt: text('created_at').notNull(),
  expiresAt: text('expires_at').notNull(),
  decidedAt: text('decided_at'),
  startedAt: text('started_at'),
  startedBy: text('started_by'),
  needsReview: boolean('needs_review').notNull().default(false),
  refundId: text('refund_id').unique(),
  settledAt: text('settled_at'),
}, t => [
  index('creem_quote_order_created_idx').on(t.orderId, t.createdAt),
  uniqueIndex('creem_quote_active_idx').on(t.orderId).where(sql`${t.status} in ('pending','approved','processing','settled')`),
  check('creem_quote_fee_check', sql`${t.feeMinor} > 0`),
  check('creem_quote_status_check', sql`${t.status} in ('pending','approved','declined','cancelled','processing','settled')`),
  check('creem_quote_evidence_check', sql`(${t.status} not in ('approved','processing','settled') or ${t.decidedAt} is not null)
    and (${t.status} not in ('processing','settled') or (${t.startedAt} is not null and ${t.startedBy} is not null))
    and (${t.status} <> 'settled' or (${t.settledAt} is not null and ${t.refundId} is not null))`),
]);

/** 每次支付退款独立落账；SUCCESS 不能被另一笔迟到的失败通知覆盖。 */
export const paymentRefundAttempts = pgTable('payment_refund_attempts', {
  requestNo: text('request_no').primaryKey(),
  paymentMethod: text('payment_method').notNull(),
  orderId: text('order_id').notNull().references(() => orders.id),
  status: text('status').notNull(),
  source: text('source').notNull(),
  lastRequestedAt: text('last_requested_at'),
  lastQueriedAt: text('last_queried_at'),
  refundAmount: integer('refund_amount').notNull(),
  totalAmount: integer('total_amount').notNull(),
  refundId: text('refund_id'),
  needsReview: boolean('needs_review').notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  index('payment_refund_order_created_idx').on(t.orderId, t.createdAt),
  check('payment_refund_status_check', sql`${t.status} IN ('REQUESTING', 'PROCESSING', 'ABNORMAL', 'UNKNOWN', 'SUCCESS', 'CLOSED', 'REJECTED')`),
  check('payment_refund_source_check', sql`${t.source} IN ('api', 'merchant', 'legacy')`),
  check('payment_refund_method_check', sql`${t.paymentMethod} IN ('alipay', 'wechat')`),
  check('payment_refund_amount_check', sql`${t.refundAmount} > 0 AND ${t.refundAmount} <= ${t.totalAmount}`),
]);

/** 桌面软件的逐产品激活码；父授权继续保持一笔订单一条，避免重复累计 Pass。 */
export const softwareLicenseCodes = pgTable('software_license_codes', {
  id: text('id').primaryKey(),
  sourceLicenseId: text('source_license_id').notNull().references(() => licenseKeys.id, { onDelete: 'cascade' }),
  productId: text('product_id').notNull(),
  email: text('email').notNull(),
  code: text('code').notNull().unique(),
  kind: text('kind').notNull(),
  sourceType: text('source_type').notNull(),
  grantedAt: text('granted_at').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  uniqueIndex('software_codes_source_product_idx').on(t.sourceLicenseId, t.productId),
  index('software_codes_email_product_idx').on(t.email, t.productId),
  check('software_codes_product_check', sql`${t.productId} IN ('omnicrawl','ex-memory','skeleton-anatomy','ui-design-system','statux','xisland','tollow','xnook','chakra-visualizer','webgl-fluid-sim','claude-phone-control','cursor-source-analyzer','duocast','maclike','selection-translator')`),
  check('software_codes_kind_check', sql`${t.kind} IN ('trial_7d', 'trial_14d', 'monthly', 'annual', 'lifetime')`),
  check('software_codes_source_check', sql`${t.sourceType} IN ('order', 'invite', 'gift')`),
]);

/** 试用起点独立保存；解绑、删除 App 或换授权都不删除这条记录。 */
export const softwareLicenseTrials = pgTable('software_license_trials', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull(),
  deviceId: text('device_id').notNull(),
  startedAt: text('started_at').notNull(),
}, (t) => [
  uniqueIndex('software_trials_product_device_idx').on(t.productId, t.deviceId),
]);

export const softwareLicenseDevices = pgTable('software_license_devices', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull(),
  deviceId: text('device_id').notNull(),
  deviceName: text('device_name').notNull(),
  email: text('email'),
  tokenHash: text('token_hash').notNull(),
  status: text('status').notNull().default('active'),
  activatedAt: text('activated_at').notNull(),
  lastSeenAt: text('last_seen_at').notNull(),
  revokedAt: text('revoked_at'),
}, (t) => [
  uniqueIndex('software_devices_product_device_idx').on(t.productId, t.deviceId),
  index('software_devices_owner_idx').on(t.email, t.productId, t.status),
  check('software_devices_status_check', sql`${t.status} IN ('active', 'revoked')`),
]);

/**
 * 用户投稿的文章。
 *
 * 站主自己的文章仍走 content/blog/*.md（有版本历史、可 diff、可离线写）；
 * 用户投稿必须进数据库——不可能让用户往仓库里提交文件。两条来源在读取层合并。
 *
 * 状态机：draft →（提交）→ pending →（审核）→ published / rejected
 * 采用先审后发：pending 不公开可见，published 才进博客列表与 RSS。
 */
export const posts = pgTable('posts', {
  id: text('id').primaryKey(),                        // 同时用作 URL：/blog/p/{id}
  authorId: text('author_id').notNull(),
  title: text('title').notNull(),
  excerpt: text('excerpt').notNull(),
  content: text('content').notNull(),                 // Markdown 原文，渲染时才转 HTML
  sectionId: text('section_id').notNull(),            // 对应 blog-sections 的分区 id
  status: text('status').default('draft').notNull(),  // draft | pending | published | rejected
  reviewNote: text('review_note'),                    // 驳回理由，作者可见
  reviewerId: text('reviewer_id'),                    // 审核留痕
  reviewedAt: text('reviewed_at'),
  eventDate: text('event_date'),                      // 内容描述事件的时间，YYYY-MM-DD，可空
  locale: text('locale').default('zh').notNull(),   // zh | en，投稿语言版本
  /**
   * 译文指向原文的 id，原文为 null。
   *
   * 只存单向指针，译文列表由 `translation_of_id = 原文.id` 反查得出：
   * 这样新增译文不需要回写原文行，已发布的原文也能被后补的译文引用。
   * 同一原文同一语言最多一篇译文，由写入层校验，不建唯一索引
   * （post_tags 等关联表同样把唯一性放在代码里，便于给出可读的错误）。
   */
  translationOfId: text('translation_of_id'),
  publishedAt: text('published_at'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  // 审核队列：按状态筛，按提交时间排
  index('posts_status_created_idx').on(t.status, t.createdAt),
  // 「我的投稿」
  index('posts_author_idx').on(t.authorId),
  // 博客列表：只取已发布的，按发布时间倒序
  index('posts_published_idx').on(t.publishedAt),
  // 详情页反查译文：按原文 id 找同组文章
  index('posts_translation_of_idx').on(t.translationOfId),
]);

/**
 * 文章与标签的关联。
 *
 * 用关联表而不是在 posts 上存 JSON 数组：标签数会涨到成百上千，
 * 统计热度需要一次 GROUP BY，存 JSON 就得把全部文章拉出来在内存里算。
 */
export const postTags = pgTable('post_tags', {
  postId: text('post_id').notNull(),
  tag: text('tag').notNull(),       // 归一化后的键（小写去空格），用于匹配与聚合
  label: text('label').notNull(),   // 展示用的原始写法
}, (t) => [
  primaryKey({ columns: [t.postId, t.tag] }),
  // 标签页与热度统计都从 tag 侧查
  index('post_tags_tag_idx').on(t.tag),
]);

/**
 * 文章与分区的关联（多对多）。
 *
 * 一篇文章可以同时属于多个分区（跨区出现）。posts.section_id 保留为主分区，
 * 用于 RSS / JSON-LD / sitemap / 面包屑这些必须选唯一分区的场景；这张表存
 * 全部所属分区。复用 postTags 的关联表模式：分区数固定且很少，用关联表
 * 便于按分区索引、统计每个分区多少篇。
 */
export const postSections = pgTable('post_sections', {
  postId: text('post_id').notNull(),
  sectionId: text('section_id').notNull(),   // 对应 blog-sections 的分区 id
}, (t) => [
  primaryKey({ columns: [t.postId, t.sectionId] }),
  // 分区页 / 分区计数都从 section 侧查
  index('post_sections_section_idx').on(t.sectionId),
]);

export const feedbacks = pgTable('feedbacks', {
  id: text('id').primaryKey(),                        // FB{timestamp}{random}
  email: text('email'),                               // 可选
  type: text('type').notNull(),                       // bug | feature | question | danmaku | other
  content: text('content').notNull(),
  status: text('status').default('pending').notNull(), // pending | resolved | dismissed
  resolverId: text('resolver_id'),
  resolvedAt: text('resolved_at'),
  createdAt: text('created_at').notNull(),
});


/** 站点级运营开关；全站限免状态以数据库为准，不靠环境变量或前端状态。 */
export const siteSettings = pgTable('site_settings', {
  key: text('key').primaryKey(),
  value: jsonb('value').$type<Record<string, unknown>>().notNull(),
  updatedBy: text('updated_by'),
  updatedAt: text('updated_at').notNull(),
});

/**
 * 站主公告。前台铃铛（NotificationBell）读取，后台 /admin/announcements 管理。
 * 双语字段可空，前端按当前语言取，缺失时回退到另一语言。
 */
export const announcements = pgTable('announcements', {
  id: text('id').primaryKey(),                        // crypto.randomUUID()
  /*
   * 自动生成的公告的幂等键，例如 `pathfinder-digest:2026-09-07`。
   *
   * 人工发的公告为 null——它们可以重复，「同一件事再说一遍」是合理操作。
   * 自动任务不行：cron 补跑、重试或手动触发都必须落在同一行上，否则
   * 铃铛里会出现两条一模一样的通知。唯一索引让重复写入直接失败，
   * 而不是靠「先查后写」——那在并发下挡不住。
   */
  sourceKey: text('source_key'),
  titleZh: text('title_zh'),
  titleEn: text('title_en'),
  bodyZh: text('body_zh'),
  bodyEn: text('body_en'),
  published: boolean('published').default(false).notNull(),
  publishedAt: text('published_at'),                  // ISO 时间；发布时写入
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  // 公开接口：只取已发布，按发布时间倒序
  index('announcements_published_idx').on(t.published, t.publishedAt),
  // 自动公告的幂等保证；人工公告 sourceKey 为 null，Postgres 不约束多个 null
  uniqueIndex('announcements_source_key_idx').on(t.sourceKey),
]);

export const inviteCodes = pgTable('invite_codes', {
  id: text('id').primaryKey(),
  code: text('code').notNull().unique(),
  productId: text('product_id').notNull(),
  planId: text('plan_id').notNull(),
  planName: text('plan_name').notNull(),
  maxUses: integer('max_uses').default(1).notNull(),
  usedCount: integer('used_count').default(0).notNull(),
  memo: text('memo'),
  expiresAt: text('expires_at'),
  createdBy: text('created_by').notNull(),
  status: text('status').default('active').notNull(), // active | exhausted | revoked
  createdAt: text('created_at').notNull(),
});

export const inviteRedemptions = pgTable('invite_redemptions', {
  id: text('id').primaryKey(),
  inviteCodeId: text('invite_code_id').notNull(),
  userId: text('user_id').notNull(),
  licenseKey: text('license_key').notNull(),
  redeemedAt: text('redeemed_at').notNull(),
}, (t) => [
  index('invite_redemptions_code_idx').on(t.inviteCodeId),
  index('invite_redemptions_user_idx').on(t.userId),
  // 同一用户对同一邀请码只能兑换一次：DB 层的并发保证，
  // 覆盖应用层 select-then-insert 之间的竞态窗口
  uniqueIndex('invite_redemptions_code_user_uniq').on(t.inviteCodeId, t.userId),
]);

export const comments = pgTable('comments', {
  id: text('id').primaryKey(),
  targetId: text('target_id').notNull(),
  authorId: text('author_id').notNull(),
  authorName: text('author_name').notNull(),
  authorAvatar: text('author_avatar'),
  content: text('content').notNull(),
  parentId: text('parent_id'),
  status: text('status').default('approved').notNull(), // approved | pending | rejected
  reviewedAt: text('reviewed_at'),
  createdAt: text('created_at').notNull(),
}, (t) => [
  index('comments_target_idx').on(t.targetId, t.createdAt),
  index('comments_author_idx').on(t.authorId),
  // 管理员列表按 status 过滤 + createdAt 排序，复合索引一次覆盖两者
  index('comments_status_created_idx').on(t.status, t.createdAt),
]);

/**
 * 页面浏览量。用 IP 哈希 + 目标 ID 做简单去重，避免同一用户反复刷量。
 * 唯一约束 (target_id, ip_hash) 防止重复记录，365 天后可清理。
 */
export const pageViews = pgTable('page_views', {
  id: text('id').primaryKey(),
  targetId: text('target_id').notNull(),
  ipHash: text('ip_hash').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  uniqueIndex('page_views_target_ip_uniq').on(t.targetId, t.ipHash),
  index('page_views_target_idx').on(t.targetId),
]);

/**
 * 点赞。每个用户对每个目标只能点赞一次，再点取消。
 */
export const likes = pgTable('likes', {
  targetId: text('target_id').notNull(),
  userId: text('user_id').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  primaryKey({ columns: [t.targetId, t.userId] }),
  index('likes_target_idx').on(t.targetId),
]);

/**
 * 文章收藏。每个用户对每篇文章只能收藏一次，再点取消。
 * targetId 复用 views/likes 的约定：文件文章用 slug，数据库投稿用 post.id。
 * 用户索引用于「我的收藏」列表查询。
 */
export const postFavorites = pgTable('post_favorites', {
  targetId: text('target_id').notNull(),
  userId: text('user_id').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  primaryKey({ columns: [t.targetId, t.userId] }),
  index('post_favorites_target_idx').on(t.targetId),
  index('post_favorites_user_idx').on(t.userId),
]);

/** Tollow 每本书只保留一个最新阅读位置；updatedAt 用于本地与远端冲突合并。 */
export const tollowBookProgress = pgTable('tollow_book_progress', {
  userId: text('user_id').notNull(),
  bookId: text('book_id').notNull(),
  sectionId: text('section_id').notNull(),
  segmentIndex: integer('segment_index').notNull(),
  offset: integer('offset').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  primaryKey({ columns: [t.userId, t.bookId] }),
  check('tollow_book_progress_position_non_negative', sql`${t.segmentIndex} >= 0 and ${t.offset} >= 0`),
]);

/** Tollow 练习历史；客户端记录 ID 与用户组合成幂等键。 */
export const tollowPracticeSessions = pgTable('tollow_practice_sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  clientRecordId: text('client_record_id').notNull(),
  bookId: text('book_id'),
  bookTitle: text('book_title').notNull(),
  startedAt: text('started_at').notNull(),
  endedAt: text('ended_at').notNull(),
  durationMs: integer('duration_ms').notNull(),
  wordsTyped: integer('words_typed').notNull(),
  wpm: numeric('wpm', { precision: 8, scale: 2, mode: 'number' }).notNull(),
  accuracy: numeric('accuracy', { precision: 5, scale: 2, mode: 'number' }).notNull(),
  errorCount: integer('error_count').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  uniqueIndex('tollow_sessions_user_client_uniq').on(t.userId, t.clientRecordId),
  index('tollow_sessions_user_started_idx').on(t.userId, t.startedAt),
  check('tollow_sessions_metrics_non_negative', sql`${t.durationMs} >= 0 and ${t.wordsTyped} >= 0 and ${t.wpm} >= 0 and ${t.errorCount} >= 0`),
  check('tollow_sessions_accuracy_range', sql`${t.accuracy} between 0 and 100`),
]);

/** Tollow 私人文本收藏；原文和来源使用快照，书籍变更后仍可查看。 */
export const tollowTextFavorites = pgTable('tollow_text_favorites', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  clientRecordId: text('client_record_id').notNull(),
  bookId: text('book_id'),
  bookTitle: text('book_title').notNull(),
  sectionId: text('section_id'),
  sectionTitle: text('section_title'),
  segmentIndex: integer('segment_index'),
  startOffset: integer('start_offset').notNull(),
  endOffset: integer('end_offset').notNull(),
  quote: text('quote').notNull(),
  note: text('note'),
  tags: text('tags').array().default(sql`ARRAY[]::text[]`).notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  uniqueIndex('tollow_favorites_user_client_uniq').on(t.userId, t.clientRecordId),
  index('tollow_favorites_user_updated_idx').on(t.userId, t.updatedAt),
  index('tollow_favorites_user_book_idx').on(t.userId, t.bookId),
  check('tollow_favorites_offsets_valid', sql`${t.startOffset} >= 0 and ${t.endOffset} >= ${t.startOffset}`),
]);

/**
 * UGC 举报记录。覆盖评论与读者投稿两种内容。
 *
 * 不加外键（与全站其它表保持一致：comments / likes / favorites 都没有外键到 posts / users）。
 * 注销用户或下架文章后举报记录保留作为留痕,管理员页只读不删。
 *
 * 状态机：pending →（管理员处理）→ resolved（采纳,通常会再删/驳被举报内容）/ dismissed（驳回）
 */
/**
 * Pass 到期提醒记录。按 (email, expiresAt) 去重：同一用户对同一个到期日
 * 只发一次提醒，续费后到期日顺延才会有新的提醒。这张表让到期提醒是幂等的，
 * 定时任务无论跑多频繁都不会重复骚扰用户。
 */
export const passReminders = pgTable('pass_reminders', {
  id: text('id').primaryKey(),
  email: text('email').notNull(),
  /** 到期日（ISO）；用户续费后到期日变化，才允许对新到期日再发一次 */
  expiresAt: text('expires_at').notNull(),
  sentAt: text('sent_at').notNull(),
}, (t) => [
  uniqueIndex('pass_reminders_email_expiry_idx').on(t.email, t.expiresAt),
  index('pass_reminders_email_idx').on(t.email),
]);

export const reports = pgTable('reports', {
  id: text('id').primaryKey(),
  /** 'comment' = 评论；'post' = 读者投稿；'danmaku' = 站方预置或观众弹幕 */
  targetType: text('target_type').notNull(), // comment | post | danmaku
  /** 评论 ID、posts.id、预置弹幕编号（r001/e001）或 feedback:{feedbacks.id} */
  targetId: text('target_id').notNull(),
  reporterId: text('reporter_id').notNull(),
  /** 预设原因：spam / abuse / nsfw / illegal / other */
  reason: text('reason').notNull(),
  /** 详细描述（可选，最长 500 字） */
  detail: text('detail'),
  status: text('status').default('pending').notNull(), // pending | resolved | dismissed
  resolverId: text('resolver_id'),
  resolvedAt: text('resolved_at'),
  createdAt: text('created_at').notNull(),
}, (t) => [
  // 管理员列表按 status 过滤 + createdAt 排序，复合索引一次覆盖两者
  index('reports_status_created_idx').on(t.status, t.createdAt),
  index('reports_target_idx').on(t.targetType, t.targetId),
  index('reports_reporter_idx').on(t.reporterId),
]);

/**
 * 小红书内容工作台的笔记草稿。
 *
 * 只保存「发布前」的内容，不调用小红书发布接口：普通个人没有官方笔记发布
 * API，自动登录/自动发布会给账号带来风控风险。第一张图就是封面。
 * 标题/正文/标签/图片上限由 API 与数据库双重约束，避免绕过前端写入超限内容。
 */
export const xiaohongshuNotes = pgTable('xiaohongshu_notes', {
  id: text('id').primaryKey(),
  title: text('title').notNull().default(''),
  body: text('body').notNull().default(''),
  tags: jsonb('tags').$type<string[]>().notNull().default([]),
  images: jsonb('images').$type<string[]>().notNull().default([]),
  sourceKind: text('source_kind').$type<'daily' | 'post' | 'manual'>().notNull().default('manual'),
  sourceRef: text('source_ref'),
  sourceUrl: text('source_url'),
  status: text('status').$type<'draft' | 'ready' | 'published'>().notNull().default('draft'),
  publishedAt: text('published_at'),
  /** 手动发布后记录的笔记链接；只用于回溯，不抓取平台数据 */
  publishedUrl: text('published_url'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  index('xiaohongshu_notes_status_updated_idx').on(t.status, t.updatedAt),
  index('xiaohongshu_notes_source_idx').on(t.sourceKind, t.sourceRef),
  check('xiaohongshu_notes_title_check', sql`char_length(${t.title}) <= 20`),
  check('xiaohongshu_notes_body_check', sql`char_length(${t.body}) <= 1000`),
  check('xiaohongshu_notes_tags_check', sql`jsonb_typeof(${t.tags}) = 'array' AND jsonb_array_length(${t.tags}) <= 10`),
  check('xiaohongshu_notes_images_check', sql`jsonb_typeof(${t.images}) = 'array' AND jsonb_array_length(${t.images}) <= 18`),
  check('xiaohongshu_notes_status_check', sql`${t.status} IN ('draft', 'ready', 'published')`),
  check('xiaohongshu_notes_source_check', sql`${t.sourceKind} IN ('daily', 'post', 'manual')`),
]);

/**
 * Pathfinder 可信目录的来源配置。
 *
 * 来源只允许由仓库配置或管理员创建；公开请求不能传入任意 URL。
 * 不加外键，保持项目现有的弱耦合数据约定。
 */
export const pathfinderSources = pgTable('pathfinder_sources', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  adapter: text('adapter').notNull(), // manual | github | rss | atom | greenhouse
  siteUrl: text('site_url').notNull(),
  sourceType: text('source_type').notNull(), // manual | api | rss | atom | html
  trustLevel: text('trust_level').notNull(), // official | verified
  enabled: boolean('enabled').default(false).notNull(),
  autoPublish: boolean('auto_publish').default(false).notNull(),
  syncIntervalMinutes: integer('sync_interval_minutes').default(1440).notNull(),
  etag: text('etag'),
  lastModified: text('last_modified'),
  cursor: text('cursor'),
  lastSuccessAt: text('last_success_at'),
  lastError: text('last_error'),
  consecutiveFailures: integer('consecutive_failures').default(0).notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  uniqueIndex('pathfinder_sources_site_url_uniq').on(t.siteUrl),
  index('pathfinder_sources_enabled_idx').on(t.enabled, t.updatedAt),
  check('pathfinder_sources_adapter_valid', sql`${t.adapter} in ('manual', 'github', 'rss', 'atom', 'greenhouse', 'codeforces')`),
  check('pathfinder_sources_type_valid', sql`${t.sourceType} in ('manual', 'api', 'rss', 'atom', 'html')`),
  check('pathfinder_sources_trust_valid', sql`${t.trustLevel} in ('official', 'verified')`),
  check('pathfinder_sources_sync_interval_positive', sql`${t.syncIntervalMinutes} > 0`),
  check('pathfinder_sources_failures_non_negative', sql`${t.consecutiveFailures} >= 0`),
]);

/**
 * Pathfinder 规范化目录条目。正文仍留在原站，只保存事实字段、原创短摘要与来源链接。
 * 状态机：pending → published / rejected，已发布条目可转 archived / stale / expired。
 */
export const pathfinderItems = pgTable('pathfinder_items', {
  id: text('id').primaryKey(),
  sourceId: text('source_id').notNull(),
  externalId: text('external_id').notNull(),
  canonicalUrl: text('canonical_url').notNull(),
  urlHash: text('url_hash').notNull(),
  itemType: text('item_type').notNull(), // open-source | competition | internship | ai-update
  titleZh: text('title_zh').notNull(),
  titleEn: text('title_en').notNull(),
  summaryZh: text('summary_zh').notNull(),
  summaryEn: text('summary_en').notNull(),
  /** 旧 organization 列保留为中文/默认值；英文名独立保存，避免英文页回退成中文。 */
  organization: text('organization').notNull(),
  organizationEn: text('organization_en').notNull(),
  direction: text('direction').notNull(), // ai | frontend | backend | data
  /** JSON 字符串；direction 仍是主方向和旧读取端兼容字段。 */
  directions: text('directions').default('[]').notNull(),
  difficulty: text('difficulty').notNull(), // beginner | intermediate | advanced | all
  estimatedMinutes: integer('estimated_minutes'),
  costCny: integer('cost_cny'),
  costAmount: numeric('cost_amount', { precision: 14, scale: 2, mode: 'number' }),
  costCurrency: text('cost_currency'),
  costLabelZh: text('cost_label_zh'),
  costLabelEn: text('cost_label_en'),
  device: text('device').notNull(), // phone | computer | either
  network: text('network').notNull(), // low | normal | high
  region: text('region'),
  regionZh: text('region_zh'),
  regionEn: text('region_en'),
  remoteStatus: text('remote_status').notNull(), // remote | onsite | hybrid | unspecified
  eligibilityZh: text('eligibility_zh').notNull(),
  eligibilityEn: text('eligibility_en').notNull(),
  deadlineText: text('deadline_text'),
  deadlineTextZh: text('deadline_text_zh'),
  deadlineTextEn: text('deadline_text_en'),
  /** 官方只给日期时保存 YYYY-MM-DD，不根据部署时区伪造截止时刻。 */
  deadlineDate: text('deadline_date'),
  deadlineAt: text('deadline_at'),
  publishedAt: text('published_at'),
  discoveredAt: text('discovered_at').notNull(),
  verifiedAt: text('verified_at').notNull(),
  status: text('status').default('pending').notNull(),
  learningEligible: boolean('learning_eligible').default(false).notNull(),
  /** 自动推断的资格条件必须经人工核验，路径生成器据此采取保守策略。 */
  requiresManualEligibilityCheck: boolean('requires_manual_eligibility_check').default(false).notNull(),
  reviewerId: text('reviewer_id'),
  reviewedAt: text('reviewed_at'),
  contentHash: text('content_hash').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  uniqueIndex('pathfinder_items_source_external_uniq').on(t.sourceId, t.externalId),
  uniqueIndex('pathfinder_items_url_hash_uniq').on(t.urlHash),
  index('pathfinder_items_source_idx').on(t.sourceId),
  index('pathfinder_items_status_type_idx').on(t.status, t.itemType),
  index('pathfinder_items_status_direction_idx').on(t.status, t.direction),
  index('pathfinder_items_status_deadline_idx').on(t.status, t.deadlineAt),
  index('pathfinder_items_status_learning_idx').on(t.status, t.learningEligible),
  check('pathfinder_items_type_valid', sql`${t.itemType} in ('open-source', 'competition', 'internship', 'ai-update')`),
  check('pathfinder_items_direction_valid', sql`${t.direction} in ('ai', 'frontend', 'backend', 'data')`),
  check('pathfinder_items_difficulty_valid', sql`${t.difficulty} in ('beginner', 'intermediate', 'advanced', 'all')`),
  check('pathfinder_items_device_valid', sql`${t.device} in ('phone', 'computer', 'either')`),
  check('pathfinder_items_network_valid', sql`${t.network} in ('low', 'normal', 'high')`),
  check('pathfinder_items_remote_valid', sql`${t.remoteStatus} in ('remote', 'onsite', 'hybrid', 'unspecified')`),
  check('pathfinder_items_status_valid', sql`${t.status} in ('pending', 'published', 'rejected', 'archived', 'stale', 'expired')`),
  check('pathfinder_items_minutes_positive', sql`${t.estimatedMinutes} is null or ${t.estimatedMinutes} > 0`),
  check('pathfinder_items_cost_non_negative', sql`${t.costCny} is null or ${t.costCny} >= 0`),
  check('pathfinder_items_cost_amount_non_negative', sql`${t.costAmount} is null or ${t.costAmount} >= 0`),
  check('pathfinder_items_cost_currency_valid', sql`${t.costCurrency} is null or ${t.costCurrency} ~ '^[A-Z]{3}$'`),
  check('pathfinder_items_deadline_date_valid', sql`${t.deadlineDate} is null or ${t.deadlineDate} ~ '^\\d{4}-\\d{2}-\\d{2}$'`),
]);

/**
 * Pathfinder 收藏。
 *
 * 与博客收藏（post_favorites）同构：复合主键天然防重复收藏，全站不加外键，
 * 条目下架后收藏记录保留、列表里自然筛不到。`remindDeadline` 让用户对单条
 * 关掉截止提醒而不必取消收藏——收藏是「我以后要看」，提醒是「到点叫我」，
 * 把两件事绑死会逼人用取消收藏来关掉通知。
 */
export const pathfinderSaves = pgTable('pathfinder_saves', {
  itemId: text('item_id').notNull(),
  userId: text('user_id').notNull(),
  createdAt: text('created_at').notNull(),
  remindDeadline: boolean('remind_deadline').default(true).notNull(),
}, (t) => [
  primaryKey({ columns: [t.itemId, t.userId] }),
  index('pathfinder_saves_user_idx').on(t.userId),
  index('pathfinder_saves_item_idx').on(t.itemId),
]);

/**
 * Pathfinder 关注：机构或主题。
 *
 * `kind` 只有 organization / topic 两种，`value` 存归一化（小写、去空格）后的值，
 * 展示用的原始写法由条目自己带。归一化放在写入前而不是查询时，
 * 否则「OpenAI」和「openai」会变成两条关注。
 */
export const pathfinderFollows = pgTable('pathfinder_follows', {
  userId: text('user_id').notNull(),
  kind: text('kind').notNull(), // organization | topic
  value: text('value').notNull(),
  createdAt: text('created_at').notNull(),
}, (t) => [
  primaryKey({ columns: [t.userId, t.kind, t.value] }),
  index('pathfinder_follows_kind_value_idx').on(t.kind, t.value),
  check('pathfinder_follows_kind_valid', sql`${t.kind} in ('organization', 'topic')`),
]);

/**
 * 截止提醒的发送记录，用于幂等。
 *
 * 与 pass_reminders 同样的思路：按 (user_id, item_id, deadline) 唯一去重，
 * 同一个截止时间只提醒一次；官方改期后 deadline 变化，才允许对新日期再发一次。
 */
export const pathfinderDeadlineReminders = pgTable('pathfinder_deadline_reminders', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  itemId: text('item_id').notNull(),
  /** 提醒时条目的截止时间（ISO 或 YYYY-MM-DD），改期后可再提醒一次 */
  deadline: text('deadline').notNull(),
  sentAt: text('sent_at').notNull(),
}, (t) => [
  uniqueIndex('pathfinder_deadline_reminders_unique_idx').on(t.userId, t.itemId, t.deadline),
  index('pathfinder_deadline_reminders_user_idx').on(t.userId),
]);

/**
 * AI 动态的编辑型解读。
 *
 * 由 Claude 生成初稿，**必须经人工确认才会公开**（status 从 draft 变成 approved）。
 * 这是整张表最重要的约束：Pathfinder 唯一的差异化资产是「可追溯、不夸大」，
 * 自动发布模型产出等于把它交出去。渲染层只读 approved。
 *
 * 每条只对应一个条目（itemId 主键）：解读是对这条内容的说明，不是可以有多版的评论。
 * 重新生成会覆盖草稿，但**不会覆盖已确认的解读**——那是人看过并署名的东西。
 */
export const pathfinderItemNotes = pgTable('pathfinder_item_notes', {
  itemId: text('item_id').primaryKey(),
  /** draft = 模型初稿，未公开；approved = 人工确认，可公开 */
  status: text('status').notNull().default('draft'),
  /** 发生了什么 */
  whatHappened: text('what_happened').notNull(),
  /** 为什么值得大学生关注 */
  whyItMatters: text('why_it_matters').notNull(),
  /** 影响哪些技能，JSON 字符串数组 */
  skills: text('skills').notNull().default('[]'),
  /** 建议做什么 */
  suggestedAction: text('suggested_action').notNull(),
  /** 生成用的模型 id，便于日后判断哪批解读该重做 */
  model: text('model').notNull(),
  /** 提示词版本；改了提示词而不改这个值，就无法分辨解读出自哪一版 */
  promptVersion: text('prompt_version').notNull(),
  generatedAt: text('generated_at').notNull(),
  /** 人工是否改过正文——全站展示时据此区分「已确认」与「已编辑」 */
  editedByHuman: boolean('edited_by_human').notNull().default(false),
  reviewerId: text('reviewer_id'),
  reviewedAt: text('reviewed_at'),
}, (t) => [
  index('pathfinder_item_notes_status_idx').on(t.status),
  check('pathfinder_item_notes_status_valid', sql`${t.status} in ('draft', 'approved')`),
]);

/**
 * 用户的学习路径。
 *
 * **一个账号只存一份**（userId 作主键）：产品里它叫「我的路径」，是单数——
 * 允许多份就要配列表、命名和删除，而真正的需求是「这一份能长期改下去」。
 *
 * 路径整体以 JSON 存：它本来就是一份自洽的视图结构，拆成周表和任务表会让
 * 每次重排都变成多表写入，而 Neon HTTP 没有事务。完成与锁定状态各存一份 id 列表，
 * 与路径主体分开，改动其一不必重写另一个。
 */
export const pathfinderPlans = pgTable('pathfinder_plans', {
  userId: text('user_id').primaryKey(),
  /** PathfinderPlan 的 JSON；写入前必经 schema 校验 */
  plan: text('plan').notNull(),
  /** 已完成任务 id 的 JSON 数组 */
  completedTaskIds: text('completed_task_ids').notNull().default('[]'),
  /** 锁定任务 id 的 JSON 数组；重新生成某一周时这些原样保留 */
  pinnedTaskIds: text('pinned_task_ids').notNull().default('[]'),
  /**
   * 生成这份路径时用的画像（JSON）。
   *
   * 「重新生成第 N 周」需要原始输入才能算出新任务；不存的话，换台设备
   * 就只能整份重来，等于把部分重生成变成了摆设。
   */
  profile: text('profile'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

/** Pathfinder 条目标签；拆表后可直接按维度与标签索引筛选。 */
export const pathfinderItemTags = pgTable('pathfinder_item_tags', {
  itemId: text('item_id').notNull(),
  dimension: text('dimension').notNull(), // topic | skill | career | format
  tag: text('tag').notNull(),
}, (t) => [
  primaryKey({ columns: [t.itemId, t.dimension, t.tag] }),
  index('pathfinder_item_tags_dimension_tag_idx').on(t.dimension, t.tag, t.itemId),
  check('pathfinder_item_tags_dimension_valid', sql`${t.dimension} in ('topic', 'skill', 'career', 'format')`),
]);

/**
 * 学习工作台的私人数据（0056）。
 *
 * 三张表都以 userId 归属，无外键——与全站约定一致：注销/删除时由服务层清理，
 * 不做数据库级联，避免误删他人数据或留下无法解释的孤儿行。
 * 全部为「一人一份」的记录型数据，没有跨用户读取路径。
 */

/** 课程与成绩：GPA 的数据源。term 是自由文本（如 2026-2027-1），只用于分组展示。 */
export const studyCourses = pgTable('study_courses', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  term: text('term').notNull(),
  name: text('name').notNull(),
  credits: numeric('credits', { precision: 4, scale: 1, mode: 'number' }).notNull(),
  /** 百分制成绩；NULL = 尚未出分，不计入加权平均与 GPA */
  score: numeric('score', { precision: 5, scale: 1, mode: 'number' }),
  status: text('status').$type<StudyCourseStatus>().notNull().default('in-progress'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  index('study_courses_user_term_idx').on(t.userId, t.term),
  check('study_courses_status_check', sql`${t.status} IN ('in-progress', 'completed')`),
  check('study_courses_credits_check', sql`${t.credits} >= 0.5 AND ${t.credits} <= 20`),
  check('study_courses_score_check', sql`${t.score} IS NULL OR (${t.score} >= 0 AND ${t.score} <= 100)`),
]);

/** 作业/考试截止事项。courseId 可空（课程删除后由服务层置空，保留事项本身）。 */
export const studyDeadlines = pgTable('study_deadlines', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  courseId: text('course_id'),
  title: text('title').notNull(),
  kind: text('kind').$type<StudyDeadlineKind>().notNull().default('assignment'),
  /** ISO 时刻或 YYYY-MM-DD；有明确时刻才存时刻 */
  dueAt: text('due_at').notNull(),
  status: text('status').$type<StudyDeadlineStatus>().notNull().default('open'),
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  index('study_deadlines_user_due_idx').on(t.userId, t.dueAt),
  check('study_deadlines_kind_check', sql`${t.kind} IN ('assignment', 'exam', 'project', 'other')`),
  check('study_deadlines_status_check', sql`${t.status} IN ('open', 'done')`),
]);

/**
 * 算法训练题与间隔复习状态。
 *
 * 复习字段直接挂在题目行上：一道题只有一条复习计划，拆表只会多一次 join。
 * 「已解决」才进入复习队列；改回未解决不删历史 stage，但查询按 status 过滤。
 */
export const studyProblems = pgTable('study_problems', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  title: text('title').notNull(),
  topic: text('topic').notNull().default(''),
  difficulty: text('difficulty').$type<StudyProblemDifficulty>().notNull().default('medium'),
  url: text('url'),
  status: text('status').$type<StudyProblemStatus>().notNull().default('todo'),
  notes: text('notes'),
  /** 已复习轮次 0–5；未进入复习时为 0 */
  reviewStage: integer('review_stage').notNull().default(0),
  /** 下次复习日期 YYYY-MM-DD（北京时间）；NULL = 不在复习队列 */
  reviewDueOn: text('review_due_on'),
  reviewIntervalDays: integer('review_interval_days').notNull().default(1),
  lastReviewedOn: text('last_reviewed_on'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  index('study_problems_user_status_idx').on(t.userId, t.status),
  index('study_problems_user_review_idx').on(t.userId, t.reviewDueOn),
  check('study_problems_difficulty_check', sql`${t.difficulty} IN ('easy', 'medium', 'hard')`),
  check('study_problems_status_check', sql`${t.status} IN ('todo', 'solved')`),
  check('study_problems_review_stage_check', sql`${t.reviewStage} >= 0 AND ${t.reviewStage} <= 5`),
]);

/** 私人生词及原句快照；没有公共内容外键，来源下架不删除收藏。 */
export const studyVocabulary = pgTable('study_vocabulary', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  sourceKey: text('source_key').notNull(),
  snapshot: jsonb('snapshot').$type<VocabularySnapshot>().notNull(),
  reviewStage: integer('review_stage').notNull().default(0),
  reviewDueOn: text('review_due_on').notNull(),
  reviewIntervalDays: integer('review_interval_days').notNull().default(1),
  lastReviewedOn: text('last_reviewed_on'),
  revision: integer('revision').notNull().default(1),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('study_vocabulary_user_source_idx').on(t.userId, t.sourceKey),
  index('study_vocabulary_user_due_idx').on(t.userId, t.reviewDueOn),
  index('study_vocabulary_user_created_idx').on(t.userId, t.createdAt, t.id),
  check('study_vocabulary_source_key_check', sql`${t.sourceKey} ~ '^[0-9a-f]{64}$'`),
  check('study_vocabulary_snapshot_check', sql`jsonb_typeof(${t.snapshot}) = 'object' AND octet_length(${t.snapshot}::text) <= 16384`),
  check('study_vocabulary_stage_check', sql`${t.reviewStage} BETWEEN 0 AND 5`),
  check('study_vocabulary_interval_check', sql`${t.reviewIntervalDays} = (ARRAY[1, 3, 7, 14, 30, 60])[${t.reviewStage} + 1]`),
  check('study_vocabulary_revision_check', sql`${t.revision} >= 1`),
  check('study_vocabulary_due_check', sql`${t.reviewDueOn} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' AND ${t.reviewDueOn}::date::text = ${t.reviewDueOn}`),
  check('study_vocabulary_reviewed_check', sql`${t.lastReviewedOn} IS NULL OR (${t.lastReviewedOn} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' AND ${t.lastReviewedOn}::date::text = ${t.lastReviewedOn})`),
]);

/**
 * 雅思写作对照：一组 = 同一篇作文的 5 分版与 8 分版，逐句对齐。
 *
 * 表里同时容纳两类内容：仓库文件里的精选对照（随代码上线）与后台生成/改写的对照。
 * 运行时按 slug 合并，数据库行优先——所以文件里那一组可以不改代码就下架或改写，
 * 生成的新对照也不必等下一次部署。
 *
 * content 为 NULL 表示「正文仍用文件里的那份，这一行只覆盖状态或排序」；
 * status 为 'hidden' 时该 slug 整体从公开页消失（文件版本也不会回填）。
 */
export const ieltsPairs = pgTable('ielts_pairs', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull(),
  task: text('task').$type<IeltsTask>().notNull(),
  category: text('category').notNull(),
  topic: text('topic').notNull(),
  status: text('status').$type<IeltsPairStatus>().notNull().default('draft'),
  sortOrder: integer('sort_order').notNull().default(0),
  content: jsonb('content').$type<IeltsPairContent>(),
  source: text('source').$type<IeltsPairSource>().notNull().default('generated'),
  publishedAt: text('published_at'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  uniqueIndex('ielts_pairs_slug_idx').on(t.slug),
  index('ielts_pairs_task_status_idx').on(t.task, t.status),
  check('ielts_pairs_task_check', sql`${t.task} IN ('task2', 'task1-academic', 'task1-general')`),
  check('ielts_pairs_status_check', sql`${t.status} IN ('draft', 'published', 'hidden')`),
  check('ielts_pairs_source_check', sql`${t.source} IN ('curated', 'generated')`),
]);

/**
 * 每人对每组对照的学习状态：已学 / 收藏，两个时间戳各自可空。
 *
 * 与收藏一样用复合主键防重复；不做外键，下架或删除一组对照后记录保留作留痕。
 */
export const ieltsProgress = pgTable('ielts_progress', {
  userId: text('user_id').notNull(),
  pairSlug: text('pair_slug').notNull(),
  studiedAt: text('studied_at'),
  bookmarkedAt: text('bookmarked_at'),
  updatedAt: text('updated_at').notNull(),
}, t => [
  primaryKey({ columns: [t.userId, t.pairSlug] }),
  index('ielts_progress_user_bookmark_idx').on(t.userId, t.bookmarkedAt),
]);

export type ListeningAttemptMode = 'full' | 'custom';

/**
 * 雅思听力的一次练习记录：整篇 10 题（full），或错题重练的一部分（custom）。
 *
 * 分数与错题号由服务端按同一套判分规则算出后落库，客户端只交作答——分数不收客户端的。
 * 不做外键：课时内容随代码下线后记录保留，页面按 slug 查不到课时时整条不展示。
 */
export const ieltsListeningAttempts = pgTable('ielts_listening_attempts', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  lessonSlug: text('lesson_slug').notNull(),
  mode: text('mode').$type<ListeningAttemptMode>().notNull(),
  /** 本次实际作答的题号，升序。 */
  questionNumbers: jsonb('question_numbers').$type<number[]>().notNull(),
  /** 题号 → 作答原文（多选题每题的值是一个字母）。 */
  answers: jsonb('answers').$type<Record<string, string>>().notNull(),
  /** 本次判错的题号，升序。 */
  wrongNumbers: jsonb('wrong_numbers').$type<number[]>().notNull(),
  score: integer('score').notNull(),
  total: integer('total').notNull(),
  durationSec: integer('duration_sec').notNull(),
  createdAt: text('created_at').notNull(),
}, t => [
  index('ielts_listening_attempts_user_created_idx').on(t.userId, t.createdAt),
  index('ielts_listening_attempts_user_lesson_idx').on(t.userId, t.lessonSlug, t.createdAt),
  check('ielts_listening_attempts_mode_check', sql`${t.mode} IN ('full', 'custom')`),
  check('ielts_listening_attempts_lesson_check', sql`${t.lessonSlug} ~ '^test-[0-9]{2}-part-[1-4]$'`),
  check(
    'ielts_listening_attempts_questions_check',
    sql`jsonb_typeof(${t.questionNumbers}) = 'array' AND jsonb_array_length(${t.questionNumbers}) BETWEEN 1 AND 10`,
  ),
  check(
    'ielts_listening_attempts_answers_check',
    sql`jsonb_typeof(${t.answers}) = 'object' AND octet_length(${t.answers}::text) <= 4096`,
  ),
  check(
    'ielts_listening_attempts_wrong_check',
    sql`jsonb_typeof(${t.wrongNumbers}) = 'array' AND jsonb_array_length(${t.wrongNumbers}) <= 10`,
  ),
  check(
    'ielts_listening_attempts_score_check',
    sql`${t.score} >= 0 AND ${t.score} <= ${t.total} AND ${t.total} BETWEEN 1 AND 10`,
  ),
  check('ielts_listening_attempts_duration_check', sql`${t.durationSec} >= 0 AND ${t.durationSec} <= 86400`),
  check('ielts_listening_attempts_created_check', sql`${t.createdAt} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T'`),
]);


/**
 * Meteor TV 的跨端观看状态：每个账号一行。
 *
 * history 与 progress 故意分两个 jsonb 字段存，清空历史时只改
 * history_cleared_at，播放进度保持不动；单条移除用 history_removed
 * 记墓碑，离线设备恢复后不会把旧记录带回来。
 */
export const tvWatchStates = pgTable('tv_watch_states', {
  userId: text('user_id').primaryKey(),
  history: jsonb('history').$type<Record<string, TvHistoryEntry>>().notNull(),
  progress: jsonb('progress').$type<Record<string, TvProgressEntry>>().notNull(),
  historyClearedAt: bigint('history_cleared_at', { mode: 'number' }).notNull().default(0),
  historyRemoved: jsonb('history_removed').$type<Record<string, number>>().notNull(),
  updatedAt: text('updated_at').notNull(),
}, t => [
  check('tv_watch_states_history_check', sql`jsonb_typeof(${t.history}) = 'object' AND octet_length(${t.history}::text) <= 65536`),
  check('tv_watch_states_progress_check', sql`jsonb_typeof(${t.progress}) = 'object' AND octet_length(${t.progress}::text) <= 65536`),
  check('tv_watch_states_removed_check', sql`jsonb_typeof(${t.historyRemoved}) = 'object' AND octet_length(${t.historyRemoved}::text) <= 65536`),
  check('tv_watch_states_cleared_check', sql`${t.historyClearedAt} >= 0`),
  check('tv_watch_states_updated_check', sql`${t.updatedAt} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T'`),
]);

/**
 * 产品社区帖子（讨论 / 提问 / 二创作品 / 教程）。
 *
 * 与博客 posts 表隔离：避免短讨论污染博客 RSS、sitemap、标签统计与 200 字下限。
 * 评论、点赞、收藏、浏览量、举报均复用现有表，使用 `community:{id}` 命名空间。
 * 全部先审后发：默认状态为 pending，只有 published 对公众可见。
 */
export const productCommunityPosts = pgTable('product_community_posts', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull(),
  authorId: text('author_id').notNull(),
  kind: text('kind').$type<CommunityPostKind>().notNull(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  coverImageUrl: text('cover_image_url'),
  externalLinks: jsonb('external_links').$type<CommunityExternalLink[]>().notNull().default([]),
  status: text('status').$type<CommunityPostStatus>().notNull().default('pending'),
  reviewNote: text('review_note'),
  reviewerId: text('reviewer_id'),
  reviewedAt: text('reviewed_at'),
  locale: text('locale').$type<'zh' | 'en'>().notNull().default('zh'),
  publishedAt: text('published_at'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (t) => [
  index('product_community_posts_product_status_idx').on(t.productId, t.status, t.publishedAt),
  index('product_community_posts_status_created_idx').on(t.status, t.createdAt),
  index('product_community_posts_author_idx').on(t.authorId, t.createdAt),
  check('product_community_posts_kind_check', sql`${t.kind} IN ('discussion', 'question', 'showcase', 'tutorial')`),
  check('product_community_posts_status_check', sql`${t.status} IN ('draft', 'pending', 'published', 'rejected')`),
  check('product_community_posts_locale_check', sql`${t.locale} IN ('zh', 'en')`),
  check('product_community_posts_links_check', sql`jsonb_typeof(${t.externalLinks}) = 'array' AND octet_length(${t.externalLinks}::text) <= 8192`),
  check('product_community_posts_updated_check', sql`${t.updatedAt} ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T'`),
]);
