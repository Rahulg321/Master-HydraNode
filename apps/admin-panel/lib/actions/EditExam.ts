"use server";

import db from "@/lib/db";

import { ZodError } from "zod";
import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { stripe } from "@/lib/stripe";
import {
  CreateExamFormSchema,
  CreateExamFormZodType,
} from "../schemas/CreateExamSchema";
import { editExamFormSchema, editExamFormSchemaZodType } from "@/lib/schemas/EditExamSchema";


const EditExam = async (
  examId: string,
  values: editExamFormSchemaZodType,
) => {
  try {

    // Validate the fields on the server
    console.log("values", values);

    const validatedFields = editExamFormSchema.safeParse(values);

    if (!validatedFields.success) {
      return {
        error: "Please send valid data",
      };
    }

    const {
      name,
      ExamLevel,
      timeAllowed,
      numberOfAttempts,
      questionsToShow,
      description,
    } = validatedFields.data;

    // Generate a new slug for the exam if the name was changed
    const updatedSlug = slugify(name, {
      lower: true,
    });

    // Update the exam details in the database
    await db.exam.update({
      where: {
        id: examId,
      },
      data: {
        name,
        slug: updatedSlug,
        examLevel: ExamLevel,
        attempts: numberOfAttempts,
        timeAllowed,
        description,
        questionsToShow,
      },
    });

    // Revalidate the path once after all updates are done
    revalidatePath(`/exam/${examId}`);

    return {
      success:
        "Successfully edited exam and updated in Stripe dashboard as well.",
    };
  } catch (error: any) {
    console.error("An error occurred while trying to edit the exam:", error);

    // Handle Zod validation errors
    if (error instanceof ZodError) {
      return {
        error: "Please send valid schema values",
      };
    }
    // General error handler
    return {
      error: `An unexpected error occurred: ${error.message}`,
    };
  }
};

export default EditExam;
