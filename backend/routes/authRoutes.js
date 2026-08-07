import express from "express";
import { login, register } from "../controller/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);


export default router;



//http://localhost:5000/api/auth/register
//http://localhost:5000/api/auth/login