import { useState } from "react";

export default function EmployeeForm({ onAdd }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !department) return;

    onAdd({ name, department });

    // Reset form fields
    setName("");
    setDepartment("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded flex-1"
      />
      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="border p-2 rounded flex-1"
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">Add</button>
    </form>
  );
}