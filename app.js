// menu mobilne
const b = document.querySelector('.burger'), nav = document.getElementById('nav');
b.addEventListener('click', () => { const o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); b.setAttribute('aria-expanded', false); }));

// aktywna pozycja menu
const links = [...nav.querySelectorAll('a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(l => { const s = document.querySelector(l.getAttribute('href')); if (s) io.observe(s); });
const hero = document.querySelector('.hero');
new IntersectionObserver(es => { if (es[0].isIntersecting) links.forEach(l => l.classList.remove('on')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);

// galeria: palec, mysz, strzałki
document.querySelectorAll('[data-track]').forEach(t => {
  let x0 = 0, s0 = 0, down = false;
  t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; x0 = e.clientX; s0 = t.scrollLeft; });
  window.addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - x0; if (Math.abs(d) > 4) t.classList.add('drag'); t.scrollLeft = s0 - d; });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; t.classList.remove('drag'); });
  t.closest('section').querySelectorAll('.ar').forEach(a => a.addEventListener('click', () => {
    const c = t.firstElementChild; const step = c ? c.getBoundingClientRect().width + 20 : 300;
    t.scrollBy({ left: step * +a.dataset.dir, behavior: 'smooth' });
  }));
});

// formularz pokazowy
const f = document.getElementById('form');
if (f) f.addEventListener('submit', e => { e.preventDefault(); document.getElementById('form-msg').hidden = false; });

// mapa po przewinięciu
const m = document.getElementById('mapa');
if (m) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { m.innerHTML = '<iframe title="Mapa dojazdu" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + m.dataset.src + '"></iframe>'; o.disconnect(); } }, { rootMargin: '300px' }).observe(m);

// pasek kontaktu: dopiero gdy przyciski z pierwszego ekranu znikną
const p = document.querySelector('.pasek'), cta = document.querySelector('.hero .cta');
if (p && cta) new IntersectionObserver(es => p.classList.toggle('on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0)).observe(cta);
