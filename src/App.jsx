import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import SideBar from "./components/SideBar";
import FinishLineLogo from "./components/FinishLineLogo";
import SiteFooter from "./components/SiteFooter";
import HomePage from "./pages/HomePage";
import AllListsPage from "./pages/AllListsPage";
import TaskListPage from "./pages/TaskListPage";

import Login from "./components/Login";
// import Logout from "./components/Logout"; // no longer needed

import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";

export default function App() {
  const [lists, setLists] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleAddList(newList) {
    setLists((prev) => [...prev, newList]);
  }

  function handleUpdateList(updatedList) {
    setLists((prev) =>
      prev.map((list) =>
        list.id === updatedList.id ? updatedList : list
      )
    );
  }

  function handleDeleteList(listId) {
    setLists((prev) => prev.filter((list) => list.id !== listId));
  }

  function handleLogin() {
    setIsLoggedIn(true);
  }

  function handleLogout() {
    setIsLoggedIn(false);
  }

  // -----------------------------
  // LOGIN SCREEN
  // -----------------------------
  if (!isLoggedIn) {
    return (
      <div className="app-container">
        <header className="header-container">
          <FinishLineLogo />
        </header>

        <Login onLogin={handleLogin} />

        {/* FOOTER ON LOGIN PAGE */}
        <SiteFooter />
      </div>
    );
  }

  // -----------------------------
  // MAIN APP (AFTER LOGIN)
  // -----------------------------
  return (
    <Router>
      <div className="app-container">

        {/* HEADER */}
        <header className="header-container">
          <FinishLineLogo />
        </header>

        {/* SIDEBAR */}
        <SideBar lists={lists} onLogout={handleLogout} />

        {/* MAIN CONTENT */}
        <main className="main-content">
          <Routes>

            {/* HOME / ADD LIST */}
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

            {/* ALL LISTS */}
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

            {/* SINGLE LIST */}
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

            {/* Redirect anything unknown back home */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>
        </main>

        {/* FOOTER */}
        <SiteFooter />
      </div>
    </Router>
  );
}
