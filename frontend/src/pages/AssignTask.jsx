import { useState } from "react";
import axios from "axios";

export default function AssignTask({ employees, refresh }) {
    const [title, setTitle] = useState("");
    const [employeeId, setEmployeeId] = useState("");

    const assign = async () => {
        const token = localStorage.getItem("token");
        await axios.post(
            "http://localhost:5000/api/tasks",
            { title, employeeId },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setTitle(""); setEmployeeId("");
        refresh();
    };

    return (
        <>
            <h3>Assign Task</h3>
            <input placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} />
            <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
                <option value="">Select Employee</option>
                {employees.map(e => (
                    <option key={e._id} value={e._id}>{e.name}</option>
                ))}
            </select>
            <button onClick={assign}>Assign Task</button>
        </>
    );
}