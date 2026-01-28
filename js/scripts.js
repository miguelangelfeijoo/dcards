// Generar estrellas
const starsContainer = document.getElementById('stars');
const numberOfStars = 200;

for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (2 + Math.random() * 3) + 's';
    starsContainer.appendChild(star);
}

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Año dinámico en el footer
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

// Back to top: mostrar/ocultar y scroll
const backToTopBtn = document.querySelector('.back-to-top');
const toggleBackToTop = () => {
    if (!backToTopBtn) return;
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    backToTopBtn.style.display = scrolled > 200 ? 'flex' : 'none';
};

window.addEventListener('scroll', toggleBackToTop, { passive: true });
window.addEventListener('load', toggleBackToTop);

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Toggle menú (mobile)
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = siteNav.style.display === 'flex';
        siteNav.style.display = isOpen ? 'none' : 'flex';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
}

// Copiar email
const copyBtn = document.getElementById("copy-email");
const emailText = document.getElementById("email-text");
const originalBtnHTML = copyBtn.innerHTML;
copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(emailText.textContent);
        copyBtn.innerHTML  = '<img src="/images/other/ok-50.png" height="18px" alt="ok"/>';
        setTimeout(() => (copyBtn.innerHTML = originalBtnHTML), 2000);
    } catch {
        alert("No se pudo copiar el correo 😅");
    }
});