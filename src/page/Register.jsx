import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleRegister(e) {
        e.preventDefault();

        const user = {
            name,
            email,
            password,
        };

        localStorage.setItem(
            "financeUser",
            JSON.stringify(user)
        );

        alert("Registrstion successful");

        navigate("/login");
    }

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Create Account</h1>
                <form onSubmit={handleRegister}>
                    <input type="text"
                     placeholder="Full Name" 
                     value={name} onChange={e => setName(e.target.value)} 
                     required 
                    />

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

                    <button type="submit">Register</button>
                </form>

                <p>Already have an account?<Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}

export default Register;
