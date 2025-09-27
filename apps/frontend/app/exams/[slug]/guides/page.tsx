import React from "react";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  return (
    <div className="block-space big-container">
      <h2>Guides</h2>
    </div>
  );
};

export default page;
