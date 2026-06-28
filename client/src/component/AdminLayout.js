import React, { useState, useEffect, useRef } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

const Sidebar = ({ collapsed, toggleSidebar }) => {
  const [showSubmenu, setShowSubmenu] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <span className="brand">ADMIN PANEL</span>}
        <button className="toggle-btn" onClick={toggleSidebar}>
          ☰
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/admin/users" className="sidebar-item">
          <span>👥</span> {!collapsed && "Users"}
        </NavLink>

        <div
          className="sidebar-item"
          onClick={() => !collapsed && setShowSubmenu(!showSubmenu)}
        >
          <span>🎓</span> {!collapsed && "University ▾"}
        </div>

        {!collapsed && showSubmenu && (
          <div className="submenu">
            <NavLink to="/admin/universityAdmin" className="submenu-item">
              University
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
};

const Header = () => {
  const [showProfile, setShowProfile] = useState(false);
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    setShowProfile(false);
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-right" ref={dropdownRef}>
        <div
          className="profile-trigger"
          onClick={() => setShowProfile(!showProfile)}
        >
          Admin User ▼
        </div>

        {showProfile && (
          <div className="profile-dropdown">
            <button onClick={() => alert("Settings")}>Settings</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </header>
  );
};

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="admin-container">
      <Sidebar
        collapsed={collapsed}
        toggleSidebar={() => setCollapsed(!collapsed)}
      />

      <div className={`main-content ${collapsed ? "collapsed" : ""}`}>
        <Header />

        <main className="page-view">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
