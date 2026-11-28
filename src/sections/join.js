import {links,pills} from '../data/content.js';
export default ()=>`<section id="join">
  <div class="wrap">
    <div class="glass tilt jp rv">
      <span class="tag z1"><i></i>You can contribute</span>
      <h2 class="z2">Build Zeramon with us and get paid for it.</h2>
      <p class="z1">Developer, commission artist, or someone whose skills fit our game and who wants to leave a mark on it? Join our official developer hub on Discord.</p>
      <div class="pills z1">${pills.map(p=>`<span>${p}</span>`).join('')}</div>
      <a href="${links.devHub}" target="_blank" rel="noopener" class="btn btn-p mag z2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 5.4A17.5 17.5 0 0 0 15.9 4c-.2.4-.5.9-.6 1.3a16.3 16.3 0 0 0-4.6 0c-.2-.4-.4-.9-.6-1.3-1.5.3-3 .8-4.4 1.4C3 9 2.3 12.5 2.6 16c1.7 1.3 3.4 2.1 5 2.6.4-.6.8-1.2 1.1-1.9-.6-.2-1.2-.5-1.7-.9.1-.1.3-.2.4-.3 3.3 1.5 6.9 1.5 10.2 0l.4.3c-.5.4-1.1.7-1.7.9.3.7.7 1.3 1.1 1.9 1.6-.5 3.3-1.3 5-2.6.4-4-.6-7.5-2.1-10.6zM9.7 13.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm4.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>
        Join the Discord server
      </a>
      <div class="jn z1">Show us your work and we'll find the right task for you.</div>
    </div>
  </div>
</section>`;
