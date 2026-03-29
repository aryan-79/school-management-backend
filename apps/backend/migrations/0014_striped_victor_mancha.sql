ALTER TABLE "classes" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "updatedAt" timestamp DEFAULT now() NOT NULL;