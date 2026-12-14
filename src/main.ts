import { initHeroCrossfade } from './modules/hero-crossfade';
import { initMediaEmbeds } from './modules/media-embeds';
import { initNavigation } from './modules/navigation';
import { initReveal } from './modules/reveal';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHeroCrossfade();
  initMediaEmbeds();
  initReveal();
});
