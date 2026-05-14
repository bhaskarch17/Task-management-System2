// Layout.jsx
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LayoutDashboard, ClipboardList, LogOut, Sun, Moon } from "lucide-react";
import "../styles/dashboard.css";

function Layout() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

 return (
  <div className="dashboard-container">

    {/* SIDEBAR */}
    <div className="sidebar">

      <div>
        <h2 className="logo">One Premium</h2>

        <div className="menu">

          <div
            className="menu-item"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/task")}
          >
            <ClipboardList size={20} />
            <span>Task</span>
          </div>

          {/* THEME TOGGLE */}
          <div
            className="menu-item"
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}

            <span>
              {theme === "dark"
                ? "Light Mode"
                : "Dark Mode"}
            </span>
          </div>

        </div>
      </div>

      {/* LOGOUT */}
      <div
        className="menu-item logout"
        onClick={() => navigate("/login")}
      >
        <LogOut size={20} />
        <span>Logout</span>
      </div>

    </div>

    {/* PAGE CONTENT */}
    <div className="main-content">
      <Outlet />
    </div>

  </div>
);
}

export default Layout;