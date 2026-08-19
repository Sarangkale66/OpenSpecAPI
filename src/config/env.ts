import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  API_VERSION: z.string().default("v1"),
  MONGO_URL: z.string().default("mongodb://localhost:27017/practice"),
});

const envConfig = envSchema.safeParse(process.env);

if (!envConfig.success) {
  console.error("❌ Invalid environment variables:");
  console.error(envConfig.error.format());
  process.exit(1);
}

const env = envConfig.data;

export default env;