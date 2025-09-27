import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { ArrowLeft, Calendar, BookOpen, Clock } from "lucide-react";

const loading = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="border-b bg-card">
        <div className="max-w-4xl mx-auto p-6">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Skeleton className="h-4 w-12" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Skeleton className="h-4 w-12" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Skeleton className="h-4 w-24" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Skeleton className="h-4 w-20" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  <Skeleton className="h-4 w-32" />
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Back Button */}
          <div className="mb-6">
            <Button variant="ghost" disabled className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              <Skeleton className="h-4 w-32" />
            </Button>
          </div>

          {/* Guide Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-muted-foreground" />
                  <Badge variant="secondary" className="opacity-50">
                    <Skeleton className="h-4 w-20" />
                  </Badge>
                </div>
                <Skeleton className="h-9 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            </div>

            {/* Guide Metadata */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="prose prose-slate dark:prose-invert max-w-none">
          {/* Article Content Skeleton */}
          <div className="space-y-6">
            {/* Main Heading */}
            <div className="space-y-3">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-1 w-1/4" />
            </div>

            {/* Paragraphs */}
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
              </div>
            ))}

            {/* Subheading */}
            <div className="space-y-3 mt-8">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-1 w-1/6" />
            </div>

            {/* List Items */}
            <div className="space-y-2 pl-6">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Skeleton className="h-2 w-2 rounded-full mt-2 flex-shrink-0" />
                  <Skeleton className="h-5 w-full" />
                </div>
              ))}
            </div>

            {/* Code Block */}
            <div className="space-y-3 mt-8">
              <Skeleton className="h-6 w-1/4" />
              <div className="bg-muted p-4 rounded-lg border">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            </div>

            {/* Blockquote */}
            <div className="border-l-4 border-primary bg-muted/50 pl-4 py-2 italic mt-8">
              <div className="space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-2/3" />
              </div>
            </div>

            {/* More Paragraphs */}
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-2 mt-6">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-4/5" />
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex items-center justify-between">
            <Button variant="outline" disabled>
              <ArrowLeft className="w-4 h-4 mr-2" />
              <Skeleton className="h-4 w-32" />
            </Button>
            <Button disabled>
              <Skeleton className="h-4 w-32" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default loading;
