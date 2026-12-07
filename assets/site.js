(function () {
  var secoes = Array.prototype.slice.call(document.querySelectorAll('.pagina'));
  var links = Array.prototype.slice.call(document.querySelectorAll('#menu a'));
  var botao = document.querySelector('.menu-botao');

  function fecharMenu() {
    document.body.classList.remove('menu-aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
  }

  function marcar(id) {
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  botao.addEventListener('click', function () {
    var aberto = document.body.classList.toggle('menu-aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  links.forEach(function (a) { a.addEventListener('click', fecharMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  // Destaca no menu a seção que está no meio da tela
  function atualizar() {
    var meio = window.innerHeight / 2;
    var atual = secoes[0];
    secoes.forEach(function (s) { if (s.getBoundingClientRect().top <= meio) atual = s; });
    marcar(atual.id);
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();
