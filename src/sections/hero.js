import {A} from '../utils.js';
import {tickerItems,hexIcon} from '../data/content.js';
const tickerSpan=`<span>${tickerItems.map(i=>i+hexIcon).join('')}</span>`;
export default ()=>`<section id="hero">
  <div class="h-bg" id="hbg"><video id="hvid" autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback poster="${A('assets/images/background1.png')}"><source src="${A('videos/backgroundclip.mp4')}" type="video/mp4"></video></div>
  <div class="h-shade"></div>
  <div class="wrap h-in">
    <div>
      <span class="tag"><i></i>Coming soon to Roblox</span>
      <h1 class="h-title">
        <span class="ln"><span>Catch all</span></span>
        <span class="ln g"><span>of them.</span></span>
      </h1>
      <p class="h-copy">Zeramon Adventures is a creature capture game built for Roblox. Explore regions, capture wild Zeramons, and fight real-time battles on your way to becoming a Legend.</p>
      <div class="h-cta">
        <a href="#game" class="btn btn-p mag">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          Play on Roblox
        </a>
        <a href="#links" class="btn btn-g mag">Join the community</a>
      </div>
    </div>
    <div class="stage" id="stage">
      <div class="sc3" id="sc3">
        <div class="hc"><img src="${A('assets/images/zeramon-logo.png')}" alt="Zeramon logo"></div>
      </div>
    </div>
  </div>
  <div class="ticker">
    <div class="tk">${tickerSpan}${tickerSpan}</div>
  </div>
</section>`;
