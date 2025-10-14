import React from "react";

import FormPageContainer from "../../src/components/common/FormPageContainer";
import CreateTaskForm from "../../src/components/TaskCrud/CreateTaskForm";

const CreateUpdateTaskPage = () => {
  return (
    <FormPageContainer
      title="Create Task"
      subtitle="Assign and share your household chores"
    >
      <CreateTaskForm />
    </FormPageContainer>
  );
};

export default CreateUpdateTaskPage;
