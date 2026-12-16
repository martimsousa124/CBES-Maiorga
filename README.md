# CBES Maiorga — website

Website do Centro de Bem-Estar Social de Maiorga (IPSS), a publicar em www.cbesmaiorga.pt.
Feito só com HTML, CSS e JavaScript, sem frameworks nem passos de compilação.

## Estrutura

```
index.html                página inicial
instituicao.html          história, missão, visão, valores e instalações
respostas-sociais.html    resumo das respostas sociais
creche.html, pre-escolar.html, catl.html, apoio-domiciliario.html
orgaos-sociais.html
documentos.html           documentos com visualizador e download
contactos.html            contactos e formulário
privacidade.html, cookies.html
css/style.css
js/script.js              menu, visualizador de PDF e formulário
img/                      logótipo, favicon e fotografias
docs/                     PDFs publicados
```

Para publicar, basta enviar o conteúdo do repositório para o alojamento (sem a pasta `.git`).

## Ver localmente

Abrir `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8000
```

## Manutenção

- **Menu e rodapé:** estão repetidos em todas as páginas. Uma alteração ao menu ou ao rodapé tem de ser feita em todos os ficheiros `.html`.
- **Adicionar um documento:** colocar o PDF na subpasta certa de `docs/`, com um nome sem espaços nem acentos (ex.: `relatorio-contas-2025.pdf`), e copiar uma linha `<li>` da lista correspondente em `documentos.html`, mudando o título e o caminho. O atributo `data-ver-pdf` faz o botão Ver abrir o visualizador.
- **Relatórios e Contas:** pela lei e pelos estatutos (art. 31.º), as contas do exercício têm de ser publicadas no site até 31 de maio do ano seguinte. Os ficheiros vão para `docs/relatorios/`.
- **Formulário de contacto:** está em espera. Quando houver serviço de envio (por exemplo Formspree), colocar o URL no atributo `data-endpoint` do `<form id="form-contacto">` em `contactos.html` e indicar o prestador na Política de Privacidade.
- **Cookies:** o site não usa cookies. Se forem acrescentadas estatísticas, mapas ou vídeos incorporados, é preciso atualizar `cookies.html` e pedir consentimento antes de os carregar.

## Contacto da instituição

Rua da Ribeira, n.º 10, 2460-568 Maiorga · 262 581 275 · cbes.maiorga@gmail.com
