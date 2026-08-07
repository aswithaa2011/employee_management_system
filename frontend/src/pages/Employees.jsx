import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EmployeeTable from "../components/EmployeeTable";

const Employees = () => {
  return (
    <>
      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-8">

          <EmployeeTable /> 

        </div>

      </div>
    </>
  );
};

export default Employees;