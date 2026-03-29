CREATE TYPE "public"."payment_method" AS ENUM('cash', 'bank-transfer', 'wallet');--> statement-breakpoint
CREATE TYPE "public"."transaction_type" AS ENUM('credit', 'debit');--> statement-breakpoint
CREATE TABLE "transactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"amount" integer NOT NULL,
	"transactionType" "transaction_type" NOT NULL,
	"paymentMethod" "payment_method" NOT NULL,
	"billing_year" integer NOT NULL,
	"billing_month" integer NOT NULL,
	"reference_id" text,
	"party" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "subjects" DROP CONSTRAINT "subjects_class_id_classes_id_fk";
--> statement-breakpoint
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_party_users_id_fk" FOREIGN KEY ("party") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_subject_name_class_id_unique" UNIQUE NULLS NOT DISTINCT("subject_name","class_id");