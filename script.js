const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const filters = document.querySelector('.filters');
const portfolio = document.querySelector('#projetos');

toggle.hidden = false;
toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
});

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});

function updateNavigation() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const marker = Math.max(90, window.innerHeight * .35);
  let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);

  // Depois de filtrar, projetos e contato podem caber juntos na tela.
  if (atBottom) {
    const viewingProjects = filters.contains(document.activeElement) ||
      (location.hash === '#projetos' && portfolio.getBoundingClientRect().top >= 0);
    current = viewingProjects ? sections.indexOf(portfolio) : links.length - 1;
  }

  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

const buttons = filters.querySelectorAll('button');
const projects = document.querySelectorAll('.projects article');
filters.hidden = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.type !== filter;
    });
    updateNavigation();
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
