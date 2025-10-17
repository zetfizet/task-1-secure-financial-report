import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="flex items-center gap-3">
        <span className="text-xl font-semibold">🔒 Secure File Exchange</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-medium">{user.username}</span>
        <button onClick={onLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
      </div>
    </nav>
  );
}
