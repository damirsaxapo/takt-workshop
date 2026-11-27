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

const shoeCases = {
  scuff: {
    title: 'Восстановление мысов', material: 'Гладкая кожа', price: 2400,
    description: 'На сгибах сохранилась патина, а на мысе проступила светлая основа. Подбираем пигмент в тон и выравниваем цвет локально.',
    photos: ['Потёртый мыс кожаной туфли', 'Мыс кожаной туфли после восстановления цвета']
  },
  heel: {
    title: 'Замена набоек', material: 'Каблук и набойка', price: 1200,
    description: 'Наружная кромка набойки стёрлась. Меняем изношенный слой с обеих сторон и подгоняем резину по контуру каблука.',
    photos: ['Каблук со стёртым краем набойки', 'Каблук с новой резиновой набойкой']
  },
  salt: {
    title: 'Очистка нубука', material: 'Нубук', price: 2800,
    description: 'На тёмном ворсе остались светлые разводы. Обрабатываем следы реагентов, очищаем поверхность и поднимаем ворс щёткой.',
    photos: ['Солевые разводы на тёмном нубуке', 'Очищенный нубук после обработки']
  }
};
const caseButtons = document.querySelectorAll('[data-case]');
function selectCase(button) {
  const key = button.dataset.case;
  const item = shoeCases[key];
  caseButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  document.querySelector('#case-title').textContent = item.title;
  document.querySelector('#case-material').textContent = item.material;
  document.querySelector('#case-desc').textContent = item.description;
  document.querySelector('#case-price').textContent = 'от ' + item.price.toLocaleString('ru-RU') + ' ₽';
  ['before', 'after'].forEach((stage, index) => {
    const photo = document.querySelector('#case-' + stage);
    photo.alt = item.photos[index];
    photo.src = 'assets/' + key + '-' + stage + '.webp';
  });
}
caseButtons.forEach(button => button.addEventListener('click', () => selectCase(button)));
document.querySelector('#case-book').addEventListener('click', () => {
  const problem = document.querySelector('[data-case][aria-pressed="true"]').textContent;
  openRequest(problem, [
    document.querySelector('#case-material').textContent, document.querySelector('#case-title').textContent,
    document.querySelector('#case-price').textContent + ' за пару'
  ].join(' · '));
});
document.querySelector('#estimate-book').addEventListener('click', () => {
  openRequest(repair.selectedOptions[0].textContent, material.selectedOptions[0].textContent + ' · ' +
    document.querySelector('#cost').textContent + ' за пару\n' + document.querySelector('#cost-note').textContent);
});
