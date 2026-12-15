# Design System Premium v4.0 — CBES Maiorga

## 📋 Visão Geral

O website do Centro de Bem-Estar Social de Maiorga foi reformulado com um **Design System Premium** que combina:

- **Modern UI/UX Design** — Interfaces profissionais e elegantes
- **Advanced CSS Techniques** — Técnicas CSS modernas e futuro-proof
- **Accessibility First** — Conformidade WCAG 2.2 AA
- **Mobile-First Responsive** — Funciona perfeitamente em todos os dispositivos
- **Performance Optimized** — Carregamento rápido e eficiente

---

## 🎨 Identidade Visual

### Cores Institucionais
```css
--color-primary: #04569F          /* Azul Institucional */
--color-primary-dark: #263746     /* Azul Carvão */
--color-accent: #F9D802            /* Amarelo Destaque */
--color-white: #FFFFFF             /* Branco */
```

### Paleta Estendida
- **Cinzentos**: 100-900 (para texto, fundos, bordas)
- **Texto Principal**: #263746
- **Texto Secundário**: #495057
- **Texto Terciário**: #9CA3AA

---

## 🔧 Técnicas CSS Implementadas

### 1. **Glassmorphism**
```css
backdrop-filter: blur(8px) saturate(1.2);
background: rgba(255, 255, 255, 0.95);
```
Aplicado no header para efeito de vidro fosco.

### 2. **Bordas com Transparência Alpha**
```css
border: 1px solid rgba(4, 86, 159, 0.08);
```
Bordas subtis que se adaptam ao fundo.

### 3. **Sombras com Profundidade**
- `--shadow-sm`: Para cards pequenos
- `--shadow-md`: Para cards médios
- `--shadow-lg`: Para elevações maiores

### 4. **Tipografia Fluida**
```css
font-size: clamp(1.5rem, 4vw, 2.25rem);
```
Redimensiona automaticamente entre breakpoints.

### 5. **Raios Concêntricos**
Escala consistente de border-radius:
```css
--radius-xs: 2px
--radius-sm: 4px
--radius-md: 6px
--radius-lg: 10px
--radius-xl: 14px
--radius-2xl: 18px
--radius-3xl: 24px
--radius-full: 9999px
```

### 6. **Container Queries**
Componentes que se adaptam ao seu contêiner pai:
```css
@supports (container-type: inline-size) {
    .service-card {
        container-type: inline-size;
    }
}
```

### 7. **Mask Image para Desvanecimento**
Carrosséis e galerias com fade suave nas extremidades.

### 8. **Clip-Path para Formas**
Polígonos customizados para seções héroe.

### 9. **Mix-Blend-Mode**
Blending modes para imagens integradas.

### 10. **Scroll Snap**
Navegação fluida e precisa em listas.

---

## 📱 Responsividade

### Breakpoints
```css
--breakpoint-sm: 480px   /* Telemóvel pequeno */
--breakpoint-md: 768px   /* Tablet */
--breakpoint-lg: 1024px  /* Desktop */
--breakpoint-xl: 1280px  /* Desktop grande */
--breakpoint-2xl: 1536px /* 4K */
```

### Safe Area Insets
```css
padding-left: env(safe-area-inset-left);
padding-right: env(safe-area-inset-right);
padding-top: env(safe-area-inset-top);
padding-bottom: env(safe-area-inset-bottom);
```
Respeita notch, Dynamic Island e home indicators.

### Dynamic Viewport Units
```css
min-height: 100dvh; /* Viewport dinâmica */
height: 100svh;    /* Viewport pequena */
```

---

## ♿ Acessibilidade

### Contraste
- Mínimo 4.5:1 para texto normal
- 3:1 para texto grande
- Verificado com WCAG 2.2 AA

### Navegação por Teclado
- Todos os botões e links podem ser acessados
- Tab order lógico
- Focus visível com outline claro

### ARIA Labels
```html
<button aria-label="Abrir menu" aria-expanded="false">
  <span aria-hidden="true">☰</span>
</button>
```

### Redução de Movimento
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
    }
}
```

---

## ⚡ Performance

### Content Visibility
```css
.service-card {
    content-visibility: auto;
    contain-intrinsic-size: auto 400px;
}
```
Melhora rendering de listas longas.

### Tipografia Balanceada
```css
h1, h2, h3 {
    text-wrap: pretty;  /* Evita viúvas */
}
p {
    text-wrap: balance; /* Distribui peso */
}
```

### Lazy Loading
Imagens carregam sob demanda.

---

## 🎯 Componentes

### Buttons
- **Primary**: Azul institucional, sombra, hover com elevação
- **Secondary**: Transparente, borda branca

### Cards
- Bordas alpha subtis
- Hover com elevação e shadow
- Border-top com gradiente

### Tabs
- Bordas com transição
- Fade-in suave entre conteúdos
- Keyboard navigation completa

### Forms
- Focus states com glow
- Validação visual
- Altura mínima 44px para mobile

### Header
- Sticky com backdrop filter
- Shadow no scroll
- Menu hamburger animado

### Footer
- Fundo escuro com boa legibilidade
- Estrutura responsiva
- Links com hover color

---

## 📚 Uso

### Classes Utilitárias
```html
<button class="btn btn-primary">Enviar</button>
<div class="service-card">...</div>
<section class="contact">...</section>
```

### Variáveis CSS
Reutilize variáveis para consistência:
```css
color: var(--color-text-primary);
background: var(--color-gray-100);
padding: var(--spacing-lg);
border-radius: var(--radius-lg);
```

---

## 🚀 Próximas Melhorias

1. **Dark Mode** — Implementar tema escuro completo
2. **Animações com GSAP** — Scroll reveal, staggered animations
3. **Galeria Lightbox** — Sistema de fotos com zoom
4. **Carrosséis** — Componente reutilizável
5. **Blog/News** — Sistema de artigos
6. **Search** — Busca de documentos
7. **Analytics** — Rastreamento de comportamento
8. **Integração Backend** — CMS ou API

---

## 📖 Referências

- [MDN — CSS Modern Features](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [CSS Working Group — Specification](https://www.w3.org/TR/css-2024-01/)
- [Web.dev — Accessibility](https://web.dev/accessible/)
- [WCAG 2.2 Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)

---

**Versão**: 4.0  
**Última atualização**: Dezembro 2024  
**Status**: ✅ Produção
