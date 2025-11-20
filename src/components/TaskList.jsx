import { useState } from "react";
import './TaskList.css';
import TaskItem from './TaskItem';
import * as BsIcons from "react-icons/bs";

// Each TaskList holds multiple tasks
export default function TaskList({ list, onUpdateList, onDeleteList }) {
  const [taskTitle, setTaskTitle] = useState("");  // new task input
  const [taskDate, setTaskDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [priority, setPriority] = useState("Medium");

  // Adds a new task to this list
  function addTask(e) {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDate.trim()) return;
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      title: taskTitle.trim(),
      date: taskDate,
      priority,
      completed: false,
    };
    onUpdateList({ ...list, tasks: [...list.tasks, newTask] });
    setTaskTitle("");
    setTaskDate(new Date().toISOString().split("T")[0]);
    setPriority("Medium");
  }

  // Toggles whether a task is complete
  function toggleComplete(taskId) {
    onUpdateList({
      ...list,
      tasks: list.tasks.map(t =>
        (t.id === taskId ? { ...t, completed: !t.completed } : t)
      ),
    });
  }

  // Deletes a single task
  function deleteTask(taskId) {
    onUpdateList({ ...list, tasks: list.tasks.filter(t => t.id !== taskId) });
  }

  // Deletes the entire list
  function deleteList() {
    const ok = window.confirm(`Delete list "${list.title}"? This cannot be undone.`);
    if (ok) onDeleteList(list.id);
  }

  return (
    <div className="task-list-card">
      {/* List title and delete button */}
      <header className="task-list-header">
        <div>
          <h3 className="text-white">{list.title}</h3>
          <p className="text-white">Date: {list.date}</p>
        </div>
        <button className="btn btn-danger" onClick={deleteList}>
          <BsIcons.BsTrash className="text-dark me-1" />
        </button>
      </header>

      {/* Form to add a task */}
      <form className="task-add-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter Task Here"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />
        <input
          type="date"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button className="btn btn-primary" type="submit">
          <BsIcons.BsFillPlusCircleFill className="text-white me-1" />Add Task
        </button>
        
      </form>

      {/* List of all tasks */}
      <ul className="task-list">
        {list.tasks.length === 0 && <li className="empty">No tasks yet.</li>}
        {list.tasks.map((t) => (
          // <li key={t.id} className={`task-item ${t.completed ? "done" : ""}`}>
          //   <label className="task-main">
          //     <input
          //       type="checkbox"
          //       checked={t.completed}
          //       onChange={() => toggleComplete(t.id)}
          //     />
          //     <span className="task-title">{t.title}</span>
          //   </label>
          //   <div className="task-meta">
          //     <span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span>
          //     <span className="date">{t.date}</span>
          //     <button className="delete-button" onClick={() => deleteTask(t.id)}>Delete</button>
          //   </div>
          // </li>

          //Create a TaskItem component and use it here.
          <TaskItem
            key={t.id}
            task={t}
            onToggle={() => toggleComplete(t.id)}
            onDelete={() => deleteTask(t.id)}
          />
        ))}
      </ul>
    </div>
  );
}
