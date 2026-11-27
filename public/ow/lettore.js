// Il lettore di YouTube viene caricato solo dopo il clic.
const pulsante = document.getElementById('suona');

pulsante.addEventListener('click', () => {
  const lettore = document.createElement('iframe');
  lettore.src = 'https://www.youtube-nocookie.com/embed/' + pulsante.dataset.video + '?autoplay=1&playsinline=1';
  lettore.title = document.title;
  lettore.allow = 'autoplay; encrypted-media';
  lettore.allowFullscreen = true;
  pulsante.replaceWith(lettore);
});
