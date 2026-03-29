ALTER TABLE "students" DROP CONSTRAINT "students_class_classes_id_fk";
--> statement-breakpoint
ALTER TABLE "subjects" ADD COLUMN "subject_name" text NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_class_classes_id_fk" FOREIGN KEY ("class") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;