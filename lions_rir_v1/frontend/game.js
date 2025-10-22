const board=document.getElementById('board');
const timerEl=document.getElementById('timer');
const scoreEl=document.getElementById('score');
const splash=document.getElementById('splash');
const game=document.getElementById('game');

let flipped=[],score=0,timeLeft=60,timer;
const ingredients=['🍅','🧀','🥬','🍞','🍄','🥩'];
const deck=[...ingredients,...ingredients].sort(()=>Math.random()-0.5);

function startGame(){
  splash.classList.add('hidden'); game.classList.remove('hidden');
  deck.forEach(sym=>{const c=document.createElement('div'); c.className='card'; c.dataset.symbol=sym; c.onclick=flipCard; board.appendChild(c);});
  timer=setInterval(updateTimer,1000);
}
function flipCard(){
  if(flipped.length===2||this.classList.contains('flipped'))return;
  this.textContent=this.dataset.symbol; this.classList.add('flipped'); flipped.push(this);
  if(flipped.length===2) setTimeout(checkMatch,500);
}
function checkMatch(){
  const [a,b]=flipped;
  if(a.dataset.symbol===b.dataset.symbol){
    score+=10; scoreEl.textContent=score; flipped=[];
    if(document.querySelectorAll('.card.flipped').length===deck.length){ clearInterval(timer); alert('Ты собрал все ингредиенты! 🦁'); }
  }else{
    a.textContent=''; b.textContent=''; a.classList.remove('flipped'); b.classList.remove('flipped'); flipped=[];
  }
}
function updateTimer(){
  timeLeft--; timerEl.textContent=timeLeft;
  if(timeLeft<=0){ clearInterval(timer); alert('Время вышло!'); }
}
setTimeout(startGame,2000);
