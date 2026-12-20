function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="task-item">
      <div className="task-item-content">
        <h3>{task.title}</h3>

        <p>{task.description || "No description provided"}</p>

        <div className="task-meta">
          <span className={`task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
            {task.status}
          </span>

          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority} Priority
          </span>

          {task.dueDate && (
            <span className="due-date">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="edit-button" onClick={() => onEdit(task)}>
          Edit
        </button>

        <button className="delete-button" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;