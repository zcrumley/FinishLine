import { useState } from "react";
import CreateTaskList from "./components/CreateTaskList";
import TaskList from "./components/TaskList";
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';

// Main app component – manages all task lists
export default function App() {
  // Holds an array of all the user's task lists
  const [lists, setLists] = useState([]);

  // Adds a new list created in the CreateTaskList component
  function handleAddList(newList) {
    setLists(prev => [...prev, newList]);
  }

  // Updates a specific list (like when tasks are added or marked done)
  function handleUpdateList(updatedList) {
    setLists(prev => prev.map(l => (l.id === updatedList.id ? updatedList : l)));
  }

  // Deletes a list by its ID
  function handleDeleteList(listId) {
    setLists(prev => prev.filter(l => l.id !== listId));
  }

  // App layout
  return (
    <div className="app-container">
      {/* App header */}
      <h1 className="header-logo"> 🏁 FinishLine 🏁</h1>

      {/* Component to create a new list */}
      <CreateTaskList onAddList={handleAddList} />

      {/* Displays all lists */}
      <section className="list-display">
        {lists.map((list) => (
          <TaskList
            key={list.id}
            list={list}
            onUpdateList={handleUpdateList}
            onDeleteList={handleDeleteList}
          />
        ))}
      </section>
    </div>
  );
}
