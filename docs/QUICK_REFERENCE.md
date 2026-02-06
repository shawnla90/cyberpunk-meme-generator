# Quick Reference Card

## 🎨 Cyberpunk Styling Quick Reference

### Colors
```css
--neon-cyan: #00ffff      /* Primary accent */
--neon-pink: #ff00ff      /* Secondary accent */
--neon-green: #00ff00     /* Success/actions */
--neon-yellow: #ffff00    /* Warnings */
--dark-bg: #0a0a0f        /* Main background */
--darker-bg: #050508      /* Input backgrounds */
--panel-bg: #111118       /* Panel backgrounds */
```

### Typography
- **Headings**: `Orbitron` (bold, uppercase, letter-spacing)
- **Body**: `Rajdhani` (regular, readable)
- **Labels**: `Share Tech Mono` (monospace, technical)

### Common Patterns
```css
/* Neon Button */
.cyber-btn {
    background: linear-gradient(135deg, var(--neon-cyan), var(--neon-green));
    border: none;
    border-radius: 4px;
    font-family: 'Orbitron', sans-serif;
    text-transform: uppercase;
    transition: all 0.3s ease;
}

/* Glowing Input */
.cyber-input {
    background: var(--darker-bg);
    border: 1px solid var(--neon-cyan);
    border-radius: 4px;
    transition: all 0.3s ease;
}

/* Text Glow */
.neon-text {
    text-shadow: 0 0 10px var(--neon-cyan),
                 0 0 20px var(--neon-cyan),
                 0 0 30px var(--neon-cyan);
}
```

---

## 🐛 Common Issues & Quick Fixes

### Images Not Loading
1. ✅ Check server running: `python3 server.py`
2. ✅ Check browser console for errors
3. ✅ Verify Unicode spaces in filenames (`\u202f`)
4. ✅ Use API endpoint: `/api/assets`

### Unicode Space Detection
```javascript
// Check for problematic Unicode spaces
filename.includes('\u202f')  // Narrow no-break space (MacOS)
filename.includes('\u00A0')  // Non-breaking space

// Normalize filename
filename.replace(/\u202f/g, ' ').replace(/\u00A0/g, ' ')
```

### CORS Issues
- ❌ Don't use `file://` protocol
- ✅ Always use web server (`http://localhost:8001`)
- ❌ Don't use `crossOrigin` for same-origin requests

---

## 📚 Documentation Files

- **`CYBERPUNK_STYLING_GUIDE.md`**: Complete styling reference
- **`BUG_FIXES.md`**: Detailed bug documentation
- **`README.md`**: Project overview

---

## 🚀 Quick Commands

```bash
# Start server
python3 server.py

# Check for Unicode spaces in assets
python3 -c "import os; [print(f) for f in os.listdir('assets') if '\u202f' in f]"

# Test API endpoint
curl http://localhost:8001/api/assets
```

---

*Keep this handy for quick lookups!*
