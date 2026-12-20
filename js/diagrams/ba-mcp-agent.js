/**
 * Inline-load BA architecture SVG so styles apply and animateMotion runs.
 */
(function () {
    function mountBaDiagram() {
        const host = document.getElementById('ba-dia-mount');
        if (!host) return;

        fetch('../assets/diagrams/ba-mcp-agent.svg?v=20251220-prof-layout2')
            .then((res) => {
                if (!res.ok) throw new Error('SVG fetch failed');
                return res.text();
            })
            .then((svgText) => {
                host.innerHTML = svgText;
                const svg = host.querySelector('svg');
                if (svg) {
                    svg.removeAttribute('width');
                    svg.removeAttribute('height');
                    svg.style.display = 'block';
                    svg.style.width = '100%';
                    svg.style.height = '100%';
                }
            })
            .catch(() => {
                host.innerHTML =
                    '<p style="color:#94a3b8;padding:1rem;font-size:0.9rem;">Architecture diagram could not be loaded.</p>';
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountBaDiagram);
    } else {
        mountBaDiagram();
    }
})();