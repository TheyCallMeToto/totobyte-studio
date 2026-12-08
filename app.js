'use strict';
const games = {
  hell: {
    title: 'Hell Inc.', meta: 'PC · INCREMENTAL / SIMULATION', image: 'assets/hell.svg?v=english-1',
    description: 'Welcome to your new job in hell. Step into the shoes of Infernando and discover an office where shifts, upgrades, and donuts take on a whole new meaning. A first-person incremental simulation with dark corporate humor.',
    tags: ['Hellish office', 'Dark humor', 'Incremental progression'],
    note: 'In development for PC. The initial concept focuses on Gluttony. Concept art, not a gameplay screenshot. No release date announced.'
  },
  dev: {
    title: 'Dev Inc.', meta: 'PC · CODING INCREMENTAL', image: 'assets/dev.svg',
    description: 'Your career starts with a single line. Write code, upgrade your equipment, automate with scripts, and move between companies to reach new heights. An incremental game that turns an IDE into your playground. No coding knowledge required.',
    tags: ['IDE interface', 'Automation', 'Career progression'],
    note: 'In development for PC. The design and systems are still taking shape. Concept art, not a gameplay screenshot. No release date announced.'
  },
  universe: {
    title: 'Destroy the Universe', meta: 'PC · CLICKER / SCI-FI', image: 'assets/universe.svg',
    description: 'The villain has already won. All that remains is a promise: destroy the universe, atom by atom. Increase your output, travel through time, and discover how far an obsession can take you in this sci-fi incremental with a comic-book art direction.',
    tags: ['Cosmic scale', 'Time travel', 'A villain’s story'],
    note: 'In development for PC. Concept art, not a gameplay screenshot. No release date announced.'
  },
  prisma: {
    title: 'Prisma', meta: 'MOBILE · PUZZLE / MATCH-3', image: 'assets/prisma.svg',
    description: 'One swap can change everything. Match shapes, create special pieces, and chain cascades to reach each goal. Between levels, choose upgrades and explore their synergies across a campaign of eight worlds and 24 levels.',
    tags: ['Cascades and specials', 'Upgrade synergies', 'Portrait layout'],
    note: 'Playable prototype, according to studio documentation. Prisma is a working title. Concept art, not a gameplay screenshot. No release date announced.'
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
    document.querySelector('#dialog-image').alt = 'Concept illustration of ' + game.title;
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
