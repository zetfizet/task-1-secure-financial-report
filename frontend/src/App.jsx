import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [page, setPage] = useState(user ? "dashboard" : "auth_login");

  const handleLogin = (username) => {
    localStorage.setItem("user", JSON.stringify({ username }));
    setUser({ username });
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setPage("auth_login");
  };

  return (
    <>
      {page.startsWith("auth") ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          {page === "auth_login" ? (
            <Login onLoginSuccess={handleLogin} switchToRegister={() => setPage("auth_register")} />
          ) : (
            <Register switchToLogin={() => setPage("auth_login")} />
          )}
        </div>
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </>
  );
}
