import React, { useEffect, useState } from 'react';

function AchievementPopup({ achievement, onClose }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`achievement-popup ${show ? 'show' : ''}`}>
      <div className="achievement-content">
        <div className="achievement-icon">{achievement.icon}</div>
        <div className="achievement-info">
          <h3>Achievement Unlocked!</h3>
          <p>{achievement.name}</p>
          <span className="achievement-xp">+50 XP</span>
        </div>
      </div>
    </div>
  );
}

export default AchievementPopup;