"use strict";
const kidsCategories288=[
 ['thai','ก–ฮ','ก', 'ไทย'],['abc','A–Z','A','อังกฤษ'],['numbers','ตัวเลข','num-5'],['colors','สี','color-red'],
 ['animals','สัตว์','elephant'],['vehicles','ยานพาหนะ','airplane'],['fruits','ผลไม้','watermelon'],['vegetables','ผัก','carrot'],
 ['shapes','รูปทรง','shape-star'],['space','อวกาศ','saturn'],['body','ร่างกาย','head'],['clothes','เสื้อผ้า','shirt'],
 ['objects','ของใช้','backpack'],['food','อาหารและเครื่องดื่ม','friedegg'],['nature','ธรรมชาติ','rainbow'],['family','ครอบครัว','mother'],
 ['careers','อาชีพ','doctor'],['sports','กีฬา','soccer'],['sportgear','อุปกรณ์กีฬา','ball'],['tools','อุปกรณ์ช่าง','hammer']
];
const kidsLetters288=[...Object.entries(thaiLetterNames).map(([glyph,th],i)=>({k:'thai-'+i,c:'thai',th,en:th,glyph})),...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',(glyph,i)=>({k:'abc-'+i,c:'abc',th:glyph,en:glyph,glyph}))];
const kidsVocab288=[...kidsArt288.filter(r=>kidsCategories288.some(c=>c[0]===r.c)),...kidsLetters288];
const kidsVocabMap288=Object.fromEntries(kidsVocab288.map(r=>[r.k,r]));
let kidsState288=null;
function kidsNewState288(){return {pid:profile().id,lang:'th',screen:'home',cat:'mixed',index:0,items:[],quiz:[],at:0,selected:null,correct:0,stars:0,saved:true}}
function kidsEnsure288(){if(!kidsState288||kidsState288.pid!==profile().id)kidsState288=kidsNewState288();return kidsState288}
function kidsCategoryName288(c){return c==='mixed'?'รวมทุกหมวด':kidsCategories288.find(r=>r[0]===c)?.[1]||'เรียนรู้'}
function kidsItems288(c){return kidsVocab288.filter(r=>c==='mixed'?true:r.c===c)}
function kidsLabel288(r,l){return r.c==='thai'?r.th:r.c==='abc'?r.en:l==='en'?r.en:r.th}
function kidsLang288(r,l){return r.c==='thai'?'th-TH':r.c==='abc'?'en-US':l==='en'?'en-US':'th-TH'}
function kidsVisual288(r){return r.glyph?'<span class="kids-glyph288" role="img" aria-label="'+esc(r.glyph)+'">'+esc(r.glyph)+'</span>':kidsSprite288(r)}
function kidsStars288(n){return '<div class="kids-stars288" aria-label="'+n+' จาก 5 ดาว">'+Array.from({length:5},(_,i)=>'<span aria-hidden="true" class="kids-star288'+(i<n?' earned':'')+'" style="--i:'+i+'"></span>').join('')+'</div>'}
function kidsStarCount288(n){return Math.max(0,Math.min(5,Math.floor(n/2)))}
const kidsStoreKey288=pid=>'smartstudent-prek288:'+pid;
function kidsRead288(pid){
 try{const x=JSON.parse(localStorage.getItem(kidsStoreKey288(pid))||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}
}
function kidsSave288(s){
 // Absolutely separate from db.history, classroom attempts, Ranking or any network request.
 try{const data=kidsRead288(s.pid),k=s.cat+':'+s.lang,prev=data[k]||{};data[k]={best:Math.max(Number(prev.best)||0,s.stars),last:s.stars,rounds:(Number(prev.rounds)||0)+1};localStorage.setItem(kidsStoreKey288(s.pid),JSON.stringify(data));return true}catch{return false}
}
function kidsBuildQuiz288(cat,lang){
 const source=kidsItems288(cat),unique=shuffle(source),round=[];
 if(unique.length<3)return [];
 const first=unique.slice(0,10);
 // The first pass never repeats a character. In the few 8-item categories the last
 // two prompts reverse direction (see picture and identify its name), not the same question.
 for(let i=0;i<10;i++){
  const target=first[i%first.length],reverse=i>=first.length;
  let peers=(cat==='mixed'?kidsItems288(target.c):source).filter(r=>r.k!==target.k&&kidsLabel288(r,lang)!==kidsLabel288(target,lang));
  peers=[...new Map(peers.map(r=>[reverse?kidsLabel288(r,lang):r.k,r])).values()];
  const choices=shuffle([target,...shuffle(peers).slice(0,2)]);
  if(choices.length<3)return [];
  round.push({target,reverse,choices,answer:choices.findIndex(r=>r.k===target.k)})
 }
 return round;
}
function kidsOpen288(){kidsState288=kidsNewState288();go('smartkids')}
function kidsBack288(){
 const s=kidsEnsure288();stopMedia();
 if(s.screen==='home'){go('home');return}
 if(s.screen==='quiz'&&!confirm('ออกจากแบบฝึกชุดนี้? ดาวของชุดที่ยังไม่จบจะไม่ถูกบันทึก'))return;
 if(s.screen==='quiz'||s.screen==='result'){s.screen='learn';s.index=0}else s.screen='home';
 kidsDraw288();window.scrollTo(0,0);
}
function kidsSetLang288(l){let s=kidsEnsure288();if(!['th','en'].includes(l)||s.screen==='quiz')return;stopMedia();s.lang=l;kidsDraw288()}
function kidsChoose288(c){
 let s=kidsEnsure288();if(c!=='mixed'&&!kidsCategories288.some(r=>r[0]===c))return;
 stopMedia();s.cat=c;if(c==='thai')s.lang='th';if(c==='abc')s.lang='en';
 s.items=kidsItems288(c);s.index=0;s.screen='learn';kidsDraw288();window.scrollTo(0,0)
}
function kidsMove288(delta){let s=kidsEnsure288();if(s.screen!=='learn')return;stopMedia();s.index=(s.index+delta+s.items.length)%s.items.length;kidsDraw288()}
const kidsSoundKeys289={elephant:'ช้าง',dog:'สุนัข',cat:'แมว',cow:'วัว',pig:'หมู',chicken:'ไก่ตัวผู้',duck:'เป็ด',bird:'นก',frog:'กบ',sheep:'แกะ',train:'รถไฟ',car:'รถยนต์',helicopter:'เฮลิคอปเตอร์',airplane:'เครื่องบิน',rain:'ฝนตก',clock:'นาฬิกาปลุก',telephone:'โทรศัพท์',drum:'กลอง'};
function kidsSimulatedSound289(r){return r&&soundData.find(s=>s.th===kidsSoundKeys289[r.k])}
function kidsPlaySimulated289(){
 const s=kidsEnsure288();if(s.screen!=='learn')return;
 const clip=kidsSimulatedSound289(s.items[s.index]);if(!clip)return;
 stopMedia();playSound(clip.id,'kidsSimStatus289');
}
function kidsSoundButton289(r){return kidsSimulatedSound289(r)?'<div style="margin-top:10px"><button class="kids-audio288" onclick="kidsPlaySimulated289()">ฟังเสียงจริง</button><div id="kidsSimStatus289" class="kids-status288" role="status"></div></div>':''}
function kidsSpeak288(){
 let s=kidsEnsure288(),r=s.screen==='learn'?s.items[s.index]:s.screen==='quiz'&&!s.quiz[s.at].reverse?s.quiz[s.at].target:null;
 if(!r)return;const status=document.getElementById('kidsVoice288');
 if(!('speechSynthesis' in window)){if(status)status.textContent='เครื่องนี้ไม่มีเสียงอ่าน ยังดูคำและภาพเพื่อฝึกได้';return;}
 try{speak(kidsLabel288(r,s.lang),kidsLang288(r,s.lang),'kidsVoice288')}catch{if(status)status.textContent='เปิดเสียงไม่ได้ ลองอ่านตามคำที่แสดง'}
}
function kidsStart288(){let s=kidsEnsure288();stopMedia();s.quiz=kidsBuildQuiz288(s.cat,s.lang);if(s.quiz.length!==10){alert('หมวดนี้ยังมีคำศัพท์ไม่พอ กรุณาเลือกหมวดอื่น');return}s.screen='quiz';s.at=0;s.correct=0;s.selected=null;kidsDraw288();window.scrollTo(0,0)}
function kidsAnswer288(i){let s=kidsEnsure288();if(s.screen!=='quiz'||s.selected!==null||!Number.isInteger(i)||!s.quiz[s.at].choices[i])return;s.selected=i;if(i===s.quiz[s.at].answer)s.correct++;stopMedia();kidsDraw288()}
function kidsNext288(){
 let s=kidsEnsure288();if(s.screen!=='quiz'||s.selected===null)return;
 if(s.at===9){s.stars=kidsStarCount288(s.correct);s.screen='result';s.saved=kidsSave288(s)}
 else{s.at++;s.selected=null}
 kidsDraw288();window.scrollTo(0,0)
}
function kidsDraw288(){
 let s=kidsEnsure288(),app=$('#app');
 const header='<div class="kids-top288"><button class="kids-back288" onclick="kidsBack288()">‹ '+(s.screen==='home'?'หน้าหลัก':'ย้อนกลับ')+'</button><strong>Smart Student Junior</strong></div>';
 const language='<div class="kids-lang288"><button aria-pressed="'+(s.lang==='th')+'" onclick="kidsSetLang288(\'th\')">ภาษาไทย</button><button aria-pressed="'+(s.lang==='en')+'" onclick="kidsSetLang288(\'en\')">English</button></div>';
 let h='';
 if(s.screen==='home'){
  const records=kidsRead288(s.pid);
  h='<section class="kids-hero288"><h1>โลกใบเล็กของหนู</h1><p>ห้องก่อนวัยเรียน • สนุกกับการฟัง พูด และจดจำภาพ</p><div class="kids-hero-art288">'+['elephant','num-5','airplane'].map(k=>kidsVisual288(kidsVocabMap288[k])).join('')+'</div></section>'+language+'<button class="kids-primary288" onclick="kidsChoose288(\'mixed\')">เรียนรู้รวมทุกหมวด</button><h2 style="margin:22px 0 12px">เลือกสิ่งที่หนูอยากเรียน</h2><div class="kids-grid288">'+kidsCategories288.map(([id,name,art,fixed])=>{
   let r=kidsVocabMap288[art]||(id==='thai'?kidsLetters288[0]:kidsLetters288.find(x=>x.c==='abc')),best=records[id+':'+(fixed==='ไทย'?'th':fixed==='อังกฤษ'?'en':s.lang)]?.best;
   return '<button class="kids-category288" onclick="kidsChoose288(\''+id+'\')">'+kidsVisual288(r)+'<strong>'+esc(name)+'</strong><small>'+kidsItems288(id).length+' คำ'+(best!==undefined?' · '+Math.min(5,Math.max(0,best))+'/5 ดาว':'')+'</small></button>'
  }).join('')+'</div><p class="kids-note288">ฝึกครั้งละ 10 ข้อ รับสูงสุด 5 ดาว ไม่รวมคะแนน Ranking</p>';
 }else if(s.screen==='learn'){
  const r=s.items[s.index],other=r.c==='thai'||r.c==='abc'?'':s.lang==='en'?r.th:r.en;
  h='<h1 class="bighead">'+esc(kidsCategoryName288(s.cat))+'</h1>'+(s.cat==='thai'||s.cat==='abc'?'':language)+'<div class="kids-card288"><p class="kids-note288">'+(s.index+1)+' / '+s.items.length+'</p><div class="kids-large288">'+kidsVisual288(r)+'</div><div class="kids-word288">'+esc(kidsLabel288(r,s.lang))+'</div><div class="kids-translation288">'+esc(other)+'</div><button class="kids-audio288" onclick="kidsSpeak288()">ฟังแล้วพูดตาม</button>'+kidsSoundButton289(r)+'<div id="kidsVoice288" class="kids-status288" aria-live="polite"></div><div class="kids-row288"><button class="kids-secondary288" onclick="kidsMove288(-1)">‹ ก่อนหน้า</button><button class="kids-secondary288" onclick="kidsMove288(1)">ถัดไป ›</button></div></div><button class="kids-primary288" onclick="kidsStart288()">ลองตอบ 10 ข้อ</button><p class="kids-note288">ไม่มีจับเวลา เด็กค่อย ๆ เรียนรู้ได้ตามสบาย</p>';
 }else if(s.screen==='quiz'){
  let q=s.quiz[s.at],done=s.selected!==null,ok=s.selected===q.answer;
  h='<div class="kids-top288"><b>ข้อ '+(s.at+1)+' / 10</b><span>'+esc(kidsCategoryName288(s.cat))+'</span></div><div class="kids-progress288"><i style="width:'+((s.at+(done?1:0))*10)+'%"></i></div><div class="kids-card288"><h2>'+(q.reverse?'ภาพนี้คืออะไร?':'เลือกภาพที่ตรงกับคำ')+'</h2>'+(q.reverse?'<div class="kids-large288">'+kidsVisual288(q.target)+'</div>':'<div class="kids-word288">'+esc(kidsLabel288(q.target,s.lang))+'</div><button class="kids-audio288" onclick="kidsSpeak288()">ฟังคำศัพท์</button><div id="kidsVoice288" class="kids-status288" aria-live="polite"></div>')+'<div class="kids-optiongrid288">'+q.choices.map((r,i)=>'<button class="kids-opt288'+(done?(i===q.answer?' right':i===s.selected?' wrong':''):'')+'" '+(done?'disabled':'')+' onclick="kidsAnswer288('+i+')">'+(q.reverse?esc(kidsLabel288(r,s.lang)):kidsVisual288(r))+'</button>').join('')+'</div>'+(done?'<div class="kids-feedback288'+(ok?'':' wrong')+'" role="status">'+(ok?'เก่งมาก! ตอบถูกแล้ว':'ไม่เป็นไร ลองจำคำนี้นะ')+'<div>'+esc(kidsLabel288(q.target,s.lang))+'</div></div><button class="kids-primary288" onclick="kidsNext288()">'+(s.at===9?'รับดาว':'ข้อต่อไป ›')+'</button>':'')+'</div>';
 }else{
  h='<section class="kids-card288 kids-result288"><h2>'+(s.stars===5?'ยอดเยี่ยม!':'เก่งมากที่ตั้งใจฝึก!')+'</h2><div class="kids-large288">'+kidsVisual288(kidsVocabMap288['shape-star'])+'</div>'+kidsStars288(s.stars)+'<div class="kids-word288">'+s.stars+' / 5 ดาว</div><p>ตอบถูก '+s.correct+' จาก 10 ข้อ</p><p class="kids-note288">'+(s.saved?'ดาวเก็บแยกในเครื่องนี้ ไม่รวมกับ Ranking':'เครื่องนี้บันทึกดาวไม่ได้ แต่ผลรอบนี้ยังแสดงอยู่')+'</p><button class="kids-primary288" onclick="kidsStart288()">ลองใหม่อีกครั้ง</button><div class="kids-row288"><button class="kids-secondary288" onclick="kidsChoose288(\''+s.cat+'\')">กลับไปฝึกคำ</button><button class="kids-secondary288" onclick="kidsState288.screen=\'home\';kidsDraw288()">เลือกหมวดอื่น</button></div></section>';
 }
 app.innerHTML='<div class="kids-room288">'+header+h+'</div>';
}
const kidsOldHome288=home;
home=function(){
 kidsOldHome288();
 const app=$('#app'),markup='<button class="kids-entry288" onclick="kidsOpen288()">'+kidsVisual288(kidsVocabMap288.elephant)+'<span><strong>โลกใบเล็กของหนู</strong><small>ห้องก่อนวัยเรียน • คำศัพท์ 3D ไทยและอังกฤษ</small></span><span class="kids-arrow288">›</span></button>';
 const title=Array.from(app.querySelectorAll('.section-title')).find(x=>x.textContent.includes('เลือกระดับชั้น'));
 if(title)title.insertAdjacentHTML('beforebegin',markup);else app.insertAdjacentHTML('afterbegin',markup);
};
const kidsPrevGo288=go;
go=function(v){
 if(view==='smartkids'&&v!=='smartkids'&&kidsEnsure288().screen==='quiz'&&!confirm('ออกจากชุดนี้? ดาวจะไม่ถูกบันทึกจนกว่าจะตอบครบ 10 ข้อ'))return;
 if(view==='smartkids'&&v!=='smartkids'){stopMedia();kidsState288=null}
 kidsPrevGo288(v);
};
const kidsPrevRender288=render;
render=function(){
 kidsPrevRender288();document.body.classList.toggle('smartkids-mode288',view==='smartkids');
 if(view==='smartkids'){document.body.classList.remove('kindergarten23','bookmode');kidsDraw288()}
 if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.8\.7(?!\.\d)/g,'Smart Student V2.8.8');
};
const kidsOldChange288=changelogPage;
changelogPage=function(){kidsOldChange288();const a=$('#app');a.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});const h='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.8.8 — โลกใบเล็กของหนู</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content">ห้องก่อนวัยเรียน 10 ข้อ รับสูงสุด 5 ดาว ไม่เข้า Ranking พร้อมคลังตัวละคร 3D และปรับข้อสอบอนุบาล</div></details>';const first=a.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',h);else a.insertAdjacentHTML('beforeend',h);oneTopicAtATime(a,'.changelog-topic')};
