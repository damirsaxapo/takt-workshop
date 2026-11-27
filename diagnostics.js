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

document.querySelector('#diagnostic-book').addEventListener('click', () => {
  const symptom = document.querySelector('#diagnostics [aria-pressed=true]');
  const [area, , checks] = symptoms[symptom.dataset.key];
  openRequest('Диагностика · ' + symptom.textContent, area + '\n' + checks.join('\n'), true);
});

const symptomKey = new URLSearchParams(location.search).get('symptom');
const selectedSymptom = [...document.querySelectorAll('[data-key]')].find(button => button.dataset.key === symptomKey);
if (selectedSymptom) selectedSymptom.click();
