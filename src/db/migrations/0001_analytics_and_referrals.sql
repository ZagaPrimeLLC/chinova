CREATE TABLE "site_events" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"path" text NOT NULL,
	"referrer_host" text,
	"source" text DEFAULT 'direct' NOT NULL,
	"medium" text,
	"campaign" text,
	"device" text,
	"country" text,
	"region" text,
	"visitor_id" text NOT NULL,
	"session_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD COLUMN "referral_source" text;--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD COLUMN "referral_detail" text;--> statement-breakpoint
ALTER TABLE "appointment_requests" ADD COLUMN "traffic_source" text;--> statement-breakpoint
CREATE INDEX "site_events_created_at_idx" ON "site_events" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "site_events_name_created_idx" ON "site_events" USING btree ("name","created_at");--> statement-breakpoint
CREATE INDEX "site_events_session_idx" ON "site_events" USING btree ("session_id");