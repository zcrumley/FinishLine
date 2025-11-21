import React, { useState } from "react";
import { FaBars, FaArrowLeft, FaListUl, FaPlus } from "react-icons/fa";
import { FaPenToSquare } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import "./SideBar.css";

export default function SideBar({ lists }) {
  const [sideBar, setSideBar] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setSideBar(prev => !prev);

  function goToHomePage(e) {
    e.stopPropagation();
    navigate("/");
    setSideBar(false);
  }

  function goToAllLists(e) {
    e.stopPropagation();
    navigate("/lists");
    setSideBar(false);
  }

  function goToList(e, id) {
    e.stopPropagation();
    navigate(`/lists/${id}`);
    setSideBar(false);
  }
  

  return (
    <>
      {/* HAMBURGER ICON */}
      <div className="sidebar">
        {/* {!sideBar && (
          <button className="menu-bars" onClick={toggleSidebar}>
            <FaBars color="black" />
          </button>
        )} */}
          <button className={!sideBar ? "menu-bars active" : "menu-bars"} onClick={toggleSidebar}>
            <FaBars color="white" />
          </button>

      </div>

      {/* SLIDE-OUT MENU */}
      <nav className={sideBar ? "nav-menu active" : "nav-menu"}>
        <ul className="nav-menu-items">

          {/* CLOSE ARROW */}
          <li className="navbar-toggle">
            <button className="menu-bars active" onClick={toggleSidebar}>
              <FaArrowLeft />
            </button>
          </li>

          {/* ADD LIST NAV LINK */}
          <li className="nav-text">
            <button className="sidebar-btn" onClick={goToHomePage}>
              <FaPlus className="me-2" />
              Add List
            </button>
          </li>

          {/* ALL LISTS */}
          <li className="nav-text">
            <button className="sidebar-btn" onClick={goToAllLists}>
              <FaPenToSquare className="me-2" />
              All Lists
            </button>
          </li>

          {/* DYNAMIC LISTS */}
          {lists.map(list => (
            <li key={list.id} className="nav-text">
              <button
                className="sidebar-btn"
                onClick={e => goToList(e, list.id)}
              >
                <FaPenToSquare className="me-2" />
                {list.title}
              </button>
            </li>
          ))}
            {/* LOGOUT BUTTON */}
              <li className="nav-text">
                <button
                  className="sidebar-btn logout-btn"
                  onClick={() => {toggleSidebar(); 
                  navigate("/logout")}}>
                    <FaArrowLeft className="me-2" />Logout</button>
              </li>                
   

        </ul>
      </nav>
    </>
  );
}
