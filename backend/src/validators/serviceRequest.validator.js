import { z } from 'zod';

export const serviceRequestSchema = z.object({
  name: z.string().min(1).max(100),
  phone: z.string().min(7).max(20),
  service_type: z.enum(['plumber', 'electrician', 'callback', 'general']),
  address: z.string().optional(),
  message: z.string().optional(),
  preferred_time: z.string().optional(),
});
