#!/bin/bash

# MD Converter 启动脚本

echo "Starting MD Converter Server and Frontend..."

# 启动后端服务器
echo "Starting backend server on port 3001..."
node server.js &
SERVER_PID=$!

# 等待服务器启动
sleep 2

# 启动前端开发服务器
echo "Starting frontend dev server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "================================================"
echo "  MD Converter is now running!"
echo "================================================"
echo "  Frontend: http://localhost:5173"
echo "  Backend API: http://localhost:3001"
echo ""
echo "  Press Ctrl+C to stop both servers"
echo "================================================"
echo ""

# 捕获 Ctrl+C 信号
trap "echo 'Stopping servers...'; kill $SERVER_PID $FRONTEND_PID; exit" INT

# 等待进程
wait
