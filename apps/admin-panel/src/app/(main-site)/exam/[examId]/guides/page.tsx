import { getExamGuides } from "@/lib/queries";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import ReactMarkdown from "react-markdown";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import PreviousPageButton from "@/components/PreviousPageButton";
import DeleteExamGuideButton from "@/components/buttons/delete-exam-guide-button";

const page = async (props: { params: Promise<{ examId: string }> }) => {
  const params = await props.params;
  const { examId } = params;

  const guides = await getExamGuides(examId);

  if (!guides) {
    return (
      <div>
        <div>
          <h2>No guides found</h2>
          <p>Please add a guide</p>
          <Button asChild>
            <Link href={`/exam/${examId}/guides/add`}>Add Guide</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="narrow-container block-space">
      <div>
        <PreviousPageButton />
        <h2>View Exam Guides</h2>
        <Button asChild>
          <Link href={`/exam/${examId}/guides/add`}>Add Guide</Link>
        </Button>
      </div>
      <div className="space-y-4 my-4 md:my-8 lg:my-12">
        {guides.map((guide) => (
          <Card key={guide.id}>
            <CardHeader className="flex justify-between items-center">
              <CardTitle>{guide.title}</CardTitle>
              <DeleteExamGuideButton guideId={guide.id} examId={examId} />
            </CardHeader>
            <CardContent>
              <article className="max-w-none">
                <ReactMarkdown>{guide.content}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default page;
