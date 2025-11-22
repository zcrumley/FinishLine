import React from "react";
import "./TaskList.css"; // Reuse your existing styles (or make a TaskItem.css later)
import * as BsIcons from "react-icons/bs";
import * as MdIcons from "react-icons/md";

// Helper: format YYYY-MM-DD → MM/DD/YYYY for display
function formatMMDDYYYY(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;

  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const year = d.getFullYear();
  return `${month}/${day}/${year}`;
}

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
          {formatMMDDYYYY(task.date)}
        </span>
        {/* EDIT TASK BUTTON */}
        <button
          className="btn btn-warning"
          onClick={() => alert("Edit Task Coming Soon")}
        >
          <MdIcons.MdEdit className="text-dark me-1" />
        </button>
        {/* DELETE TASK BUTTON*/}
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          <BsIcons.BsTrash className="text-dark me-1" />
        </button>
      </div>
    </li>
  );
}
