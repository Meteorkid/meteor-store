CREATE TABLE "creem_mistake_terms" (
	"order_id" text PRIMARY KEY NOT NULL,
	"proof_id" text NOT NULL,
	"version" text NOT NULL,
	"accepted_at" text NOT NULL,
	"purchased_at" text NOT NULL,
	"requested_at" text,
	"country" text NOT NULL,
	"currency" text NOT NULL,
	"paid_minor" integer NOT NULL,
	"activated_at" text,
	CONSTRAINT "creem_mistake_terms_proof_id_unique" UNIQUE("proof_id"),
	CONSTRAINT "creem_mistake_charge_check" CHECK ("creem_mistake_terms"."paid_minor" > 0 and "creem_mistake_terms"."currency" ~ '^[A-Z]{3}$' and "creem_mistake_terms"."country" ~ '^[A-Z]{2}$' and "creem_mistake_terms"."country" <> 'CN')
);
--> statement-breakpoint
CREATE TABLE "creem_refund_quotes" (
	"id" text PRIMARY KEY NOT NULL,
	"order_id" text NOT NULL,
	"token_hash" text NOT NULL,
	"fee_minor" integer NOT NULL,
	"bill_reference" text NOT NULL,
	"status" text NOT NULL,
	"created_by" text NOT NULL,
	"created_at" text NOT NULL,
	"expires_at" text NOT NULL,
	"decided_at" text,
	"started_at" text,
	"started_by" text,
	"needs_review" boolean DEFAULT false NOT NULL,
	"refund_id" text,
	"settled_at" text,
	CONSTRAINT "creem_refund_quotes_token_hash_unique" UNIQUE("token_hash"),
	CONSTRAINT "creem_refund_quotes_refund_id_unique" UNIQUE("refund_id"),
	CONSTRAINT "creem_quote_fee_check" CHECK ("creem_refund_quotes"."fee_minor" > 0),
	CONSTRAINT "creem_quote_status_check" CHECK ("creem_refund_quotes"."status" in ('pending','approved','declined','cancelled','processing','settled')),
	CONSTRAINT "creem_quote_evidence_check" CHECK (("creem_refund_quotes"."status" not in ('approved','processing','settled') or "creem_refund_quotes"."decided_at" is not null)
    and ("creem_refund_quotes"."status" not in ('processing','settled') or ("creem_refund_quotes"."started_at" is not null and "creem_refund_quotes"."started_by" is not null))
    and ("creem_refund_quotes"."status" <> 'settled' or ("creem_refund_quotes"."settled_at" is not null and "creem_refund_quotes"."refund_id" is not null)))
);
--> statement-breakpoint
ALTER TABLE "creem_mistake_terms" ADD CONSTRAINT "creem_mistake_terms_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "creem_refund_quotes" ADD CONSTRAINT "creem_refund_quotes_order_id_creem_mistake_terms_order_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."creem_mistake_terms"("order_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "creem_quote_order_created_idx" ON "creem_refund_quotes" USING btree ("order_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "creem_quote_active_idx" ON "creem_refund_quotes" USING btree ("order_id") WHERE "creem_refund_quotes"."status" in ('pending','approved','processing','settled');