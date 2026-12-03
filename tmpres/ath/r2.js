(function(){
const BASE=window.__RB;const PW=794,PH=1123,TOP=36,BOT=78;
const AR=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const df=s=>{const[a,b,c]=s.split('-').map(Number);const d=new Date(a,b-1,c);return `${DN[d.getDay()]} ${AR(c)} ${MN[b-1]} ${AR(a)}`};
const toData=async u=>{const b=await (await fetch(u)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})};
const CSS=`.ap{width:794px;background:#fff;color:#16302F;font-family:Cairo,sans-serif;font-size:13px;line-height:1.8;direction:rtl;text-align:right;box-sizing:border-box}
.ap *{box-sizing:border-box}.ap .hd{background:#046067;color:#fff;padding:28px 56px 22px;display:flex;justify-content:space-between;align-items:center;border-bottom:10px solid #F1693D}
.ap .hd img{height:58px}.ap .hd small{display:block;color:#FFD169;font-weight:700;font-size:13px}.ap .hd h1{margin:0;font-size:25px;line-height:1.35;font-weight:700}
.ap .blk{padding:0 56px}.ap .meta{display:flex;gap:10px;padding-top:18px;padding-bottom:4px}.ap .meta div{flex:1;border:1px solid #dfe7e6;border-radius:10px;padding:6px 10px;background:#F7F4EF}.ap .meta b{display:block;font-size:11px;color:#5A6B6C;font-weight:400}.ap .meta span{font-weight:700;font-size:12.5px}
.ap h2{font-size:16px;color:#046067;margin:0;padding:14px 0 4px;font-weight:700}.ap h2 i{display:inline-block;width:12px;height:12px;border-radius:3px;background:#F1693D;margin-left:8px;vertical-align:-1px}
.ap .ch{border-right:3px solid #dfe7e6;padding:1px 14px 1px 0}.ap .ch p{margin:3px 0}.ap .ch ul,.ap .ch ol{margin:2px 0;padding:0 20px 0 0}
.ap table{width:100%;border-collapse:collapse;margin:4px 0}.ap th{background:#046067;color:#fff;font-weight:700;padding:5px 8px;font-size:12.5px;text-align:right}.ap td{border-bottom:1px solid #dfe7e6;padding:5px 8px;vertical-align:top}.ap tr:nth-child(even) td{background:#F7F4EF}
.ap .tags span{display:inline-block;background:#FFF3D6;border-radius:20px;padding:1px 10px;margin:2px;font-size:12px}
.ap .sig{display:flex;justify-content:space-between;padding-top:26px;font-size:13px}.ap .sig div{text-align:center;min-width:170px}.ap .sig b{display:block}
.ap .pn{position:absolute;left:56px;top:${PH-BOT-26}px;font-size:11px;color:#5A6B6C}`;
let L=null,FT=null,FF='';
async function init(){if(L)return;const css=await (await fetch('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap')).text();FF=css;for(const u of [...new Set(css.match(/https:[^)]+\.woff2/g)||[])]){FF=FF.split(u).join(await toData(u))}
const st=document.createElement('style');st.textContent=FF+CSS;document.head.appendChild(st);await document.fonts.load('700 16px Cairo');await document.fonts.load('400 16px Cairo');
L=await toData(BASE+'logo-white.png');FT=await toData(BASE+'footer-bar.png');
if(!window.jspdf)await new Promise(r=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=r;document.head.appendChild(s)})}
const clean=h=>h.replace(/\s(style|dir|border|cellpadding|cellspacing|width|align)="[^"]*"/g,'');
function chunks(html){const d=document.createElement('div');d.innerHTML=clean(html);const out=[];
for(const n of [...d.childNodes]){if(n.nodeType===3){if(n.textContent.trim())out.push(`<p>${n.textContent}</p>`);continue}
const t=n.tagName;if(t==='UL'||t==='OL'){let i=0;for(const li of n.querySelectorAll(':scope>li')){i++;out.push(`<${t.toLowerCase()} ${t==='OL'?`start="${i}"`:''}>${li.outerHTML}</${t.toLowerCase()}>`)}}
else if(t==='TABLE'){const rows=[...n.querySelectorAll('tr')];const head=rows.filter(r=>r.querySelector('th'));const body=rows.filter(r=>!r.querySelector('th'));const hh=head.map(r=>r.outerHTML).join('');for(let i=0;i<body.length;i+=3)out.push(`<table>${hh}${body.slice(i,i+3).map(r=>r.outerHTML).join('')}</table>`)}
else out.push(n.outerHTML)}return out}
async function render(blocks,first){// blocks: [{h, html, keepNext}]
const meas=document.createElement('div');meas.className='ap';meas.style.cssText='position:absolute;left:0;top:0;visibility:hidden';document.body.appendChild(meas);
const B=blocks.map(b=>{const e=document.createElement('div');e.innerHTML=b.html;meas.appendChild(e);return {...b,el:e}});
await new Promise(r=>setTimeout(r,50));B.forEach(b=>b.h=b.el.getBoundingClientRect().height);meas.remove();
const pages=[];let cur=[],y=TOP;const lim=PH-BOT-34;
B.forEach((b,i)=>{let need=b.h;if(b.keepNext&&B[i+1])need+=B[i+1].h;if(y+need>lim&&cur.length&&!(pages.length===0&&cur.length<=1&&first)){pages.push(cur);cur=[];y=TOP}cur.push(b);y+=b.h});if(cur.length)pages.push(cur);
const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'px',format:[PW,PH],orientation:'portrait',hotfixes:['px_scaling']});
for(let p=0;p<pages.length;p++){const top=(p===0&&first)?0:TOP;
const inner=`<div xmlns="http://www.w3.org/1999/xhtml"><style>${FF}${CSS}</style><div class="ap" style="position:relative;height:${PH}px;padding-top:${top}px">${pages[p].map(b=>b.html).join('')}<div class="pn">صفحة ${AR(p+1)} من ${AR(pages.length)}</div><img src="${FT}" style="position:absolute;left:0;bottom:0;width:${PW}px;height:${BOT-6}px;object-fit:cover;object-position:right"/></div></div>`;
const tmp=document.createElement('div');tmp.innerHTML=inner;const xml=new XMLSerializer().serializeToString(tmp.firstElementChild);
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><foreignObject width="100%" height="100%">${xml}</foreignObject></svg>`;
const img=new Image();await new Promise((r,j)=>{img.onload=r;img.onerror=j;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const c=document.createElement('canvas');c.width=PW*2;c.height=PH*2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
if(p)pdf.addPage([PW,PH],'portrait');pdf.addImage(c.toDataURL('image/jpeg',0.9),'JPEG',0,0,PW,PH)}
return pdf.output('blob')}
const SEC=[['description','الأهداف والتهيئة ونشاط الإحماء'],['lesson_vocabulary','مفردات الدرس'],['thinking_skills','إجراءات الدرس'],['pre_learning','التعلم القبلي وأنشطة الدرس'],['activities','الأنشطة الصفية والمهام'],['weekly_study_plan_comments','رسالة لولي الأمر']];
window.ATH={init,render,chunks,AR,df,logo:()=>L,
async prep(o){await init();const meta=[['الصف',o.c+' الابتدائي'],['التاريخ',o.d.length?o.d.map(df).join(' / '):'—'],['الأسبوع',o.wk],['زمن الحصة','أونلاين — ٣٠ دقيقة']];
const bl=[{html:`<div class="hd"><div><small>تحضير درس — الرياضيات</small><h1>${o.t}</h1></div><img src="${L}"/></div>`},{html:`<div class="blk"><div class="meta">${meta.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div></div>`}];
for(const [k,t] of SEC){if(!o.f[k])continue;bl.push({html:`<div class="blk"><h2><i></i>${t}</h2></div>`,keepNext:1});chunks(o.f[k]).forEach(c=>bl.push({html:`<div class="blk"><div class="ch">${c}</div></div>`}))}
if(o.s&&o.s.length){bl.push({html:`<div class="blk"><h2><i></i>استراتيجيات التدريس</h2></div>`,keepNext:1});bl.push({html:`<div class="blk"><div class="ch tags">${o.s.map(x=>`<span>${x}</span>`).join('')}</div></div>`})}
if(o.a&&o.a.length){bl.push({html:`<div class="blk"><h2><i></i>الوسائل التعليمية</h2></div>`,keepNext:1});bl.push({html:`<div class="blk"><div class="ch tags">${o.a.map(x=>`<span>${x}</span>`).join('')}</div></div>`})}
bl.push({html:`<div class="blk"><div class="sig"><div>معلم المادة<b>أ. محمود بيومي</b></div><div>المشرف الأكاديمي<b>د. وائل حجازي</b></div></div></div>`});
return render(bl,true)},
async up(blob,name){const u=CKEDITOR.instances.post.config.filebrowserUploadUrl+'&CKEditor=post&CKEditorFuncNum=1&langCode=ar';const fd=new FormData();fd.append('upload',new File([blob],name,{type:'application/pdf'}));const j=await (await fetch(u,{method:'POST',body:fd})).json();return j.url}};
})();
