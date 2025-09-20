import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Redirect logged-in users away from /auth
    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if (isLoggedIn) {
            navigate("/", { replace: true });
        }
    }, [navigate]);

    const handleLogin = (e) => {
        e.preventDefault();

        if (email && password) {
            localStorage.setItem("isLoggedIn", true);
            navigate("/", { replace: true });
        } else {
            alert("Please enter valid credentials");
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (email && password) {
            alert("Registered successfully!");
            setIsLogin(true);
        } else {
            alert("Please fill all fields");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <div className="auth-header">
                    <div className={`tab-indicator ${isLogin ? 'left' : 'right'}`}></div>
                    <h2 onClick={() => setIsLogin(true)} className={isLogin ? "active" : ""}>
                        Login
                    </h2>
                    <h2 onClick={() => setIsLogin(false)} className={!isLogin ? "active" : ""}>
                        Register
                    </h2>
                </div>

                {isLogin ? (
                    <form className="auth-form" onSubmit={handleLogin}>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button type="submit">Login</button>
                    </form>
                ) : (
                    <form className="auth-form" onSubmit={handleRegister}>
                        <input type="text" placeholder="Full Name" required />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button type="submit">Register</button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Auth;
