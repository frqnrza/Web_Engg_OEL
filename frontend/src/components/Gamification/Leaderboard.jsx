import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiAward, FiX } from 'react-icons/fi';  // Changed FiTrophy to FiAward

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Leaderboard({ onClose }) {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats/leaderboard`);
      setLeaders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content leaderboard" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2><FiAward /> Leaderboard</h2>
          <button className="close-button" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading leaderboard...</div>
        ) : (
          <div className="leaderboard-list">
            {leaders.map((user, index) => (
              <div key={user._id} className={`leaderboard-item rank-${index + 1}`}>
                <div className="rank-badge">
                  {index === 0 && '🥇'}
                  {index === 1 && '🥈'}
                  {index === 2 && '🥉'}
                  {index > 2 && `#${index + 1}`}
                </div>
                <div className="user-avatar">{user.avatar}</div>
                <div className="user-info">
                  <span className="username">{user.username}</span>
                  <span className="level">Level {user.level}</span>
                </div>
                <div className="user-xp">{user.xp} XP</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Leaderboard;
