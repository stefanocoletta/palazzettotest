(() => {
 const words = {
  it: ['Mostra tutte le foto', 'Mostra meno', 'La dimora e il borgo', 'Gli spazi comuni'],
  en: ['View all photos', 'Show fewer', 'The house and village', 'Shared spaces'],
  fr: ['Voir toutes les photos', 'Afficher moins', 'La maison et le village', 'Les espaces communs'],
  es: ['Ver todas las fotos', 'Mostrar menos', 'La casa y el pueblo', 'Los espacios comunes'],
  de: ['Alle Fotos ansehen', 'Weniger anzeigen', 'Das Haus und das Dorf', 'Gemeinschaftsräume']
 };
 const galleries = [...document.querySelectorAll('[data-complete-gallery]')];
 galleries.forEach(gallery => {
  const photos = [...gallery.querySelectorAll('figure')];
  const initial = ['mappamondo', 'belvedere'].includes(gallery.dataset.completeGallery) ? 5 : 6;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'button dark gallery-more';
  button.setAttribute('aria-controls', gallery.id); button.setAttribute('aria-expanded', 'false');
  gallery.append(button);
  button.addEventListener('click', () => {
   const expanded = button.getAttribute('aria-expanded') !== 'true';
   button.setAttribute('aria-expanded', String(expanded));
   photos.forEach((photo, i) => { photo.hidden = !expanded && i >= initial; });
   if (!expanded) gallery.scrollIntoView({block:'start', behavior:'instant'});
   update();
  });
  photos.forEach((photo,i) => { photo.hidden = i >= initial; });
 });
 function update() {
  const w = words[document.documentElement.lang.slice(0,2)] || words.it;
  galleries.forEach(g => {
   const b = g.querySelector('.gallery-more');
   b.textContent = b.getAttribute('aria-expanded') === 'true' ? w[1] : `${w[0]} (${g.querySelectorAll('figure').length})`;
  });
  document.querySelectorAll('[data-photo-label]').forEach(label => {
   const k = label.dataset.photoLabel;
   label.textContent = k === 'dimora' ? w[2] : k === 'common' ? w[3] : k === 'mappamondo' ? 'Stanza del Mappamondo' : 'Stanza del Belvedere Farnese';
   const image = label.closest('figure').querySelector('img');
   image.alt = label.textContent;
   image.setAttribute('aria-label', `${label.textContent} · ${label.closest('figure').querySelector('.photo-number').textContent}. ${window.palazzettoI18n?.translate('Apri fotografia a schermo intero') || 'Apri fotografia a schermo intero'}`);
  });
 }
 window.addEventListener('palazzetto:language',update); update();
})();
