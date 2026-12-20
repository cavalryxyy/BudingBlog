// Load projects markup from a single source (sections/projects.html).

function loadProjectsSection() {
    const container = document.getElementById('projects-container');
    if (!container) return Promise.resolve();

    if (window.location.protocol === 'file:') {
        container.innerHTML =
            '<div class="projects-content"><p class="projects-load-hint">Open this site via a local server (e.g. <code>python live-reload.py</code>) or GitHub Pages to load the projects list.</p></div>';
        return Promise.resolve();
    }

    return fetch('./sections/projects.html')
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.text();
        })
        .then((html) => {
            container.innerHTML = html;
            if (window.PortfolioApp && typeof window.PortfolioApp.onProjectsLoaded === 'function') {
                window.PortfolioApp.onProjectsLoaded();
            }
            document.dispatchEvent(new CustomEvent('projectsLoaded'));
        })
        .catch((error) => {
            console.error('Error loading projects section:', error);
            container.innerHTML =
                '<div class="projects-content"><p class="projects-load-hint">Unable to load projects. Please refresh the page.</p></div>';
        });
}

document.addEventListener('DOMContentLoaded', loadProjectsSection);