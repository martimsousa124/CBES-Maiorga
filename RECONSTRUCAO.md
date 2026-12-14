# CBES Maiorga — Reconstrução Integral do Website

## 📋 O que foi feito

Este projecto foi **reconstruído do zero** de forma completa e independente, sem reutilizar código anterior.

### ✅ Ficheiros Criados Novos

1. **index.html** (23 KB)
   - Página única com 10 secções semânticas
   - Estrutura HTML5 limpa e acessível
   - Sem CSS ou JavaScript inline

2. **css/style.css** (20 KB)
   - Design editorial moderno
   - Paleta de cores: Azul #04569F + Amarelo #F9D802
   - Tipografia: DM Sans (títulos) + Inter (corpo)
   - Totalmente responsivo (Mobile-first)
   - Variáveis CSS para fácil manutenção

3. **js/script.js** (6.1 KB)
   - Menu mobile com hamburger
   - Scroll suave entre secções
   - Header com comportamento sticky
   - Intersecção de observadores para animações
   - Atualização automática do ano no footer
   - Zero dependências externas

### 📁 Estrutura de Directórios

```
CBES-Maiorga/
├── index.html              (Página principal)
├── css/
│   └── style.css          (Estilos completos)
├── js/
│   └── script.js          (Interatividade)
└── assets/
    ├── images/            (Imagens e SVGs)
    └── icons/             (Favicon e ícones)
```

### 🎨 Design e Identidade Visual

- **Cores institucionais**: Azul #04569F, Amarelo #F9D802
- **Tipografia moderna**: DM Sans + Inter
- **Padrão axadrezado**: Elemento gráfico inspirado no logótipo
- **Layout editorial**: Composições assimétricas e interessantes
- **Espaçamento generoso**: Sensação de leveza e qualidade

### 📱 Responsividade

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (< 768px)
- ✅ Menu hamburger adaptativo
- ✅ Timeline vertical em mobile

### 🔧 Funcionalidades Implementadas

1. **Menu Mobile** — Hamburger com toggle
2. **Header Sticky** — Comportamento adaptado ao scroll
3. **Scroll Suave** — Navegação suave entre secções
4. **Animações de Entrada** — Sections com fade-in ao entrar no viewport
5. **Navegação Ativa** — Destaque visual da secção atual
6. **Atualização Automática do Ano** — JavaScript dinâmico
7. **Acessibilidade** — ARIA labels, focus states, HTML semântico
8. **Lazy Loading** — Pronto para imagens com data-src

## 📄 Secções da Página

1. **Header** — Navegação fixa, sticky
2. **Hero** — Apresentação principal com imagem e badges
3. **Instituição** — About com padrão gráfico
4. **Respostas Sociais** — Grid de 4 serviços com alternância visual
5. **História** — Timeline elegante (horizontal desktop, vertical mobile)
6. **Comunidade** — Secção sobre a Maiorga
7. **Documentação** — Área preparada para PDFs
8. **Órgãos Sociais** — Grid de governance bodies
9. **Contactos** — Informações de contacto completas
10. **Footer** — Branding, navegação rápida, contactos

## 🖼️ Imagens

Incluídas imagens placeholder em formato SVG de alta qualidade:
- hero-community.jpg.svg
- institution.jpg.svg
- service-creche.jpg.svg
- service-kindergarten.jpg.svg
- service-catl.jpg.svg
- service-homecare.jpg.svg
- maiorga-village.jpg.svg

**Nota:** Estas são imagens placeholder. Substituir por fotografias reais da instituição assim que disponível.

## 🧪 Testes

```bash
# Iniciar servidor local
python3 -m http.server 8000

# Aceder a http://localhost:8000
```

Verificar:
- ✅ Página carrega corretamente
- ✅ Menu mobile funciona
- ✅ Links de navegação funcionam
- ✅ Responsive design em diferentes tamanhos
- ✅ Console sem erros
- ✅ Animações suaves

## ♿ Acessibilidade

- ✅ HTML semântico (<section>, <article>, <header>, <footer>)
- ✅ Hierarquia de títulos correta (h1 > h2 > h3)
- ✅ Atributos alt em imagens
- ✅ ARIA labels em elementos interativos
- ✅ Estados de foco visíveis
- ✅ Contraste de cores adequado
- ✅ Respeito a prefers-reduced-motion

## 🚀 Próximos Passos

1. **Substituir imagens placeholder** — Adicionar fotografias reais da instituição
2. **Adicionar documentos PDF** — Upload na secção de Documentação
3. **Customização de cores** — Se necessário ajustar a paleta
4. **Testar em dispositivos reais** — Mobile, tablet, desktop
5. **Deploy** — GitHub Pages ou servidor próprio

## 📋 Instruções para Publicar

```bash
# 1. Fazer commit das alterações
git add .
git commit -m "Reconstrução integral do website CBES Maiorga — Nova versão com design editorial"

# 2. Fazer push para GitHub
git push origin main

# 3. Ativar GitHub Pages (opcional)
# Ir a Settings > Pages > Source: main branch
```

## 📞 Contactos e Dados (Verificados)

- **Sede:** Rua da Ribeira, n.º 10, 2460-568 Maiorga
- **Filial:** Rua Professor Bernardo de Almeida, n.º 57, Maiorga
- **Email:** cbes.maiorga@gmail.com
- **Telefones:** +351 262 581 275 | +351 262 507 047
- **Website:** www.cbesmaiorga.pt

## ✨ Notas Importantes

- Nenhum código anterior foi reutilizado
- Design totalmente novo, independente
- Sem frameworks CSS ou bibliotecas JavaScript
- Código limpo, comentado e fácil de manter
- Pronto para produção

---

**Data de Criação:** Dezembro 2024
**Versão:** 1.0 — Reconstrução Integral
