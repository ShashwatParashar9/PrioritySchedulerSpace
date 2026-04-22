const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// ✅ MongoDB Atlas connection (FIXED)
mongoose.connect('mongodb+srv://gyani:927@cluster0.lq3mnwv.mongodb.net/taskdb?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("ERROR:", err));

// Schema
const Task = mongoose.model('Task', {
    name: String,
    priority: String
});

// Serve pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/task', (req, res) => {
    res.sendFile(path.join(__dirname, 'task.html'));
});

// Add Task
app.post('/addTask', async (req, res) => {
    const { name, priority } = req.body;

    const newTask = new Task({ name, priority });
    await newTask.save();

    res.send("Task Saved");
});

// Get Tasks
app.get('/getTasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Delete Task
app.delete('/deleteTask/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
