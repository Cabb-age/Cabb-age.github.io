/**
 * Main.js - Foundation
 * 
 * This file contains the core JavaScript functionality for the portfolio.
 * It is kept minimal during the foundation phase.
 * 
 * Future modules to add:
 * - Project filtering
 * - Art gallery interactions
 * - Contact form handling
 * - Scroll animations
 * - Theme switching
 */

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded successfully');
    initializeNavigation();
    initializeMobileMenu();
    initializeProjects();
    initializeRevealAnimations();
});

// ============================================
// NAVIGATION
// ============================================

/**
 * Initialize smooth scrolling for navigation links
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for hash links
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Close mobile menu if open
                    closeMobileMenu();
                    
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

/**
 * Initialize mobile menu toggle
 */
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (navLinks.classList.contains('mobile-open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar')) {
                closeMobileMenu();
            }
        });
    }
}

/**
 * Open mobile menu
 */
function openMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
    }
    if (navLinks) {
        navLinks.classList.add('mobile-open');
    }
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }
    if (navLinks) {
        navLinks.classList.remove('mobile-open');
    }
}

// ============================================
// PROJECTS DATA + RENDERING
// ============================================

const projectCategories = {
    all: 'ALL',
    'game-development': 'GAME DEV',
    software: 'SOFTWARE',
    web: 'WEB',
    'ui-ux': 'UI/UX',
    experiments: 'EXPERIMENTS'
};

const projectsData = [
    {
        title: 'Pet Obby',
        description: '[Placeholder: Add a short project summary.]',
        category: 'game-development',
        technologies: ['[Placeholder Tech]'],
        image: '',
        status: '[Placeholder Status]',
        github: '',
        demo: '',
        featured: true
    },
    {
        title: 'Printing Shop POS',
        description: '[Placeholder: Add a short project summary.]',
        category: 'software',
        technologies: ['[Placeholder Tech]'],
        image: '',
        status: '[Placeholder Status]',
        github: '',
        demo: '',
        featured: false
    },
    {
        title: 'Crow Game',
        description: '[Placeholder: Add a short project summary.]',
        category: 'experiments',
        technologies: ['[Placeholder Tech]'],
        image: '',
        status: '[Placeholder Status]',
        github: '',
        demo: '',
        featured: false
    }
];

let activeProjectFilter = 'all';

function initializeProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (!projectsGrid || filterButtons.length === 0) {
        return;
    }

    filterButtons.forEach(button => {
        const isDefaultActive = button.dataset.filter === activeProjectFilter;
        button.setAttribute('aria-pressed', isDefaultActive ? 'true' : 'false');

        button.addEventListener('click', function() {
            activeProjectFilter = this.dataset.filter || 'all';
            updateFilterButtonStates(filterButtons, activeProjectFilter);
            renderProjects(activeProjectFilter);
        });
    });

    renderProjects(activeProjectFilter);
}

function updateFilterButtonStates(filterButtons, activeFilter) {
    filterButtons.forEach(button => {
        const isActive = button.dataset.filter === activeFilter;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}

function renderProjects(filterValue) {
    const projectsGrid = document.getElementById('projectsGrid');
    const emptyState = document.getElementById('projectsEmptyState');

    if (!projectsGrid || !emptyState) {
        return;
    }

    const visibleProjects = projectsData.filter(project => {
        if (filterValue === 'all') {
            return true;
        }
        return project.category === filterValue;
    });

    projectsGrid.innerHTML = '';

    visibleProjects.forEach(project => {
        projectsGrid.appendChild(createProjectCard(project));
    });

    emptyState.hidden = visibleProjects.length !== 0;
}

function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'portfolio-project-card';

    const slug = toProjectSlug(project.title);
    const detailsPath = project.detailsPage || ('projects/project-template.html?project=' + encodeURIComponent(slug));
    const technologies = Array.isArray(project.technologies) ? project.technologies : [];
    const categoryLabel = projectCategories[project.category] || project.category;

    const imageHtml = project.image
        ? '<img src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.title) + ' preview">'
        : '<span aria-hidden="true">[Project Image Placeholder]</span>';

    const technologiesHtml = technologies.length > 0
        ? technologies.map(tech => '<span class="tech-tag">' + escapeHtml(tech) + '</span>').join('')
        : '<span class="tech-tag">[Placeholder Tech]</span>';

    card.innerHTML =
        '<div class="portfolio-project-image">' + imageHtml + '</div>' +
        '<div class="portfolio-project-body">' +
            '<div class="portfolio-project-meta">' +
                '<span class="category-badge">' + escapeHtml(categoryLabel) + '</span>' +
                '<span class="status-badge">' + escapeHtml(project.status || '[Placeholder Status]') + '</span>' +
            '</div>' +
            '<h3 class="portfolio-project-title">' + escapeHtml(project.title) + '</h3>' +
            '<p class="portfolio-project-description">' + escapeHtml(project.description) + '</p>' +
            '<div class="portfolio-project-tech">' + technologiesHtml + '</div>' +
            '<div class="portfolio-project-actions">' +
                '<a class="btn btn-primary" href="' + detailsPath + '" data-project-slug="' + slug + '" aria-label="View project details for ' + escapeHtml(project.title) + '">View Project</a>' +
            '</div>' +
        '</div>';

    return card;
}

function initializeRevealAnimations() {
    const revealElements = document.querySelectorAll('.featured-project, .about-preview, .projects, .art, .skills, .contact, .portfolio-project-card');

    if (revealElements.length === 0) {
        return;
    }

    revealElements.forEach(element => element.classList.add('reveal'));

    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(element => element.classList.add('in-view'));
        return;
    }

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(element => observer.observe(element));
}

function toProjectSlug(title) {
    return String(title)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

