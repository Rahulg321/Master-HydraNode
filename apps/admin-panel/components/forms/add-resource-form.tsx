"use client";

import React, { useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  examResourceSchema,
  examResourceSchemaType,
} from "@/lib/schemas/exam-resource-schema";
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
import { Loader } from "lucide-react";
import { addExamResource } from "@/lib/actions/add-exam-resource";

const AddResourceForm = ({ examId }: { examId: string }) => {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<examResourceSchemaType>({
    resolver: zodResolver(examResourceSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: examResourceSchemaType) {
    console.log(values);
    startTransition(async () => {
      const response = await addExamResource(values, examId);
      if (response.type === "success") {
        toast({
          title: "Resource Added",
          description: "Resource was added successfully",
        });
        form.reset();
      }

      if (response.type === "error") {
        toast({
          title: "Error Adding Resource",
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
              <FormLabel>Resource Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter resource title" {...field} />
              </FormControl>
              <FormDescription>
                Enter a descriptive title for the exam resource (2-50 characters).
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
              <FormLabel>Resource Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the resource content..."
                  className="min-h-[200px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Provide detailed content for the exam resource.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <div className="flex items-center">
              <Loader className="mr-2 h-4 w-4" />
              Adding Resource
            </div>
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default AddResourceForm;
