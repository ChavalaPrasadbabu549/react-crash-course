import React from "react";
import type { Employee } from "../types";
import EmployeeCard from "../Components/EmployeeCard";
import { employees } from "../data/employees";

const Functional: React.FC = () => {
  return (
    <>
      {employees.map((emp: Employee) => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </>
  );
};

export default Functional;
