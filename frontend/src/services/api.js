import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const fetchEmployees = token =>
    API.get("/employees", {
        headers: { Authorization: `Bearer ${token}` }
    });

export const fetchTasks = token =>
    API.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` }
    });

export default API;