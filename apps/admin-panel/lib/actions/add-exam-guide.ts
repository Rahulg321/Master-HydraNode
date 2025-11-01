"use server";

import { auth } from "@/auth";
import {
  examGuideSchema,
  examGuideSchemaType,
} from "../schemas/exam-guide-schema";
import db from "../db";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function addExamGuide(guide: examGuideSchemaType, examId: string) {
  const userSession = await auth();

  if (!userSession) {
    return {
      type: "error",
      message: "User is not authenticated",
    };
  }

  if (!examId) {
    return {
      type: "error",
      message: "Exam ID is not provided",
    };
  }

  const validatedFields = examGuideSchema.safeParse(guide);

  if (!validatedFields.success) {
    return {
      type: "error",
      message: "Invalid guide data",
    };
  }

  try {
    const response = await db.guide.create({
      data: {
        title: guide.title,
        content: guide.content,
        slug: slugify(guide.title, { lower: true }),
        examId,
      },
    });

    revalidatePath(`/exam/${examId}/guides`);

    return {
      type: "success",
      message: "Guide added successfully",
      guideId: response.id,
    };
  } catch (error) {
    console.log("error adding guide", error);
    return {
      type: "error",
      message: "Error adding guide",
    };
  }
}
