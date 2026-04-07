import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      alert("Login Successful ✅");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* 🔥 Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Login to your Account
        </h2>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email Address"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-red-500 text-white py-2 rounded-lg mt-6 hover:bg-gray-800 transition"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-red-500 font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
