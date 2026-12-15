// CBES Maiorga - JavaScript Interativo

// Menu Móvel
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

mobileMenuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
    });
});

// Tabs de Documentação
const tabButtons = document.querySelectorAll('.tab-button');
const docTabs = document.querySelectorAll('.docs-tab');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Remove classe active de todos os botões e abas
        tabButtons.forEach(btn => btn.classList.remove('active'));
        docTabs.forEach(tab => tab.classList.remove('active'));
        
        // Adiciona classe active ao botão e aba clicados
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Formulário de Contacto
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obter dados do formulário
        const formData = new FormData(contactForm);
        const nome = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const assunto = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const mensagem = contactForm.querySelector('textarea').value;
        
        // Validação básica
        if (nome && email && assunto && mensagem) {
            // Aqui seria feito o envio do formulário
            // Por enquanto, mostramos uma mensagem de sucesso
            alert('Obrigado! A sua mensagem foi recebida. Entraremos em contacto em breve.');
            contactForm.reset();
        } else {
            alert('Por favor, preencha todos os campos do formulário.');
        }
    });
}

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Adicionar classe de animação ao fazer scroll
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

// Animar elementos ao scroll
document.querySelectorAll('.service-card, .about-item, .doc-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-in-out, transform 0.6s ease-in-out';
    observer.observe(element);
});

// Header sticky com sombra dinâmica
const header = document.querySelector('.header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Adicionar ou remover sombra conforme o scroll
    if (scrollY > 10) {
        header.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollY = scrollY;
});

// Fechar menu móvel ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        mainNav.classList.remove('active');
    }
});

console.log('✅ CBES Maiorga - Website interativo carregado com sucesso!');
