import { useState, useEffect, useRef } from "react";
import './CreateTaskList.css';

export default function CreateTaskList({ onAddList }) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const titleInputRef = useRef(null);

  useEffect(() => {
    if (showForm && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [showForm]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && showForm) {
        handleCancel();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showForm]);

  function handleOpenForm() {
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setTitle("");
    setDate("");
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
    setDate("");
    setShowForm(false);
  }

  if (!showForm) {
    return (
      <div className="create-task-list">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleOpenForm}
          aria-haspopup="dialog"
          aria-expanded="false"
        >
          + Add List
        </button>
      </div>
    );
  }

  return (
    <form
      className="create-task-list form-card"
      onSubmit={handleSubmit}
      role="dialog"
      aria-label="Create New List"
    >
      <h2>Create New To-Do List</h2>

      <div className="form-group">
        <label htmlFor="listTitle">List Title  </label>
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
        <label htmlFor="listDate">Date  </label>
        <input
          id="listDate"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="add-list-button">
          Add
        </button>
        <button type="button" className="cancel-list-button" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
