// CBES MAIORGA - JAVASCRIPT PREMIUM v2.0
// Modern Interactivity & Accessibility

// Respeita preferência de movimento reduzido
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// MENU MÓVEL
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = mainNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', isActive);
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header')) {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Suporte a teclado (ESC)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// TABS PARA DOCUMENTAÇÃO
const tabButtons = document.querySelectorAll('.tab-button');
const docTabs = document.querySelectorAll('.docs-tab');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        docTabs.forEach(tab => tab.classList.remove('active'));
        
        button.classList.add('active');
        const targetTab = document.getElementById(tabName);
        if (targetTab) {
            targetTab.classList.add('active');
        }
    });

    // Suporte a teclado
    button.addEventListener('keydown', (e) => {
        const index = Array.from(tabButtons).indexOf(button);
        let nextButton;
        
        if (e.key === 'ArrowRight' && index < tabButtons.length - 1) {
            nextButton = tabButtons[index + 1];
        } else if (e.key === 'ArrowLeft' && index > 0) {
            nextButton = tabButtons[index - 1];
        }
        
        if (nextButton) {
            nextButton.focus();
            nextButton.click();
            e.preventDefault();
        }
    });
});

// HEADER STICKY COM EFECTO VISUAL
const header = document.querySelector('.header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    if (!prefersReducedMotion) {
        const scrollY = window.scrollY;
        
        if (scrollY > 10) {
            header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScrollY = scrollY;
    }
});

// VALIDAÇÃO DE FORMULÁRIO
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            alert('Obrigado! Sua mensagem foi enviada com sucesso.');
            contactForm.reset();
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    }
    
    return value.length > 0;
}

// INTERAÇÕES COM SCROLL REVEAL
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.service-card, .about-item, .doc-item');
    
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        revealElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(10px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
});

console.log('✓ CBES Maiorga - Frontend carregado com sucesso');
