const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]');

const savedTheme = localStorage.getItem('far-theme');
if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
else if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';

function updateThemeButton() {
  if (!themeButton) return;
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeButton.textContent = dark ? '☼' : '◐';
}
updateThemeButton();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('far-theme', root.dataset.theme);
  updateThemeButton();
});

menuButton?.addEventListener('click', () => {
  const open = mobileNav?.classList.toggle('is-open') ?? false;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});

// Accessible image lightbox. Add data-lightbox to any image button/link.
const dialog = document.querySelector<HTMLDialogElement>('#image-lightbox');
const lightboxImage = dialog?.querySelector<HTMLImageElement>('[data-lightbox-image]');
const lightboxCaption = dialog?.querySelector<HTMLElement>('[data-lightbox-caption]');
document.querySelectorAll<HTMLElement>('[data-lightbox]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const src = trigger.dataset.src || trigger.querySelector('img')?.getAttribute('src');
    if (!src || !dialog || !lightboxImage) return;
    lightboxImage.src = src;
    lightboxImage.alt = trigger.dataset.alt || trigger.querySelector('img')?.getAttribute('alt') || '';
    if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || lightboxImage.alt;
    dialog.showModal();
  });
});
dialog?.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

// Work archive filters and search.
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const search = document.querySelector<HTMLInputElement>('[data-project-search]');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
const resultCount = document.querySelector<HTMLElement>('[data-result-count]');
let activeFilter = 'All';
function updateProjectList() {
  const term = (search?.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const categories = (card.dataset.categories || '').split('|');
    const searchable = (card.dataset.search || '').toLowerCase();
    const categoryMatch = activeFilter === 'All' || categories.includes(activeFilter);
    const textMatch = !term || searchable.includes(term);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
}
filterButtons.forEach((button) => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter || 'All';
  filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  updateProjectList();
}));
search?.addEventListener('input', updateProjectList);
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get('category');
if (requestedCategory) {
  const matching = filterButtons.find((button) => button.dataset.filter === requestedCategory);
  if (matching) matching.click();
}
updateProjectList();

// Small reveal effect for content entering the viewport.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}
