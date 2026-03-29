import z, { ZodError } from "zod/v4";
import "dotenv/config";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).optional(),
  DATABASE_URL: z.url(),
  PORT: z.coerce.number(),
  BETTER_AUTH_SECRET: z.base64(),
  BETTER_AUTH_URL: z.url(),
  CLOUDINARY_CLOUD_NAME: z.string(),
  CLOUDINARY_API_KEY: z.string(),
  CLOUDINARY_API_SECRET: z.string(),
});

export type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof ZodError) {
      for (const issue of error.issues) {
        console.error(` - ${issue.path.join(" ")} : ${issue.message}`);
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

export const env = validateEnv();
