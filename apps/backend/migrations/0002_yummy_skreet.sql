CREATE TYPE "public"."resource_type" AS ENUM('image', 'video', 'raw', 'auto');--> statement-breakpoint
CREATE TABLE "files" (
	"public_id" text PRIMARY KEY NOT NULL,
	"url" text NOT NULL,
	"unsecure_url" text NOT NULL,
	"resourceType" "resource_type",
	"format" text,
	"width" integer,
	"height" integer
);
