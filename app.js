// Customize the experience here. All text belongs to the greeting from Ash-ion.
const wishes=[
"May your laughter be a little louder and your worries a little lighter this year.",
"May every dream you carry take one beautiful step closer to coming true.",
"May the ordinary days surprise you with extraordinary little joys.",
"May you always remember how much you matter and how much you deserve to be appreciated.",
"May you find courage on hard days, and gentleness for yourself when things don't go as planned.",
"May 2027 bring new adventures, silly moments and memories worth keeping.",
"And my favourite wish: may you be genuinely, wonderfully happy, Ri-chan."
];
const letterText="As another year begins, I wanted to give you something different from a simple Happy New Year message. Something you could open whenever you wanted a little reminder of how special you are.\n\nI hope 2027 brings you peace, happiness, new opportunities and a thousand little reasons to smile. I hope we get to make more memories, laugh at the silly things and celebrate the good days together.\n\nWhatever this year brings, I hope it treats you kindly. Thank you for being you, Riddhi.\n\nHappy New Year, Ri-chan!";
const $=id=>document.getElementById(id);
let current=0, discovered=new Set(), typingTimer, envelopeTimer, opened=false, letterDone=false, autoCelebrate=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function go(n){
 if(n<0||n>4)return;
 clearTimeout(typingTimer);
 document.querySelectorAll('.scene').forEach((s,i)=>{s.hidden=i!==n;s.classList.toggle('active',i===n)});
 document.querySelectorAll('.progress span').forEach((p,i)=>{p.classList.toggle('active',i===n);p.classList.toggle('done',i<n)});
 current=n;$('back').hidden=n===0;window.scrollTo({top:0,behavior:'instant'});
 if(n===3)typeLetter();
 if(n===4){tick();if(Date.now()>=target&&!autoCelebrate){autoCelebrate=true;celebration()}}
}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.next))));
$('back').addEventListener('click',()=>go(current-1));
$('envelope').addEventListener('click',()=>{
 if(opened)return;opened=true;$('envelope').classList.add('open');$('envHint').textContent='A little magic for you ✧';
 envelopeTimer=setTimeout(()=>{$('envelopeMessage').hidden=false;},reduced?0:750);
});
const starPositions=[[22.5,17.6],[50,37.6],[77.5,17.6],[88,42],[69,64],[50,84.4],[12,42]];
starPositions.forEach(([x,y],i)=>{
 const b=document.createElement('button');b.type='button';b.className='star-button';b.textContent='✦';b.dataset.wishIndex=i;b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Reveal wish '+(i+1));b.setAttribute('aria-pressed','false');
 b.addEventListener('click',()=>{discovered.add(i);b.classList.add('found');b.setAttribute('aria-pressed','true');$('wishText').textContent=wishes[i];updateStarGuide();});$('starMap').append(b);
});
function updateStarGuide(){
 const count=discovered.size;
 const next=wishes.findIndex((_,i)=>!discovered.has(i));
 document.querySelectorAll('.star-button').forEach(b=>b.classList.toggle('guided',Number(b.dataset.wishIndex)===next));
 $('starCount').textContent=count+' / 7 wishes discovered';
 $('wishProgress').style.width=(count/7*100)+'%';
 $('letterButton').disabled=count!==7;
 $('starGuide').classList.toggle('complete',count===7);
 $('starGuideText').textContent=count===7?'You found them all, Ri-chan! A little letter awaits you ♡':count===0?'Psst… Ri-chan, tap the glowing stars! Each one holds a wish from Ash-ion.':'Keep tapping the glowing stars — '+(7-count)+' '+(7-count===1?'wish':'wishes')+' left!';
}
updateStarGuide();
function finishLetter(){clearTimeout(typingTimer);$('typedLetter').textContent=letterText;$('signature').hidden=false;$('skipTyping').hidden=true;letterDone=true;}
function typeLetter(){if(letterDone||reduced){finishLetter();return}let i=0;$('typedLetter').textContent='';$('signature').hidden=true;$('skipTyping').hidden=false;function step(){i=Math.min(i+3,letterText.length);$('typedLetter').textContent=letterText.slice(0,i);if(i<letterText.length)typingTimer=setTimeout(step,25);else finishLetter()}step();}
$('skipTyping').addEventListener('click',finishLetter);
const target=Date.parse('2027-01-01T00:00:00+05:30');
function tick(){const remaining=Math.max(0,target-Date.now());let s=Math.floor(remaining/1000);const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;for(const [id,v] of [['days',d],['hours',h],['minutes',m],['seconds',s]])$(id).textContent=String(v).padStart(2,'0');$('countdownBlock').hidden=remaining===0;$('finalEyebrow').textContent=remaining===0?'HERE’S TO A BEAUTIFUL NEW YEAR':'THE NEXT CHAPTER';if(remaining===0&&current===4&&!autoCelebrate){autoCelebrate=true;celebration()}}
setInterval(tick,250);tick();
const music=$('backgroundMusic');music.volume=1; // Audio file itself is attenuated to 15% for mobile compatibility.
let musicChoice=false;
function setMusicPlaying(){ $('musicLabel').textContent='Sound on';$('music').setAttribute('aria-pressed','true');$('music').setAttribute('aria-label','Mute background music'); }
document.querySelector('[data-next="1"]').addEventListener('click',()=>{if(!musicChoice&&music.paused){musicChoice=true;music.play().then(setMusicPlaying).catch(()=>{$('musicLabel').textContent='Tap for sound';});}});
$('music').addEventListener('click',async()=>{musicChoice=true;if(music.paused){try{await music.play();$('musicLabel').textContent='Sound on';$('music').setAttribute('aria-pressed','true');$('music').setAttribute('aria-label','Mute background music');}catch{$('musicLabel').textContent='Try again';}}else{music.pause();$('musicLabel').textContent='Sound off';$('music').setAttribute('aria-pressed','false');$('music').setAttribute('aria-label','Play background music');}});
for(let i=0;i<95;i++){const e=document.createElement('span');e.className='tiny-star';e.style.left=Math.random()*100+'%';e.style.top=Math.random()*100+'%';const z=Math.random()*2.3+.8;e.style.width=e.style.height=z+'px';e.style.setProperty('--delay',Math.random()*-5+'s');$('skyStars').append(e)}
const canvas=$('fireworks'),ctx=canvas.getContext('2d');let particles=[],raf=0,burstTimers=[],loveTimer,memeTimer;const colors=['#ffd7a1','#f6b5d8','#fdf6dc','#c4a4ff','#ffa5bd'];
function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}addEventListener('resize',resize);resize();
function burst(){const x=innerWidth*(.18+Math.random()*.64),y=innerHeight*(.12+Math.random()*.42),color=colors[Math.floor(Math.random()*colors.length)];for(let i=0;i<60;i++){const a=Math.random()*Math.PI*2,v=1+Math.random()*4.5;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:65+Math.random()*35,color});}if(!raf)raf=requestAnimationFrame(draw);}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.age<p.life);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.vy*=.99;p.age++;ctx.globalAlpha=1-p.age/p.life;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,1.7,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;raf=particles.length?requestAnimationFrame(draw):0;}
function revealLove(){
 $('lastLove').hidden=false;
 if(current===4)$('lastLove').scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'});
 if($('alwaysMeme').hidden){
  clearTimeout(memeTimer);
  memeTimer=setTimeout(()=>{
   $('alwaysMeme').hidden=false;
   if(current===4)$('alwaysMeme').scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'});
  },2000);
 }

}
function celebration(){
 clearTimeout(loveTimer);
 if(reduced){revealLove();return}
 if($('lastLove').hidden)loveTimer=setTimeout(revealLove,5700);
 burst();for(const t of burstTimers)clearTimeout(t);burstTimers=[];for(let i=1;i<9;i++)burstTimers.push(setTimeout(burst,i*480));for(let i=0;i<14;i++){const h=document.createElement('span');h.className='float-heart';h.textContent=i%3===0?'✦':'♡';h.style.left=Math.random()*96+'%';h.style.bottom='-32px';h.style.fontSize=16+Math.random()*18+'px';h.style.animationDelay=Math.random()*1.5+'s';document.body.append(h);setTimeout(()=>h.remove(),5700)}}
$('celebrate').addEventListener('click',celebration);
$('restart').addEventListener('click',()=>{clearTimeout(loveTimer);clearTimeout(memeTimer);$('lastLove').hidden=true;$('alwaysMeme').hidden=true;clearTimeout(envelopeTimer);for(const t of burstTimers)clearTimeout(t);burstTimers=[];particles=[];discovered.clear();document.querySelectorAll('.star-button').forEach(b=>{b.classList.remove('found');b.setAttribute('aria-pressed','false')});$('wishText').textContent='Some things are written in the stars.';updateStarGuide();opened=false;$('envelope').classList.remove('open');$('envelopeMessage').hidden=true;$('envHint').textContent='Tap the heart seal to open';letterDone=false;autoCelebrate=false;go(0)});
