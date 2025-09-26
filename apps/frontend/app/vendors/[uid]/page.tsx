import ExamTypeFilter from "@/components/exam-type-filter";
import { ExamLevel } from "@repo/db/db";
import { getDisplayVendorByUid, getVendorExamsByType } from "@repo/db/queries";
import Link from "next/link";
import React, { Suspense } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const vendor = await getDisplayVendorByUid(uid);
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
  params: Promise<{ uid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { uid } = await params;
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
        <FetchExams uid={uid} type={examType} />
      </Suspense>
    </div>
  );
};

export default page;

async function FetchExams({ uid, type }: { uid: string; type: string }) {
  const exams = await getVendorExamsByType(uid, type as ExamLevel);
  return (
    <div className="space-y-4">
      {exams.map((exam) => (
        <Link key={exam.id} href={`/exams/${exam.id}`} className="block">
          <h3 className="text-lg font-semibold">{exam.name}</h3>
        </Link>
      ))}
    </div>
  );
}
