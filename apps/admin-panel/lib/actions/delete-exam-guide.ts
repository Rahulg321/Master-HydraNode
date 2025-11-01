"use server";

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import db from "../db";

export const deleteExamGuide = async (guideId: string, examId: string) => {
  const userSession = await auth();

  if (!userSession) {
    return {
      success: false,
      message: "User is not authenticated",
    };
  }

  try {
    await db.guide.delete({
      where: { id: guideId },
    });
    revalidatePath(`/exam/${examId}/guides`);
    return {
      success: true,
      message: "Guide deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting guide", error);
    return {
      success: false,
      message: "Error deleting guide",
    };
  }
};
