import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        const savedUser = JSON.parse(
            localStorage.getItem("financeUser")
        );

        if (!savedUser) {
            alert("Please register first!");
            return;
        }

        if (
            email === savedUser.email &&
            password === savedUser.password
        ) {
            alert("Login successful!");
            localStorage.setItem("isLoggedIn", "true");
            navigate("/dashboard");
        } else {
            alert("Incorrect email or password!");
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Welcome Back</h1>
                <p>Login to your finance account.</p>
                <form onSubmit={handleLogin}>
                    <input type="email"
                     placeholder="Email Address" 
                     value={email} onChange={e => setEmail(e.target.value)} 
                     required 
                    />

                    <input type="password"
                     placeholder="Password" 
                     value={password} onChange={e => setPassword(e.target.value)} 
                     required 
                    />

                    <button type="submit">Login</button>
                </form>

                <p>Don't have an account?<Link to="/">Register</Link></p>
            </div>
        </div>
    );
}

export default Login;