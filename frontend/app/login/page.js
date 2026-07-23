"use client";

import { useState } from "react";
import axios from "axios";

export default function Login() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    async function login() {

        try {

            const response = await axios.post(

                "http://127.0.0.1:8000/api/token/",

                {
                    username,
                    password,
                }

            );

            localStorage.setItem(
                "token",
                response.data.access
            );

            alert("Login Success");

        }

        catch {

            alert("Login Failed");

        }

    }

    return (

        <div>

            <h1>Login</h1>

            <input

                placeholder="Username"

                onChange={(e)=>setUsername(e.target.value)}

            />

            <br/><br/>

            <input

                type="password"

                placeholder="Password"

                onChange={(e)=>setPassword(e.target.value)}

            />

            <br/><br/>

            <button onClick={login}>

                Login

            </button>

        </div>

    );

}