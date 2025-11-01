import { getExamResources } from "@/lib/queries";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import ReactMarkdown from "react-markdown";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import PreviousPageButton from "@/components/PreviousPageButton";
import DeleteExamResourceButton from "@/components/buttons/delete-exam-resource-button";

const page = async (props: { params: Promise<{ examId: string }> }) => {
  const params = await props.params;
  const { examId } = params;

  const resources = await getExamResources(examId);

  if (!resources) {
    return (
      <div>
        <div>
          <h2>No resources found</h2>
          <p>Please add a resource</p>
          <Button asChild>
            <Link href={`/exam/${examId}/resources/add`}>Add Resource</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="narrow-container block-space">
      <div>
        <PreviousPageButton />
        <h2>View Exam Resources</h2>
        <Button asChild>
          <Link href={`/exam/${examId}/resources/add`}>Add Resource</Link>
        </Button>
      </div>
      <div className="space-y-4 my-4 md:my-8 lg:my-12">
        {resources.map((resource) => (
          <Card key={resource.id}>
            <CardHeader className="flex justify-between items-center">
              <CardTitle>{resource.title}</CardTitle>
              <DeleteExamResourceButton
                resourceId={resource.id}
                examId={examId}
              />
            </CardHeader>
            <CardContent>
              <article className="max-w-none">
                <ReactMarkdown>{resource.content}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default page;
