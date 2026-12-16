# CBES Maiorga — website

Website do Centro de Bem-Estar Social de Maiorga (IPSS), a publicar em www.cbesmaiorga.pt.
Feito só com HTML, CSS e JavaScript, sem frameworks nem passos de compilação.

## Estrutura

Há duas versões no repositório, para escolher qual vai para produção:

```
/                 versão anterior (index.html, css/, js/, images/)
/novo/            nova versão, completa e independente
  index.html      página principal
  privacidade.html
  cookies.html
  css/style.css
  js/script.js
  img/            logótipo, favicon e fotografias
  docs/           PDFs publicados (estatutos, atas, planos, regulamentos, relatórios)
```

Para adotar a nova versão, basta copiar o conteúdo de `novo/` para a raiz do site.

## Ver localmente

Abrir `novo/index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8000 --directory novo
```

## Manutenção

- **Adicionar um documento:** colocar o PDF na subpasta certa de `novo/docs/`, com um nome sem espaços nem acentos (ex.: `relatorio-contas-2025.pdf`), e acrescentar uma linha `<li>` na lista correspondente da secção Documentos em `novo/index.html`.
- **Relatórios e Contas:** pela lei e pelos estatutos (art. 31.º), as contas do exercício têm de ser publicadas no site até 31 de maio do ano seguinte. Os ficheiros vão para `novo/docs/relatorios/`.
- **Formulário de contacto:** está em espera. Quando houver serviço de envio (por exemplo Formspree), colocar o URL no atributo `data-endpoint` do `<form id="form-contacto">` em `novo/index.html` e indicar o prestador na Política de Privacidade.
- **Cookies:** o site não usa cookies. Se forem acrescentadas estatísticas, mapas ou vídeos incorporados, é preciso atualizar `cookies.html` e pedir consentimento antes de os carregar.

## Contacto da instituição

Rua da Ribeira, n.º 10, 2460-568 Maiorga · 262 581 275 · cbes.maiorga@gmail.com
