import { useState } from "react";
import "./TaskList.css";
import TaskItem from "./TaskItem";
import * as BsIcons from "react-icons/bs";
import * as MdIcons from "react-icons/md";

/* -------------------------------
   FIX 1: Safe local MM/DD/YYYY formatter
-------------------------------- */
function formatMMDDYYYY(dateString) {
  if (!dateString) return "";
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  return `${month}/${day}/${year}`;
}

/* -------------------------------
   FIX 2: Local YYYY-MM-DD generator
-------------------------------- */
function getTodayLocal() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Each TaskList holds multiple tasks
export default function TaskList({ list, onUpdateList, onDeleteList }) {
  // New task input state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(() => getTodayLocal());  // FIXED
  const [priority, setPriority] = useState("Medium");

  // Sort state
  const [sortOption, setSortOption] = useState("default");

  // Priority filter
  const [filterOption, setFilterOption] = useState("all");

  // Date filter
  const [dateFilter, setDateFilter] = useState("any");

  // Editing list title/date
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(list.title);
  const [editDate, setEditDate] = useState(list.date);

  // Priority sort maps
  const priorityRankLowFirst = { Low: 0, Medium: 1, High: 2 };
  const priorityRankHighFirst = { High: 0, Medium: 1, Low: 2 };

  /* -------------------------------
     Add Task (FIX: Keep local date)
  -------------------------------- */
  function addTask(e) {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDate.trim()) return;

    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      title: taskTitle.trim(),
      date: taskDate, // stays YYYY-MM-DD
      priority,
      completed: false,
    };

    onUpdateList({ ...list, tasks: [...list.tasks, newTask] });

    setTaskTitle("");
    setTaskDate(getTodayLocal());  // FIXED
    setPriority("Medium");
  }

  // Toggle task completion
  function toggleComplete(taskId) {
    onUpdateList({
      ...list,
      tasks: list.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    });
  }

  // Edit list header
  function startEdit() {
    setEditTitle(list.title);
    setEditDate(list.date);
    setIsEditing(true);
  }

  function saveEdit() {
    const updated = {
      ...list,
      title: editTitle.trim(),
      date: editDate,
    };
    onUpdateList(updated);
    setIsEditing(false);
  }

  function cancelEdit() {
    setIsEditing(false);
  }

  // Delete single task
  function deleteTask(taskId) {
    onUpdateList({
      ...list,
      tasks: list.tasks.filter((t) => t.id !== taskId),
    });
  }

  // Delete entire list
  function deleteList() {
    const ok = window.confirm(
      `Delete list "${list.title}"? This cannot be undone.`
    );
    if (ok) onDeleteList(list.id);
  }

  /* -------------------------------
     SORTING HELPERS
  -------------------------------- */
  const compareByPriorityLowHigh = (a, b) =>
    priorityRankLowFirst[a.priority] - priorityRankLowFirst[b.priority];

  const compareByPriorityHighLow = (a, b) =>
    priorityRankHighFirst[a.priority] - priorityRankHighFirst[b.priority];

  const compareByDueDateAsc = (a, b) =>
    new Date(a.date) - new Date(b.date); // still safe, YYYY-MM-DD works

  const compareByDueDateDesc = (a, b) =>
    new Date(b.date) - new Date(a.date);

  function compareTasks(a, b) {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    if (sortOption === "priorityLowHigh") return compareByPriorityLowHigh(a, b);
    if (sortOption === "priorityHighLow") return compareByPriorityHighLow(a, b);
    if (sortOption === "dueDateAsc") return compareByDueDateAsc(a, b);
    if (sortOption === "dueDateDesc") return compareByDueDateDesc(a, b);

    return 0;
  }

  const sortedTasks =
    sortOption === "default"
      ? [...list.tasks]
      : [...list.tasks].sort(compareTasks);

  /* -------------------------------
     FILTERING
  -------------------------------- */
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const visibleTasks = sortedTasks.filter((task) => {
    if (filterOption === "low" && task.priority !== "Low") return false;
    if (filterOption === "medium" && task.priority !== "Medium") return false;
    if (filterOption === "high" && task.priority !== "High") return false;

    if (dateFilter !== "any") {
      const taskDateObj = new Date(task.date);
      taskDateObj.setHours(0, 0, 0, 0);

      if (dateFilter === "past" && !(taskDateObj < today)) return false;
      if (
        dateFilter === "today" &&
        taskDateObj.getTime() !== today.getTime()
      )
        return false;
      if (dateFilter === "upcoming" && !(taskDateObj > today)) return false;
    }

    return true;
  });

  /* -------------------------------
     JSX
  -------------------------------- */
  return (
    <div className="task-list-card">
      <header className="task-list-header">
        {!isEditing ? (
          <>
            <div>
              <h3 className="text-white">{list.title}</h3>
              <p className="text-white">{formatMMDDYYYY(list.date)}</p>
            </div>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-warning" onClick={startEdit}>
                <MdIcons.MdEdit className="text-dark me-1" />
              </button>

              <button className="btn btn-danger" onClick={deleteList}>
                <BsIcons.BsTrash className="text-dark me-1" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="form-control"
              />
              <input
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="form-control"
              />
            </div>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-primary" onClick={saveEdit}>
                Save
              </button>
              <button className="btn btn-secondary" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </>
        )}
      </header>

      {/* Add Task */}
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

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button className="btn btn-primary" type="submit">
          <BsIcons.BsFillPlusCircleFill className="text-white me-1" />
          Add Task
        </button>
      </form>

      {/* Sort + Filter Controls */}
      <div className="task-controls mb-2">
        <div className="task-sort">
          <label className="text-white me-2" htmlFor={`sort-${list.id}`}>
            Sort by:
          </label>
          <select
            id={`sort-${list.id}`}
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Default (created order)</option>
            <option value="priorityLowHigh">Priority (Low → High)</option>
            <option value="priorityHighLow">Priority (High → Low)</option>
            <option value="dueDateAsc">Due date (Ascending)</option>
            <option value="dueDateDesc">Due date (Descending)</option>
          </select>
        </div>

        <div className="task-filter">
          <label
            className="text-white me-2"
            htmlFor={`filter-${list.id}`}
          >
            Priority Filter:
          </label>
          <select
            id={`filter-${list.id}`}
            value={filterOption}
            onChange={(e) =>
              setFilterOption(e.target.value)
            }
          >
            <option value="all">All</option>
            <option value="low">Low only</option>
            <option value="medium">Medium only</option>
            <option value="high">High only</option>
          </select>
        </div>

        <div className="task-filter">
          <label
            className="text-white me-2"
            htmlFor={`date-filter-${list.id}`}
          >
            Due Date Filter:
          </label>
          <select
            id={`date-filter-${list.id}`}
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="any">Any</option>
            <option value="past">Past due</option>
            <option value="today">Today</option>
            <option value="upcoming">Upcoming</option>
          </select>
        </div>
      </div>

      {/* Task list */}
      <ul className="task-list">
        {visibleTasks.length === 0 && (
          <li className="empty">No tasks match these filters.</li>
        )}

        {visibleTasks.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={() => toggleComplete(t.id)}
            onDelete={() => deleteTask(t.id)}
            onUpdate={(updatedTask) => {
              onUpdateList({
                ...list,
                tasks: list.tasks.map((x) =>
                  x.id === updatedTask.id ? updatedTask : x
                ),
              });
            }}
          />
        ))}
      </ul>
    </div>
  );
}
