import { Metadata } from "next";
import React, { Suspense } from "react";
import VendorGrid from "@/components/vendor-grid";
import VendorGridSkeleton from "@/components/skeletons/vendor-grid-skeleton";

export const metadata: Metadata = {
  title: "Certification Vendors | Certificate Directory",
  description:
    "Explore trusted certification vendors and their popular IT certifications. Find the right certification provider for your career goals.",
};

const page = async () => {
  return (
    <div className="block-space big-container">
      <div>
        <h2>View all vendors</h2>
      </div>

      <div className="mt-4 md:mt-8 mb-4 md:mb-8">
        <Suspense fallback={<VendorGridSkeleton />}>
          <VendorGrid />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
