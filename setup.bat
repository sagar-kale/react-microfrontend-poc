@echo off
REM Windows setup script for React Micro-Frontend POC

echo.
echo ========================================
echo React Micro-Frontend POC Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    exit /b 1
)

echo ✓ Node.js found: 
node --version

echo.
echo Installing dependencies...
echo.

REM Install host dependencies
echo [1/2] Installing HOST app dependencies...
cd host
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install host dependencies
    exit /b 1
)
cd ..

echo.
echo [2/2] Installing REMOTE app dependencies...
cd remote
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install remote dependencies
    exit /b 1
)
cd ..

echo.
echo ========================================
echo ✓ Setup Complete!
echo ========================================
echo.
echo To start the POC:
echo.
echo   Terminal 1 - Start Remote (React 17):
echo     cd remote
echo     npm run dev
echo.
echo   Terminal 2 - Start Host (React 18):
echo     cd host
echo     npm run dev
echo.
echo   Then open: http://localhost:5173
echo.
