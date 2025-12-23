import { useState } from "react";
import axios from "axios";
import "./login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const validate = () => {
        if (!email || !password) {
            setError("Email and password are required");
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Enter a valid email address");
            return false;
        }
        return true;
    };

    const login = async () => {
        setError("");
        if (!validate()) return;

        try {
            const res = await axios.post("http://localhost:5000/api/login", {
                email,
                password,
            });
            localStorage.setItem("token", res.data.token);
            window.location.href = "/dashboard";
        } catch {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-left">
                <h1>Gold Price Tracker</h1>
                <p className="tagline">
                    Track live gold prices, market trends, and insights with a secure
                    full-stack platform.
                </p>
                <div className="price-box">
                    <span>Live Gold Price</span>
                    <h2>₹6,245 / gram</h2>
                    <p className="up">▲ 1.2% today</p>
                </div>
                <div className="features">
                    <div className="feature">
                        <span>📈</span>
                        <p>Real-time updates</p>
                    </div>
                    <div className="feature">
                        <span>🔒</span>
                        <p>Secure authentication</p>
                    </div>
                    <div className="feature">
                        <span>📊</span>
                        <p>Historical trends</p>
                    </div>
                </div>
            </div>

            <div className="login-right">
                <div className="login-card">
                    <h2>Welcome Back</h2>
                    <p className="subtitle">Sign in to your account</p>
                    <label>Email</label>
                    <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}/>

                    <label>Password</label>
                    <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}/>

                    {error && <p className="error">{error}</p>}

                    <button onClick={login} disabled={!email || !password}>Login</button>

                    <p className="register-text">Don’t have an account? <a href="/register">Register</a></p>
                </div>
            </div>
        </div>
    );
}

export default Login;