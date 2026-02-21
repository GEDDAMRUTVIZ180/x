import mongoose from "mongoose";

export default mongoose.model("Task",
    new mongoose.Schema({
        title: String,
        employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
        status: { type: String, default: "Assigned" }
    })
);