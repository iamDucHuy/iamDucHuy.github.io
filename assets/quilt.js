// Monthly revenue divided by that year's average month (Datathon 2026, simulated data)
(function(){
const VI=document.documentElement.lang==='vi',num=v=>VI?v.toFixed(2).replace('.',','):v.toFixed(2);
const M=VI?['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FULL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const D={2012:[,,,,,,1.06,1.29,1.05,.89,.79,.93],2013:[.66,.79,1.10,1.44,1.45,1.44,1.20,.84,.92,.83,.65,.66],2014:[.59,.70,1.18,1.49,1.57,1.33,1.08,1.25,.77,.78,.60,.67],2015:[.57,.77,1.09,1.65,1.53,1.37,1.08,.76,.98,.88,.65,.67],2016:[.67,.74,1.02,1.52,1.53,1.45,1.02,1.29,.83,.73,.60,.60],2017:[.60,.69,1.18,1.44,1.65,1.68,1.19,.74,.85,.83,.63,.53],2018:[.59,.72,1.10,1.43,1.70,1.76,1.18,1.26,.77,.65,.44,.40],2019:[.77,.90,1.28,1.43,1.52,1.45,1.05,.86,.88,.76,.58,.51],2020:[.54,.71,1.27,1.59,1.51,1.26,1.03,1.39,.90,.78,.52,.50],2021:[.53,.76,1.30,1.55,1.65,1.48,1.16,.79,.86,.76,.58,.58],2022:[.61,.81,1.41,1.45,1.43,1.39,1.01,1.16,.88,.77,.54,.54]};
const LO=[[238,241,240],[233,183,119],[185,100,10]],HI=[[238,241,240],[127,179,184],[11,95,107]];
function col(v){const r=v<1?LO:HI,t=Math.min(1,v<1?(1-v)/.6:(v-1)/.7)*2,i=Math.min(1,Math.floor(t)),f=t-i;return r[i].map((a,k)=>Math.round(a+(r[i+1][k]-a)*f));}
document.querySelectorAll('.quilt').forEach(q=>{
 const t=q.querySelector('table'),cap=q.querySelector('[data-read]'),rest=cap?cap.innerHTML:'';
 let h='<colgroup><col class="y">'+'<col>'.repeat(12)+'</colgroup><thead><tr><td></td>'+M.map(m=>`<th scope="col">${m}</th>`).join('')+'</tr></thead><tbody>';
 for(const y in D){h+=`<tr><th scope="row">${y}</th>`;for(let i=0;i<12;i++){const v=D[y][i];
  if(v==null){h+='<td class="none"></td>';continue}
  const c=col(v),dark=(c[0]*.3+c[1]*.59+c[2]*.11)<135;
  h+=`<td data-v="${v}" data-y="${y}" data-m="${i}" style="--m:${i};background:rgb(${c});color:${dark?'#fff':'#10272B'}"><span>${num(v)}</span></td>`}h+='</tr>'}
 t.innerHTML=h+'</tbody>';
 if(!cap)return;
 const show=e=>{const c=e.target.closest('td[data-v]');t.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));
  if(!c){cap.innerHTML=rest;return}c.classList.add('on');const v=+c.dataset.v,p=Math.round(Math.abs(v-1)*100);
  cap.innerHTML=VI?`<b>Tháng ${+c.dataset.m+1}/${c.dataset.y}</b>: doanh thu ${v>=1?'cao hơn':'thấp hơn'} ${p}% so với trung bình tháng của năm đó.`:`<b>${FULL[c.dataset.m]} ${c.dataset.y}</b>: revenue was ${p}% ${v>=1?'above':'below'} that year’s average month.`};
 t.addEventListener('pointerover',show);t.addEventListener('click',show);t.addEventListener('pointerleave',()=>{t.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));cap.innerHTML=rest});
});
})();
