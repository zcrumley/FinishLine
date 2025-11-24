import { useState, useEffect, useRef } from "react";
import "./CreateTaskList.css";
import * as BsIcons from "react-icons/bs";
// import * as IoIcons from "react-icons/io5";

// Helper to get today's date in YYYY-MM-DD format
function getToday() {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

// Component: lets the user open a form and create a new list (title + date)
export default function CreateTaskList({ onAddList }) {
  // Controls whether the form is visible
  const [showForm, setShowForm] = useState(false);
  // Controlled inputs for list title and date
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => getToday());

  // Ref so we can focus the title input when the form opens
  const titleInputRef = useRef(null);

  // Focus title input when form is shown
  useEffect(() => {
    if (showForm && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [showForm]);

  // Allow Escape key to cancel/close the form
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && showForm) {
        handleCancel();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showForm]);

  // Open the form UI
  function handleOpenForm() {
    setShowForm(true);
    // Make sure date is set when opening the form
    setDate((prev) => prev || getToday());
  }

  // Close and reset inputs
  function handleCancel() {
    setShowForm(false);
    setTitle("");
    setDate(getToday()); // reset to today's date instead of ""
  }

  // Validate and send the new list up to the parent (App)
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

    // Reset for next time
    setTitle("");
    setDate(getToday()); // reset to today's date instead of ""
    setShowForm(false);
  }

  // When hidden: show a single button that opens the form
  if (!showForm) {
    return (
      <div className="create-task-list">
        {/* Accessible button: announces that it opens a dialog form */}
        <button className="btn btn-primary" onClick={handleOpenForm}>
          <BsIcons.BsFillPlusCircleFill className="text-white me-1" />
          Add List
        </button>
      </div>
    );
  }

  // When visible: show the form for creating a new list
  return (
    <form
      className="create-task-list form-card"
      onSubmit={handleSubmit}
      role="dialog"
      aria-label="Create New List"
    >
      <h2 className="text-white">Create New To-Do List</h2>

      <div className="form-group">
        <label className="text-white" htmlFor="listTitle">
          List Title{" "}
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
          Date{" "}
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
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
