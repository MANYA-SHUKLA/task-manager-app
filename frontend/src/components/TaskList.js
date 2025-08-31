import React from 'react';
import './TaskList.css'; 

const TaskList = ({ tasks, deleteTask, toggleStatus, setEditingTask }) => {
  
  const safeTasks = Array.isArray(tasks) ? tasks : [];
  
  if (safeTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-state">
          <img 
            src="https://thumbs.dreamstime.com/b/cartoon-alarm-clock-character-holding-magnifying-glass-time-management-image-features-cute-quirky-symbolizing-385987825.jpg" 
            alt="No tasks" 
            className="empty-image"
          />
          <h2>Your task list is empty!</h2>
          <p>Start by adding your first task to get things done</p>
          <div className="empty-decoration">
            <div className="floating-icon">📝</div>
            <div className="floating-icon">✅</div>
            <div className="floating-icon">⏰</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
    
      <div className="task-list-background">
        <div className="task-bubble bubble-1"></div>
        <div className="task-bubble bubble-2"></div>
        <div className="task-bubble bubble-3"></div>
      </div>

      <div className="task-list-header">
        <h2>
          <span className="header-icon">📋</span>
          Your Tasks
          <span className="task-count">({safeTasks.length})</span>
        </h2>
        <div className="header-decoration">
          <img 
            src="https://img.freepik.com/free-vector/doodle-productivity-stickers-collection_23-2151295121.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="Tasks" 
            className="header-image"
          />
        </div>
      </div>

      <div className="task-list">
        {safeTasks.map((task, index) => (
          <div 
            key={task._id} 
            className={`task-item ${task.status}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            
            <div className="task-status-indicator">
              <div className={`status-dot ${task.status}`}>
                {task.status === 'completed' ? '✅' : '⏳'}
              </div>
            </div>

            <div className="task-content">
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <div className="task-priority">
                  <span className="priority-dot"></span>
                  Priority
                </div>
              </div>
              
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
              
              <div className="task-meta">
                <div className="meta-item">
                  <span className="meta-icon">📅</span>
                  <span className="meta-text">
                    {new Date(task.createdAt).toLocaleDateString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">🕒</span>
                  <span className="meta-text">
                    {new Date(task.createdAt).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <div className={`status-badge ${task.status}`}>
                  {task.status === 'completed' ? 'Completed' : 'In Progress'}
                </div>
              </div>
            </div>

            <div className="task-actions">
              <button 
                onClick={() => toggleStatus(task)}
                className={`status-btn ${task.status}`}
                title={task.status === 'pending' ? 'Mark as completed' : 'Mark as pending'}
              >
                <span className="btn-icon">
                  {task.status === 'pending' ? '✅' : '↩️'}
                </span>
                <span className="btn-text">
                  {task.status === 'pending' ? 'Complete' : 'Reopen'}
                </span>
              </button>
              
              <button 
                onClick={() => setEditingTask(task)}
                className="edit-btn"
                title="Edit task"
              >
                <span className="btn-icon">✏️</span>
                <span className="btn-text">Edit</span>
              </button>
              
              <button 
                onClick={() => deleteTask(task._id)}
                className="delete-btn"
                title="Delete task"
              >
                <span className="btn-icon">🗑️</span>
                <span className="btn-text">Delete</span>
              </button>
            </div>

            
            <div className="task-card-decoration">
              <div className="decoration-line"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;