import Task from "../models/Task.js";

const ALLOWED_FIELDS = ["title", "description", "status", "priority", "dueDate"];

// Pick only fields a client is allowed to set (blocks changing `user`)
const pickAllowed = (body = {}) => {
  const data = {};
  if (!body || typeof body !== "object" || Array.isArray(body)) return data;
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  if ("dueDate" in data) data.dueDate = data.dueDate || null;
  return data;
};

const validationMessage = (error) => {
  if (error.name === "ValidationError") {
    return Object.values(error.errors)[0]?.message || "Invalid task data";
  }
  if (error.name === "CastError") return "Invalid task data";
  return null;
};

// @desc    Create a new task for the logged-in user
// @route   POST /api/tasks
export const createTask = async (req, res) => {
  try {
    const data = pickAllowed(req.body);

    if (typeof data.title !== "string" || !data.title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }
    data.title = data.title.trim();
    if (data.title.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Task title cannot exceed 100 characters",
      });
    }

    const task = await Task.create({ ...data, user: req.user._id });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    const message = validationMessage(error);
    res.status(message ? 400 : 500).json({
      success: false,
      message: message || "Unable to create task",
    });
  }
};

// @desc    Get all tasks of the logged-in user
// @route   GET /api/tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load tasks",
    });
  }
};

// @desc    Get a single task (only if owned by the user)
// @route   GET /api/tasks/:id
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    res.status(500).json({ success: false, message: "Unable to load task" });
  }
};

// @desc    Update a task (only if owned by the user)
// @route   PUT /api/tasks/:id
export const updateTask = async (req, res) => {
  try {
    const updates = pickAllowed(req.body);

    if ("title" in updates) {
      if (typeof updates.title !== "string" || !updates.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title is required",
        });
      }
      updates.title = updates.title.trim();
      if (updates.title.length > 100) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot exceed 100 characters",
        });
      }
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    const message = validationMessage(error);
    res.status(message ? 400 : 500).json({
      success: false,
      message: message || "Unable to update task",
    });
  }
};

// @desc    Delete a task (only if owned by the user)
// @route   DELETE /api/tasks/:id
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    res.status(500).json({ success: false, message: "Unable to delete task" });
  }
};