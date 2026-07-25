// Typing Speed Test — Vanilla JS
(() => {
  const PARAGRAPHS = [
    'The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet and is great for testing typing speed.',
    'In the quiet village, the baker rose early to prepare warm bread, filling the air with the comforting scent of yeast and sugar.',
    'Technology advances swiftly, and with each new tool people find fresh ways to solve old problems and explore creative possibilities.',
    'A sudden rain shower cooled the hot afternoon; children splashed through puddles while umbrellas bloomed like colorful flowers.',
    'She opened the old book and found a letter tucked inside, its edges yellowed and ink faded but the words still clear and kind.'
  ];
  const DEFAULT_DURATION = 30; // seconds

  // Elements
  const textDisplay = document.getElementById('textDisplay');
  const input = document.getElementById('input');
  const timerEl = document.getElementById('timer');
  const durationSelect = document.getElementById('durationSelect');
  const wpmEl = document.getElementById('wpm');
  const accEl = document.getElementById('accuracy');
  const progressEl = document.getElementById('progress');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const themeToggle = document.getElementById('themeToggle');
  const leaderboardList = document.getElementById('leaderboardList');
  const clearLb = document.getElementById('clearLb');
  const confettiCanvas = document.getElementById('confettiCanvas');

  let target = '';
  let typed = '';
  let startTime = null;
  let timer = null;
  let TOTAL_DURATION = DEFAULT_DURATION;
  let timeLeft = TOTAL_DURATION;
  let finished = false;

  // --- Utilities ---
  function pickText(){
    const idx = Math.floor(Math.random() * PARAGRAPHS.length);
    return PARAGRAPHS[idx];
  }

  function renderText(){
    textDisplay.innerHTML = '';
    target.split('').forEach((ch, i)=>{
      const span = document.createElement('span');
      span.textContent = ch;
      span.dataset.index = i;
      textDisplay.appendChild(span);
    });
  }

  function updateHighlight(){
    const spans = textDisplay.querySelectorAll('span');
    spans.forEach((sp, i)=>{
      sp.classList.remove('correct','incorrect','current');
      const typedChar = typed[i];
      if(typedChar == null){
        if(i === typed.length) sp.classList.add('current');
      } else if(typedChar === sp.textContent){
        sp.classList.add('correct');
      } else {
        sp.classList.add('incorrect');
      }
    });
  }

  function calcStats(){
    const correctChars = Array.from(textDisplay.querySelectorAll('span')).filter((sp,i)=> typed[i]===sp.textContent).length;
    const typedCount = Math.max(typed.length,0);
    const elapsed = Math.max((Date.now() - (startTime||Date.now()))/1000, 0.001);
    const wpm = Math.round((correctChars/5) / (elapsed/60));
    const accuracy = typedCount === 0 ? 100 : Math.max(0, Math.round((correctChars/typedCount)*100));
    return {wpm, accuracy, correctChars, typedCount, elapsed};
  }

  function updateStats(){
    const s = calcStats();
    wpmEl.textContent = s.wpm;
    accEl.textContent = s.accuracy + '%';
  }

  function updateProgress(){
    const total = TOTAL_DURATION;
    const elapsed = total - timeLeft;
    const pct = Math.min(100, Math.round((elapsed / total) * 100));
    progressEl.style.width = pct + '%';
  }

  function startTimer(){
    if(timer) clearInterval(timer);
    TOTAL_DURATION = parseInt(durationSelect?.value || DEFAULT_DURATION, 10) || DEFAULT_DURATION;
    if(!startTime) startTime = Date.now(); else startTime = Date.now();
    timeLeft = TOTAL_DURATION;
    timerEl.textContent = timeLeft + 's';
    timer = setInterval(()=>{
      const elapsed = Math.floor((Date.now() - startTime)/1000);
      timeLeft = Math.max(TOTAL_DURATION - elapsed, 0);
      timerEl.textContent = timeLeft + 's';
      updateProgress();
      updateStats();
      if(timeLeft <= 0){
        endTest();
      }
    },200);
  }

  function endTest(){
    if(timer) clearInterval(timer);
    finished = true;
    input.blur();
    updateStats();
    saveScore();
    fireConfetti();
  }

  // --- Leaderboard ---
  function loadLeaderboard(){
    try{ return JSON.parse(localStorage.getItem('typing_leaderboard')||'[]'); }catch(e){return []}
  }

  function saveLeaderboard(list){
    localStorage.setItem('typing_leaderboard', JSON.stringify(list.slice(0,5)));
    renderLeaderboard();
  }

  function renderLeaderboard(){
    const list = loadLeaderboard();
    leaderboardList.innerHTML = '';
    list.forEach((item, idx)=>{
      const li = document.createElement('li');
      const left = document.createElement('div'); left.className='score-left';
      const medal = document.createElement('div'); medal.className='medal';
      medal.textContent = idx===0? '🥇' : idx===1? '🥈' : idx===2? '🥉' : '🏅';
      const info = document.createElement('div');
      info.innerHTML = `<div><strong>${item.wpm} WPM</strong> · ${item.accuracy}%</div><div class="muted small">${new Date(item.at).toLocaleString()}</div>`;
      left.appendChild(medal); left.appendChild(info);
      const rank = document.createElement('div'); rank.className='rank-badge'; rank.textContent = rankFor(item.wpm);
      li.appendChild(left); li.appendChild(rank);
      leaderboardList.appendChild(li);
    });
  }

  function saveScore(){
    const s = calcStats();
    const score = {wpm:s.wpm, accuracy:s.accuracy, at: Date.now()};
    const list = loadLeaderboard();
    list.push(score);
    list.sort((a,b)=> b.wpm - a.wpm || b.accuracy - a.accuracy);
    saveLeaderboard(list);
  }

  function clearLeaderboard(){
    localStorage.removeItem('typing_leaderboard');
    renderLeaderboard();
  }

  function rankFor(wpm){
    if(wpm <= 20) return '🐢 Slow Turtle';
    if(wpm <= 40) return '🚶 Walking Human';
    if(wpm <= 60) return '🏃 Speed Runner';
    if(wpm <= 80) return '🚀 Rocket Typist';
    return '⚡ Keyboard Ninja';
  }

  // --- Confetti ---
  function fireConfetti(){
    const canvas = confettiCanvas;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = innerWidth;
    let H = canvas.height = innerHeight;
    const pieces = [];
    for(let i=0;i<120;i++) pieces.push({x:Math.random()*W,y:Math.random()*-H, vx:(Math.random()-0.5)*6, vy:Math.random()*6+2, size:Math.random()*8+4, color:`hsl(${Math.random()*360} 80% 60%)`, rot:Math.random()*360, vr:Math.random()*6-3});

    let t = 0;
    function frame(){
      ctx.clearRect(0,0,W,H);
      pieces.forEach(p=>{
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
        ctx.fillStyle = p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
        ctx.restore();
      });
      t += 1;
      if(t < 240) requestAnimationFrame(frame);
      else ctx.clearRect(0,0,W,H);
    }
    frame();
    window.addEventListener('resize', ()=>{W=canvas.width=innerWidth;H=canvas.height=innerHeight});
  }

  // --- Handlers ---
  input.addEventListener('input', e=>{
    if(finished) return;
    const val = input.value.replace(/\n/g,'');
    // prevent pasting long text
    if(val.length - typed.length > 1) return input.value = typed;
    typed = val;
    if(!startTime) startTimer();
    updateHighlight();
    updateStats();
    if(typed.length >= target.length){
      endTest();
    }
  });

  // handle keydown for backspace / focus
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Tab') return;
    if(document.activeElement !== input) input.focus();
  });

  startBtn.addEventListener('click', ()=>{
    resetTest(); input.focus(); startTimer();
  });

  restartBtn.addEventListener('click', ()=> resetTest());

  themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light')? '🌞' : '🌙';
  });

  clearLb.addEventListener('click', ()=>{ if(confirm('Clear leaderboard?')) clearLeaderboard(); });

  if(durationSelect){
    durationSelect.addEventListener('change', ()=> resetTest());
  }

  function resetTest(){
    if(timer) clearInterval(timer);
    finished = false; typed = ''; startTime = null;
    TOTAL_DURATION = parseInt(durationSelect?.value || DEFAULT_DURATION, 10) || DEFAULT_DURATION;
    timeLeft = TOTAL_DURATION; timerEl.textContent = timeLeft + 's';
    startBtn.textContent = 'Start';
    target = pickText(); renderText(); updateHighlight(); updateStats(); progressEl.style.width = '0%'; input.value = '';
  }

  // init
  resetTest(); renderLeaderboard();

  // expose for testing
  window._typingReset = resetTest;

  // small UX: click on text area focuses input
  textDisplay.addEventListener('click', ()=> input.focus());
  document.querySelector('.test-area').addEventListener('click', ()=> input.focus());

})();
// Small interactions: smooth scroll and subtle parallax for the hero scene
document.addEventListener('DOMContentLoaded',()=>{
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const target = document.querySelector(a.getAttribute('href'))
      if(target){
        e.preventDefault()
        target.scrollIntoView({behavior:'smooth',block:'start'})
      }
    })
  })

  // Subtle parallax: move the sun slightly on pointer move
  const scene = document.querySelector('.scene')
  const sun = document.querySelector('.sun')
  if(scene && sun){
    scene.addEventListener('pointermove', e=>{
      const rect = scene.getBoundingClientRect()
      const nx = (e.clientX - rect.left)/rect.width - 0.5
      const ny = (e.clientY - rect.top)/rect.height - 0.5
      sun.style.transform = `translate(${nx*8}px,${ny*-6}px)`
    })
    scene.addEventListener('pointerleave', ()=> sun.style.transform = '')
  }
})
