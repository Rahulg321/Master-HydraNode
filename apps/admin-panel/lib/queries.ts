import db from "./db";

/**
 *
 * @param examId - The id of the exam to get the guides for
 * @returns - The guides for the exam
 */
export async function getExamGuides(examId: string) {
  try {
    return await db.guide.findMany({
      where: {
        examId,
      },
    });
  } catch (error) {
    console.log("error while getting guides", error);
    return [];
  }
}

/**
 *
 * @param examId - The id of the exam to get the resources for
 * @returns - The resources for the exam
 */
export async function getExamResources(examId: string) {
  try {
    return await db.resource.findMany({
      where: { examId },
    });
  } catch (error) {
    console.log("error while getting resources", error);
    return [];
  }
}
