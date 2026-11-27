/* A request stays in this dialog for the duration of the demonstration. */
const requestDialog = document.getElementById('request-dialog');
const requestForm = requestDialog.querySelector('form');
const receipt = requestDialog.querySelector('[data-receipt]');
const photoField = requestForm.elements.photos;
let previewUrls = [];

function clearPreviews() {
  previewUrls.forEach(url => URL.revokeObjectURL(url));
  previewUrls = [];
  requestDialog.querySelector('[data-previews]')?.replaceChildren();
}

function updatePhotos() {
  clearPreviews();
  const files = Array.from(photoField.files);
  const invalid = files.length > 4 || files.some(file =>
    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024
  );
  const error = invalid ? 'Выберите до четырёх фото JPG, PNG или WebP, каждое до 8 МБ.' : '';
  photoField.setCustomValidity(error);
  requestDialog.querySelector('[data-photo-status]').textContent = error;
  if (invalid) return;
  for (const file of files) {
    const img = document.createElement('img');
    const url = URL.createObjectURL(file);
    previewUrls.push(url);
    img.src = url;
    img.alt = file.name;
    requestDialog.querySelector('[data-previews]').append(img);
  }
}

function openRequest(title, details, withMotorcycle = false) {
  requestForm.reset();
  clearPreviews();
  if (photoField) updatePhotos();
  const vehicle = requestForm.querySelector('[data-vehicle]');
  if (vehicle) {
    vehicle.hidden = !withMotorcycle;
    vehicle.disabled = !withMotorcycle;
  }
  requestDialog.querySelector('[data-selection]').textContent = title;
  requestDialog.querySelector('[data-details]').textContent = details;
  requestForm.hidden = false;
  receipt.hidden = true;
  requestDialog.querySelector('[data-dialog-title]').textContent = 'Ваша заявка';
  requestDialog.showModal();
  requestDialog.scrollTop = 0;
}

if (photoField) photoField.addEventListener('change', updatePhotos);
requestDialog.querySelectorAll('[data-close]').forEach(button =>
  button.addEventListener('click', () => requestDialog.close())
);
requestDialog.addEventListener('close', () => {
  clearPreviews();
  requestForm.reset();
});
requestForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(requestForm);
  const rows = [
    ['Мотоцикл', data.get('vehicle')], ['Год', data.get('year')], ['Пробег, км', data.get('km')],
    ['Имя', data.get('name')], ['Комментарий', data.get('comment')],
    ['Фото', photoField ? Array.from(photoField.files, f => f.name).join(', ') : '']
  ];
  const list = requestDialog.querySelector('[data-receipt-fields]');
  list.replaceChildren();
  for (const [label, value] of rows) {
    if (!value || !String(value).trim()) continue;
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
  requestForm.hidden = true;
  receipt.hidden = false;
  const heading = requestDialog.querySelector('[data-dialog-title]');
  heading.textContent = 'Демозаявка готова';
  heading.focus();
  requestDialog.scrollTop = 0;
});
requestDialog.querySelector('[data-edit]').addEventListener('click', () => {
  receipt.hidden = true;
  requestForm.hidden = false;
  const heading = requestDialog.querySelector('[data-dialog-title]');
  heading.textContent = 'Ваша заявка';
  heading.focus();
});
