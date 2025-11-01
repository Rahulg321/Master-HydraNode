"use client";

import React, { useState, useTransition, FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

// Your server action to add a new question
import addNewQuestion from "@/lib/actions/AddNewQuestion";
import { MarkdownEditor } from "../MarkdownEditor";

// Reusable Markdown Editor Component

/* ------------------------------------------------------------------
   Zod Schema - for final validation if you still want to use Zod
   (Optional, you can also go with manual validation)
-------------------------------------------------------------------- */
const QuestionTypeEnum = z.enum(["multiple_choice", "multi_select"]);

export const NewQuestionFormSchema = z.object({
    questionType: QuestionTypeEnum,
    answerOption1: z.string().min(1, "Option 1 is required"),
    explanation1: z.string().optional(),
    answerOption2: z.string().min(1, "Option 2 is required"),
    explanation2: z.string().optional(),
    answerOption3: z.string().min(1, "Option 3 is required"),
    explanation3: z.string().optional(),
    answerOption4: z.string().min(1, "Option 4 is required"),
    explanation4: z.string().optional(),
    answerOption5: z.string().optional(),
    explanation5: z.string().optional(),
    answerOption6: z.string().optional(),
    explanation6: z.string().optional(),
    correctAnswers: z.string().min(1, "Correct answer is required"),
    overallExplanation: z.string().optional(),
    domain: z.string().min(1, "Domain is required"),
});

export type NewQuestionFormZodType = z.infer<typeof NewQuestionFormSchema>;

// ------------------------------------------------------------------

const AddNewQuestionForm = ({ examId }: { examId: string }) => {
    const { toast } = useToast();
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    // -------------------
    // Local state for all
    // -------------------
    const [question, setQuestion] = useState("");

    const [answerOption1, setAnswerOption1] = useState("");
    const [explanation1, setExplanation1] = useState("");
    const [answerOption2, setAnswerOption2] = useState("");
    const [explanation2, setExplanation2] = useState("");
    const [answerOption3, setAnswerOption3] = useState("");
    const [explanation3, setExplanation3] = useState("");
    const [answerOption4, setAnswerOption4] = useState("");
    const [explanation4, setExplanation4] = useState("");
    const [answerOption5, setAnswerOption5] = useState("");
    const [explanation5, setExplanation5] = useState("");
    const [answerOption6, setAnswerOption6] = useState("");
    const [explanation6, setExplanation6] = useState("");

    const [questionType, setQuestionType] = useState<"multiple_choice" | "multi_select">("multiple_choice");
    const [correctAnswers, setCorrectAnswers] = useState("");
    const [overallExplanation, setOverallExplanation] = useState("");
    const [domain, setDomain] = useState("");

    // If you want to manage errors manually
    const [errors, setErrors] = useState<Record<string, string>>({});

    // ------------------------------------------------------------------
    // Validate form using Zod or manual checks
    // ------------------------------------------------------------------
    const validateForm = (data: NewQuestionFormZodType) => {
        const result = NewQuestionFormSchema.safeParse(data);
        if (!result.success) {
            // Transform Zod errors into a simpler object
            const newErrors: Record<string, string> = {};
            for (const issue of result.error.issues) {
                if (issue.path[0]) {
                    newErrors[issue.path[0]] = issue.message;
                }
            }
            setErrors(newErrors);
            return false;
        }
        setErrors({});
        return true;
    };

    // ------------------------------------------------------------------
    // Handle Form Submit
    // ------------------------------------------------------------------
    const onSubmit = (e: FormEvent) => {
        e.preventDefault();

        // Prepare the final object you want to validate/send
        const data: NewQuestionFormZodType = {
            questionType,
            answerOption1,
            explanation1,
            answerOption2,
            explanation2,
            answerOption3,
            explanation3,
            answerOption4,
            explanation4,
            answerOption5,
            explanation5,
            answerOption6,
            explanation6,
            correctAnswers,
            overallExplanation,
            domain,
        };

        // Optional: If question is required, handle it outside Zod or add to the schema
        if (!question) {
            setErrors((prev) => ({
                ...prev,
                question: "Question is required",
            }));
            return;
        }

        // If not valid, do nothing
        if (!validateForm(data)) {
            return;
        }

        // If valid, proceed with the server mutation
        startTransition(async () => {
            console.log("data for new")
            const response = await addNewQuestion(data, examId, question);
            if (response.type === "success") {
                toast({
                    title: "Question Added 🎉",
                    variant: "success",
                    description: "Question was added successfully",
                    action: (
                        <ToastAction
                            altText="View Question"
                            onClick={() => {
                                router.push(`/exam/${examId}/questions/${response.questionId}`);
                            }}
                        >
                            View
                        </ToastAction>
                    ),
                });
            } else {
                toast({
                    title: "Error Adding Question",
                    variant: "destructive",
                    description: "Server Side Error Occurred",
                    action: <ToastAction altText="Try again">Try again</ToastAction>,
                });
            }
        });
    };

    // ------------------------------------------------------------------
    // Render
    // ------------------------------------------------------------------
    return (
        <form onSubmit={onSubmit} className="space-y-6">

            {/* Question */}
            <MarkdownEditor
                label="Question"
                value={question}
                setValue={setQuestion}
                error={errors.question}
            />

            {/* Answer Option 1 + Explanation 1 */}
            <MarkdownEditor
                label="Answer Option 1"
                value={answerOption1}
                setValue={setAnswerOption1}
                error={errors.answerOption1}
            />
            <MarkdownEditor
                label="Explanation 1"
                value={explanation1}
                setValue={setExplanation1}
                error={errors.explanation1}
            />

            {/* Answer Option 2 + Explanation 2 */}
            <MarkdownEditor
                label="Answer Option 2"
                value={answerOption2}
                setValue={setAnswerOption2}
                error={errors.answerOption2}
            />
            <MarkdownEditor
                label="Explanation 2"
                value={explanation2}
                setValue={setExplanation2}
                error={errors.explanation2}
            />

            {/* Answer Option 3 + Explanation 3 */}
            <MarkdownEditor
                label="Answer Option 3"
                value={answerOption3}
                setValue={setAnswerOption3}
                error={errors.answerOption3}
            />
            <MarkdownEditor
                label="Explanation 3"
                value={explanation3}
                setValue={setExplanation3}
                error={errors.explanation3}
            />

            {/* Answer Option 4 + Explanation 4 */}
            <MarkdownEditor
                label="Answer Option 4"
                value={answerOption4}
                setValue={setAnswerOption4}
                error={errors.answerOption4}
            />
            <MarkdownEditor
                label="Explanation 4"
                value={explanation4}
                setValue={setExplanation4}
                error={errors.explanation4}
            />

            {/* Answer Option 5 + Explanation 5 */}
            <MarkdownEditor
                label="Answer Option 5"
                value={answerOption5}
                setValue={setAnswerOption5}
                error={errors.answerOption5}
            />
            <MarkdownEditor
                label="Explanation 5"
                value={explanation5}
                setValue={setExplanation5}
                error={errors.explanation5}
            />

            {/* Answer Option 6 + Explanation 6 */}
            <MarkdownEditor
                label="Answer Option 6"
                value={answerOption6}
                setValue={setAnswerOption6}
                error={errors.answerOption6}
            />
            <MarkdownEditor
                label="Explanation 6"
                value={explanation6}
                setValue={setExplanation6}
                error={errors.explanation6}
            />

            {/* Question Type */}
            <div>
                <Label>Question Type</Label>
                <Select
                    onValueChange={(val: "multiple_choice" | "multi_select") => setQuestionType(val)}
                    value={questionType}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Question Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                        <SelectItem value="multi_select">Multi-Select</SelectItem>
                    </SelectContent>
                </Select>
                {errors.questionType && (
                    <p className="text-sm text-red-500">{errors.questionType}</p>
                )}
            </div>

            {/* Correct Answers */}
            <div>
                <Label>Correct Answers</Label>
                <Input
                    placeholder="Correct answer(s) (comma-separated for multi-select)"
                    value={correctAnswers}
                    onChange={(e) => setCorrectAnswers(e.target.value)}
                />
                {errors.correctAnswers && (
                    <p className="text-sm text-red-500">{errors.correctAnswers}</p>
                )}
            </div>

            {/* Overall Explanation (if you also want an MDEditor, you can switch) */}
            <div>
                <Label>Overall Explanation</Label>
                <Input
                    placeholder="Additional explanation about the correct answer(s)"
                    value={overallExplanation}
                    onChange={(e) => setOverallExplanation(e.target.value)}
                />
                {errors.overallExplanation && (
                    <p className="text-sm text-red-500">{errors.overallExplanation}</p>
                )}
            </div>

            {/* Domain */}
            <div>
                <Label>Domain</Label>
                <Input
                    placeholder="Enter domain (e.g., Science, History)"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                />
                {errors.domain && <p className="text-sm text-red-500">{errors.domain}</p>}
            </div>

            {/* Submit Button */}
            <Button type="submit" disabled={isPending}>
                {isPending ? "Adding..." : "Add Question"}
            </Button>
        </form>
    );
};

export default AddNewQuestionForm;
