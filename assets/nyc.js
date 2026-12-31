(function(){
const N=window.NYC,$=s=>document.querySelector(s),VI=document.documentElement.lang==='vi',nf=new Intl.NumberFormat(VI?'vi-VN':'en-US'),d1=v=>VI?v.toFixed(1).replace('.',','):v.toFixed(1);
if(VI){const C={'American':'Mỹ','Chinese':'Trung Hoa','Café, coffee and tea':'Cà phê và trà','Latin American':'Mỹ Latinh','Italian':'Ý','Mexican':'Mexico','Japanese':'Nhật Bản','Caribbean':'Caribe','Bakery':'Tiệm bánh','Spanish':'Tây Ban Nha','Pizza/Italian':'Pizza/Ý','Donuts':'Donut','Chicken':'Gà','Hamburgers':'Hamburger','All other cuisines':'Các loại khác'};N.cuisines=N.cuisines.map(c=>C[c]||c);
const D={'10F':'Bề mặt không tiếp xúc thực phẩm được làm sai cách, dùng vật liệu không phù hợp, hoặc bảo trì kém nên khó vệ sinh mọi phía, bên trên và bên dưới.','08A':'Cơ sở không ngăn được động vật gây hại, hoặc có điều kiện thu hút chúng.','02G':'Thực phẩm lạnh được giữ ở trên 41 độ F (khoảng 5 độ C), trừ lúc đang chế biến.','04L':'Có chuột hoặc dấu vết của chuột trong khu vực thực phẩm hoặc khu vực khác.','06D':'Bề mặt tiếp xúc thực phẩm không được rửa và khử khuẩn đúng cách sau mỗi lần dùng.','06C':'Thực phẩm không được bảo vệ khỏi nguồn nhiễm bẩn khi bảo quản, chế biến, vận chuyển, trưng bày hoặc phục vụ.','10B':'Hệ thống ống nước lắp đặt hoặc bảo trì sai, thiếu thiết bị chống chảy ngược, thoát nước kém, hoặc hệ thống xử lý nước thải hỏng.','02B':'Thực phẩm nóng không được giữ ở mức từ 140 độ F (60 độ C) trở lên.','04N':'Có ruồi trong khu vực thực phẩm hoặc khu vực khác.','04M':'Có gián sống trong khu vực thực phẩm hoặc khu vực khác.'};N.codes=N.codes.map(c=>({...c,desc:D[c.code]||c.desc}))}
const S={y:'',c:'',b:''};
// cell: year, borough, cuisine, inspections, score sum, band A, B, C, then one count per violation code
const RAMP=['#D5E5E6','#A8CACD','#74A9AF','#3F838B','#0B5F6B'];
const pick=(o={})=>{const f={...S,...o};return N.cells.filter(r=>(f.y===''||r[0]==f.y)&&(f.b===''||r[1]==f.b)&&(f.c===''||r[2]==f.c))};
const sum=(rs,i)=>rs.reduce((a,r)=>a+r[i],0),avg=rs=>{const n=sum(rs,3);return n?sum(rs,4)/n:null};
const map=$('#map');
map.setAttribute('viewBox',`-6 -6 ${N.w+12} ${N.h+12}`);
map.innerHTML=N.geo.map((g,i)=>`<path d="${g.d}" data-b="${i}" tabindex="0" role="button"></path>`).join('')+N.geo.map((g,i)=>`<text x="${g.c[0]}" y="${g.c[1]}"><tspan x="${g.c[0]}">${N.boros[i]}</tspan><tspan x="${g.c[0]}" dy="21" data-s="${i}"></tspan></text>`).join('');
$('#fy').innerHTML=`<option value="">${VI?'Tất cả, 2014 đến 2017':'All years, 2014 to 2017'}</option>`+N.years.map((y,i)=>`<option value="${i}">${y}${y==2017?(VI?' (đến tháng 8)':' (to August)'):''}</option>`).join('');
$('#fc').innerHTML=`<option value="">${VI?'Tất cả món ăn':'All cuisines'}</option>`+N.cuisines.map((c,i)=>`<option value="${i}">${c}</option>`).join('');
$('#fb').innerHTML=`<option value="">${VI?'Tất cả các quận':'All boroughs'}</option>`+N.boros.map((b,i)=>`<option value="${i}">${b}</option>`).join('');
const open=new Set();
function draw(){
 const rs=pick(),n=sum(rs,3),a=avg(rs);
 const who=S.c===''?'restaurants':(S.c==N.cuisines.length-1?'restaurants in other cuisines':N.cuisines[S.c]+' restaurants');
 const wh=S.b===''?'New York City':N.boros[S.b],wn=S.y===''?'from 2014 to 2017':'in '+N.years[S.y];
 if(VI){const w=S.c===''?'':` loại “${N.cuisines[S.c]}”`;$('#sum').innerHTML=n?`<strong>${nf.format(n)}</strong> lượt kiểm tra có chấm điểm tại nhà hàng${w} ở ${S.b===''?'New York':N.boros[S.b]}, ${S.y===''?'từ 2014 đến 2017':'năm '+N.years[S.y]}. Điểm trung bình là <strong>${d1(a)}</strong> và <strong>${Math.round(sum(rs,5)/n*100)}%</strong> đạt mức A.`:'Không có lượt kiểm tra nào khớp bộ lọc. Hãy thử loại món ăn hoặc năm khác.'}
 else $('#sum').innerHTML=n?`<strong>${nf.format(n)}</strong> scored inspections of ${who} in ${wh} ${wn}. The average score was <strong>${a.toFixed(1)}</strong>, and <strong>${Math.round(sum(rs,5)/n*100)}%</strong> scored in the A range.`:'No inspections match these filters. Try another cuisine or year.';
 const mv=N.boros.map((_,i)=>avg(pick({b:i}))),ok=mv.filter(v=>v!=null),lo=Math.min(...ok),hi=Math.max(...ok);
 map.querySelectorAll('path').forEach((p,i)=>{const v=mv[i];p.setAttribute('fill',v==null?'#E3E8E8':RAMP[hi>lo?Math.min(4,Math.floor((v-lo)/(hi-lo)*5)):2]);p.classList.toggle('sel',S.b!==''&&S.b==i);p.setAttribute('aria-pressed',S.b!==''&&S.b==i);p.setAttribute('aria-label',`${N.boros[i]}, ${VI?'điểm trung bình':'average score'} ${v==null?(VI?'không có':'not available'):d1(v)}`);map.querySelector(`[data-s="${i}"]`).textContent=v==null?(VI?'không có':'no data'):d1(v)});
 const B=[5,6,7].map(i=>sum(rs,i)),L=VI?['Mức A, 0 đến 13 điểm','Mức B, 14 đến 27 điểm','Mức C, từ 28 điểm']:['A range, 0 to 13 points','B range, 14 to 27 points','C range, 28 points or more'],K=['#0B5F6B','#8DB9BE','#C8700B'];
 $('#bands').innerHTML=n?B.map((v,i)=>`<i style="width:${v/n*100}%;background:${K[i]}" title="${L[i]}: ${nf.format(v)}"></i>`).join(''):'';
 $('#leg').innerHTML=B.map((v,i)=>`<span><i style="background:${K[i]}"></i>${L[i]}: ${n?Math.round(v/n*100):0}%</span>`).join('');
 const cs=N.cuisines.map((c,i)=>{const r=pick({c:i});return{c,i,a:avg(r),n:sum(r,3)}}).filter(x=>x.n>=30&&x.i<N.cuisines.length-1).sort((p,q)=>p.a-q.a),mx=Math.max(1,...cs.map(x=>x.a)),all=avg(pick({c:''}));
 $('#cui').innerHTML=cs.map(x=>`<div class="row${S.c!==''&&S.c==x.i?' me':''}" title="${nf.format(x.n)} ${VI?'lượt kiểm tra':'inspections'}"><span>${x.c}</span><span class="t"><i style="width:${x.a/mx*100}%"></i>${all?`<u style="left:${Math.min(100,all/mx*100)}%"></u>`:''}</span><b>${d1(x.a)}</b></div>`).join('')||(VI?'<p>Mọi loại món ăn ở đây đều có dưới 30 lượt kiểm tra.</p>':'<p>Fewer than 30 inspections for every cuisine here.</p>');
 const vs=N.codes.map((c,i)=>({...c,v:sum(rs,8+i)})).sort((p,q)=>q.v-p.v),vm=Math.max(1,vs[0].v);
 $('#vio').innerHTML=vs.map(x=>`<details class="v" data-c="${x.code}"${open.has(x.code)?' open':''}><summary><div class="row"><span>${x.code}</span><span class="t"><i style="width:${x.v/vm*100}%"></i></span><b>${nf.format(x.v)}</b></div></summary><p>${x.desc}</p></details>`).join('');
 $('#fb').value=S.b;$('#fc').value=S.c;$('#fy').value=S.y;
}
$('#vio').addEventListener('toggle',e=>{const c=e.target.dataset.c;e.target.open?open.add(c):open.delete(c)},true);
[['#fy','y'],['#fc','c'],['#fb','b']].forEach(([s,k])=>$(s).addEventListener('change',e=>{S[k]=e.target.value;draw()}));
const tog=e=>{const p=e.target.closest('path');if(p){S.b=String(S.b)===p.dataset.b?'':p.dataset.b;draw()}};
map.addEventListener('click',tog);map.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(e)}});
$('#reset').addEventListener('click',()=>{S.y=S.c=S.b='';draw()});
open.add(N.codes[0].code);draw();
})();
