
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Task Manager!");
});

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json([
        { id: 1, title: "Learn CI/CD" },
        { id: 2, title: "Build Task Manager" }
    ]);
});
// Application health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Task Manager is running",
        timestamp: new Date()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
