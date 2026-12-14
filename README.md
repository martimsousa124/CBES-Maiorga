# Centro de Bem-Estar Social de Maiorga - Landing Page

Bem-vindo ao repositório da **landing page institucional** do Centro de Bem-Estar Social de Maiorga (CBES).

## 📋 Descrição

Este é um website institucional moderno, desenvolvido em **HTML5**, **CSS3** e **JavaScript vanilla**, criado para cumprir os requisitos de transparência e informação estabelecidos pela Segurança Social para Instituições Particulares de Solidariedade Social (IPSS).

### ✨ Características Principais

- ✅ **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Performance Otimizada**: Carregamento rápido e eficiente
- ✅ **Acessibilidade**: Cumprimento de padrões WCAG
- ✅ **SEO-Friendly**: Otimizado para motores de busca
- ✅ **Sem Dependências Externas**: Apenas HTML, CSS e JavaScript puro

## 🏗️ Estrutura do Site

### 1. **Página Inicial (Hero Section)**
- Apresentação da instituição
- Chamada à ação para conhecer mais
- Badge com ano de fundação (1972)

### 2. **Sobre Nós**
- História da instituição
- Órgãos sociais (Assembleia Geral, Direção, Conselho Fiscal)
- Estatísticas principais
- Missão da instituição

### 3. **Respostas Sociais / Valências**
- 6 serviços principais:
  - Centro de Dia
  - Apoio Domiciliário
  - Estrutura Residencial
  - Creche e Pré-Escolar
  - Acompanhamento Social
  - Programas Comunitários
- Cards interativas com ícones

### 4. **Transparência / Documentos Institucionais**
- Estatutos
- Relatórios e Contas
- Orçamentos
- Regulamentos
- Planos de Atividades
- Sistema de filtro por categorias

### 5. **Contactos**
- Formulário de contacto
- Dados de contacto
- Horário de funcionamento
- Mapa de localização (pode ser integrado)

### 6. **Rodapé**
- Links rápidos
- Redes sociais
- Política de privacidade
- Aviso legal

## 📂 Estrutura de Ficheiros

```
CBES-Maiorga/
├── index.html              # Página principal
├── css/
│   ├── style.css          # Estilos principais
│   └── theme.css          # Temas adicionais (se necessário)
├── js/
│   ├── main.js            # JavaScript principal
│   └── map-config.js      # Configurações do mapa (se necessário)
├── images/
│   ├── logo.svg           # Logo da instituição
│   ├── favicon.svg        # Favicon
│   ├── bg-*.jpg          # Imagens de fundo
│   └── brand/             # Assets de branding
├── server.py              # Servidor local para testes
├── admin.html             # Painel administrativo (opcional)
└── README.md              # Este ficheiro
```

## 🚀 Como Usar

### Localmente (Desenvolvimento)

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/martimsousa124/CBES-Maiorga.git
   cd CBES-Maiorga
   ```

2. **Iniciar o servidor local:**
   ```bash
   python server.py
   ```

3. **Abrir no navegador:**
   ```
   http://localhost:5000
   ```

### Deploy Online

O site pode ser hospedado em qualquer servidor web. Sugestões:

- **GitHub Pages** (gratuito)
- **Netlify** (gratuito com SSL)
- **Vercel** (gratuito)
- **Servidor próprio** (Apache, Nginx)

## 📝 Customização

### Cores Personalizadas

Editar `css/style.css`, secção `:root`:

```css
:root {
    --primary: #1a3a52;        /* Azul escuro */
    --secondary: #e8743b;      /* Laranja */
    --success: #4CAF50;        /* Verde */
    /* ... outras cores ... */
}
```

### Conteúdo

Todos os textos e informações podem ser editados diretamente no `index.html`.

### Documentos

Para adicionar documentos para download:

1. Adicionar o ficheiro PDF à pasta `documents/` (criar se não existir)
2. Adicionar um novo item na secção de documentos do `index.html`
3. Atualizar o `data-category` conforme necessário

## 🔧 Funcionalidades JavaScript

- **Menu Mobile**: Navegação responsiva com hamburger menu
- **Filtro de Documentos**: Filtrar documentos por categoria
- **Formulário de Contacto**: Validação de formulário
- **Smooth Scroll**: Navegação suave
- **Notificações**: Mensagens de feedback ao utilizador

## ♿ Acessibilidade

- Semântica HTML5 correta
- Atributos ARIA apropriados
- Contraste de cores adequado
- Navegação por teclado funcional
- Suporte a leitores de ecrã

## 📱 Responsividade

Breakpoints utilizados:

- **Mobile**: até 768px
- **Tablet**: 768px a 1024px
- **Desktop**: acima de 1024px

## 🔍 SEO

- Meta tags otimizadas
- Estrutura semântica
- Favicon configurado
- URLs amigáveis
- Descrição de páginas

## 📊 Performance

- Sem frameworks externos
- Carregamento otimizado
- CSS minificável
- Lazy loading de imagens (implementado no JS)

## 🛠️ Manutenção

### Adicionar Nova Seção

1. Editar `index.html` para adicionar a seção HTML
2. Adicionar estilos correspondentes em `css/style.css`
3. Se necessário, adicionar interatividade em `js/main.js`

### Atualizar Documentos

1. Adicionar ficheiro PDF
2. Atualizar a lista de documentos no HTML
3. Garantir que o `data-category` está correto

## 📞 Contacto

Para questões sobre o website:
- Email: info@cbesmaiorga.pt
- Telefone: (+351) 231 234 567

## 📄 Licença

© 2024 Centro de Bem-Estar Social de Maiorga. Todos os direitos reservados.

## 🤝 Contribuições

Para sugestões de melhorias ou correções, contacte a Direção.

---

**Última atualização**: Dezembro 2024
**Versão**: 1.0.0
