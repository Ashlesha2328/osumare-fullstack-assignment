const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

// Temporary in-memory storage
let tasks = [];
let nextId = 1;

// GET: Check API
app.get("/", (req, res) => {
  res.status(200).send("Task Management API is running!");
});

// GET: Retrieve all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// GET: Retrieve task by ID
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.status(200).json(task);
});

// POST: Create a new task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      message: "Valid title and description are required"
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description.trim()
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task created successfully",
    task: newTask
  });
});

// PUT: Update task by ID
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      message: "Valid title and description are required"
    });
  }

  task.title = title.trim();
  task.description = description.trim();

  res.status(200).json({
    message: "Task updated successfully",
    task: task
  });
});

// DELETE: Delete task by ID
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  res.status(200).json({
    message: "Task deleted successfully",
    task: deletedTask[0]
  });
});

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});