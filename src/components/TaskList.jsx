import { useState } from "react";
import './TaskList.css';

export default function TaskList({ list, onUpdateList, onDeleteList }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [priority, setPriority] = useState("Medium");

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

  function toggleComplete(taskId) {
    onUpdateList({
      ...list,
      tasks: list.tasks.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
    });
  }

  function deleteTask(taskId) {
    onUpdateList({ ...list, tasks: list.tasks.filter(t => t.id !== taskId) });
  }

  function deleteList() {
    const ok = window.confirm(`Delete list "${list.title}"? This cannot be undone.`);
    if (ok) onDeleteList(list.id);
  }

  return (
    <div className="task-list-card">
      <header className="task-list-header">
        <div>
          <h3>{list.title}</h3>
          <p>Date: {list.date}</p>
        </div>
        <button className="delete-button" onClick={deleteList}>Delete List</button>
      </header>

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
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {list.tasks.length === 0 && <li className="empty">No tasks yet.</li>}
        {list.tasks.map((t) => (
          <li key={t.id} className={`task-item ${t.completed ? "done" : ""}`}>
            <label className="task-main">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(t.id)}
              />
              <span className="task-title">{t.title}</span>
            </label>
            <div className="task-meta">
              <span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span>
              <span className="date">{t.date}</span>
              <button className="delete-button" onClick={() => deleteTask(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
