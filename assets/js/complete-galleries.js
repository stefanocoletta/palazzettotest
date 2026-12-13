(() => {
 const words = {
  it: ['Mostra tutte le foto', 'Mostra meno', 'La dimora e il borgo', 'Gli spazi comuni'],
  en: ['View all photos', 'Show fewer', 'The house and village', 'Shared spaces'],
  fr: ['Voir toutes les photos', 'Afficher moins', 'La maison et le village', 'Les espaces communs'],
  es: ['Ver todas las fotos', 'Mostrar menos', 'La casa y el pueblo', 'Los espacios comunes'],
  de: ['Alle Fotos ansehen', 'Weniger anzeigen', 'Das Haus und das Dorf', 'Gemeinschaftsräume']
 };
 const galleries = [...document.querySelectorAll('[data-complete-gallery], .context-section .context-gallery')];
 galleries.forEach(gallery => {
  const photos = [...gallery.querySelectorAll('figure')];
  const initial = gallery.hasAttribute('data-complete-gallery') ? 4 : 3;
  gallery.dataset.compactPreview = '';
   photos.forEach((photo,i) => { photo.hidden = i >= initial; });
   const more = document.createElement('button');
   more.type = 'button'; more.className = 'room-photos-more';
   more.innerHTML = '<span class="room-photos-more__circle" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>';
   more.addEventListener('click', () => {
    document.querySelector('[data-photo-lightbox]').addEventListener('close', () => more.focus({preventScroll:true}), {once:true});
    photos[initial].querySelector('img').click();
   });
   photos[initial-1].classList.add('has-more-photos');
   photos[initial-1].append(more);
 });
 function update() {
  const w = words[document.documentElement.lang.slice(0,2)] || words.it;
  galleries.forEach(g => {
   g.querySelector('.room-photos-more').setAttribute('aria-label', `${w[0]} (${g.querySelectorAll('figure').length})`);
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
