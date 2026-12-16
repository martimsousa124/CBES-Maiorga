// CBES Maiorga

// Menu em ecrãs pequenos
(function () {
  var botao = document.querySelector('.botao-menu');
  var menu = document.getElementById('menu');
  if (!botao || !menu) return;

  function fechar() {
    menu.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
  }

  botao.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', fechar);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
  });
})();

// Formulário de contacto
// Enquanto não houver serviço de envio, o atributo data-endpoint fica vazio
// e o formulário mostra um aviso. Quando houver (ex.: Formspree), basta
// colocar o URL em data-endpoint no index.html.
(function () {
  var form = document.getElementById('form-contacto');
  if (!form) return;
  var aviso = document.getElementById('aviso-form');

  function mostrar(texto) {
    aviso.textContent = texto;
    aviso.classList.add('visivel');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var endpoint = form.getAttribute('data-endpoint');

    if (!endpoint) {
      mostrar('O formulário ainda não está ativo. Por favor contacte-nos por email (cbes.maiorga@gmail.com) ou por telefone (262 581 275).');
      return;
    }

    var botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;

    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error();
      form.reset();
      mostrar('Mensagem enviada. Obrigado pelo contacto, responderemos com a maior brevidade possível.');
    }).catch(function () {
      mostrar('Não foi possível enviar a mensagem. Tente novamente ou contacte-nos por email ou telefone.');
    }).finally(function () {
      botao.disabled = false;
    });
  });
})();

// Ano no rodapé
document.querySelectorAll('.ano').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
