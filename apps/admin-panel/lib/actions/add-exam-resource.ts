"use server";

import { auth } from "@/auth";
import {
  examResourceSchema,
  examResourceSchemaType,
} from "../schemas/exam-resource-schema";
import db from "../db";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function addExamResource(
  resource: examResourceSchemaType,
  examId: string
) {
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

  const validatedFields = examResourceSchema.safeParse(resource);

  if (!validatedFields.success) {
    return {
      type: "error",
      message: "Invalid resource data",
    };
  }

  try {
    const response = await db.resource.create({
      data: {
        title: resource.title,
        content: resource.content,
        slug: slugify(resource.title, { lower: true }),
        examId,
      },
    });

    revalidatePath(`/exam/${examId}/resources`);

    return {
      type: "success",
      message: "Resource added successfully",
      resourceId: response.id,
    };
  } catch (error) {
    console.log("error adding resource", error);
    return {
      type: "error",
      message: "Error adding resource",
    };
  }
}
