import { $ } from '../utils.js';

const messages = ['Waking up the wild Zeramons', 'Exploring the regions', 'Preparing the battle arena', 'Ready to catch them all'];

export function initLoader(onDone) {
  const lpct = $('#lpct'), lring = $('#lring'), lmsg = $('#lmsg'), lfx = $('#lfx');
  for (let i = 0; i < 22; i++) {
    const d = document.createElement('i'), z = 3 + Math.random() * 4;
    d.style.left = (Math.random() * 100) + '%';
    d.style.width = d.style.height = z + 'px';
    d.style.animationDuration = (6 + Math.random() * 7) + 's';
    d.style.animationDelay = (-Math.random() * 10) + 's';
    lfx.appendChild(d);
  }
  let p = 0, pageLoaded = document.readyState === 'complete', minTime = false, idx = 0, finished = false, prev = performance.now();
  addEventListener('load', () => { pageLoaded = true });
  setTimeout(() => { minTime = true }, 2200);
  setTimeout(() => { pageLoaded = true; minTime = true }, 9000);
  const setMsg = i => {
    if (i === idx) return;
    idx = i;
    lmsg.classList.add('sw');
    setTimeout(() => { lmsg.textContent = messages[i]; lmsg.classList.remove('sw') }, 300);
  };
  const start = () => {
    $('#loader').classList.add('done');
    document.body.classList.add('go');
    setTimeout(() => { $('#loader').style.display = 'none' }, 1300);
    onDone();
  };
  const frame = now => {
    const dt = Math.min(.1, (now - prev) / 1000);
    prev = now;
    const cap = (pageLoaded && minTime) ? 100 : 90;
    p = Math.min(cap, p + (cap - p) * (1 - Math.exp(-dt * 2.2)) + dt * 5);
    if (p >= 99.6) p = 100;
    lpct.textContent = Math.floor(p);
    lring.style.strokeDashoffset = (553 * (1 - p / 100)).toFixed(1);
    setMsg(p < 30 ? 0 : p < 60 ? 1 : p < 90 ? 2 : 3);
    if (p >= 100) {
      if (!finished) { finished = true; setTimeout(start, 500) }
      return;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
