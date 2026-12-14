// ============================================================
// CBES Maiorga — JavaScript Interactivo
// Reconstrução Integral
// ============================================================

// ============================================================
// MENU MOBILE
// ============================================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
    });

    // Fechar menu ao clicar num link
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header__nav')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================================
// HEADER STICKY BEHAVIOR
// ============================================================

const header = document.getElementById('header');
let lastScrollTop = 0;

if (header) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        
        if (scrollTop > 10) {
            header.style.boxShadow = '0 4px 12px rgba(38, 55, 70, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
}

// ============================================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Permitir links vazios (#) e comportamento padrão
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            
            const element = document.querySelector(href);
            const headerHeight = header ? header.offsetHeight : 0;
            const elementPosition = element.offsetTop - headerHeight;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================================
// ATUALIZAR ANO NO FOOTER
// ============================================================

const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ============================================================
// INTERSECTION OBSERVER PARA ANIMAÇÕES DE ENTRADA
// ============================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animar elementos ao entrar no viewport
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ============================================================
// NAVEGAÇÃO ATIVA (HIGHLIGHT CURRENT SECTION)
// ============================================================

const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const headerHeight = header ? header.offsetHeight : 0;
        
        if (window.scrollY >= sectionTop - headerHeight - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--secondary)';
        }
    });
});

// ============================================================
// LAZY LOADING PARA IMAGENS
// ============================================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================================
// UTILITY: Respeitando preferência de redução de movimento
// ============================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ============================================================
// CONSOLE - Bem-vindo
// ============================================================

console.log('%c🏢 CBES Maiorga', 'font-size: 20px; font-weight: bold; color: #04569F;');
console.log('%cCentro de Bem-Estar Social de Maiorga — Fundado em 1972', 'font-size: 12px; color: #8A95A3;');
console.log('%cUm website institucional moderno e responsivo', 'font-size: 11px; color: #8A95A3;');
