"use client";

import React, { useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  examGuideSchema,
  examGuideSchemaType,
} from "@/lib/schemas/exam-guide-schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "../ui/use-toast";
import { addExamGuide } from "@/lib/actions/add-exam-guide";
import { Loader } from "lucide-react";

const AddGuideForm = ({ examId }: { examId: string }) => {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<examGuideSchemaType>({
    resolver: zodResolver(examGuideSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: examGuideSchemaType) {
    console.log(values);
    startTransition(async () => {
      const response = await addExamGuide(values, examId);
      if (response.type === "success") {
        toast({
          title: "Guide Added",
          description: "Guide was added successfully",
        });
        form.reset();
      }

      if (response.type === "error") {
        toast({
          title: "Error Adding Guide",
          description: response.message,
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Guide Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter guide title" {...field} />
              </FormControl>
              <FormDescription>
                Enter a descriptive title for the exam guide (2-50 characters).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Guide Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the guide content..."
                  className="min-h-[200px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Provide detailed content for the exam guide.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <div className="flex items-center">
              <Loader className="mr-2 h-4 w-4" />
              Adding Guide
            </div>
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default AddGuideForm;
