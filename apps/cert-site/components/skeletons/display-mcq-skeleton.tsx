import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const DisplayMcqSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <Skeleton className="h-8 w-80 mx-auto" />
        <div className="flex items-center justify-center gap-4 text-sm">
          <Skeleton className="h-4 w-32" />
          <Badge variant="outline" className="opacity-50">
            <Skeleton className="h-4 w-16" />
          </Badge>
          <Badge variant="secondary" className="opacity-50">
            <Skeleton className="h-4 w-20" />
          </Badge>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <Skeleton className="h-2 w-1/3 rounded-full" />
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Answer Options */}
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border-2 border-border"
              >
                <div className="flex items-start gap-3">
                  <Skeleton className="w-8 h-8 rounded-full flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show/Hide Explanations Button */}
          <div className="flex justify-center pt-4">
            <Skeleton className="h-10 w-40" />
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-20" />

        {/* Question Numbers */}
        <div className="flex items-center gap-2 overflow-x-auto max-w-md">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-10 w-10 rounded-md" />
          ))}
        </div>

        <Skeleton className="h-10 w-16" />
      </div>
    </div>
  );
};

export default DisplayMcqSkeleton;
