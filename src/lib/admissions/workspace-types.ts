import { z } from 'zod';
import { MastersRegionSchema } from '@/lib/masters/types';

export const AdmissionsKindSchema = z.enum(['masters', 'phd']);
export type AdmissionsWorkspaceKind = z.infer<typeof AdmissionsKindSchema>;

export const AdmissionsProfileSchema = z.object({
  degreeLevel: z.enum(['bachelor', 'master', 'other', '']).default(''),
  institution: z.string().trim().max(160).default(''),
  degreeField: z.string().trim().max(160).default(''),
  gpa: z.number().min(0).max(100).nullable().default(null),
  gpaScale: z.union([z.literal(4), z.literal(5), z.literal(7), z.literal(100)]).nullable().default(null),
  englishTest: z.enum(['ielts', 'toefl', 'pte', 'duolingo', 'none', '']).default(''),
  englishScore: z.number().min(0).max(200).nullable().default(null),
  englishValidUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  completedCoursework: z.string().trim().max(2000).default(''),
  researchInterests: z.string().trim().max(2000).default(''),
  publications: z.string().trim().max(2000).default(''),
  workExperience: z.string().trim().max(2000).default(''),
  budgetCny: z.number().int().min(0).max(10_000_000).nullable().default(null),
  targetIntake: z.string().trim().max(100).default(''),
  careerGoal: z.string().trim().max(1000).default(''),
}).strict();
export type AdmissionsProfile = z.infer<typeof AdmissionsProfileSchema>;

export const AdmissionsEnglishRequirementSchema = z.object({
  test: z.enum(['ielts', 'toefl', 'pte', 'duolingo']),
  minimum: z.number().min(0).max(200),
  note: z.string().trim().max(300).default(''),
}).strict();
export type AdmissionsEnglishRequirement = z.infer<typeof AdmissionsEnglishRequirementSchema>;

export const AdmissionsRequirementsSchema = z.object({
  minimumGpa: z.number().min(0).max(100).nullable().default(null),
  gpaScale: z.union([z.literal(4), z.literal(5), z.literal(7), z.literal(100)]).nullable().default(null),
  english: z.array(AdmissionsEnglishRequirementSchema).max(8).default([]),
  requiredBackground: z.array(z.string().trim().min(1).max(120)).max(12).default([]),
  prerequisites: z.array(z.string().trim().min(1).max(180)).max(12).default([]),
  /** 官网明确列为硬性、但当前个人条件表单没有对应结构化字段的门槛（如 GRE/GMAT、荣誉等级）。 */
  manualHardRequirements: z.array(z.string().trim().min(1).max(200)).max(8).optional(),
  experience: z.string().trim().max(500).default(''),
  portfolio: z.string().trim().max(500).default(''),
  other: z.array(z.string().trim().min(1).max(200)).max(12).default([]),
  sourceUrl: z.string().url().max(2000).refine(value => new URL(value).protocol === 'https:', 'Use HTTPS'),
  sourceNote: z.string().trim().max(2000).default(''),
  verifiedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  isDemo: z.boolean().default(false),
}).strict();
export type AdmissionsRequirements = z.infer<typeof AdmissionsRequirementsSchema>;

export const AdmissionsProgrammeSchema = z.object({
  key: z.string().regex(/^[a-z0-9_-]{6,100}$/),
  kind: AdmissionsKindSchema,
  region: MastersRegionSchema,
  university: z.string().trim().min(1).max(200),
  programme: z.string().trim().min(1).max(300),
  subject: z.string().trim().min(1).max(160),
  studyType: z.enum(['taught', 'research']),
  studyMode: z.string().trim().max(160).default(''),
  durationMonths: z.number().int().min(1).max(120).nullable().default(null),
  tuitionText: z.string().trim().max(300).default(''),
  currency: z.string().trim().max(20).default(''),
  requirements: AdmissionsRequirementsSchema,
  officialUrl: z.string().url().max(2000),
  sourceNote: z.string().trim().max(2000).default(''),
  verifiedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  isDemo: z.boolean().default(false),
}).strict();
export type AdmissionsProgramme = z.infer<typeof AdmissionsProgrammeSchema>;

export const AdmissionsSupervisorSchema = z.object({
  id: z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/),
  kind: AdmissionsKindSchema,
  region: MastersRegionSchema,
  university: z.string().trim().min(1).max(200),
  programmeKey: z.string().regex(/^[a-z0-9_-]{6,100}$/).nullable().default(null),
  name: z.string().trim().min(1).max(120),
  title: z.string().trim().max(160).default(''),
  researchAreas: z.array(z.string().trim().min(1).max(120)).max(20).default([]),
  recentWork: z.string().trim().max(1000).default(''),
  acceptingStatus: z.enum(['accepting', 'not_accepting', 'unknown']).default('unknown'),
  officialUrl: z.string().url().max(2000),
  contactNote: z.string().trim().max(1000).default(''),
  verifiedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  isDemo: z.boolean().default(false),
  status: z.enum(['draft', 'published']).default('published'),
}).strict();
export type AdmissionsSupervisor = z.infer<typeof AdmissionsSupervisorSchema>;

export const AdmissionsPrioritySchema = z.enum(['reach', 'match', 'safety']);
export type AdmissionsPriority = z.infer<typeof AdmissionsPrioritySchema>;

export const AdmissionsShortlistSchema = z.object({
  programmeKey: z.string().regex(/^[a-z0-9_-]{6,100}$/),
  priority: AdmissionsPrioritySchema.nullable().default(null),
  note: z.string().trim().max(500).default(''),
  createdAt: z.string().datetime({ offset: true }),
  updatedAt: z.string().datetime({ offset: true }),
}).strict();
export type AdmissionsShortlist = z.infer<typeof AdmissionsShortlistSchema>;

export const AdmissionsPlanTaskKindSchema = z.enum([
  'profile', 'shortlist', 'test', 'document', 'reference', 'submission', 'interview', 'offer', 'visa', 'other',
]);
export const AdmissionsPlanTaskStatusSchema = z.enum(['todo', 'doing', 'done']);
export type AdmissionsPlanTaskKind = z.infer<typeof AdmissionsPlanTaskKindSchema>;
export type AdmissionsPlanTaskStatus = z.infer<typeof AdmissionsPlanTaskStatusSchema>;

export const AdmissionsPlanTaskSchema = z.object({
  id: z.string().uuid(),
  programmeKey: z.string().regex(/^[a-z0-9_-]{6,100}$/).nullable(),
  taskKey: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  status: AdmissionsPlanTaskStatusSchema,
  taskKind: AdmissionsPlanTaskKindSchema,
  createdAt: z.string().datetime({ offset: true }),
  updatedAt: z.string().datetime({ offset: true }),
}).strict();
export type AdmissionsPlanTask = z.infer<typeof AdmissionsPlanTaskSchema>;

export const AdmissionsApplicationStageSchema = z.enum([
  'preparing', 'submitted', 'interview', 'offer', 'waitlisted', 'rejected', 'accepted', 'declined',
]);
export type AdmissionsApplicationStage = z.infer<typeof AdmissionsApplicationStageSchema>;

export const AdmissionsApplicationSchema = z.object({
  programmeKey: z.string().regex(/^[a-z0-9_-]{6,100}$/),
  roundId: z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/).nullable().default(null),
  stage: AdmissionsApplicationStageSchema.default('preparing'),
  appliedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  decisionOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  offerDeadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  depositDeadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  tuitionText: z.string().trim().max(300).default(''),
  scholarshipText: z.string().trim().max(300).default(''),
  notes: z.string().trim().max(2000).default(''),
  updatedAt: z.string().datetime({ offset: true }),
}).strict();
export type AdmissionsApplication = z.infer<typeof AdmissionsApplicationSchema>;

export const AdmissionsSupervisorContactStatusSchema = z.enum(['shortlisted', 'contacted', 'replied', 'closed']);
export type AdmissionsSupervisorContactStatus = z.infer<typeof AdmissionsSupervisorContactStatusSchema>;

export const AdmissionsSupervisorContactSchema = z.object({
  supervisorId: z.string().max(100),
  status: AdmissionsSupervisorContactStatusSchema,
  note: z.string().trim().max(500).default(''),
  updatedAt: z.string().datetime({ offset: true }),
}).strict();
export type AdmissionsSupervisorContact = z.infer<typeof AdmissionsSupervisorContactSchema>;

export const AdmissionsWorkspaceSchema = z.object({
  profile: AdmissionsProfileSchema.nullable(),
  shortlist: z.array(AdmissionsShortlistSchema),
  tasks: z.array(AdmissionsPlanTaskSchema),
  applications: z.array(AdmissionsApplicationSchema),
  supervisorContacts: z.array(AdmissionsSupervisorContactSchema),
}).strict();
export type AdmissionsWorkspace = z.infer<typeof AdmissionsWorkspaceSchema>;

export const EMPTY_ADMISSIONS_WORKSPACE: AdmissionsWorkspace = {
  profile: null, shortlist: [], tasks: [], applications: [], supervisorContacts: [],
};
