import { $, $$, L } from '../utils.js';

export function initTilt() {
  const allGlass = [...$$('.tilt')];
  const tilts = allGlass.filter(el => !el.parentElement.closest('.tilt')).map(el => ({ el, tx: 0, ty: 0, cx: 0, cy: 0, px: 0, py: 0 }));
  allGlass.forEach(el => {
    el.addEventListener('mousemove', e => {
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
    });
  });
  tilts.forEach(s => {
    s.el.addEventListener('mousemove', e => {
      const b = s.el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      s.tx = (x - .5) * 10;
      s.ty = (y - .5) * -10;
    });
    s.el.addEventListener('mouseleave', () => { s.tx = 0; s.ty = 0 });
  });

  const stage = $('#stage'), sc3 = $('#sc3');
  const sg = { tx: 0, ty: 0, cx: 0, cy: 0 };
  stage.addEventListener('mousemove', e => {
    const b = stage.getBoundingClientRect();
    sg.tx = ((e.clientX - b.left) / b.width - .5) * 26;
    sg.ty = ((e.clientY - b.top) / b.height - .5) * -22;
  });
  stage.addEventListener('mouseleave', () => { sg.tx = 0; sg.ty = 0 });

  const mags = [...$$('.mag')].map(el => ({ el, tx: 0, ty: 0, cx: 0, cy: 0 }));
  mags.forEach(s => {
    s.el.addEventListener('mousemove', e => {
      const b = s.el.getBoundingClientRect();
      s.tx = (e.clientX - b.left - b.width / 2) * .2;
      s.ty = (e.clientY - b.top - b.height / 2) * .3;
    });
    s.el.addEventListener('mouseleave', () => { s.tx = 0; s.ty = 0 });
  });

  const glow = $('#glow');
  const gm = { tx: innerWidth / 2, ty: innerHeight / 2, cx: innerWidth / 2, cy: innerHeight / 2 };
  addEventListener('mousemove', e => { gm.tx = e.clientX; gm.ty = e.clientY });

  const frame = () => {
    tilts.forEach(s => {
      s.cx = L(s.cx, s.tx, .12);
      s.cy = L(s.cy, s.ty, .12);
      if (Math.abs(s.cx - s.tx) < .004) s.cx = s.tx;
      if (Math.abs(s.cy - s.ty) < .004) s.cy = s.ty;
      if (s.cx !== s.px || s.cy !== s.py) {
        s.px = s.cx;
        s.py = s.cy;
        s.el.style.setProperty('--ry', s.cx.toFixed(2) + 'deg');
        s.el.style.setProperty('--rx', s.cy.toFixed(2) + 'deg');
      }
    });
    sg.cx = L(sg.cx, sg.tx, .08);
    sg.cy = L(sg.cy, sg.ty, .08);
    sc3.style.setProperty('--ry', sg.cx.toFixed(2) + 'deg');
    sc3.style.setProperty('--rx', sg.cy.toFixed(2) + 'deg');
    mags.forEach(s => {
      s.cx = L(s.cx, s.tx, .15);
      s.cy = L(s.cy, s.ty, .15);
      s.el.style.translate = `${s.cx.toFixed(2)}px ${s.cy.toFixed(2)}px`;
    });
    gm.cx = L(gm.cx, gm.tx, .07);
    gm.cy = L(gm.cy, gm.ty, .07);
    glow.style.transform = `translate(${gm.cx - 260}px,${gm.cy - 260}px)`;
    requestAnimationFrame(frame);
  };
  frame();
}
