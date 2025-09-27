import db from "./index";
import type { Vendor, User, Exam, ExamLevel } from "./index";
import type { DisplayVendor, DisplayExam } from "./types";

/**
 * Fetches a user record from the database by their ID.
 *
 * @param id - The ID of the user to fetch.
 * @returns Promise that resolves to a `User` entity or `null` if not found.
 */
export async function getUserById(id: string): Promise<User | null> {
  try {
    return await db.user.findUnique({ where: { id } });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches all vendor records from the database.
 *
 * @returns Promise that resolves to an array of `Vendor` entities. Returns an empty array on error.
 */
export async function getVendors(): Promise<Vendor[]> {
  try {
    return await db.vendor.findMany();
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches all vendor records from the database that are not user vendors.
 *
 * @returns Promise that resolves to an array of `Vendor` entities. Returns an empty array on error.
 */
export async function getDisplayVendors(): Promise<DisplayVendor[]> {
  try {
    return await db.vendor.findMany({
      where: {
        isUserVendor: false,
      },

      select: {
        id: true,
        name: true,
        slug: true,
        bio: true,
      },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches all exam records from the database.
 *
 * @returns Promise that resolves to an array of `Exam` entities. Returns an empty array on error.
 */
export async function getExams(): Promise<Exam[]> {
  try {
    return await db.exam.findMany();
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches all exam records from the database by vendor ID.
 *
 * @param vendorId - The ID of the vendor to fetch exams for.
 * @returns Promise that resolves to an array of `Exam` entities. Returns an empty array on error.
 */
export async function getExamsByVendorId(vendorId: string): Promise<Exam[]> {
  try {
    return await db.exam.findMany({ where: { vendorId } });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches a vendor record from the database by their slug.
 *
 * @param slug - The slug of the vendor to fetch.
 * @returns Promise that resolves to a `Vendor` entity or `null` if not found.
 */
export async function getVendorBySlug(slug: string): Promise<Vendor | null> {
  try {
    return await db.vendor.findUnique({ where: { slug } });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches a vendor record from the database by their uid.
 *
 * @param uid - The uid of the vendor to fetch.
 * @returns Promise that resolves to a `DisplayVendor` entity or `null` if not found.
 */
export async function getDisplayVendorByUid(
  uid: string
): Promise<DisplayVendor | null> {
  try {
    return await db.vendor.findUnique({
      where: { id: uid },
      select: {
        id: true,
        name: true,
        bio: true,
        slug: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches a vendor record from the database by their slug.
 *
 * @param slug - The slug of the vendor to fetch.
 * @returns Promise that resolves to a `DisplayVendor` entity or `null` if not found.
 */
export async function getDisplayVendorBySlug(
  slug: string
): Promise<DisplayVendor | null> {
  try {
    return await db.vendor.findUnique({
      where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        bio: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches all exam records from the database by vendor ID and type.
 *
 * @param vendorId - The ID of the vendor to fetch exams for.
 * @param type - The type of exam to fetch.
 * @returns Promise that resolves to an array of `DisplayExam` entities. Returns an empty array on error.
 */
export async function getVendorExamsByType(
  vendorSlug: string,
  type: ExamLevel
): Promise<DisplayExam[]> {
  try {
    return await db.exam.findMany({
      where: { vendor: { slug: vendorSlug }, examLevel: type },
      select: {
        id: true,
        name: true,
        slug: true,
      },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches an exam record from the database by their ID with questions.
 *
 * @param examId - The ID of the exam to fetch.
 * @returns
 */
export async function getExamWithQuestionsDisplay(examSlug: string) {
  try {
    return await db.exam.findUnique({
      where: { slug: examSlug },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        subtitle: true,
        coverImage: true,
        coverVideo: true,
        questions: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}
/**
 * Fetches an exam record from the database by their ID with metadata.
 *
 * @param examId
 * @returns
 */
export async function getExamMetadata(examSlug: string) {
  try {
    return await db.exam.findUnique({
      where: { slug: examSlug },
      select: {
        name: true,
        description: true,
        subtitle: true,
        updatedAt: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches all exam records from the database with metadata.
 *
 * @returns
 */
export async function getExamMetadataList() {
  try {
    return await db.exam.findMany({
      select: {
        id: true,
        slug: true,
      },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Fetches all guides for an exam.
 *
 * @param examSlug - The slug of the exam to fetch guides for.
 * @returns Promise that resolves to an array of `Guide` entities. Returns an empty array on error.
 */
export async function getExamGuides(examSlug: string) {
  try {
    return await db.guide.findMany({
      where: {
        Exam: {
          slug: examSlug,
        },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        content: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches a guide record from the database by their slug.
 *
 * @param guideSlug - The slug of the guide to fetch.
 * @returns Promise that resolves to a `Guide` entity or `null` if not found.
 */
export async function getGuideBySlug(guideSlug: string) {
  try {
    return await db.guide.findUnique({
      where: { slug: guideSlug },
      select: {
        id: true,
        title: true,
        content: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches all resources for an exam.
 *
 * @param examSlug - The slug of the exam to fetch resources for.
 * @returns Promise that resolves to an array of `Resource` entities. Returns an empty array on error.
 */
export async function getExamResources(examSlug: string) {
  try {
    return await db.resource.findMany({
      where: {
        exam: {
          slug: examSlug,
        },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        content: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Fetches a resource record from the database by their slug.
 *
 * @param resourceSlug - The slug of the resource to fetch.
 * @returns Promise that resolves to a `Resource` entity or `null` if not found.
 */
export async function getResourceBySlug(resourceSlug: string) {
  try {
    return await db.resource.findUnique({
      where: { slug: resourceSlug },
      select: {
        id: true,
        title: true,
        content: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}
