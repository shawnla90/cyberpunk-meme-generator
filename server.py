#!/usr/bin/env python3
"""
Simple HTTP server for the Cyberpunk Meme Generator
Runs on port 8001

Features:
- Serves static files
- API endpoint: /api/assets - Returns list of image files in assets/ folder
"""
import http.server
import socketserver
import sys
import os
import json
import urllib.parse

PORT = 8001

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    """Extended handler with API endpoint support"""
    
    def do_GET(self):
        # Handle API endpoint for listing assets
        if self.path == '/api/assets':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            # List PNG files in assets directory
            assets_dir = 'assets'
            if os.path.exists(assets_dir):
                files = sorted([f for f in os.listdir(assets_dir) if f.lower().endswith('.png')])
                # Return as JSON with ensure_ascii=False to preserve Unicode characters
                response = json.dumps(files, ensure_ascii=False)
                self.wfile.write(response.encode('utf-8'))
            else:
                self.wfile.write(b'[]')
            return
        
        # Default file serving
        return super().do_GET()
    
    def log_message(self, format, *args):
        """Override to suppress default logging"""
        # Uncomment to enable request logging:
        # super().log_message(format, *args)
        pass

# Explicitly bind to localhost (127.0.0.1) instead of all interfaces
try:
    with socketserver.TCPServer(("127.0.0.1", PORT), CustomHandler) as httpd:
        print(f"\n{'='*60}")
        print(f"🚀 Cyberpunk Meme Generator Server Running!")
        print(f"{'='*60}")
        print(f"📍 Open in browser: http://localhost:{PORT}")
        print(f"📍 Or try:          http://127.0.0.1:{PORT}")
        print(f"📍 API endpoint:    http://localhost:{PORT}/api/assets")
        print(f"{'='*60}")
        print(f"\n📁 Serving directory: {os.getcwd()}")
        print(f"📄 Main file: index.html")
        print(f"\nPress CTRL+C to stop the server\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server stopped. Goodbye!")
except OSError as e:
    print(f"\n❌ Error starting server on port {PORT}: {e}")
    print(f"💡 Try a different port or check if something is already using port {PORT}")
    sys.exit(1)
