// PriorityDropdown.tsx
import React from "react";
import BaseDropdown from "../common/BaseDropdown";

// Priority dropdown items based on TASK_PRIORITY constant
const PRIORITY_DROPDOWN_ITEMS = [
  { label: "High", value: "HIGH" },
  { label: "Medium", value: "MEDIUM" },
  { label: "Normal", value: "NORMAL" },
  { label: "Low", value: "LOW" },
];

interface PriorityDropdownProps {
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  error?: string;
}

const PriorityDropdown = ({
  value,
  setValue,
  open,
  setOpen,
  error,
}: PriorityDropdownProps) => {
  return (
    <BaseDropdown
      label="Task Priority"
      items={PRIORITY_DROPDOWN_ITEMS}
      value={value}
      setValue={setValue}
      open={open}
      setOpen={setOpen}
      error={error}
      placeholder="Select priority"
      zIndex={2000}
      isRequired
    />
  );
};

export default PriorityDropdown;
