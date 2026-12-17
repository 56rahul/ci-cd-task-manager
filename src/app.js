
const express = require("express");

const app = express();

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to Rahul's Task Manager!");
});

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json([
        { id: 1, title: "Learn CI/CD" },
        { id: 2, title: "Build Task Manager" }
    ]);
});

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Task Manager is running"
    });
});
app.get("/about", (req, res) => {
    res.json({
        application: "Task Manager",
        version: "1.0.0",
        developer: "Rahul"
    });
});

module.exports = app;
