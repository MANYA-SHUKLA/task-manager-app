import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import './Dashboard.css'; // We'll create this CSS file

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    // Update stats whenever tasks change
    const completed = tasks.filter(task => task.status === 'completed').length;
    const pending = tasks.filter(task => task.status === 'pending').length;
    setStats({
      total: tasks.length,
      completed,
      pending
    });
  }, [tasks]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/tasks`);
      
      // Ensure data is an array
      if (Array.isArray(res.data)) {
        setTasks(res.data);
      } else {
        console.error('Expected array but got:', res.data);
        setTasks([]);
        setError('Server returned invalid data format');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setError('Failed to fetch tasks: ' + (error.response?.data?.message || error.message));
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (task) => {
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/tasks`, task);
      setTasks([res.data, ...tasks]);
    } catch (error) {
      console.error('Error adding task:', error);
      setError('Failed to add task: ' + (error.response?.data?.message || error.message));
    }
  };

  const updateTask = async (task) => {
    try {
      const res = await axios.put(`${process.env.REACT_APP_API_URL}/api/tasks/${task._id}`, task);
      setTasks(tasks.map(t => t._id === res.data._id ? res.data : t));
      setEditingTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
      setError('Failed to update task: ' + (error.response?.data?.message || error.message));
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await axios.delete(`${process.env.REACT_APP_API_URL}/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
      setError('Failed to delete task: ' + (error.response?.data?.message || error.message));
    }
  };

  const toggleStatus = async (task) => {
    const updatedTask = {
      ...task,
      status: task.status === 'pending' ? 'completed' : 'pending'
    };
    
    await updateTask(updatedTask);
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h2>Loading your tasks...</h2>
          <p>Getting everything ready for you</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Oops! Something went wrong</h2>
          <div className="error-message">{error}</div>
          <button onClick={fetchTasks} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Animated background elements */}
      <div className="dashboard-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <div className="container">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">
              <span className="title-icon">📋</span>
              My Tasks
            </h1>
            <p className="dashboard-subtitle">Manage your productivity journey</p>
          </div>
          
          {/* Stats Cards */}
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-icon total">📊</div>
              <div className="stat-info">
                <h3>{stats.total}</h3>
                <p>Total Tasks</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon completed">✅</div>
              <div className="stat-info">
                <h3>{stats.completed}</h3>
                <p>Completed</p>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon pending">⏳</div>
              <div className="stat-info">
                <h3>{stats.pending}</h3>
                <p>Pending</p>
              </div>
            </div>
          </div>
        </div>

        {/* Task Form */}
        <TaskForm 
          addTask={addTask} 
          editingTask={editingTask}
          updateTask={updateTask}
          setEditingTask={setEditingTask}
        />

        {/* Task List */}
        {tasks.length > 0 ? (
          <TaskList 
            tasks={tasks} 
            deleteTask={deleteTask}
            toggleStatus={toggleStatus}
            setEditingTask={setEditingTask}
          />
        ) : (
          <div className="empty-state">
            <img 
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" 
              alt="No tasks" 
              className="empty-image"
            />
            <h2>No tasks yet!</h2>
            <p>Start by adding your first task above</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;