const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Task = require('../models/Task');

// Create User and Task
router.post('/create', async (req, res) => {
  try {
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com'
    });

    const task = await Task.create({
      title: 'Complete Lab',
      description: 'Finish MongoDB data modeling activity',
      userId: user._id
    });

    res.json({
      message: 'User and Task created',
      user,
      task
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tasks with user info
router.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().populate('userId');

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
