import {links} from '../data/content.js';
export default ()=>`<section id="links" class="sec">
  <div class="wrap">
    <div class="s-head rv">
      <h2>Follow Zeramon.</h2>
      <p>News, sneak peeks and updates go out here first. Pick your platform.</p>
    </div>
    <div class="sg">
      <a class="glass tilt sc rv" href="${links.tiktok.url}" target="_blank" rel="noopener">
        <div class="si z2" style="background:#000;border:1px solid rgba(255,255,255,.2)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M16.5 3c.4 2.2 1.9 3.8 4.5 4v3c-1.6 0-3.1-.5-4.5-1.4v6.6c0 3.4-2.7 6.1-6.1 6.1S4.3 18.6 4.3 15.2 7 9.1 10.4 9.1c.4 0 .8 0 1.2.1v3.1c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h3.1z"/></svg></div>
        <h3 class="z1">TikTok</h3><p class="z1">Fast updates, clips &amp; teasers.</p>
        <span class="sh z1">${links.tiktok.handle} <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <a class="glass tilt sc rv" href="${links.youtube.url}" target="_blank" rel="noopener">
        <div class="si z2" style="background:linear-gradient(150deg,#ff5757,#b30000)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M22 12s0-3.2-.4-4.7c-.3-.9-1-1.6-1.9-1.9C18.2 5 12 5 12 5s-6.2 0-7.7.4c-.9.3-1.6 1-1.9 1.9C2 8.8 2 12 2 12s0 3.2.4 4.7c.3.9 1 1.6 1.9 1.9C5.8 19 12 19 12 19s6.2 0 7.7-.4c.9-.3 1.6-1 1.9-1.9.4-1.5.4-4.7.4-4.7zM10 15.2V8.8L15.5 12 10 15.2z"/></svg></div>
        <h3 class="z1">YouTube</h3><p class="z1">Trailers, devlogs &amp; deep dives.</p>
        <span class="sh z1">${links.youtube.handle} <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <a class="glass tilt sc rv" href="${links.x.url}" target="_blank" rel="noopener">
        <div class="si z2" style="background:#000;border:1px solid rgba(255,255,255,.2)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M17.3 3h3.2l-7 8 8.2 10h-6.4l-5-6.5L3.8 21H.6l7.5-8.6L0 3h6.5l4.5 6z"/></svg></div>
        <h3 class="z1">X (Twitter)</h3><p class="z1">Announcements &amp; behind the scenes.</p>
        <span class="sh z1">${links.x.handle} <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <a class="glass tilt sc rv" href="${links.discord}" target="_blank" rel="noopener">
        <div class="si z2" style="background:linear-gradient(150deg,#7f94ff,#4a56c9)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M20.3 5.4A17.5 17.5 0 0 0 15.9 4c-.2.4-.5.9-.6 1.3a16.3 16.3 0 0 0-4.6 0c-.2-.4-.4-.9-.6-1.3-1.5.3-3 .8-4.4 1.4C3 9 2.3 12.5 2.6 16c1.7 1.3 3.4 2.1 5 2.6.4-.6.8-1.2 1.1-1.9-.6-.2-1.2-.5-1.7-.9.1-.1.3-.2.4-.3 3.3 1.5 6.9 1.5 10.2 0l.4.3c-.5.4-1.1.7-1.7.9.3.7.7 1.3 1.1 1.9 1.6-.5 3.3-1.3 5-2.6.4-4-.6-7.5-2.1-10.6zM9.7 13.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm4.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg></div>
        <h3 class="z1">Discord</h3><p class="z1">Chat, events &amp; player support.</p>
        <span class="sh z1">Join server <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <a class="glass tilt sc rv" href="${links.robloxGroup}" target="_blank" rel="noopener">
        <div class="si z2" style="background:linear-gradient(150deg,var(--sky),#1a3fc4)"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2 3 6v6c0 5 3.8 8.7 9 10 5.2-1.3 9-5 9-10V6l-9-4z"/></svg></div>
        <h3 class="z1">Roblox Group</h3><p class="z1">Join for perks &amp; group rewards.</p>
        <span class="sh z1">Zeramon Official <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
      <a class="glass tilt sc rv" href="${links.wiki}" target="_blank" rel="noopener">
        <div class="si z2" style="background:linear-gradient(150deg,var(--sky),#1a3fc4)"><svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H18a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H19" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 7h7M8 10h7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg></div>
        <h3 class="z1">Wiki</h3><p class="z1">Zeramon list, mechanics &amp; guides.</p>
        <span class="sh z1">Read the wiki <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </a>
    </div>
  </div>
</section>`;
