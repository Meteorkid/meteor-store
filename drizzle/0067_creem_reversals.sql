-- 回调可能先于付款通知到达，不能依赖 orders 外键。
CREATE TABLE "creem_reversals" (
  "external_order_id" text NOT NULL,
  "fingerprint" text NOT NULL,
  "evidence" jsonb NOT NULL,
  "created_at" text NOT NULL,
  CONSTRAINT "creem_reversals_external_order_id_fingerprint_pk" PRIMARY KEY ("external_order_id", "fingerprint")
);
