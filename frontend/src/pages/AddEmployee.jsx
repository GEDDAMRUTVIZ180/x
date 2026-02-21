import { useState } from "react";
import axios from "axios";

export default function AddEmployee({ refresh }) {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [department, setDepartment] = useState("");
    const [walletAddress, setWalletAddress] = useState("");

    const addEmployee = async () => {
        const token = localStorage.getItem("token");
        await axios.post(
            "http://localhost:5000/api/employees",
            { name, role, department, walletAddress },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setName(""); setRole(""); setDepartment(""); setWalletAddress("");
        refresh();
    };

    return (
        <>
            <h3>Add Employee</h3>
            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Role" value={role} onChange={e => setRole(e.target.value)} />
            <input placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} />
            <input placeholder="Wallet Address (optional)" value={walletAddress} onChange={e => setWalletAddress(e.target.value)} />
            <button onClick={addEmployee}>Add Employee</button>
        </>
    );
}