export default function EmployeeCard({ employee, onDelete }) {
  return (
    <div className="bg-white shadow p-4 rounded-md flex justify-between items-center">
      <div>
        <h2 className="font-bold">{employee.name}</h2>
        <p className="text-gray-600">{employee.department}</p>
      </div>
      <button
        onClick={() => onDelete(employee.id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}