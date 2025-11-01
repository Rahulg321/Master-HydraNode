"use client";

import React from "react";
import { Button } from "../ui/button";
import { deleteExamGuide } from "@/lib/actions/delete-exam-guide";
import { useToast } from "../ui/use-toast";

import { useTransition } from "react";

const DeleteExamGuideButton = ({
  guideId,
  examId,
}: {
  guideId: string;
  examId: string;
}) => {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const deleteGuide = async () => {
    startTransition(async () => {
      const response = await deleteExamGuide(guideId, examId);
      if (response.success) {
        toast({
          variant: "success",
          title: "Successfully Deleted Guide 🎉",
          description: response.message,
        });
      }

      if (response.success === false) {
        toast({
          variant: "destructive",
          title: "Error Deleting Guide",
          description: response.message || "Could not delete guide",
        });
      }
    });
  };

  return (
    <Button
      variant={"destructive"}
      className="w-fit"
      onClick={deleteGuide}
      disabled={isPending}
    >
      {isPending ? "Deleting Guide ......" : "Delete Guide"}
    </Button>
  );
};

export default DeleteExamGuideButton;
