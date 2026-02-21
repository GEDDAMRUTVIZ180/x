import Task from "../models/Task.js";
import Employee from "../models/Employee.js";

/* ASSIGN TASK */
export const assignTask = async (req, res) => {
    try {
        const { title, employeeId } = req.body;

        if (!title || !employeeId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const task = await Task.create({
            title,
            employeeId,
            status: "Assigned"
        });

        // Mark employee as Active
        await Employee.findByIdAndUpdate(employeeId, {
            status: "Active"
        });

        res.status(201).json(task);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Task creation failed" });
    }
};

/* ✅ GET TASKS (FIXED NAME) */
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("employeeId");
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch tasks" });
    }
};