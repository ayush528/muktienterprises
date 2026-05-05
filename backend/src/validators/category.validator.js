import { z } from 'zod';

export const categorySchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal('')),
  is_active: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const categoryUpdateSchema = categorySchema.partial();
