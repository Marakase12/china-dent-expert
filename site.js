const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => {
  const open = !nav.classList.contains('is-open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.header')) setMenu(false);
});
matchMedia('(max-width: 980px)').addEventListener('change', () => setMenu(false));

const descriptions = {
  implant: 'Если вы хотите восстановить один или несколько зубов, запишитесь на консультацию к имплантологу. При планировании поездки обсудим с клиникой, сколько визитов может понадобиться.',
  bridge: 'В клинике можно обсудить установку коронок, мостов и съёмных протезов. Перед поездкой уточним, сколько времени отвести на осмотр и примерку.',
  therapy: 'Можно записаться на осмотр, лечение кариеса или замену пломбы. При звонке расскажите, что вас беспокоит, чтобы мы помогли выбрать специалиста.',
  smile: 'На консультации можно обсудить цвет и форму зубов, а также восстановление сколов. Врач объяснит, какие варианты подойдут в вашем случае.'
};

const detail = document.querySelector('.detail');
const title = detail.querySelector('h2');
const description = detail.querySelector('p');

for (const card of document.querySelectorAll('.service')) {
  card.addEventListener('click', () => {
    detail.dataset.service = card.dataset.service;
    title.textContent = card.querySelector('.service-name').textContent;
    description.textContent = descriptions[card.dataset.service];
    detail.showModal();
  });
}

detail.addEventListener('click', (event) => {
  if (event.target !== detail) return;
  const bounds = detail.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) detail.close();
});
