import { z } from 'zod';

export const announcementSchema = z.object({
  id: z.string(),
  createdAt: z.number(),
  publishedAt: z.number(),
  title: z.string(),
  body: z.string(),
  pinned: z.boolean(),
  // null means the announcement went to everyone
  team: z.object({ id: z.string(), name: z.string() }).nullable(),
  author: z.object({
    id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
  }),
});

export const announcementResponseSchema = z.object({
  data: announcementSchema,
});

export const announcementsResponseSchema = z.object({
  data: z.array(announcementSchema),
  meta: z.object({
    page: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type Announcement = z.infer<typeof announcementSchema>;
export type AnnouncementResponse = z.infer<typeof announcementResponseSchema>;
export type AnnouncementsResponse = z.infer<typeof announcementsResponseSchema>;
