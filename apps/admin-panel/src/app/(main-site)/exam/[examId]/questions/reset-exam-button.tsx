"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import ResetExam from "@/lib/actions/reset-exam";
import React, { useTransition } from "react";

const ResetExamButton = ({ examId }: { examId: string }) => {
  const { toast } = useToast();

  const [isPending, startTransition] = useTransition();

  function resetExam() {
    startTransition(async () => {
      try {
        const response = await ResetExam(examId);

        if (response.type === "success") {
          toast({
            title: "Successfully Resetted Exams",
            variant: "success",
            description: "The exam was reset successfully!!",
          });
        }
      } catch (error: unknown) {
        let errorMessage = "Could not reset exam";
        if (error instanceof Error) {
          errorMessage = error.message;
        }
        toast({
          title: "Error while resetting exams",
          variant: "destructive",
          description: errorMessage,
        });
      }
    });
  }

  return (
    <Button variant={"destructive"} onClick={resetExam} disabled={isPending}>
      {isPending ? "Resetting" : "Reset Exam"}
    </Button>
  );
};

export default ResetExamButton;
