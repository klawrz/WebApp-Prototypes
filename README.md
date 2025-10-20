# WebApp Prototypes

A collection of AI-powered web application prototypes. Each prototype combines empathetic design with technical precision to support merchants and customer experience teams.

## 🛠️ Prototypes Overview

### 1. Script Debugger
**AI-powered script and Liquid code debugger**

Helps merchants debug their scripts and Liquid code with:
- Smart syntax error detection
- Automatic code fixes
- Dual explanation modes (technical + merchant-friendly)
- Real-time feedback

📁 `script-debugger/`

### 2. Support Troubleshooting Flowchart
**AI-powered troubleshooting flowchart generator**

Creates visual troubleshooting guides for customer support:
- Dynamic flow map generation
- Mermaid diagram visualization
- AI-powered decision trees
- Next.js + Anthropic Claude integration

📁 `support-troubleshooting-flowchart/`

### 3. CX Lens
**Customer experience analyzer and report card generator**

Analyzes store customer experience:
- Lighthouse performance audits
- Accessibility scoring
- SEO analysis
- Merchant-friendly report cards
- CLI + Web interface

📁 `cx-lens/`

### 4. AI Persona Configurator
**Dynamic AI agent personality builder**

Configure and test AI agent personalities:
- Visual personality trait sliders
- Real-time response preview
- Brand voice customization
- Reply generation testing

📁 `ai-persona-configurator/`

### 5. AI Return Assistant
**Siena-style return/exchange agent with conversational AI**

Simulates an intelligent return assistant with:
- Intent recognition and clarifying questions
- Smart decision logic (approve/exchange/review)
- Shopify API mock integration
- Auto-generated return labels
- Empathetic, conversational responses
- End-to-end return workflow

📁 `ai-return-assistant/`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

```bash
# Install all dependencies for all projects
npm install
```

### Development

Run individual projects:

```bash
# Script Debugger
npm run dev:script-debugger

# Support Troubleshooting Flowchart
npm run dev:support-flow

# CX Lens
npm run dev:cx-lens

# AI Persona Configurator
npm run dev:persona

# AI Return Assistant
npm run dev:return-assistant
```

### Building for Production

```bash
# Build all projects
npm run build:all

# Or build individual projects
npm run build:script-debugger
npm run build:support-flow
npm run build:cx-lens
npm run build:persona
npm run build:return-assistant
```

## 📁 Project Structure

```
webapp-prototypes/
├── package.json                       # Root package with workspaces
├── .gitignore                        # Shared ignore patterns
├── README.md                         # This file
│
├── script-debugger/                  # Vite + React + TypeScript
├── support-troubleshooting-flowchart/# Next.js + React + TypeScript
├── cx-lens/                          # Vite + React + Node CLI
├── ai-persona-configurator/          # Vite + React + TypeScript
└── ai-return-assistant/              # Vite + React + TypeScript
```

## 🔧 Technology Stack

**Common Technologies:**
- React + TypeScript
- Tailwind CSS
- Lucide Icons

**Framework Variations:**
- Vite (script-debugger, cx-lens, ai-persona-configurator, ai-return-assistant)
- Next.js (support-troubleshooting-flowchart)
- Node CLI (cx-lens)

## 🎨 Design Philosophy

All prototypes follow these principles:
- **Empathy First**: Clear, supportive messaging for non-technical users
- **Technical Precision**: Accurate analysis and recommendations
- **Dual Audiences**: Support both merchants and developers
- **Real-time Feedback**: Instant analysis and results
- **Beautiful UI**: Modern, accessible interfaces

## 📝 Contributing

Each project has its own README with detailed documentation:
- [Script Debugger README](./script-debugger/README.md)
- [Support Troubleshooting Flowchart README](./support-troubleshooting-flowchart/README.md)
- [CX Lens README](./cx-lens/README.md)
- [AI Persona Configurator README](./ai-persona-configurator/README.md)

## 🔐 Environment Variables

Some projects require environment variables. Check each project's `.env.example` file:
- `support-troubleshooting-flowchart/.env.example` - Anthropic API key
- `cx-lens/.env.example` - Optional configurations

## 📦 Workspace Commands

```bash
# Install dependencies for all projects
npm install

# Run a command in a specific workspace
npm run <script> --workspace=<workspace-name>

# Example: Install a package in a specific project
npm install lucide-react --workspace=script-debugger

# Clean all node_modules
npm run clean
```

## 🚢 Deployment

Each tool can be deployed independently:
- **Vite projects**: Build to `dist/` and deploy as static sites
- **Next.js**: Deploy to Vercel or any Node.js host
- **CLI tools**: Package and distribute via npm

## 📄 License

MIT

## 🔗 Repository

https://github.com/klawrz/WebApp-Prototypes

---

Built with empathy + technical reasoning ✨
