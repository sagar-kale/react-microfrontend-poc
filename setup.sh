#!/bin/bash
# Unix/Linux/Mac setup script for React Micro-Frontend POC

echo ""
echo "========================================"
echo "React Micro-Frontend POC Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found:"
node --version

echo ""
echo "Installing dependencies..."
echo ""

# Install host dependencies
echo "[1/2] Installing HOST app dependencies..."
cd host
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install host dependencies"
    exit 1
fi
cd ..

echo ""
echo "[2/2] Installing REMOTE app dependencies..."
cd remote
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install remote dependencies"
    exit 1
fi
cd ..

echo ""
echo "========================================"
echo "✓ Setup Complete!"
echo "========================================"
echo ""
echo "To start the POC:"
echo ""
echo "  Terminal 1 - Start Remote (React 17):"
echo "    cd remote"
echo "    npm run dev"
echo ""
echo "  Terminal 2 - Start Host (React 18):"
echo "    cd host"
echo "    npm run dev"
echo ""
echo "  Then open: http://localhost:5173"
echo ""
