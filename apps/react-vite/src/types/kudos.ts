// Proposed contract for kudos. Nothing serves it yet: prototype mode fakes it.
import { z } from 'zod';

export const kudosPersonSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
});

export const kudosSchema = z.object({
  id: z.string(),
  createdAt: z.number(),
  teamId: z.string(),
  from: kudosPersonSchema,
  to: kudosPersonSchema,
  message: z.string(),
  cheerCount: z.number().int().nonnegative(),
});

export const cheerSchema = z.object({
  id: z.string(),
  createdAt: z.number(),
  user: kudosPersonSchema,
});

export const kudosListResponseSchema = z.object({
  data: z.array(kudosSchema),
  meta: z.object({
    page: z.number().int(),
    total: z.number().int(),
    totalPages: z.number().int(),
  }),
});

export const kudosResponseSchema = z.object({
  data: kudosSchema.extend({ cheers: z.array(cheerSchema) }),
});

export const kudosRecipientsResponseSchema = z.object({
  data: z.array(kudosPersonSchema),
});

export const createKudosInputSchema = z.object({
  toId: z.string().min(1, 'Required'),
  message: z.string().trim().min(1, 'Required'),
});

export type KudosPerson = z.infer<typeof kudosPersonSchema>;
export type Kudos = z.infer<typeof kudosSchema>;
export type Cheer = z.infer<typeof cheerSchema>;
export type KudosListResponse = z.infer<typeof kudosListResponseSchema>;
export type KudosResponse = z.infer<typeof kudosResponseSchema>;
export type KudosRecipientsResponse = z.infer<
  typeof kudosRecipientsResponseSchema
>;
export type CreateKudosInput = z.infer<typeof createKudosInputSchema>;
