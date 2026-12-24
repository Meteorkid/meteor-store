ALTER TABLE "software_license_codes" DROP CONSTRAINT "software_codes_kind_check";--> statement-breakpoint
ALTER TABLE "software_license_codes" ADD CONSTRAINT "software_codes_kind_check" CHECK ("software_license_codes"."kind" IN ('trial_7d', 'trial_14d', 'monthly', 'annual', 'lifetime'));
