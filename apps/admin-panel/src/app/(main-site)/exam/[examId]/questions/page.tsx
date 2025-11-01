import QuestionsSidebar from "@/components/questions-siderbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import ResetExamButton from "./reset-exam-button";

const ExamQuestionsPage = async (props: {
  params: Promise<{
    examId: string;
  }>;
}) => {
  const { examId } = await props.params;

  return (
    <section className="block-space big-container">
      <h2 className="text-2xl font-semibold">
        Please select a question from the left sidebar to view and edit it.
      </h2>
      <p className="mt-4 text-gray-600">
        You can browse through the questions and make changes to each question
        as needed. Select any question from the sidebar to begin.
      </p>

      <ResetExamButton examId={examId} />
    </section>
  );
};

export default ExamQuestionsPage;
