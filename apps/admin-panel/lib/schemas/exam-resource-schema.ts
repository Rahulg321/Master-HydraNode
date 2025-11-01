import { z } from "zod";

export const examResourceSchema = z.object({
  title: z.string().min(2).max(50),
  content: z.string().min(1, "Content is required"),
});

export type examResourceSchemaType = z.infer<typeof examResourceSchema>;
