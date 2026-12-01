(() => {
  const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stack = document.querySelector('.folio-stack');

  if (stack) {
    const prints = [...stack.querySelectorAll('.folio-print')];
    const controls = document.querySelector('.folio-controls');
    const status = controls.querySelector('output');
    let active = 0;
    let drag = null;

    function turn(by) {
      active = (active + by + prints.length) % prints.length;
      prints.forEach((print, index) => {
        const layer = (index - active + prints.length) % prints.length;
        print.dataset.layer = layer;
        print.setAttribute('aria-hidden', String(layer !== 0));
      });
      const caption = prints[active].querySelector('figcaption').textContent;
      status.textContent = (active + 1) + ' / ' + prints.length;
      status.setAttribute('aria-label', caption + ', фотография ' + (active + 1) + ' из ' + prints.length);
      if (!quiet.matches) {
        prints[active].animate([
          {transform:'translateX(' + (by > 0 ? 9 : -9) + '%) rotate(' + (by > 0 ? 6 : -8) + 'deg) scale(.96)'},
          {transform:'translateX(0) rotate(-3deg) scale(1)'}
        ], {duration:530, easing:'cubic-bezier(.16,.76,.22,1)'});
      }
    }

    controls.hidden = false;
    controls.querySelector('.prev').addEventListener('click', () => turn(-1));
    controls.querySelector('.next').addEventListener('click', () => turn(1));

    stack.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = {x:event.clientX, id:event.pointerId};
      stack.setPointerCapture(event.pointerId);
    });
    stack.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || quiet.matches) return;
      const delta = Math.min(60, Math.max(-60, event.clientX - drag.x));
      stack.style.setProperty('--drag', delta * .46 + 'px');
      stack.style.setProperty('--lean', delta * .075 + 'deg');
    });
    function settle(event) {
      if (drag?.id !== event.pointerId) return;
      const delta = event.clientX - drag.x;
      drag = null;
      stack.style.removeProperty('--drag');
      stack.style.removeProperty('--lean');
      if (event.type === 'pointerup' && Math.abs(delta) > 27) turn(delta < 0 ? 1 : -1);
    }
    stack.addEventListener('pointerup', settle);
    stack.addEventListener('pointercancel', settle);
  }

  const compare = document.querySelector('.case-photos');
  if (compare) {
    const control = document.querySelector('.compare-control');
    const range = control.querySelector('input');
    const output = control.querySelector('output');
    let pointer = null;

    function showSplit(value) {
      const percent = Math.max(0, Math.min(100, Math.round(value)));
      compare.style.setProperty('--split', percent + '%');
      range.value = percent;
      range.setAttribute('aria-valuetext', percent + '% фотографии до ремонта');
      output.textContent = percent + '%';
    }
    function fromPoint(event) {
      const bounds = compare.getBoundingClientRect();
      showSplit((event.clientX - bounds.left) / bounds.width * 100);
    }
    compare.classList.add('is-comparing');
    control.hidden = false;
    showSplit(Number(range.value));
    range.addEventListener('input', () => showSplit(range.valueAsNumber));
    compare.addEventListener('dragstart', e => e.preventDefault());
    compare.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = event.pointerId;
      compare.setPointerCapture(pointer);
      fromPoint(event);
    });
    compare.addEventListener('pointermove', event => {
      if (event.pointerId === pointer) fromPoint(event);
    });
    compare.addEventListener('lostpointercapture', () => {pointer = null;});
    document.querySelectorAll('[data-case]').forEach(button => button.addEventListener('click', () => showSplit(50)));
  }

  const album = document.querySelector('#album-dialog');
  if (album && typeof album.showModal === 'function') {
    const frames = [...document.querySelectorAll('.album-photo')];
    const image = album.querySelector('img');
    let index = 0;
    function openFrame(next) {
      index = (next + frames.length) % frames.length;
      const frame = frames[index];
      image.src = frame.href;
      image.alt = frame.querySelector('img').alt;
      album.querySelector('figcaption').textContent = frame.querySelector('span').textContent;
      album.querySelector('output').textContent = (index + 1) + ' / ' + frames.length;
      if (!quiet.matches) image.animate([{opacity:.55},{opacity:1}], {duration:220});
    }
    frames.forEach((frame, i) => frame.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openFrame(i);
      album.showModal();
    }));
    album.querySelector('.album-close').addEventListener('click', () => album.close());
    album.querySelector('[data-prev]').addEventListener('click', () => openFrame(index-1));
    album.querySelector('[data-next]').addEventListener('click', () => openFrame(index+1));
    album.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {event.preventDefault(); openFrame(index-1);}
      if (event.key === 'ArrowRight') {event.preventDefault(); openFrame(index+1);}
    });
  }

  const chapters = [...document.querySelectorAll('.chapter[id]')];
  if (chapters.length && 'IntersectionObserver' in window) {
    const anchors = [...document.querySelectorAll('.reading aside nav a')];
    const index = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top);
      if (!visible.length) return;
      const current = '#' + visible[0].target.id;
      anchors.forEach(anchor => {
        if (anchor.hash===current) anchor.setAttribute('aria-current','location');
        else anchor.removeAttribute('aria-current');
      });
    }, {rootMargin:'-8% 0px -38% 0px',threshold:0});
    chapters.forEach(chapter => index.observe(chapter));
  }

  if (!quiet.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
    const entrance = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entrance.unobserve(entry.target);
        if (!quiet.matches) entry.target.animate([
          {opacity:.68,transform:'translateY(12px)'},
          {opacity:1,transform:'translateY(0)'}
        ], {duration:520,easing:'cubic-bezier(.2,.8,.25,1)'});
      });
    }, {threshold:.08});
    document.querySelectorAll('.deck .editorial-card,.note-row,.story-strip>div,.album-photo,.case-copy,.chapter figure').forEach(element=>entrance.observe(element));
  }
})();
