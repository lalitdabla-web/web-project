import Task from '../model/taskmodel.js';
import User from '../model/usermodel.js';

export const createTask = async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    const currentUserId = req.user.id;
    const currentUser = await User.findById(currentUserId);

    let assignedUserId = currentUserId;
    if (currentUser.role === 'admin' && userId) {
      // Validate that the specified user exists
      const targetUser = await User.findById(userId);
      if (!targetUser) {
        return res.status(400).json({ message: 'Invalid user specified' });
      }
      assignedUserId = userId;
    }

    const task = new Task({ title, description, user: assignedUserId });
    await task.save();

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTasks = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    let tasks;
    if (user.role === 'admin') {
      tasks = await Task.find().populate('user', 'name email');
    } else {
      tasks = await Task.find({ user: userId });
    }

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.id;
    const user = await User.findById(userId);

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (user.role !== 'admin' && task.user.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const user = await User.findById(userId);

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (user.role !== 'admin' && task.user.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Task.findByIdAndDelete(id);

    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
