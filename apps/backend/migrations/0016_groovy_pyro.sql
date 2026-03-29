ALTER TABLE "students" RENAME COLUMN "class" TO "class_id";--> statement-breakpoint
ALTER TABLE "students" RENAME COLUMN "payment_due_months" TO "last_payment_date";--> statement-breakpoint
ALTER TABLE "students" RENAME COLUMN "createdAt" TO "created_at";--> statement-breakpoint
ALTER TABLE "students" RENAME COLUMN "updatedAt" TO "updated_at";--> statement-breakpoint
ALTER TABLE "students" DROP CONSTRAINT "students_class_classes_id_fk";
--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;