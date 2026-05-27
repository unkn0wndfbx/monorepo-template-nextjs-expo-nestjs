import { z } from 'zod';

export const envSchema = z.object({
  MONGODB_URI: z.string().min(1),

  PORT: z.coerce.number().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).optional(),

  // Separate urls with commas
  FRONTEND_URLS: z.string().optional(),
});

export function validateEnv(config: Record<string, unknown>) {
  return envSchema.parse(config);
}
