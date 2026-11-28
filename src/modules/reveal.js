import { $$ } from '../utils.js';

export function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const sib = [...e.target.parentElement.children].filter(c => c.classList.contains('rv'));
      const dl = Math.max(0, sib.indexOf(e.target)) * 110;
      e.target.style.transitionDelay = dl + 'ms';
      e.target.classList.add('in');
      const t = e.target;
      setTimeout(() => { t.style.transitionDelay = '' }, dl + 1300);
      io.unobserve(e.target);
    }
  }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
}
