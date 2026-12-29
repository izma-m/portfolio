/* Small behaviours for visitors. The page is complete without this file. */
window.Site=(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let io;
function wake(root){
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.sec[class*="an-"]:not(.an-none)',root).forEach(s=>{if(!s.offsetParent)return;if(!calm&&s.getBoundingClientRect().top>innerHeight*.95)s.classList.add('wait');io.observe(s)});
  const t=new Date(),d=[t.getFullYear(),t.getMonth()+1,t.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  $$('[data-until]',root).forEach(n=>{if(n.dataset.until<d)n.hidden=true});
}
function show(id,top){
  const pages=$$('.page');if(pages.length<2)return false;
  const p=pages.find(x=>x.id===id)||(id?null:pages[0]);if(!p)return false;
  pages.forEach(x=>{x.classList.toggle('on',x===p);x.classList.toggle('flip',!!top&&x===p)});
  document.getElementById('site').classList.toggle('inner',p!==pages[0]);
  const nav=p.dataset.nav||p.id;
  $$('.nav a').forEach(a=>a.getAttribute('href')==='#'+nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(top)scrollTo({top:0,behavior:'instant'});wake(p);return true;
}
let set=[],at=0,dlg;
function big(img){
  set=$$('.zoom',img.closest('.sec,.posthead'));at=set.indexOf(img);
  if(!dlg){dlg=document.createElement('dialog');dlg.className='big';dlg.innerHTML='<img alt=""><p></p><button data-b="-1">Previous</button><button data-b="0">Close</button><button data-b="1">Next</button>';document.body.append(dlg);
    dlg.onclick=e=>{const b=e.target.dataset.b;if(b==='0'||e.target===dlg)dlg.close();else if(b)turn(+b)};
    dlg.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}}
  turn(0);dlg.showModal();
}
function turn(n){at=(at+n+set.length)%set.length;const i=dlg.querySelector('img');i.src=set[at].currentSrc||set[at].src;i.alt=set[at].alt;dlg.querySelector('p').textContent=set[at].alt;$$('[data-b="-1"],[data-b="1"]',dlg).forEach(b=>b.hidden=set.length<2)}
function click(e){
  const img=e.target.closest('.zoom');if(img&&!img.closest('a')){big(img);return true}
  const t=e.target.closest('[data-turn]');if(t){const g=t.closest('.sec').querySelector('.grid');g.scrollBy({left:t.dataset.turn*g.clientWidth*.8,behavior:calm?'auto':'smooth'});return true}
  const w=e.target.closest('a.watch');if(w&&w.dataset.play&&!window.claude){e.preventDefault();const f=document.createElement('iframe');f.src=w.dataset.play+'?autoplay=1';f.allow='autoplay; fullscreen';f.title=w.textContent;w.replaceWith(f);return true}
}
async function pdf(a,e){ // inside Claude, a CV is handed over through the save box
  if(!window.claude)return;e.preventDefault();
  try{const d=await claude.use('downloads');if(!d)throw 0;const b=await(await fetch(a.href)).blob();await d.save({filename:'Izma-Mohammad-CV.pdf',data:b})}catch(x){if(!x||x.code!=='declined')location.href=a.href}
}
function start(){
  const site=document.getElementById('site');
  document.addEventListener('click',e=>{if(window.Studio)return;if(click(e))return;const a=e.target.closest('a[data-cv]');if(a)pdf(a,e)});
  document.addEventListener('submit',e=>{if(window.claude&&e.target.matches('.form')){e.preventDefault();e.target.querySelector('[role=status]').textContent='Messages can be sent from Izma’s own website. Here, please use the email address above.'}});
  if($$('.page').length>1){const r=()=>{if(!window.Studio)show(location.hash.slice(1),true)};addEventListener('hashchange',r);if(!show(location.hash.slice(1)))show('')}else wake(document);
  if(site.classList.contains('progress')){const b=document.createElement('div');b.className='bar';site.append(b);addEventListener('scroll',()=>{b.style.scale=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+' 1'},{passive:true})}
}
return{start,show,wake,click};
})();
Site.start();