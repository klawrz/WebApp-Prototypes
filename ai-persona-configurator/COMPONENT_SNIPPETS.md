# Shopify Script Debugger - Component Copy-Paste Snippets

Quick reference for common UI patterns. Copy and adapt these for the Persona Configurator.

---

## 1. TAILWIND CONFIG (tailwind.config.js)

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        siena: {
          purple: '#6B46C1',
          blue: '#4299E1',
          green: '#48BB78',
          orange: '#ED8936',
        }
      }
    },
  },
  plugins: [],
}
```

---

## 2. GLOBAL STYLES (src/index.css)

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

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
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

---

## 3. POSTCSS CONFIG (postcss.config.js)

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## 4. VITE CONFIG (vite.config.ts)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

---

## 5. PAGE LAYOUT (Main Background + Header)

```tsx
import { Code, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Your App Title</h1>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-purple-300">Tagline</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Content goes here */}
      </main>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-sm text-purple-300/70">
          Built with empathy + technical reasoning
        </p>
      </div>
    </div>
  );
}
```

---

## 6. TWO-COLUMN GRID LAYOUT

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  {/* Left Column */}
  <div className="space-y-4">
    {/* Sections */}
  </div>

  {/* Right Column */}
  <div className="space-y-4">
    {/* Sections */}
  </div>
</div>
```

---

## 7. CARD CONTAINER

```tsx
<div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
    <Icon className="w-5 h-5 text-purple-400" />
    Title
  </h2>
  {/* Content */}
</div>
```

---

## 8. TEXTAREA INPUT

```tsx
<textarea
  value={state}
  onChange={(e) => setState(e.target.value)}
  placeholder="Enter text here..."
  className="w-full h-96 bg-slate-900 text-white p-4 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 font-mono text-sm resize-none"
  disabled={isLoading}
/>
```

---

## 9. PRIMARY BUTTON (with Loading State)

```tsx
const [isLoading, setIsLoading] = useState(false);

<button
  onClick={handleClick}
  disabled={isLoading || !isValid}
  className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
>
  {isLoading ? (
    <>
      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      Loading...
    </>
  ) : (
    <>
      <Icon className="w-5 h-5" />
      Click Me
    </>
  )}
</button>
```

---

## 10. SECONDARY BUTTON

```tsx
<button className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200">
  Secondary Action
</button>
```

---

## 11. STATUS ALERT - SUCCESS

```tsx
import { CheckCircle } from 'lucide-react';

<div className="rounded-lg p-4 flex items-start gap-3 bg-green-500/10 border border-green-500/30">
  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
  <div className="flex-1">
    <h3 className="font-semibold mb-1 text-green-300">Success!</h3>
    <p className="text-sm text-slate-300">
      Everything is working perfectly.
    </p>
  </div>
</div>
```

---

## 12. STATUS ALERT - ERROR

```tsx
import { AlertCircle } from 'lucide-react';

<div className="rounded-lg p-4 flex items-start gap-3 bg-orange-500/10 border border-orange-500/30">
  <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
  <div className="flex-1">
    <h3 className="font-semibold mb-1 text-orange-300">Issues Found</h3>
    <p className="text-sm text-slate-300">
      We found some issues that need attention.
    </p>
  </div>
</div>
```

---

## 13. ISSUE/ITEM CARD

```tsx
<div className="p-3 rounded-lg border bg-red-500/10 border-red-500/30">
  <div className="flex items-start gap-2">
    <span className="text-xs font-semibold px-2 py-1 rounded bg-red-500 text-white">
      ERROR
    </span>
    <div className="flex-1">
      <p className="text-sm font-medium text-white">Category Name</p>
      <p className="text-sm text-slate-300 mt-1">Description of the issue</p>
    </div>
  </div>
</div>

{/* Different severity levels */}
{/* WARNING: bg-yellow-500/10 border-yellow-500/30, badge bg-yellow-500 text-slate-900 */}
{/* INFO: bg-blue-500/10 border-blue-500/30, badge bg-blue-500 text-white */}
{/* SUCCESS: bg-green-500/10 border-green-500/30, badge bg-green-500 text-white */}
```

---

## 14. TAB NAVIGATION

```tsx
import { Code2, User } from 'lucide-react';

const [activeTab, setActiveTab] = useState('technical');

<div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 overflow-hidden">
  {/* Tab Headers */}
  <div className="flex border-b border-purple-500/20">
    <button
      onClick={() => setActiveTab('technical')}
      className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 ${
        activeTab === 'technical'
          ? 'bg-purple-600 text-white border-b-2 border-purple-400'
          : 'bg-slate-800/30 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
      }`}
    >
      <Code2 className="w-4 h-4" />
      Technical
    </button>
    <button
      onClick={() => setActiveTab('merchant')}
      className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 ${
        activeTab === 'merchant'
          ? 'bg-purple-600 text-white border-b-2 border-purple-400'
          : 'bg-slate-800/30 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
      }`}
    >
      <User className="w-4 h-4" />
      Merchant
    </button>
  </div>

  {/* Tab Content */}
  <div className="p-6">
    {activeTab === 'technical' && <div>Technical content</div>}
    {activeTab === 'merchant' && <div>Merchant content</div>}
  </div>
</div>
```

---

## 15. CODE BLOCK WITH COPY

```tsx
import { Copy } from 'lucide-react';
import { useState } from 'react';

const [copied, setCopied] = useState(false);

const handleCopy = async (text: string) => {
  await navigator.clipboard.writeText(text);
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
};

<div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-lg font-semibold text-white">Code Block</h3>
    <button
      onClick={() => handleCopy(codeContent)}
      className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-purple-300 rounded-lg transition-colors text-sm"
    >
      <Copy className="w-4 h-4" />
      {copied ? 'Copied!' : 'Copy'}
    </button>
  </div>
  <pre className="bg-slate-900 text-green-300 p-4 rounded-lg border border-purple-500/30 overflow-x-auto text-sm font-mono">
    <code>{codeContent}</code>
  </pre>
</div>
```

---

## 16. EMPTY STATE

```tsx
import { Code } from 'lucide-react';

<div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-12 text-center">
  <Code className="w-16 h-16 text-purple-400 mx-auto mb-4 opacity-50" />
  <h3 className="text-lg font-medium text-white mb-2">Ready to Start</h3>
  <p className="text-purple-300 text-sm">
    Your content goes here. Start by taking an action.
  </p>
</div>
```

---

## 17. SPACING UTILITIES

```tsx
{/* Margins */}
className="mb-4"        // margin-bottom: 1rem
className="mt-2"        // margin-top: 0.5rem
className="my-6"        // margin top & bottom: 1.5rem

{/* Padding */}
className="p-6"         // padding all: 1.5rem
className="px-4"        // padding left & right: 1rem
className="py-3"        // padding top & bottom: 0.75rem
className="p-3"         // padding: 0.75rem

{/* Gaps (in flex/grid) */}
className="gap-2"       // gap: 0.5rem
className="gap-3"       // gap: 0.75rem
className="gap-6"       // gap: 1.5rem

{/* Space between children */}
className="space-y-4"   // children have 1rem vertical gap
className="space-x-2"   // children have 0.5rem horizontal gap
```

---

## 18. RESPONSIVE BREAKPOINTS

```tsx
{/* Mobile first approach */}
className="grid grid-cols-1 lg:grid-cols-2"
// Mobile: 1 column, Large screens (1024px): 2 columns

className="px-4 sm:px-6 lg:px-8"
// Mobile: 1rem, Small (640px): 1.5rem, Large (1024px): 2rem

className="text-sm lg:text-base"
// Mobile: Small text, Large: Normal text
```

---

## 19. COLORS QUICK REFERENCE

```tsx
{/* Backgrounds */}
"bg-slate-900"          // Very dark
"bg-slate-800/50"       // Semi-transparent dark
"bg-purple-600"         // Primary action
"bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"

{/* Text */}
"text-white"            // Primary text
"text-slate-300"        // Secondary text
"text-purple-400"       // Accent text
"text-purple-300/70"    // Muted text

{/* Borders */}
"border-purple-500/20"  // Subtle border
"border-purple-500/30"  // Medium border
"border-red-500/30"     // Error border

{/* Semantic colors */}
// Error
"bg-red-500/10 border-red-500/30 text-red-400"
// Warning
"bg-orange-500/10 border-orange-500/30 text-orange-400"
// Success
"bg-green-500/10 border-green-500/30 text-green-400"
// Info
"bg-blue-500/10 border-blue-500/30 text-blue-400"
```

---

## 20. COMMON ICON IMPORTS

```tsx
import {
  AlertCircle,    // Error/warning indicator
  CheckCircle,    // Success indicator
  Code,           // Main logo/header
  Code2,          // Alternative code icon
  Copy,           // Copy to clipboard
  Sparkles,       // AI/magic indicator
  User,           // User/person indicator
  Settings,       // Settings/config
  ChevronDown,    // Dropdown arrow
  X,              // Close button
  ArrowRight,     // Next/forward
  Info,           // Info indicator
  Check,          // Check mark
} from 'lucide-react'
```

---

## QUICK COPY-PASTE SETUP

### Step 1: Install Dependencies
```bash
npm install react react-dom typescript tailwindcss postcss autoprefixer lucide-react
npm install -D @vitejs/plugin-react vite @types/react @types/react-dom
```

### Step 2: Initialize Tailwind
```bash
npx tailwindcss init -p
```

### Step 3: Copy Configuration Files
- Copy tailwind.config.js above
- Copy postcss.config.js above
- Copy src/index.css above

### Step 4: Start Using Components
Import the snippets above and customize for your needs!

---

## CUSTOMIZATION NOTES

1. **Colors**: Change color values in tailwind.config.js siena theme
2. **Typography**: Modify font-family in src/index.css :root
3. **Spacing**: Use standard Tailwind spacing scale (4px base unit)
4. **Icons**: Swap lucide-react icons as needed
5. **Shadows**: Add shadow effects using Tailwind shadow utilities
6. **Animations**: Use Tailwind animation utilities (duration, timing, etc.)

