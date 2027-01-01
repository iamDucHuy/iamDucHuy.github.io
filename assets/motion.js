// Scroll reveals. Content stays visible if this script, or the browser features it needs, are missing.
(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],below=e=>e.getBoundingClientRect().top>innerHeight*.92;
// The huge top margin also reveals anything skipped by a jump link or the End key.
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  e.target.classList.add(e.target.classList.contains('pair')?'go':'in');e.target.classList.remove('wait')}),{rootMargin:'100000px 0px -8% 0px'});
// Stagger siblings that arrive together, up to three steps.
const reveal=(list,step)=>list.filter(below).forEach((e,i)=>{e.classList.add('rv');if(step)e.style.setProperty('--d',(i%4)*step+'ms');io.observe(e)});
reveal($('.band>.wrap>h2,.text>section,.about>*,.foot h2,.foot ul,.gridd>div'));
$('.proj').forEach(p=>reveal([...p.children],90));
reveal($('.skills tbody tr'),50);
$('.pair').filter(below).forEach(p=>{p.classList.add('wait');io.observe(p)});
// Drop the helper classes afterwards so hover effects start clean.
document.addEventListener('transitionend',e=>{const c=e.target.classList;if(c&&c.contains('rv')&&e.propertyName==='transform'){c.remove('rv','in');e.target.style.removeProperty('--d')}});
addEventListener('beforeprint',()=>$('.rv,.wait').forEach(e=>e.classList.remove('rv','wait')));
})();
