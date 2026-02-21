import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";

/* ADD EMPLOYEE (ADMIN) */
export const addEmployee = async (req, res) => {
    try {
        const { name, email, password, role, department, walletAddress } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const existing = await Employee.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "Employee already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const employee = await Employee.create({
            name,
            email,
            password: hashedPassword,
            role,
            department,
            walletAddress
        });

        res.status(201).json(employee);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to add employee" });
    }
};

/* GET ALL EMPLOYEES (ADMIN) */
export const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch employees" });
    }
};