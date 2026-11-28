import { $, $$ } from '../utils.js';
import { PLACE_ID, STATS_WORKER_URL } from '../config.js';

const setFinal = el => {
  el.dataset.final = Number(el.dataset.count).toLocaleString('en-US') + (el.dataset.suffix || '');
};

async function loadLiveStats() {
  if (!PLACE_ID || PLACE_ID === '0000000000') return;
  try {
    const res = await fetch(`${STATS_WORKER_URL}/?placeId=${PLACE_ID}`);
    if (!res.ok) throw new Error('worker responded with ' + res.status);
    const d = await res.json();
    if (d.error) throw new Error(d.error);
    if (d.name) $('#gameNameText').textContent = d.name;
    if (d.iconUrl) {
      const i = $('#gameIconImg');
      i.src = d.iconUrl;
      i.style.objectFit = 'cover';
      i.style.width = i.style.height = '100%';
    }
    const m = { visits: d.visits, playing: d.playing, likes: d.likes };
    $$('.n[data-stat]').forEach(el => {
      const v = m[el.dataset.stat];
      if (v != null) { el.dataset.count = Math.floor(v); el.dataset.suffix = ''; setFinal(el) }
    });
  } catch (e) {
    console.warn('Live stats unavailable, showing fallback numbers:', e.message);
  }
}

export function initStats() {
  $$('.n').forEach(setFinal);
  loadLiveStats();
  let counted = false;
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !counted) {
      counted = true;
      $$('.n').forEach(el => {
        const t = parseInt(el.dataset.count, 10), sf = el.dataset.suffix || '', t0 = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - t0) / 2200), v = Math.floor((1 - Math.pow(1 - k, 4)) * t);
          el.textContent = v.toLocaleString('en-US') + (k < 1 ? '' : sf);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      cio.disconnect();
    }
  }), { threshold: .4 });
  cio.observe($('#gp'));
}
