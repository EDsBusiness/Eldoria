import background from './sections/background.js';
import navbar from './sections/navbar.js';
import hero from './sections/hero.js';
import about from './sections/about.js';
import live from './sections/live.js';
import community from './sections/community.js';
import team from './sections/team.js';
import join from './sections/join.js';
import footer from './sections/footer.js';

export default () => `${background()}
${navbar()}
<main>
${hero()}
${about()}
${live()}
${community()}
${team()}
${join()}
</main>
${footer()}`;
