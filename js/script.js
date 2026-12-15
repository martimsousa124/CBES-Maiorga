// ============================================
// CBES Maiorga - JavaScript Premium v2.0
// Interatividade Profissional e Refinada
// ============================================

// Respeta preferência de movimento reduzido
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== MENU MÓVEL COM ANIMAÇÕES MELHORADAS =====
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        mainNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header')) {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// ===== SYSTEM DE TABS PARA DOCUMENTAÇÃO =====
const tabButtons = document.querySelectorAll('.tab-button');
const docTabs = document.querySelectorAll('.docs-tab');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Remove classe active de todos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        docTabs.forEach(tab => tab.classList.remove('active'));
        
        // Adiciona classe active aos selecionados
        button.classList.add('active');
        const targetTab = document.getElementById(tabName);
        if (targetTab) {
            targetTab.classList.add('active');
        }
    });
});

// ===== FORMULÁRIO DE CONTACTO COM VALIDAÇÃO =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    // Validação em tempo real
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('focus', () => {
            input.style.borderColor = 'var(--color-primary)';
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = contactForm.querySelector('input[type="text"]')?.value || '';
        const email = contactForm.querySelector('input[type="email"]')?.value || '';
        const assunto = contactForm.querySelectorAll('input[type="text"]')[1]?.value || '';
        const mensagem = contactForm.querySelector('textarea')?.value || '';
        
        // Validação completa
        const allValid = nome && email && assunto && mensagem && isValidEmail(email);
        
        if (allValid) {
            showNotification('Obrigado! A sua mensagem foi recebida. Entraremos em contacto em breve.', 'success');
            contactForm.reset();
        } else {
            showNotification('Por favor, preencha todos os campos corretamente.', 'error');
        }
    });
}

function validateField(field) {
    if (field.type === 'email') {
        field.style.borderColor = isValidEmail(field.value) ? 'var(--color-primary)' : 'var(--color-error)';
    } else if (field.value.trim()) {
        field.style.borderColor = 'var(--color-primary)';
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showNotification(message, type = 'info') {
    const notif = document.createElement('div');
    notif.className = `notification notification-${type}`;
    notif.textContent = message;
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease-in-out;
        background-color: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    `;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// ===== SCROLL SUAVE E DINÂMICO =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== ANIMAÇÕES AO SCROLL COM INTERSECTION OBSERVER =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.service-card, .about-item, .doc-item, .contact-item').forEach(element => {
    element.classList.add('observe-fade');
    observer.observe(element);
});

// CSS para animações de observação
const style = document.createElement('style');
style.textContent = `
    .observe-fade {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-in-out, transform 0.6s ease-in-out;
    }
    
    .observe-fade.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== HEADER DINÂMICO COM SCROLL =====
const header = document.querySelector('.header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 10) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }
    
    lastScrollY = scrollY;
}, { passive: true });

// ===== DETECÇÃO DE INTERAÇÃO COM TECLADO =====
let lastInteraction = 'mouse';

document.addEventListener('keydown', () => {
    if (lastInteraction !== 'keyboard') {
        lastInteraction = 'keyboard';
        document.documentElement.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    if (lastInteraction !== 'mouse') {
        lastInteraction = 'mouse';
        document.documentElement.classList.remove('keyboard-nav');
    }
});

// ===== DETECÇÃO DE MODO ESCURO (FUTURA IMPLEMENTAÇÃO) =====
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (prefersDarkMode) {
    // Pode ser expandido para suportar modo escuro
    console.log('Sistema em modo escuro');
}

// ===== PERFORMANCE E LOGGING =====
console.log('✅ CBES Maiorga - Website Premium v2.0 carregado com sucesso!');
console.log('🎨 Design System Premium ativado');
console.log('📱 Responsividade mobile-first ativa');
console.log('♿ Acessibilidade reforçada');
