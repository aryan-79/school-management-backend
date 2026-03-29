ALTER TABLE "subjects" DROP CONSTRAINT "subjects_class_id_classes_id_fk";
--> statement-breakpoint
ALTER TABLE "subjects" ALTER COLUMN "class_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "classes" ADD CONSTRAINT "classes_grade_section_unique" UNIQUE NULLS NOT DISTINCT("grade","section");