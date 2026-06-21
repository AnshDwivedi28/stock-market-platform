import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  loginUser,
} from "../services/authService";

import { useAuth } from "../contexts/AuthContext";

function Login() {
  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      try {
        const response =
          await loginUser({
            email,
            password,
          });

        login(
          response.access_token
        );

        navigate("/");
      } catch {
        alert(
          "Invalid credentials"
        );
      }
    };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-950 text-white">
      <form
        onSubmit={
          handleSubmit
        }
        className="bg-slate-900 p-8 rounded-lg w-96"
      >
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 text-black"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 text-black"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button
          className="bg-blue-600 w-full p-3 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;