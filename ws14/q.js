window.QL=window.QL||[];window.addQs=async function(cid,aid,type,qs){var S=ms=>new Promise(r=>setTimeout(r,ms));
async function load(u){var f=document.createElement('iframe');f.style.cssText='width:1200px;height:700px;position:fixed;left:-3000px';document.body.appendChild(f);await new Promise(r=>{f.onload=r;setTimeout(r,30000);f.src=u});await S(2000);f.contentWindow.alert=()=>{};f.contentWindow.confirm=()=>true;return f}
var ok=0;for(var g of qs){var q=await load('/teacher/questions/create_mcq/cid:'+cid+'/aid:'+aid+'/type:'+type);var qw=q.contentWindow,qd=q.contentDocument;
for(var t=0;t<30;t++){var C=qw.CKEDITOR;if(C&&C.instances.QuestionText&&C.instances.QuestionText.status=='ready'&&C.instances.QuestionAnswer4&&C.instances.QuestionAnswer4.status=='ready')break;await S(500)}
var qf=qd.getElementById('QuestionCreateForm');if(!qf){QL.push('noform');q.remove();continue}qw.jQuery(qf.querySelector('[name="data[Question][options_for_question]"]')).val('4').trigger('change');await S(700);
qw.CKEDITOR.instances.QuestionText.setData('<p>'+g[0]+'</p>');g[1].forEach((o,j)=>qw.CKEDITOR.instances['QuestionAnswer'+(j+1)].setData('<p>'+o+'</p>'));
qw.jQuery(qf.querySelector('[name="data[Question][correct_answer]"]')).val(String(g[2])).trigger('change');var df=qf.querySelector('[name="data[Question][difficulty]"]');if(df)qw.jQuery(df).val('0').trigger('change');var mk=qf.querySelector('[name="data[Question][mark]"]');if(mk&&!mk.value)mk.value='1';await S(1000);
Object.values(qw.CKEDITOR.instances).forEach(e=>e.updateElement());
[...qf.querySelectorAll('input[type=submit],button')].find(x=>/إضافة سؤال/.test(x.value||x.textContent)).click();await new Promise(r=>{q.onload=r;setTimeout(r,30000)});await S(1200);
if(/تم حفظ السؤال بنجاح/.test(q.contentDocument.body.innerText))ok++;q.remove()}
QL.push(aid+' q:'+ok+'/'+qs.length)};
