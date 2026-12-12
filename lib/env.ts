import { z } from "zod";

const envSchema = z.object({
  SIMPLIST_API_KEY: z.string().optional(),
});

export const env = envSchema.parse(process.env);