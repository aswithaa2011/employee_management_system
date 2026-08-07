import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const EmployeeTable = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch Employees
  const fetchEmployees = async (keyword = "") => {
    try {
      let url = "/employees";

      if (keyword.trim() !== "") {
        url = `/employees/search?keyword=${keyword}`;
      }

      const res = await API.get(url);

      setEmployees(res.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees(search);
  }, [search]);

  // Delete Employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);

      alert("Employee Deleted Successfully");

      fetchEmployees(search);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-5 rounded shadow">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          Employee List
        </h2>

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-80"
        />

      </div>

      <table className="w-full border">

        <thead className="bg-gray-200">

          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Designation</th>
            <th className="border p-2">Salary</th>
            <th className="border p-2">Join Date</th>
            <th className="border p-2">Actions</th>
          </tr>

        </thead>

        <tbody>

          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee.id}>

                <td className="border p-2">{employee.id}</td>

                <td className="border p-2">{employee.name}</td>

                <td className="border p-2">{employee.email}</td>

                <td className="border p-2">{employee.department}</td>

                <td className="border p-2">{employee.designation}</td>

                <td className="border p-2">
                  ₹ {employee.salary}
                </td>

                <td className="border p-2">
                  {employee.join_date?.split("T")[0]}
                </td>

                <td className="border p-2 space-x-2">

                  <button
                    onClick={() => navigate(`/edit/${employee.id}`)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(employee.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="8"
                className="text-center p-4 text-red-500"
              >
                No Employees Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeTable;