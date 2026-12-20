import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
  priority: "Medium",
  dueDate: "",
};

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchTasks = async () => {
    try {
      setError("");
      const response = await getTasks();
      setTasks(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Unable to load tasks. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
    setError("");
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "Pending",
      priority: task.priority || "Medium",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const taskData = {
        ...form,
        title: form.title.trim(),
        dueDate: form.dueDate || null,
      };

      if (editingId) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      closeForm();
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      setError("");
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const term = search.toLowerCase();
    const searchMatch =
      task.title.toLowerCase().includes(term) ||
      (task.description || "").toLowerCase().includes(term);
    const statusMatch = statusFilter === "All" || task.status === statusFilter;
    const priorityMatch = priorityFilter === "All" || task.priority === priorityFilter;

    return searchMatch && statusMatch && priorityMatch;
  });

  return (
    <section className="tasks-page">
      <div className="tasks-header">
        <div>
          <h2>Manage Your Tasks</h2>
          <p>Create, organize and track your development work.</p>
        </div>

        <button className="primary-button" onClick={openCreateForm}>
          + Create Task
        </button>
      </div>

      {error && <div className="tasks-error">{error}</div>}

      {showForm && (
        <TaskForm
          form={form}
          editingId={editingId}
          saving={saving}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}

      <div className="task-filters">
        <input
          type="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
          <option value="All">All Priorities</option>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
      </div>

      <div className="tasks-list">
        {loading ? (
          <div className="tasks-empty">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="tasks-empty">
            <h3>No tasks found</h3>
            <p>Create a task or change your search and filters.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <p className="task-count">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>
    </section>
  );
}

export default Tasks;