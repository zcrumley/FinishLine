import { useState, useEffect, useRef } from "react";
import "./CreateTaskList.css";
import * as BsIcons from "react-icons/bs";

// Local fix: avoid UTC conversion
function getTodayLocal() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CreateTaskList({ onAddList }) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getTodayLocal);

  const titleInputRef = useRef(null);

  // Focus when form opens
  useEffect(() => {
    if (showForm && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [showForm]);

  // ESC closes form
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape" && showForm) handleCancel();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [showForm]);

  function handleOpenForm() {
    setShowForm(true);
    setDate(getTodayLocal());
  }

  function handleCancel() {
    setShowForm(false);
    setTitle("");
    setDate(getTodayLocal());
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !date.trim()) {
      alert("Please enter both a list title and a date.");
      return;
    }

    const newList = {
      id: Date.now(),
      title,
      date,
      tasks: [],
    };

    onAddList(newList);

    setTitle("");
    setDate(getTodayLocal());
    setShowForm(false);
  }

  // CLOSED — button only
  if (!showForm) {
    return (
      <div className="create-task-list">
        <button className="btn btn-primary" onClick={handleOpenForm}>
          <BsIcons.BsFillPlusCircleFill className="text-white me-1" />
          Add List
        </button>
      </div>
    );
  }

  // OPEN — full form
  return (
    <form
      className="create-task-list form-card"
      onSubmit={handleSubmit}
      role="dialog"
      aria-label="Create New To-Do List"
    >
      <h2 className="text-white">Create New To-Do List</h2>

      <div className="form-group">
        <label className="text-white" htmlFor="listTitle">
          List Title
        </label>
        <input
          id="listTitle"
          ref={titleInputRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Shopping List"
        />
      </div>

      <div className="form-group">
        <label className="text-white" htmlFor="listDate">
          Date
        </label>
        <input
          id="listDate"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary m-2">
          Add
        </button>
        <button type="button" className="btn btn-danger" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
