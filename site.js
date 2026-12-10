// Mobile menu, Writing dropdown, simple image lightbox
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.folder-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.parentElement, open = f.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  });
  document.querySelectorAll('a.zoom').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var box = document.createElement('div');
      box.className = 'lightbox';
      var img = document.createElement('img');
      img.src = a.getAttribute('href');
      img.alt = (a.querySelector('img') || {}).alt || '';
      box.appendChild(img);
      box.addEventListener('click', function () { box.remove(); });
      document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape') { box.remove(); document.removeEventListener('keydown', esc); } });
      document.body.appendChild(box);
    });
  });
});
