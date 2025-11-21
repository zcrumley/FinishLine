import { useState } from "react";
import "./TaskList.css";
import TaskItem from "./TaskItem";
import * as BsIcons from "react-icons/bs";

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

// Each TaskList holds multiple tasks
export default function TaskList({ list, onUpdateList, onDeleteList }) {
  // New task input state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(
    () => new Date().toISOString().split("T")[0]
  );
  const [priority, setPriority] = useState("Medium");

  // Sort state for this list
  // "default" | "priorityLowHigh" | "priorityHighLow" | "dueDateAsc" | "dueDateDesc"
  const [sortOption, setSortOption] = useState("default");

  // Priority filter state
  // "all" | "low" | "medium" | "high"
  const [filterOption, setFilterOption] = useState("all");

  // Date filter state
  // "any" | "past" | "today" | "upcoming"
  const [dateFilter, setDateFilter] = useState("any");

  // Priority mappings for different sort directions
  const priorityRankLowFirst = {
    Low: 0,
    Medium: 1,
    High: 2,
  };

  const priorityRankHighFirst = {
    High: 0,
    Medium: 1,
    Low: 2,
  };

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
      tasks: list.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    });
  }

  // Deletes a single task
  function deleteTask(taskId) {
    onUpdateList({
      ...list,
      tasks: list.tasks.filter((t) => t.id !== taskId),
    });
  }

  // Deletes the entire list
  function deleteList() {
    const ok = window.confirm(
      `Delete list "${list.title}"? This cannot be undone.`
    );
    if (ok) onDeleteList(list.id);
  }

  // ---- SORTING HELPERS ----

  const compareByPriorityLowHigh = (a, b) =>
    priorityRankLowFirst[a.priority] - priorityRankLowFirst[b.priority];

  const compareByPriorityHighLow = (a, b) =>
    priorityRankHighFirst[a.priority] - priorityRankHighFirst[b.priority];

  const compareByDueDateAsc = (a, b) =>
    new Date(a.date) - new Date(b.date);

  const compareByDueDateDesc = (a, b) =>
    new Date(b.date) - new Date(a.date);

  function compareTasks(a, b) {
    // 1. Incomplete tasks first
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1; // completed go to the bottom
    }

    // 2. Apply selected sort option
    if (sortOption === "priorityLowHigh") return compareByPriorityLowHigh(a, b);
    if (sortOption === "priorityHighLow") return compareByPriorityHighLow(a, b);
    if (sortOption === "dueDateAsc") return compareByDueDateAsc(a, b);
    if (sortOption === "dueDateDesc") return compareByDueDateDesc(a, b);

    // 3. Default: no reordering (keep created order)
    return 0;
  }

  // Make a sorted copy for display only (do NOT mutate props)
  const sortedTasks =
    sortOption === "default"
      ? [...list.tasks] // no sorting, just a copy
      : [...list.tasks].sort(compareTasks);

  // ---- FILTERING STEP: PRIORITY + DATE ----

  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize to midnight

  const visibleTasks = sortedTasks.filter((task) => {
    // Priority filter
    if (filterOption === "low" && task.priority !== "Low") return false;
    if (filterOption === "medium" && task.priority !== "Medium") return false;
    if (filterOption === "high" && task.priority !== "High") return false;

    // Date filter
    if (dateFilter !== "any") {
      const taskDateObj = new Date(task.date);
      taskDateObj.setHours(0, 0, 0, 0);

      if (dateFilter === "past" && !(taskDateObj < today)) return false;
      if (dateFilter === "today" && taskDateObj.getTime() !== today.getTime())
        return false;
      if (dateFilter === "upcoming" && !(taskDateObj > today)) return false;
    }

    return true; // passes all filters
  });

  return (
    <div className="task-list-card">
      {/* List title and delete button */}
      <header className="task-list-header">
        <div>
          <h3 className="text-white">{list.title}</h3>
          <p className="text-white">
            Date: {formatMMDDYYYY(list.date)}
          </p>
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

      {/* Sort + Filter controls */}
      <div className="task-controls mb-2">
        {/* Sort dropdown */}
        <div className="task-sort">
          <label
            className="text-white me-2"
            htmlFor={`sort-${list.id}`}
          >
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

        {/* Priority filter */}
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
            onChange={(e) => setFilterOption(e.target.value)}
          >
            <option value="all">All</option>
            <option value="low">Low only</option>
            <option value="medium">Medium only</option>
            <option value="high">High only</option>
          </select>
        </div>

        {/* Date filter */}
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

      {/* List of all tasks (after sort + filters) */}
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
          />
        ))}
      </ul>
    </div>
  );
}
