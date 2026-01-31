#!/bin/bash

# Startup script for FounderDeals - Startup Benefits Platform
# This script starts both backend and frontend servers

echo "🚀 Starting FounderDeals Application..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get the directory where the script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start Backend
echo -e "${YELLOW}Starting Backend Server...${NC}"
cd "$SCRIPT_DIR/backend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

# Start backend in background
npx ts-node src/server.ts &
BACKEND_PID=$!
echo -e "${GREEN}Backend starting with PID: $BACKEND_PID${NC}"

# Wait for backend to be ready
sleep 5

# Check backend health
if curl -s http://localhost:5000/api/health > /dev/null; then
    echo -e "${GREEN}✓ Backend is running on http://localhost:5000${NC}"
else
    echo -e "${RED}✗ Backend failed to start${NC}"
fi

echo ""

# Start Frontend
echo -e "${YELLOW}Starting Frontend Server...${NC}"
cd "$SCRIPT_DIR/frontend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Start frontend
npm run dev &
FRONTEND_PID=$!
echo -e "${GREEN}Frontend starting with PID: $FRONTEND_PID${NC}"

# Wait for frontend to be ready
sleep 8

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}   FounderDeals is now running!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "   Available Pages:"
echo "   - Landing:   http://localhost:3000"
echo "   - Deals:     http://localhost:3000/deals"
echo "   - Login:     http://localhost:3000/login"
echo "   - Register:  http://localhost:3000/register"
echo "   - Dashboard: http://localhost:3000/dashboard"
echo ""
echo "   API Endpoints:"
echo "   - Health:    GET  http://localhost:5000/api/health"
echo "   - Deals:     GET  http://localhost:5000/api/deals"
echo "   - Register:  POST http://localhost:5000/api/auth/register"
echo "   - Login:     POST http://localhost:5000/api/auth/login"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}"

# Wait for either process to exit
wait
