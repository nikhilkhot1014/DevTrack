import { NavLink } from "react-router-dom";
import { useAuth, getInitials } from "../context/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">D</div>
        <h2>DevTrack</h2>
      </div>

      <p className="sidebar-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink
          to="/tasks"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          <span>☑</span> My Tasks
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="profile-avatar">{getInitials(user?.name)}</div>
        <div>
          <strong>{user?.name || "Developer"}</strong>
          <small>{user?.email || "DevTrack Workspace"}</small>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;