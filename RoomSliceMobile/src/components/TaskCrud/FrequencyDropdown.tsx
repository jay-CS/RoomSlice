import React from "react";
import { TASK_FREQUENCY_DROPDOWN_ITEMS } from "../../utils/constants";
import BaseDropdown from "../common/BaseDropdown";

interface FrequencyDropdownProps {
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  error?: string;
}

const FrequencyDropdown = ({
  value,
  setValue,
  open,
  setOpen,
  error,
}: FrequencyDropdownProps) => {
  return (
    <BaseDropdown
      label="Task Frequency"
      items={TASK_FREQUENCY_DROPDOWN_ITEMS}
      value={value}
      setValue={setValue}
      open={open}
      setOpen={setOpen}
      error={error}
      placeholder="Select frequency"
      zIndex={2000}
      isRequired
    />
  );
};

export default FrequencyDropdown;
