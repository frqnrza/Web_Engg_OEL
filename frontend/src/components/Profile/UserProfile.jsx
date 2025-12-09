import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiX, FiUser, FiAward, FiCalendar } from 'react-icons/fi';
import { format } from 'date-fns';
import axios from 'axios';

const avatarOptions = ['👤', '😀', '😎', '🤓', '🚀', '🎮', '🎨', '🎭', '🦸', '🧙', '🐉', '🦄'];

function UserProfile({ onClose, stats }) {
  const { user, updateUser, logout } = useAuth();
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const [username, setUsername] = useState(user.username);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = async () => {
    try {
      await axios.patch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/profile`, {
        username,
        avatar: selectedAvatar
      });
      updateUser({ username, avatar: selectedAvatar });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content profile" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2><FiUser /> Profile</h2>
          <button className="close-button" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">{selectedAvatar}</div>
            <h3>{username}</h3>
            <p className="profile-level">Level {user.level || 1} • {user.xp || 0} XP</p>
          </div>

          {isEditing ? (
            <div className="edit-section">
              <div className="input-group">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                />
              </div>

              <div className="avatar-selector">
                <p>Choose Avatar:</p>
                <div className="avatar-grid">
                  {avatarOptions.map(avatar => (
                    <button
                      key={avatar}
                      className={`avatar-option ${selectedAvatar === avatar ? 'selected' : ''}`}
                      onClick={() => setSelectedAvatar(avatar)}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="profile-stats">
                <div className="stat-item">
                  <FiAward />
                  <span>{stats.completed || 0} Tasks Completed</span>
                </div>
                {user.createdAt && (
                  <div className="stat-item">
                    <FiCalendar />
                    <span>Member since {format(new Date(user.createdAt), 'MMM yyyy')}</span>
                  </div>
                )}
              </div>

              <div className="achievements-section">
                <h4>Achievements ({user.achievements?.length || 0})</h4>
                <div className="achievements-grid">
                  {user.achievements?.map((achievement, index) => (
                    <div key={index} className="achievement-badge">
                      <span className="achievement-icon">{achievement.icon}</span>
                      <span className="achievement-name">{achievement.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
                <button className="btn-danger" onClick={logout}>
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;