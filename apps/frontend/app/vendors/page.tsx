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
      <Suspense fallback={<div>Loading...</div>}>
        <VendorGrid />
      </Suspense>
    </div>
  );
};

export default page;
