import React, { useState } from "react";
import { API } from "../api";

export default function Register({ switchToLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await API.post("/auth/register", form);
      setMessage("Registration successful — please login.");
      setTimeout(() => switchToLogin(), 1200);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
      <h2 className="text-center text-2xl font-semibold mb-4">🧾 Create account</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full border rounded px-3 py-2"
          placeholder="Username"
          required
        />
        <input
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border rounded px-3 py-2"
          type="password"
          placeholder="Password"
          required
        />
        <button className="w-full bg-green-600 text-white rounded py-2">Register</button>
      </form>

      {message && <p className="mt-3 text-center text-sm">{message}</p>}

      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <button onClick={switchToLogin} className="text-green-600 underline">Login</button>
      </p>
    </div>
  );
}
