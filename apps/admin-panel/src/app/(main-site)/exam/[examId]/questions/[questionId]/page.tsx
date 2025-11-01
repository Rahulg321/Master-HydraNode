import EditQuestionForm from "@/components/forms/edit-question-form";
import HtmlContent from "@/components/html-content";
import { MinimalTiptapEditor } from "@/components/minimal-tiptap";
import QuestionDetailSkeleton from "@/components/skeletons/QuestionDetailSkeleton";
import TipTapEditor from "@/components/tiptap-editor";
import db from "@/lib/db";
import React, { Suspense } from "react";

import MarkdownQuestion from "@/components/MarkdownQuestion";


const SpecificQuestionPage = async (
    props: {
        params: Promise<{
            examId: string;
            questionId: string;
        }>;
    }
) => {
    const params = await props.params;
    const { examId, questionId } = params;

    const SpecificQuestion = await db.question.findUnique({
        where: {
            id: questionId,
        },
    });

    if (!SpecificQuestion) {
        return (
            <div>
                <h2>Could not find Question</h2>
                <p>Something went wrong</p>
            </div>
        );
    }

    const { id, question } = SpecificQuestion;

    return (
        <section className="block-space narrow-container">
            <div className="mb-8 space-y-4">
                <h2>Edit Question</h2>
                <MarkdownQuestion questionString={question} />
            </div>
            <div>
                {/* @ts-ignore */}
                <EditQuestionForm questionData={SpecificQuestion} examId={examId} questionId={id} />
            </div>
        </section>
    );
};

export default SpecificQuestionPage;
