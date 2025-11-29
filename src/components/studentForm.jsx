import React, { useRef, useState } from "react";

function StudentForm({addStudent}) {
    const inputRef = useRef();
    const [error , setError] = useState("")

function handleSubmit(e) {
        e.preventDefault();
        const name = inputRef.current.value.trim();

        if (name === "") {
            setError("Please enter your name");
            inputRef.current.focus();
            return;
        }

        addStudent(name);
        inputRef.current.value = "";
        setError("");
        inputRef.current.focus();
    }

    return(
        <>
            <form action="" onSubmit={handleSubmit} className="flex gap-3 justify-center mb-3">
                <input type="text" ref={inputRef} className="border p-2 w-2/3 rounded-md outline-none focus:border-blue-500" placeholder="Enter your name"/>

                <button type="submit" className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700">Add</button>
            </form>

            {error && (
                <p className="text-red-600 text-center font-semibold">{error}</p>
            )}
        </>
    )
}

export default StudentForm;