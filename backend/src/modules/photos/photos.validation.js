import { z } from 'zod';

export const bulkUploadSchema = z.object({
  body: z.object({
    eventName: z.string().min(2).max(180),
    eventDate: z.string().date()
  })
});
