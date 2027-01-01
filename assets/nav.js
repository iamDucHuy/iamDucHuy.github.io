// Back arrow: return to the previous page on this site, or follow the link when there isn't one.
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  let same=false;try{same=document.referrer&&new URL(document.referrer).origin===location.origin&&document.referrer.split('#')[0]!==location.href.split('#')[0]}catch(_){}
  if(same&&history.length>1){e.preventDefault();history.back()}}));
// Language switch: replace the page instead of adding a step to the back history.
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();location.replace(a.href.split('#')[0]+location.hash)}));
// Pinned menu: show its bottom line once the page has scrolled.
(b=>{if(!b)return;const f=()=>b.classList.toggle('on',scrollY>4);addEventListener('scroll',f,{passive:true});f()})(document.querySelector('.bar-top'));
