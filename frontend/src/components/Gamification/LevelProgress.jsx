import React from 'react';

function LevelProgress({ level, xp }) {
  const xpForCurrentLevel = (level - 1) * 100;
  const xpForNextLevel = level * 100;
  const currentLevelXP = xp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const progress = (currentLevelXP / xpNeeded) * 100;

  return (
    <div className="level-progress">
      <div className="level-header">
        <span className="level-badge">Level {level}</span>
        <span className="xp-text">{currentLevelXP}/{xpNeeded} XP</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        >
          <div className="progress-glow"></div>
        </div>
      </div>
    </div>
  );
}

export default LevelProgress;