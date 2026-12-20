#!/usr/bin/env python3
"""One-off helper: replace duplicated diagram JS/CSS in project pages with shared assets."""
import re
from pathlib import Path

PROJECTS_DIR = Path(__file__).resolve().parents[1] / "projects"

MERMAID = re.compile(
    r'\s*<script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid\.min\.js"></script>\s*\n',
    re.MULTILINE,
)

DIAGRAM_SCRIPT = re.compile(
    r"\s*<script>[\s\S]*?</script>\s*(?=</body>)",
    re.MULTILINE,
)

# Pages that keep a reduced <style> block (project-specific rules only).
PAGE_SPECIFIC_CSS = {
    "fine-tuned-chatbot.html": """
        .code-block {
            background: #f4f4f4;
            padding: 15px;
            border-radius: 8px;
            font-family: 'Courier New', Courier, monospace;
            font-size: 0.9em;
            border-left: 4px solid #007bff;
            margin: 10px 0;
            overflow-x: auto;
        }
        .cost-table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 0.95em;
        }
        .cost-table th, .cost-table td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        .cost-table th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
        .detail-section {
            margin-bottom: 30px;
        }
        .detail-section h3 {
            border-bottom: 2px solid #eee;
            padding-bottom: 10px;
            margin-bottom: 15px;
            color: #333;
        }
""".strip(),
    "business-analytics-agent.html": """
        .tech-table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 0.95em;
        }
        .tech-table th, .tech-table td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        .tech-table th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
""".strip(),
}

TALL_DIAGRAM_PAGES = {
    "sentiment-analysis.html",
    "trajectory-tracking.html",
    "galva-process-optimization.html",
    "hypothesis.html",
    "industrial-iot-optimization.html",
    "patent-landscaping.html",
    "portfolio-analysis.html",
    "tensile-strength-predictive-model.html",
    "web-calculator.html",
}


def strip_head_style(html: str, filename: str) -> str:
    if filename in PAGE_SPECIFIC_CSS:
        replacement = f"    <style>\n        {PAGE_SPECIFIC_CSS[filename]}\n    </style>\n"
    else:
        replacement = ""
    return re.sub(r"\s*<style>[\s\S]*?</style>\s*", "\n" + replacement, html, count=1)


def main() -> None:
    for path in sorted(PROJECTS_DIR.glob("*.html")):
        text = path.read_text(encoding="utf-8")
        text = MERMAID.sub("\n", text)
        text = strip_head_style(text, path.name)
        text = DIAGRAM_SCRIPT.sub("\n    <script src=\"../js/diagram-controls.js\"></script>\n", text, count=1)
        if path.name in TALL_DIAGRAM_PAGES:
            text = text.replace(
                'id="diagram-container"',
                'id="diagram-container" class="diagram-container--tall"',
                1,
            )
        path.write_text(text, encoding="utf-8")
        print(f"Updated {path.name}")


if __name__ == "__main__":
    main()