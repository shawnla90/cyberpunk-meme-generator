# Cyberpunk Meme Generator

A modern, cyberpunk-themed meme generator built with vanilla JavaScript, HTML, and CSS. Features a neon aesthetic, drag-and-drop text editing, and template support.

## Features

- 🎨 **Cyberpunk Design**: Neon colors, glitch effects, and futuristic UI
- 🖼️ **Image Templates**: Pre-loaded screenshot templates
- ✏️ **Text Editing**: Add, move, and customize text overlays
- 🎨 **Customization**: Font size, family, color, and stroke controls
- 💾 **Export**: Download your memes as PNG images
- 📱 **Responsive**: Works on desktop and mobile devices

## Quick Start

### Prerequisites
- Python 3.x (for local server)
- Modern web browser

### Running the Application

1. **Start the server:**
   ```bash
   python3 server.py
   ```

2. **Open in browser:**
   ```
   http://localhost:8001
   ```

3. **Or use the convenience script:**
   ```bash
   ./start-server.sh
   ```

## Project Structure

```
.
├── index.html          # Main HTML file
├── script.js           # Application logic
├── styles.css          # Cyberpunk styling
├── server.py           # Python HTTP server with API endpoint
├── assets/             # Image templates (screenshots)
└── docs/               # Documentation
    ├── CYBERPUNK_STYLING_GUIDE.md  # Complete styling reference
    ├── BUG_FIXES.md                # Bug documentation and prevention
    └── README.md                   # This file
```

## Adding New Assets

### Important: Unicode Space Issue

**MacOS screenshots use Unicode narrow no-break space (`\u202f`) instead of regular spaces.**

When adding new screenshot templates:

1. **Option 1 (Recommended)**: Use the API endpoint
   - The server automatically lists files from `assets/` folder
   - No need to hardcode filenames
   - Handles Unicode spaces automatically

2. **Option 2**: If hardcoding filenames
   - Check for Unicode spaces: `filename.includes('\u202f')`
   - Use exact filename from filesystem
   - See `docs/BUG_FIXES.md` for details

### Steps to Add Assets

1. Place PNG images in `assets/` folder
2. Restart the server
3. Templates will auto-load via API endpoint
4. If using hardcoded list, update `script.js` with exact filenames

## API Endpoints

### GET `/api/assets`
Returns a JSON array of PNG filenames in the `assets/` directory.

**Response:**
```json
[
  "Screenshot 2026-02-05 at 5.59.20 PM.png",
  "Screenshot 2026-02-05 at 6.03.08 PM.png"
]
```

**Note**: Filenames preserve Unicode characters (like `\u202f` spaces).

## Documentation

- **[Styling Guide](CYBERPUNK_STYLING_GUIDE.md)**: Complete reference for the cyberpunk design system
- **[Bug Fixes](BUG_FIXES.md)**: Known issues and prevention strategies

## Development Notes

### CORS and File Protocol
- Always use the web server (not `file://` protocol)
- Don't use `crossOrigin = 'anonymous'` for same-origin requests
- See `docs/BUG_FIXES.md` for details

### Unicode Spaces
- MacOS screenshots contain `\u202f` (narrow no-break space)
- Use API endpoint to avoid hardcoding issues
- See `docs/BUG_FIXES.md` for detection and normalization utilities

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Troubleshooting

### Images Not Loading

1. **Check server is running**: `python3 server.py`
2. **Check browser console**: Look for 404 errors
3. **Verify filenames**: Check for Unicode spaces
4. **Check network tab**: Verify URLs are correct

### Common Issues

- **404 errors**: Filenames may contain Unicode spaces
- **CORS errors**: Don't use `file://` protocol, use server
- **Images not appearing**: Check console for loading errors

See `docs/BUG_FIXES.md` for detailed solutions.

## License

Personal project for skill building and learning.

---

*Built with ❤️ and neon glow effects*
