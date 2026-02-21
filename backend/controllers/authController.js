import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Organization from "../models/Organization.js";

/* REGISTER ORGANIZATION */
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingOrg = await Organization.findOne({ email });
        if (existingOrg) {
            return res.status(400).json({ message: "Organization already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const org = await Organization.create({
            companyName: name,
            email,
            password: hashedPassword
        });

        res.status(201).json({ message: "Organization registered" });
    } catch (err) {
        res.status(500).json({ message: "Registration failed" });
    }
};

/* LOGIN ORGANIZATION */
export const login = async (req, res) => {
    try {
        console.log("REQ BODY:", req.body); // DEBUG (KEEP FOR NOW)

        const { email, password } = req.body;

        const org = await Organization.findOne({ email });
        if (!org) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, org.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: org._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: "Login failed" });
    }
};