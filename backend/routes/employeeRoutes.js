
import express from "express";
import verifyToken from "../middleware/authMiddleware.js";

import {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
    searchEmployees,
} from "../controller/employeeController.js";

const router = express.Router();

// Protect all routes
router.use(verifyToken);

router.post("/", addEmployee);

router.get("/", getEmployees);

// Search route MUST come before /:id
router.get("/search", searchEmployees);

router.get("/:id", getEmployeeById);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);


export default router;




// =========================
// EMPLOYEE APIs
// =========================

// Add Employee
//POST http://localhost:5000/api/employees

// Get All Employees
//GET http://localhost:5000/api/employees

// Get Employee By ID
//GET http://localhost:5000/api/employees/1

// Update Employee
//PUT http://localhost:5000/api/employees/1

// Delete Employee
//DELETE http://localhost:5000/api/employees/1