import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Organization from "../models/Organization.js";

const router = express.Router();

router.post("/login", async (req, res) => {
    const org = await Organization.findOne({ email: req.body.email });
    if (!org || !bcrypt.compareSync(req.body.password, org.password))
        return res.status(401).json({ message: "Invalid" });

    res.json({
        token: jwt.sign(
            { id: org._id, role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )
    });
});

export default router;