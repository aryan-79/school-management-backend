CREATE TABLE "experiences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"teacher_id" uuid NOT NULL,
	"position" text NOT NULL,
	"organization" text NOT NULL,
	"duration" varchar,
	"updatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "classes" ALTER COLUMN "academic_year" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "fee_amount" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "exams" jsonb;--> statement-breakpoint
ALTER TABLE "grades" ADD COLUMN "academic_year" varchar(10) NOT NULL;--> statement-breakpoint
ALTER TABLE "grades" ADD COLUMN "scores" jsonb;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "roll_number" varchar(100);--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "scholarship" integer;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "scholarship_expires" timestamp;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "position" text NOT NULL;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "salary" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "qualifications" text;--> statement-breakpoint
ALTER TABLE "experiences" ADD CONSTRAINT "experiences_teacher_id_teachers_id_fk" FOREIGN KEY ("teacher_id") REFERENCES "public"."teachers"("id") ON DELETE cascade ON UPDATE no action;