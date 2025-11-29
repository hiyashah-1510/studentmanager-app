import React from "react";

function StudentCard({ student, deleteStudent, markStatus, toggleDetails }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4 border">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">{student.name}</h3>

        <span
          className={`px-3 py-1 rounded-full text-sm ${
            student.status === "present"
              ? "bg-green-200 text-green-700"
              : "bg-red-200 text-red-700"
          }`}
        >
          {student.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <button
          onClick={() => toggleDetails(student.id)}
          className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
        >
          {student.showDetails ? "Hide Details" : "Show Details"}
        </button>

        <button
          onClick={() => deleteStudent(student.id)}
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Delete
        </button>

        <button
          onClick={() => markStatus(student.id, "present")}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
        >
          Present
        </button>

        <button
          onClick={() => markStatus(student.id, "absent")}
          className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700"
        >
          Absent
        </button>
      </div>

      {student.showDetails && (
        <p className="mt-3 text-gray-700">
          Student ID: <span className="font-semibold">{student.id}</span>
        </p>
      )}
    </div>
  );
}

export default StudentCard;