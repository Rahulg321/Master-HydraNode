"use server";

import { auth } from "@/auth";
import db from "../db";
import { revalidatePath } from "next/cache";

/**
 *
 * This function completely resets the exam by deleting all its questions
 *
 */
export default async function ResetExam(examId: string) {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("user is not logged in!!");
    }

    await db.question.deleteMany({
      where: {
        examId,
      },
    });

    revalidatePath(`/exam/${examId}/questions`);

    return {
      type: "success",
      message: "Successfully deleted all questions of an exam",
    };
  } catch (error: unknown) {
    console.log("error while resetting exams", error);
    if (error instanceof Error) {
      throw new Error(`error occured while resetting exams ${error.message}`);
    }
    throw new Error("An unknown error occurred while resetting exams");
  }
}
