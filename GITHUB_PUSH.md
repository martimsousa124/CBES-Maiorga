# 📤 Como Fazer Push para GitHub

## ⚠️ Problema: GitHub removeu suporte a senha

O GitHub deixou de aceitar senhas para operações Git. Agora precisa usar:
- **Personal Access Token** (mais fácil)
- **SSH keys** (mais seguro)

---

## ✅ Opção 1: Personal Access Token (Recomendado)

### Passo 1: Criar um Token

1. Vá para: **https://github.com/settings/tokens**
2. Clique em **"Generate new token"** → **"Tokens (classic)"**
3. Preencha:
   - **Note**: `CBES-Push` (ou qualquer nome)
   - **Expiration**: `No expiration` (ou escolha um período)
   - **Scopes**: Marque:
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (Update GitHub Action workflows)
4. Clique **"Generate token"**
5. **COPIE O TOKEN** (não conseguirá ver novamente!)

### Passo 2: Fazer Push

```bash
cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga
git push origin main
```

Quando pedir:
- **Username**: `martimsousa124`
- **Password**: Cole o token aqui

### Pronto! 🎉

Se tudo correr bem, verá:
```
Enumerating objects: ...
Counting objects: ...
Compressing objects: ...
Writing objects: ...
remote: Resolving deltas: ...
To https://github.com/martimsousa124/CBES-Maiorga.git
   84aa62d..ed71ab8 main -> main
```

---

## 🔒 Opção 2: SSH Keys (Mais Seguro)

### Passo 1: Criar SSH Key (se não tiver)

```bash
ssh-keygen -t ed25519 -C "martimmsousa@gmail.com"
```

Pressione Enter para todas as perguntas (use defaults).

Será criada uma chave em: `~/.ssh/id_ed25519`

### Passo 2: Adicionar Chave ao GitHub

1. Vá para: **https://github.com/settings/keys**
2. Clique **"New SSH key"**
3. Cole o conteúdo de: `~/.ssh/id_ed25519.pub`
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
4. Clique **"Add SSH key"**

### Passo 3: Configurar Remote

```bash
cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga
git remote set-url origin git@github.com:martimsousa124/CBES-Maiorga.git
git push origin main
```

Deverá funcionar sem pedir password!

---

## ❌ Se Algo Correr Mal...

### Erro: "Authentication failed"

**Solução**: Use Personal Access Token (Opção 1)

### Erro: "Host key verification failed"

**Solução**: Digite `yes` quando pedir:
```
The authenticity of host 'github.com' can't be established...
Are you sure you want to continue connecting (yes/no)?
```

### Erro: "Permission denied (publickey)"

**Solução**: Verifique se a chave SSH está corretamente adicionada ao GitHub

---

## ✅ Verificar Status

Depois do push, verifique em:

**https://github.com/martimsousa124/CBES-Maiorga**

Deverá ver:
- ✅ 2 commits recentes
- ✅ Ficheiros: index.html, css/, js/, README.md, etc
- ✅ Branch: main

---

## 🌐 Próximo Passo: Publicar Online

Depois de fazer push com sucesso, escolha uma opção:

### GitHub Pages (Gratuito)
1. Vá para: **https://github.com/martimsousa124/CBES-Maiorga/settings**
2. Desça até **"Pages"**
3. Source: **"Deploy from a branch"**
4. Branch: **main**
5. Folder: **/ (root)**
6. Site disponível em: `https://martimsousa124.github.io/CBES-Maiorga/`

### Netlify (Recomendado)
1. Vá para: **https://app.netlify.com**
2. Clique **"New site from Git"**
3. Authorize GitHub
4. Escolha **CBES-Maiorga**
5. Clique **"Deploy"**
6. Site disponível em: `https://cbes-maiorga.netlify.app`

---

## 💡 Dicas

- Guarde o token num local seguro (ou regere quando necessário)
- SSH é mais seguro mas Personal Access Token é mais fácil
- Pode usar qualquer uma das opções - escolha a que preferir
- Se perder o token, pode criar outro novo

---

**Dúvidas? Consulte DEPLOY.md para mais opções de publicação!**
