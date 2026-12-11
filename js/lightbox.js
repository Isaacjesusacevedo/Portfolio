/* Lightbox accesible con <dialog> nativo.
   - Abre con click/Enter/Espacio en cualquier .lb-trigger
   - ESC cierra (nativo), Tab queda dentro del diálogo (showModal)
   - Flechas ← → navegan dentro del mismo grupo (data-group)
   - Al cerrar, el foco vuelve al disparador */
(() => {
  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector('.lightbox-stage img');
  const caption = dialog.querySelector('.lightbox-caption');
  const btnPrev = dialog.querySelector('[data-lb="prev"]');
  const btnNext = dialog.querySelector('[data-lb="next"]');
  const btnClose = dialog.querySelector('[data-lb="close"]');
  let group = [];
  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + group.length) % group.length;
    const t = group[index];
    const thumb = t.querySelector('img');
    img.src = t.dataset.full || thumb.src;
    img.alt = thumb.alt;
    caption.innerHTML = '';
    const title = document.createElement('strong');
    title.textContent = t.dataset.title || '';
    const of = document.documentElement.lang.startsWith('en') ? 'of' : 'de';
    caption.append(title, document.createTextNode(` ${index + 1} ${of} ${group.length}`));
    const multiple = group.length > 1;
    btnPrev.hidden = !multiple;
    btnNext.hidden = !multiple;
  }

  document.querySelectorAll('.lb-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      opener = trigger;
      group = Array.from(document.querySelectorAll(`.lb-trigger[data-group="${trigger.dataset.group}"]`));
      show(group.indexOf(trigger));
      dialog.showModal();
      btnClose.focus();
    });
  });

  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  btnClose.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && group.length > 1) { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight' && group.length > 1) { e.preventDefault(); show(index + 1); }
  });

  // Click en el fondo (fuera del contenido) cierra
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  dialog.addEventListener('close', () => {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
