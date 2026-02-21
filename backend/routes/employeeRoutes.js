import express from "express";
import auth from "../middleware/authMiddleware.js";
import { addEmployee, getEmployees } from "../controllers/employeeController.js";

const router = express.Router();

router.post("/", auth, addEmployee);
router.get("/", auth, getEmployees);

export default router;