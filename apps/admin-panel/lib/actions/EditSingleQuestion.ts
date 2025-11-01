"use server";

import db from "@/lib/db";
import { revalidatePath } from "next/cache";
import  { EditQuestionZodType } from "@/components/forms/edit-question-form";

export default async function editSingleQuestion(
  questionInstance:EditQuestionZodType,
  examId: string,
  questionId: string
) {
  try {
    if (!questionId || !questionInstance || !examId) {
      return {
        type: "error",
        message:
          "please provide a valid question id and question object, server side error",
      };
    }
    console.log(questionInstance, examId, questionId)
    const response = await db.question.update({
      where: {
        id: questionId,
      },
      data: {
        ...questionInstance,
      },
    });

    revalidatePath(`/exam/${examId}/questions/${questionId}`);

    return {
      type: "success",
      message: "Question edited successfully",
    };
  } catch (error) {
    console.log("error editing question", error);
    return {
      type: "error",
      message: "Error editing question",
    };
  }
}
