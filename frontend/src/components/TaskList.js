import React, { useEffect, useState } from "react";
import { getTasks, deleteTask, patchTask } from "../api";
import TaskForm from "./TaskForm";
import "./TaskList.css";

const TaskList = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    getTasks()
      .then((res) => setTasks(res.data))
      .catch((err) => {
        console.log(err);
        if (err.response && err.response.status === 401) {
          handleLogout();
        }
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreated = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]); // ✅ functional update
  };

  const handleDelete = (id) => {
    deleteTask(id)
      .then(() => setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id)))
      .catch((err) => console.log(err));
  };

  const toggleComplete = (task) => {
    patchTask(task.id, { completed: !task.completed })
      .then((res) =>
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === task.id ? res.data : t))
        )
      )
      .catch((err) => console.log(err));
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    onLogout();
  };

  return (
    <div className="task-list-container">
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <h1>Tasks</h1>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#e63946",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <TaskForm onTaskCreated={handleTaskCreated} />

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div className="task-title" onClick={() => toggleComplete(task)}>
              {task.title} — {task.completed ? "✅" : "❌"}
            </div>
            <div className="task-description">
              {task.description || <i>No description</i>}
            </div>
            <button onClick={() => handleDelete(task.id)} className="delete-button">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
