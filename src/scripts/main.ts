import { startLocalClock, syncCurrentYear } from './clock';
import { setupMenu } from './menu';
import { setupNavigation } from './navigation';
import { watchVisualLoops } from './visual-loops';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let motionRequested = false;

const keepStaticPage = () => {};

function whenIdle(task: () => void) {
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(task, { timeout: 1500 });
  else setTimeout(task, 300);
}

function loadMotion() {
  if (motionRequested || reducedMotion.matches) return;
  motionRequested = true;
  whenIdle(() => {
    if (finePointer.matches) loadAurora();
    import('./motion').then(({ startMotion }) => startMotion(), keepStaticPage);
  });
}

function loadAurora() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-aurora]');
  if (!canvas) return;
  import('./aurora').then(({ startAurora }) => startAurora(canvas), keepStaticPage);
}

setupNavigation();
setupMenu();
startLocalClock();
syncCurrentYear();
watchVisualLoops();
loadMotion();
reducedMotion.addEventListener('change', loadMotion);
