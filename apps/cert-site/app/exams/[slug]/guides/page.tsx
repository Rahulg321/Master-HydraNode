import { getExamGuides, getExamMetadata } from "@repo/db/queries";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, FileText, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Study Guides",
  description: "Comprehensive study guides to help you prepare for your exam",
};

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const [examMetadata, guides] = await Promise.all([
    getExamMetadata(slug),
    getExamGuides(slug),
  ]);

  if (!guides || guides.length === 0) {
    return (
      <div className="block-space big-container">
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <BookOpen className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold mb-4">
            No Study Guides Available
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            We're currently working on creating comprehensive study guides for
            this exam. Check back soon for detailed preparation materials.
          </p>
          <Button variant="outline" asChild>
            <Link href={`/exams/${slug}`}>
              <ArrowRight className="w-4 h-4 mr-2" />
              Back to Exam Details
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="block-space big-container">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Study Guides</h1>
            {examMetadata && (
              <p className="text-muted-foreground mt-1">
                Comprehensive preparation materials for {examMetadata.name}
              </p>
            )}
          </div>
        </div>

        {examMetadata?.description && (
          <p className="text-muted-foreground max-w-3xl">
            {examMetadata.description}
          </p>
        )}

        <div className="mt-4 flex items-center gap-4">
          <Badge variant="secondary" className="gap-2">
            <FileText className="w-3 h-3" />
            {guides.length} Guide{guides.length !== 1 ? "s" : ""} Available
          </Badge>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Card
            key={guide.id}
            className="group hover:shadow-md transition-all duration-200 hover:border-primary/20"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                    <Link
                      href={`/exams/${slug}/guides/${guide.slug}`}
                      className="block hover:underline"
                    >
                      {guide.title}
                    </Link>
                  </CardTitle>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>
                      Created{" "}
                      {new Date(guide.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href={`/exams/${slug}/guides/${guide.slug}`}>
                    Read Guide
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer Section */}
      <div className="mt-12 pt-8 border-t">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Need More Help?</h3>
          <p className="text-muted-foreground mb-4">
            Explore additional resources and practice materials to enhance your
            preparation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild>
              <Link href={`/exams/${slug}/resources`}>
                <FileText className="w-4 h-4 mr-2" />
                View Resources
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/exams/${slug}`}>
                <ArrowRight className="w-4 h-4 mr-2" />
                Back to Exam
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
