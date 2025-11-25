import React, { useState } from "react";
import "./TaskList.css"; // Reuse your existing styles (or make a TaskItem.css later)
import * as BsIcons from "react-icons/bs";
import * as MdIcons from "react-icons/md";

/* -----------------------------------------
   FIX: Format YYYY-MM-DD → MM/DD/YYYY
   WITHOUT using new Date() (avoids timezone shifts)
------------------------------------------ */
function formatMMDDYYYY(dateString) {
  if (!dateString) return "";
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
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
 *  - onToggle: function(taskId)
 *  - onDelete: function(taskId)
 *  - onUpdate: function(updatedTask)
 */
export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  /* -----------------------------------------
     FIX: Overdue checks STILL need real dates.
     BUT this is safe because YYYY-MM-DD parses correctly.
  ------------------------------------------ */
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const taskDateObj = new Date(task.date);
  taskDateObj.setHours(0, 0, 0, 0);

  const isOverdue =
    !task.completed && taskDateObj < today;

  // Editing state for this task
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDate, setEditDate] = useState(task.date);
  const [editPriority, setEditPriority] = useState(task.priority);

  function startEdit() {
    setEditTitle(task.title);
    setEditDate(task.date);
    setEditPriority(task.priority);
    setIsEditing(true);
  }

  function saveEdit() {
    const updatedTask = {
      ...task,
      title: editTitle.trim(),
      date: editDate,
      priority: editPriority,
    };

    onUpdate(updatedTask);
    setIsEditing(false);
  }

  function cancelEdit() {
    setIsEditing(false);
  }

  return (
    <li className={`task-item ${task.completed ? "done" : ""}`}>
      {!isEditing ? (
        <>
          {/* NORMAL MODE */}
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

            {/* EDIT BUTTON */}
            <button className="btn btn-warning" onClick={startEdit}>
              <MdIcons.MdEdit className="text-dark me-1" />
            </button>

            {/* DELETE BUTTON */}
            <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
              <BsIcons.BsTrash className="text-dark me-1" />
            </button>
          </div>
        </>
      ) : (
        <>
          {/* EDIT MODE */}
          <div className="task-add-form" style={{ flex: 1 }}>
            {/* Title */}
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Task name"
            />

            {/* Date */}
            <input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />

            {/* Priority */}
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            {/* Save */}
            <button className="btn btn-primary" onClick={saveEdit}>
              Save
            </button>

            {/* Cancel */}
            <button className="btn btn-secondary" onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </>
      )}
    </li>
  );
}
