CREATE TABLE "tv_watch_states" (
	"user_id" text PRIMARY KEY NOT NULL,
	"history" jsonb NOT NULL,
	"progress" jsonb NOT NULL,
	"history_cleared_at" bigint DEFAULT 0 NOT NULL,
	"history_removed" jsonb NOT NULL,
	"updated_at" text NOT NULL,
	CONSTRAINT "tv_watch_states_history_check" CHECK (jsonb_typeof("tv_watch_states"."history") = 'object' AND octet_length("tv_watch_states"."history"::text) <= 65536),
	CONSTRAINT "tv_watch_states_progress_check" CHECK (jsonb_typeof("tv_watch_states"."progress") = 'object' AND octet_length("tv_watch_states"."progress"::text) <= 65536),
	CONSTRAINT "tv_watch_states_removed_check" CHECK (jsonb_typeof("tv_watch_states"."history_removed") = 'object' AND octet_length("tv_watch_states"."history_removed"::text) <= 65536),
	CONSTRAINT "tv_watch_states_cleared_check" CHECK ("tv_watch_states"."history_cleared_at" >= 0),
	CONSTRAINT "tv_watch_states_updated_check" CHECK ("tv_watch_states"."updated_at" ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T')
);
