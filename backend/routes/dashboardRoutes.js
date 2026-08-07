import express from "express";
import verifyToken from "../middleware/authMiddleware.js";
import { getDashboardStats } from "../controller/dashboardController.js";

const router = express.Router();

router.get("/", verifyToken, getDashboardStats);

export default router;