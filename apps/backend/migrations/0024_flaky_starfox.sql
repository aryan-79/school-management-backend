ALTER TABLE "scholarships" DROP CONSTRAINT "scholarships_student_id_students_id_fk";
--> statement-breakpoint
ALTER TABLE "scholarships" ADD CONSTRAINT "scholarships_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;