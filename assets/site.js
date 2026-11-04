(function () {
  var paginas = Array.prototype.slice.call(document.querySelectorAll('.pagina'));
  var links = Array.prototype.slice.call(document.querySelectorAll('#menu a'));
  var botao = document.querySelector('.menu-botao');

  function fecharMenu() {
    document.body.classList.remove('menu-aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
  }

  function mostrar() {
    var id = location.hash.slice(1);
    var atual = paginas.filter(function (p) { return p.id === id; })[0] || paginas[0];
    paginas.forEach(function (p) { p.hidden = p !== atual; });
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + atual.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = atual.dataset.titulo;
    fecharMenu();
    window.scrollTo(0, 0);
  }

  botao.addEventListener('click', function () {
    var aberto = document.body.classList.toggle('menu-aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  links.forEach(function (a) { a.addEventListener('click', fecharMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  window.addEventListener('hashchange', mostrar);
  mostrar();
})();
