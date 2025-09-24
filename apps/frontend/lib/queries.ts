import db from "@repo/db/db";

export async function getUsers() {
  try {
    return await db.user.findMany();
  } catch (error) {
    console.error(error);
    return [];
  }
}
