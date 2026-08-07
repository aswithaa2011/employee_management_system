import db from "../config/db.js";

// =====================
// Add Employee
// =====================
export const addEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      department,
      designation,
      salary,
      join_date,
    } = req.body;

    // Validation
    if (
      !name ||
      !email ||
      !department ||
      !designation ||
      !salary ||
      !join_date
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Insert employee
    await db.query(
      `INSERT INTO employees
      (name,email,department,designation,salary,join_date,created_by)
      VALUES (?,?,?,?,?,?,?)`,
      [
        name,
        email,
        department,
        designation,
        salary,
        join_date,
        req.user.id, // comes from JWT middleware
      ]
    );

    res.status(201).json({
      success: true,
      message: "Employee Added Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// =====================
// Get All Employees
// =====================
export const getEmployees = async (req, res) => {
  try {
    const [employees] = await db.query("SELECT * FROM employees");

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// =====================
// Get Employee By ID
// =====================
// =====================
// Get Employee By ID
// =====================
export const getEmployeeById = async (req, res) => {
  try {
    const [employee] = await db.query(
      "SELECT * FROM employees WHERE id = ?",
      [req.params.id]
    );

    if (employee.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee Not Found",
      });
    }

    const emp = employee[0];

    // Convert Date object to YYYY-MM-DD
    if (emp.join_date) {
      emp.join_date = emp.join_date.toISOString().split("T")[0];
    }

    res.status(200).json({
      success: true,
      employee: emp,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================
// Update Employee
// =====================
export const updateEmployee = async (req, res) => {
  try {
    let {
      name,
      email,
      department,
      designation,
      salary,
      join_date,
    } = req.body;

    // Validation
    if (
      !name ||
      !email ||
      !department ||
      !designation ||
      !salary ||
      !join_date
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Convert ISO date to YYYY-MM-DD
    if (join_date.includes("T")) {
      join_date = join_date.split("T")[0];
    }

    const [result] = await db.query(
      `UPDATE employees
       SET
       name = ?,
       email = ?,
       department = ?,
       designation = ?,
       salary = ?,
       join_date = ?
       WHERE id = ?`,
      [
        name,
        email,
        department,
        designation,
        salary,
        join_date,
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee Updated Successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================
// Delete Employee
// =====================
export const deleteEmployee = async (req, res) => {
  try {
    await db.query("DELETE FROM employees WHERE id=?", [req.params.id]);

    res.status(200).json({
      success: true,
      message: "Employee Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// =====================
// Search Employees
// =====================
export const searchEmployees = async (req, res) => {
  try {
    const { keyword } = req.query;

    const [employees] = await db.query(
      `SELECT * FROM employees
       WHERE
       name LIKE ?
       OR email LIKE ?
       OR department LIKE ?
       OR designation LIKE ?`,
      [
        `%${keyword}%`,
        `%${keyword}%`,
        `%${keyword}%`,
        `%${keyword}%`,
      ]
    );

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};