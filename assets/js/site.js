// Phone menu and "Beers" dropdown
function toggle(button, box) {
  button.addEventListener('click', () => {
    const open = box.classList.toggle('open');
    button.setAttribute('aria-expanded', open);
  });
}
toggle(document.querySelector('.menu-button'), document.getElementById('site-nav'));
document.querySelectorAll('.dropdown').forEach(d => toggle(d.querySelector('button'), d));
document.addEventListener('click', e => {
  document.querySelectorAll('.dropdown.open').forEach(d => {
    if (!d.contains(e.target)) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', false); }
  });
});

// Slideshow arrows (you can also swipe)
document.querySelectorAll('.slideshow').forEach(show => {
  const slides = show.querySelector('.slides');
  const go = step => {
    const width = slides.clientWidth, last = slides.children.length - 1;
    let n = Math.round(slides.scrollLeft / width) + step;
    if (n < 0) n = last; else if (n > last) n = 0;
    slides.scrollTo({ left: n * width, behavior: 'smooth' });
  };
  show.querySelector('.prev').addEventListener('click', () => go(-1));
  show.querySelector('.next').addEventListener('click', () => go(1));
});
