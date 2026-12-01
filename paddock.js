// The selector opens the corresponding pre-filled diagnostic procedure.
const selector = document.querySelector('.selector-tabs');
if (selector) {
  const tabs = Array.from(selector.querySelectorAll('[role="tab"]'));
  const consoleElement = selector.closest('.console');

  function selectChannel(index) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
    consoleElement.style.setProperty('--channel', index);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectChannel(index));
    tab.addEventListener('keydown', event => {
      const positions = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = positions[event.key];
      selectChannel(next);
      tabs[next].focus();
    });
  });
}

const symptomImage = document.querySelector('#sym-photo');
if (symptomImage) {
  const photos = {
    start: ['hero.webp', 'Двигатель мотоцикла'],
    idle: ['hero.webp', 'Двигатель с рёбрами охлаждения'],
    fork: ['detail.webp', 'Осмотр пера передней вилки'],
    charge: ['atlas-2.webp', 'Проверка аккумулятора мультиметром']
  };
  function showPhoto(key) {
    const [file, description] = photos[key];
    symptomImage.src = 'assets/' + file;
    symptomImage.alt = description;
    symptomImage.classList.remove('changing');
    void symptomImage.offsetWidth;
    symptomImage.classList.add('changing');
  }
  const choices = document.querySelectorAll('.choice [data-key]');
  choices.forEach(button => button.addEventListener('click', () => showPhoto(button.dataset.key)));
  const current = document.querySelector('.choice [aria-pressed="true"]');
  if (current) showPhoto(current.dataset.key);
}

const guideLinks = Array.from(document.querySelectorAll('.reading aside a[href^="#"]'));
if (guideLinks.length) {
  const chapters = guideLinks.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;
  function markChapter() {
    frame = 0;
    let active = 0;
    chapters.forEach((chapter, index) => {
      if (chapter.getBoundingClientRect().top < innerHeight * 0.4) active = index;
    });
    guideLinks.forEach((link,index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleMark() {
    if (!frame) frame = requestAnimationFrame(markChapter);
  }
  window.addEventListener('scroll', scheduleMark, { passive:true });
  window.addEventListener('resize', scheduleMark);
  scheduleMark();
}
