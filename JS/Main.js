// ===============================
// GLOBAL STATE
// ===============================
let currentLanguage = localStorage.getItem('lang') || 'es';

// ===============================
// MAIN INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    loadLayout();
});

// ===============================
// LOAD HEADER & FOOTER
// ===============================
function loadLayout() {
    Promise.all([
        fetch("../COMPONENTS/Header.html").then(res => res.text()),
        fetch("../COMPONENTS/Footer.html").then(res => res.text())
    ])
    .then(([headerHTML, footerHTML]) => {
        const header = document.getElementById("header");
        const footer = document.getElementById("footer");

        if (header) header.innerHTML = headerHTML;
        if (footer) footer.innerHTML = footerHTML;

        // 🔑 Todo lo que depende del header/footer VA AQUÍ
        initializeApp();
        updateLanguage();
        updateLanguageButton();
        updateYear();
        setupContactForm();
        setActiveNavLink();
        initAnimations();
    })
    .catch(err => console.error("Error cargando layout:", err));
}

// ===============================
// INITIALIZE APP
// ===============================
function initializeApp() {
    document.documentElement.lang = currentLanguage;
}

// ===============================
// NAV ACTIVE STATE
// ===============================
function setActiveNavLink() {
    const currentPage = document.body.dataset.page;
    if (!currentPage) return;

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === currentPage);
    });
}

// ===============================
// LANGUAGE
// ===============================
function toggleLanguage() {
    currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
    localStorage.setItem('lang', currentLanguage);
    updateLanguage();
    updateLanguageButton();
}

function updateLanguageButton() {
    const btn = document.getElementById('langButton');
    if (btn) btn.textContent = currentLanguage.toUpperCase();
}

function updateLanguage() {
    document.querySelectorAll('[data-es][data-en]').forEach(el => {
        const value = el.getAttribute(`data-${currentLanguage}`);
        if (!value) return;

        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = value;
        } else {
            el.textContent = value;
        }
    });

    document.documentElement.lang = currentLanguage;
}

// ===============================
// FOOTER YEAR
// ===============================
function updateYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
}

// ===============================
// CONTACT FORM
// ===============================
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', handleContactFormSubmit);
}

function handleContactFormSubmit(e) {
    e.preventDefault();

    const submitButton = e.target.querySelector('.submit-button');
    const originalContent = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.innerHTML = currentLanguage === 'es' ? 'Enviando...' : 'Sending...';

    setTimeout(() => {
        alert(
            currentLanguage === 'es'
            ? 'Mensaje enviado exitosamente.'
            : 'Message sent successfully.'
        );

        e.target.reset();
        submitButton.disabled = false;
        submitButton.innerHTML = originalContent;
        updateLanguage();
    }, 1500);
}

// ===============================
// NAV SCROLL SHADOW
// ===============================
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navigation');
    if (!nav) return;

    nav.style.boxShadow =
        window.scrollY > 100 ? '0 2px 4px rgba(0,0,0,0.1)' : 'none';
});

// ===============================
// ANIMATIONS
// ===============================
function initAnimations() {
    const cards = document.querySelectorAll('.service-card, .value-card, .trust-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
    });

    window.addEventListener('scroll', () => {
        cards.forEach(card => {
            if (isInViewport(card)) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
}

function isInViewport(el) {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
}

// ===============================
// EXPORTS
// ===============================
window.toggleLanguage = toggleLanguage;
