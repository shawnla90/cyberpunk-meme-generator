# Cyberpunk Styling Guide

A comprehensive reference for the cyberpunk design system used in the Meme Generator project. This guide documents colors, typography, components, and design patterns for future reference and skill building.

## Table of Contents
- [Color Palette](#color-palette)
- [Typography](#typography)
- [Design Tokens](#design-tokens)
- [Component Styles](#component-styles)
- [Animations & Effects](#animations--effects)
- [Layout Patterns](#layout-patterns)
- [Usage Examples](#usage-examples)

---

## Color Palette

### Primary Neon Colors
The cyberpunk aesthetic relies on vibrant, high-contrast neon colors:

```css
--neon-cyan: #00ffff      /* Primary accent - electric cyan */
--neon-pink: #ff00ff      /* Secondary accent - magenta */
--neon-green: #00ff00     /* Success/action - bright green */
--neon-yellow: #ffff00    /* Warning/highlight - yellow */
```

**Usage:**
- Cyan: Primary borders, glows, and interactive elements
- Pink: Secondary accents, active states, and highlights
- Green: Success states, download buttons, positive actions
- Yellow: Warnings, secondary buttons, call-to-action

### Background Colors
Dark backgrounds create contrast with neon accents:

```css
--dark-bg: #0a0a0f        /* Main background - very dark blue-black */
--darker-bg: #050508       /* Input fields, deeper backgrounds */
--panel-bg: #111118        /* Panel/sidebar backgrounds */
```

### Text Colors
```css
--text-primary: #00ffff    /* Primary text - cyan */
--text-secondary: #ffffff   /* Body text - white */
```

### Border & Glow Effects
```css
--border-glow: rgba(0, 255, 255, 0.5)  /* Cyan glow for borders */
```

---

## Typography

### Font Families

Three Google Fonts create the cyberpunk aesthetic:

1. **Orbitron** (`font-family: 'Orbitron', sans-serif`)
   - Usage: Headings, titles, buttons
   - Weights: 400 (regular), 700 (bold), 900 (black)
   - Style: Futuristic, geometric, tech-inspired
   - Example: `.glitch`, `.panel-title`, `.cyber-btn`

2. **Rajdhani** (`font-family: 'Rajdhani', sans-serif`)
   - Usage: Body text, inputs, general UI
   - Weights: 300 (light), 400 (regular), 600 (semi-bold), 700 (bold)
   - Style: Clean, modern, readable
   - Example: `body`, `.cyber-input`, `.cyber-select`

3. **Share Tech Mono** (`font-family: 'Share Tech Mono', monospace`)
   - Usage: Labels, values, technical text
   - Style: Monospace, terminal-like
   - Example: `.subtitle`, `.section-title`, `.text-input-group span`

### Typography Hierarchy

```css
/* Headings */
.glitch {
    font-size: 3.5rem;        /* Main title */
    font-weight: 900;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

.panel-title {
    font-size: 1.5rem;        /* Section headers */
    font-weight: 700;
    letter-spacing: 0.1em;
}

.section-title {
    font-size: 1rem;         /* Subsection headers */
    letter-spacing: 0.1em;
}

/* Body */
body {
    font-size: 1rem;          /* Base body text */
}

/* Small text */
.text-input-group span {
    font-size: 0.9rem;        /* Helper text, values */
}
```

---

## Design Tokens

### Spacing
- **Gap between sections**: `25px`
- **Gap within sections**: `15px`
- **Gap in input groups**: `8px`
- **Template grid gap**: `10px`
- **Container padding**: `20px`

### Border Radius
- **Panels/containers**: `8px`
- **Inputs/buttons**: `4px`
- **Color picker**: `4px` (outer), `2px` (inner swatch)
- **Slider thumb**: `50%` (circular)

### Border Widths
- **Standard borders**: `2px solid`
- **Input borders**: `1px solid`
- **Section dividers**: `1px solid`

### Shadows & Glows

**Panel Glow:**
```css
box-shadow: 
    0 0 20px rgba(0, 255, 255, 0.3),      /* Outer glow */
    inset 0 0 20px rgba(0, 255, 255, 0.05); /* Inner glow */
```

**Button Hover:**
```css
box-shadow: 0 5px 20px rgba(0, 255, 255, 0.4);
```

**Text Glow:**
```css
text-shadow: 
    0 0 10px var(--neon-cyan),
    0 0 20px var(--neon-cyan),
    0 0 30px var(--neon-cyan);
```

**Canvas Border:**
```css
box-shadow: 0 0 30px rgba(255, 0, 255, 0.4);
```

---

## Component Styles

### Buttons

#### Primary Button (`.cyber-btn`)
```css
background: linear-gradient(135deg, var(--neon-cyan), var(--neon-green));
padding: 12px 20px;
border-radius: 4px;
font-family: 'Orbitron', sans-serif;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.1em;
transition: all 0.3s ease;
```

**Hover State:**
- `transform: translateY(-2px)` - Slight lift
- Enhanced glow effect

#### Secondary Button (`.cyber-btn.secondary`)
```css
background: linear-gradient(135deg, var(--neon-pink), var(--neon-yellow));
```

#### Download Button (`.cyber-btn.download-btn`)
```css
background: linear-gradient(135deg, var(--neon-green), var(--neon-cyan));
font-size: 1rem;
padding: 15px;
```

### Input Fields

#### Text Input (`.cyber-input`)
```css
background: var(--darker-bg);
border: 1px solid var(--neon-cyan);
border-radius: 4px;
padding: 10px;
color: var(--text-secondary);
font-family: 'Rajdhani', sans-serif;
transition: all 0.3s ease;
```

**Focus State:**
- Border changes to `var(--neon-pink)`
- Pink glow: `box-shadow: 0 0 10px rgba(255, 0, 255, 0.5)`

#### Select Dropdown (`.cyber-select`)
Same styling as text input with `cursor: pointer`

#### Slider (`.slider`)
```css
width: 100%;
height: 6px;
background: var(--darker-bg);
border-radius: 3px;
```

**Slider Thumb:**
- Size: `18px × 18px`
- Background: `var(--neon-cyan)`
- Glow: `box-shadow: 0 0 10px rgba(0, 255, 255, 0.8)`

#### Color Picker (`.color-picker`)
```css
width: 60px;
height: 40px;
border: 2px solid var(--neon-cyan);
border-radius: 4px;
```

### Panels & Containers

#### Sidebar Panel (`.sidebar`)
```css
background: var(--panel-bg);
border: 2px solid var(--neon-cyan);
border-radius: 8px;
padding: 20px;
box-shadow: [glow effects];
position: sticky;
top: 20px;
```

#### Canvas Area (`.canvas-area`)
```css
background: var(--panel-bg);
border: 2px solid var(--neon-cyan);
border-radius: 8px;
padding: 20px;
min-height: 600px;
display: flex;
justify-content: center;
align-items: center;
```

### Template Grid

#### Template Item (`.template-item`)
```css
aspect-ratio: 1;              /* Square thumbnails */
border: 2px solid transparent;
border-radius: 4px;
overflow: hidden;
transition: all 0.3s ease;
```

**Hover State:**
- Border: `var(--neon-cyan)`
- Glow: `box-shadow: 0 0 15px rgba(0, 255, 255, 0.5)`
- Scale: `transform: scale(1.05)`

**Active State:**
- Border: `var(--neon-pink)`
- Glow: `box-shadow: 0 0 20px rgba(255, 0, 255, 0.7)`

---

## Animations & Effects

### Glitch Effect

The main title uses a CSS glitch animation:

```css
@keyframes glitch {
    0%, 100% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    60% { transform: translate(2px, 2px); }
    80% { transform: translate(2px, -2px); }
}
```

**Implementation:**
- Uses `::before` and `::after` pseudo-elements
- Creates RGB color separation effect
- Clipping animations create the "glitch" appearance

### Background Gradients

**Body Background:**
```css
background: 
    radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 0, 255, 0.1) 0%, transparent 50%);
```

Creates subtle ambient lighting effects.

### Transitions

All interactive elements use smooth transitions:
```css
transition: all 0.3s ease;
```

**Common transitions:**
- Hover: `transform`, `box-shadow`, `border-color`
- Focus: `border-color`, `box-shadow`
- Active: `border-color`, `transform`

---

## Layout Patterns

### Grid Layout

**Main Content:**
```css
.main-content {
    display: grid;
    grid-template-columns: 350px 1fr;  /* Sidebar | Canvas */
    gap: 20px;
}
```

**Template Grid:**
```css
.template-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);  /* 2 columns */
    gap: 10px;
}
```

### Flexbox Patterns

**Control Panel:**
```css
.control-panel {
    display: flex;
    flex-direction: column;
    gap: 25px;
}
```

**Color Picker Group:**
```css
.color-picker-group {
    display: flex;
    gap: 10px;
    align-items: center;
}
```

### Responsive Design

**Breakpoint: 1200px**
```css
@media (max-width: 1200px) {
    .main-content {
        grid-template-columns: 1fr;  /* Stack vertically */
    }
    
    .sidebar {
        position: relative;  /* Remove sticky */
        top: 0;
    }
    
    .glitch {
        font-size: 2.5rem;  /* Smaller title */
    }
}
```

---

## Usage Examples

### Creating a New Cyberpunk Button

```css
.my-cyber-button {
    padding: 12px 20px;
    background: linear-gradient(135deg, var(--neon-cyan), var(--neon-pink));
    border: none;
    border-radius: 4px;
    color: var(--dark-bg);
    font-family: 'Orbitron', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: all 0.3s ease;
}

.my-cyber-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(0, 255, 255, 0.4);
}
```

### Creating a Glowing Input

```css
.my-cyber-input {
    background: var(--darker-bg);
    border: 1px solid var(--neon-cyan);
    border-radius: 4px;
    padding: 10px;
    color: var(--text-secondary);
    font-family: 'Rajdhani', sans-serif;
    transition: all 0.3s ease;
}

.my-cyber-input:focus {
    outline: none;
    border-color: var(--neon-pink);
    box-shadow: 0 0 10px rgba(255, 0, 255, 0.5);
}
```

### Creating a Neon Text Effect

```css
.neon-text {
    color: var(--neon-cyan);
    text-shadow: 
        0 0 10px var(--neon-cyan),
        0 0 20px var(--neon-cyan),
        0 0 30px var(--neon-cyan);
    font-family: 'Orbitron', sans-serif;
    font-weight: 700;
}
```

---

## Design Principles

1. **High Contrast**: Dark backgrounds with bright neon accents
2. **Glow Effects**: Extensive use of `box-shadow` and `text-shadow` for neon glow
3. **Smooth Transitions**: All interactions use `0.3s ease` transitions
4. **Consistent Spacing**: Use CSS custom properties and consistent gap values
5. **Typography Hierarchy**: Clear distinction between headings, body, and labels
6. **Responsive First**: Mobile breakpoint at 1200px for single-column layout

---

## Color Psychology

- **Cyan (#00ffff)**: Technology, digital, primary actions
- **Pink/Magenta (#ff00ff)**: Energy, excitement, secondary actions
- **Green (#00ff00)**: Success, positive actions, downloads
- **Yellow (#ffff00)**: Warnings, highlights, attention

---

## Browser Compatibility Notes

- Uses CSS custom properties (CSS Variables) - supported in all modern browsers
- Glitch effect uses `clip` property - may need fallback for older browsers
- Slider styling uses `-webkit-` and `-moz-` prefixes for cross-browser support
- Color picker uses vendor-specific pseudo-elements for styling

---

## Future Enhancements

Consider adding:
- Dark/light mode toggle
- Additional color themes (matrix green, synthwave purple)
- More animation variations
- Custom scrollbar styling
- Loading animations
- Particle effects background

---

*Last Updated: February 2026*
*Project: Cyberpunk Meme Generator*
