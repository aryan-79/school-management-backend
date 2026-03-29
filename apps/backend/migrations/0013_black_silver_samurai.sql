ALTER TABLE "representatives" RENAME COLUMN "class" TO "class_id";--> statement-breakpoint
ALTER TABLE "representatives" DROP CONSTRAINT "representatives_class_classes_id_fk";
--> statement-breakpoint
ALTER TABLE "representatives" ADD CONSTRAINT "representatives_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "representatives" ADD CONSTRAINT "representatives_class_id_unique" UNIQUE("class_id");