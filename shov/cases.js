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

const caseKey = new URLSearchParams(location.search).get('case');
const matchingCase = Array.from(caseButtons).find(button => button.dataset.case === caseKey);
if (matchingCase) selectCase(matchingCase);
