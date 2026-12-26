import { menuCloseEvent } from './events';
import { scrollToTarget } from './scroll-state';

export function setupNavigation() {
  setupAnchorLinks();
  setupScrollState();
}

function setupAnchorLinks() {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-scroll-link]');
    if (!link || link.pathname !== window.location.pathname) return;

    const id = decodeURIComponent(link.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    event.preventDefault();
    document.dispatchEvent(new Event(menuCloseEvent));
    const url = id === 'top' ? `${window.location.pathname}${window.location.search}` : `#${id}`;
    if (window.location.hash !== (id === 'top' ? '' : link.hash)) window.history.pushState(null, '', url);
    scrollToTarget(target, () => target.focus({ preventScroll: true }));
  });
}

function setupScrollState() {
  const updateActiveSection = setupActiveSection();
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>('[data-header]');
  const backToTop = document.querySelector<HTMLElement>('[data-back-to-top]');
  const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  const progressTargets = [progressBar, backToTop].filter((element): element is HTMLElement => element !== null);
  let frame = 0;

  const update = () => {
    frame = 0;
    const y = window.scrollY;
    const viewport = window.innerHeight;
    const scrollable = root.scrollHeight - viewport;
    const progress = scrollable > 0 ? Math.min(1, y / scrollable).toFixed(4) : '0';
    updateActiveSection(viewport, y >= scrollable - 1);
    for (const element of progressTargets) element.style.setProperty('--progress', progress);

    if (header) header.dataset.scrolled = String(y > 24);
    if (backToTop) backToTop.dataset.visible = String(y > viewport && y < scrollable - 96);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(document.body);
  update();
}

function setupActiveSection() {
  const links = new Map<string, HTMLAnchorElement>();
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')) {
    if (link.dataset.navLink) links.set(link.dataset.navLink, link);
  }

  const indicator = document.querySelector<HTMLElement>('[data-nav-indicator]');
  const sections = [...links.keys()]
    .reverse()
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null);

  let activeId = '';

  const render = () => {
    for (const [id, link] of links) {
      if (id === activeId) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (!indicator) return;
    const activeLink = links.get(activeId);
    indicator.dataset.visible = String(Boolean(activeLink));
    if (!activeLink) return;
    indicator.style.setProperty('--indicator-x', `${activeLink.offsetLeft}px`);
    indicator.style.setProperty('--indicator-width', `${activeLink.offsetWidth}px`);
  };

  window.addEventListener('resize', render);
  document.fonts?.ready.then(render);

  return (height: number, atEnd: boolean) => {
    const current = atEnd
      ? sections[0]
      : sections.find((section) => section.getBoundingClientRect().top <= height * 0.4);
    const id = current?.id ?? '';
    if (activeId === id) return;
    activeId = id;
    render();
  };
}
