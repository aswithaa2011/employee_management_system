import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalSalary: 0,
  });

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-8 bg-gray-100 min-h-screen">

          <h1 className="text-3xl font-bold mb-8">
            Welcome, {user?.name}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
              <h2 className="text-lg">Total Employees</h2>
              <p className="text-4xl font-bold mt-3">
                {stats.totalEmployees}
              </p>
            </div>

            <div className="bg-green-500 text-white p-6 rounded-lg shadow">
              <h2 className="text-lg">Departments</h2>
              <p className="text-4xl font-bold mt-3">
                {stats.totalDepartments}
              </p>
            </div>

            <div className="bg-purple-500 text-white p-6 rounded-lg shadow">
              <h2 className="text-lg">Total Salary</h2>
              <p className="text-3xl font-bold mt-3">
                ₹ {Number(stats.totalSalary).toLocaleString()}
              </p>
            </div>

            <div className="bg-orange-500 text-white p-6 rounded-lg shadow">
              <h2 className="text-lg">Logged User</h2>
              <p className="text-2xl font-bold mt-3">
                {user?.name}
              </p>
            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Dashboard;