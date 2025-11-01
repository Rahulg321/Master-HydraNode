import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const loading = () => {
  return (
    <div className="block-space big-container">
      {/* Header Section Skeleton */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <div className="flex-1">
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-72" />
          </div>
        </div>

        <Skeleton className="h-4 w-full max-w-3xl mb-2" />
        <Skeleton className="h-4 w-3/4 max-w-2xl mb-4" />

        <div className="mt-4">
          <Skeleton className="h-6 w-32 rounded-full" />
        </div>
      </div>

      {/* Guides Grid Skeleton */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card
            key={index}
            className="hover:shadow-md transition-all duration-200"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Skeleton className="w-3 h-3" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>

                {/* Action Button Skeleton */}
                <Skeleton className="h-8 w-full rounded-md" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer Section Skeleton */}
      <div className="mt-12 pt-8 border-t">
        <div className="text-center">
          <Skeleton className="h-6 w-40 mx-auto mb-2" />
          <Skeleton className="h-4 w-full max-w-md mx-auto mb-2" />
          <Skeleton className="h-4 w-3/4 max-w-sm mx-auto mb-4" />
          <div className="flex flex-wrap justify-center gap-3">
            <Skeleton className="h-9 w-32 rounded-md" />
            <Skeleton className="h-9 w-28 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default loading;
