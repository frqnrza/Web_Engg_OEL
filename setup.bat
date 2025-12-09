@echo off
echo ============================================
echo    Enhanced Task Manager Setup (Windows)
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/6] Creating project structure...
mkdir backend\models 2>nul
mkdir backend\routes 2>nul
mkdir backend\middleware 2>nul

echo [2/6] Setting up backend...
cd backend

REM Initialize backend package.json
echo {"name":"task-manager-backend","version":"1.0.0","main":"server.js","scripts":{"dev":"nodemon server.js","start":"node server.js"}} > package.json

echo Installing backend dependencies...
call npm install express mongoose cors dotenv nodemon bcryptjs jsonwebtoken

REM Create .env file
echo PORT=5000 > .env
echo MONGODB_URI=mongodb://localhost:27017/taskmanager >> .env
echo JWT_SECRET=your_super_secret_jwt_key_change_this_in_production >> .env
echo JWT_EXPIRE=7d >> .env

cd ..

echo.
echo [3/6] Creating frontend with Create React App...
echo This may take a few minutes...
call npx create-react-app frontend

echo.
echo [4/6] Setting up frontend...
cd frontend

echo Installing frontend dependencies...
call npm install axios react-icons date-fns

REM Create .env file
echo REACT_APP_API_URL=http://localhost:5000/api > .env

echo.
echo [5/6] Creating component directories...
mkdir src\components\Auth 2>nul
mkdir src\components\Tasks 2>nul
mkdir src\components\Gamification 2>nul
mkdir src\components\Profile 2>nul
mkdir src\context 2>nul

cd ..

echo.
echo [6/6] Setup complete!
echo.
echo ============================================
echo    Next Steps:
echo ============================================
echo.
echo 1. Copy all backend code into backend\ folder:
echo    - models\User.js
echo    - models\Task.js
echo    - models\Achievement.js
echo    - routes\auth.js
echo    - routes\tasks.js
echo    - routes\stats.js
echo    - middleware\auth.js
echo    - server.js
echo.
echo 2. Copy all frontend code into frontend\src\ folder:
echo    - components\Auth\Login.jsx
echo    - components\Auth\Register.jsx
echo    - components\Tasks\TaskList.jsx
echo    - components\Tasks\TaskItem.jsx
echo    - components\Tasks\AddTask.jsx
echo    - components\Gamification\StatsPanel.jsx
echo    - components\Gamification\LevelProgress.jsx
echo    - components\Gamification\AchievementPopup.jsx
echo    - components\Gamification\Leaderboard.jsx
echo    - components\Profile\UserProfile.jsx
echo    - context\AuthContext.jsx
echo    - App.jsx
echo    - App.css
echo.
echo 3. Start MongoDB (if using local MongoDB):
echo    mongod
echo.
echo 4. Start the backend (in one terminal):
echo    cd backend
echo    npm run dev
echo.
echo 5. Start the frontend (in another terminal):
echo    cd frontend
echo    npm start
echo.
echo ============================================
echo.
pause