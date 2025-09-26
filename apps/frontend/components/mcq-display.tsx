"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Question } from "@repo/db/db";

interface MCQDisplayProps {
  questions: Question[];
  examTitle?: string;
}

export function MCQDisplay({
  questions,
  examTitle = "Practice Questions",
}: MCQDisplayProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showExplanations, setShowExplanations] = useState(false);

  // Get current question from URL params
  useEffect(() => {
    const questionParam = searchParams.get("question");
    if (questionParam) {
      const questionNumber = Number.parseInt(questionParam, 10);
      if (questionNumber >= 1 && questionNumber <= questions.length) {
        setCurrentQuestionIndex(questionNumber - 1);
      }
    }
  }, [searchParams, questions.length]);

  // Update URL when question changes
  const updateQuestionParam = (index: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("question", (index + 1).toString());
    router.push(`?${params.toString()}`, { scroll: false });
    setCurrentQuestionIndex(index);
    setShowExplanations(false);
  };

  const currentQuestion = questions[currentQuestionIndex];
  if (!currentQuestion) return null;

  // Parse correct answers
  const correctAnswerIndices = currentQuestion.correctAnswers
    .split(",")
    .map((answer) => Number.parseInt(answer.trim(), 10))
    .filter((index) => !isNaN(index));

  // Get all answer options
  const answerOptions = [
    {
      text: currentQuestion.answerOption1,
      explanation: currentQuestion.explanation1,
    },
    {
      text: currentQuestion.answerOption2,
      explanation: currentQuestion.explanation2,
    },
    {
      text: currentQuestion.answerOption3,
      explanation: currentQuestion.explanation3,
    },
    {
      text: currentQuestion.answerOption4,
      explanation: currentQuestion.explanation4,
    },
    ...(currentQuestion.answerOption5
      ? [
          {
            text: currentQuestion.answerOption5,
            explanation: currentQuestion.explanation5 || "",
          },
        ]
      : []),
    ...(currentQuestion.answerOption6
      ? [
          {
            text: currentQuestion.answerOption6,
            explanation: currentQuestion.explanation6 || "",
          },
        ]
      : []),
  ].filter((option) => option.text);

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      updateQuestionParam(currentQuestionIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      updateQuestionParam(currentQuestionIndex + 1);
    }
  };

  const isCorrectAnswer = (index: number) =>
    correctAnswerIndices.includes(index + 1);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <Badge variant="outline">{currentQuestion.domain}</Badge>
          <Badge variant="secondary">
            {currentQuestion.questionType.replace("_", " ")}
          </Badge>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{
            width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Answer Options */}
          <div className="space-y-3">
            {answerOptions.map((option, index) => (
              <div
                key={index}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all duration-200",
                  showExplanations && isCorrectAnswer(index)
                    ? "border-primary bg-primary/10"
                    : showExplanations && !isCorrectAnswer(index)
                      ? "border-destructive bg-destructive/10"
                      : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                      showExplanations && isCorrectAnswer(index)
                        ? "bg-primary text-primary-foreground"
                        : showExplanations && !isCorrectAnswer(index)
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-foreground leading-relaxed">
                      {option.text}
                    </p>

                    {/* Show explanation when explanations are visible */}
                    {showExplanations && option.explanation && (
                      <div
                        className={cn(
                          "p-3 rounded-md text-sm",
                          isCorrectAnswer(index)
                            ? "bg-primary/10 text-primary"
                            : "bg-destructive/10 text-destructive"
                        )}
                      >
                        <div className="flex items-start gap-2">
                          {isCorrectAnswer(index) ? (
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          )}
                          <span>{option.explanation}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show/Hide Explanations Button */}
          <div className="flex justify-center pt-4">
            <Button
              onClick={() => setShowExplanations(!showExplanations)}
              variant="outline"
              className="gap-2"
            >
              <Info className="w-4 h-4" />
              {showExplanations ? "Hide Explanations" : "Show Explanations"}
            </Button>
          </div>

          {/* Overall Explanation */}
          {showExplanations && currentQuestion.overallExplanation && (
            <Card className="bg-accent border-accent">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-accent-foreground mb-2">
                      Overall Explanation
                    </h4>
                    <p className="text-accent-foreground leading-relaxed">
                      {currentQuestion.overallExplanation}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          onClick={goToPrevious}
          disabled={currentQuestionIndex === 0}
          variant="outline"
          className="gap-2 bg-transparent"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>

        {/* Question Numbers */}
        <div className="flex items-center gap-2 overflow-x-auto max-w-md">
          {questions.map((_, index) => (
            <Button
              key={index}
              onClick={() => updateQuestionParam(index)}
              variant={index === currentQuestionIndex ? "default" : "outline"}
              size="sm"
              className="min-w-10 h-10"
            >
              {index + 1}
            </Button>
          ))}
        </div>

        <Button
          onClick={goToNext}
          disabled={currentQuestionIndex === questions.length - 1}
          variant="outline"
          className="gap-2 bg-transparent"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
