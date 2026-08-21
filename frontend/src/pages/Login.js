import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const loginHandler = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                "http://localhost:8000/api/v1/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (data.success) {

                alert("Login successful!");

                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                navigate("/");

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Server error");

        }
    };

    return (

        <div className="login-container">

            <h1>JVL Cart</h1>

            <h2>Login</h2>

            <form onSubmit={loginHandler}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

            <p>
                Don't have an account?{" "}
                <Link to="/register">
                    Register
                </Link>
            </p>

        </div>
    );
}

export default Login;