const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.topbar nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const filters=document.querySelectorAll('.filter'),pubs=document.querySelectorAll('.publication');filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;let count=0;pubs.forEach(p=>{const show=f==='all'||p.dataset.category===f;p.hidden=!show;if(show)count++});document.getElementById('pub-count').textContent=String(count).padStart(2,'0')+' RECORDS'}));

const avatar=document.getElementById('avatar-trigger');
if(avatar){avatar.addEventListener('click',()=>{avatar.classList.remove('is-active');void avatar.offsetWidth;avatar.classList.add('is-active');avatar.setAttribute('aria-pressed','true');window.setTimeout(()=>{avatar.classList.remove('is-active');avatar.setAttribute('aria-pressed','false')},2600)});}
