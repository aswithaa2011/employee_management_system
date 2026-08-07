import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    join_date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/employees", formData);

      alert("Employee Added Successfully");

      navigate("/employees");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8">

          <div className="bg-white p-6 rounded shadow max-w-2xl">

            <h2 className="text-3xl font-bold mb-6">
              Add Employee
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Employee Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <input
                type="email"
                name="email"
                placeholder="Employee Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <input
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <input
                type="date"
                name="join_date"
                value={formData.join_date}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded"
              >
                Add Employee
              </button>

            </form>

          </div>

        </div>
      </div>
    </>
  );
};

export default AddEmployee;