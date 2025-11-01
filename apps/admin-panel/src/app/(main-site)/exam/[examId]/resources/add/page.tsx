import PreviousPageButton from "@/components/PreviousPageButton";
import AddResourceForm from "@/components/forms/add-resource-form";
import React from "react";

const AddResourcePage = async (props: {
  params: Promise<{ examId: string }>;
}) => {
  const params = await props.params;
  const { examId } = params;
  return (
    <div className="narrow-container block-space">
      <h2>Add Resource Page</h2>

      <PreviousPageButton />
      <AddResourceForm examId={examId} />
    </div>
  );
};

export default AddResourcePage;
