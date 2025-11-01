"use server";

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import db from "../db";

export const deleteExamResource = async (resourceId: string, examId: string) => {
  const userSession = await auth();

  if (!userSession) {
    return {
      success: false,
      message: "User is not authenticated",
    };
  }

  try {
    await db.resource.delete({
      where: { id: resourceId },
    });
    revalidatePath(`/exam/${examId}/resources`);
    return {
      success: true,
      message: "Resource deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting resource", error);
    return {
      success: false,
      message: "Error deleting resource",
    };
  }
};
