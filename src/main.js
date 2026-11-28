import './styles/base.css';
import './styles/loader.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/footer.css';
import './styles/responsive.css';
import { $ } from './utils.js';
import app from './app.js';
import { initLoader } from './modules/loader.js';
import { initVideo } from './modules/video.js';
import { initStats } from './modules/stats.js';
import { initReveal } from './modules/reveal.js';
import { initNavigation } from './modules/navigation.js';
import { initTilt } from './modules/tilt.js';
import { initGuard } from './modules/guard.js';

$('#app').innerHTML = app();

const video = initVideo();
initStats();
initReveal();
initNavigation();
initTilt();
initGuard();
initLoader(() => video.play());
