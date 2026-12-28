{
  const nav = document.querySelector('nav'), menu = document.querySelector('.menu');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Zapri' : 'Meni';
  });

  // Drsnik na naslovnici: levo kroj, desno končana obleka
  const cmp = document.querySelector('.cmp');
  if (cmp) {
    const range = cmp.querySelector('input');
    range.addEventListener('input', () => cmp.style.setProperty('--x', range.value + '%'));
  }

  // Označi današnji dan v urniku (po slovenskem času)
  const day = new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'Europe/Ljubljana' }).format(new Date());
  document.querySelector(`.hours [data-day="${day}"]`)?.classList.add('now');
}
