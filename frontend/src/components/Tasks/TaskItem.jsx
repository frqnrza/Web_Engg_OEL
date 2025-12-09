import React from 'react';
import { FiTrash2, FiCheck, FiClock } from 'react-icons/fi';
import { format, isPast, isToday } from 'date-fns';

function TaskItem({ task, onToggle, onDelete, isDarkMode }) {
  const priorityColors = {
    low: '#4ade80',
    medium: '#fbbf24',
    high: '#f87171',
    urgent: '#dc2626'
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !task.completed;
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate));

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} ${isDarkMode ? 'dark' : 'light'} ${isOverdue ? 'overdue' : ''}`}>
      <button 
        className="check-button"
        onClick={() => onToggle(task._id)}
        aria-label="Toggle task completion"
      >
        {task.completed && <FiCheck size={16} />}
      </button>
      
      <div className="task-content">
        <div className="task-main">
          {isDarkMode && (
            <span className="task-category"></span>
          )}
          <span className="task-title">{task.title}</span>
        </div>
        
        <div className="task-meta">
          {isDarkMode && (
            <span 
              className="task-priority"
              style={{ backgroundColor: priorityColors[task.priority] }}
            >
              {task.priority}
            </span>
          )}
          
          {task.dueDate && (
            <span className={`task-due ${isDueToday ? 'due-today' : ''} ${isOverdue ? 'overdue' : ''}`}>
              <FiClock size={12} />
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
        </div>
      </div>
      
      <button 
        className="delete-button"
        onClick={() => onDelete(task._id)}
        aria-label="Delete task"
      >
        <FiTrash2 size={16} />
      </button>
      
      {isDarkMode && task.completed && (
        <div className="points-badge">+{task.xpValue} XP</div>
      )}
    </div>
  );
}

export default TaskItem;
