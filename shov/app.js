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

const estimates = {
  color: {leather:[2400,'Чистка, подбор оттенка и полировка.'],suede:[2800,'Чистка ворса, выравнивание тона и защитная пропитка.']},
  heel: {leather:[1200,'Замена пары набоек с подгонкой по каблуку.'],suede:[1200,'Замена пары набоек с подгонкой по каблуку.']},
  seam: {leather:[800,'Восстановление короткого участка шва.'],suede:[900,'Подбор нити и восстановление шва на ворсовой коже.']}
};
const material = document.querySelector('#material');
const repair = document.querySelector('#repair');
function showEstimate() {
  const [price,note] = estimates[repair.value][material.value];
  document.querySelector('#cost').textContent = 'от '+price.toLocaleString('ru-RU')+' ₽';
  document.querySelector('#cost-note').textContent = note;
}
material.addEventListener('change',showEstimate);
repair.addEventListener('change',showEstimate);

