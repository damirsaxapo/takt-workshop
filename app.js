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

const serviceModels = {
  hyper: {firstYear:2019, oil:15000, firstTime:60, annualTime:72, combinedTime:288, forkInterval:45000,
    extra:'Масло вилки каждые 45 000 км. Ремни ГРМ каждые 30 000 км или 60 месяцев.'},
  panigale: {firstYear:2020, oil:12000, firstTime:90, annualTime:132, combinedTime:510,
    extra:'Масло вилки каждые 36 месяцев.'},
  street: {firstYear:2020, oil:12000, firstTime:66, annualTime:84, combinedTime:324,
    extra:'Масло вилки каждые 36 месяцев.'}
};
const planForm = document.querySelector('#plan-form');
const fields = planForm.elements;
const bookPlan = document.querySelector('#moto-book');
const numberKm = km => km.toLocaleString('ru-RU') + ' км';
let currentPlan;

function updateYears() {
  const selected = fields.year.value;
  fields.year.replaceChildren();
  for (let year = 2024; year >= serviceModels[fields.model.value].firstYear; year--) {
    fields.year.add(new Option(String(year),String(year)));
  }
  if ([...fields.year.options].some(option => option.value === selected)) fields.year.value = selected;
}
function updateHistory() {
  const previous = fields.history.value;
  const distance = fields.km.valueAsNumber;
  const interval = serviceModels[fields.model.value].oil;
  fields.history.replaceChildren(new Option('История неизвестна','unknown'), new Option('Первое ТО ещё не пройдено','0'));
  if (fields.km.validity.valid && distance >= 1000) {
    fields.history.add(new Option(numberKm(1000),'1000'));
    for (let km = interval; km <= distance; km += interval) fields.history.add(new Option(numberKm(km),String(km)));
  }
  if ([...fields.history.options].some(option => option.value === previous)) fields.history.value = previous;
}
function resetPlan() {
  if (!currentPlan) return;
  currentPlan = null;
  bookPlan.hidden = true;
  document.querySelector('#mile-title').textContent = 'План по пробегу';
  document.querySelector('#mile-note').textContent = 'Данные изменились. Нажмите «Показать работы», чтобы пересчитать план.';
  document.querySelector('#mile-tasks').replaceChildren();
  document.querySelector('#mile-time').textContent = '';
  document.querySelector('#calendar-note').textContent = '';
}
fields.model.addEventListener('change', () => {updateYears(); fields.history.value = 'unknown'; updateHistory(); resetPlan();});
fields.km.addEventListener('input', updateHistory);
planForm.addEventListener('input', resetPlan);
planForm.addEventListener('change', resetPlan);
updateYears();
function serviceTime(minutes) {
  const hours = Math.floor(minutes / 60);
  return [hours ? hours + ' ч' : '', minutes % 60 ? minutes % 60 + ' мин' : ''].filter(Boolean).join(' ');
}
planForm.addEventListener('submit', event => {
  event.preventDefault();
  const model = serviceModels[fields.model.value];
  const distance = fields.km.valueAsNumber;
  const history = fields.history.value;
  let milestone;
  if (history === 'unknown') {
    milestone = Math.max(1000, Math.floor(distance / model.oil) * model.oil);
  } else {
    const last = Number(history);
    milestone = last === 0 ? 1000 : (Math.floor(last / model.oil) + 1) * model.oil;
  }
  const first = milestone === 1000;
  const valveService = !first && milestone % (2 * model.oil) === 0;
  const annualFirst = fields.annual.checked && milestone > distance;
  const label = annualFirst ? 'Ежегодное ТО' : 'ТО на ' + numberKm(milestone);
  const work = ['Замена моторного масла и масляного фильтра', 'Контроль и регулировки по карте обслуживания модели'];
  let minutes = first ? model.firstTime : model.annualTime;
  if (annualFirst) minutes = model.annualTime;
  if (!annualFirst && valveService) {
    work.push('Проверка и при необходимости регулировка зазоров клапанов');
    minutes = model.combinedTime;
    if (fields.model.value === 'hyper') work.push('Замена ремней ГРМ по регламенту');
  }
  if (!annualFirst && model.forkInterval && milestone % model.forkInterval === 0) work.push('Замена масла вилки');
  const description = ['Ducati ' + fields.model.selectedOptions[0].textContent, fields.year.value + ' г.', 'пробег ' + numberKm(distance)].join(' · ');
  let note = '';
  if (annualFirst) note = 'По времени подошёл ежегодный сервис. Следующий этап по пробегу — ' + numberKm(milestone) + '.';
  else if (history === 'unknown' && distance >= milestone) note = 'Это последний достигнутый рубеж. Сверьте его с сервисной книжкой. Если ТО уже пройдено, укажите его в истории.';
  else if (distance > milestone) note = 'По указанной истории этот этап уже наступил. Мастер уточнит объём с учётом последующих пропущенных этапов.';
  else if (distance === milestone) note = 'Пробег достиг указанного рубежа обслуживания.';
  else note = 'До этого этапа по пробегу осталось ' + numberKm(milestone - distance) + '.';
  if (fields.annual.checked && !annualFirst) note += ' В запрос включена ежегодная проверка.';
  const calendar = 'Проверки ежегодно. Тормозная жидкость и жидкость сцепления каждые 24 месяца. ' + model.extra;
  const duration = 'Норматив основных работ — ' + serviceTime(minutes) + '. Дополнительные операции рассчитываются отдельно.';
  document.querySelector('#mile-title').textContent = label;
  document.querySelector('#mile-note').textContent = note;
  document.querySelector('#mile-tasks').replaceChildren(...work.map(text => {
    const li = document.createElement('li'); li.textContent = text; return li;
  }));
  document.querySelector('#mile-time').textContent = duration;
  document.querySelector('#calendar-note').textContent = calendar;
  bookPlan.hidden = false;
  currentPlan = {label, details:[description, note, ...work, duration, calendar].join('\n')};
  if (window.matchMedia('(max-width: 780px)').matches) {
    document.querySelector('#mile-title').focus({preventScroll:true});
    document.querySelector('#moto-result').scrollIntoView({block:'start'});
  }
});
bookPlan.addEventListener('click', () => {
  if (currentPlan) openRequest(currentPlan.label, currentPlan.details);
});
document.querySelector('#diagnostic-book').addEventListener('click', () => {
  const symptom = document.querySelector('#diagnostics [aria-pressed=true]');
  const [area, , checks] = symptoms[symptom.dataset.key];
  openRequest('Диагностика · ' + symptom.textContent, area + '\n' + checks.join('\n'), true);
});
