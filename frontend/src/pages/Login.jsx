import React, { useState } from "react";
import { API } from "../api";

export default function Login({ onLoginSuccess, switchToRegister }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await API.post("/auth/login", form);
      // backend returns { username }
      onLoginSuccess(res.data.username);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
      <h2 className="text-center text-2xl font-semibold mb-4">🔐 Secure File Exchange</h2>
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
        <button className="w-full bg-indigo-600 text-white rounded py-2">Login</button>
      </form>

      {error && <p className="mt-3 text-red-500 text-sm text-center">{error}</p>}

      <p className="mt-4 text-center text-sm">
        Dont have an account?{" "}
        <button onClick={switchToRegister} className="text-indigo-600 underline">Register</button>
      </p>
    </div>
  );
}
