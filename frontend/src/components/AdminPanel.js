import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch(() => setError("You are not authorized to view users."));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    deleteUser(id)
      .then(() => setUsers((prev) => prev.filter((u) => u.id !== id)))
      .catch(() => alert("Failed to delete user."));
  };

  return (
    <div className="admin-container">
      <h2>Admin User Management</h2>
      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Superuser</th>
            <th>Date Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.is_superuser ? "✅" : "❌"}</td>
              <td>{new Date(u.date_joined).toLocaleString()}</td>
              <td>
                {!u.is_superuser && (
                  <button onClick={() => handleDelete(u.id)}>Delete</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;
