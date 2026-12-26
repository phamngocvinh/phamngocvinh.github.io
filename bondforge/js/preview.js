const select = selector => document.querySelector(selector);
const toggle = select('#toggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  select('#menu').classList.toggle('open', open);
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});
const links = [...document.querySelectorAll('#menu a')];
function highlightSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = links.filter(link => bottom || select(link.hash).getBoundingClientRect().top <= innerHeight * .36).pop();
  links.forEach(link => {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive:true});
highlightSection();

const findCard = id => window.BONDFORGE_DATA.cards.find(card => card.id === id);
const deck = ['H', 'Na', 'O', 'K', 'He'].map(findCard);
function face(card) {
  return `<img src="./assets/cards/${card.art}" alt="">
    <span class="mana" title="Mana">${card.mana}</span>
    <span class="name">${card.name}</span>
    <span class="symbol">${card.symbol}</span>
    <span class="atk" title="Attack">${card.attack}</span>
    <span class="hp" title="Health">${card.health}</span>`;
}
const fan = select('#fan');
const dots = select('#dots');
let current = 0;
function show(index) {
  current = (index + deck.length) % deck.length;
  fan.innerHTML = [-1,0,1].map(offset => {
    const card = deck[(current + offset + deck.length) % deck.length];
    return `<div class="face" data-position="${offset}" aria-hidden="${offset !== 0}">${face(card)}</div>`;
  }).join('');
  [...dots.children].forEach((dot,i) => dot.setAttribute('aria-pressed', i === current));
}
deck.forEach((card,i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', card.name);
  dot.onclick = () => show(i);
  dots.append(dot);
});
select('#prev').onclick = () => show(current - 1);
select('#next').onclick = () => show(current + 1);
let startX;
fan.ontouchstart = event => startX = event.touches[0].clientX;
fan.ontouchend = event => {
  const delta = event.changedTouches[0].clientX - startX;
  if (Math.abs(delta) > 40) show(current - Math.sign(delta));
};
show(0);

select('#stars').innerHTML = Array.from({length:240}, (_,i) => {
  const x = Math.random()*1080-540;
  const y = Math.random()*600-300;
  return `<circle cx="${x}" cy="${y}" r="${Math.random() ** 4 * 1.7 + .35}" fill="${i%3 ? '#ffce76' : '#71daff'}" opacity="${Math.random()}"/>`;
}).join('');
select('.gallery').innerHTML = ['Fe','H2O','CH4','spell_spark'].map(findCard).map(card =>
  `<details><summary><img loading="lazy" src="./assets/cards/${card.art}" alt="">${card.name}</summary>
  <p>${card.desc}</p></details>`
).join('');
