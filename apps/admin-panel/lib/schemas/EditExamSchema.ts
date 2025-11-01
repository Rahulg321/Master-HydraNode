import { z } from "zod";

export const editExamFormSchema = z.object({
  name: z.string().min(4, {
    message: "Exam name must be at least 4 characters.",
  }),
  description: z
    .string()
    .min(10, {
      message: "Exam description must be at least 10 characters.",
    })
    .optional(),
  ExamLevel: z.enum(["ASSOCIATE", "PROFESSIONAL", "EXPERT", "FREE"]),
  timeAllowed: z.coerce
    .number()
    .min(1, {
      message: "Time allowed must be at least 1 minute.",
    })
    .int("Time allowed must be an integer."),
  questionsToShow: z.coerce
    .number()
    .min(1, {
      message: "Questions to show must be at least 1.",
    })
    .int("Questions to show must be an integer."),
  numberOfAttempts: z.coerce
    .number()
    .min(1, {
      message: "Number of attempts must be at least 1.",
    })
    .int("Number of attempts must be an integer."),
});

export type editExamFormSchemaZodType = z.infer<typeof editExamFormSchema>;
