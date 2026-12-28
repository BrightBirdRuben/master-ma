(() => {
  const selector = document.querySelector('.switch21');
  function choose(route) {
    document.querySelectorAll('[data-plan]').forEach(panel => panel.hidden = panel.dataset.plan !== route);
    selector.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.route === route)));
    document.querySelectorAll('[data-talk]').forEach(link => {
      link.href = 'contact.html?topic=' + route;
      link.textContent = route === 'eigen-koper' ? 'Bespreek uw verkoop met eigen koper' : 'Bespreek uw verkooptraject';
    });
  }
  choose(location.hash === '#eigen-koper' ? 'eigen-koper' : 'verkopen');
  selector.hidden = false;
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-route],.own21');
    if(target) choose(target.dataset.route || 'eigen-koper');
  });
})();
