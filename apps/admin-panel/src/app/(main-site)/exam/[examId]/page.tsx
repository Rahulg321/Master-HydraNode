import db from "@/lib/db";
import { notFound } from "next/navigation";

import BulkUploadQuestionsDialog from "@/components/BulkUploadQuestionsDialog";
import { Suspense } from "react";
import ExamDetailCardSkeleton from "@/components/skeletons/ExamDetailCardSkeleton";
import PreviousPageButton from "@/components/PreviousPageButton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import HtmlContent from "@/components/html-content";
import ExamDetails from "./ExamDetails";
import EditExamForm from "@/components/forms/edit-exam-form";

export default async function Page(props: {
  params: Promise<{
    examId: string;
  }>;
}) {
  const params = await props.params;
  const { examId } = params;

  const foundExam = await db.exam.findUnique({
    where: {
      id: examId,
    },
    select: {
      id: true,
      name: true,
      timeAllowed: true,
      stripeProductId: true,
      stripePriceId: true,
      examLevel: true,
      questionsToShow: true,
      slug: true,
      attempts: true,
      description: true,
      price: true,
    },
  });

  if (!foundExam) {
    return notFound();
  }

  const {
    name,
    slug,
    questionsToShow,
    examLevel,

    timeAllowed,
    attempts,
    description,
    price,
  } = foundExam;

  return (
    <section className="mx-auto block-space container">
      <div className="flex gap-4 items-center mb-6 md:mb-8 ">
        <PreviousPageButton />
        <BulkUploadQuestionsDialog examId={examId} />

        <Button asChild>
          <Link href={`/exam/${examId}/resources`}>View Resources</Link>
        </Button>
        <Button asChild>
          <Link href={`/exam/${examId}/resources/add`}>Add Resource</Link>
        </Button>
        <Button asChild>
          <Link href={`/exam/${examId}/guides`}>View Guides</Link>
        </Button>
        <Button asChild>
          <Link href={`/exam/${examId}/guides/add`}>Add Guide</Link>
        </Button>
      </div>

      <div className="narrow-container">
        <EditExamForm
          examId={examId}
          ExamLevel={examLevel}
          questionsToShow={questionsToShow}
          timeAllowed={timeAllowed}
          numberOfAttempts={attempts}
          name={name}
          description={description!}
        />
      </div>

      <div className="mt-4">
        <Suspense fallback={<ExamDetailCardSkeleton />}>
          <ExamDetails examId={examId} />
        </Suspense>
      </div>
    </section>
  );
}
