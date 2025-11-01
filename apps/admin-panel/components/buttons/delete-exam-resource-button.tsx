"use client";

import React from "react";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";

import { useTransition } from "react";
import { deleteExamResource } from "@/lib/actions/delete-exam-resource";

const DeleteExamResourceButton = ({
  resourceId,
  examId,
}: {
  resourceId: string;
  examId: string;
}) => {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const deleteGuide = async () => {
    startTransition(async () => {
      const response = await deleteExamResource(resourceId, examId);
      if (response.success) {
        toast({
          variant: "success",
          title: "Successfully Deleted Resource 🎉",
          description: response.message,
        });
      }

      if (response.success === false) {
        toast({
          variant: "destructive",
          title: "Error Deleting Resource",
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
      {isPending ? "Deleting Resource ......" : "Delete Resource"}
    </Button>
  );
};

export default DeleteExamResourceButton;
