const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

let tasks = [
  { id: 1, title: "Test GitHub Push" },
  { id: 2, title: "Run Full Stack App" }
];

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = String(req.body.title || "").trim();

  if (!title) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const task = {
    id: Date.now(),
    title
  };

  tasks.push(task);
  res.status(201).json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(task => task.id !== id);
  res.json({ message: "Task deleted" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
