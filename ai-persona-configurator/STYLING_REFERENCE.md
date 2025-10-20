# Shopify Script Debugger - Styling & Architecture Guide

## COMPREHENSIVE OVERVIEW

This document provides a detailed analysis of the **Shopify Script Debugger** application's styling approach, tech stack, and UI structure to serve as a reference for building the Siena Persona Configurator with consistent visual design.

---

## 1. TECH STACK & FRAMEWORK

### Core Technologies
- **Framework**: React 18.2.0
- **Language**: TypeScript 5.2.2
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Icon Library**: Lucide React 0.294.0
- **Package Manager**: npm

### Development Environment
- **Node.js**: 18+ required
- **Dev Server**: Vite dev server
- **Production Build**: Vite build output to `dist/` directory
- **Type Checking**: TypeScript strict mode enabled
- **Linting**: ESLint with React hooks support

### Project Structure
```
shopify-script-debugger/
├── src/
│   ├── App.tsx              # Main React component (300+ lines)
│   ├── main.tsx             # React entry point
│   ├── index.css            # Global Tailwind styles
│   ├── types.ts             # TypeScript interfaces
│   └── services/
│       └── debugger.ts      # Analysis business logic
├── index.html               # HTML entry point
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies

```

---

## 2. CSS/STYLING APPROACH

### Styling Technology: Tailwind CSS
- **Approach**: Utility-first CSS framework
- **No Component Libraries**: Pure Tailwind with custom combinations
- **No CSS-in-JS**: No styled-components, emotion, or similar
- **No Shadow DOM**: All styling works with standard DOM

### PostCSS Pipeline
```
CSS Input → Tailwind Processing → Autoprefixer → Output
```

**Configuration Files**:
- `tailwind.config.js`: Extends theme with Siena brand colors
- `postcss.config.js`: Applies tailwindcss and autoprefixer plugins
- `index.css`: Imports Tailwind directives (@tailwind base, components, utilities)

### Global Styles (index.css)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #0f172a;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

#root {
  min-height: 100vh;
}
```

### Typography
- **Font Family**: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif
- **Default Line Height**: 1.5
- **Default Font Weight**: 400 (regular)
- **Text Rendering**: Optimized with -webkit-font-smoothing and -moz-osx-font-smoothing
- **Font Sizes**: Standard Tailwind scale (sm, base, lg, xl, 2xl, etc.)
- **Font Weights**: Used in Tailwind classes (font-medium, font-semibold, font-bold)

---

## 3. COLOR SYSTEM & DESIGN TOKENS

### Siena Brand Colors (Custom Theme)
```javascript
// tailwind.config.js
colors: {
  siena: {
    purple: '#6B46C1',    // Primary color
    blue: '#4299E1',      // Secondary accent
    green: '#48BB78',     // Success state
    orange: '#ED8936',    // Warning state
  }
}
```

### Extended Tailwind Colors Used
- **Slate**: slate-900, slate-800, slate-700, slate-600, slate-400, slate-300, slate-300/70
  - Primary neutral tones for backgrounds and borders
- **Purple**: purple-900, purple-600, purple-500, purple-400, purple-300
  - Primary brand accent
- **Red**: red-500, red-400, red-300
  - Error states and critical alerts
- **Yellow**: yellow-500
  - Warning states
- **Blue**: blue-500, blue-400
  - Info states
- **Green**: green-500, green-400, green-300
  - Success states
- **White**: text-white, bg-white/30

### Background Color Scheme
- **Primary Background**: `bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900`
  - Gradient from dark slate to purple to dark slate (diagonal)
- **Secondary Backgrounds**: `bg-slate-800/50` with `backdrop-blur-sm`
  - Frosted glass effect with partial opacity
- **Root Background**: `#0f172a` (very dark slate)

### Accent & Border Colors
- **Primary Border**: `border-purple-500/20` (20% opacity)
- **Interactive Borders**: `border-purple-500/30` to `border-purple-500/40`
- **Colored Borders**:
  - Error: `border-red-500/30`
  - Warning: `border-yellow-500/30` or `border-orange-500/30`
  - Success: `border-green-500/30`
  - Info: `border-blue-500/30`

### Overlay & Transparency Effects
- **Semantic Overlays**:
  - Error: `bg-red-500/10` (10% opacity background)
  - Warning: `bg-orange-500/10` or `bg-yellow-500/10`
  - Success: `bg-green-500/10`
  - Info: `bg-blue-500/10`
- **Frosted Glass**: `backdrop-blur-sm` on containers
- **Text Opacity**: `text-purple-300/70` for secondary/muted text

### Semantic Color Usage
| State | Background | Border | Text | Badge |
|-------|-----------|--------|------|-------|
| **Error** | `bg-red-500/10` | `border-red-500/30` | `text-red-400` | `bg-red-500 text-white` |
| **Warning** | `bg-orange-500/10` | `border-orange-500/30` | `text-orange-400` | `bg-yellow-500 text-slate-900` |
| **Success** | `bg-green-500/10` | `border-green-500/30` | `text-green-400` | `bg-green-500 text-white` |
| **Info** | `bg-blue-500/10` | `border-blue-500/30` | `text-blue-400` | `bg-blue-500 text-white` |
| **Primary Action** | N/A | N/A | `text-white` | `bg-purple-600 hover:bg-purple-700` |
| **Secondary Action** | N/A | N/A | `text-purple-300` | `bg-slate-700 hover:bg-slate-600` |

---

## 4. UI STRUCTURE & COMPONENTS

### Main Layout Structure
```
Header (border-b, backdrop blur)
  └─ Logo + Title + Tagline

Main Content
  └─ Two-column Grid (1 on mobile, 2 on desktop)
    ├─ Left Column (Input Section)
    │  ├─ Code Input Card
    │  └─ Example Scripts Card
    └─ Right Column (Results Section)
       ├─ Status Banner
       ├─ Issues List
       ├─ Explanation Tabs
       └─ Corrected Code Block

Footer
  └─ Tagline text
```

### Component Patterns

#### 1. **Card Container**
```tsx
<div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
  {/* Content */}
</div>
```
- Background: Semi-transparent slate with blur effect
- Border: Purple with 20% opacity
- Padding: 1.5rem (p-6)
- Rounded: 0.5rem (rounded-lg)

#### 2. **Card Header with Icon**
```tsx
<h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
  <Code className="w-5 h-5 text-purple-400" />
  Title Text
</h2>
```
- Font Size: text-lg (1.125rem)
- Weight: font-semibold (600)
- Color: text-white
- Margin Bottom: mb-4 (1rem)
- Icon Size: w-5 h-5 (1.25rem)
- Icon Color: text-purple-400

#### 3. **Input Field (Textarea)**
```tsx
<textarea
  className="w-full h-96 bg-slate-900 text-white p-4 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 font-mono text-sm resize-none"
  placeholder="..."
/>
```
- Background: bg-slate-900
- Text: text-white, font-mono, text-sm
- Border: border-purple-500/30, focus: border-purple-500
- Ring on Focus: ring-2 ring-purple-500/50
- Padding: p-4
- Height: h-96 (24rem)
- Rounded: rounded-lg
- Monospace: font-mono

#### 4. **Primary Action Button**
```tsx
<button className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
```
- Background: bg-purple-600, hover:bg-purple-700, disabled:bg-slate-700
- Text: text-white, font-medium (500)
- Padding: py-3 px-6
- Rounded: rounded-lg
- Transition: transition-colors duration-200
- Layout: flex items-center justify-center gap-2

#### 5. **Secondary Action Button**
```tsx
<button className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200">
```
- Lighter background than primary
- Same padding and transitions

#### 6. **Status Alert Banner**
Error/Warning State:
```tsx
<div className="rounded-lg p-4 flex items-start gap-3 bg-orange-500/10 border border-orange-500/30">
  <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
  <div>
    <h3 className="font-semibold text-orange-300">Issues Found</h3>
    <p className="text-sm text-slate-300">{message}</p>
  </div>
</div>
```

Success State:
```tsx
<div className="rounded-lg p-4 flex items-start gap-3 bg-green-500/10 border border-green-500/30">
  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
  <div>
    <h3 className="font-semibold text-green-300">All Clear!</h3>
    <p className="text-sm text-slate-300">{message}</p>
  </div>
</div>
```

#### 7. **Issue Card**
```tsx
<div className="p-3 rounded-lg border bg-red-500/10 border-red-500/30">
  <div className="flex items-start gap-2">
    <span className="text-xs font-semibold px-2 py-1 rounded bg-red-500 text-white">
      ERROR
    </span>
    <div className="flex-1">
      <p className="text-sm font-medium text-white">Category</p>
      <p className="text-sm text-slate-300 mt-1">Message</p>
    </div>
  </div>
</div>
```
- Semantic color based on severity (error/warning/info)
- Badge with uppercase severity label
- Two-line text: category (bold) + message (muted)

#### 8. **Tab Navigation**
```tsx
<div className="flex border-b border-purple-500/20">
  <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 bg-purple-600 text-white border-b-2 border-purple-400">
    <Code2 className="w-4 h-4" />
    Technical View
  </button>
  <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 bg-slate-800/30 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50">
    <User className="w-4 h-4" />
    Merchant View
  </button>
</div>
```
- Active Tab: bg-purple-600, text-white, border-b-2 border-purple-400
- Inactive Tab: bg-slate-800/30, text-slate-400
- Icon + Text: flex items-center justify-center gap-2
- Responsive Font: px-6 py-4

#### 9. **Code Block Display**
```tsx
<pre className="bg-slate-900 text-green-300 p-4 rounded-lg border border-purple-500/30 overflow-x-auto text-sm font-mono">
  <code>{correctedCode}</code>
</pre>
```
- Background: bg-slate-900
- Text: text-green-300, font-mono, text-sm
- Border: border-purple-500/30
- Overflow: overflow-x-auto (horizontal scroll for long lines)
- Padding: p-4

#### 10. **Loading Spinner**
```tsx
<div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
```
- Uses Tailwind's animate-spin
- Border coloring: border-white/30 (light) with border-t-white (top accent)

### Spacing System
- **Gap/Spacing**: gap-2, gap-3, gap-6, mb-4, mt-0.5, etc.
- **Padding**: p-3, p-4, p-6, p-12, py-3, px-6, etc.
- **Max Width**: max-w-7xl (80rem) for content container
- **Horizontal Padding**: px-4 sm:px-6 lg:px-8 (responsive)

### Responsive Grid
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
```
- Mobile: 1 column (grid-cols-1)
- Desktop (lg): 2 columns (lg:grid-cols-2)
- Gap: gap-6 (1.5rem)

---

## 5. KEY STYLING PATTERNS & CONVENTIONS

### Frosted Glass Morphism
Pattern: `bg-slate-800/50 backdrop-blur-sm`
- Used on all card containers for modern aesthetic
- Creates depth and visual hierarchy
- Consistent with contemporary web design trends

### Color Gradients
- **Main Background Gradient**:
  ```tsx
  className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
  ```
  - Direction: to-br (diagonal, top-left to bottom-right)
  - Colors: Dark slate → Purple → Dark slate

### Opacity & Transparency
- **Borders**: `/20` to `/40` opacity (15-40% visible)
- **Backgrounds**: `/10` opacity (10% visible, very subtle)
- **Text**: `/70` opacity for muted/secondary text
- **Icons**: No opacity modifications, using color variants instead

### Hover States
- **Buttons**: `hover:bg-purple-700`, `hover:bg-slate-600`
- **Text Links**: `hover:text-slate-300`, `hover:border-purple-500/40`
- **Transitions**: `transition-colors duration-200` (200ms ease)

### Disabled States
- **Buttons**: `disabled:bg-slate-700`, `disabled:cursor-not-allowed`
- **Inputs**: `disabled` attribute with visual feedback

### Focus States
- **Input Fields**:
  ```
  focus:border-purple-500
  focus:outline-none
  focus:ring-2
  focus:ring-purple-500/50
  ```
- Ring provides visual feedback on focus
- Outline removed to use custom ring

### Semantic Sizing
- **Icon Sizes**: w-4 h-4 (small), w-5 h-5 (medium), w-6 h-6 (large), w-16 h-16 (extra large)
- **Text Sizes**: text-sm, text-base (default), text-lg, text-xl, text-2xl
- **Container Sizes**: p-3, p-4, p-6, p-12 for padding consistency

### Dark Mode
- Application uses dark theme exclusively
- No light mode implementation
- Uses slate and purple color palette optimized for dark backgrounds

---

## 6. ICON LIBRARY & VISUAL ELEMENTS

### Lucide React Icons Used
```typescript
import { 
  AlertCircle,    // Error/warning indicator
  CheckCircle,    // Success indicator
  Code,           // Main logo/header
  Code2,          // Tab icon
  Copy,           // Copy button
  Sparkles,       // AI/magic indicator
  User            // User/merchant view icon
} from 'lucide-react'
```

### Icon Styling Conventions
- **Sizes**: w-4 h-4 (small, 1rem), w-5 h-5 (medium, 1.25rem), w-6 h-6 (large, 1.5rem), w-16 h-16 (hero, 4rem)
- **Colors**: text-purple-400, text-white, text-red-400, text-green-400, text-orange-400
- **Positions**: Paired with text using `flex items-center gap-2`
- **Flex Shrink**: `flex-shrink-0` when next to text to maintain size

---

## 7. TYPOGRAPHY & TEXT STYLING

### Font Scale
```
text-xs     = 0.75rem (12px)
text-sm     = 0.875rem (14px)
text-base   = 1rem (16px)
text-lg     = 1.125rem (18px)
text-xl     = 1.25rem (20px)
text-2xl    = 1.5rem (24px)
```

### Font Weights
```
font-medium     = 500
font-semibold   = 600
font-bold       = 700
```

### Text Color Hierarchy
1. **Primary Text**: `text-white` (headings, important info)
2. **Secondary Text**: `text-slate-300` (body text)
3. **Tertiary/Muted**: `text-purple-300/70` or `text-slate-400` (helper text)
4. **Accent Text**: `text-purple-300`, `text-orange-400`, `text-green-400`, `text-red-400` (semantic)

### Monospace Font
```
font-mono text-sm
```
- Used for code displays, commands, and technical text
- Inherited from global font-family fallback

### Text Spacing
```
mb-1, mb-2, mb-4    = margin-bottom (0.25rem, 0.5rem, 1rem)
mt-0.5              = margin-top (0.125rem)
whitespace-pre-line = Preserve line breaks in text
```

---

## 8. ANIMATION & TRANSITIONS

### Implemented Animations
1. **Button Transitions**: `transition-colors duration-200`
   - Color changes on hover/focus
   - 200ms smooth transition

2. **Loading Spinner**: `animate-spin`
   - Built-in Tailwind animation
   - Used on submit button during analysis

### Animation Patterns
- All transitions use `duration-200` (200ms)
- Only color properties animated (performance optimized)
- No complex animations, focus on responsiveness

---

## 9. LAYOUT & SPACING SYSTEM

### Container Sizes
```
max-w-7xl  = 80rem (1280px) - Main content container
px-4       = 1rem (mobile)
sm:px-6    = 1.5rem (small screens)
lg:px-8    = 2rem (large screens)
```

### Vertical Spacing
```
Header:     border-b, py-6
Main:       py-8
Content:    py-4, py-3, py-2
Footer:     mt-12
```

### Grid System
```
grid grid-cols-1 lg:grid-cols-2 gap-6
- Mobile: Single column
- Large screens: Two equal columns
- Gap: 1.5rem (consistent spacing)
```

### Flexbox Patterns
```
flex items-center gap-3        # Horizontal, centered
flex flex-col                  # Vertical stack
flex-1                         # Take remaining space
justify-between                # Space apart
```

---

## 10. FILES TO REFERENCE FOR STYLING

### Critical Files for Design System
1. **`tailwind.config.js`** (20 lines)
   - Location: `/Users/adamtraversy/Studio/Programming/Siena/shopify-script-debugger/tailwind.config.js`
   - Contains: Siena brand color definitions
   - Reference for: Color tokens, theme extensions

2. **`src/index.css`** (30 lines)
   - Location: `/Users/adamtraversy/Studio/Programming/Siena/shopify-script-debugger/src/index.css`
   - Contains: Global typography, root styles, Tailwind directives
   - Reference for: Default font, background color, base styles

3. **`src/App.tsx`** (300+ lines)
   - Location: `/Users/adamtraversy/Studio/Programming/Siena/shopify-script-debugger/src/App.tsx`
   - Contains: All UI components with inline Tailwind classes
   - Reference for: Component patterns, layout structure, styling patterns
   - Key sections:
     - Header: Lines 46-62
     - Input section: Lines 68-138
     - Results section: Lines 140-288
     - Status banners: Lines 155-177
     - Issue cards: Lines 180-214
     - Tabs: Lines 216-242
     - Code display: Lines 254-271

### Supporting Files
4. **`postcss.config.js`** (6 lines)
   - PostCSS configuration for Tailwind + Autoprefixer

5. **`package.json`** (32 lines)
   - Dependencies: React, TypeScript, Tailwind CSS, Lucide React, Vite

6. **`vite.config.ts`** (6 lines)
   - Vite configuration with React plugin

---

## 11. DESIGN PRINCIPLES OBSERVED

### 1. **Dark-First Design**
- Entire application uses dark theme
- Slate and purple primary palette
- High contrast for accessibility

### 2. **Empathetic UI**
- Dual-view explanations (technical vs. merchant-friendly)
- Clear severity indicators (error, warning, info)
- Helpful placeholder text and examples

### 3. **Modern Aesthetic**
- Frosted glass morphism with backdrop blur
- Gradient backgrounds
- Smooth transitions and hover states
- Premium feeling with subtle effects

### 4. **Accessibility**
- Semantic colors with clear status indicators
- Icon + text combinations for clarity
- Focus states with visible ring
- Sufficient color contrast on dark background

### 5. **Consistency**
- Reusable card component pattern
- Unified button styling (primary/secondary)
- Consistent spacing system (gap, padding, margin)
- Standard border treatment (purple-500/20-40)

### 6. **Performance**
- Only color transitions (cheap to animate)
- Minimal animations
- No shadow DOM or complex CSS-in-JS
- Pure utility-first Tailwind

---

## 12. QUICK START CHECKLIST FOR PERSONA CONFIGURATOR

To match the Shopify Script Debugger's design:

- [ ] Install: React + TypeScript + Tailwind CSS + Lucide React
- [ ] Configure: tailwind.config.js with Siena colors (purple, blue, green, orange)
- [ ] Setup: PostCSS with tailwindcss + autoprefixer
- [ ] Typography: Set Inter font family, dark background (#0f172a)
- [ ] Cards: Use `bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6` pattern
- [ ] Buttons: Primary (`bg-purple-600 hover:bg-purple-700`), Secondary (`bg-slate-700 hover:bg-slate-600`)
- [ ] Spacing: Use gap-6, py-8, px-4 sm:px-6 lg:px-8 system
- [ ] Colors: Apply semantic colors (red/orange for error, green for success, blue for info)
- [ ] Icons: Use Lucide React for consistency
- [ ] Transitions: Add `transition-colors duration-200` for smooth interactions
- [ ] Grid: Single column on mobile, two columns on lg breakpoint
- [ ] Focus States: Use `focus:ring-2 focus:ring-purple-500/50` on inputs
- [ ] Header: Gradient background `from-slate-900 via-purple-900 to-slate-900`

---

## 13. KEY MEASUREMENTS & VALUES

### Standard Values to Use
```
Border Radius: rounded-lg (0.5rem)
Border Color: border-purple-500/20 (normal), border-purple-500/30 (hover)
Card Padding: p-6 (1.5rem)
Gap between elements: gap-6 (1.5rem) or gap-2 (0.5rem)
Input Height: h-96 (24rem) for textarea
Button Padding: py-3 px-6
Icon Size: w-5 h-5 (medium, 1.25rem)
Font Size Default: text-sm (0.875rem)
Font Size Large: text-lg (1.125rem)
Line Height: leading-tight or default 1.5
Max Width: max-w-7xl (80rem)
Transition Speed: duration-200 (200ms)
```

---

## SUMMARY

The **Shopify Script Debugger** is built with:

1. **Tech**: React + TypeScript + Tailwind CSS + Vite
2. **Styling**: 100% Tailwind utility-first, no CSS modules or styled-components
3. **Colors**: Dark theme with Siena brand colors (purple primary, blue/green/orange accents)
4. **Components**: Reusable patterns (cards, buttons, alerts, tabs)
5. **Layout**: Responsive grid (1 col mobile, 2 col desktop)
6. **Effects**: Frosted glass, gradients, smooth transitions
7. **Icons**: Lucide React throughout
8. **Accessibility**: Semantic colors, focus states, clear hierarchy

This document should serve as your complete reference for building the Persona Configurator with matching visual design and consistency.

