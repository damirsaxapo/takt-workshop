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

document.querySelector('#estimate-book').addEventListener('click', () => {
  openRequest(repair.selectedOptions[0].textContent, material.selectedOptions[0].textContent + ' · ' +
    document.querySelector('#cost').textContent + ' за пару\n' + document.querySelector('#cost-note').textContent);
});

const requested = new URLSearchParams(location.search);
if (Object.hasOwn(estimates, requested.get('task'))) repair.value = requested.get('task');
if (['leather','suede'].includes(requested.get('material'))) material.value = requested.get('material');
showEstimate();
