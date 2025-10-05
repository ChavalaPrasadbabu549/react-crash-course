import React from "react";
import type { Employee } from "../types"


const EmployeeCard: React.FC<{ employee: Employee }> = ({ employee }) => {
    return (
        <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <h2>
                {employee.name.first} {employee.name.last}
            </h2>
            <p>Email: {employee.email}</p>
            <p>Department: {employee.department}</p>
            <p>Role: {employee.role}</p>
            <p>
                Location: {employee.location.city}, {employee.location.country}
            </p>
            {/* <ProjectList projects={employee.projects} /> */}
        </div>
    )
}

export default React.memo(EmployeeCard);