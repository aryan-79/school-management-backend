CREATE TYPE "public"."roles" AS ENUM('admin', 'teacher', 'student');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."roles" USING "role"::"public"."roles";