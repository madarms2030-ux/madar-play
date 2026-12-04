(function(){
const A=ATH.AR;
const R={'2':['عبدالرحمن سليمان فهد الحسينان','سيف غسان عبدالمجيد العبدلي','فهد احمد عبدالله الفالح','علي سامي علي البلوي','سعود عبدالعزيز سعود التمران','محمد شيخ الدين صلاح شيخ الدين','سلطان متعب الحارثي','عبدالله بندر الحمدان','عبدالله فيصل بن سلطان'],
'3a':['جواد احمد هشام غرير','فارس محمد يوسف ابودقة','تركي يزيد عبدالاله السليمان','بندر ابراهيم محمد محمد','أحمد عبدالله احمد بشناق','تيم منير احمد العكيمي','سعد عبدالرحمن سعد بن حوشان','مشاري ممدوح سلطان السلطان','أوس ربيع الخويلدي','سند محمد أبو صرة','راكان عبدالعزيز القرني','سلطان محمد المغامس'],
'3b':['عبدالله عبدالرحمن عبدالله التركي','سيف سامي عبدالله العسكر','عبدالرحمن مسعود حسين الجيزاني','عبدالله منصور عبدالله آل فهيد','فارس محمد خالد الدعجاني','فهد مزاح محمد المغامس','محمد خالد محمد الخريف','عبدالعزيز فايز فايز ال جريد','عبدالله حمد المطيري','ناصر محسن هديان العتيبي','طلال عبدالله'],
'4a':['سعود مشعل غرمالله الغامدي','بتال محمد الدسيماني','الوليد علي أحمد الزهراني','صالح عبدالعزيز السليمان','تركي أحمد عساف الفدعاني','تميم أحمد بدوي الكثيري','سعود سلطان عبدالله السلامة','حمزة محمد محمود محمود','ابراهيم منصور ابراهيم حبادي','زياد عبدالله لفاي العتيبي','الغيث غيدالرحمن فهد مطر','بدر علي مروي علي حمد','عبدالعزيز العطني']};
const CN={'2':'الصف الثاني','3a':'الصف الثالث أ','3b':'الصف الثالث ب','4a':'الصف الرابع أ'};const CG={'2':'2','3a':'3','3b':'3','4a':'4'};
const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
const NM={'jawad ghreer':'جواد احمد هشام غرير','saud al-ghamdi':'سعود مشعل غرمالله الغامدي','abdullah al faheed':'عبدالله منصور عبدالله آل فهيد','saleh al-sulaiman':'صالح عبدالعزيز السليمان','ibrahim habadi':'ابراهيم منصور ابراهيم حبادي','aws al-khulaidi':'أوس ربيع الخويلدي','ali albluwi':'علي سامي علي البلوي','saif alabdali':'سيف غسان عبدالمجيد العبدلي','zyad alotaibi':'زياد عبدالله لفاي العتيبي','abdullah al-mutairi':'عبدالله حمد المطيري','alwaleed alzahrani':'الوليد علي أحمد الزهراني','abdellrehman aljizani':'عبدالرحمن مسعود حسين الجيزاني','battal al-dusaimani':'بتال محمد الدسيماني','fahad alfaleh':'فهد احمد عبدالله الفالح','sultan al-harthi':'سلطان متعب الحارثي','abdullah alturki':'عبدالله عبدالرحمن عبدالله التركي','mohammed alkhurayif':'محمد خالد محمد الخريف','saud altamran':'سعود عبدالعزيز سعود التمران','ناصر الهديان':'ناصر محسن هديان العتيبي','سند صرة':'سند محمد أبو صرة','الغيث العنزي':'الغيث غيدالرحمن فهد مطر'};
const full=n=>NM[String(n||'').toLowerCase().trim()]||NM[String(n||'').trim()]||n;
const toks=n=>norm(n).replace(/\b(ال|آل|ابو|أبو)\s/g,'').split(' ').filter(Boolean);
function same(a,b){a=norm(full(a));b=norm(b);if(a===b)return true;const A_=a.split(' '),B_=b.split(' ');if(A_[0]!==B_[0])return false;const la=A_[A_.length-1],lb=B_[B_.length-1];return A_.length>1&&(la===lb||b.includes(la)||a.includes(lb))}
function inMsg(m,name){const B_=norm(name).split(' ');const f=B_[0],l=B_[B_.length-1];const txt=norm((m.t||'')+' '+(m.b||'').slice(0,160));if(txt.includes(f)&&txt.includes(l))return true;return (m.to||[]).some(t=>same(t,name))}
const START=new Date(2026,8,20);const wk=s=>{const[a,b,c]=String(s).slice(0,10).split('-').map(Number);return Math.floor((new Date(a,b-1,c)-START)/(7*864e5))+1};
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const ds=s=>{if(!s)return '—';const[a,b,c]=s.slice(0,10).split('-').map(Number);return `${A(c)} ${MN[b-1]}`};
const wrng=w=>{const a=new Date(START.getTime()+(w-1)*7*864e5),b=new Date(a.getTime()+4*864e5);return `${A(a.getDate())} ${MN[a.getMonth()]} – ${A(b.getDate())} ${MN[b.getMonth()]}`};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const hdr=(kick,title)=>({html:`<div class="hd"><div><small>${kick}</small><h1>${title}</h1></div><img src="${ATH.logo()}"/></div>`});
const blk=h=>({html:`<div class="blk">${h}</div>`});const h2=t=>({html:`<div class="blk"><h2><i></i>${t}</h2></div>`,keepNext:1});
const meta=m=>blk(`<div class="meta">${m.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`);
const table=(head,rows,per=8)=>{const out=[];for(let i=0;i<rows.length;i+=per)out.push(blk(`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.slice(i,i+per).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`));return out};
function data(){const SUB=LS('ath_sub')||[];const MSG=(m=>Array.isArray(m)?m:Object.values(m))(LS('ath_msg')||[]);const ROOM=(m=>Array.isArray(m)?m:Object.values(m))(LS('ath_room')||[]);
const hw=(Array.isArray(SUB)?SUB:Object.values(SUB)).map(h=>({g:h.g,kind:h.kind,pub:(h.dates||[])[0]||((h.rows&&h.rows[0]&&h.rows[0][4])||''),due:(h.dates||[])[1]||'',title:h.title||(h.rows&&h.rows[0]&&h.rows[0][3])||'',rows:h.rows||[]}));
hw.forEach(h=>{if(!h.title)h.title=h.kind==='exams'?'اختبار (لم يحلّه أحد بعد)':'واجب (لم يحلّه أحد بعد)'});return {hw,MSG,ROOM}}
function student(cls,name){const D=data();const g=CG[cls];const nn=norm(name);const fn=name.split(' ')[0];
const H=D.hw.filter(h=>h.g===g).sort((a,b)=>a.pub.localeCompare(b.pub)).map(h=>{const r=h.rows.find(r=>norm(r[0])===nn);return {...h,w:wk(h.pub),r}}).filter(h=>h.r||!/تعزيز المهارات/.test(h.title));
const M=D.MSG.filter(m=>inMsg(m,name)).sort((a,b)=>a.d.localeCompare(b.d));
const P=[];D.ROOM.forEach(rm=>(rm.c||[]).forEach(c=>{if(same(c.n,name))P.push({...c,room:rm.t})}));P.sort((a,b)=>(a.d||'').localeCompare(b.d||''));
const solved=H.filter(h=>h.r),avg=solved.length?Math.round(solved.reduce((s,h)=>s+parseFloat(h.r[2]),0)/solved.length):0;
const weeks=[...new Set(H.map(h=>h.w).concat(M.map(m=>wk(m.d))).concat(P.map(p=>wk(p.d||''))))].filter(w=>w>0).sort((a,b)=>a-b);
const bl=[hdr('التقرير الفردي التراكمي — الرياضيات',esc(name)),meta([['الفصل',CN[cls]],['الفترة','من ٢٠ سبتمبر ٢٠٢٦'],['الواجبات المحلولة',`${A(solved.length)} من ${A(H.length)}`],['متوسط الدرجة',solved.length?A(avg)+'٪':'—']])];
bl.push(blk(`<div class="meta"><div><b>رسائل وصلته</b><span>${A(M.length)}</span></div><div><b>مشاركات في غرف النقاش</b><span>${A(P.length)}</span></div></div>`));
bl.push(h2('تطور المستوى أسبوعًا بأسبوع'));bl.push(...table(['الأسبوع','الفترة','واجبات مطلوبة','محلولة','متوسط الدرجة','مشاركات النقاش','رسائل'],weeks.map(w=>{const a=H.filter(h=>h.w===w),s=a.filter(h=>h.r);return [A(w),wrng(w),A(a.length),A(s.length),s.length?A(Math.round(s.reduce((x,h)=>x+parseFloat(h.r[2]),0)/s.length))+'٪':'—',A(P.filter(p=>wk(p.d||'')===w).length),A(M.filter(m=>wk(m.d)===w).length)]}),12));
bl.push(h2('الواجبات والاختبارات'));bl.push(...table(['التاريخ','العنوان','الدرجة','النسبة','وقت الحل'],H.map(h=>[ds(h.pub),esc(h.title.replace(/^واجب: /,'')),h.r?A(h.r[1]):'لم يحل',h.r?A(h.r[2]):'—',h.r&&h.r[4]?A(h.r[4].slice(5,16).replace('-','/')):'—']),10));
bl.push(h2('الرسائل المرسلة للطالب ولولي أمره'));if(!M.length)bl.push(blk('<div class="ch"><p>لا توجد رسائل مسجّلة.</p></div>'));
M.forEach(m=>bl.push(blk(`<div class="ch"><p><b>${esc(m.t)}</b> — ${A(m.d.slice(0,16).replace('T',' '))} · إلى: ${(m.toP||[]).length?'ولي الأمر':'الطالب'}${m.reply?' · ردّ':''}</p><p>${esc(m.b||'')}</p>${m.reply?`<p style="color:#F1693D">الرد: ${esc(m.reply)}</p>`:''}</div>`)));
bl.push(h2('المشاركات في غرف النقاش'));if(!P.length)bl.push(blk('<div class="ch"><p>لا توجد مشاركات مسجّلة.</p></div>'));
P.forEach(p=>bl.push(blk(`<div class="ch"><p><b>${esc(p.room)}</b> — ${A((p.d||'').slice(0,10))}</p><p>${esc(p.x)}</p></div>`)));
bl.push(blk(`<div class="sig"><div>معلم المادة<b>أ. محمود بيومي</b></div><div>المشرف الأكاديمي<b>د. وائل حجازي</b></div><div>مدير المدرسة<b>أ. فوزان الفوزان</b></div></div>`));
return ATH.render(bl,true)}
function weekly(cls,w){const D=data();const g=CG[cls];const roster=R[cls].map(norm);const n=roster.length;
const H=D.hw.filter(h=>h.g===g&&wk(h.pub)===w).sort((a,b)=>a.pub.localeCompare(b.pub));
const M=D.MSG.filter(m=>wk(m.d)===w&&R[cls].some(nm=>inMsg(m,nm)));
const RM=D.ROOM.filter(r=>wk(r.d||'')===w&&(r.cls||[]).includes(cls));
const bl=[hdr('تقرير أعمال كلاسيرا الأسبوعي — الرياضيات',`${CN[cls]} · الأسبوع ${A(w)}`),meta([['الفترة',wrng(w)],['عدد الطلاب',A(n)],['واجبات واختبارات',A(H.length)],['رسائل المتابعة',A(M.length)]])];
bl.push(h2('الواجبات والاختبارات المنشورة'));if(!H.length)bl.push(blk('<div class="ch"><p>لا توجد واجبات منشورة هذا الأسبوع.</p></div>'));
bl.push(...table(['العنوان','النشر','آخر موعد','حلّه','متوسط الدرجة'],H.map(h=>{const s=h.rows.filter(r=>roster.includes(norm(r[0])));return [esc(h.title.replace(/^واجب: /,'')),ds(h.pub),ds(h.due),`${A(s.length)} من ${A(n)}`,s.length?A(Math.round(s.reduce((x,r)=>x+parseFloat(r[2]),0)/s.length))+'٪':'—']}),10));
bl.push(h2('متابعة كل طالب'));bl.push(...table(['الطالب','الواجبات المحلولة','متوسط الدرجة','رسائل له ولولي أمره','مشاركات النقاش'],R[cls].map(nm=>{const k=norm(nm);const s=H.map(h=>h.rows.find(r=>norm(r[0])===k)).filter(Boolean);const pc=RM.reduce((x,r)=>x+(r.c||[]).filter(c=>same(c.n,nm)).length,0);return [esc(nm),`${A(s.length)} من ${A(H.length)}`,s.length?A(Math.round(s.reduce((x,r)=>x+parseFloat(r[2]),0)/s.length))+'٪':'—',A(M.filter(m=>inMsg(m,nm)).length),A(pc)]}),13));
bl.push(h2('غرف النقاش'));if(!RM.length)bl.push(blk('<div class="ch"><p>لا توجد غرف نقاش مسجّلة لهذا الأسبوع.</p></div>'));
RM.forEach(r=>bl.push(blk(`<div class="ch"><p><b>${esc(r.t)}</b> — ${A(r.d.slice(0,10))} · ${A((r.topics||0))} موضوع · ${A((r.c||[]).length)} مشاركة من الطلاب</p></div>`)));
const cats={};M.forEach(m=>{cats[m.t]=(cats[m.t]||0)+1});bl.push(h2('رسائل المتابعة'));bl.push(...table(['نوع الرسالة','العدد'],Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([t,c])=>[esc(t),A(c)]),14));
bl.push(blk(`<div class="sig"><div>معلم المادة<b>أ. محمود بيومي</b></div><div>المشرف الأكاديمي<b>د. وائل حجازي</b></div></div>`));
return ATH.render(bl,true)}

const SK={'2':q=>q<=4?'القيمة المنزلية حتى ١٠٠':q===5?'تقدير الكميات':q<=8?'مقارنة الأعداد وترتيبها':q<=10?'الأنماط':'حقائق الجمع وطرائقه',
'3':q=>(q<=3||q===5)?'الأنماط العددية':q===4?'خطوات حل المسألة':q<=11?'القيمة المنزلية ضمن عشرات الألوف':q<=16?'مقارنة الأعداد وترتيبها':'التقريب',
'4':q=>q<=7?'القيمة المنزلية ضمن الملايين':q===8?'خطوات حل المسألة':q<=10?'حل المسائل والاستدلال':q<=15?'مقارنة الأعداد وترتيبها':'التقريب'};
function remedial(cls){const D=data();const g=CG[cls];const E=Object.values(LS('ath_exam1')||{}).filter(x=>x.g===g);const n=R[cls].length;
const T=D.hw.filter(h=>h.g===g&&/تعزيز المهارات/.test(h.title));
const rows=R[cls].map(nm=>{const k=norm(nm);const e=E.find(x=>norm(x.n)===k);const wr=e?e.qs.filter(q=>q.sc[0]<q.sc[1]).map(q=>q.q):null;const sc=e?e.qs.reduce((a,q)=>a+q.sc[0],0):null;const tot=e?e.qs.reduce((a,q)=>a+q.sc[1],0):null;
 const sk={};(wr||[]).forEach(q=>{const k2=SK[g](q);(sk[k2]=sk[k2]||[]).push(q)});const tz=T.map(h=>h.rows.find(r=>norm(r[0])===k)).filter(Boolean);return {nm,e,wr,sc,tot,sk,tz}});
const tested=rows.filter(r=>r.e);const skc={};tested.forEach(r=>Object.keys(r.sk).forEach(k=>skc[k]=(skc[k]||0)+1));
const bl=[hdr('الخطة العلاجية — تحليل اختبار الفترة الأولى',`${CN[cls]} · الرياضيات`),meta([['عدد الطلاب',A(n)],['أدّوا الاختبار على كلاسيرا',A(tested.length)],['متوسط الدرجة',tested.length?A((tested.reduce((a,r)=>a+r.sc,0)/tested.length).toFixed(1))+' من '+A(tested[0].tot):'—'],['واجبات تعزيز المهارات المنشورة',A(T.length)]])];
bl.push(h2('المهارات التي تحتاج دعمًا (على مستوى الفصل)'));
bl.push(...table(['المهارة','عدد الطلاب الذين أخطؤوا فيها','النسبة'],Object.entries(skc).sort((a,b)=>b[1]-a[1]).map(([k,c])=>[esc(k),A(c)+' من '+A(tested.length),A(Math.round(c*100/tested.length))+'٪']),12));
bl.push(h2('تحليل كل طالب والإجراء العلاجي'));
bl.push(...table(['الطالب','الدرجة','الأسئلة التي أخطأ فيها','المهارات المستهدفة','واجبات التعزيز التي حلّها'],rows.map(r=>[esc(r.nm),r.e?A(r.sc)+' / '+A(r.tot):'لم يؤدِّ',r.wr?(r.wr.length?A(r.wr.join('، ')):'لا أخطاء'):'—',r.e?(Object.keys(r.sk).length?Object.entries(r.sk).map(([k,q])=>esc(k)).join('<br>'):'إثراء'):'يُختبر تعويضيًا',r.tz.length?A(r.tz.length)+' واجب · متوسط '+A(Math.round(r.tz.reduce((a,x)=>a+parseFloat(x[2]||0),0)/r.tz.length))+'٪':'—']),10));
bl.push(h2('آلية التنفيذ'));bl.push(blk(`<div class="ch"><p>١) تحليل إجابات كل طالب في اختبار الفترة الأولى على كلاسيرا سؤالًا سؤالًا وربط كل سؤال بمهارته.</p><p>٢) إرسال «واجبات تعزيز المهارات» على كلاسيرا للطلاب المعنيين فقط (منشورة للطلاب المحددين) على جولتين، كل واجب يعالج مهارة.</p><p>٣) متابعة الحل ومراجعة الإجابة مع الطالب برسالة فردية، وإعادة الواجب عند الحاجة.</p><p>٤) الطالب الذي لا أخطاء لديه يُوجَّه لأنشطة إثرائية.</p></div>`));
bl.push(blk(`<div class="sig"><div>معلم المادة<b>أ. محمود بيومي</b></div><div>المشرف الأكاديمي<b>د. وائل حجازي</b></div></div>`));
return ATH.render(bl,true)}
window.ATR={R,CN,student,weekly,remedial,data,wk};
})();
