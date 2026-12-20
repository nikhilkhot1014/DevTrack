
import { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await getTasks();

        // Backend returns tasks inside the data property.
        setTasks(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError("Unable to load tasks. Please check the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      count: totalTasks,
      symbol: "▦",
      color: "blue"
    },
    {
      title: "Completed",
      count: completedTasks,
      symbol: "✓",
      color: "green"
    },
    {
      title: "Pending",
      count: pendingTasks,
      symbol: "◷",
      color: "orange"
    },
    {
      title: "In Progress",
      count: inProgressTasks,
      symbol: "↗",
      color: "purple"
    }
  ];

  if (loading) {
    return <div className="dashboard-message">Loading dashboard...</div>;
  }

  return (
    <section className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Welcome, {user?.name || "Developer"}</h2>
          <p>Track your development work and stay productive.</p>
        </div>
      </div>

      {error ? (
        <p className="error-message" role="alert">{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>
                  {stat.symbol}
                </div>

                <div>
                  <p>{stat.title}</p>
                  <h2>{stat.count}</h2>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-section">
            <div className="section-heading">
              <div>
                <h2>Recent Tasks</h2>
                <p>Your latest tasks appear here.</p>
              </div>
            </div>

            {tasks.length === 0 ? (
              <div className="empty-state">
                <h3>No tasks yet</h3>
                <p>Create your first task to get started with DevTrack.</p>
              </div>
            ) : (
              <div className="recent-tasks">
                {tasks.slice(0, 5).map((task) => (
                  <div className="recent-task" key={task._id}>
                    <div className="task-info">
                      <h3>{task.title}</h3>
                      <p>{task.description || "No description provided"}</p>
                    </div>

                    <span
                      className={`task-status ${task.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {task.status}
                    </span>

                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default Dashboard;
