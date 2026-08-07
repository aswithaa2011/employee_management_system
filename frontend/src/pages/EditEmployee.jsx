import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    join_date: "",
  });

  // Fetch Employee
  const fetchEmployee = async () => {
    try {
      const res = await API.get(`/employees/${id}`);

      setEmployee(res.data.employee);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  // Update Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/employees/${id}`, employee);

      alert("Employee Updated Successfully");

      navigate("/employees");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-8">

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded shadow w-1/2"
          >

            <h2 className="text-2xl font-bold mb-6">
              Edit Employee
            </h2>

            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border p-3 mb-4 rounded"
            />

            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border p-3 mb-4 rounded"
            />

            <input
              type="text"
              name="department"
              value={employee.department}
              onChange={handleChange}
              placeholder="Department"
              className="w-full border p-3 mb-4 rounded"
            />

            <input
              type="text"
              name="designation"
              value={employee.designation}
              onChange={handleChange}
              placeholder="Designation"
              className="w-full border p-3 mb-4 rounded"
            />

            <input
              type="number"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              placeholder="Salary"
              className="w-full border p-3 mb-4 rounded"
            />

            <input
              type="date"
              name="join_date"
              value={employee.join_date?.split("T")[0]}
              onChange={handleChange}
              className="w-full border p-3 mb-4 rounded"
            />

            <button
              className="bg-yellow-500 text-white px-6 py-3 rounded"
            >
              Update Employee
            </button>

          </form>

        </div>

      </div>
    </>
  );
};

export default EditEmployee;