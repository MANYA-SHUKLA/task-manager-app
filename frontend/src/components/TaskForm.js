import React, { useState, useEffect } from 'react';
import './TaskForm.css'; // We'll create this CSS file

const TaskForm = ({ addTask, editingTask, updateTask, setEditingTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    if (editingTask) {
      updateTask({
        ...editingTask,
        title,
        description
      });
    } else {
      addTask({
        title,
        description
      });
      setTitle('');
      setDescription('');
    }
  };

  const handleCancel = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="task-form-container">
      {/* Background decoration */}
      <div className="form-background">
        <div className="form-bubble bubble-1"></div>
        <div className="form-bubble bubble-2"></div>
        <div className="form-bubble bubble-3"></div>
      </div>

      <div className="task-form-card">
        <div className="form-header">
          <img 
            src="https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
            alt="Task Form" 
            className="form-header-image"
          />
          <div className="form-header-content">
            <h2>{editingTask ? 'Edit Your Task' : 'Create New Task'}</h2>
            <p>{editingTask ? 'Update your task details' : 'Add a new task to your list'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <div className="input-container">
             
              <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="title-input"
              />
              <div className="input-underline"></div>
            </div>
          </div>

          <div className="form-group">
            <div className="textarea-container">
              <span className="textarea-icon">📋</span>
              <textarea
                placeholder="Add details (optional)..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                className="description-textarea"
              />
              <div className="textarea-underline"></div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              <span className="btn-icon">
                {editingTask ? '✏️' : '➕'}
              </span>
              <span className="btn-text">
                {editingTask ? 'Update Task' : 'Add Task'}
              </span>
              <span className="btn-arrow">→</span>
            </button>
            
            {editingTask && (
              <button type="button" onClick={handleCancel} className="cancel-btn">
                <span className="btn-icon">❌</span>
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Form footer with decorative element */}
        <div className="form-footer">
          <div className="form-decoration">
            <img 
              src="https://alphaplustech.com/wp-content/uploads/2020/10/Blog_Task-Management_Hero-Banner.png" 
              alt="Productivity" 
              className="form-decoration-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;