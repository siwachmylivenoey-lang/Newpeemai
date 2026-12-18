// ตั้งเป้าหมายวันปีใหม่ที่ต้องการนับถอยหลัง
const targetYear = 2027;
const targetDate = new Date(targetYear, 0, 1, 0, 0, 0);

function updateTimer() {
  let remaining = targetDate - new Date();
  if (remaining <= 0) {
    document.getElementById('timerCaption').textContent = `HAPPY NEW YEAR ${targetYear}!`;
    ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  Object.entries(values).forEach(([id,value]) => {
    document.getElementById(id).textContent = String(value).padStart(id === 'days' ? 3 : 2,'0');
  });
}
updateTimer();
setInterval(updateTimer, 1000);

// เมนูบนโทรศัพท์
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('nav').classList.remove('open');
}));

// เช็กลิสต์เป้าหมายปีใหม่
const checks = [...document.querySelectorAll('.goal-check')];
function updateProgress() {
  const done = checks.filter(c => c.checked).length;
  document.getElementById('progress').style.width = `${done / checks.length * 100}%`;
  document.getElementById('progressLabel').textContent = `สำเร็จแล้ว ${done} / ${checks.length} เป้าหมาย`;
}
checks.forEach(c => c.addEventListener('change', updateProgress));

// QR Code จะสร้างจาก URL ของหน้าเว็บจริงอัตโนมัติ
const pageUrl = window.location.href.split('#')[0];
document.getElementById('pageAddress').textContent = pageUrl;
function createQR() {
  const target = document.getElementById('qrcode');
  if (typeof QRCode === 'undefined') {
    target.innerHTML = '<div class="qr-placeholder">!</div>';
    return;
  }
  target.innerHTML = '';
  new QRCode(target, {
    text: pageUrl,
    width: 190,
    height: 190,
    colorDark: '#101d2c',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
}
createQR();

document.getElementById('copyLink').addEventListener('click', async () => {
  const button = document.getElementById('copyLink');
  try {
    await navigator.clipboard.writeText(pageUrl);
    button.textContent = 'คัดลอกลิงก์แล้ว ✓';
  } catch (e) {
    button.textContent = 'คัดลอกลิงก์: ' + pageUrl;
  }
});

// ดอกไม้ไฟ
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener('resize', resize);
resize();
function burst(x,y) {
  const palette = ['#f4d995','#e5b761','#ffffff','#9ed6d0','#e9a982'];
  for (let i=0;i<72;i++) {
    const a = Math.random()*Math.PI*2, speed = 1+Math.random()*4.5;
    particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:65+Math.random()*25,max:90,size:1+Math.random()*2,color:palette[Math.floor(Math.random()*palette.length)]});
  }
}
function animate() {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  particles = particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=.025; p.vx*=.99; p.life--;
    ctx.globalAlpha=Math.max(0,p.life/p.max); ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha=1; requestAnimationFrame(animate);
}
animate();
document.getElementById('celebrate').addEventListener('click',()=>{
  burst(innerWidth*.25,innerHeight*.32);
  burst(innerWidth*.5,innerHeight*.2);
  burst(innerWidth*.75,innerHeight*.3);
});
setTimeout(()=>burst(innerWidth*.8,innerHeight*.2),1000);
setTimeout(()=>burst(innerWidth*.2,innerHeight*.25),2200);
