import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  registerUser,
} from "../services/authService";

function Register() {
  const navigate =
    useNavigate();

  const [username, setUsername] =
    useState("");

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
        await registerUser({
          username,
          email,
          password,
        });

        alert(
          "Registration Successful"
        );

        navigate(
          "/login"
        );
      } 
      catch (error: any) {
  console.log(error);

  console.log(error.response);

  alert(
    JSON.stringify(
      error.response?.data
    )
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
          Register
        </h1>

        <input
          placeholder="Username"
          className="w-full p-3 mb-4 text-black"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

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
          className="bg-green-600 w-full p-3 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;