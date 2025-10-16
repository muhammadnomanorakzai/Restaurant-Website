import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import { AuthContext, types } from "../../Context/UserContext/UserContext";

function Register() {
  const { state, dispatch } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value.trim(),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim() || !form.username.trim()) {
      alert("please fill all records");
      return;
    }

    const exists = state.users.find((u) => u.email === form.email);
    if (exists) {
      alert("Email already registered. Please login.");
      return;
    }

    const newUser = {
      username: form.username,
      email: form.email,
      password: form.password,
    };

    dispatch({ type: types.REGISTER, payload: newUser });

    alert("Registered successfully!");
    setForm({ username: "", email: "", password: "" });
    navigate("/Login");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 to-orange-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">
          Create Account 🍽️
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="reg-form">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />
          </div>

          <div className="reg-form">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />
          </div>

          <div className="reg-form">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              maxLength={4}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full reg-form bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition duration-200">
            Register
          </button>
        </form>

        <p className="text-center reg-form text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-600 font-medium hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
