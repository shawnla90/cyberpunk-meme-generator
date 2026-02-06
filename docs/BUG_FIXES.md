# Bug Fixes & Prevention Guide

This document tracks bugs encountered during development and how to prevent them in the future.

---

## Unicode Space Character Issue (February 2026)

### Problem
Screenshot images were not loading when accessed via the web server, even though:
- Files existed in the `assets/` folder
- Server was running correctly
- URLs were properly encoded

### Root Cause
**MacOS screenshot filenames contain Unicode narrow no-break space (`\u202f`) instead of regular ASCII space (`\u0020`).**

When screenshots are taken on MacOS, the system inserts a Unicode narrow no-break space (`\u202f`) between the time and "AM/PM" text. This is invisible when viewing filenames but causes URL matching to fail.

**Example:**
- **Expected**: `Screenshot 2026-02-05 at 5.59.20 PM.png` (regular space)
- **Actual**: `Screenshot 2026-02-05 at 5.59.20\u202fPM.png` (Unicode narrow no-break space)

### Symptoms
- Images fail to load with 404 errors
- Console shows: `Failed to load template thumbnail`
- URLs appear correct but don't match actual filenames
- `encodeURIComponent()` encodes spaces as `%20` but files have `\u202f` (encoded as `%E2%80%AF`)

### Solution
1. **Immediate Fix**: Updated template array to use exact Unicode characters:
   ```javascript
   const templates = [
       'Screenshot 2026-02-05 at 5.59.20\u202fPM.png',  // Note: \u202f not regular space
       // ...
   ];
   ```

2. **Better Solution**: Use dynamic filename loading (see Prevention section)

### Code Changes
**File**: `script.js`

**Before:**
```javascript
const templates = [
    'Screenshot 2026-02-05 at 5.59.20 PM.png',  // Regular space - WRONG
    // ...
];
```

**After:**
```javascript
const templates = [
    'Screenshot 2026-02-05 at 5.59.20\u202fPM.png',  // Unicode space - CORRECT
    // ...
];
```

### Prevention Strategies

#### 1. Dynamic Filename Loading
Instead of hardcoding filenames, fetch them from the server:

```javascript
async loadTemplates() {
    try {
        // Fetch actual filenames from server
        const response = await fetch('/api/assets');
        const templates = await response.json();
        
        templates.forEach(template => {
            // Use exact filename from server
            img.src = this.getImageUrl(template);
        });
    } catch (error) {
        console.error('Failed to load templates:', error);
    }
}
```

#### 2. Filename Normalization Utility
Create a utility function to normalize filenames:

```javascript
normalizeFilename(filename) {
    // Replace Unicode spaces with regular spaces
    return filename.replace(/\u202f/g, ' ').replace(/\u00A0/g, ' ');
}
```

#### 3. Server-Side API Endpoint
Add an endpoint that returns actual filenames:

```python
# In server.py
def list_assets(self):
    import os
    import json
    assets_dir = 'assets'
    files = [f for f in os.listdir(assets_dir) if f.endswith('.png')]
    return json.dumps(files, ensure_ascii=False)
```

#### 4. Filename Validation
Add validation when adding new assets:

```javascript
validateFilename(filename) {
    // Check for problematic Unicode characters
    const problematicChars = ['\u202f', '\u00A0'];  // Narrow no-break space, non-breaking space
    const hasProblem = problematicChars.some(char => filename.includes(char));
    
    if (hasProblem) {
        console.warn(`Filename contains Unicode space: ${filename}`);
        console.warn('Consider renaming file to use regular spaces');
    }
    
    return filename;
}
```

### Detection Script
Create a script to detect Unicode spaces in filenames:

```python
#!/usr/bin/env python3
"""Check for Unicode spaces in asset filenames"""
import os

def check_unicode_spaces(directory='assets'):
    problematic_chars = ['\u202f', '\u00A0']  # Narrow no-break space, non-breaking space
    
    for filename in os.listdir(directory):
        if filename.endswith('.png'):
            for char in problematic_chars:
                if char in filename:
                    print(f"⚠️  WARNING: {filename} contains Unicode space ({repr(char)})")
                    print(f"   Consider renaming to use regular space")
                    break

if __name__ == '__main__':
    check_unicode_spaces()
```

### Best Practices Going Forward

1. **Always use dynamic filename loading** when possible
2. **Test image loading** after adding new assets
3. **Check browser console** for 404 errors
4. **Use server API endpoints** instead of hardcoding filenames
5. **Normalize filenames** when processing them
6. **Document filename requirements** in project README

### Related Issues
- CORS errors (resolved by removing unnecessary `crossOrigin` attribute)
- File protocol vs HTTP protocol (resolved by using web server)

---

## CORS and File Protocol Issue

### Problem
Images failed to load when opening HTML file directly (file:// protocol).

### Root Cause
`crossOrigin = 'anonymous'` was set, which requires CORS headers. CORS doesn't work with `file://` protocol.

### Solution
Removed `crossOrigin = 'anonymous'` since all resources are same-origin when using localhost server.

**Code Change:**
```javascript
// REMOVED: img.crossOrigin = 'anonymous';
// Not needed for same-origin requests
```

### Prevention
- Only use `crossOrigin` when loading from different origins
- Always use a web server for development (not file:// protocol)
- Document server requirements in README

---

## Testing Checklist

When adding new assets or screenshots:

- [ ] Check browser console for errors
- [ ] Verify images load correctly
- [ ] Test on different browsers
- [ ] Check network tab for 404s
- [ ] Validate filenames don't contain Unicode spaces
- [ ] Test with server running (not file://)
- [ ] Verify URL encoding works correctly

---

## Quick Reference

### Common Unicode Space Characters
- `\u0020` - Regular ASCII space (what we want)
- `\u00A0` - Non-breaking space (NBSP)
- `\u202f` - Narrow no-break space (MacOS screenshots use this)

### Detection
```javascript
// Check if filename has Unicode spaces
filename.includes('\u202f')  // Narrow no-break space
filename.includes('\u00A0')  // Non-breaking space
```

### Normalization
```javascript
// Replace Unicode spaces with regular spaces
filename.replace(/[\u202f\u00A0]/g, ' ')
```

---

*Last Updated: February 2026*
*Project: Cyberpunk Meme Generator*
