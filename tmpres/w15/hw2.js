window.HWL=[];window.runHW=async function(list){var S=ms=>new Promise(r=>setTimeout(r,ms));
var GC={G2:'101870304',G3:'101870310',G4:'101870279'};
async function load(u){var f=document.createElement('iframe');f.style.cssText='width:1200px;height:700px;position:fixed;left:-3000px';document.body.appendChild(f);await new Promise(r=>{f.onload=r;setTimeout(r,30000);f.src=u});await S(2000);f.contentWindow.alert=()=>{};f.contentWindow.confirm=()=>true;return f}
async function navWait(f){await new Promise(r=>{f.onload=r;setTimeout(r,30000)});await S(1500)}
for(var b of list){try{
 var cid=b.cid,title=(b.kind=='exam'?b.title:'واجب: '+b.t);
 var f=await load('/teacher/'+(b.kind=='exam'?'exams':'homeworks')+'/create/cid:'+cid);var w=f.contentWindow,d=f.contentDocument,fm=d.getElementById('AssignmentCreateForm'),$=w.jQuery;
 $('#AssignmentTitle').val(title).trigger('change');
 ['publishdate','duedate','cutoffdate'].forEach((id,i)=>{var e=d.getElementById(id);if(!e)return;e.removeAttribute('readonly');e.value=[b.pub,b.due,b.due][i];$(e).trigger('change')});
 var gc=d.getElementById('AssignmentGradeCategoryId');var gv=b.kind=='exam'?[...gc.options].find(o=>/تقويمات/.test(o.text)):[...gc.options].find(o=>o.value==GC[b.c])||[...gc.options].find(o=>/مهام/.test(o.text));if(gv)$(gc).val(gv.value).trigger('change');
 if(b.prep){var ps=d.getElementById('prep_title');if(ps){$(ps).val(b.prep).trigger('change')}}
 var rad=fm.querySelector('[name="data[Assignment][publish_to]"][value="0"]');rad.click();await S(500);
 fm.querySelectorAll('input.group_checkbox').forEach(c=>{var lb=(c.closest('label,div,li,td')||{}).textContent||'';var want=b.only?(lb.includes(b.only)):true;if(c.checked!==want)c.click()});window.SECL=[...fm.querySelectorAll('input.group_checkbox')].map(c=>c.checked+':'+((c.closest('label,div,li,td')||{}).textContent||'').replace(/\s+/g,' ').trim().slice(0,30));await S(500);
 var ns=fm.querySelectorAll('input.group_checkbox:checked').length;
 fm.querySelector('input[name="data[Save]"]').click();await navWait(f);
 var u=f.contentWindow.location.href,m=u.match(/aid:([^/]+)/);f.remove();if(!m)throw 'create failed '+u.replace(/.*classera.com/,'').replace(/[^\w\/:\-]/g,'').slice(0,60);
 var aid=m[1],ok=0;
 for(var i=0;i<b.q.length;i++){var g=b.q[i];
  for(var att=0;att<3;att++){var q=await load('/teacher/questions/create_mcq/cid:'+cid+'/aid:'+aid+'/type:9AY4RTCcUY1L5XJ0isxZbgC1E9');var qw=q.contentWindow,qd=q.contentDocument;
   for(var t=0;t<30;t++){var C=qw.CKEDITOR;if(C&&C.instances.QuestionText&&C.instances.QuestionText.status=='ready'&&C.instances.QuestionAnswer4&&C.instances.QuestionAnswer4.status=='ready')break;await S(500)}
   var qf=qd.getElementById('QuestionCreateForm');qw.jQuery(qf.querySelector('[name="data[Question][options_for_question]"]')).val('4').trigger('change');await S(700);
   qw.CKEDITOR.instances.QuestionText.setData('<p>'+g[0]+'</p>');g[1].forEach((o,j)=>qw.CKEDITOR.instances['QuestionAnswer'+(j+1)].setData('<p>'+o+'</p>'));
   qw.jQuery(qf.querySelector('[name="data[Question][correct_answer]"]')).val(String(g[2])).trigger('change');qw.jQuery(qf.querySelector('[name="data[Question][difficulty]"]')).val('0').trigger('change');await S(1000);
   Object.values(qw.CKEDITOR.instances).forEach(e=>e.updateElement());
   if(!qw.CKEDITOR.instances.QuestionText.getData().length||!qw.CKEDITOR.instances.QuestionAnswer4.getData().length){q.remove();continue}
   [...qf.querySelectorAll('input[type=submit],button')].find(x=>/إضافة سؤال/.test(x.value||x.textContent)).click();await navWait(q);
   var sv=/تم حفظ السؤال بنجاح/.test(q.contentDocument.body.innerText);q.remove();if(sv)ok++;break}
 }
 HWL.push('OK '+b.c+' '+(b.t||b.title)+' sec:'+ns+' q:'+ok+'/'+b.q.length+' aid:'+aid);
}catch(e){HWL.push('ERR '+b.c+' '+(b.t||b.title)+' '+e)}}
HWL.push('DONE')};
