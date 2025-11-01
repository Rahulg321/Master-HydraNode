import AddGuideForm from "@/components/forms/add-guide-form";
import PreviousPageButton from "@/components/PreviousPageButton";
import React from "react";

const AddGuidePage = async (props: { params: Promise<{ examId: string }> }) => {
  const params = await props.params;
  const { examId } = params;
  return (
    <div className="narrow-container block-space">
      <h2>Add Guide Page</h2>

      <PreviousPageButton />
      <AddGuideForm examId={examId} />
    </div>
  );
};

export default AddGuidePage;
