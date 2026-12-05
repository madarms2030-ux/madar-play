/* أثر — امتدادات تُحمَّل حيًّا: حصاد الأسبوع، قبل وبعد، تغطية المنهج، لوحة الشرف، الفيديو التعريفي */
(function(){
const L=window.ATH_LIVE||{},RAW='https://raw.githubusercontent.com/madarms2030-ux/madar-play/main/athar-live/';
const A=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const W0=Date.UTC(2026,8,20);const wkStart=n=>new Date(W0+(n-1)*7*864e5);
const MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const fd=d=>A(d.getUTCDate())+' '+MON[d.getUTCMonth()];
const wkOf=ds=>{const t=Date.parse(ds+'T00:00:00Z');return Math.floor((t-W0)/(7*864e5))+1};
const nowW=wkOf(new Date().toISOString().slice(0,10));
const css=`#athx{background:var(--bg)}#athx .xg{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
#athx .xc{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px}
#athx h2{font-size:32px;margin-bottom:6px}#athx h3{font-size:22px;margin:0 0 10px;color:var(--g)}
#athx .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:12px 0}
#athx .kp div{background:color-mix(in srgb,var(--g) 8%,transparent);border-radius:14px;padding:10px 12px;text-align:center}
#athx .kp b{display:block;font:800 30px/1.1 Rubik,Almarai,sans-serif;color:var(--o)}#athx .kp small{color:var(--mute);font-size:13px}
#athx .wn{display:flex;gap:8px;align-items:center;margin-bottom:6px}#athx .wn button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:4px 12px;cursor:pointer;font:inherit}
#athx ul{margin:6px 0 0;padding-inline-start:20px}#athx li{margin:3px 0}
#athx .ba{display:grid;grid-template-columns:90px 1fr;gap:6px 10px;align-items:center;margin:8px 0}
#athx .bt{height:16px;border-radius:8px;background:var(--line);position:relative;overflow:hidden}#athx .bt i{position:absolute;inset-block:0;inset-inline-start:0;border-radius:8px}
#athx .lg{display:flex;gap:14px;font-size:13px;color:var(--mute)}#athx .lg span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:5px;background:var(--c)}
#athx .ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}#athx .ch span{font-size:13px;padding:4px 10px;border-radius:99px;border:1px solid var(--line)}
#athx .ch .d{background:var(--g);color:#fff;border-color:var(--g)}#athx .ch .n{background:var(--o);color:#fff;border-color:var(--o)}
#athx .pg{height:10px;border-radius:5px;background:var(--line);overflow:hidden}#athx .pg i{display:block;height:100%;background:linear-gradient(90deg,var(--g),var(--o))}
#athx .hn{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}#athx .hn div{border-radius:16px;padding:12px;text-align:center;border:1px solid var(--line)}
#athx .hn .f{background:linear-gradient(160deg,#FFD16955,transparent);border-color:#FFD169}#athx .hn b{display:block;font-size:19px}#athx .hn small{color:var(--mute)}
#athx video{width:100%;border-radius:16px;background:#000;aspect-ratio:16/9}`;
function section(){
 if(document.getElementById('athx'))return document.getElementById('athx');
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const s=document.createElement('section');s.className='band';s.id='athx';
 s.innerHTML=`<div class="w"><h2>نظرة سريعة</h2><p class="note">حصاد الأسبوع، وأثر المتابعة قبل وبعد، والتقدّم في المنهج، ولوحة الشرف — تتحدّث تلقائيًا.</p>
 <div id="xvid"></div><div class="xg"><div class="xc" id="xhv"></div><div class="xc" id="xba"></div><div class="xc" id="xcov"></div><div class="xc" id="xhon"></div></div></div>`;
 const w=document.getElementById('weeks')||document.querySelector('main');w.parentNode.insertBefore(s,w);return s}
/* ١) حصاد الأسبوع */
let HW=null;
function harvest(){
 const MF=window.MF||[],Wk=(window.__AT&&__AT.getW())||[];
 const ws=[...new Set(MF.map(m=>m.w).filter(Boolean))].sort((a,b)=>a-b);
 if(HW==null)HW=Math.min(nowW,ws[ws.length-1]||nowW);
 const n=HW,s=wkStart(n),e=new Date(s.getTime()+4*864e5);
 const mf=MF.filter(m=>m.w===n),c=t=>mf.filter(m=>m.t===t).length;
 const wk=Wk.filter(x=>x.d&&wkOf(x.d)===n);
 const sum=k=>wk.filter(x=>x.c===k).reduce((a,x)=>a+(+x.n||1),0);
 const msgs=wk.filter(x=>/رسال/.test(x.t)).reduce((a,x)=>a+(+x.n||0),0);
 const K=[['تحضير',c('prep')],['ورقة تدريبية',c('ws')],['فيديو شرح',c('vid')],['واجب',sum('hw')],['رسالة',msgs],['عمل موثّق',wk.length]].filter(k=>k[1]);
 document.getElementById('xhv').innerHTML=`<h3>حصاد الأسبوع</h3><div class="wn"><button type="button" data-hw="1">‹ السابق</button><b>الأسبوع ${A(n)} · ${fd(s)} – ${fd(e)}</b><button type="button" data-hw="-1">التالي ›</button></div>
 ${K.length?`<div class="kp">${K.map(k=>`<div><b>${A(k[1])}</b><small>${k[0]}</small></div>`).join('')}</div>`:'<p class="note">لا يوجد توثيق لهذا الأسبوع بعد.</p>'}
 ${wk.length?`<ul>${wk.slice(0,6).map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul>`:''}`;
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hw]');if(!b)return;HW=Math.max(1,Math.min(nowW,(HW||nowW)-(+b.dataset.hw)));harvest()});
/* ٢) قبل وبعد */
function before(){
 const el=document.getElementById('xba');let h='<h3>أثر المتابعة: قبل وبعد</h3><p class="note" style="margin:0 0 6px">قبل المتابعة اليومية (حتى الأسبوع ٧) وبعدها (منذ ٨ نوفمبر).</p>';
 try{const wk=IMP.wk,CN={'2':'الثاني','3a':'الثالث أ','3b':'الثالث ب','4a':'الرابع أ'};
  const av=(a,i)=>{const q=a.filter(r=>r[i]!=null);const d=q.reduce((x,r)=>x+r[1],0);return d?Math.round(q.reduce((x,r)=>x+r[i]*r[1],0)/d):null};
  h+=`<div class="lg"><span style="--c:#9fb3b3">قبل</span><span style="--c:var(--o)">بعد</span></div>`;
  for(const k of Object.keys(CN)){const d=wk[k]||[];const p=d.filter(r=>r[0]<8),q=d.filter(r=>r[0]>=8);const b=av(p,3),a=av(q,3);if(a==null)continue;
   h+=`<div class="ba"><small>${CN[k]}</small><div><div class="bt" title="قبل"><i style="width:${b??0}%;background:#9fb3b3"></i></div><div class="bt" style="margin-top:4px" title="بعد"><i style="width:${a}%;background:var(--o)"></i></div></div></div>`;
   h+=`<div style="text-align:end;margin-top:-6px;font-size:13px;color:var(--mute)">متوسط الدرجة: ${b==null?'—':A(b)+'٪'} ← <b style="color:var(--o)">${A(a)}٪</b></div>`}
 }catch(e){}
 try{if(typeof J!=='undefined'&&J.length){const num=s=>{const m=String(s).replace(/<[^>]+>/g,'').match(/([٠-٩\d]+)٪/);return m?+m[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)):null};
  const avg=s=>{const m=String(s).replace(/<[^>]+>/g,'').match(/بمتوسط\s*([٠-٩\d]+)٪/);return m?+m[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)):null};
  h+=`<h3 style="margin-top:14px;font-size:18px">الأولى بالرعاية</h3>`;
  J.forEach((j,i)=>{const b=num(j[2][0]),a=avg(j[2][2]);if(b==null||a==null)return;const nm=window.ATHK?j[0]:'طالب '+A(i+1);
   h+=`<div class="ba"><small>${esc(nm)} · ${esc(j[1])}</small><div><div class="bt"><i style="width:${b}%;background:#9fb3b3"></i></div><div class="bt" style="margin-top:4px"><i style="width:${a}%;background:var(--o)"></i></div></div></div><div style="text-align:end;margin-top:-6px;font-size:13px;color:var(--mute)">التشخيص ${A(b)}٪ ← متوسط الواجبات <b style="color:var(--o)">${A(a)}٪</b></div>`})}}catch(e){}
 el.innerHTML=h}
/* ٣) تغطية المنهج */
const COV=L.cov||[
 {g:'الثاني',t:6,ch:['القيمة المنزلية حتى ١٠٠ والأنماط','طرائق الجمع','طرائق الطرح','تمثيل البيانات وقراءتها','جمع الأعداد المكونة من رقمين','طرح الأعداد المكونة من رقمين'],d:4},
 {g:'الثالث',t:null,ch:['القيمة المنزلية','الجمع','الطرح','الضرب (١)','الضرب (٢)'],d:4},
 {g:'الرابع',t:6,ch:['القيمة المنزلية','الجمع والطرح','تنظيم البيانات وعرضها وتفسيرها','الأنماط والجبر','الضرب في عدد من رقم واحد','الضرب في عدد من رقمين'],d:4}];
function cover(){
 const MF=window.MF||[];const les=g=>new Set(MF.filter(m=>m.t==='prep'&&m.g===g).map(m=>m.title.replace(/^حصة تطبيقية:\s*/,''))).size;
 let h='<h3>التقدّم في المنهج</h3>';
 COV.forEach((c,i)=>{const tot=c.t||c.ch.length;const pct=Math.round((c.d+0.5)/tot*100);
  h+=`<div style="margin:10px 0 2px;display:flex;justify-content:space-between"><b>الصف ${c.g}</b><small class="note">${A(les(String(i+2)))} درسًا مُحضَّرًا${c.t?` · الفصل ${A(c.d+1)} من ${A(c.t)}`:''}</small></div>
  ${c.t?`<div class="pg"><i style="width:${pct}%"></i></div>`:''}
  <div class="ch">${c.ch.map((x,j)=>`<span class="${j<c.d?'d':j===c.d?'n':''}">${esc(x)}</span>`).join('')}</div>`});
 h+='<div class="lg"><span style="--c:var(--g)">منجز</span><span style="--c:var(--o)">الجاري</span></div>';
 document.getElementById('xcov').innerHTML=h}
/* ٤) لوحة الشرف */
function honor(){
 const H=(L.honor||[]).slice().sort((a,b)=>b.w-a.w);const el=document.getElementById('xhon');
 if(!H.length){el.innerHTML='<h3>لوحة الشرف</h3><p class="note">تُحدَّث كل أسبوع.</p>';return}
 const first=n=>window.ATHK?n:String(n).split(/\s+/).slice(0,1).join(' ');
 el.innerHTML='<h3>لوحة الشرف</h3>'+H.slice(0,3).map(x=>`<p style="margin:8px 0 6px"><b>${esc(x.title)}</b> <small class="note">· الأسبوع ${A(x.w)}</small></p><div class="hn">${x.list.map(p=>`<div class="${p.k==='f'?'f':''}"><b>${p.k==='f'?'🏆 ':''}${esc(first(p.n))}</b><small>${esc(p.c)}${p.r?' · '+esc(p.r):''}</small></div>`).join('')}</div>`).join('')}
/* ٥) الفيديو التعريفي */
function intro(){if(!L.intro)return;document.getElementById('xvid').innerHTML=`<div class="xc" style="margin-bottom:18px"><h3>أثر في دقيقة</h3><video controls preload="metadata" playsinline src="${/^https?:/.test(L.intro)?L.intro:RAW+L.intro}"></video></div>`}
function run(){section();try{harvest()}catch(e){}try{before()}catch(e){}try{cover()}catch(e){}try{honor()}catch(e){}try{intro()}catch(e){}}
run();window.addEventListener('athunlock',()=>setTimeout(run,300));setTimeout(run,2500);
})();
