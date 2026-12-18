ALTER TABLE "orders" ALTER COLUMN "amount_cny" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "payment_provider" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "external_order_id" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "currency" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "amount_minor" integer;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_external_order_id_unique" UNIQUE("external_order_id");