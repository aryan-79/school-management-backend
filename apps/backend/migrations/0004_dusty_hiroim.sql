ALTER TABLE "experiences" ALTER COLUMN "duration" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "experiences" ALTER COLUMN "updatedAt" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "teachers" ALTER COLUMN "qualifications" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "createdAt" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "updatedAt" timestamp DEFAULT now() NOT NULL;