import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: String,
    department: String,
    skills: [String],
    walletAddress: { type: String }, // optional Web3
    status: { type: String, default: "Inactive" }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);