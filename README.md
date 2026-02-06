# Cyberpunk Meme Generator

A modern, cyberpunk-themed meme generator built with vanilla JavaScript, HTML, and CSS. Features a neon aesthetic, drag-and-drop text editing, and template support.

![Cyberpunk Meme Generator](docs/README.md)

## 🚀 Quick Start

```bash
# Start the server
python3 server.py

# Open in browser
# http://localhost:8001
```

## 📁 Project Structure

```
.
├── index.html          # Main HTML file
├── script.js           # Application logic
├── styles.css          # Cyberpunk styling
├── server.py           # Python HTTP server with API endpoint
├── assets/             # Image templates
└── docs/               # Documentation
    ├── CYBERPUNK_STYLING_GUIDE.md
    ├── BUG_FIXES.md
    └── QUICK_REFERENCE.md
```

## ✨ Features

- 🎨 **Cyberpunk Design**: Neon colors, glitch effects, futuristic UI
- 🖼️ **Image Templates**: Pre-loaded screenshot templates
- ✏️ **Text Editing**: Add, move, and customize text overlays
- 🎨 **Customization**: Font size, family, color, and stroke controls
- 💾 **Export**: Download memes as PNG images
- 📱 **Responsive**: Works on desktop and mobile

## 📚 Documentation

See the [`docs/`](docs/) folder for complete documentation:

- **[Styling Guide](docs/CYBERPUNK_STYLING_GUIDE.md)**: Complete cyberpunk design system reference
- **[Bug Fixes](docs/BUG_FIXES.md)**: Known issues and prevention strategies
- **[Quick Reference](docs/QUICK_REFERENCE.md)**: Quick lookup card

## 🛠️ Development

### Adding New Assets

The server automatically loads PNG files from the `assets/` folder via the `/api/assets` endpoint. Just drop new images in and restart the server!

**Note**: MacOS screenshots use Unicode narrow no-break space (`\u202f`). The API endpoint handles this automatically.

### API Endpoints

- `GET /api/assets` - Returns JSON array of PNG filenames

## 🐛 Troubleshooting

See [BUG_FIXES.md](docs/BUG_FIXES.md) for common issues and solutions.

## 📝 License

Personal project for skill building and learning.

---

*Built with ❤️ and neon glow effects*
