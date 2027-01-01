{
const C=window.INVITE, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let burst=null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, B=document.body;
document.documentElement.classList.add('js');

/* text from config */
$$('[data-t]').forEach(e=>e.textContent=C[e.dataset.t]||'');
document.title=`${C.first} & ${C.second} wedding`;
const to=(new URLSearchParams(location.search).get('to')||'').slice(0,60);
if(to){const g=$('#guest');g.textContent='Dear '+to;g.hidden=false}

/* the date as written at the venue, whatever the guest's time zone */
const wall=new Date(C.start.slice(0,10)+'T00:00:00Z'), fmt=o=>wall.toLocaleDateString('en-GB',{timeZone:'UTC',...o});
$('#wd').textContent=fmt({weekday:'long'});$('#dn').textContent=fmt({day:'numeric'});$('#my').textContent=fmt({month:'long',year:'numeric'});

/* doors */
scrollTo(0,0); if('scrollRestoration' in history)history.scrollRestoration='manual';
const main=$('main'); main.inert=true;
let song;
$('#open').onclick=()=>{
  if(B.classList.contains('opened'))return;
  B.classList.add('opened'); main.inert=false;
  if(C.music){
    song=new Audio(C.music);song.loop=true;song.volume=.5;
    $('#sound').hidden=false;play();
  }
  setTimeout(()=>{B.classList.add('gone');B.classList.remove('closed');watch()},calm?50:3650);
};
/* music: the guest's own on/off choice is kept; leaving the page always silences it */
let wanted=true;
const label=()=>$('#sound').setAttribute('aria-pressed',wanted);
const play=()=>song.play().catch(e=>{if(e.name!=='AbortError'){wanted=false;label()}});
$('#sound').onclick=()=>{wanted=!wanted;label();wanted?play():song.pause()};
document.addEventListener('visibilitychange',()=>{if(!song)return;if(document.hidden)song.pause();else if(wanted)play()});
addEventListener('pagehide',()=>song&&song.pause());
addEventListener('pageshow',e=>{if(e.persisted&&song&&wanted)play()});

/* events */
C.events.forEach((v,i)=>{
  const a=document.createElement('article');a.className='card rise';
  a.innerHTML='<svg class="shape" aria-hidden="true"><path/><path/></svg><img class="bloom '+(i%2?'l':'r')+'" src="assets/rose-'+(i%2?'bl':'tr')+'.webp" alt="">';
  const add=(t,x)=>{const n=document.createElement(t);n.textContent=x;a.append(n);return n};
  add('h3',v.name);add('p',v.date);add('p',v.time);
  const o=new Image;o.src='assets/laurel.webp';o.alt='';o.className='laurel';a.append(o);
  add('b',v.venue);add('p',v.place);
  const l=add('a','Get directions');l.className='btn';l.target='_blank';l.rel='noopener';
  l.href=v.map||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.venue+', '+v.place);
  l.setAttribute('aria-label','Get directions to '+v.venue);
  $('#list').append(a);
});

/* card outline: the scalloped arch of the palace doors */
const scallop=(w,h,m)=>{
  const x=f=>(m+(w-2*m)*f).toFixed(1), y=f=>(m+w*f).toFixed(1), A=(r,X,Y)=>`A${w*r} ${w*r} 0 0 1 ${X} ${Y}`, b=(h-m).toFixed(1);
  return `M${x(0)} ${b}V${y(.34)}${A(.12,x(.055),y(.225))}${A(.12,x(.16),y(.13))}${A(.13,x(.3),y(.075))}C${x(.39)} ${y(.07)} ${x(.46)} ${y(.045)} ${x(.5)} ${y(0)}C${x(.54)} ${y(.045)} ${x(.61)} ${y(.07)} ${x(.7)} ${y(.075)}${A(.13,x(.84),y(.13))}${A(.12,x(.945),y(.225))}${A(.12,x(1),y(.34))}V${b}Z`;
};
const shape=new ResizeObserver(es=>es.forEach(({target:c})=>{
  const w=c.offsetWidth,h=c.offsetHeight,s=c.querySelector('.shape');if(!w)return;
  s.setAttribute('viewBox',`0 0 ${w} ${h}`);[...s.children].forEach((p,i)=>p.setAttribute('d',scallop(w,h,i?(w<140?5:9):1)));
}));
$$('.card').forEach(c=>shape.observe(c));

/* directions */
if(!C.directions)$('#reach').hidden=true;
else{
  const d=C.directions;
  $('#wv').textContent=d.venue;$('#wa').textContent=d.address;
  $('#wgo').href=d.map||'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(d.venue+', '+d.address);
}

/* golden arch: same curve as the artwork, stretched to fit the words */
const arch=$('#arch');
const draw=()=>{
  const h=arch.clientHeight/(arch.clientWidth/476);
  const d=`M238 0C330 0 476 20 476 170V${h}H0V172C0 125 28 101 60 99C61 88 66 84 72 78C100 20 160 0 238 0Z`;
  $('#archline').setAttribute('viewBox',`0 0 476 ${h}`);
  $$('#archline path').forEach(p=>p.setAttribute('d',d));
};
new ResizeObserver(draw).observe(arch);draw();

/* reveal on scroll, started once the doors are open */
function watch(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  [...$$('.rise'),arch].forEach(e=>io.observe(e));
}

/* countdown */
const t0=+new Date(C.start), t1=+new Date(C.end), box=$('#count');
const cells=['Days','Hours','Minutes','Seconds'].map(n=>{const d=document.createElement('div'),b=document.createElement('b');d.className='tile';d.innerHTML='<svg class="shape" aria-hidden="true"><path/><path/></svg>';d.append(b,n);box.append(d);shape.observe(d);return b});
const mainEvent=C.events.find(e=>/nikah|wedding|ceremony/i.test(e.name))||C.events[0];
$('#where').textContent=`${mainEvent.name} at ${mainEvent.venue}, ${mainEvent.time}`;
const tick=()=>{
  const s=Math.floor((t0-Date.now())/1000);
  if(s<=0){box.style.display='block';box.textContent=Date.now()<t1?'Today is the day':'Thank you for celebrating with us';clearInterval(timer);return}
  [s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>cells[i].textContent=i?String(Math.floor(v)).padStart(2,'0'):Math.floor(v));
};
const timer=setInterval(tick,1000);tick();

/* scratch the foil to reveal the date */
{
  const medal=$('#medal'),f=$('#foil'),x=f.getContext('2d'),N=12,hit=new Set;let s=0,from=null,done=false;
  const paint=()=>{
    if(done||hit.size)return; s=f.clientWidth; if(!s)return;
    const r=Math.min(2,devicePixelRatio);f.width=f.height=s*r;x.setTransform(r,0,0,r,0,0);
    const g=x.createLinearGradient(0,0,s,s);[['0','#b97c7c'],['.25','#f0cdc6'],['.45','#c58c8a'],['.65','#f6dcd4'],['1','#ab6c70']].forEach(c=>g.addColorStop(+c[0],c[1]));
    x.fillStyle=g;x.fillRect(0,0,s,s);
    for(let i=0;i<1500;i++){x.fillStyle=i%3?'#fff3ee':'#8c4a50';x.globalAlpha=Math.random()*.5;x.fillRect(Math.random()*s,Math.random()*s,1.3,1.3)}
    x.globalAlpha=1;x.strokeStyle='#fff3ee';x.lineWidth=1.2;x.beginPath();x.arc(s/2,s/2,s*.42,0,7);x.stroke();
    x.fillStyle='#4f1a25';x.textAlign='center';x.textBaseline='middle';x.font=`${s*.16}px "Pinyon Script",cursive`;x.fillText('Scratch here',s/2,s/2);
  };
  const reveal=()=>{if(done)return;done=true;document.body.classList.add('dated');burst&&burst(medal)};
  const rub=e=>{
    const b=f.getBoundingClientRect(),k=s/b.width,p=[(e.clientX-b.left)*k,(e.clientY-b.top)*k];from=from||p;
    x.globalCompositeOperation='destination-out';x.lineWidth=s*.17;x.lineCap='round';x.beginPath();x.moveTo(...from);x.lineTo(p[0]+.1,p[1]);x.stroke();x.globalCompositeOperation='source-over';
    for(let t=0;t<=1;t+=.25){const c=from.map((v,i)=>Math.floor((v+(p[i]-v)*t)/s*N));if(c.every(v=>v>=0&&v<N))hit.add(c[0]+','+c[1])}
    from=p;if(hit.size>N*N*.27)reveal();
  };
  f.onpointerdown=e=>{try{f.setPointerCapture(e.pointerId)}catch{}from=null;rub(e);f.onpointermove=rub};
  f.onpointerup=f.onpointercancel=()=>{f.onpointermove=null};
  $('#show').onclick=()=>{reveal();$('#ics').focus({preventScroll:true})};
  new ResizeObserver(paint).observe(f);document.fonts&&document.fonts.load('30px "Pinyon Script"').then(paint,()=>{});
}

/* calendar file */
$('#ics').onclick=()=>{
  const z=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,''), q=s=>s.replace(/([\\;,])/g,'\\$1');
  const v=mainEvent;
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding//Invitation//EN','BEGIN:VEVENT','UID:'+t0+'@invitation','DTSTAMP:'+z(Date.now()),'DTSTART:'+z(t0),'DTEND:'+z(t1),
    'SUMMARY:'+q(`${C.first} & ${C.second} wedding`),'LOCATION:'+q(v.venue+', '+v.place),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='wedding.ics';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};

/* reply */
if(!C.whatsapp)$('#rsvp').hidden=true;
let n=2;const set=d=>{n=Math.min(12,Math.max(1,n+d));$('#gc').textContent=n};
$('#less').onclick=()=>set(-1);$('#more').onclick=()=>set(1);
$('#rsvp').onchange=()=>$('#guestsRow').hidden=$('#gn').checked;
$('#rsvp').onsubmit=e=>{
  e.preventDefault();
  const who=$('#rn').value.trim(); if(!who)return $('#rn').focus();
  const m=$('#gy').checked?`Joyfully accepting! ${who}, ${n} guest${n>1?'s':''}, for the wedding of ${C.first} & ${C.second}.`
    :`${who} will sadly miss the wedding of ${C.first} & ${C.second}, and sends warm wishes.`;
  open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`,'_blank','noopener');
};

if(!calm){
  /* depth */
  const L=$$('[data-p]').map(e=>({e,s:e.closest('section'),p:+e.dataset.p}));let due=false;
  const move=()=>{due=false;for(const{e,s,p}of L){const r=s.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)continue;
    const d=p<0?Math.min(0,innerHeight-r.bottom):Math.max(0,-r.top);e.style.transform=`translate3d(0,${(d*p).toFixed(1)}px,0)`}};
  addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(move)}},{passive:true});

  /* falling petals */
  const cv=$('#petals'),g=cv.getContext('2d');let W,H;
  const size=()=>{const r=Math.min(2,devicePixelRatio);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)};
  size();addEventListener('resize',size);
  const art=['#f3c3c4','#e9a9ad','#f9dcd6'].map(c=>{const k=document.createElement('canvas');k.width=k.height=48;const x=k.getContext('2d');
    const f=x.createLinearGradient(8,6,40,44);f.addColorStop(0,'#fff1ec');f.addColorStop(.5,c);f.addColorStop(1,'#c9868c');x.fillStyle=f;
    x.beginPath();x.moveTo(24,45);x.bezierCurveTo(2,30,4,6,19,4);x.quadraticCurveTo(24,8,28,3);x.bezierCurveTo(46,8,44,32,24,45);x.fill();return k});
  const R=Math.random,P=Array.from({length:15},()=>({x:R(),y:R()*1.1-.1,s:9+R()*13,v:16+R()*24,a:R()*6,w:.4+R()*.8,k:art[R()*3|0]}));
  let pop=[];
  burst=el=>{const b=el.getBoundingClientRect(),c=cv.getBoundingClientRect(),x=b.left+b.width/2-c.left,y=b.top+b.height/2;
    pop=Array.from({length:46},()=>{const a=R()*6.28,v=90+R()*330;return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-140,s:9+R()*15,a:R()*6,l:1,k:art[R()*3|0]}})};
  let last=performance.now();
  const fall=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;g.clearRect(0,0,W,H);
    for(const p of P){p.a+=dt*p.w;p.y+=p.v*dt/H;if(p.y>1.05){p.y=-.05;p.x=R()}
      g.save();g.translate(p.x*W+Math.sin(p.a)*26,p.y*H);g.rotate(p.a);g.scale(1,.35+.65*Math.abs(Math.cos(p.a*1.3)));g.globalAlpha=Math.min(.9,.12+Math.abs(p.x-.5)*2);g.drawImage(p.k,-p.s/2,-p.s/2,p.s,p.s);g.restore()}
    for(const p of pop){p.l-=dt*.42;p.vx*=1-dt*1.4;p.vy+=(130-p.vy)*dt*1.5;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*3;
      if(p.l<=0)continue;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,.3+.7*Math.abs(Math.cos(p.a)));g.globalAlpha=Math.min(1,p.l*2);g.drawImage(p.k,-p.s/2,-p.s/2,p.s,p.s);g.restore()}
    if(pop.length&&pop[0].l<=0)pop=[];
    requestAnimationFrame(fall)};
  requestAnimationFrame(fall);
}
}
