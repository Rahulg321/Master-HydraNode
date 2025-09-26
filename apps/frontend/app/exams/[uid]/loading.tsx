import React from "react";
import DisplayMcqSkeleton from "@/components/skeletons/display-mcq-skeleton";

const loading = () => {
  return (
    <div className="block-space big-container">
      <div className="flex justify-center items-center h-full">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </div>
      <DisplayMcqSkeleton />
    </div>
  );
};

export default loading;
