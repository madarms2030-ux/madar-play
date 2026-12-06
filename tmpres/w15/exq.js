window.S=ms=>new Promise(r=>setTimeout(r,ms));
(function(){const TY='aoYLvdiktt5jLQaRYTgPsgC1E9';
async function load(u){const f=document.createElement('iframe');f.style.cssText='width:1200px;height:700px;position:fixed;left:-3000px';document.body.appendChild(f);await new Promise(r=>{f.onload=r;setTimeout(r,30000);f.src=u});await S(1500);f.contentWindow.alert=()=>{};f.contentWindow.confirm=()=>true;return f}
async function navWait(f){await new Promise(r=>{f.onload=r;setTimeout(r,30000)});await S(1200)}
async function addMC(cid,aid,g){for(let att=0;att<3;att++){const q=await load(`/teacher/questions/create_mcq/cid:${cid}/aid:${aid}/type:${TY}`);const qw=q.contentWindow,qd=q.contentDocument;for(let t=0;t<30;t++){const C=qw.CKEDITOR;if(C&&C.instances.QuestionText&&C.instances.QuestionText.status=='ready'&&C.instances.QuestionAnswer4&&C.instances.QuestionAnswer4.status=='ready')break;await S(500)}
 const qf=qd.getElementById('QuestionCreateForm');qw.jQuery(qf.querySelector('[name="data[Question][options_for_question]"]')).val('4').trigger('change');await S(700);
 qw.CKEDITOR.instances.QuestionText.setData('<p>'+g[0]+'</p>');g[1].forEach((o,j)=>qw.CKEDITOR.instances['QuestionAnswer'+(j+1)].setData('<p>'+o+'</p>'));
 qw.jQuery(qf.querySelector('[name="data[Question][correct_answer]"]')).val(String(g[2])).trigger('change');await S(900);Object.values(qw.CKEDITOR.instances).forEach(e=>e.updateElement());
 if(!qw.CKEDITOR.instances.QuestionText.getData().length||!qw.CKEDITOR.instances.QuestionAnswer4.getData().length){q.remove();continue}
 [...qf.querySelectorAll('input[type=submit],button')].find(x=>/إضافة سؤال/.test(x.value||x.textContent)).click();await navWait(q);const sv=/تم حفظ السؤال بنجاح/.test(q.contentDocument.body.innerText);q.remove();if(sv)return 1}return 0}
async function addTF(cid,aid,g){for(let att=0;att<3;att++){const q=await load(`/teacher/questions/create_tfq/id:trueOrFalse/cid:${cid}/aid:${aid}/type:${TY}`);const qw=q.contentWindow,qd=q.contentDocument;for(let t=0;t<30;t++){const C=qw.CKEDITOR;if(C&&C.instances.QuestionText&&C.instances.QuestionText.status=='ready')break;await S(500)}
 const qf=qd.getElementById('QuestionCreateForm');qw.CKEDITOR.instances.QuestionText.setData('<p>'+g[0]+'</p>');qw.jQuery(qf.querySelector('[name="data[Question][tfq_answer]"]')).val(g[1]?'1':'2').trigger('change');await S(800);qw.CKEDITOR.instances.QuestionText.updateElement();
 if(!qw.CKEDITOR.instances.QuestionText.getData().length){q.remove();continue}
 [...qf.querySelectorAll('input[type=submit],button')].find(x=>/إضافة سؤال/.test(x.value||x.textContent)).click();await navWait(q);const sv=/تم حفظ السؤال بنجاح/.test(q.contentDocument.body.innerText);q.remove();if(sv)return 1}return 0}
window.fillExam=async function(cid,aid,G,log){if(!window.EQ)window.EQ=await fetch('https://raw.githubusercontent.com/madarms2030-ux/madar-play/217798e1fe6092635ffcb3a794e4906f859b1f64/tmpres/w15/exam_q.json').then(r=>r.json());let m=0,t=0;for(const g of EQ[G].MC){m+=await addMC(cid,aid,g);log.p=m+'/15 mc'}for(const g of EQ[G].TF){t+=await addTF(cid,aid,g);log.p=m+'/15 mc '+t+'/5 tf'}log.done=1;return [m,t]};
})();
