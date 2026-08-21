// "http://localhost:8000/api/v1/register"
// "http://localhost:8000/api/v1/login"

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const registerHandler = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                "http://localhost:8000/api/v1/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (data.success) {

                alert("Registration successful!");

                navigate("/login");

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Server error");

        }
    };


    return (
        <div className="register-page">

            <div className="register-box">

                <h1>JVL Cart</h1>

                <h2>Create Account</h2>

                <form onSubmit={registerHandler}>

                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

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
                        Register
                    </button>

                </form>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;