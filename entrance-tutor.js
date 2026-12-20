"use strict";
// An independent admissions practice room. No ordinary exam, history, or online-score calls.
const entranceRooms261=[
 ['school','ห้องเตรียมสอบมัธยม','สอบเข้า ม.1 และ ม.4'],
 ['university','ห้องเตรียมสอบมหาวิทยาลัย','TGAT • TPAT • A-Level'],
 ['career','ห้องเตรียมสอบสายอาชีพ','ตำรวจ • ทหาร • พยาบาล • อาชีวะ'],
 ['skills','ห้องฝึกทักษะรวม','ฝึกคิด วิเคราะห์ และใช้เหตุผล']
];
const entranceFolders261={
 school:{title:'ห้องเตรียมสอบมัธยม',groups:[['m1','สอบเข้า ม.1','ทบทวนและประยุกต์ความรู้ระดับประถม'],['m4','สอบเข้า ม.4','ทบทวนและประยุกต์ความรู้ระดับมัธยมต้น']]},
 university:{title:'ห้องเตรียมสอบมหาวิทยาลัย',groups:[['tgat','TGAT','ฝึกภาษา การคิด และการทำงาน'],['tpat','TPAT','ฝึกความถนัดพื้นฐานตามด้าน'],['alevel','A-Level','ฝึกวิชาการระดับมัธยมปลาย']]}
};
const entranceGroups261={
 m1:{title:'สอบเข้า ม.1',parent:'school',items:[['m1_math','คณิตศาสตร์'],['m1_sci','วิทยาศาสตร์'],['m1_eng','ภาษาอังกฤษ'],['m1_thai','ภาษาไทย'],['m1_social','สังคมศึกษา']]},
 m4:{title:'สอบเข้า ม.4',parent:'school',items:[['m4_math','คณิตศาสตร์'],['m4_sci','วิทยาศาสตร์'],['m4_eng','ภาษาอังกฤษ'],['m4_thai','ภาษาไทย'],['m4_social','สังคมศึกษา']]},
 tgat:{title:'ฝึกแนว TGAT',parent:'university',items:[['tgat_eng','การสื่อสารภาษาอังกฤษ'],['logic','การคิดอย่างมีเหตุผล'],['tgat_work','การทำงานร่วมกับผู้อื่น']]},
 tpat:{title:'ฝึกความถนัดแนว TPAT',parent:'university',items:[['tpat_tech','พื้นฐานเทคโนโลยีและวิศวกรรม'],['tpat_design','การออกแบบ'],['tpat_teacher','ความถนัดด้านการสอน'],['tpat_health','การคิดและจริยธรรมด้านสุขภาพ']]},
 alevel:{title:'ฝึกแนว A-Level',parent:'university',items:[['alevel_math','คณิตศาสตร์'],['alevel_phy','ฟิสิกส์'],['alevel_chem','เคมี'],['alevel_bio','ชีววิทยา'],['alevel_eng','ภาษาอังกฤษ']]},
 career:{title:'ห้องเตรียมสอบสายอาชีพ',parent:'landing',items:[['career_police','ตำรวจ'],['career_military','ทหาร'],['career_nurse','พยาบาล'],['career_vocation','อาชีวะ']]},
 skills:{title:'ห้องฝึกทักษะรวม',parent:'landing',items:[['logic','ตรรกะและเหตุผล'],['skill_read','อ่านจับใจความ'],['skill_plan','วางแผนและแก้ปัญหา']]}
};
let entranceState261={screen:'landing',group:null,quiz:null,pid:null};
function entranceShuffle261(values){const a=values.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function entranceReset261(){entranceState261={screen:'landing',group:null,quiz:null,pid:profile().id}}
function entranceMove261(screen){entranceState261.screen=screen;entranceState261.quiz=null;tutorDraw26();window.scrollTo(0,0)}
function entranceOpen261(id){if(entranceFolders261[id]||entranceGroups261[id])entranceMove261(id)}
function entranceBack261(){
 const s=entranceState261;
 if(s.screen==='quiz'&&!confirm('ออกจากชุดติวนี้? คะแนนการฝึกซ้อมชุดนี้จะไม่ถูกเก็บ'))return;
 if(s.screen==='quiz'||s.screen==='result')return entranceMove261(s.group);
 if(entranceGroups261[s.screen])return entranceMove261(entranceGroups261[s.screen].parent);
 if(entranceFolders261[s.screen])return entranceMove261('landing');
 go('home');
}
function entranceStart261(id){
 const s=entranceState261,g=entranceGroups261[s.screen]||entranceGroups261[s.group],label=g?.items.find(x=>x[0]===id)?.[1],pool=entranceBanks261[id];
 if(!label||!pool?.length)return;
 if(entranceGroups261[s.screen])s.group=s.screen;
 const questions=entranceShuffle261(pool).slice(0,30).map(q=>{
  const order=entranceShuffle261([0,1,2,3]);
  return {prompt:q.prompt,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer),explain:q.explain};
 });
 s.quiz={id,label,questions,index:0,selected:null,checked:false,score:0};
 s.screen='quiz';tutorDraw26();window.scrollTo(0,0);
}
function entranceSelect261(i){
 const q=entranceState261.quiz;if(entranceState261.screen!=='quiz'||!q||q.checked||!Number.isInteger(i)||i<0||i>3)return;
 q.selected=i;tutorDraw26();
}
function entranceCheck261(){
 const q=entranceState261.quiz;if(entranceState261.screen!=='quiz'||!q||q.checked||q.selected===null)return;
 q.checked=true;q.score+=Number(q.selected===q.questions[q.index].answer);tutorDraw26();
 document.querySelector('.entrance-explain261')?.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function entranceNext261(){
 const q=entranceState261.quiz;if(entranceState261.screen!=='quiz'||!q||!q.checked)return;
 if(q.index===q.questions.length-1)entranceState261.screen='result';
 else{q.index++;q.selected=null;q.checked=false}
 tutorDraw26();window.scrollTo(0,0);
}
const entrancePrevGo261=go;
go=function(v){
 if(view==='tutor'&&v!=='tutor'&&entranceState261.screen==='quiz'&&!confirm('ออกจากชุดติวนี้? คะแนนการฝึกซ้อมชุดนี้จะไม่ถูกเก็บ'))return;
 if(view!=='tutor'&&v==='tutor')entranceReset261();
 entrancePrevGo261(v);
 if(view!=='tutor')entranceReset261();
};
function tutorDraw26(){
 if(entranceState261.pid!==profile().id)entranceReset261();
 document.body.classList.remove('kindergarten23','bookmode');
 const s=entranceState261,app=$('#app'),back='<button class="entrance-back261" onclick="entranceBack261()">‹ '+(s.screen==='landing'?'หน้าหลัก':'ย้อนกลับ')+'</button>';
 const note='<p class="entrance-note261">แนวโจทย์ Smart Student แต่งขึ้นเพื่อฝึกซ้อม • ไม่ใช่ข้อสอบจริงของสนามสอบ • ไม่รวมคะแนนห้องเรียนและผลการเรียนปกติ</p>';
 const folder=entranceFolders261[s.screen],group=entranceGroups261[s.screen];
 let html='';
 if(s.screen==='landing'){
  html='<h1>ติวสอบสู่โรงเรียนในฝัน</h1><div class="entrance-room-grid261">'+entranceRooms261.map(([id,title,sub])=>'<button class="entrance-room261" onclick="entranceOpen261(\''+id+'\')"><span class="entrance-art261 art-'+id+'261" aria-hidden="true"></span><span class="entrance-room-text261"><strong>'+title+'</strong><small>'+sub+'</small></span><span class="entrance-arrow261" aria-hidden="true">›</span></button>').join('')+'</div>'+note+back;
 }else if(folder){
  html=back+'<h1>'+esc(folder.title)+'</h1><div class="entrance-list261">'+folder.groups.map(([id,title,sub])=>'<button class="entrance-item261" onclick="entranceOpen261(\''+id+'\')"><span><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></span><span aria-hidden="true">›</span></button>').join('')+'</div>'+note;
 }else if(group){
  html=back+'<h1>'+esc(group.title)+'</h1><p class="entrance-sub261">เลือกวิชาหรือหัวข้อที่ต้องการฝึก</p><div class="entrance-list261">'+group.items.map(([id,label])=>'<button class="entrance-item261" onclick="entranceStart261(\''+id+'\')"><span><strong>'+esc(label)+'</strong><small>'+Math.min(30,entranceBanks261[id]?.length||0)+' ข้อ พร้อมคำอธิบาย</small></span><span aria-hidden="true">›</span></button>').join('')+'</div>'+note;
 }else if(s.screen==='quiz'){
  const q=s.quiz,item=q.questions[q.index],total=q.questions.length;
  html=back+'<h1>'+esc(q.label)+'</h1><div class="entrance-quiz261"><div class="entrance-progress-label261"><b>ข้อ '+(q.index+1)+' / '+total+'</b><span>ตอบถูก '+q.score+' ข้อ</span></div><progress max="'+total+'" value="'+(q.index+(q.checked?1:0))+'"></progress><h2>'+esc(item.prompt)+'</h2><div class="entrance-options261">'+item.options.map((opt,i)=>{
   const status=q.checked?(i===item.answer?' right':i===q.selected?' wrong':''):i===q.selected?' selected':'';
   return '<button class="entrance-option261'+status+'" aria-pressed="'+(i===q.selected)+'" '+(q.checked?'disabled':'')+' onclick="entranceSelect261('+i+')"><span>'+['ก','ข','ค','ง'][i]+'</span><b>'+esc(opt)+'</b></button>';
  }).join('')+'</div>'+(q.checked?'<div class="entrance-explain261 '+(q.selected===item.answer?'right':'wrong')+'" role="status"><strong>'+(q.selected===item.answer?'ตอบถูก!':'ยังไม่ถูก')+'</strong><p>คำตอบ: '+esc(item.options[item.answer])+'</p><p>'+esc(item.explain)+'</p></div><button class="entrance-action261" onclick="entranceNext261()">'+(q.index===total-1?'ดูผลการติว':'ข้อถัดไป →')+'</button>':'<button class="entrance-action261" onclick="entranceCheck261()" '+(q.selected===null?'disabled':'')+'>ตรวจคำตอบและดูเฉลย</button>')+'</div>';
 }else if(s.screen==='result'){
  const q=s.quiz,total=q.questions.length;
  html=back+'<h1>ผลการติว</h1><div class="entrance-quiz261 entrance-result261"><p>'+esc(entranceGroups261[s.group].title)+' • '+esc(q.label)+'</p><strong class="entrance-score261">'+q.score+' / '+total+'</strong><p>ตอบถูก '+Math.round(q.score/total*100)+'%</p><p class="entrance-note261">คะแนนฝึกซ้อมเท่านั้น ไม่รวมคะแนนห้องเรียนและผลการเรียนปกติ</p><button class="entrance-action261" onclick="entranceStart261(\''+q.id+'\')">ฝึกอีกครั้ง</button><button class="entrance-action261 secondary" onclick="entranceBack261()">เลือกวิชาอื่น</button></div>';
 }
 app.innerHTML='<section class="entrance-page261">'+html+'</section>';
 const homeNav=document.querySelector('#nav button');homeNav?.classList.add('active');
}
