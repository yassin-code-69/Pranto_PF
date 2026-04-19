// ===== Particle Background =====
const canvas=document.getElementById('bg');
const ctx=canvas.getContext('2d');
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];
for(let i=0;i<80;i++){
  particles.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2,
    dx:(Math.random()-0.5),
    dy:(Math.random()-0.5)
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='rgba(0,120,255,0.7)';
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.x+=p.dx;
    p.y+=p.dy;
  });
  requestAnimationFrame(animate);
}
animate();

// ===== Smooth Scroll =====
const links = document.querySelectorAll('nav a');
links.forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth'});
    links.forEach(l=>l.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== Back to Top =====
const topBtn=document.getElementById('topBtn');
window.onscroll=()=>{
  topBtn.style.display = window.scrollY>300 ? 'block':'none';
}
topBtn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

// ===== Theme Toggle =====

// ===== Scroll Animation =====
const faders = document.querySelectorAll('.fade');
window.addEventListener('scroll', ()=>{
  faders.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add('show');
    }
  });
});