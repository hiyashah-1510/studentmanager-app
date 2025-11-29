import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent, markStatus, toggleDetails }) {
  if (students.length === 0) {
    return <h3 className="text-center mt-5 text-gray-600">No Students Found</h3>;
  }

  return (
    <>
      <h2 className="text-xl font-semibold mt-4 text-center">
        Total Students: {students.length}
      </h2>

      <div className="mt-4">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
            markStatus={markStatus}
            toggleDetails={toggleDetails}
          />
        ))}
      </div>
    </>
  );
}

export default StudentList;