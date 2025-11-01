import { z } from "zod";

export const examGuideSchema = z.object({
  title: z.string().min(2).max(50),
  content: z.string().min(1, "Content is required"),
});

export type examGuideSchemaType = z.infer<typeof examGuideSchema>;
