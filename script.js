// dzah-salwa.js
// Step logic identical pattern
function goToQuiz() {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
}
function finish() {
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('final').classList.remove('hidden');

  const text = `Terima kasih ya, Dzah Salwa 🌿💕
Udah sabar nemenin dan ngajarin dengan hati.
Ustadzah selalu yang terbaik memang.
Semoga Dzah selalu sehat, bahagia, dan dipermudah setiap urusan.
💚 from your student`;

  const target = document.getElementById('final-text');
  const typingSound = document.getElementById('typing-sound');
  const bgMusic = document.getElementById('bg-music');

  let i=0;
  target.innerHTML='';
  bgMusic.volume = 0.35;
  bgMusic.play();

  function typeWriter(){
    if(i < text.length){
      target.textContent += text.charAt(i);
      typingSound.currentTime = 0;
      typingSound.play();
      i++;
      setTimeout(typeWriter, 45);
    } else startConfetti();
  }
  typeWriter();
}

// confetti (soft green + white)
function startConfetti(){
  const duration = 5500;
  const end = Date.now() + duration;
  (function frame(){
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 50,
      origin: { x: Math.random(), y: Math.random() * 0.3 },
      colors: ['#9fe5c7','#dff6ec','#ffffff']
    });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

// gentle bg particles (circles slowly floating)
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
resize();
window.addEventListener('resize', resize);

let particles = Array.from({length: 40}, () => ({
  x: Math.random()*canvas.width,
  y: Math.random()*canvas.height,
  r: Math.random()*3+2,
  vy: Math.random()*0.3+0.15,
  alpha: Math.random()*0.5+0.2
}));

function resize(){
  canvas.width = innerWidth; canvas.height = innerHeight;
}

function loop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.fillStyle = `rgba(159,229,199,${p.alpha})`;
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y -= p.vy;
    if(p.y < -10){ p.y = canvas.height+10; p.x = Math.random()*canvas.width; }
  });
  requestAnimationFrame(loop);
}
loop();