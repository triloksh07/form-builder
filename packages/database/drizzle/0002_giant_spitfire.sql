ALTER TABLE "form_fields" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "form_fields" CASCADE;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "slug" varchar(255);--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "cover_image_url" text;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "schema_json" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "public_share_token" varchar(255);--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "accepts_responses" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "max_response_limit" integer;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "response_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "expires_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "published_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "unpublished_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "archived_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD COLUMN "deleted_at" timestamp;--> statement-breakpoint
ALTER TABLE "forms" ADD CONSTRAINT "forms_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "forms" ADD CONSTRAINT "forms_public_share_token_unique" UNIQUE("public_share_token");--> statement-breakpoint
DROP TYPE "public"."email_event_type";--> statement-breakpoint
DROP TYPE "public"."email_status";--> statement-breakpoint
DROP TYPE "public"."submission_status";--> statement-breakpoint
DROP TYPE "public"."field_type";