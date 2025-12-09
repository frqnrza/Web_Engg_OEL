import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSun, FiMoon, FiAward } from 'react-icons/fi';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import TaskList from './components/Tasks/TaskList';
import AddTask from './components/Tasks/AddTask';
import StatsPanel from './components/Gamification/StatsPanel';
import LevelProgress from './components/Gamification/LevelProgress';
import AchievementPopup from './components/Gamification/AchievementPopup';
import Leaderboard from './components/Gamification/Leaderboard';
import UserProfile from './components/Profile/UserProfile';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Set up axios to include token in all requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [achievement, setAchievement] = useState(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        let url = `${API_URL}/tasks`;
        if (filter !== 'all') {
          url += `?${filter === 'completed' ? 'completed=true' : filter === 'active' ? 'completed=false' : `category=${filter}`}`;
        }
        const response = await axios.get(url);
        setTasks(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tasks:', error);
        setLoading(false);
      }
    };

    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API_URL}/stats`);
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    if (user) {
      fetchTasks();
      fetchStats();
    }
  }, [user, filter]);

  const addTask = async (taskData) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, taskData);
      setTasks([response.data, ...tasks]);
      // Refetch stats after adding task
      const statsResponse = await axios.get(`${API_URL}/stats`);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error adding task:', error);
      console.error('Error details:', error.response?.data);
    }
  };

  const toggleTask = async (id) => {
    try {
      const task = tasks.find(t => t._id === id);
      const response = await axios.patch(`${API_URL}/tasks/${id}`, {
        completed: !task.completed
      });
      
      if (response.data.achievements && response.data.achievements.length > 0) {
        setAchievement(response.data.achievements[0]);
      }
      
      setTasks(tasks.map(t => t._id === id ? response.data.task : t));
      // Refetch stats after toggling task
      const statsResponse = await axios.get(`${API_URL}/stats`);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
      // Refetch stats after deleting task
      const statsResponse = await axios.get(`${API_URL}/stats`);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  if (authLoading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (!user) {
    return isLogin ? 
      <Login onToggle={() => setIsLogin(false)} /> : 
      <Register onToggle={() => setIsLogin(true)} />;
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <header>
          <div className="header-left">
            <h1>{isDarkMode ? '🌙 Night Quest' : '☀️ Task Manager'}</h1>
          </div>
          <div className="header-right">
            {isDarkMode && (
              <button 
                className="icon-button"
                onClick={() => setShowLeaderboard(true)}
                title="Leaderboard"
              >
                <FiAward size={20} />
              </button>
            )}
            <button 
              className="icon-button"
              onClick={() => setShowProfile(true)}
              title="Profile"
            >
              <div className="user-avatar-small">{user.avatar}</div>
            </button>
            <button 
              className="mode-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
            </button>
          </div>
        </header>

        {isDarkMode && (
          <>
            <LevelProgress level={stats.level} xp={stats.xp} />
            <StatsPanel stats={stats} />
          </>
        )}

        <AddTask onAdd={addTask} isDarkMode={isDarkMode} />

        {isDarkMode && (
          <div className="filter-bar">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'active' ? 'active' : ''}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button 
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
            <button 
              className={filter === 'work' ? 'active' : ''}
              onClick={() => setFilter('work')}
            >
               Work
            </button>
            <button 
              className={filter === 'personal' ? 'active' : ''}
              onClick={() => setFilter('personal')}
            >
               Personal
            </button>
          </div>
        )}
        
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            isDarkMode={isDarkMode}
          />
        )}
      </div>

      {achievement && (
        <AchievementPopup 
          achievement={achievement}
          onClose={() => setAchievement(null)}
        />
      )}

      {showLeaderboard && (
        <Leaderboard onClose={() => setShowLeaderboard(false)} />
      )}

      {showProfile && (
        <UserProfile 
          onClose={() => setShowProfile(false)}
          stats={stats}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;