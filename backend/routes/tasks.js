const express = require('express');
const { protect } = require('../middleware/auth');
const Task = require('../models/Task');

const router = express.Router();

// Make sure your GET endpoint looks like this
router.get('/', protect, async (req, res) => {
  try {
    console.log('Fetching tasks for user:', req.user._id);
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    console.log('Found tasks:', tasks);
    res.json(tasks); // This should return an array
  } catch (error) {
    console.error('Error in tasks API:', error);
    res.status(500).json({ message: error.message });
  }
});

// Create a new task
router.post('/', protect, async (req, res) => {
  try {
    const { title, description } = req.body;
    
    const task = new Task({
      user: req.user._id,
      title,
      description,
    });
    
    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a task
router.put('/:id', protect, async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.findById(req.params.id);
    
    if (task) {
      if (task.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      
      task.title = title || task.title;
      task.description = description || task.description;
      task.status = status || task.status;
      
      const updatedTask = await task.save();
      res.json(updatedTask);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a task
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (task) {
      if (task.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      
      await Task.deleteOne({ _id: req.params.id });
      res.json({ message: 'Task removed' });
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;