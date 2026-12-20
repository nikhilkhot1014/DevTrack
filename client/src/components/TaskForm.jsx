function TaskForm({ form, editingId, saving, onChange, onSubmit, onCancel }) {
  return (
    <div className="task-form-panel">
      <div className="form-heading">
        <h3>{editingId ? "Edit Task" : "Create New Task"}</h3>

        <button type="button" className="close-button" onClick={onCancel}>
          ✕
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Task Title *</label>
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={form.title}
            onChange={onChange}
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your task..."
            value={form.description}
            onChange={onChange}
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={onChange}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={onChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={onChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update Task" : "Save Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;