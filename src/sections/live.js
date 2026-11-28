import { A } from '../utils.js';
export default ()=>`<section id="game" class="sec">
  <div class="wrap">
    <div class="s-head rv">
      <h2>The game, live.</h2>
      <p>Real numbers pulled straight from the Roblox experience, updated as the world of Zeramon Adventures grows.</p>
    </div>
    <div class="glass tilt gp rv" id="gp">
      <div class="gi z2">
        <div class="box"><img id="gameIconImg" src="${A('assets/images/zeramon-logo.png')}" alt="Zeramon logo"></div>
        <b id="gameNameText">Zeramon</b>
        <em>Servers online</em>
      </div>
      <div class="stats z1">
        <div class="glass tilt st"><div class="n z1" data-stat="visits" data-count="12400000" data-suffix="+">0</div><div class="l z1">Total visits</div></div>
        <div class="glass tilt st"><div class="n z1" data-stat="playing" data-count="3218">0</div><div class="l z1">Active players</div></div>
        <div class="glass tilt st"><div class="n z1" data-stat="likes" data-count="541000" data-suffix="+">0</div><div class="l z1">Likes</div></div>
      </div>
    </div>
  </div>
</section>`;
