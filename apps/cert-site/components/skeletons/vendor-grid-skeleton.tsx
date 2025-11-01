import React from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const VendorGridSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="p-6 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div>
                <Skeleton className="h-5 w-32 mb-2" />
              </div>
            </div>
            <Skeleton className="w-4 h-4" />
          </div>

          <div className="mb-4">
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </div>

          <div className="mb-4">
            <Skeleton className="h-3 w-40 mb-2" />
          </div>

          <Skeleton className="h-9 w-full" />
        </Card>
      ))}
    </div>
  );
};

export default VendorGridSkeleton;
