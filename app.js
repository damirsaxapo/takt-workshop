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

const symptoms = {
  start:['Система запуска','Важно различить два случая. Стартер молчит или крутит двигатель, но вспышек нет.',['Аккумулятор и силовые соединения','Стартер и цепь управления','Подачу топлива и зажигание']],
  idle:['Питание и впуск','Отмечаем, меняются ли обороты на холодном двигателе и после прогрева.',['Герметичность впуска','Дроссельный узел и датчики','Подачу топлива на холостом ходу']],
  fork:['Передняя подвеска','След масла на пере вилки помогает определить место утечки и оценить состояние уплотнений.',['Поверхность перьев','Пыльники, сальники и направляющие','Состояние тормозов рядом с местом утечки']],
  charge:['Система зарядки','Выясняем, теряется ли заряд на стоянке или аккумулятор разряжается во время поездки.',['Состояние аккумулятора под нагрузкой','Напряжение зарядки и регулятор','Ток утечки при выключенном зажигании']]
};
document.querySelectorAll('.choice button').forEach(button => button.addEventListener('click',() => {
  document.querySelectorAll('.choice button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
  const [title,description,tests]=symptoms[button.dataset.key];
  document.querySelector('#area').textContent=title;
  document.querySelector('#sym-desc').textContent=description;
  document.querySelector('#tests').replaceChildren(...tests.map(text => {
    const item=document.createElement('li'); item.textContent=text; return item;
  }));
}));

