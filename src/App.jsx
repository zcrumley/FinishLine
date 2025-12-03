import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import SideBar from "./components/SideBar";
import FinishLineLogo from "./components/FinishLineLogo";
import SiteFooter from "./components/SiteFooter";
import HomePage from "./pages/HomePage";
import AllListsPage from "./pages/AllListsPage";
import TaskListPage from "./pages/TaskListPage";
import Login from "./components/Login";

import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";

// ---------- LOCAL STORAGE HELPERS ----------
const STORAGE_PREFIX = "finishline_v1_";

function loadListsForUser(username) {
  if (!username) return [];
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + username);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Error loading lists:", err);
    return [];
  }
}

function saveListsForUser(username, lists) {
  if (!username) return;
  try {
    localStorage.setItem(STORAGE_PREFIX + username, JSON.stringify(lists));
  } catch (err) {
    console.error("Error saving lists:", err);
  }
}

// ---------- MAIN APP ----------
export default function App() {
  const [lists, setLists] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // When login succeeds, Login calls onLogin(username)
  function handleLogin(username) {
    setCurrentUser(username);
    setIsLoggedIn(true);

    // Load that user's saved lists (if any)
    const storedLists = loadListsForUser(username);
    setLists(storedLists);
  }

  // Logout: go back to login screen; DO NOT clear localStorage
  function handleLogout() {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLists([]);
  }

  // Anytime lists or currentUser changes, save to localStorage
  useEffect(() => {
    if (currentUser) {
      saveListsForUser(currentUser, lists);
    }
  }, [currentUser, lists]);

  // CRUD for lists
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

  // LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="app-container">
        <header className="header-container">
          <FinishLineLogo />
        </header>
        <main className="main-content">
          <Login onLogin={handleLogin} />
        </main>
        <SiteFooter />
      </div>
    );
  }

  // MAIN APP (AFTER LOGIN)
  return (
    <Router>
      <div className="app-container">
        <header className="header-container">
          <FinishLineLogo />
        </header>

        <SideBar lists={lists} onLogout={handleLogout} />

        <main className="main-content">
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
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <SiteFooter />
      </div>
    </Router>
  );
}
