import {A} from '../utils.js';
import {links,navItems} from '../data/content.js';
const navLinks=()=>navItems.map(n=>`<a href="${n.href}">${n.label}</a>`).join('');
export default ()=>`<header class="bar" id="bar">
  <div class="bar-in">
    <a href="#hero" class="brand"><img src="${A('assets/images/zeramon-logo.png')}" alt="Zeramon logo">Zeramon Studio</a>
    <nav class="menu" id="menu">
      <span class="ind" id="ind"></span>
      ${navLinks()}
    </nav>
    <div class="bar-r">
      <a href="${links.discord}" target="_blank" rel="noopener" class="ibtn" aria-label="Discord"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 5.4A17.5 17.5 0 0 0 15.9 4c-.2.4-.5.9-.6 1.3a16.3 16.3 0 0 0-4.6 0c-.2-.4-.4-.9-.6-1.3-1.5.3-3 .8-4.4 1.4C3 9 2.3 12.5 2.6 16c1.7 1.3 3.4 2.1 5 2.6.4-.6.8-1.2 1.1-1.9-.6-.2-1.2-.5-1.7-.9.1-.1.3-.2.4-.3 3.3 1.5 6.9 1.5 10.2 0l.4.3c-.5.4-1.1.7-1.7.9.3.7.7 1.3 1.1 1.9 1.6-.5 3.3-1.3 5-2.6.4-4-.6-7.5-2.1-10.6zM9.7 13.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm4.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg></a>
      <a href="#game" class="btn btn-p btn-s">Play on Roblox</a>
      <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
    <div class="pbar" id="pbar"></div>
  </div>
</header>

<div class="mmenu" id="mmenu">
  ${navLinks()}
</div>`;
