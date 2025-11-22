const express = require("express");
const path = require("path");
const Task = require("../Models/Task");
const auth = require("../middleware/authMiddle");

const router = express.Router();

// Home Page (HTML)
router.get("/home", auth, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/home.html"));
});

// API to get tasks
router.get("/api/tasks", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

// Add task
router.post("/add", auth, async (req, res) => {
  await Task.create({
    text: req.body.text,
    userId: req.user.id
  });

  res.redirect("/tasks/home");
});

// Delete by ID
router.get("/delete/:id", auth, async (req, res) => {
  await Task.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.redirect("/tasks/home");
});

// Delete all
router.get("/delete-all", auth, async (req, res) => {
  await Task.deleteMany({ userId: req.user.id });
  res.redirect("/tasks/home");
});

module.exports = router;
