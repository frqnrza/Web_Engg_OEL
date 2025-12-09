import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, isDarkMode }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>{isDarkMode ? ' No quests yet! Start your adventure!' : '📝 No tasks yet'}</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}

export default TaskList;