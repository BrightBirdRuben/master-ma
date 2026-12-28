(() => {
  const track = detail => document.dispatchEvent(new CustomEvent('masterma:valuation',{detail}));
  const cases = document.querySelectorAll('.cases22 details');
  cases.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    cases.forEach(other => { if (other !== item) other.open = false; });
    track('vraag_' + item.dataset.case);
    if (item.getBoundingClientRect().top < 95) item.scrollIntoView({block:'start'});
  }));
  document.querySelector('main.val').addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    const route = link.getAttribute('href');
    const action = {
      'verkopen.html':'verkoop','verkopen.html#eigen-koper':'eigen_koper',
      'overnamebod-ontvangen.html':'deal_check','bedrijfswaarde-verhogen.html':'master_value',
      'contact.html#tarief-waarde':'bedrijfswaardering','contact.html#tarief-exit':'exit_scan',
      'contact.html?topic=waarde':'waardering'
    }[route];
    if (action) track(action);
    else if (link.closest('[data-case]') && route.startsWith('contact.html')) track('contact_' + link.closest('[data-case]').dataset.case);
  });
})();
