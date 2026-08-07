import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-5">

      <h2 className="text-xl font-bold mb-6">
        Menu
      </h2>

      <ul className="space-y-4">

        <li>
          <NavLink
            to="/dashboard"
            className="block hover:text-yellow-400"
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/employees"
            className="block hover:text-yellow-400"
          >
            Employees
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/add-employee"
            className="block hover:text-yellow-400"
          >
            Add Employee
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;