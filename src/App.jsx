import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SideBar from "./components/SideBar";
import HomePage from "./pages/HomePage";
import AllListsPage from "./pages/AllListsPage";
import TaskListPage from "./pages/TaskListPage";

import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";

export default function App() {
  const [lists, setLists] = useState([]);

  function handleAddList(newList) {
    setLists(prev => [...prev, newList]);
  }

  function handleUpdateList(updatedList) {
    setLists(prev =>
      prev.map(list => (list.id === updatedList.id ? updatedList : list))
    );
  }

  function handleDeleteList(listId) {
    setLists(prev => prev.filter(list => list.id !== listId));
  }

  return (
    <Router>
      <div className="app-container">

        {/* HEADER */}
        <header className="header-container">
          <h1 className="header-logo">🏁 FinishLine 🏁</h1>
        </header>

        {/* SLIDE-OUT SIDEBAR */}
        <SideBar lists={lists} />

        {/* MAIN CONTENT AREA */}
        <main className="p-3">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  lists={lists}
                  onAddList={handleAddList}
                  onUpdateList={handleUpdateList}
                  onDeleteList={handleDeleteList}
                />
              }
            />

            <Route
              path="/lists"
              element={
                <AllListsPage
                  lists={lists}
                  onAddList={handleAddList}
                  onUpdateList={handleUpdateList}
                  onDeleteList={handleDeleteList}
                />
              }
            />

            <Route
              path="/lists/:listId"
              element={
                <TaskListPage
                  lists={lists}
                  onAddList={handleAddList}
                  onUpdateList={handleUpdateList}
                  onDeleteList={handleDeleteList}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
