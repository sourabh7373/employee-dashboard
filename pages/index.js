import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployees, addEmployee, deleteEmployee } from "../services/api";

export default function Home() {
  const [employees, setEmployees] = useState([]);

  // Fetch employees from API
  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // Add new employee
  const handleAdd = async (employee) => {
    try {
      await addEmployee(employee);
      fetchEmployees(); // Refresh list immediately
    } catch (err) {
      console.error("Error adding employee:", err);
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      fetchEmployees(); // Refresh list
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <EmployeeForm onAdd={handleAdd} />
        <div className="grid gap-4">
          {employees.map((emp) => (
            <EmployeeCard key={emp.id} employee={emp} onDelete={handleDelete} />
          ))}
        </div>
      </div>
    </div>
  );
}