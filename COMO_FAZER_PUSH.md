# 🚀 Como Fazer Push para GitHub

## Passo 1: Criar um Personal Access Token

1. Aceda a: **https://github.com/settings/tokens**
2. Clique em **"Generate new token"** (Classic)
3. Preencha:
   - **Note:** `CBES Maiorga Push`
   - **Expiration:** Escolha 90 dias ou mais
4. Selecione as permissões:
   - ☑️ `repo` (Full control of private repositories)
5. Clique em **"Generate token"**
6. **Copie o token** (não conseguirá ver novamente!)

## Passo 2: Autenticar no Git e Fazer Push

```bash
# Vá para a pasta do projeto
cd /Users/martimsousa/Documents/GitHub/CBES-Maiorga

# Faça push (será pedido o token)
git push origin main

# Quando pedir credenciais:
# Username: martimsousa124
# Password: [Cole o token aqui]
```

## Passo 3 (Alternativa): Usar SSH

Se preferir usar SSH (mais seguro e não precisa token):

```bash
# 1. Gere uma chave SSH (se não tiver)
ssh-keygen -t ed25519 -C "seu-email@example.com"

# 2. Adicione a chave pública ao GitHub
# Ir a: https://github.com/settings/keys
# Colar o conteúdo de ~/.ssh/id_ed25519.pub

# 3. Configure o repositório para usar SSH
git remote set-url origin git@github.com:martimsousa124/CBES-Maiorga.git

# 4. Faça push
git push origin main
```

## Verificar se o Push foi bem-sucedido

Aceda a: **https://github.com/martimsousa124/CBES-Maiorga**

Deve ver os ficheiros actualizados com a mensagem de commit.

## ⚠️ Importante

- **Não partilhe o seu token** com ninguém
- Se expuser o token, elimine-o imediatamente em https://github.com/settings/tokens
- O token é como uma senha para o GitHub

---

**Precisa de ajuda?**
Consulte: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token
