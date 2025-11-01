import React, { Suspense } from "react";
import {
  getExamMetadata,
  getExamMetadataList,
  getExamWithQuestionsDisplay,
} from "@repo/db/queries";
import { MCQDisplay } from "@/components/mcq-display";
import DisplayMcqSkeleton from "@/components/skeletons/display-mcq-skeleton";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export async function generateStaticParams() {
  const exams = await getExamMetadataList();
  return exams.map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = await getExamMetadata(slug);

  if (!exam) {
    return {
      title: "Exam not found",
      description: "Exam not found",
    };
  }

  return {
    title: `${exam?.name} - Practice Questions | Created ${exam?.createdAt}`,
    description: `Exam for ${exam?.name} - ${exam?.description} | Last updated ${exam?.updatedAt}`,
  };
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const exam = await getExamWithQuestionsDisplay(slug);

  if (!exam) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-destructive">
                Exam not found
              </h2>
              <p className="text-muted-foreground mt-2">
                The exam you're looking for doesn't exist or has been removed.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Exam Header */}
      <div className="border-b bg-card">
        <div className="max-w-4xl mx-auto p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <h1 className="text-3xl font-bold tracking-tight">
                  {exam.name}
                </h1>
                {exam.description && (
                  <p className="text-lg text-muted-foreground">
                    {exam.description}
                  </p>
                )}
                {exam.subtitle && (
                  <p className="text-sm text-muted-foreground">
                    {exam.subtitle}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button asChild>
                  <Link href={`/exams/${slug}/resources`}>View Resources</Link>
                </Button>

                <Button asChild>
                  <Link href={`/exams/${slug}/guides`}>View Guide</Link>
                </Button>
              </div>

              {/* Media Display */}
              <div className="flex-shrink-0 space-y-2">
                {exam.coverImage && (
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden border">
                    <Image
                      src={exam.coverImage}
                      alt={exam.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                {exam.coverVideo && (
                  <video
                    src={exam.coverVideo}
                    className="w-24 h-24 rounded-lg object-cover border"
                    controls
                  />
                )}
              </div>
            </div>

            {/* Exam Stats */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Badge variant="outline">
                {exam.questions?.length || 0} Questions
              </Badge>
              <span>Practice Mode</span>
            </div>
          </div>
        </div>
      </div>

      {/* MCQ Display */}
      <div className="max-w-4xl mx-auto">
        <Suspense fallback={<DisplayMcqSkeleton />}>
          <MCQDisplay examTitle={exam.name} questions={exam.questions || []} />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
