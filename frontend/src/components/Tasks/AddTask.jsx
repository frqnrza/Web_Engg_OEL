import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

function AddTask({ onAdd, isDarkMode }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('other');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      const taskData = { 
        title, 
        priority, 
        category
      };
      
      // Only add dueDate if it's not empty
      if (dueDate) {
        taskData.dueDate = dueDate;
      }
      
      onAdd(taskData);
      setTitle('');
      setDueDate('');
    }
  };

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder={isDarkMode ? "Add a new quest..." : "Add a task..."}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="task-input"
      />
      
      {isDarkMode && (
        <>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="work"> Work</option>
            <option value="personal"> Personal</option>
            <option value="shopping"> Shopping</option>
            <option value="fitness"> Fitness</option>
            <option value="learning"> Learning</option>
            <option value="other"> Other</option>
          </select>

          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
            className="priority-select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="date-input"
          />
        </>
      )}

      <button type="submit" className="add-button">
        <FiPlus size={20} />
      </button>
    </form>
  );
}

export default AddTask;