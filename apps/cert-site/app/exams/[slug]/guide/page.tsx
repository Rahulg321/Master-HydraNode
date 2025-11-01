import { getExamGuides } from "@repo/db/queries";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Guides",
  description: "Guides for the exam",
};

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const guides = await getExamGuides(slug);

  if (!guides) {
    return (
      <div className="block-space big-container">
        <h2>No guides found</h2>
      </div>
    );
  }

  return (
    <div className="block-space big-container">
      <h2>Guides</h2>
      {guides?.map((guide) => (
        <div key={guide.id}>
          <h3>
            <Link href={`/exams/${slug}/guides/${guide.slug}`}>
              {guide.title}
            </Link>
          </h3>
        </div>
      ))}
    </div>
  );
};

export default page;
