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
  const r=await fetch('/api/classroom',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token,...data}),signal:ctl.signal,cache:'no-store'});
  let v;try{v=await r.json()}catch{throw Error('ยังไม่ได้เปิดใช้ห้องเรียนออนไลน์ กรุณาลองใหม่ภายหลัง')}
  if(!r.ok)throw Object.assign(Error(v.error||'ระบบออนไลน์ไม่พร้อม'),{status:r.status});return v;
 }catch(e){if(e.name==='AbortError'||e instanceof TypeError)throw Error('เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่');throw e}finally{clearTimeout(timer)}
}
const roomPriorHome25=home;
home=function(){roomPriorHome25();const app=$('#app');let p=app.querySelector('.stats')||app.querySelector('.hero');p?.insertAdjacentHTML('afterend','<button class="room-entry25" onclick="go(\'classroom\')"><span class="room-entry-art25"><i></i><i></i><i></i></span><span><b>ห้องเรียนสะสมคะแนน</b><small>ทำข้อสอบ เลื่อนที่นั่งไปหน้าห้อง</small></span><strong>›</strong></button>')};
function roomDesk25(s){if(!s)return '<div class="room-desk25 empty" aria-label="โต๊ะว่าง"><div class="room-chair25"></div><div class="room-table25"></div></div>';
 return '<button class="room-desk25 '+(s.mine?'mine':'')+'" data-rank="'+Number(s.rank)+'" onclick="roomStudent25('+Number(s.rank)+')"><span class="room-chair25"></span>'+avatarHTML24({kind:'preset',index:Number(s.avatar)},'room-avatar25')+'<span class="room-table25"></span><span class="room-desk-label25"><b>'+esc(s.nickname)+'</b><small>'+Number(s.score).toLocaleString('th-TH')+' คะแนน</small></span></button>'}
function roomStudent25(rank){let s=roomData25?.students.find(x=>Number(x.rank)===rank);if(!s)return;roomDialog25('<h2>'+esc(s.nickname)+'</h2><div class="room-detail25">'+avatarHTML24({kind:'preset',index:Number(s.avatar)})+'<strong>'+Number(s.score).toLocaleString('th-TH')+' คะแนน</strong><p>อันดับ '+Number(s.rank)+' • '+roomTiers25[s.tier]+'</p></div>')}
function roomDialog25(html){let el=$('#roomDialog25');el.innerHTML='<div class="room-dialog-content25"><button class="room-close25" onclick="document.getElementById(\'roomDialog25\').close()" aria-label="ปิด">×</button>'+html+'</div>';if(!el.open)el.showModal()}
function roomJoinForm25(){let me=roomData25?.me,cur=chosenAvatar24(profile());roomDialog25('<h2>'+(me?'แก้ไขชื่อในห้องเรียน':'เข้าร่วมห้องเรียน')+'</h2><p class="muted">ใช้ชื่อเล่นที่ไม่ระบุว่าเป็นใครและรูปตัวละครเท่านั้น ข้อมูลนี้และคะแนนจะเปิดให้ทุกคนที่เข้าเว็บดูได้</p><form id="roomJoinForm25"><label>ชื่อเล่นในห้อง (ไม่ใช่ชื่อจริง)</label><input id="roomAlias25" value="'+esc(me?.nickname||profile().name.slice(0,24))+'" maxlength="24" required><label style="margin:12px 0 5px">เลือกรูปตัวละคร</label><div class="room-avatar-select25">'+avatarNames24.map((n,i)=>'<label title="'+esc(n)+'"><input type="radio" name="avatar" value="'+i+'" '+(i===(me?.avatar??(cur.kind==='preset'?cur.index:0))?'checked':'')+'>'+avatarHTML24({kind:'preset',index:i})+'</label>').join('')+'</div><label class="room-consent25"><input id="roomConsent25" type="checkbox" required> ยินยอมให้แสดงชื่อเล่น ตัวละคร และคะแนนออนไลน์ หากเป็นเด็กให้ผู้ปกครองอนุญาตก่อน</label><p class="muted">เปลี่ยนชื่อหรือออกจากห้องเพื่อลบคะแนนออนไลน์ได้ตลอด ข้อมูลการเรียนในเครื่องจะไม่ถูกลบ</p><p id="roomJoinStatus25" role="status"></p><button class="primary wide" type="submit">บันทึกและเข้าห้องเรียน</button></form>');
 $('#roomJoinForm25').addEventListener('submit',roomJoin25)}
async function roomJoin25(e){e.preventDefault();let local=profile().id,token=roomToken25(local)||roomNewToken25(),form=e.currentTarget,status=$('#roomJoinStatus25'),btn=form.querySelector('button[type=submit]');btn.disabled=true;try{roomSave25(local,token);await roomCall25('join',{name:$('#roomAlias25').value,avatar:Number(new FormData(form).get('avatar')),consent:$('#roomConsent25').checked},token);$('#roomDialog25').close();await roomRefresh25()}catch(err){status.textContent=err.message}finally{btn.disabled=false}}
async function roomLeave25(){if(!confirm('ออกจากห้องเรียนและลบชื่อกับคะแนนออนไลน์ทั้งหมด? ประวัติในเครื่องยังอยู่'))return;const id=profile().id;try{await roomCall25('leave',{},roomToken25(id));roomSave25(id,'');await roomRefresh25()}catch(e){alert(e.message)}}
function roomDraw25(){
 const el=$('#app');const r=roomData25,me=r?.me;const section=roomPage25;
 const row=t=>{const all=r?.students.filter(s=>s.tier===t)||[],top=all.filter(s=>Number(s.seat)<=3),own=all.find(s=>s.mine&&Number(s.seat)>3),n=Number(all[0]?.tier_count||0);const desks=[...top];if(own&&desks.length===3)desks[2]=own;while(desks.length<3)desks.push(null);
 return '<div class="room-row25"><div class="room-row-title25"><span>'+roomTiers25[t]+'</span><small>'+(t===5?'1,000+':t*200+'–'+(t*200+199))+'</small></div><div class="room-desks25">'+desks.map(roomDesk25).join('')+'</div>'+(n>3?'<button class="room-more25" onclick="roomShowTier25('+t+',0)">ดูนักเรียนทั้งหมด '+n+' คน ›</button>':'')+'</div>'};
 el.innerHTML='<div class="row"><button class="back" onclick="go(\'home\')">‹ หน้าหลัก</button><button class="back" onclick="roomRefresh25()" '+(roomBusy25?'disabled':'')+'>อัปเดต ↻</button></div><h1 class="bighead room-heading25">ห้องเรียนสะสมคะแนน</h1><div class="room-summary25"><div><span>คะแนนสะสมของฉัน</span><b>'+(me?Number(me.score).toLocaleString('th-TH'):'—')+'</b></div><div><span>อันดับของฉัน</span><b>'+(me?'#'+me.rank:'—')+'</b></div><div><span>นักเรียน</span><b>'+(r?Number(r.count).toLocaleString('th-TH'):'—')+'</b></div></div>'+
 (roomError25?'<div class="notice" role="status">'+esc(roomError25)+' <button class="back" onclick="roomRefresh25()">ลองใหม่</button></div>':'')+(roomBusy25&&!r?'<div class="notice" role="status">กำลังโหลดห้องเรียน…</div>':'')+
 (r?(me?'<div class="room-actions25"><button class="secondary" onclick="roomJoinForm25()">แก้ไขชื่อและตัวละคร</button><button class="back" onclick="roomLeave25()">ออกจากห้อง</button></div>':'<div class="panel"><p>เริ่มจากท้ายห้อง แล้วสะสมคะแนนจากข้อสอบออนไลน์เพื่อเลื่อนที่นั่ง</p><button class="primary wide" onclick="roomJoinForm25()">เข้าร่วมห้องเรียน</button></div>'):'')+
 '<div class="room-scene25"><div class="room-wall25"><div class="room-board25">หน้าห้อง</div><div class="room-teacher25"><span>📚</span><span>📖</span><span>✏️</span></div></div>'+[5,4,3,2,1,0].map(row).join('')+'<div class="room-door25">ทางเข้า <span>▯</span></div></div><p class="muted center">คะแนนสะสม • เลื่อนที่นั่งอัตโนมัติทุก 200 คะแนน</p><details class="panel"><summary>เกี่ยวกับคะแนนออนไลน์</summary><p>คะแนนจากข้อสอบที่เริ่มหลังเข้าร่วมเท่านั้น ข้อสอบชุดเดิมก่อนเข้าร่วมและฝึกพูดตามไม่รวมคะแนน คะแนนข้อละ 1 คะแนน ข้อสอบนำเข้าและโหมดออฟไลน์จะเก็บผลในเครื่องเท่านั้น</p><p>ใช้ตัวละครและชื่อเล่น ไม่แสดงรูปถ่ายจริง ประวัติข้อสอบ หรือข้อมูลส่วนตัว เครื่องอื่นต้องเข้าร่วมใหม่ เนื่องจากยังไม่มีระบบล็อกอินข้ามเครื่อง</p></details>';
 if(section!==null)roomPage25=null;
}
async function roomRefresh25(){let pid=profile().id,req=++roomReq25;roomProfile25=pid;roomBusy25=true;roomError25='';if(view==='classroom')roomDraw25();
 try{let r=await roomCall25('board');if(req!==roomReq25||profile().id!==pid)return;let old=roomData25?.me?.tier;roomData25=r;roomBusy25=false;if(view==='classroom'){roomDraw25();if(Number.isInteger(old)&&r.me&&r.me.tier>old)roomDialog25('<h2>ยินดีด้วย! 🎉</h2><p>ขยับไป'+roomTiers25[r.me.tier]+'แล้ว</p><button class="primary wide" onclick="document.getElementById(\'roomDialog25\').close()">เยี่ยมเลย</button>')}}
 catch(e){if(req!==roomReq25||profile().id!==pid)return;roomError25=e.message;roomBusy25=false;if(view==='classroom')roomDraw25()}}
async function roomShowTier25(t,offset){roomDialog25('<h2>'+roomTiers25[t]+'</h2><p>กำลังโหลด…</p>');try{let r=await roomCall25('board',{tier:t,offset});if(!$('#roomDialog25').open||view!=='classroom')return;let total=Number(r.students[0]?.tier_count||0);roomDialog25('<h2>'+roomTiers25[t]+'</h2><p class="muted">'+total+' คน</p><div class="room-list25">'+r.students.map(s=>'<div>'+avatarHTML24({kind:'preset',index:Number(s.avatar)})+'<b>'+esc(s.nickname)+(s.mine?' (ฉัน)':'')+'</b><span>'+Number(s.score).toLocaleString('th-TH')+'</span></div>').join('')+'</div><div class="row"><button class="btn" '+(offset===0?'disabled':'')+' onclick="roomShowTier25('+t+','+Math.max(0,offset-30)+')">ก่อนหน้า</button><button class="btn" '+(offset+30>=total?'disabled':'')+' onclick="roomShowTier25('+t+','+(offset+30)+')">ถัดไป</button></div>')}catch(e){roomDialog25('<p>'+esc(e.message)+'</p>')}}
const roomPriorRender25=render;
render=function(){roomPriorRender25();if(view==='classroom'){if(roomProfile25!==profile().id){roomData25=null;roomError25='';roomProfile25=profile().id}roomDraw25();roomRefresh25()}if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount&&el.textContent.includes('Smart Student V2.4.1'))el.textContent=el.textContent.replace('V2.4.1','V2.5')};
setInterval(()=>{if(view==='classroom'&&!roomBusy25&&!$('#roomDialog25').open)roomRefresh25()},45000);
const roomPriorSettings25=settingsPage;
settingsPage=function(){roomPriorSettings25();$('#app').insertAdjacentHTML('beforeend','<div class="panel"><h3>ห้องเรียนออนไลน์</h3><p>จัดการชื่อเล่นสาธารณะ ตัวละคร และคะแนนสะสม</p><button class="secondary wide" onclick="go(\'classroom\')">เปิดห้องเรียน</button></div>')};
const roomPriorChange25=changelogPage;
changelogPage=function(){roomPriorChange25();let a=$('#app');for(const e of a.querySelectorAll('.badge-good'))if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน';a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold"><summary><b>Smart Student V2.5 — ห้องเรียนสะสมคะแนน</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ห้องเรียนออนไลน์ แสดงนักเรียนตามช่วงคะแนน 6 แถว</li><li>เข้าร่วมโดยสมัครใจ ใช้ชื่อเล่นและตัวละคร</li><li>ตรวจคำตอบบนเซิร์ฟเวอร์และป้องกันการส่งคะแนนชุดเดิมซ้ำ</li><li>ไม่อัปโหลดรูปจริงหรือประวัติเดิมจากเครื่อง</li></ul></div></details>');oneTopicAtATime(a,'.changelog-topic')};

// Participants get server-issued questions, not client-reported scores.
let roomStarting25=false;
const roomPriorStart25=startExam,roomPriorFinish25=finishExam,roomPriorMark25=markAnswer;
startExam=async function(){
 const pid=profile().id,token=roomToken25(pid);
 if(!token||subject==='read'||sourceMode==='custom')return roomPriorStart25();
 if(roomStarting25)return;roomStarting25=true;
 const snapshot={g:grade,s:subject,d:level,cat:category,lang:language,iq:iqType,listen:listenType},title=titleFor(),nickname=profile().name,limit=settings().limit||0,prev=view;
 const button=[...$('#app').querySelectorAll('button')].find(x=>x.getAttribute('onclick')==='startExam()');if(button){button.disabled=true;button.textContent='กำลังโหลดข้อสอบออนไลน์…'}
 try{
  const v=await roomCall25('begin',{params:snapshot},token);
  if(profile().id!==pid||view!==prev||grade!==snapshot.g||subject!==snapshot.s||level!==snapshot.d||category!==snapshot.cat||language!==snapshot.lang||listenType!==snapshot.listen||iqType!==snapshot.iq||sourceMode==='custom')return;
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
 if(on.pending)return;on.pending=true;on.locked=true;on.timedOut=on.timedOut||timedOut;on.answers=on.answers||JSON.parse(JSON.stringify(e.answers));
 clearInterval(quizClock);stopMedia();roomSubmitNotice25('กำลังตรวจและบันทึกคะแนนออนไลน์…',false);
 try{
  let r=await roomCall25('submit',{id:on.id,answers:on.answers},on.token);
  if(exam!==e||profile().id!==on.pid)return;
  if(r.qs?.length!==30||!Number.isInteger(r.points))throw Error('ไม่สามารถยืนยันคะแนนได้');
  e.qs=r.qs;e.answers=r.answers||on.answers;const expected=e.qs.reduce((n,q,i)=>n+Number(correctAnswer(q,e.answers[i])),0);if(expected!==r.points)throw Error('คะแนนไม่สอดคล้อง กรุณาติดต่อผู้ดูแล');
  roomPriorFinish25(on.timedOut);result.online25={points:r.points,total:r.total};persist();resultPage();
 }catch(err){if(exam===e){on.pending=false;roomSubmitNotice25(err.message+' • ยังไม่ได้รับการยืนยันคะแนน กรุณาส่งซ้ำ หากส่งสำเร็จแล้วระบบจะไม่บวกซ้ำ',true)}}
};
const roomPriorExamPage25=examPage;
examPage=function(){roomPriorExamPage25();if(exam?.online25?.locked){for(const e of $('#app').querySelectorAll('button')){if(!/ออกจากข้อสอบ/.test(e.textContent))e.disabled=true}roomSubmitNotice25(exam.online25.pending?'กำลังตรวจและบันทึกคะแนนออนไลน์…':'ตอบครบแล้ว กรุณาส่งคำตอบอีกครั้ง',!exam.online25.pending)}};
const roomPriorResult25=resultPage;
resultPage=function(){roomPriorResult25();if(result?.online25){$('#app .resulthero')?.insertAdjacentHTML('afterend','<div class="panel room-result25"><b>สะสมคะแนนออนไลน์ +'+Number(result.online25.points)+'</b><p>คะแนนรวม '+Number(result.online25.total).toLocaleString('th-TH')+' คะแนน</p><button class="primary wide" onclick="go(\'classroom\')">ดูที่นั่งของฉัน →</button></div>')}};
