# 📘 Student Activity Manager (React)

A simple React project to add students, mark attendance, toggle details, and delete records.  
Built using **React state, props, events, refs, fragments, and Tailwind CSS**.  
No backend or storage is used.

---

## ✅ Features
- Add students using a form (with **refs** for auto-focus)
- Show student list from an **array of objects**
- Mark **Present / Absent**
- Toggle details (show/hide)
- Delete students
- Show “No Students Found” when empty
- Clean UI using **Tailwind**
- Uses **Fragments** (`<> </>`) for cleaner JSX

---

## ⚛️ React Concepts Used
- `useState`
- Props
- Events: `onClick`, `onChange`, `onSubmit`
- Passing arguments: `(id) => deleteStudent(id)`
- Conditional Rendering
- Refs (focus input)
- Fragments
- List rendering with `map` and keys

---

## 📁 Folder Structure

```md
src/
├── components/
│ ├── StudentForm.jsx
│ ├── StudentList.jsx
│ └── StudentCard.jsx
└── App.jsx
```

---

## ▶️ Run Project
```bash
npm install
npm run dev

