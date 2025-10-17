import React, { useState } from "react";
import { createTask } from "../api";
import "./TaskForm.css";

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const taskData = { title, description, completed };
    console.log("Creating task with data:", JSON.stringify({ title, description, completed })); // ✅ debug payload

    createTask(taskData)
        .then((res) => {
        console.log("Task created:", res.data); // ✅ debug response
        onTaskCreated(res.data);
        setTitle("");
        setDescription("");
        setCompleted(false);
        })
        .catch((err) => {
        console.error("Error creating task:", err.response ? err.response.data : err);
        });
    };


  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
      />
      <label className="completed-checkbox">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
        Completed
      </label>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;
