import ExamTypeFilter from "@/components/exam-type-filter";
import { ExamLevel } from "@repo/db/db";
import {
  getDisplayVendorBySlug,
  getDisplayVendorByUid,
  getVendorExamsByType,
} from "@repo/db/queries";
import Link from "next/link";
import React, { Suspense } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vendor = await getDisplayVendorBySlug(slug);
  if (!vendor) {
    return {
      title: "Vendor not found",
      description: "Vendor not found",
    };
  }
  return {
    title: `${vendor.name} Vendor - View Exams from vendor`,
    description: `${vendor.bio || "View Exams from vendor"}`,
  };
}

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { slug } = await params;
  const { type } = await searchParams;

  const enumValues: readonly ExamLevel[] = [
    "FREE",
    "ASSOCIATE",
    "EXPERT",
    "PROFESSIONAL",
  ];
  const normalizedType = Array.isArray(type) ? type[0] : type;
  const examType: ExamLevel = enumValues.includes(
    (normalizedType as ExamLevel) ?? ("FREE" as ExamLevel)
  )
    ? (normalizedType as ExamLevel)
    : ("FREE" as ExamLevel);

  return (
    <div className="block-space big-container">
      <Suspense>
        <ExamTypeFilter examType={examType} />
      </Suspense>
      <Suspense fallback={<div>Loading...</div>}>
        <FetchExams slug={slug} type={examType} />
      </Suspense>
    </div>
  );
};

export default page;

async function FetchExams({ slug, type }: { slug: string; type: string }) {
  const exams = await getVendorExamsByType(slug, type as ExamLevel);
  return (
    <div className="space-y-4">
      {exams.map((exam) => (
        <Link key={exam.id} href={`/exams/${exam.slug}`} className="block">
          <h3 className="text-lg font-semibold">{exam.name}</h3>
        </Link>
      ))}
    </div>
  );
}
