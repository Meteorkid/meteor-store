CREATE TABLE "admissions_applications" (
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"programme_key" text NOT NULL,
	"round_id" text,
	"stage" text DEFAULT 'preparing' NOT NULL,
	"applied_on" text,
	"decision_on" text,
	"offer_deadline" text,
	"deposit_deadline" text,
	"tuition_text" text DEFAULT '' NOT NULL,
	"scholarship_text" text DEFAULT '' NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_applications_user_id_kind_programme_key_pk" PRIMARY KEY("user_id","kind","programme_key"),
	CONSTRAINT "admissions_applications_kind_check" CHECK ("admissions_applications"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_applications_stage_check" CHECK ("admissions_applications"."stage" IN ('preparing', 'submitted', 'interview', 'offer', 'waitlisted', 'rejected', 'accepted', 'declined'))
);
--> statement-breakpoint
CREATE TABLE "admissions_plan_tasks" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"programme_key" text,
	"task_key" text NOT NULL,
	"title" text NOT NULL,
	"due_on" text,
	"status" text DEFAULT 'todo' NOT NULL,
	"task_kind" text DEFAULT 'other' NOT NULL,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_plan_tasks_kind_check" CHECK ("admissions_plan_tasks"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_plan_tasks_status_check" CHECK ("admissions_plan_tasks"."status" IN ('todo', 'doing', 'done')),
	CONSTRAINT "admissions_plan_tasks_task_kind_check" CHECK ("admissions_plan_tasks"."task_kind" IN ('profile', 'shortlist', 'test', 'document', 'reference', 'submission', 'interview', 'offer', 'visa', 'other'))
);
--> statement-breakpoint
CREATE TABLE "admissions_profiles" (
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"data" jsonb NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_profiles_user_id_kind_pk" PRIMARY KEY("user_id","kind"),
	CONSTRAINT "admissions_profiles_kind_check" CHECK ("admissions_profiles"."kind" IN ('masters', 'phd'))
);
--> statement-breakpoint
CREATE TABLE "admissions_programmes" (
	"key" text PRIMARY KEY NOT NULL,
	"kind" text NOT NULL,
	"region" text NOT NULL,
	"university" text NOT NULL,
	"programme" text NOT NULL,
	"subject" text NOT NULL,
	"study_type" text NOT NULL,
	"study_mode" text DEFAULT '' NOT NULL,
	"duration_months" integer,
	"tuition_text" text DEFAULT '' NOT NULL,
	"currency" text DEFAULT '' NOT NULL,
	"requirements" jsonb NOT NULL,
	"official_url" text NOT NULL,
	"source_note" text DEFAULT '' NOT NULL,
	"verified_on" text,
	"is_demo" boolean DEFAULT false NOT NULL,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_programmes_kind_check" CHECK ("admissions_programmes"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_programmes_region_check" CHECK ("admissions_programmes"."region" IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')),
	CONSTRAINT "admissions_programmes_study_type_check" CHECK ("admissions_programmes"."study_type" IN ('taught', 'research'))
);
--> statement-breakpoint
CREATE TABLE "admissions_shortlist" (
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"programme_key" text NOT NULL,
	"priority" text,
	"note" text DEFAULT '' NOT NULL,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_shortlist_user_id_kind_programme_key_pk" PRIMARY KEY("user_id","kind","programme_key"),
	CONSTRAINT "admissions_shortlist_kind_check" CHECK ("admissions_shortlist"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_shortlist_priority_check" CHECK ("admissions_shortlist"."priority" IS NULL OR "admissions_shortlist"."priority" IN ('reach', 'match', 'safety'))
);
--> statement-breakpoint
CREATE TABLE "admissions_supervisor_contacts" (
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"supervisor_id" text NOT NULL,
	"status" text DEFAULT 'shortlisted' NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_supervisor_contacts_user_id_kind_supervisor_id_pk" PRIMARY KEY("user_id","kind","supervisor_id"),
	CONSTRAINT "admissions_supervisor_contacts_kind_check" CHECK ("admissions_supervisor_contacts"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_supervisor_contacts_status_check" CHECK ("admissions_supervisor_contacts"."status" IN ('shortlisted', 'contacted', 'replied', 'closed'))
);
--> statement-breakpoint
CREATE TABLE "admissions_supervisors" (
	"id" text PRIMARY KEY NOT NULL,
	"kind" text NOT NULL,
	"region" text NOT NULL,
	"university" text NOT NULL,
	"programme_key" text,
	"name" text NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"research_areas" jsonb NOT NULL,
	"recent_work" text DEFAULT '' NOT NULL,
	"accepting_status" text DEFAULT 'unknown' NOT NULL,
	"official_url" text NOT NULL,
	"contact_note" text DEFAULT '' NOT NULL,
	"verified_on" text,
	"is_demo" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "admissions_supervisors_kind_check" CHECK ("admissions_supervisors"."kind" IN ('masters', 'phd')),
	CONSTRAINT "admissions_supervisors_region_check" CHECK ("admissions_supervisors"."region" IN ('hong-kong', 'macau', 'singapore', 'uk', 'australia')),
	CONSTRAINT "admissions_supervisors_accepting_check" CHECK ("admissions_supervisors"."accepting_status" IN ('accepting', 'not_accepting', 'unknown')),
	CONSTRAINT "admissions_supervisors_status_check" CHECK ("admissions_supervisors"."status" IN ('draft', 'published'))
);
--> statement-breakpoint
CREATE INDEX "admissions_applications_user_idx" ON "admissions_applications" USING btree ("user_id","kind","updated_at");--> statement-breakpoint
CREATE UNIQUE INDEX "admissions_plan_tasks_unique_idx" ON "admissions_plan_tasks" USING btree ("user_id","kind","programme_key","task_key");--> statement-breakpoint
CREATE INDEX "admissions_plan_tasks_user_idx" ON "admissions_plan_tasks" USING btree ("user_id","kind","due_on");--> statement-breakpoint
CREATE INDEX "admissions_programmes_kind_idx" ON "admissions_programmes" USING btree ("kind","region","university");--> statement-breakpoint
CREATE INDEX "admissions_shortlist_user_idx" ON "admissions_shortlist" USING btree ("user_id","kind","created_at");--> statement-breakpoint
CREATE INDEX "admissions_supervisors_kind_idx" ON "admissions_supervisors" USING btree ("kind","region","university");