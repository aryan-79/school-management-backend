CREATE TABLE "representatives" (
	"id" uuid DEFAULT gen_random_uuid(),
	"class" uuid NOT NULL,
	"class_representative_id" uuid,
	"coordinator_id" uuid
);
--> statement-breakpoint
ALTER TABLE "classes" DROP CONSTRAINT "classes_class_representative_id_students_id_fk";
--> statement-breakpoint
ALTER TABLE "classes" DROP CONSTRAINT "classes_coordinator_id_teachers_id_fk";
--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "class" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "createdAt" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "updatedAt" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "representatives" ADD CONSTRAINT "representatives_class_classes_id_fk" FOREIGN KEY ("class") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "representatives" ADD CONSTRAINT "representatives_class_representative_id_students_id_fk" FOREIGN KEY ("class_representative_id") REFERENCES "public"."students"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "representatives" ADD CONSTRAINT "representatives_coordinator_id_teachers_id_fk" FOREIGN KEY ("coordinator_id") REFERENCES "public"."teachers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_class_classes_id_fk" FOREIGN KEY ("class") REFERENCES "public"."classes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "classes" DROP COLUMN "class_representative_id";--> statement-breakpoint
ALTER TABLE "classes" DROP COLUMN "coordinator_id";--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_roll_number_unique" UNIQUE("roll_number");