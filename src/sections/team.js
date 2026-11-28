import { A } from '../utils.js';
import { team } from '../data/content.js';

const card = m => `<div class="glass tilt mc"><div class="av z2"><img src="${A(m.img)}" alt="${m.alt}"></div><div class="nm z1">${m.name}</div><div class="jb z1">${m.role}</div></div>`;

export default () => `<section id="team" class="sec">
  <div class="wrap">
    <div class="s-head rv">
      <h2>Meet the team.</h2>
      <p>The people building, running and growing Zeramon Adventures every day.</p>
    </div>

    <div class="tb rv">
      <div class="glass tilt owner">
        <div class="av z2"><img src="${A(team.owner.img)}" alt="${team.owner.alt}"></div>
        <div class="z1">
          <div class="nm">${team.owner.name}</div>
          <div class="jb">${team.owner.role}</div>
        </div>
      </div>
    </div>

    <div class="tb rv">
      <div class="tl">Developers</div>
      <div class="tg">${team.developers.map(card).join('')}</div>
    </div>

    <div class="tb rv">
      <div class="tl">Staff</div>
      <div class="tg staff">${team.staff.map(card).join('')}</div>
    </div>
  </div>
</section>`;
