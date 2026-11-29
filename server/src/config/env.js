import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

// The list of settings our app needs. If one is missing or wrong,
// we stop right away with a clear message (like checking fuel before a trip).
const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(5000),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  CLIENT_URL: z.string().default('http://localhost:5173'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters long'),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error('Problem with your .env file:');
  parsed.error.issues.forEach((issue) => {
    console.error(` - ${issue.path.join('.')}: ${issue.message}`);
  });
  process.exit(1);
}

export const env = parsed.data;