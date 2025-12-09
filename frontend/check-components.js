// Save this as frontend/check-components.js
// Run with: node check-components.js

const fs = require('fs');
const path = require('path');

const components = [
  'src/context/AuthContext.jsx',
  'src/components/Auth/Login.jsx',
  'src/components/Auth/Register.jsx',
  'src/components/Tasks/TaskList.jsx',
  'src/components/Tasks/TaskItem.jsx',
  'src/components/Tasks/AddTask.jsx',
  'src/components/Gamification/StatsPanel.jsx',
  'src/components/Gamification/LevelProgress.jsx',
  'src/components/Gamification/AchievementPopup.jsx',
  'src/components/Gamification/Leaderboard.jsx',
  'src/components/Profile/UserProfile.jsx',
];

console.log('🔍 Checking Components...\n');

components.forEach(comp => {
  const filePath = path.join(__dirname, comp);
  const exists = fs.existsSync(filePath);
  
  if (exists) {
    const content = fs.readFileSync(filePath, 'utf8');
    const hasExport = content.includes('export default') || content.includes('export {');
    const hasImportReact = content.includes('import React');
    
    console.log(`✅ ${comp}`);
    if (!hasExport) console.log(`   ⚠️  Missing 'export default'`);
    if (!hasImportReact) console.log(`   ⚠️  Missing 'import React'`);
  } else {
    console.log(`❌ ${comp} - FILE NOT FOUND`);
  }
});

console.log('\n✅ Check complete!');