CREATE TABLE "site_settings" (
	"key" text PRIMARY KEY NOT NULL,
	"value" jsonb NOT NULL,
	"updated_by" text,
	"updated_at" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "software_license_codes" DROP CONSTRAINT "software_codes_product_check";--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "amount_cny" SET DATA TYPE numeric(10, 2);--> statement-breakpoint
ALTER TABLE "software_license_codes" ADD CONSTRAINT "software_codes_product_check" CHECK ("software_license_codes"."product_id" IN ('omnicrawl','ex-memory','skeleton-anatomy','ui-design-system','statux','xisland','tollow','xnook','chakra-visualizer','webgl-fluid-sim','claude-phone-control','cursor-source-analyzer','duocast','maclike','selection-translator'));