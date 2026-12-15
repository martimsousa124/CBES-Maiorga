# 📖 Guia de Utilização do Design System Premium v3.0

**CBES Maiorga — Design System Documentation**

---

## 🎯 Introdução

Este guia documenta o **Design System Premium v3.0** utilizado no website do Centro de Bem-Estar Social de Maiorga. É um manual de referência para desenvolvedores e designers que trabalhem no projeto.

---

## 📐 Variáveis CSS Disponíveis

### Cores

#### Cores Institucionais
```css
--color-primary: #04569F          /* Azul principal */
--color-primary-dark: #263746     /* Azul escuro (footer) */
--color-accent: #F9D802           /* Amarelo destaque */
--color-white: #FFFFFF            /* Branco */
```

#### Cores de Texto
```css
--color-text-primary: #263746      /* Texto padrão (escuro) */
--color-text-secondary: #495057    /* Texto secundário (cinzento) */
--color-text-tertiary: #9CA3AA     /* Texto terciário (cinzento claro) */
--color-text-inverse: #FFFFFF      /* Texto branco (em fundos escuros) */
```

#### Escala de Cinzentos (Cinzento 50-900)
```css
--color-gray-50:   #FAFBFC   /* Muito claro (backgrounds) */
--color-gray-100:  #F4F6F8   /* Claro (backgrounds) */
--color-gray-150:  #ECEEF2   /* Claro médio */
--color-gray-200:  #E8ECEF   /* Médio-claro */
--color-gray-300:  #D5DADF   /* Médio */
--color-gray-400:  #9CA3AA   /* Médio-escuro */
--color-gray-500:  #6C757D   /* Escuro médio */
--color-gray-600:  #495057   /* Escuro */
--color-gray-700:  #344152   /* Escuro */
--color-gray-800:  #263746   /* Muito escuro */
--color-gray-900:  #1A1F28   /* Preto quase */
```

#### Bordas com Transparência
```css
--border-xs:       1px solid rgba(4, 86, 159, 0.04)      /* 4% opacidade */
--border-light:    1px solid rgba(4, 86, 159, 0.08)      /* 8% opacidade */
--border-medium:   1px solid rgba(4, 86, 159, 0.12)      /* 12% opacidade */
--border-strong:   1px solid rgba(4, 86, 159, 0.16)      /* 16% opacidade */
--border-accent:   2px solid rgba(249, 216, 2, 0.6)      /* Amarelo */
```

### Tipografia

#### Fontes
```css
--font-family-base:      /* System fonts modernos */
  -apple-system,
  BlinkMacSystemFont,
  'Segoe UI',
  Roboto,
  'Helvetica Neue',
  Arial,
  sans-serif

--font-family-headings:  /* Mesma fonte (pode variar no futuro) */
```

#### Pesos
```css
--font-weight-light:      300  /* Não utilizado atualmente */
--font-weight-regular:    400  /* Texto padrão */
--font-weight-medium:     500  /* Destaques de texto */
--font-weight-semibold:   600  /* Subtítulos, labels */
--font-weight-bold:       700  /* Títulos */
```

#### Tamanhos
```css
--font-size-xs:     0.75rem    /* 12px */
--font-size-sm:     0.875rem   /* 14px */
--font-size-base:   1rem       /* 16px */
--font-size-lg:     1.125rem   /* 18px */
--font-size-xl:     1.25rem    /* 20px */
--font-size-2xl:    1.5rem     /* 24px */
--font-size-3xl:    1.875rem   /* 30px */
--font-size-4xl:    2.25rem    /* 36px */
--font-size-5xl:    3rem       /* 48px */
```

### Espaçamentos

```css
--spacing-xs:   0.25rem    /* 4px */
--spacing-sm:   0.5rem     /* 8px */
--spacing-md:   1rem       /* 16px */
--spacing-lg:   1.5rem     /* 24px */
--spacing-xl:   2rem       /* 32px */
--spacing-2xl:  3rem       /* 48px */
--spacing-3xl:  4rem       /* 64px */
--spacing-4xl:  5rem       /* 80px */
```

### Raios de Borda (Raios Concêntricos)

```css
--radius-xs:    2px        /* Elementos muito pequenos */
--radius-sm:    4px        /* Inputs, buttons pequenos */
--radius-md:    6px        /* Cards, formulários */
--radius-lg:    10px       /* Cards principais, modais */
--radius-xl:    14px       /* Componentes grandes */
--radius-2xl:   18px       /* Componentes XL */
--radius-3xl:   24px       /* Hero sections */
--radius-full:  9999px     /* Círculos, pills */
```

### Sombras

```css
--shadow-xs:    0 1px 2px rgba(4, 86, 159, 0.03)
--shadow-sm:    0 1px 3px rgba(4, 86, 159, 0.08), 
                0 1px 2px rgba(4, 86, 159, 0.04)
--shadow-md:    0 4px 8px rgba(4, 86, 159, 0.08), 
                0 2px 4px rgba(4, 86, 159, 0.04)
--shadow-lg:    0 10px 20px rgba(4, 86, 159, 0.1), 
                0 4px 6px rgba(4, 86, 159, 0.05)
--shadow-xl:    0 20px 30px rgba(4, 86, 159, 0.12)
--shadow-2xl:   0 25px 50px rgba(4, 86, 159, 0.15)
--shadow-dark:  0 10px 25px rgba(0, 0, 0, 0.15)
```

### Transições

```css
--transition-fast:   0.15s cubic-bezier(0.4, 0, 0.2, 1)   /* Muito rápido */
--transition-base:   0.3s cubic-bezier(0.4, 0, 0.2, 1)    /* Padrão */
--transition-slow:   0.5s cubic-bezier(0.4, 0, 0.2, 1)    /* Lento */
--transition-slower: 0.8s cubic-bezier(0.4, 0, 0.2, 1)    /* Muito lento */
```

### Z-Index

```css
--z-dropdown:    100     /* Menus dropdown */
--z-sticky:      50      /* Headers sticky */
--z-modal:       1000    /* Modais, overlays */
--z-tooltip:     1100    /* Tooltips */
--z-notification: 1200   /* Notificações */
```

---

## 🎨 Componentes Reutilizáveis

### Botões

#### Botão Primário
```html
<a href="#" class="btn btn-primary">Clique aqui</a>
```

```css
.btn-primary {
    background-color: var(--color-primary);
    color: var(--color-text-inverse);
    border: 2px solid var(--color-primary);
    padding: 0.75rem 1.5rem;
    border-radius: var(--radius-lg);
}

.btn-primary:hover {
    background-color: var(--color-primary-dark);
    box-shadow: var(--shadow-lg);
    transform: translateY(-2px);
}
```

#### Botão Secundário
```html
<a href="#" class="btn btn-secondary">Saiba mais</a>
```

```css
.btn-secondary {
    background-color: transparent;
    color: var(--color-primary);
    border: 2px solid var(--border-light);
}

.btn-secondary:hover {
    background-color: var(--color-gray-50);
    border-color: var(--color-primary);
}
```

#### Botão Download
```html
<a href="documento.pdf" class="btn-download">📥 Descarregar</a>
```

```css
.btn-download {
    background: linear-gradient(135deg, var(--color-accent) 0%, #E6C200 100%);
    color: var(--color-primary-dark);
    padding: 0.625rem 1.25rem;
    border-radius: var(--radius-md);
}
```

### Cards

#### Card Base
```html
<div class="service-card">
    <div class="service-icon">📋</div>
    <h3>Título</h3>
    <p>Descrição breve do serviço.</p>
</div>
```

```css
.service-card {
    background: linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-white) 100%);
    padding: var(--spacing-xl);
    border-radius: var(--radius-lg);
    border: var(--border-light);
    box-shadow: var(--shadow-xs);
    transition: all var(--transition-base);
}

.service-card:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-10px);
    border-color: rgba(249, 216, 2, 0.4);
}
```

### Formulários

#### Input
```html
<div class="form-group">
    <label for="nome">Nome</label>
    <input type="text" id="nome" placeholder="Seu nome">
</div>
```

```css
.form-group input {
    padding: var(--spacing-md);
    border: var(--border-light);
    border-radius: var(--radius-md);
    font-size: 1rem; /* Evita zoom iOS */
    transition: all var(--transition-base);
}

.form-group input:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(4, 86, 159, 0.08);
}
```

---

## 📱 Breakpoints e Responsividade

### Breakpoints Recomendados
```css
/* Desktop (default) */
/* Tablet grande */
@media (max-width: 1024px) { }

/* Tablet / Mobile landscape */
@media (max-width: 768px) { }

/* Smartphone */
@media (max-width: 480px) { }

/* Smartphone muito pequeno */
@media (max-width: 400px) { }
```

### Tipografia Fluida com clamp()
```css
h1 {
    /* Mínimo: 1.75rem | Preferido: 5vw | Máximo: 3.5rem */
    font-size: clamp(1.75rem, 5vw, 3.5rem);
}

h2 {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
}

h3 {
    font-size: clamp(1.25rem, 3vw, 1.875rem);
}
```

### Safe Areas (Notch, Dynamic Island)
```css
body {
    padding-left: env(safe-area-inset-left);
    padding-right: env(safe-area-inset-right);
}

.header {
    padding-top: env(safe-area-inset-top);
}

.footer {
    padding-bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom));
}
```

---

## ♿ Acessibilidade

### Classes de Acessibilidade

#### Skip to Content
```html
<a href="#main" class="skip-to-content">Ir para conteúdo principal</a>
```

```css
.skip-to-content {
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--color-primary);
    color: white;
    padding: 8px;
}

.skip-to-content:focus {
    top: 0;
}
```

### ARIA Labels
```html
<button class="mobile-menu-toggle" 
        aria-label="Abrir/fechar menu de navegação"
        aria-expanded="false">
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
    <span class="hamburger-line"></span>
</button>

<nav aria-label="Navegação principal">
    <!-- Links de navegação -->
</nav>
```

### Keyboard Navigation
Todos os elementos interativos devem ser acessíveis por teclado:

```css
:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
}
```

### Preferência de Movimento Reduzido
```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
```

---

## 🎬 Animações

### Fade In
```css
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.docs-tab {
    animation: fadeIn var(--transition-base);
}
```

### Float (Hero)
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(20px); }
}

.hero::before {
    animation: float 20s ease-in-out infinite;
}
```

### Slide In (Notificações)
```css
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

.notification {
    animation: slideIn var(--transition-base) ease-out;
}
```

---

## 🚀 Boas Práticas

### 1. Use Variáveis CSS
✅ **BOM:**
```css
.meu-elemento {
    padding: var(--spacing-md);
    color: var(--color-primary);
    border-radius: var(--radius-lg);
}
```

❌ **MÁ PRÁTICA:**
```css
.meu-elemento {
    padding: 16px;
    color: #04569F;
    border-radius: 10px;
}
```

### 2. Respeite os Raios Concêntricos
✅ **BOM:**
```css
.card {
    border-radius: var(--radius-lg);  /* Harmônico */
}

.card-corner {
    border-radius: var(--radius-sm);  /* Proporcional */
}
```

❌ **MÁ PRÁTICA:**
```css
.card {
    border-radius: 12px;  /* Não harmônico */
}
```

### 3. Use Bordas com Alpha
✅ **BOM:**
```css
.card {
    border: var(--border-light);  /* Transparência */
}
```

❌ **MÁ PRÁTICA:**
```css
.card {
    border: 1px solid #CCCCCC;  /* Muito forte */
}
```

### 4. Implementar Tipografia Fluida
✅ **BOM:**
```css
h2 {
    font-size: clamp(1.5rem, 4vw, 2.5rem);  /* Responsiva */
}
```

❌ **MÁ PRÁTICA:**
```css
h2 {
    font-size: 2rem;  /* Fixa */
}

@media (max-width: 768px) {
    h2 { font-size: 1.5rem; }  /* Mais breakpoints */
}
```

### 5. Respeite prefers-reduced-motion
✅ **BOM:**
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

❌ **MÁ PRÁTICA:**
Não implementar nenhum suporte para utilizadores sensíveis a movimento.

---

## 📋 Checklist para Novos Componentes

Ao adicionar novos componentes, verifique:

- [ ] Usa variáveis CSS (--color-*, --spacing-*, etc.)
- [ ] Raios de borda são proporcionais (--radius-*)
- [ ] Bordas usam alpha (--border-*)
- [ ] Sombras seguem a escala (--shadow-*)
- [ ] Tipografia é fluida com clamp()
- [ ] Transitions usam timing definido (--transition-*)
- [ ] Mobile-first responsive design
- [ ] Safe areas aplicadas
- [ ] Focus states visíveis
- [ ] ARIA labels quando apropriado
- [ ] Sem cores hardcoded
- [ ] Sem tamanhos hardcoded

---

## 📚 Referências

### Especificações
- **CSS Custom Properties:** https://www.w3.org/TR/css-variables/
- **CSS Grid:** https://www.w3.org/TR/css-grid-1/
- **CSS Flexbox:** https://www.w3.org/TR/css-flexbox-1/
- **WCAG 2.1:** https://www.w3.org/WAI/WCAG21/quickref/

### Browsers Suportados
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+

---

## 🤝 Contribuições

Ao contribuir para o projeto:

1. Siga as convenções de naming (kebab-case para classes)
2. Use variáveis CSS do design system
3. Teste em diferentes breakpoints
4. Valide acessibilidade com ferramentas (axe, WAVE)
5. Documente novos componentes

---

**Documento Preparado por:** Copilot AI Assistant  
**Data:** Dezembro 2024  
**Versão:** v3.0 Premium Design System  

---

**🎉 Design System Premium Pronto para Utilização!**
