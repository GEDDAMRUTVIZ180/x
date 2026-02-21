import { useEffect, useState } from "react";
import { fetchEmployees, fetchTasks } from "../services/api";
import AddEmployee from "./AddEmployee";
import AssignTask from "./AssignTask";

export default function Dashboard() {
    const [employees, setEmployees] = useState([]);
    const [tasks, setTasks] = useState([]);
    const token = localStorage.getItem("token");

    const loadData = async () => {
        const e = await fetchEmployees(token);
        const t = await fetchTasks(token);
        setEmployees(e.data);
        setTasks(t.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const completedTasks = tasks.filter(t => t.status === "Completed").length;

    const activeEmployees = employees.filter(e => e.status === "Active").length;
    const inactiveEmployees = employees.filter(e => e.status === "Inactive").length;

    const productivity =
        tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

    return (
        <div style={{ padding: 20 }}>
            <h1>Admin Dashboard</h1>

            <AddEmployee refresh={loadData} />
            <AssignTask employees={employees} refresh={loadData} />

            <div style={{ marginTop: 20 }}>
                <p>👥 Total Employees: {employees.length}</p>
                <p>🟢 Active Employees: {activeEmployees}</p>
                <p>⚪ Inactive Employees: {inactiveEmployees}</p>
                <p>📋 Total Tasks: {tasks.length}</p>
                <p>✅ Completed Tasks: {completedTasks}</p>
                <p>📊 Productivity: {productivity}%</p>
            </div>
        </div>
    );
}