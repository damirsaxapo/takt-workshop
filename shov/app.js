const menu = document.querySelector('.menu');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  mobileNav.hidden = !open;
}
menu.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && !mobileNav.hidden) {setMenu(false); menu.focus();}
});
// Preserve links shared before the sections acquired their own pages.
if (document.body.dataset.page === 'index') {
  const previousSections = {"cases": "cases.html#cases", "services": "services.html#services", "approach": "atelier.html#approach", "questions": "estimate.html#questions", "estimate": "estimate.html#estimate"};
  const openPreviousSection = () => {
    const target = previousSections[location.hash.slice(1)];
    if (typeof target === 'string') location.replace(target);
  };
  openPreviousSection();
  window.addEventListener('hashchange', openPreviousSection);
}
