import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1).max(200),
  category_id: z.number().int().positive().nullable().optional(),
  description: z.string().optional(),
  price: z.number().min(0),
  stock: z.number().int().min(0).default(0),
  unit: z.string().default('piece'),
  brand: z.string().optional(),
  sku: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal('')),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

export const productUpdateSchema = productSchema.partial();
