import { $ } from '../utils.js';

export function initVideo() {
  const hvid = $('#hvid');
  hvid.muted = true;
  hvid.defaultMuted = true;
  hvid.setAttribute('muted', '');
  hvid.setAttribute('playsinline', '');
  hvid.setAttribute('webkit-playsinline', '');
  let heroVisible = true;
  const tryPlay = () => {
    if (!hvid.paused) return;
    const r = hvid.play();
    if (r && r.catch) r.catch(() => {});
  };
  ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough', 'suspend', 'stalled'].forEach(ev => hvid.addEventListener(ev, tryPlay));
  tryPlay();
  new IntersectionObserver(es => es.forEach(e => {
    heroVisible = e.isIntersecting;
    if (heroVisible) { tryPlay() } else { hvid.pause() }
  }), { threshold: 0 }).observe($('#hero'));
  ['touchend', 'pointerup', 'click', 'keydown', 'wheel'].forEach(ev => document.addEventListener(ev, () => { if (heroVisible) tryPlay() }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && heroVisible) tryPlay() });
  addEventListener('pageshow', () => { if (heroVisible) tryPlay() });
  return { play: tryPlay };
}
