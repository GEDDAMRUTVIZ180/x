import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async () => {
        try {
            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            );
            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");
        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: 150 }}>
            <h2>Admin Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br />
            <button onClick={login}>Login</button>
        </div>
    );
}