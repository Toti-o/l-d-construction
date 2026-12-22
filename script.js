// Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) setTimeout(() => loader.classList.add('hidden'), 600);
});

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const expanded = navLinks.classList.contains('active');
        navToggle.setAttribute('aria-expanded', expanded);
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) navbar.style.boxShadow = '0 6px 22px rgba(0,0,0,0.14)';
        else navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
    }
});

// Gallery data + filtering (only on projects.html)
const galleryData = [
    { src: 'images/1.jpg', category: 'pipe', title: 'Custom Pipe Fabrication for Naval Systems', tag: 'Pipe Welding' },
    { src: 'images/2.jpg', category: 'structural', title: 'Structural Repair on Commercial Vessel', tag: 'Structural' },
    { src: 'images/s1.jpg', category: 'ship', title: 'Shipboard Modification at NASSCO Norfolk', tag: 'Ship Repair' },
    { src: 'images/example.jpg', category: 'pipe', title: 'High-Pressure Pipeline Installation', tag: 'Pipe Welding' },
    { src: 'images/workshop.jpg', category: 'structural', title: 'Fabricated Support Structure', tag: 'Structural' },
    { src: 'images/7.jpg', category: 'ship', title: 'Deck Plate Welding & Repair', tag: 'Ship Repair' }
];

const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';
    const data = filter === 'all' ? galleryData : galleryData.filter(i => i.category === filter);
    data.forEach(item => {
        const el = document.createElement('div');
        el.className = 'work-item reveal';
        el.innerHTML = `
            <div class="work-image">
                <img src="${item.src}" alt="${item.title}" />
            </div>
            <div class="work-info">
                <span class="tag">${item.tag}</span>
                <h4>${item.title}</h4>
            </div>
        `;
        galleryGrid.appendChild(el);
    });
    requestAnimationFrame(() => {
        galleryGrid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGallery(btn.getAttribute('data-filter'));
    });
});
if (galleryGrid) renderGallery();

// Quote form
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', e => {
        e.preventDefault();
        alert('Thank you! Your quote request has been submitted. We will contact you within 24 hours.');
        quoteForm.reset();
    });
}

// Contact form (contact.html)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        alert('Thank you! Your message has been sent. We will contact you within 24 hours.');
        contactForm.reset();
    });
}

// Footer year
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// Back to top
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
