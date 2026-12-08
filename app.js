'use strict';
const games = {
  hell: {
    title: 'Hell Inc.', meta: 'PC · INCREMENTAL / SIMULACIÓN', image: 'assets/hell.svg',
    description: 'Bienvenido a tu nuevo empleo en el infierno. Ponte en los zapatos de Infernando y descubre una oficina donde los turnos, las mejoras y las donas tienen un significado muy particular. Una simulación incremental en primera persona con humor negro corporativo.',
    tags: ['Oficina infernal', 'Humor negro', 'Progresión incremental'],
    note: 'Proyecto en desarrollo para PC. El concepto inicial se centra en Gula. Arte conceptual; no representa una captura del juego. Sin fecha de lanzamiento anunciada.'
  },
  dev: {
    title: 'Dev Inc.', meta: 'PC · INCREMENTAL DE PROGRAMACIÓN', image: 'assets/dev.svg',
    description: 'Tu carrera empieza con una línea. Escribe, mejora tu equipo, automatiza con scripts y cambia de empresa para llegar más lejos. Un incremental que convierte un IDE en tu espacio de juego, sin necesitar conocimientos de programación.',
    tags: ['Interfaz de IDE', 'Automatización', 'Progresión profesional'],
    note: 'Proyecto en desarrollo para PC. El diseño y sus sistemas siguen en elaboración. Arte conceptual; no representa una captura del juego. Sin fecha de lanzamiento anunciada.'
  },
  universe: {
    title: 'Destroy the Universe', meta: 'PC · CLICKER / CIENCIA FICCIÓN', image: 'assets/universe.svg',
    description: 'El villano ya ganó. Ahora le queda cumplir una promesa: destruir el universo, átomo a átomo. Aumenta tu producción, viaja en el tiempo y descubre hasta dónde te lleva una obsesión en este incremental de ciencia ficción con dirección de cómic.',
    tags: ['Escala cósmica', 'Viajes temporales', 'Narrativa de villano'],
    note: 'Proyecto en desarrollo para PC. Arte conceptual; no representa una captura del juego. Sin fecha de lanzamiento anunciada.'
  },
  prisma: {
    title: 'Prisma', meta: 'MÓVIL · PUZLE / MATCH-3', image: 'assets/prisma.svg',
    description: 'Un intercambio puede cambiarlo todo. Combina figuras, crea especiales y encadena cascadas para superar cada objetivo. Entre niveles, elige mejoras y explora sus sinergias en una campaña de ocho mundos y 24 niveles.',
    tags: ['Cascadas y especiales', 'Mejoras combinables', 'Formato vertical'],
    note: 'Prototipo jugable según la documentación del estudio. Prisma es un nombre provisional. Arte conceptual; no representa una captura del juego. Sin fecha de lanzamiento anunciada.'
  }
};
const gameDialog = document.querySelector('#game-dialog');
let returnFocus;
function openDialog(dialog, trigger) {
  returnFocus = trigger;
  dialog.showModal();
  document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-game]').forEach(button => {
  button.addEventListener('click', () => {
    const game = games[button.dataset.game];
    document.querySelector('#dialog-title').textContent = game.title;
    document.querySelector('#dialog-meta').textContent = game.meta;
    document.querySelector('#dialog-description').textContent = game.description;
    document.querySelector('#dialog-note').textContent = game.note;
    document.querySelector('#dialog-image').src = game.image;
    document.querySelector('#dialog-image').alt = 'Ilustración conceptual de ' + game.title;
    document.querySelector('#dialog-tags').replaceChildren(...game.tags.map(text => {
      const tag = document.createElement('span');
      tag.textContent = text;
      return tag;
    }));
    openDialog(gameDialog, button);
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    returnFocus?.focus({ preventScroll: true });
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
