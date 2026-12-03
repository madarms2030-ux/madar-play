(function(){
const BASE=window.__RB;
const AR=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const df=s=>{const[a,b,c]=s.split('-').map(Number);const d=new Date(a,b-1,c);return `${DN[d.getDay()]} ${AR(c)} ${MN[b-1]} ${AR(a)}`};
const toData=async u=>{const b=await (await fetch(u)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})};
const CSS=`.ap{width:794px;background:#fff;color:#16302F;font-family:Cairo,sans-serif;font-size:13px;line-height:1.8;direction:rtl;text-align:right}
.ap .hd{background:#046067;color:#fff;padding:30px 56px 24px;display:flex;justify-content:space-between;align-items:center;gap:30px;border-bottom:10px solid #F1693D}
.ap .hd img{height:58px}.ap .hd small{display:block;color:#FFD169;font-weight:700;font-size:13px}.ap .hd h1{margin:0;font-size:25px;line-height:1.35;font-weight:700}
.ap .pg{padding:6px 56px 10px}.ap .meta{display:flex;gap:10px;margin:22px 0 10px}.ap .meta div{flex:1;border:1px solid #dfe7e6;border-radius:10px;padding:6px 10px;background:#F7F4EF}.ap .meta b{display:block;font-size:11px;color:#5A6B6C;font-weight:400}.ap .meta span{font-weight:700;font-size:12.5px}
.ap h2{font-size:16px;color:#046067;margin:16px 0 6px;font-weight:700}.ap h2:before{content:"";display:inline-block;width:12px;height:12px;border-radius:3px;background:#F1693D;margin-left:8px;vertical-align:-1px}
.ap .box{border:1px solid #dfe7e6;border-radius:10px;padding:6px 18px}.ap .box p{margin:4px 0}.ap .box ul,.ap .box ol{margin:4px 0;padding-right:22px;padding-left:0;direction:rtl}.ap li{direction:rtl}
.ap table{width:100%;border-collapse:collapse;margin:6px 0}.ap th{background:#046067;color:#fff;font-weight:700;padding:5px 8px;font-size:12.5px}.ap td{border-bottom:1px solid #dfe7e6;padding:5px 8px;vertical-align:top}.ap tr:nth-child(even) td{background:#F7F4EF}
.ap .tags span{display:inline-block;background:#FFF3D6;border-radius:20px;padding:1px 10px;margin:2px;font-size:12px}
.ap .sig{display:flex;justify-content:space-between;margin:26px 0 8px;font-size:13px}.ap .sig div{text-align:center;min-width:170px}.ap .sig b{display:block}
.ap .ft img{width:100%;display:block}`;
let L=null,FT=null;
async function init(){if(L)return;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap';document.head.appendChild(lk);
const css=await (await fetch('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap')).text();let ff=css;for(const u of [...new Set(css.match(/https:[^)]+\.woff2/g)||[])]){ff=ff.split(u).join(await toData(u))}window.__FF=ff;L=await toData(BASE+'logo-white.png');FT=await toData(BASE+'footer-bar.png');await document.fonts.load('700 16px Cairo');await document.fonts.load('400 16px Cairo')}
const SEC=[['description','الأهداف والتهيئة ونشاط الإحماء'],['lesson_vocabulary','مفردات الدرس'],['thinking_skills','إجراءات الدرس'],['pre_learning','التعلم القبلي وأنشطة الدرس'],['activities','الأنشطة الصفية والمهام'],['weekly_study_plan_comments','رسالة لولي الأمر']];
const clean=h=>h.replace(/\s(style|dir|border|cellpadding|cellspacing|width|align)="[^"]*"/g,'');
window.ATH={async prep(o){await init();window.scrollTo(0,0);
const meta=[['الصف',o.c+' الابتدائي'],['التاريخ',o.d.map(df).join(' / ')],['الأسبوع',o.wk],['زمن الحصة','أونلاين — ٣٠ دقيقة']];
const extra=(o.s&&o.s.length?`<h2>استراتيجيات التدريس</h2><div class="box tags">${o.s.map(x=>`<span>${x}</span>`).join('')}</div>`:'')+(o.a&&o.a.length?`<h2>الوسائل التعليمية</h2><div class="box tags">${o.a.map(x=>`<span>${x}</span>`).join('')}</div>`:'');
const el=document.createElement('div');el.className='ap';
el.innerHTML=`<style>${window.__FF}${CSS}</style><div class="hd"><div><small>تحضير درس — الرياضيات</small><h1>${o.t}</h1></div><img src="${L}"></div><div class="pg"><div class="meta">${meta.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>`+
SEC.filter(s=>o.f[s[0]]).map(s=>`<h2>${s[1]}</h2><div class="box">${clean(o.f[s[0]])}</div>`).join('')+extra+
`<div class="sig"><div>معلم المادة<b>أ. محمود بيومي</b></div><div>المشرف الأكاديمي<b>د. وائل حجازي</b></div></div></div><div class="ft"><img src="${FT}"></div>`;
const wrap=document.createElement('div');wrap.style.cssText='position:absolute;left:0;top:0;z-index:2147483647;width:794px;background:#fff';wrap.appendChild(el);document.body.appendChild(wrap);
el.querySelectorAll('h2,.box,tr,.sig,.ft,li,p').forEach(x=>x.classList.add('nb'));
const H=document.documentElement,od=H.getAttribute('dir'),bd=document.body.style.direction;H.setAttribute('dir','ltr');document.body.style.direction='ltr';
const blob=await html2pdf().set({margin:[8,0,8,0],image:{type:'jpeg',quality:0.9},html2canvas:{scale:2,foreignObjectRendering:true,backgroundColor:'#ffffff',x:0,y:0,scrollX:0,scrollY:0,width:794,windowWidth:794},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css'],avoid:['tr','p','li','h2','.sig','.ft','.meta']}}).from(el).outputPdf('blob');
wrap.remove();if(od)H.setAttribute('dir',od);else H.removeAttribute('dir');document.body.style.direction=bd;return blob},
async up(blob,name){const u=CKEDITOR.instances.post.config.filebrowserUploadUrl+'&CKEditor=post&CKEditorFuncNum=1&langCode=ar';const fd=new FormData();fd.append('upload',new File([blob],name,{type:'application/pdf'}));const j=await (await fetch(u,{method:'POST',body:fd})).json();return j.url}};
})();
