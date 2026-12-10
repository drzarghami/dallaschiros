// Dallas Chiros site script
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr=document.getElementById('hdr'),bar=document.querySelector('.progress');
const par=[...document.querySelectorAll('[data-speed]')];
const heroIn=document.querySelector('.hero-grid > div:first-child');
let ticking=false;
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  hdr.classList.toggle('scrolled',y>10);
  if(bar)bar.style.transform='scaleX('+(max>0?y/max:0)+')';
  if(!reduce){
    par.forEach(el=>{const r=el.getBoundingClientRect();const c=r.top+r.height/2-innerHeight/2;el.style.transform='translate3d(0,'+(-c*parseFloat(el.dataset.speed)).toFixed(1)+'px,0)'});
    if(heroIn&&y<900){heroIn.style.transform='translateY('+(y*.25)+'px)';heroIn.style.opacity=Math.max(0,1-y/650)}
  }
  ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});
onScroll();
// reveal on scroll + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.count').forEach(c=>{
    if(c.dataset.done)return;c.dataset.done=1;
    const to=+c.dataset.to,t0=performance.now();
    const step=t=>{const p=Math.min((t-t0)/1400,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  });
  io.unobserve(e.target);
}),{threshold:.12});
document.querySelectorAll('.reveal:not(.clip)').forEach(el=>io.observe(el));
// clip-path reveals are triggered by their container
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.querySelectorAll(':scope > .clip').forEach(c=>c.classList.add('in'));io2.unobserve(e.target)}),{threshold:.15});
new Set([...document.querySelectorAll('.reveal.clip')].map(c=>c.parentElement)).forEach(p=>io2.observe(p));
// rotating words (home)
const words=[...document.querySelectorAll('.rotator span')];
if(words.length){let wi=0;setInterval(()=>{const cur=words[wi];cur.classList.remove('on');cur.classList.add('off');
  wi=(wi+1)%words.length;const nx=words[wi];nx.classList.remove('off');void nx.offsetWidth;nx.classList.add('on');
  setTimeout(()=>cur.classList.remove('off'),650)},2600);}
// thank-you state (contact)
const f=document.getElementById('cform');
if(f&&location.hash==='#thanks'){f.style.display='none';document.getElementById('thanks').style.display='block'}

// mobile menu
const mb=document.querySelector('.menu-btn');
if(mb){mb.addEventListener('click',()=>{const o=hdr.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
  document.querySelectorAll('#mainnav a').forEach(a=>a.addEventListener('click',()=>{hdr.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
  addEventListener('keydown',e=>{if(e.key==='Escape')hdr.classList.remove('open')});}
