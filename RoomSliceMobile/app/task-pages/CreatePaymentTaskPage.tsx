import React from "react";

import FormPageContainer from "../../src/components/common/FormPageContainer";
import CreatePaymentTaskForm from "../../src/components/TaskCrud/CreatePaymentTaskForm";

const CreatePaymentTaskPage = () => {
  return (
    <FormPageContainer
      title="Create Payment"
      subtitle="Split expenses with your roommates"
    >
      <CreatePaymentTaskForm />
    </FormPageContainer>
  );
};

export default CreatePaymentTaskPage;
