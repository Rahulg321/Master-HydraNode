import { getDisplayVendorBySlug } from "@repo/db/queries";
import React from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vendor = await getDisplayVendorBySlug(slug);
  if (!vendor) {
    return {
      title: "Vendor not found",
      description: "Vendor not found",
    };
  }
  return {
    title: `${vendor.name} Vendor - View Exams from vendor`,
    description: `${vendor.bio || "View Exams from vendor"}`,
  };
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  return <div>{slug}</div>;
};

export default page;
