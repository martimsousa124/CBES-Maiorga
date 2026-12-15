# 🚀 Guia de Deploy - CBES Maiorga Landing Page

## ✅ Trabalho Realizado

A landing page institucional foi totalmente desenvolvida e está **pronta para publicação**. Todas as alterações foram feitas localmente e commitadas para git.

## 📦 O que foi criado/atualizado:

### ✨ Ficheiros Principais
- ✅ **index.html** - Landing page completa com 6 seções
- ✅ **css/style.css** - Stylesheet moderno e responsivo
- ✅ **js/main.js** - Interatividade (menu mobile, filtros, formulário)
- ✅ **README.md** - Documentação completa

### 📋 Seções Implementadas

1. **Navegação Sticky** - Menu responsivo com hamburger mobile
2. **Hero Section** - Apresentação principal com CTA
3. **Sobre Nós** - História, órgãos sociais e estatísticas
4. **Respostas Sociais** - 6 cards com serviços principais
5. **Transparência** - Documentos filtráveis por categoria
6. **Contactos** - Formulário + dados de contacto
7. **Footer** - Links, redes sociais, informação legal

## 🔧 Funcionalidades Implementadas

- ✅ Responsivo (Mobile First)
- ✅ Menu hamburger para mobile
- ✅ Filtro de documentos por categoria
- ✅ Formulário de contacto com validação
- ✅ Smooth scroll entre secções
- ✅ Notificações de feedback
- ✅ Design moderno com cores institucionais (azul + laranja)
- ✅ SEO otimizado
- ✅ Acessibilidade (WCAG)
- ✅ Performance (sem frameworks externos)

## 📤 Como fazer Push para GitHub

Como o GitHub removeu suporte a password authentication, precisa de usar um de dois métodos:

### **Opção 1: Personal Access Token (Recomendado)**

1. Vá para: https://github.com/settings/tokens
2. Clique em "Generate new token" (clássico)
3. Dê um nome (ex: "CBES-Push")
4. Marque: `repo`, `workflow`, `delete_repo`
5. Clique "Generate token"
6. **Copie o token** (não conseguirá ver novamente)
7. No terminal, execute:
   ```bash
   cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga
   git push origin main
   ```
8. Quando pedir credentials:
   - **Username**: martimsousa124
   - **Password**: Cole o token aqui

### **Opção 2: SSH (Alternativa)**

1. Se ainda não tem SSH keys, crie:
   ```bash
   ssh-keygen -t ed25519 -C "martimmsousa@gmail.com"
   ```

2. Adicione a chave pública ao GitHub:
   https://github.com/settings/keys

3. Configure o remote para SSH:
   ```bash
   cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga
   git remote set-url origin git@github.com:martimsousa124/CBES-Maiorga.git
   git push origin main
   ```

## 📝 Commits Realizados

```bash
f87d820 Novo website institucional - Landing page em HTML/CSS/JS
```

**Alterações:**
- 1758 linhas adicionadas
- 3381 linhas removidas
- 12 ficheiros modificados/removidos

## 🌐 Próximas Etapas

### 1. **Fazer Push para GitHub** (use uma das opções acima)
   ```bash
   git push origin main
   ```

### 2. **Habilitar GitHub Pages** (optional, para publicação automática)
   - Vá para: https://github.com/martimsousa124/CBES-Maiorga/settings/pages
   - Selecione "Deploy from a branch"
   - Branch: `main`, Folder: `/ (root)`
   - O site será publicado em: `https://martimsousa124.github.io/CBES-Maiorga/`

### 3. **Hosting Alternativo** (se preferir domínio próprio)

**Opção A: Netlify (Recomendado)**
- Vá para: https://app.netlify.com
- "New site from Git"
- Selecione GitHub
- Autorize e escolha o repositório
- Clique "Deploy"
- Acesso em `https://cbes-maiorga.netlify.app` (ou domínio customizado)

**Opção B: Vercel**
- Vá para: https://vercel.com
- "New Project"
- Importe do GitHub
- Clique "Deploy"

**Opção C: Servidor Próprio**
```bash
# Copie os ficheiros para o servidor:
scp -r . seu-usuario@seu-servidor:/var/www/cbes-maiorga

# Ou com seu servidor web:
# Apache: coloque em /var/www/html/
# Nginx: coloque em /usr/share/nginx/html/
```

## 📱 Testar Localmente

```bash
cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga
python3 -m http.server 5000
# Acesso: http://localhost:5000
```

## 🎨 Customizações Futuras

Todos os ficheiros estão bem documentados e organizados. Para futuras alterações:

1. **Cores**: Editar `:root` em `css/style.css`
2. **Textos**: Editar diretamente em `index.html`
3. **Documentos**: Adicionar à secção `#documentos`
4. **Funcionalidades**: Expandir `js/main.js`

## 📊 Checklist de Requisitos (Segurança Social)

- ✅ Página Inicial - Implementada
- ✅ Sobre Nós (História/Órgãos Sociais) - Implementada
- ✅ Respostas Sociais/Valências - 6 serviços implementados
- ✅ Contactos - Formulário + dados
- ✅ Área Documental/Transparência - Documentos filtráveis
- ✅ Design profissional - Implementado
- ✅ Responsividade - Totalmente responsivo
- ✅ Velocidade - Sem frameworks, otimizado

## 🔗 Links Úteis

- 📚 Repositório: https://github.com/martimsousa124/CBES-Maiorga
- 🔑 GitHub Tokens: https://github.com/settings/tokens
- 🔐 SSH Keys: https://github.com/settings/keys
- 🌐 GitHub Pages Docs: https://docs.github.com/en/pages
- 📦 Netlify Deploy: https://docs.netlify.com/github-integration/overview

## 💡 Dicas

- O site está totalmente funcional mas sem dados reais (use placeholders conforme necessário)
- Pode adicionar imagens na pasta `images/`
- O formulário de contacto atualmente só valida localmente (configure backend conforme necessário)
- Recomendo usar Netlify ou Vercel para melhor performance

---

**Data**: Dezembro 2024
**Status**: ✅ Pronto para Deploy
**Próximo Passo**: Fazer push para GitHub e escolher hosting

Qualquer dúvida, consulte o README.md ou personalize conforme necessário!
