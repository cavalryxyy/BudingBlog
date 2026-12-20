#!/usr/bin/env python3
"""Insert dynamic flow diagram sections into project detail pages."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROJECTS = ROOT / "projects"

FLOW_SECTION = """            <section class="workflow project-flow-workflow" data-project-flow="{slug}">
                <h2>System Architecture</h2>
                <p class="msl-flow-lead msl-flow-lead--mount" hidden></p>
                <div class="msl-flow-mount" role="img" aria-label="Animated system architecture diagram"></div>
            </section>"""

WORKFLOW_PATTERN = re.compile(
    r'\s*<div class="workflow">.*?</div>\s*(?=</main>)',
    re.DOTALL,
)

HEAD_CSS = '<link rel="stylesheet" href="../css/agent-architecture-diagram.css">'


def ensure_head(html: str) -> str:
    if HEAD_CSS in html:
        return html
    return html.replace(
        '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">',
        '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">\n    '
        + HEAD_CSS,
        1,
    )


def ensure_scripts(html: str) -> str:
    if "msl-flow-render.js" in html:
        return html
    return html.replace(
        '<script src="../js/diagram-controls.js"></script>',
        '<script src="../js/diagram-controls.js"></script>\n    <script src="../js/msl-flow-render.js"></script>',
        1,
    )


def main() -> None:
    for path in sorted(PROJECTS.glob("*.html")):
        slug = path.stem
        text = path.read_text(encoding="utf-8")

        if slug == "msl-ai-assets-platform":
            text = WORKFLOW_PATTERN.sub("\n", text)
            text = text.replace("\n    " + HEAD_CSS + "\n", "\n")
            text = re.sub(
                r"\s*<section class=\"workflow msl-flow-workflow\"[\s\S]*?</section>\s*",
                "\n",
                text,
            )
            path.write_text(text, encoding="utf-8")
            print(f"Cleared diagram: {path.name}")
            continue

        if slug not in {
            "sap-btp-agent-platform",
            "business-analytics-agent",
            "fine-tuned-chatbot",
            "sentiment-analysis",
            "patent-landscaping",
            "galva-process-optimization",
            "portfolio-analysis",
            "tensile-strength-predictive-model",
            "hypothesis",
            "trajectory-tracking",
            "industrial-iot-optimization",
            "web-calculator",
        }:
            continue

        text = ensure_head(text)

        if WORKFLOW_PATTERN.search(text):
            text = WORKFLOW_PATTERN.sub("\n" + FLOW_SECTION.format(slug=slug) + "\n", text, count=1)
        elif "data-project-flow" not in text and "</main>" in text:
            text = text.replace(
                "        </main>",
                FLOW_SECTION.format(slug=slug) + "\n        </main>",
                1,
            )

        text = ensure_scripts(text)
        path.write_text(text, encoding="utf-8")
        print(f"Updated: {path.name}")


if __name__ == "__main__":
    main()