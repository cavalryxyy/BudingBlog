// Main JavaScript for Portfolio

document.addEventListener('DOMContentLoaded', function () {
    initPortfolio();
});

function initPortfolio() {
    clearLoadingModal();
    initSmoothScrolling();
    initNavigationVisibility();
    optimizeImageLoading();
}

function onProjectsLoaded() {
    addFadeInAnimation();
    addInteractiveElements();
    initRoleToggles();
}

function initNavigationVisibility() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    navLinks.classList.remove('hidden');

    function updateNavigationStyle() {
        navLinks.style.background = 'transparent';
        navLinks.style.border = 'none';
        navLinks.style.outline = 'none';
    }

    window.addEventListener('scroll', debounce(updateNavigationStyle, 10));
    updateNavigationStyle();
}

function addFadeInAnimation() {
    const projectCards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        },
        { threshold: 0.1 }
    );

    projectCards.forEach((card) => observer.observe(card));
}

function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach((link) => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            e.preventDefault();
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

function addInteractiveElements() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach((card) => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

function toggleProjects(roleSection) {
    const isExpanded = roleSection.classList.contains('expanded');

    if (!isExpanded) {
        document.querySelectorAll('.role-section.expanded').forEach((section) => {
            if (section !== roleSection) {
                section.classList.remove('expanded');
            }
        });
    }

    roleSection.classList.toggle('expanded');
}

window.toggleProjects = toggleProjects;

function initRoleToggles() {
    document.querySelectorAll('.role-header').forEach((header) => {
        header.setAttribute('role', 'button');
        header.setAttribute('tabindex', '0');
        header.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleProjects(header.parentElement);
            }
        });
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function optimizeImageLoading() {
    const welcomeSection = document.querySelector('.welcome-section');
    const criticalImages = ['assets/backgrounds/welcome_1.jpeg', 'assets/backgrounds/avatar_1.jpeg'];

    let loadedImages = 0;
    const totalImages = criticalImages.length;

    criticalImages.forEach((src) => {
        const img = new Image();
        img.onload = () => {
            loadedImages++;
            if (loadedImages === totalImages && welcomeSection) {
                welcomeSection.classList.add('loaded');
            }
        };
        img.src = src;
    });
}

function showLoadingModal() {
    const loadingModal = document.getElementById('loadingModal');
    if (loadingModal) {
        loadingModal.classList.add('show');
    }
}

function hideLoadingModal() {
    const loadingModal = document.getElementById('loadingModal');
    if (loadingModal) {
        loadingModal.classList.remove('show');
    }
}

function clearLoadingModal() {
    if (localStorage.getItem('showingLoadingModal') === 'true') {
        localStorage.removeItem('showingLoadingModal');
        hideLoadingModal();
    }
}

function navigateToProjectWithLoading(projectName) {
    showLoadingModal();
    localStorage.setItem('showingLoadingModal', 'true');
    const filename = `${projectName}.html`;
    setTimeout(() => {
        window.location.href = `projects/${filename}`;
    }, 100);
}

window.navigateToProjectWithLoading = navigateToProjectWithLoading;

window.PortfolioApp = {
    initPortfolio,
    onProjectsLoaded,
    addFadeInAnimation
};