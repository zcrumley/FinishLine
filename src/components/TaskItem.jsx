import React, { useState } from "react";
import "./TaskList.css"; // Reuse your existing styles (or make a TaskItem.css later)
import * as BsIcons from "react-icons/bs";

/**
 * TaskItem Component
 * ------------------
 * Represents a single task within a list.
 * Handles visual display, completion toggling, and delete action.
 *
 * Props:
 *  - task: { id, title, date, priority, completed }
 *  - onToggle: function(taskId) – toggles completion
 *  - onDelete: function(taskId) – deletes this task
 */
export default function TaskItem({ task, onToggle, onDelete }) {
  // Determine if the task is overdue
  const isOverdue = !task.completed && new Date(task.date) < new Date();

  return (
    <li className={`task-item ${task.completed ? "done" : ""}`}>
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title text-white">{task.title}</span>
      </label>
      <div className="task-meta">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <span className={`date ${isOverdue ? "overdue" : ""}`}>
          {task.date}
        </span>
        {/* <button
          className="btn btn-danger mx-auto d-block"
          onClick={() => onDelete(task.id)}
          title="Delete this task"
        >
          <i className="bi bi-trash me-1 text-dark"></i>
        </button> */}
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          <BsIcons.BsTrash className="text-dark me-1" />
        </button>      
      </div>
    </li>
  );
}
