import { Metadata } from "next";
import React, { Suspense } from "react";
import VendorGrid from "@/components/vendor-grid";

export const metadata: Metadata = {
  title: "Vendors",
  description: "Vendors",
};

const page = async () => {
  return (
    <div className="block-space big-container">
      <div>
        <h2>View all vendors</h2>
      </div>

      <div className="mt-4 md:mt-8 mb-4 md:mb-8">
        <Suspense fallback={<div>Loading...</div>}>
          <VendorGrid />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
