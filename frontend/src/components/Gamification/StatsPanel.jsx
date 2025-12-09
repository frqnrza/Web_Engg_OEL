import React from 'react';
import { FiTrendingUp, FiTarget, FiZap, FiAward } from 'react-icons/fi';

function StatsPanel({ stats }) {
  return (
    <div className="stats-panel">
      <div className="stat-card">
        <div className="stat-icon">
          <FiZap />
        </div>
        <div className="stat-content">
          <span className="stat-value">{stats.xp}</span>
          <span className="stat-label">Total XP</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon level">
          <FiTrendingUp />
        </div>
        <div className="stat-content">
          <span className="stat-value">Level {stats.level}</span>
          <span className="stat-label">{stats.xpToNextLevel} XP to next</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon streak">
          <FiTarget />
        </div>
        <div className="stat-content">
          <span className="stat-value">{stats.streak} 🔥</span>
          <span className="stat-label">Day Streak</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon achievements">
          <FiAward />
        </div>
        <div className="stat-content">
          <span className="stat-value">{stats.achievements?.length || 0}</span>
          <span className="stat-label">Achievements</span>
        </div>
      </div>
    </div>
  );
}

export default StatsPanel;