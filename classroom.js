"use strict";
// V2.5 online classroom. Normal local exercises and profiles remain independent.
const roomTiers25=['ท้ายห้อง','แถวถัดไป','กลางห้อง','กลางค่อนไปหน้า','ใกล้หน้าห้อง','หน้าห้อง'];
let roomData25=null,roomError25='',roomBusy25=false,roomReq25=0,roomProfile25='',roomPage25=null,roomOffset25=0,roomLastTier25=null;
const roomKey25=id=>'smartstudent-room25:'+id;
function roomToken25(id=profile().id){try{return localStorage.getItem(roomKey25(id))||''}catch{return ''}}
function roomSave25(id,token){if(token)localStorage.setItem(roomKey25(id),token);else localStorage.removeItem(roomKey25(id))}
function roomNewToken25(){return [...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function roomCall25(action,data={},token=roomToken25()){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),25000);
 try{
  const r=await fetch('/api/classroom',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token,version:26,photoVersion:287,...data}),signal:ctl.signal,cache:'no-store'});
  let v;try{v=await r.json()}catch{throw Error('ยังไม่ได้เปิดใช้ห้องเรียนออนไลน์ กรุณาลองใหม่ภายหลัง')}
  if(!r.ok)throw Object.assign(Error(v.error||'ระบบออนไลน์ไม่พร้อม'),{status:r.status});return v;
 }catch(e){if(e.name==='AbortError'||e instanceof TypeError)throw Error('เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่');throw e}finally{clearTimeout(timer)}
}
const roomPriorHome25=home;
home=function(){roomPriorHome25();const app=$('#app');let p=app.querySelector('.stats')||app.querySelector('.hero');p?.insertAdjacentHTML('afterend','<button class="room-entry25" onclick="go(\'classroom\')"><span class="room-entry-art25"><i></i><i></i><i></i></span><span><b>ห้องเรียนสะสมคะแนน</b><small>ทำข้อสอบ เลื่อนที่นั่งไปหน้าห้อง</small></span><strong>›</strong></button><button class="room-entry25 tutor-entry26" onclick="go(\'tutor\')"><span class="tutor-icon26" aria-hidden="true">📖</span><span><b>ติวสอบสู่โรงเรียนในฝัน</b><small>สอบเข้า ม.1 • ม.4 • มหาวิทยาลัย</small></span><strong>›</strong></button>')};
function roomCrown26(){return '<span class="room-crown26" title="หัวหน้าห้อง" aria-label="หัวหน้าห้อง">👑</span>'}
function roomAvatar26(s,cl=''){return '<span class="room-avatar-wrap26">'+avatarHTML24({kind:'preset',index:Number(s.avatar)},cl)+(s.leader?roomCrown26():'')+'</span>'}
const roomUUID26=id=>typeof id==='string'&&/^[a-f0-9-]{36}$/i.test(id);
function roomDesk25(s){if(!s)return '<div class="room-desk25 empty" aria-label="โต๊ะว่าง"><div class="room-chair25"></div><div class="room-table25"></div></div>';
 if(!roomUUID26(s.id))return '';
 return '<button class="room-desk25 '+(s.mine?'mine':'')+'" onclick="roomStudent26(\''+s.id+'\')" aria-label="ดูคะแนน '+esc(s.nickname)+'"><span class="room-chair25"></span>'+roomAvatar26(s,'room-avatar25')+'<span class="room-table25"></span><span class="room-desk-label25"><b>'+esc(s.nickname)+'</b><small>'+Number(s.score).toLocaleString('th-TH')+' คะแนน</small></span></button>'}
let roomDialogSeq26=0, roomTierStudents26=[];
function roomDialog25(html){let el=$('#roomDialog25');roomDialogSeq26++;el.innerHTML='<div class="room-dialog-content25"><button class="room-close25" onclick="document.getElementById(\'roomDialog25\').close()" aria-label="ปิด">×</button>'+html+'</div>';if(!el.open)el.showModal()}
async function roomStudent26(id){
 if(!roomUUID26(id))return;
 let s=roomData25?.students.find(x=>x.id===id)||roomTierStudents26.find(x=>x.id===id);
 roomDialog25('<p role="status">กำลังโหลดคะแนนสูงสุด…</p>');const seq=roomDialogSeq26,pid=profile().id;
 try{let p=await roomCall25('profile',{student:id});if(seq!==roomDialogSeq26||!$('#roomDialog25').open||view!=='classroom'||pid!==profile().id)return;
 const rows=Array.isArray(p.results)?p.results:[],sorted=rows.slice().sort((a,b)=>grades.indexOf(a.grade)-grades.indexOf(b.grade)||subName(a.subject).localeCompare(subName(b.subject),'th')||a.difficulty-b.difficulty);
 roomDialog25('<div class="room-detail25">'+roomAvatar26({...p,leader:s?.leader})+'<h2>'+esc(p.nickname)+'</h2><strong>'+Number(p.score).toLocaleString('th-TH')+' คะแนน</strong>'+(s?.leader?'<p class="muted">หัวหน้าห้อง</p>':'')+'</div><h3>คะแนนสูงสุดรายวิชา</h3>'+
 (!p.can_view?'<div class="notice">นักเรียนคนนี้ยังไม่ได้อนุญาตให้เปิดเผยคะแนนรายวิชา</div>':!sorted.length?'<p class="empty">ยังไม่มีคะแนนสูงสุดรายวิชา</p>':'<div class="room-best-list26">'+sorted.map(x=>'<div class="room-best-row26"><div><b>'+esc(subName(x.subject))+'</b><small>'+esc(x.grade)+' • '+esc(levels[x.difficulty]||'')+'</small></div><strong class="'+(x.points===30?'perfect':'')+'">'+Number(x.points)+' / 30</strong></div>').join('')+'</div>')+
 (p.mine?'<p class="muted">การเปิดเผยคะแนนรายวิชาปรับได้ในเมนูการตั้งค่าห้องเรียน</p>':''));
 }catch(e){if(seq===roomDialogSeq26&&$('#roomDialog25').open)roomDialog25('<p>'+esc(e.message)+'</p>')}
}
function roomJoinForm25(){
 const me=roomData25?.me,cur=chosenAvatar24(profile()),name=profile().name.trim().normalize('NFC'),valid=/^[\p{L}\p{M}\p{N} _.-]{1,24}$/u.test(name)&&!/\d{7,}/.test(name)&&name!=='นักเรียน';
 if(!valid){roomDialog25('<h2>ตั้งชื่อเล่นในบัญชี</h2><p>ใช้ชื่อเล่น 1–24 ตัวอักษรที่ไม่ระบุชื่อจริง ไม่ต้องตั้งชื่อใหม่แยกในห้องเรียน</p><button class="primary wide" onclick="document.getElementById(\'roomDialog25\').close();openNickname22()">เปิดบัญชีของฉัน</button>');return}
 const avatar=cur.kind==='preset'?cur.index:(me?.avatar??0);
 roomDialog25('<h2>'+(me?'ตั้งค่าห้องเรียน':'เข้าร่วมห้องเรียน')+'</h2><div class="room-account26">'+avatarHTML24({kind:'preset',index:avatar})+'<div><b>'+esc(name)+'</b><small>จากบัญชี Smart Student ของคุณ</small></div></div>'+(cur.kind==='photo'?'<p class="muted">รูปถ่ายจริงจะยังอยู่ในเครื่องจนกว่าจะเปิดอนุญาตจากเมนูรูปโปรไฟล์ออนไลน์</p>':'')+
 '<form id="roomJoinForm25">'+(!me?'<label class="room-consent25"><input id="roomConsent25" type="checkbox" required> ยินยอมให้แสดงชื่อเล่น รูปตัวละคร คะแนนรวมและอันดับออนไลน์ในห้องเรียนและ Ranking (เด็กควรได้รับอนุญาตจากผู้ปกครองก่อน)</label>':'<p class="muted">ใช้ชื่อและรูปปัจจุบันจากบัญชีเดิม ไม่ต้องตั้งชื่อใหม่</p>')+
 '<label class="room-consent25"><input id="roomShare26" type="checkbox" '+(me?.share_results?'checked':'')+'> อนุญาตให้เพื่อนดูคะแนนสูงสุดรายวิชา ระดับชั้น และความยาก รวมถึงชื่อเล่นใน Ranking แยกชั้น/วิชา</label><p class="muted">ไม่แสดงประวัติการเล่นซ้ำ สามารถยกเลิกการเปิดเผยได้ทุกเมื่อ</p><p id="roomJoinStatus25" role="status"></p><button class="primary wide" type="submit">'+(me?'บันทึกการตั้งค่า':'เข้าร่วมห้องเรียน')+'</button></form>');
 $('#roomJoinForm25').addEventListener('submit',e=>roomJoin25(e,name,avatar,Boolean(me)))
}
async function roomJoin25(e,name,avatar,already){
 e.preventDefault();let local=profile().id,token=roomToken25(local)||roomNewToken25(),form=e.currentTarget,status=$('#roomJoinStatus25'),btn=form.querySelector('button[type=submit]');btn.disabled=true;
 try{roomSave25(local,token);await roomCall25('join',{name,avatar,consent:already||$('#roomConsent25')?.checked===true,share:$('#roomShare26').checked},token);if(profile().id===local){$('#roomDialog25').close();await roomRefresh25()}}catch(err){status.textContent=err.message}finally{btn.disabled=false}
}
async function roomLeave25(){if(!confirm('ออกจากห้องเรียนและลบชื่อกับคะแนนออนไลน์ทั้งหมด? ประวัติในเครื่องยังอยู่'))return;const id=profile().id;try{await roomCall25('leave',{},roomToken25(id));roomSave25(id,'');await roomRefresh25()}catch(e){alert(e.message)}}
function roomDraw25(){
 const el=$('#app');const r=roomData25,me=r?.me;const section=roomPage25;
 const row=t=>{const all=r?.students.filter(s=>s.tier===t)||[],top=all.filter(s=>Number(s.seat)<=3),own=all.find(s=>s.mine&&Number(s.seat)>3),n=Number(all[0]?.tier_count||0);const leader=all.find(s=>s.leader),desks=[...new Map([own,leader,...top].filter(Boolean).map(s=>[s.id,s])).values()].slice(0,3).sort((a,b)=>a.seat-b.seat);while(desks.length<3)desks.push(null);
 return '<div class="room-row25"><div class="room-row-title25"><span>'+roomTiers25[t]+'</span><small>'+(t===5?'1,000+':t*200+'–'+(t*200+199))+'</small></div><div class="room-desks25">'+desks.map(roomDesk25).join('')+'</div>'+(n>3?'<button class="room-more25" onclick="roomShowTier25('+t+',0)">ดูนักเรียนทั้งหมด '+n+' คน ›</button>':'')+'</div>'};
 el.innerHTML='<div class="row"><button class="back" onclick="go(\'home\')">‹ หน้าหลัก</button><button class="back" onclick="roomRefresh25()" '+(roomBusy25?'disabled':'')+'>อัปเดต ↻</button></div><h1 class="bighead room-heading25">ห้องเรียนสะสมคะแนน</h1><div class="room-summary25"><div><span>คะแนนรวมทุกเวอร์ชัน</span><b>'+(me?Number(me.score).toLocaleString('th-TH'):'—')+'</b></div><div><span>อันดับของฉัน</span><b>'+(me?'#'+me.rank:'—')+'</b></div><div><span>นักเรียน</span><b>'+(r?Number(r.count).toLocaleString('th-TH'):'—')+'</b></div></div>'+
 (me?'<div class="room-legacy26"><span>คะแนนเดิม V2.5 (รวมแล้ว)</span><b>'+Number(me.legacy_score||0).toLocaleString('th-TH')+'</b></div>':'')+(roomError25?'<div class="notice" role="status">'+esc(roomError25)+' <button class="back" onclick="roomRefresh25()">ลองใหม่</button></div>':'')+(roomBusy25&&!r?'<div class="notice" role="status">กำลังโหลดห้องเรียน…</div>':'')+
 (r?(me?'<div class="room-actions25"><button class="secondary" onclick="roomJoinForm25()">ตั้งค่าการเปิดเผย / ซิงค์บัญชี</button><button class="back" onclick="roomLeave25()">ออกจากห้อง</button></div>':'<div class="panel"><p>เริ่มจากท้ายห้อง แล้วสะสมคะแนนจากข้อสอบออนไลน์เพื่อเลื่อนที่นั่ง</p><button class="primary wide" onclick="roomJoinForm25()">เข้าร่วมห้องเรียน</button></div>'):'')+
 '<div class="room-scene25"><div class="room-wall25"><div class="room-board25">หน้าห้อง</div><div class="room-teacher25"><span>📚</span><span>📖</span><span>✏️</span></div></div>'+[5,4,3,2,1,0].map(row).join('')+'<div class="room-door25">ทางเข้า <span>▯</span></div></div><p class="muted center">รวมคะแนนเดิม + คะแนนสูงสุดรายวิชา • เลื่อนที่นั่งทุก 200 คะแนน</p><details class="panel"><summary>เกี่ยวกับคะแนนออนไลน์</summary><p>นับเฉพาะคะแนนสูงสุดของแต่ละวิชา × ระดับชั้น × ความยาก เช่น 20 → 30 → 19 จะคง 30 คะแนน ไม่สะสมซ้ำ คะแนนออนไลน์เดิม V2.5 รวมในคะแนนและอันดับด้วย หัวหน้าห้องคือผู้ได้คะแนนเต็ม 30 มากที่สุดในชุดวิชาที่แตกต่างกัน หากเสมอใช้คะแนนรวมสูงสุด แล้วผู้เข้าร่วมก่อน ห้องติว ข้อสอบนำเข้า และโหมดออฟไลน์ไม่เพิ่มคะแนน</p><p>ใช้ชื่อเล่นและตัวละคร หรือรูปจริงเมื่ออนุญาตจากเมนูรูปโปรไฟล์ออนไลน์ ไม่แสดงประวัติการเล่นซ้ำ คะแนนรายวิชาแสดงเมื่อเจ้าตัวอนุญาตเท่านั้น เครื่องอื่นต้องเข้าร่วมใหม่ เนื่องจากยังไม่มีระบบล็อกอินข้ามเครื่อง</p></details>';
 el.insertAdjacentHTML('beforeend','<div class="panel">'+photoButton287('ตั้งค่ารูปโปรไฟล์ออนไลน์')+photoNote287()+'</div>');
 if(section!==null)roomPage25=null;
}
async function roomRefresh25(){let pid=profile().id,req=++roomReq25;roomProfile25=pid;roomBusy25=true;roomError25='';if(view==='classroom')roomDraw25();
 try{let r=await roomCall25('board');if(req!==roomReq25||profile().id!==pid)return;if(r.me&&Number(r.me.score_schema||0)<283)throw Error('กรุณาอัปเดตฐานข้อมูล V2.8.3 เพื่อรวมคะแนนเดิม');let old=roomData25?.me?.tier;roomData25=r;roomBusy25=false;if(view==='classroom'){roomDraw25();if(Number.isInteger(old)&&r.me&&r.me.tier>old&&!$('#roomDialog25').open)roomDialog25('<h2>ยินดีด้วย! 🎉</h2><p>ขยับไป'+roomTiers25[r.me.tier]+'แล้ว</p><button class="primary wide" onclick="document.getElementById(\'roomDialog25\').close()">เยี่ยมเลย</button>')}}
 catch(e){if(req!==roomReq25||profile().id!==pid)return;roomError25=e.message;roomBusy25=false;if(view==='classroom')roomDraw25()}}
async function roomShowTier25(t,offset){roomDialog25('<h2>'+roomTiers25[t]+'</h2><p>กำลังโหลด…</p>');const seq=roomDialogSeq26;try{let r=await roomCall25('board',{tier:t,offset});if(seq!==roomDialogSeq26||!$('#roomDialog25').open||view!=='classroom')return;roomTierStudents26=r.students;let total=Number(r.students[0]?.tier_count||0);roomDialog25('<h2>'+roomTiers25[t]+'</h2><p class="muted">'+total+' คน</p><div class="room-list25">'+r.students.filter(s=>roomUUID26(s.id)).map(s=>'<button class="room-list-button26" onclick="roomStudent26(\''+s.id+'\')">'+roomAvatar26(s)+'<b>'+esc(s.nickname)+(s.mine?' (ฉัน)':'')+'</b><span>'+Number(s.score).toLocaleString('th-TH')+'</span></button>').join('')+'</div><div class="row"><button class="btn" '+(offset===0?'disabled':'')+' onclick="roomShowTier25('+t+','+Math.max(0,offset-30)+')">ก่อนหน้า</button><button class="btn" '+(offset+30>=total?'disabled':'')+' onclick="roomShowTier25('+t+','+(offset+30)+')">ถัดไป</button></div>')}catch(e){if(seq===roomDialogSeq26&&$('#roomDialog25').open)roomDialog25('<p>'+esc(e.message)+'</p>')}}
const roomPriorRender25=render;
render=function(){roomPriorRender25();if(view==='classroom'){if(roomProfile25!==profile().id){roomData25=null;roomError25='';roomProfile25=profile().id}roomDraw25();roomRefresh25()}if(view==='tutor')tutorDraw26();if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount&&el.textContent.includes('Smart Student V2.4.1'))el.textContent=el.textContent.replace('V2.4.1','V2.6.1')};
setInterval(()=>{if(view==='classroom'&&!roomBusy25&&!$('#roomDialog25').open)roomRefresh25()},45000);
const roomPriorSettings25=settingsPage;
settingsPage=function(){roomPriorSettings25();$('#app').insertAdjacentHTML('beforeend','<div class="panel"><h3>ห้องเรียนออนไลน์</h3><p>จัดการชื่อเล่นสาธารณะ ตัวละคร และคะแนนสะสม</p><button class="secondary wide" onclick="go(\'classroom\')">เปิดห้องเรียน</button></div>')};
const roomPriorChange25=changelogPage;
changelogPage=function(){roomPriorChange25();let a=$('#app');for(const e of a.querySelectorAll('.badge-good'))if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน';a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold"><summary><b>Smart Student V2.6.1 — แยกห้องติวสอบเข้า</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>จัดอันดับตามคะแนนสูงสุดรายวิชา และมงกุฎหัวหน้าห้องตามจำนวนคะแนนเต็ม</li><li>ใช้ชื่อเล่นและตัวละครจากบัญชีเดิม</li><li>แตะรูปดูคะแนนสูงสุดเมื่อเจ้าของอนุญาต</li><li>ห้องติวสอบเข้าแยกจากแบบฝึกหัดปกติ พร้อมแนวข้อสอบใหม่และเฉลย</li><li>เก็บคะแนน V2.5 แยกต่างหาก</li></ul></div></details>');oneTopicAtATime(a,'.changelog-topic')};

// Participants get server-issued questions, not client-reported scores.
let roomStarting25=false;
const roomPriorStart25=startExam,roomPriorFinish25=finishExam,roomPriorMark25=markAnswer;
startExam=async function(){
 const pid=profile().id,token=roomToken25(pid);
 if(!token||subject==='read'||sourceMode==='custom')return roomPriorStart25();
 if(roomStarting25)return;roomStarting25=true;
 const snapshot={g:grade,s:subject,d:level,cat:category,lang:language,iq:iqType,listen:listenType,pictureVersion:292,pictureAvoid:grades.indexOf(grade)<3?kgRecentPictures285(grade,subject,level,category):[]},title=titleFor(),nickname=profile().name,limit=settings().limit||0,prev=view;
 const button=[...$('#app').querySelectorAll('button')].find(x=>x.getAttribute('onclick')==='startExam()');if(button){button.disabled=true;button.textContent='กำลังโหลดข้อสอบออนไลน์…'}
 try{
  const v=await roomCall25('begin',{params:snapshot},token);
  if(profile().id!==pid||view!==prev||grade!==snapshot.g||subject!==snapshot.s||level!==snapshot.d||category!==snapshot.cat||language!==snapshot.lang||listenType!==snapshot.listen||iqType!==snapshot.iq||sourceMode==='custom')return;
  if(String(snapshot.cat).startsWith('L292:')&&(!v.qs?.every(q=>lessonSelected292(snapshot.g,snapshot.s,snapshot.cat).some(l=>l.id===q.lessonId))||!v.qs?.length))throw Error('กรุณาอัปเดตระบบข้อสอบออนไลน์ก่อนเลือกบทเรียน');
  if(!v.id||v.qs?.length!==30)throw Error('ข้อสอบออนไลน์ไม่สมบูรณ์');
  stopMedia();exam={id:Date.now(),qs:v.qs,seenKey:'classroom25|'+snapshot.g+'|'+snapshot.s+'|'+snapshot.d,answers:Array(30).fill(null),matchDraft:{},matchLeft:{},readDraft:{},memSeen:{},index:0,page:0,pageSize:grades.indexOf(snapshot.g)<3||['listen','iq'].includes(snapshot.s)?1:2,start:Date.now(),grade:snapshot.g,subject:snapshot.s,level:snapshot.d,category:snapshot.cat,sourceMode:'original',lang:snapshot.lang,iqType:snapshot.iq,listenType:snapshot.listen,title,nickname,limit,online25:{id:v.id,pid,token}};
  expiryBusy=false;view='exam';render();clearInterval(quizClock);quizClock=setInterval(updateClock,750);window.scrollTo(0,0);autoQuestion();
 }catch(e){if(profile().id===pid&&view===prev){if(confirm(e.message+'\nทำแบบฝึกในเครื่องแทน (ไม่สะสมคะแนนออนไลน์) หรือไม่?'))roomPriorStart25()}}
 finally{roomStarting25=false;if(button?.isConnected){button.disabled=false;button.textContent='เริ่มทำแบบฝึกหัด →'}}
};
markAnswer=function(i,a){if(exam?.online25?.locked)return;roomPriorMark25(i,a)};
function roomSubmitNotice25(message,retry){document.getElementById('roomSubmitNotice25')?.remove();$('#app').insertAdjacentHTML('afterbegin','<div id="roomSubmitNotice25" class="notice" role="status">'+esc(message)+(retry?'<button class="secondary wide" onclick="finishExam()">ลองส่งคำตอบอีกครั้ง</button>':'')+'</div>');document.getElementById('roomSubmitNotice25').scrollIntoView({block:'start'})}
finishExam=async function(timedOut=false){
 const e=exam,on=e?.online25;if(!on)return roomPriorFinish25(timedOut);
 if(on.pending)return;if(!on.locked)syncMatchAnswers285(e);on.pending=true;on.locked=true;on.timedOut=on.timedOut||timedOut;on.answers=on.answers||JSON.parse(JSON.stringify(e.answers));
 clearInterval(quizClock);stopMedia();roomSubmitNotice25('กำลังตรวจและบันทึกคะแนนออนไลน์…',false);
 try{
  let r=await roomCall25('submit',{id:on.id,answers:on.answers},on.token);
  if(exam!==e||profile().id!==on.pid)return;
  if(r.qs?.length!==30||!Number.isInteger(r.points)||!Number.isFinite(Number(r.total)))throw Error('ไม่สามารถยืนยันคะแนนได้');
  e.qs=r.qs;e.answers=r.answers||on.answers;const expected=e.qs.reduce((n,q,i)=>n+Number(correctAnswer(q,e.answers[i])),0);if(expected!==r.points)throw Error('คะแนนไม่สอดคล้อง กรุณาติดต่อผู้ดูแล');
  roomPriorFinish25(on.timedOut);roomData25=null;result.online25={points:r.points,total:r.total,delta:r.delta,best:r.best};persist();resultPage();
 }catch(err){if(exam===e){on.pending=false;roomSubmitNotice25(err.message+' • ยังไม่ได้รับการยืนยันคะแนน กรุณาส่งซ้ำ หากส่งสำเร็จแล้วระบบจะไม่บวกซ้ำ',true)}}
};
const roomPriorExamPage25=examPage;
examPage=function(){roomPriorExamPage25();if(exam?.online25?.locked){for(const e of $('#app').querySelectorAll('button')){if(!/ออกจากข้อสอบ/.test(e.textContent))e.disabled=true}roomSubmitNotice25(exam.online25.pending?'กำลังตรวจและบันทึกคะแนนออนไลน์…':'ตอบครบแล้ว กรุณาส่งคำตอบอีกครั้ง',!exam.online25.pending)}};
const roomPriorResult25=resultPage;
resultPage=function(){roomPriorResult25();if(result?.online25){$('#app .resulthero')?.insertAdjacentHTML('afterend','<div class="panel room-result25"><b>สะสมคะแนนออนไลน์ +'+Number(result.online25.delta??result.online25.points)+'</b><p>สถิติสูงสุด '+Number(result.online25.best??result.online25.points)+'/30 • '+(result.online25.delta===0?'รักษาคะแนนสูงสุดเดิม':'อัปเดตคะแนนสูงสุด')+'</p><p>คะแนนรวมทุกเวอร์ชัน '+Number(result.online25.total).toLocaleString('th-TH')+' คะแนน</p><button class="primary wide" onclick="go(\'classroom\')">ดูที่นั่งของฉัน →</button></div>')}};

