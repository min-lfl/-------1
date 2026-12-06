const dialog = document.querySelector('#image-dialog');
const fullImage = document.querySelector('#full-image');
const caption = document.querySelector('#image-caption');
let lastTrigger;
document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
    event.preventDefault();
    lastTrigger = link;
    fullImage.src = link.href;
    fullImage.alt = link.dataset.caption;
    caption.textContent = link.dataset.caption;
    document.querySelector('#open-original').href = link.href;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastTrigger?.focus({ preventScroll: true });
});
