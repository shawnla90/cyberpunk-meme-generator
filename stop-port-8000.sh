#!/bin/bash
# Script to stop whatever is using port 8000

echo "Finding process using port 8000..."
PID=$(lsof -ti:8000)

if [ -z "$PID" ]; then
    echo "No process found using port 8000"
else
    echo "Found process $PID using port 8000"
    echo "Stopping process..."
    kill $PID
    echo "Port 8000 is now free!"
fi
