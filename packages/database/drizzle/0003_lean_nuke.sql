CREATE TYPE "public"."submission_status" AS ENUM('accepted', 'rejected', 'spam', 'blocked');--> statement-breakpoint
CREATE TABLE "form_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"form_id" uuid NOT NULL,
	"submission_status" "submission_status" DEFAULT 'accepted',
	"respondent_email" varchar(255),
	"respondent_phone" varchar(50),
	"respondent_name" varchar,
	"answers_json" jsonb NOT NULL,
	"ip_address" varchar(45),
	"user_agent" text,
	"submitted_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE no action ON UPDATE no action;