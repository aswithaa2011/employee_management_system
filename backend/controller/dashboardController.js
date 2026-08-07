import db from "../config/db.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [[employeeCount]] = await db.query(
      "SELECT COUNT(*) AS totalEmployees FROM employees"
    );

    const [[departmentCount]] = await db.query(
      "SELECT COUNT(DISTINCT department) AS totalDepartments FROM employees"
    );

    const [[salary]] = await db.query(
      "SELECT SUM(salary) AS totalSalary FROM employees"
    );

    res.status(200).json({
      success: true,
      totalEmployees: employeeCount.totalEmployees,
      totalDepartments: departmentCount.totalDepartments,
      totalSalary: salary.totalSalary || 0,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};