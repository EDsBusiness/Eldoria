import { $, $$ } from '../utils.js';

export function initNavigation() {
  const bar = $('#bar'), pbar = $('#pbar'), hbg = $('#hbg'), mm = $('#mmenu'), burger = $('#burger');
  const secs = [...$$('main section')], links = [...$$('#menu a')], ind = $('#ind'), menu = $('#menu');
  let lastY = 0, curId = '';
  const active = () => links.find(a => a.classList.contains('on'));
  const moveInd = a => {
    if (!a) { ind.style.opacity = 0; return }
    ind.style.opacity = 1;
    ind.style.width = a.offsetWidth + 'px';
    ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  links.forEach(a => a.addEventListener('mouseenter', () => moveInd(a)));
  menu.addEventListener('mouseleave', () => moveInd(active()));
  addEventListener('resize', () => moveInd(active()));
  addEventListener('scroll', () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.classList.toggle('solid', y > 60);
    bar.classList.toggle('hide', y > lastY && y > 240 && !mm.classList.contains('open'));
    lastY = y;
    pbar.style.width = (y / h * 100) + '%';
    if (y < innerHeight * 1.3) hbg.style.transform = `translateY(${y * .25}px) scale(1.05)`;
    let id = '';
    secs.forEach(s => { if (y >= s.offsetTop - 320) id = s.id });
    if (id !== curId) {
      curId = id;
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
      moveInd(active());
    }
  }, { passive: true });
  burger.addEventListener('click', () => {
    const o = mm.classList.toggle('open');
    burger.classList.toggle('open', o);
    burger.style.position = 'relative';
    burger.style.zIndex = 90;
    document.body.style.overflow = o ? 'hidden' : '';
  });
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => {
    mm.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  }));
}
