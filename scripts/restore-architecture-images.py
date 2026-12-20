#!/usr/bin/env python3
"""Restore original architecture JPGs with dynamic stage wrapper (not generic flow replacement)."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROJECTS = ROOT / "projects"

ARCH_CSS = '<link rel="stylesheet" href="../css/architecture-stage.css">'
OLD_FLOW_CSS = '<link rel="stylesheet" href="../css/agent-architecture-diagram.css">'

DIAGRAMS = {
    "business-analytics-agent": {
        "src": "../assets/images/BA_MCP_agent.jpg",
        "alt": "System Architecture - Enterprise Agentic Analytics Platform",
        "tall": False,
    },
    "fine-tuned-chatbot": {
        "src": "../assets/images/placeholder.jpg",
        "alt": "System Architecture - Enterprise Knowledge Chatbot",
        "tall": False,
    },
    "galva-process-optimization": {
        "src": "../assets/images/Galva.jpg",
        "alt": "System Architecture - Process Optimization using Azure ML Pipeline",
        "tall": True,
    },
    "hypothesis": {
        "src": "../assets/images/hypo.jpg",
        "alt": "System Architecture - Hypothesis Testing",
        "tall": True,
    },
    "industrial-iot-optimization": {
        "src": "../assets/images/mps.jpg",
        "alt": "System Architecture - Industrial IoT",
        "tall": True,
    },
    "patent-landscaping": {
        "src": "../assets/images/patent.jpg",
        "alt": "System Architecture - Patent Landscaping",
        "tall": True,
    },
    "portfolio-analysis": {
        "src": "../assets/images/portfolio.jpg",
        "alt": "Portfolio Analysis Architecture",
        "tall": True,
    },
    "sentiment-analysis": {
        "src": "../assets/images/Sentiment.jpg",
        "alt": "System Architecture - Sentiment Analysis",
        "tall": True,
    },
    "tensile-strength-predictive-model": {
        "src": "../assets/images/tensile_ml.jpg",
        "alt": "System Architecture - Tensile Strength Predictive Model",
        "tall": True,
    },
    "trajectory-tracking": {
        "src": "../assets/images/ttv.jpg",
        "alt": "System Architecture - Trajectory Tracking",
        "tall": True,
    },
    "web-calculator": {
        "src": "../assets/images/web-calc.jpg",
        "alt": "System Architecture - Web Calculator",
        "tall": True,
    },
}

FLOW_SECTION_PATTERN = re.compile(
    r'\s*<section class="workflow project-flow-workflow"[\s\S]*?</section>\s*',
    re.MULTILINE,
)

OLD_WORKFLOW_PATTERN = re.compile(
    r'\s*<div class="workflow">[\s\S]*?</div>\s*(?=</main>)',
    re.MULTILINE,
)


def build_section(meta: dict) -> str:
    tall = " diagram-container--tall" if meta.get("tall") else ""
    particles = "\n".join(
        f'                        <span class="architecture-stage__particle" style="--p: {i}"></span>'
        for i in range(5)
    )
    return f"""            <section class="workflow architecture-workflow">
                <h2>System Architecture</h2>
                <div class="architecture-stage">
                    <div class="architecture-stage__particles" aria-hidden="true">
{particles}
                    </div>
                    <div class="architecture-stage__scan" aria-hidden="true"></div>
                    <div id="diagram-container" class="architecture-stage__viewport{tall}">
                        <img src="{meta["src"]}" alt="{meta["alt"]}" />
                        <div class="diagram-controls">
                            <button id="zoom-in" title="Zoom In">+</button>
                            <button id="zoom-out" title="Zoom Out">-</button>
                            <button id="reset-view" title="Reset View">&#x21bb;</button>
                        </div>
                    </div>
                </div>
            </section>
"""


def fix_head(html: str) -> str:
    html = html.replace(OLD_FLOW_CSS + "\n", "").replace(OLD_FLOW_CSS, "")
    if ARCH_CSS not in html:
        html = html.replace(
            '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">',
            '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">\n    '
            + ARCH_CSS,
            1,
        )
    return html


def fix_scripts(html: str) -> str:
    html = re.sub(r'\s*<script src="../js/msl-flow-render\.js"></script>', "", html)
    if 'diagram-controls.js' not in html:
        html = html.replace("</body>", '    <script src="../js/diagram-controls.js"></script>\n</body>')
    return html


def main() -> None:
    for slug, meta in DIAGRAMS.items():
        path = PROJECTS / f"{slug}.html"
        if not path.exists():
            continue
        html = path.read_text(encoding="utf-8")
        html = fix_head(html)
        section = build_section(meta)
        if FLOW_SECTION_PATTERN.search(html):
            html = FLOW_SECTION_PATTERN.sub("\n" + section + "\n", html, count=1)
        elif OLD_WORKFLOW_PATTERN.search(html):
            html = OLD_WORKFLOW_PATTERN.sub("\n" + section + "\n", html, count=1)
        elif "architecture-stage" not in html:
            html = html.replace("        </main>", section + "\n        </main>", 1)
        html = fix_scripts(html)
        path.write_text(html, encoding="utf-8")
        print(f"Restored: {path.name}")

    sap = PROJECTS / "sap-btp-agent-platform.html"
    if sap.exists():
        text = sap.read_text(encoding="utf-8")
        text = FLOW_SECTION_PATTERN.sub("\n", text)
        text = text.replace(OLD_FLOW_CSS + "\n", "").replace(OLD_FLOW_CSS, "")
        text = re.sub(r'\s*<script src="../js/msl-flow-render\.js"></script>', "", text)
        sap.write_text(text, encoding="utf-8")
        print("Removed flow placeholder: sap-btp-agent-platform.html")


if __name__ == "__main__":
    main()