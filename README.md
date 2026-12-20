# Yuanyuan Xu - Portfolio

Welcome to my professional portfolio showcasing my work as a Data Scientist & AI Engineer.

## 🚀 Live Demo

Visit my portfolio: [https://cavalryxyy.github.io/BudingBlog/](https://cavalryxyy.github.io/BudingBlog/)

## 📋 About Me

I am a Data Scientist & AI Engineer with extensive experience in:
- **Machine Learning Operations (MLOps)**
- **Industrial IoT & Manufacturing Optimization**
- **Computer Vision Applications**
- **Business Analytics**
- **Web Applications & Cloud Infrastructure**

## 📞 Contact Information

- **Email**: xuyuanyuan102888@outlook.com
- **Mobile**: +86 15600159007 (same as WeChat)
- **GitHub**: [https://github.com/cavalryxyy](https://github.com/cavalryxyy)
- **Resume**: Contact me via the Blog page dialogue / my email 

## 🏢 Professional Experience

### AI Expert & Senior Software Engineer (Bosch China Innovation and Software Development Center — BCSC, Jiangsu, Wuxi, 2026 Jan~Present)
Hiring Manager & Technical Interviewer
- **SAP BTP Enterprise Platform & Agent Application as a Service** (SAP BTP, MCP, Google ADK orchestration)
- **Modular & Scalable Library (MSL)** — enterprise Agent / Skill / Model asset governance & AI Gateway

### Data Scientist & AI Engineer (Bekaert - Global Advanced Digital Solution, 2023~2025)
- **Enterprise Agentic Analytics Platform (AI & MCP)**
- **Enterprise Knowledge Chatbot (AI Application)**
- **Sentiment Analysis (AI Application)**
- **Patent Landscaping (AI Application)**

### Data Engineer & Data Analyst (Bekaert Technology Research Development Company, 2021~2022)
- **Portfolio Analysis (Business Analytics / MLOps)**
- **Tensile Strength Predictive Model (MLOps)**
- **Hypothesis Test & Predictive Model (MLOps)**
- **Vehicle Trajectory Tracking (Data Analytics)**

### Python Developer (Bekaert Technology Research Development Company, 2019~2020)
- **Industrial IoT & Manufacturing Optimization (Computer Vision)**
- **Web Calculator (Web Applications & Cloud Infrastructure)**
- **Calculate Internal Lamellar Spacing (Computer Vision)**
- **Micro Structure (Data Analytics / Machine Learning)**

## 🛠️ Technologies & Skills

- **Programming Languages**: Python, JavaScript, HTML/CSS
- **Machine Learning**: Predictive Modeling, Sentiment Analysis, Computer Vision
- **Data Analytics**: Portfolio Analysis, Statistical Analysis, Data Visualization
- **Cloud & Infrastructure**: Web Applications, Cloud Infrastructure
- **Industrial Applications**: IoT, Manufacturing Optimization, Process Control

## 📁 Project Structure

```
BudingBlog/
├── index.html                          # Main homepage with three sections
├── css/
│   ├── main.css                        # Global styles & navigation
│   ├── welcome.css                     # Welcome section styles
│   ├── skills.css                      # Interactive skill tree styles
│   └── projects.css                    # Projects section styles
├── js/
│   ├── main.js                         # Global functionality
│   ├── load-projects.js                # Fetches sections/projects.html into the homepage
│   ├── diagram-controls.js             # Pan/zoom for project architecture images
│   ├── welcome.js                      # Welcome section interactions
│   ├── skills.js                       # Skill tree animations
│   ├── projects.js                     # Projects section animations
│   └── resume.js                       # Resume modal & JotForm
├── sections/
│   └── projects.html                   # Single source for project cards (homepage)
├── scripts/
│   └── strip-project-diagram-boilerplate.py  # One-off migration helper (optional)
├── assets/
│   ├── backgrounds/                    # Section background images
│   │   ├── welcome_1.jpeg
│   │   ├── welcome_2.jpeg
│   │   ├── welcome_3.jpeg
│   │   └── avatar_1.jpeg
│   └── images/                         # Portfolio images
├── projects/                           # Individual project pages
│   ├── sap-btp-agent-platform.html
│   ├── msl-ai-assets-platform.html
│   ├── business-analytics-agent.html
│   ├── fine-tuned-chatbot.html
│   ├── galva-process-optimization.html
│   ├── hypothesis.html
│   ├── industrial-iot-optimization.html
│   ├── patent-landscaping.html
│   ├── portfolio-analysis.html
│   ├── sentiment-analysis.html
│   ├── tensile-strength-predictive-model.html
│   ├── trajectory-tracking.html
│   └── web-calculator.html
├── fix_mermaid.js                      # Script to fix Mermaid diagram rendering
├── increase_font_size.js               # Script to increase diagram font size
├── live-reload.py                      # Development server with auto-reload
├── start-dev.sh                        # Development startup script
├── README.md                           # Project documentation
└── .gitignore                          # Git ignore rules
```

## 🎯 Features

### Three-Section Layout
1. **Welcome Section**: Professional introduction with avatar and background image
2. **Skills Section**: Interactive skill tree with 5 main categories and expandable nodes
3. **Projects Section**: Collapsible job roles with detailed project descriptions

### Interactive Elements
- **Skill Tree**: Click to expand/collapse skill categories with smooth animations
- **Project Cards**: Collapsible job sections that expand to show project details
- **Navigation**: Smooth scrolling between sections
- **Responsive Design**: Optimized for desktop and mobile devices
- **Mermaid Diagrams**: Interactive workflow charts in project details

### Development Tools
- **Live Reload**: Automatic browser refresh on file changes (`live-reload.py`)
- **Development Server**: Easy startup with `start-dev.sh`
- **Maintenance Scripts**: Utilities for updating diagram configurations (`fix_mermaid.js`, `increase_font_size.js`)
- **Modular Structure**: Organized CSS and JS files for maintainability

## 🎯 How to Use

1. **Main Portfolio**: Visit the main page to see an overview of all projects
2. **Project Details**: Click on any project card to view detailed technology flowcharts and descriptions
3. **Interactive Experience**: Each project page contains interactive elements and detailed technical information

## 🌐 GitHub Pages

This repository is configured to serve as a GitHub Pages site. The main entry point is `index.html`, which provides a professional portfolio interface for showcasing my work experience and projects.

### CI/CD

Pushes to **`develop`** or **`refactor`** run [`.github/workflows/pages.yml`](.github/workflows/pages.yml): quick sanity checks, then deploy to GitHub Pages via GitHub Actions.

1. In repo **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
2. Ensure the **`github-pages`** environment allows deployments from `develop` and `refactor` (**Settings → Environments**).

Live site: [https://cavalryxyy.github.io/BudingBlog/](https://cavalryxyy.github.io/BudingBlog/) (the branch deployed most recently wins until the next push).

## 🛠️ Development

### Local Development
```bash
# Start development server with auto-reload
./start-dev.sh

# Or manually start the server
python3 live-reload.py

# Windows (PowerShell)
pip install -r requirements-dev.txt
./start-dev.ps1
```

### Features
- **Auto-reload**: Browser automatically refreshes when files change
- **Cache-busting**: CSS files include version parameters to prevent caching issues
- **Cross-platform**: Works on macOS, Windows, and Linux

---

*© 2025 Yuanyuan Xu. All rights reserved.*
