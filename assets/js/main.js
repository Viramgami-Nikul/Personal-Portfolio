// Bento Grid Mouse Tracking Effect
const cards = document.querySelectorAll('.bento-card');

document.addEventListener('mousemove', e => {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Optional: Parallax tilt effect on the Hero Card
const heroCard = document.querySelector('.hero-card');

if (heroCard) {
    heroCard.addEventListener('mousemove', (e) => {
        const rect = heroCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 2;

        heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    heroCard.addEventListener('mouseleave', () => {
        heroCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
}

// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
const icon = themeToggleBtn?.querySelector('i');

// Check local storage or system preference
const userTheme = localStorage.getItem('theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

const applyTheme = (theme) => {
    if (theme === 'dark') {
        root.classList.add('dark');
        icon?.classList.remove('fa-sun');
        icon?.classList.add('fa-moon');
    } else {
        root.classList.remove('dark');
        icon?.classList.remove('fa-moon');
        icon?.classList.add('fa-sun');
    }
};

// Initial Load
if (userTheme === 'dark' || (!userTheme && systemTheme)) {
    applyTheme('dark');
} else {
    applyTheme('light');
}

// Toggle Event
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        if (root.classList.contains('dark')) {
            applyTheme('light');
            localStorage.setItem('theme', 'light');
        } else {
            applyTheme('dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuIcon = mobileMenuBtn?.querySelector('i');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';

        mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
        mobileMenu.classList.toggle('hidden', isOpen);
        mobileMenuIcon?.classList.toggle('fa-bars', isOpen);
        mobileMenuIcon?.classList.toggle('fa-xmark', !isOpen);
    });
}

// Active Link Highlight
const navLinks = document.querySelectorAll('nav [data-nav-link]');
const currentPath = window.location.pathname;

navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');

    // Normalize paths comparison
    // Use endsWith to handle local file paths or server paths
    const isActive = currentPath.endsWith(linkPath) || (currentPath === '/' && linkPath === 'index.html');

    if (isActive) {
        // Active State:
        // Light Mode: Black text (md), Blue-600 (mobile)
        // Dark Mode: White text
        link.className = 'text-blue-600 md:text-black dark:text-white font-bold transition-colors relative group text-xs md:text-base';

        // Show indicator
        const span = link.querySelector('span');
        if (span) {
            span.classList.remove('w-0');
            span.classList.add('w-full', 'left-0');
        }
    } else {
        // Inactive State:
        // Light Mode: Slate-500
        // Dark Mode: Slate-400
        link.className = 'text-slate-500 dark:text-slate-400 font-medium hover:text-blue-600 md:hover:text-black dark:hover:text-white transition-colors relative group text-xs md:text-base';

        // Hide indicator
        const span = link.querySelector('span');
        if (span) {
            span.classList.remove('w-full', 'left-0');
            span.classList.add('w-0');
        }
    }
});
