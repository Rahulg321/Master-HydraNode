"use client";

import React, { useState, useTransition, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useRouter } from "next/navigation";



import { z } from "zod";
import { MarkdownEditor } from "../MarkdownEditor";
import editSingleQuestion from "@/lib/actions/EditSingleQuestion";


// ------------------------------------------------------------------
// For demonstration, let's define the shape of your "question data"
// You can tweak or remove this if you prefer manual checks.
// ------------------------------------------------------------------
const QuestionTypeEnum = z.enum(["multiple_choice", "multi_select"]);

const EditQuestionSchema = z.object({
    id: z.string(),
    question: z.string().min(1, "Question is required"),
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

export type EditQuestionZodType = z.infer<typeof EditQuestionSchema>;

// ------------------------------------------------------------------
// Let's define the shape of the data you pass in via props
// ------------------------------------------------------------------
interface QuestionData {
    id: string;
    question: string;
    questionType: "multiple_choice" | "multi_select";
    answerOption1: string;
    explanation1?: string;
    answerOption2: string;
    explanation2?: string;
    answerOption3: string;
    explanation3?: string;
    answerOption4: string;
    explanation4?: string;
    answerOption5?: string;
    explanation5?: string;
    answerOption6?: string;
    explanation6?: string;
    correctAnswers: string;
    overallExplanation?: string;
    domain: string;
}

interface EditQuestionFormProps {
    questionData: QuestionData;
    examId: string; // If relevant
    questionId: string; // If relevant
}

export default function EditQuestionForm({
    questionData,
    examId,
    questionId,
}: EditQuestionFormProps) {
    const router = useRouter();
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    // ------------------------------------------------------------------
    // Local state (prefilled from questionData)
    // ------------------------------------------------------------------
    const [question, setQuestion] = useState(questionData.question);

    const [answerOption1, setAnswerOption1] = useState(questionData.answerOption1);
    const [explanation1, setExplanation1] = useState(questionData.explanation1 ?? "");

    const [answerOption2, setAnswerOption2] = useState(questionData.answerOption2);
    const [explanation2, setExplanation2] = useState(questionData.explanation2 ?? "");

    const [answerOption3, setAnswerOption3] = useState(questionData.answerOption3);
    const [explanation3, setExplanation3] = useState(questionData.explanation3 ?? "");

    const [answerOption4, setAnswerOption4] = useState(questionData.answerOption4);
    const [explanation4, setExplanation4] = useState(questionData.explanation4 ?? "");

    const [answerOption5, setAnswerOption5] = useState(questionData.answerOption5 ?? "");
    const [explanation5, setExplanation5] = useState(questionData.explanation5 ?? "");

    const [answerOption6, setAnswerOption6] = useState(questionData.answerOption6 ?? "");
    const [explanation6, setExplanation6] = useState(questionData.explanation6 ?? "");

    const [questionType, setQuestionType] = useState(questionData.questionType);
    const [correctAnswers, setCorrectAnswers] = useState(questionData.correctAnswers);
    const [overallExplanation, setOverallExplanation] = useState(
        questionData.overallExplanation ?? ""
    );
    const [domain, setDomain] = useState(questionData.domain);

    // For displaying form errors
    const [errors, setErrors] = useState<Record<string, string>>({});

    // ------------------------------------------------------------------
    // Validate & Submit
    // ------------------------------------------------------------------
    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Build object to validate using Zod
        const data: EditQuestionZodType = {
            id: questionData.id, // Keep the original question ID
            question,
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

        // Validate with Zod
        const result = EditQuestionSchema.safeParse(data);
        if (!result.success) {
            const newErrors: Record<string, string> = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0]) newErrors[issue.path[0]] = issue.message;
            });
            setErrors(newErrors);
            return;
        }
        setErrors({});

        // If valid, proceed to update question
        startTransition(async () => {
            console.log("question data", data)
            const response = await editSingleQuestion(data, examId, questionId); // Adjust your action signature as needed
            if (response.type === "success") {
                toast({
                    title: "Question Updated 🎉",
                    variant: "success",
                    description: "Question was updated successfully",
                    action: (
                        <ToastAction
                            altText="View Question"
                            onClick={() => {
                                router.push(`/exam/${examId}/questions/${questionData.id}`);
                            }}
                        >
                            View
                        </ToastAction>
                    ),
                });
            } else {
                toast({
                    title: "Error Updating Question",
                    variant: "destructive",
                    description: "A server-side error occurred",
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

            {/* Option 1 + Explanation 1 */}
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

            {/* Option 2 + Explanation 2 */}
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

            {/* Option 3 + Explanation 3 */}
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

            {/* Option 4 + Explanation 4 */}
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

            {/* Option 5 + Explanation 5 */}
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

            {/* Option 6 + Explanation 6 */}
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
                    onValueChange={(val) =>
                        setQuestionType(val as "multiple_choice" | "multi_select")
                    }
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

            <div>
                <MarkdownEditor
                    label="Overall Explanation"
                    value={overallExplanation}
                    setValue={setOverallExplanation}
                    error={errors.overallExplanation}
                />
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
                {isPending ? "Updating..." : "Update Question"}
            </Button>
        </form>
    );
}
