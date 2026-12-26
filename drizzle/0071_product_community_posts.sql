CREATE TABLE "product_community_posts" (
	"id" text PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"author_id" text NOT NULL,
	"kind" text NOT NULL,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"cover_image_url" text,
	"external_links" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"review_note" text,
	"reviewer_id" text,
	"reviewed_at" text,
	"locale" text DEFAULT 'zh' NOT NULL,
	"published_at" text,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "product_community_posts_kind_check" CHECK ("product_community_posts"."kind" IN ('discussion', 'question', 'showcase', 'tutorial')),
	CONSTRAINT "product_community_posts_status_check" CHECK ("product_community_posts"."status" IN ('draft', 'pending', 'published', 'rejected')),
	CONSTRAINT "product_community_posts_locale_check" CHECK ("product_community_posts"."locale" IN ('zh', 'en')),
	CONSTRAINT "product_community_posts_links_check" CHECK (jsonb_typeof("product_community_posts"."external_links") = 'array' AND octet_length("product_community_posts"."external_links"::text) <= 8192),
	CONSTRAINT "product_community_posts_updated_check" CHECK ("product_community_posts"."updated_at" ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T')
);
--> statement-breakpoint
CREATE INDEX "product_community_posts_product_status_idx" ON "product_community_posts" USING btree ("product_id","status","published_at");--> statement-breakpoint
CREATE INDEX "product_community_posts_status_created_idx" ON "product_community_posts" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "product_community_posts_author_idx" ON "product_community_posts" USING btree ("author_id","created_at");