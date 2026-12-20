import { useLocation } from "react-router-dom";
import { useAuth, getInitials } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const pageTitle = location.pathname === "/tasks" ? "My Tasks" : "Dashboard";

  return (
    <header className="navbar">
      <div>
        <p className="navbar-subtitle">WORKSPACE / OVERVIEW</p>
        <h1>{pageTitle}</h1>
      </div>

      <div className="navbar-right">
        <span className="online-status">
          <span className="status-dot"></span>
          System Online
        </span>

        <div className="navbar-avatar" title={user?.email}>
          {getInitials(user?.name)}
        </div>

        <button type="button" className="secondary-button logout-button" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;