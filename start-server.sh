#!/bin/bash
# Simple script to start the meme generator server

cd "$(dirname "$0")"

echo "Starting Cyberpunk Meme Generator server..."
python3 server.py
