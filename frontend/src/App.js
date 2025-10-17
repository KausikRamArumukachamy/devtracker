import React, { useState } from "react";
import TaskList from "./components/TaskList";
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("accessToken"));
  const isSuperuser = localStorage.getItem("isSuperuser") === "true";

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("isSuperuser");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // ✅ Superuser sees both TaskList and AdminPanel
  return (
    <div>
      <TaskList onLogout={handleLogout} />
      {isSuperuser && <AdminPanel />} 
    </div>
  );
}

export default App;

