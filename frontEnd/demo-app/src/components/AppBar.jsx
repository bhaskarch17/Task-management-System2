import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/dashboard.css";

function AppBar() {
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        const res = await axios.get(
          "http://localhost:5000/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);

      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // ONLY token now
    setUser(null);
    setShowProfile(false);
    navigate("/login");
  };

  return (
    <div className="appbar">

      {/* LEFT NAV */}
      <div className="nav-left">
        <h2 className="logo">MyApp</h2>

        <Link to="/dashboard">Home</Link>
        <Link to="/task">Task</Link>
        <Link to="/about">About Us</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/contact">Contact Us</Link>
      </div>

      {/* RIGHT PROFILE */}
      <div className="nav-right">
        <button
          className="profile-btn"
          onClick={() => setShowProfile(!showProfile)}
        >
          {user ? user.firstName : "Profile"} 👤
        </button>

        {showProfile && (
          <div className="profile-dropdown">
            {user ? (
              <>
                <p><b>Name:</b> {user.firstName} {user.lastName}</p>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Mobile:</b> {user.mobile}</p>
                <p><b>Gender:</b> {user.gender}</p>

                <button className="logout-btn" onClick={handleLogout}>
                  Sign Out
                </button>
              </>
            ) : (
              <p>No user logged in</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AppBar;