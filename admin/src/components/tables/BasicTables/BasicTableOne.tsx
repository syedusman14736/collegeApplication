import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";


import Badge from "../../ui/badge/Badge";
import { useModal } from "../../../hooks/useModal";
import { Modal } from "../../ui/modal";
import Button from "../../ui/button/Button";
import Input from "../../form/input/InputField";
import Label from "../../form/Label";
import { useState } from "react";
import Select from "../../form/Select";

interface Order {
  id: number;
  student: {
    name: string;
    fname: string;
    group: string;
    board: string;
    sscMarks: string;
    number: string;
    email: string;
    status: string;
  };
}

// Define the table data using the interface
const tableData: Order[] = [
  {
    id: 1,
    student: {
      name: "Sadaqat Ali",
      fname: "Ali",
      group: "ICS",
      board: "Federal Board",
      sscMarks: "424",
      number: "03332151232",
      email: "abc@gmail.com",
      status: "Pending",
    },
  },
  {
    id: 2,
    student: {
      name: "Muhammad Usman",
      fname: "Zakir Hussain",
      group: "ICS",
      board: "Federal Board",
      sscMarks: "412",
      number: "03332151232",
      email: "abc@gmail.com",
      status: "Pass",
    },
  },
  {
    id: 2,
    student: {
      name: "Ahmar",
      fname: "Amir",
      group: "PE",
      board: "Karachi Board",
      sscMarks: "232",
      number: "03335351232",
      email: "abc@gmail.com",
      status: "Fail",
    },
  },
];

export default function BasicTableOne() {
  const { isOpen, openModal, closeModal } = useModal();
  const [sid, setSid] = useState<number | null>(0);
  const options = [
    { value: "Pending", label: "Pending" },
    { value: "Pass", label: "Pass" },
    { value: "Fail", label: "Fail" },
  ];

  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  const handleEdit = (studId: number) => {
    setSid(studId - 1);   // save parameter value in state
    openModal();      // now you can use sid inside modal
  };

  const handleSave = () => {
    // Handle save logic here
    console.log("Saving changes...");
    closeModal();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Name
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Father Name
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Group
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Board
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                SSC Marks
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Phone Number
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Email Address
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Result
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Action
              </TableCell>

            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {tableData.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {order.student.name}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {order.student.fname}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.student.group}
                  </span>

                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.student.board}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.student.sscMarks}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.student.number}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.student.email}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      order.student.status === "Pass"
                        ? "success"
                        : order.student.status === "Pending"
                          ? "warning"
                          : "error"
                    }
                  >
                    {order.student.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  <button
                    onClick={() => handleEdit(order.id)}
                    className="flex w-full items-center justify-center gap-1 rounded-full border border-gray-300 bg-white text-sm px-4 py-2 font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
                  >
                    <svg
                      className="fill-current"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                        fill=""
                      />
                    </svg>
                    Edit
                  </button>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] h-[90%] m-4">
        <div className="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 ">
          <div className="px-2 pr-14">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Student Information
            </h4>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              Update student details to keep records accurate.
            </p>
          </div>
          <form className="flex flex-col">
            <div className="custom-scrollbar h-[450px] overflow-y-auto px-2 pb-3">

              <div className="mt-6">

                <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Name</Label>
                    <Input type="text" value={sid !== null ? tableData[sid].student.name : ""} />
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Father Name</Label>
                    <Input type="text" value={sid !== null ? tableData[sid].student.fname : ""} />
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Group</Label>
                    <Input type="text" value={sid !== null ? tableData[sid].student.group : ""} />
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Board</Label>
                    <Input type="text" value={sid !== null ? tableData[sid].student.board : ""} />
                  </div>


                  <div className="col-span-2 lg:col-span-1">
                    <Label>SSC Marks</Label>
                    <Input type="number" value={sid !== null ? tableData[sid].student.sscMarks : ""} />
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Phone</Label>
                    <Input type="number" value={sid !== null ? tableData[sid].student.number : ""} />
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <Label>Email Address</Label>
                    <Input type="text" value={sid !== null ? tableData[sid].student.email : ""} />
                  </div>

                  <div className="col-span-2">
                    <Label>Result</Label>
                    {/* <Input type="text" value="Write Pass OR Fail" /> */}


                    <Select
                      options={options}
                      placeholder={sid !== null ? tableData[sid].student.status : "Select Option"}
                      onChange={handleSelectChange}
                      className="dark:bg-dark-900"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <Button size="sm" variant="outline" onClick={closeModal}>
                Close
              </Button>
              <Button size="sm" onClick={handleSave}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}
