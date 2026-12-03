(() => {
  const demo = document.getElementById('bites-demo');
  const view = demo.querySelector('.bites-view');
  const can = demo.querySelector('.bites-can');
  const toggle = demo.querySelector('.bites-toggle');
  const sides = 48;
  let angle = 0;
  let drag;

  function buildCan() {
    for (let index = 0; index < sides; index++) {
      const wall = document.createElement('div');
      wall.className = 'bites-wall';
      wall.style.transform = 'rotateY(' + ((index + .5) * 360 / sides - 60) + 'deg) translateZ(72px)';
      wall.style.backgroundSize = (10 * sides) + 'px 100%';
      wall.style.backgroundPositionX = (-10 * index) + 'px';
      can.append(wall);
    }

    // Arrange the pieces in layers from the base up, with cut sides facing
    // different angles so the crumb stays visible as the tin turns.
    const positions = [
      [-24, 35, -37, 8, 21], [2, 35, -41, -9, 19], [27, 35, -32, 14, 21],
      [-43, 35, -14, -13, 20], [-17, 35, -12, 12, 22], [13, 35, -13, -10, 22],
      [42, 35, -9, 11, 21], [-38, 35, 16, 17, 21], [-10, 35, 17, -9, 23],
      [19, 35, 16, 11, 22], [43, 35, 18, -8, 19],
      [-23, 35, 39, -9, 19], [4, 35, 44, 7, 21], [25, 35, 37, -6, 18],
      [-26, 13, -22, 13, 22], [3, 13, -28, -14, 21, 'Y(180deg)'],
      [30, 13, -16, 16, 20], [-36, 13, 9, -12, 20, 'Y(270deg)'],
      [-8, 12, 9, 17, 23], [22, 13, 13, -13, 21, 'Y(90deg)'],
      [-17, 14, 34, 12, 20], [10, 14, 37, -10, 21],
      [-27, -8, -28, -11, 21], [-2, -9, -32, 9, 22, 'X(90deg)'],
      [24, -8, -24, 12, 21], [-40, -7, -2, 9, 20],
      [-14, -10, -4, -11, 22, 'Y(0deg)'], [13, -10, -4, 12, 22],
      [38, -7, 4, -10, 19, 'Y(90deg)'], [-27, -8, 23, 13, 21],
      [-2, -8, 25, -8, 21], [24, -8, 24, 11, 20, 'X(90deg)'],
      [-15, -29, -20, 12, 20], [14, -30, -14, -12, 21, 'X(90deg)'],
      [-18, -29, 11, -11, 20, 'Y(0deg)'], [12, -28, 17, 10, 21],
    ];
    positions.forEach(([x, y, z, rotation, size, cutFace]) => {
      const cube = document.createElement('div');
      cube.className = 'bites-cube';
      cube.style.setProperty('--bite-size', size + 'px');
      cube.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotation}deg)`;
      ['Y(0deg)', 'Y(90deg)', 'Y(180deg)', 'Y(270deg)', 'X(90deg)', 'X(-90deg)'].forEach(face => {
        const side = document.createElement('div');
        side.className = 'bites-cube-face';
        if (face === 'X(90deg)') side.classList.add('bites-cube-top');
        if (face === cutFace) side.classList.add('bites-cube-cut');
        side.style.transform = `rotate${face} translateZ(${size / 2}px)`;
        cube.append(side);
      });
      can.append(cube);
    });
  }

  function rotate(degrees) {
    angle = (angle + degrees) % 360;
    can.style.transform = 'rotateY(' + angle + 'deg)';
  }

  view.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX };
    view.setPointerCapture(event.pointerId);
  });
  view.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    rotate((event.clientX - drag.x) * 1.6);
    drag.x = event.clientX;
  });
  view.addEventListener('lostpointercapture', () => { drag = undefined; });
  view.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    rotate(event.key === 'ArrowLeft' ? -15 : 15);
  });
  toggle.addEventListener('click', () => {
    const open = view.classList.toggle('is-open');
    toggle.setAttribute('aria-pressed', String(open));
    toggle.textContent = open ? 'Fechar latinha' : 'Abrir latinha';
  });

  if (!CSS.supports('transform-style', 'preserve-3d')) return;
  demo.hidden = false;
  function onOpen() {
    if (!demo.open) return;
    buildCan();
    demo.removeEventListener('toggle', onOpen);
  }
  demo.addEventListener('toggle', onOpen);
})();
