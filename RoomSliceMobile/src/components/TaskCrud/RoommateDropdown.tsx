// import React from "react";
// import BaseDropdown from "../common/BaseDropdown";

// interface RoommateDropdownProps {
//   value: string;
//   setValue: (value: string) => void;
//   open: boolean;
//   setOpen: (open: boolean) => void;
//   error?: string;
//   roomates: Roomate[];
// }

// const RoommateDropdown = ({
//   value,
//   setValue,
//   open,
//   setOpen,
//   error,
//   roomates,
// }: RoommateDropdownProps) => {
//   const roommateItems = [
//     {
//       label: "John Doe",
//       value: "john_doe",
//     },
//     {
//       label: "Jane Doe",
//       value: "jane_doe",
//     },
//     {
//       label: "Jim Doe",
//       value: "jim_doe",
//     },
//   ];

//   return (
//     <BaseDropdown
//       label="Assign to"
//       items={roommateItems}
//       value={value}
//       setValue={setValue}
//       open={open}
//       setOpen={setOpen}
//       error={error}
//       placeholder="Select a roommate"
//       zIndex={3000}
//       isRequired
//     />
//   );
// };

// export default RoommateDropdown;
