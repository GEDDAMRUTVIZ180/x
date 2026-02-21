import express from "express";
import auth from "../middleware/authMiddleware.js";
import { assignTask, getTasks } from "../controllers/taskController.js";

const router = express.Router();

router.post("/", auth, assignTask);
router.get("/", auth, getTasks);

export default router;