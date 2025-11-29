import React, { useState } from "react";
import StudentForm from "./components/studentForm.jsx";
import StudentList from "./components/studentList.jsx";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (name) => {
    const newStudent = {
      id: Date.now(),
      name: name,
      status: "absent",
      showDetails: false,
    };

    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const markStatus = (id, status) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, status: status } : s
      )
    );
  };

  const toggleDetails = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, showDetails: !s.showDetails } : s
      )
    );
  };

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-3xl font-bold text-center mb-6">
        Student Activity Manager
      </h1>

      <StudentForm addStudent={addStudent} />

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        markStatus={markStatus}
        toggleDetails={toggleDetails}
      />
    </div>
  );
}

export default App;