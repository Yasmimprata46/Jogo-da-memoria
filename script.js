// Protótipo: Jogo da Memória (12 cartas = 6 pares)
// Substitua 'cardsData' por imagens/palavras validadas pela comunidade.

const cardsData = [
  { id: 'arvore', label: 'Árvore', icon: '🌳', indigenous: 'palavra indígena (substituir)' },
  { id: 'rio', label: 'Rio', icon: '🌊', indigenous: 'palavra indígena (substituir)' },
  { id: 'pássaro', label: 'Pássaro', icon: '🐦', indigenous: 'palavra indígena (substituir)' },
  { id: 'tatu', label: 'Tatu', icon: '🦔', indigenous: 'palavra indígena (substituir)' },
  { id: 'sol', label: 'Sol', icon: '☀️', indigenous: 'palavra indígena (substituir)' },
  { id: 'flor', label: 'Flor', icon: '🌺', indigenous: 'palavra indígena (substituir)' }
];

let deck = [];
let firstCard = null, secondCard = null;
let lock = false;
let moves = 0;
let matches = 0;
let timerInterval = null;
let seconds = 0;
const board = document.getElementById('game');
const movesEl = document.getElementById('moves');
const timeEl = document.getElementById('time');
const restartBtn = document.getElementById('restart');

function init(){
  resetState();
  buildDeck();
  renderBoard();
  startTimer();
}

function resetState(){
  clearInterval(timerInterval);
  seconds = 0;
  timeEl.textContent = '0s';
  moves = 0;
  movesEl.textContent = '0';
  firstCard = null;
  secondCard = null;
  lock = false;
  matches = 0;
}

function buildDeck(){
  // duplicate and shuffle
  deck = [...cardsData, ...cardsData].map((c, idx) => ({...c, uuid: c.id + '-' + idx}));
  deck = shuffle(deck);
}

function shuffle(array){
  for(let i=array.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function renderBoard(){
  board.innerHTML = '';
  deck.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.dataset.uuid = card.uuid;
    cardEl.dataset.id = card.id;
    cardEl.innerHTML = `
      <div class="card-inner" role="button" aria-pressed="false" tabindex="0">
        <div class="card-face card-back" aria-hidden="false">?</div>
        <div class="card-face card-front" aria-hidden="true">
          <div class="icon">${card.icon}</div>
          <div class="label">${card.label}</div>
          <div class="sub">${card.indigenous}</div>
        </div>
      </div>`;
    cardEl.addEventListener('click', () => onCardClick(cardEl));
    cardEl.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') onCardClick(cardEl); });
    board.appendChild(cardEl);
  });
}

function onCardClick(cardEl){
  if (lock) return;
  if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

  flip(cardEl);

  if (!firstCard){
    firstCard = cardEl;
    return;
  }
  secondCard = cardEl;
  moves++;
  movesEl.textContent = moves;
  checkMatch();
}

function flip(el){
  el.classList.add('flipped');
  el.querySelector('.card-inner').setAttribute('aria-pressed','true');
}

function unflip(el){
  el.classList.remove('flipped');
  el.querySelector('.card-inner').setAttribute('aria-pressed','false');
}

function checkMatch(){
  const idA = firstCard.dataset.id;
  const idB = secondCard.dataset.id;
  if (idA === idB){
    // matched
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    matches++;
    firstCard = null;
    secondCard = null;
    if (matches === cardsData.length) gameWon();
  } else {
    lock = true;
    setTimeout(() => {
      unflip(firstCard);
      unflip(secondCard);
      firstCard = null;
      secondCard = null;
      lock = false;
    }, 900);
  }
}

function startTimer(){
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    seconds++;
    timeEl.textContent = `${seconds}s`;
  },1000);
}

function gameWon(){
  clearInterval(timerInterval);
  setTimeout(() => {
    alert(`Parabéns! Você venceu em ${moves} movimentos e ${seconds} segundos.`);
  }, 250);
}

// Restart
restartBtn.addEventListener('click', () => {
  init();
});

// init on load
window.addEventListener('load', init);
