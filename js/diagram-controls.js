/**
 * Pan/zoom controls for static diagram images (and optional SVG) on project detail pages.
 */
(function () {
    const diagramControls = {
        container: null,
        contentEl: null,
        scale: 1,
        panX: 0,
        panY: 0,
        isPanning: false,
        startX: 0,
        startY: 0,
        initialPanX: 0,
        initialPanY: 0
    };

    function updateTransform() {
        if (!diagramControls.contentEl) return;
        diagramControls.contentEl.style.transform =
            `translate(${diagramControls.panX}px, ${diagramControls.panY}px) scale(${diagramControls.scale})`;
    }

    function zoomDiagram(factor, centerX, centerY) {
        if (!diagramControls.contentEl || !diagramControls.container) return;

        const rect = diagramControls.container.getBoundingClientRect();
        const mouseX = centerX - rect.left;
        const mouseY = centerY - rect.top;
        const newScale = diagramControls.scale * factor;

        diagramControls.panX = mouseX - (mouseX - diagramControls.panX) * (newScale / diagramControls.scale);
        diagramControls.panY = mouseY - (mouseY - diagramControls.panY) * (newScale / diagramControls.scale);
        diagramControls.scale = newScale;
        updateTransform();
    }

    function getDiagramNaturalSize() {
        const root = diagramControls.contentEl;
        if (!root) return { w: 1100, h: 680 };

        const img = root.querySelector?.('.ba-arch__img');
        if (img?.naturalWidth) {
            return { w: img.naturalWidth, h: img.naturalHeight };
        }

        const svg = root.matches('svg') ? root : root.querySelector('svg');
        if (svg) {
            const vb = svg.viewBox?.baseVal;
            if (vb?.width && vb?.height) {
                return { w: vb.width, h: vb.height };
            }
            const w = parseFloat(svg.getAttribute('width'));
            const h = parseFloat(svg.getAttribute('height'));
            if (w && h) return { w, h };
        }

        return { w: 1100, h: 680 };
    }

    function fitBaArchView() {
        if (!diagramControls.container?.classList.contains('ba-arch-viewport')) return false;
        if (!diagramControls.contentEl) return false;

        diagramControls.scale = 1;
        diagramControls.panX = 0;
        diagramControls.panY = 0;
        updateTransform();
        return true;
    }

    function resetView() {
        if (!diagramControls.contentEl || !diagramControls.container) return;
        if (fitBaArchView()) return;
        diagramControls.scale = 1;
        diagramControls.panX = 0;
        diagramControls.panY = 0;
        updateTransform();
    }

    function setupEventListeners() {
        const zoomInBtn = document.getElementById('zoom-in');
        const zoomOutBtn = document.getElementById('zoom-out');
        const resetBtn = document.getElementById('reset-view');

        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const rect = diagramControls.container.getBoundingClientRect();
                zoomDiagram(1.2, rect.left + rect.width / 2, rect.top + rect.height / 2);
            });
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const rect = diagramControls.container.getBoundingClientRect();
                zoomDiagram(0.8, rect.left + rect.width / 2, rect.top + rect.height / 2);
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', (e) => {
                e.preventDefault();
                resetView();
            });
        }

        diagramControls.container.addEventListener('mousedown', (event) => {
            if (event.button !== 0) return;
            diagramControls.isPanning = true;
            diagramControls.container.classList.add('panning');
            diagramControls.startX = event.clientX;
            diagramControls.startY = event.clientY;
            diagramControls.initialPanX = diagramControls.panX;
            diagramControls.initialPanY = diagramControls.panY;
        });

        diagramControls.container.addEventListener('mousemove', (event) => {
            if (!diagramControls.isPanning) return;
            event.preventDefault();
            diagramControls.panX = diagramControls.initialPanX + (event.clientX - diagramControls.startX);
            diagramControls.panY = diagramControls.initialPanY + (event.clientY - diagramControls.startY);
            updateTransform();
        });

        document.addEventListener('mouseup', () => {
            if (!diagramControls.isPanning) return;
            diagramControls.isPanning = false;
            diagramControls.container.classList.remove('panning');
        });

        diagramControls.container.addEventListener('mouseleave', () => {
            if (!diagramControls.isPanning) return;
            diagramControls.isPanning = false;
            diagramControls.container.classList.remove('panning');
        });
    }

    function initializeDiagramControls() {
        const controlsElement = document.querySelector('.diagram-controls');
        if (controlsElement) {
            controlsElement.classList.add('loading');
            controlsElement.classList.remove('ready');
        }

        diagramControls.container = document.getElementById('diagram-container');
        if (!diagramControls.container) return;

        diagramControls.contentEl = diagramControls.container.querySelector(
            '.ba-arch__media, img, svg'
        );
        if (!diagramControls.contentEl) return;

        const zoomInBtn = document.getElementById('zoom-in');
        const zoomOutBtn = document.getElementById('zoom-out');
        const resetBtn = document.getElementById('reset-view');
        if (!zoomInBtn || !zoomOutBtn || !resetBtn) return;

        setupEventListeners();

        const img = diagramControls.contentEl.querySelector?.('.ba-arch__img');
        if (img && !img.complete) {
            img.addEventListener('load', () => resetView(), { once: true });
        } else {
            resetView();
        }

        if (diagramControls.container.classList.contains('ba-arch-viewport')) {
            const { w: diagramW } = getDiagramNaturalSize();
            window.addEventListener(
                'resize',
                () => {
                    if (diagramControls.scale <= Math.min(
                        diagramControls.container.clientWidth / diagramW,
                        1
                    ) + 0.05) {
                        fitBaArchView();
                    }
                },
                { passive: true }
            );
        }

        if (controlsElement) {
            controlsElement.classList.remove('loading');
            controlsElement.classList.add('ready');
        }
    }

    function goBackToMain() {
        if (localStorage.getItem('showingLoadingModal') === 'true') {
            localStorage.removeItem('showingLoadingModal');
        }
        window.location.href = '../index.html#projects';
    }

    window.initializeDiagramControls = initializeDiagramControls;
    window.goBackToMain = goBackToMain;

    document.addEventListener('DOMContentLoaded', initializeDiagramControls);

    window.addEventListener('load', () => {
        localStorage.removeItem('showingLoadingModal');
    });
})();