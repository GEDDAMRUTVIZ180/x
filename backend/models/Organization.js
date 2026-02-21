import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema(
    {
        companyName: String,
        email: { type: String, unique: true },
        password: String
    },
    { timestamps: true }
);

export default mongoose.model("Organization", organizationSchema);