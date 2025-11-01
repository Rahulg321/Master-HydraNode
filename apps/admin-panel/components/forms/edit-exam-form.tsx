"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { useTransition } from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HardHatIcon, PlusCircleIcon } from "lucide-react";
import { Textarea } from "../ui/textarea";
import {
  CreateExamFormSchema,
  CreateExamFormZodType,
} from "@/lib/schemas/CreateExamSchema";
import EditExam from "@/lib/actions/EditExam";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  editExamFormSchema,
  editExamFormSchemaZodType,
} from "@/lib/schemas/EditExamSchema";
import { useRouter } from "next/navigation";

interface EditExamFormProps extends React.ComponentProps<typeof Card> {
  examId: string;
  name: string;
  description?: string;
  ExamLevel: "ASSOCIATE" | "PROFESSIONAL" | "EXPERT" | "FREE";
  timeAllowed: number;
  numberOfAttempts: number;
  questionsToShow: number;
}

const EditExamForm = ({
  className,
  examId,
  name,
  description,
  ExamLevel,
  questionsToShow,
  timeAllowed,
  numberOfAttempts,
  ...rest
}: EditExamFormProps) => {
  const { toast } = useToast();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<editExamFormSchemaZodType>({
    resolver: zodResolver(editExamFormSchema),
    defaultValues: {
      name,
      ExamLevel,
      timeAllowed,
      questionsToShow,
      numberOfAttempts,
      description,
    },
  });

  function onSubmit(values: editExamFormSchemaZodType) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    startTransition(async () => {
      // wait for 3 sec
      console.log(values);
      const response = await EditExam(examId, values);

      console.log("respone", response);
      if (response.success) {
        alert("Successfully Updated Exam 🎉");
        toast({
          title: "Successfully Updated Exam 🎉",
          description: response.success,
          variant: "default",
        });
      }

      if (response.error) {
        alert("Error Updating Exam ❌");
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong. ❌",
          description: response.error,
        });
      }
    });
  }
  return (
    <Card className={cn("w-full", className)} {...rest}>
      <CardHeader>
        <CardTitle>Edit Exam</CardTitle>
        <CardDescription>Modify the exam details below.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exam Name</FormLabel>
                  <FormControl>
                    <Input placeholder="cloud engineer..." {...field} />
                  </FormControl>
                  <FormDescription>Enter an exam name.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ExamLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select the Exam Level</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select the difficulty level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ASSOCIATE">Associate</SelectItem>
                      <SelectItem value="PROFESSIONAL">Professional</SelectItem>
                      <SelectItem value="EXPERT">Expert</SelectItem>
                      <SelectItem value="FREE">Free</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Select an appropriate difficulty level for the exam.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timeAllowed"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time Allowed for completing the Exam</FormLabel>
                  <FormControl>
                    <Input placeholder="45 minutes" {...field} type="number" />
                  </FormControl>
                  <FormDescription>
                    Enter the number of minutes an exam should take to complete.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="questionsToShow"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Questions to Show</FormLabel>
                  <FormControl>
                    <Input placeholder="1" {...field} type="number" />
                  </FormControl>
                  <FormDescription>
                    These are the number of questions that will be shown to the
                    user in the frontend when is taking the exam.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="numberOfAttempts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Attempts</FormLabel>
                  <FormControl>
                    <Input placeholder="1" {...field} type="number" />
                  </FormControl>
                  <FormDescription>
                    Enter the number of attempts an exam should have.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="col-span-2">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exam Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="1" {...field} className="" />
                    </FormControl>
                    <FormDescription>
                      Enter description for the exam.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <CardFooter>
              <Button
                type="submit"
                className="w-full col-span-2"
                disabled={isPending}
              >
                {isPending ? "Saving Changes...." : "Save Changes"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default EditExamForm;
