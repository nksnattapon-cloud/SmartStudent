/* Smart Student 2.8.6 — online, server-verified weighted rankings.
   The classroom score ledger and local history are intentionally independent. */
'use strict';
const rank286={period:'all',grade:'',subject:'',offset:0,data:null,busy:false,error:'',sequence:0,pid:'',key:''};
const rankSubjects286=['math','thai','eng','sci','social','hist','chinese','tech','health','art','work','general','listen','iq'];
const rankFormat286=n=>Math.max(0,Number(n)||0).toLocaleString('th-TH');
const rankSkipKey286=id=>'ss-ranking-optout286:'+id;
function rankSkipped286(id=profile().id){try{return localStorage.getItem(rankSkipKey286(id))==='yes'}catch{return false}}
function rankSetSkip286(id,skip){try{if(skip)localStorage.setItem(rankSkipKey286(id),'yes');else localStorage.removeItem(rankSkipKey286(id))}catch{}}
function rankAvatar286(avatar,large=false){
 const ix=avatar===null||avatar===undefined?null:Number(avatar);
 if(!Number.isInteger(ix)||ix<0||ix>=12)return '<span class="rank-avatar286 rank-anon286 '+(large?'rank-character286':'')+'" aria-hidden="true"><i></i><b></b></span>';
 const x=(ix%4)*100/3,y=Math.floor(ix/4)*50;
 return '<span class="rank-avatar286 '+(large?'rank-character286':'rank-face286')+'" aria-hidden="true" style="--rank-avatar-x:'+x+'%;--rank-avatar-y:'+y+'%"></span>';
}
function rankOptions286(values,current,title,label){
 return '<option value="">'+title+'</option>'+values.map(v=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(label(v))+'</option>').join('');
}
function rankPodium286(place,row){
 const label=place===1?'ทองคำ':place===2?'เงิน':'ทองแดง';
 if(!row)return '<div class="rank-podium286 rank-place'+place+' rank-empty286" aria-label="อันดับ '+place+' ยังว่าง"><div class="rank-plaque286"><strong>'+place+'</strong><small>ยังว่าง</small></div></div>';
 const name=esc(row.nickname||'นักเรียน');
 return '<div class="rank-podium286 rank-place'+place+(row.mine?' rank-mine286':'')+'" aria-label="อันดับ '+place+' '+name+' '+rankFormat286(row.score)+' คะแนน">'+
 '<div class="rank-person286">'+rankPhotoAvatar287(row,true)+(place===1?'<span class="rank-crown286" aria-hidden="true"></span>':'')+'</div>'+
 '<div class="rank-plaque286"><strong class="rank-place-num286">'+place+'</strong><b title="'+name+'">'+name+'</b><span>'+rankFormat286(row.score)+'</span></div></div>';
}
function rankRow286(r){
 return '<div class="rank-row286'+(r.mine?' rank-own-row286':'')+'"><span class="rank-row-number286">'+rankFormat286(r.rank)+'</span>'+rankPhotoAvatar287(r)+'<b class="rank-name286" title="'+esc(r.nickname||'นักเรียน')+'">'+esc(r.nickname||'นักเรียน')+(r.mine?' <small>ฉัน</small>':'')+'</b><strong>'+rankFormat286(r.score)+'</strong></div>';
}
function rankDraw286(){
 if(view!=='ranking')return;
 const r=rank286.data,leaders=r?.leaders||[],rows=r?.students||[],me=r?.me,count=Number(r?.count||0);
 const loaded=Boolean(r),last=Math.min(count,rank286.offset+33);
 const ownRank=Number(me?.rank||0),ownOffset=ownRank>3?Math.floor((ownRank-4)/30)*30:0;
 const periods=[['week','สัปดาห์นี้'],['month','เดือนนี้'],['all','ทั้งหมด']];
 const info='<details class="rank-rules286"><summary>วิธีคิดคะแนน Ranking</summary><div class="rank-weight286"><span>ง่าย <b>×1</b></span><span>ปานกลาง <b>×2</b></span><span>ยาก <b>×3</b></span></div><p>คิดคะแนนจากสถิติสูงสุดของแต่ละวิชา × ชั้นเรียน × ระดับความยาก ในช่วงเวลาที่เลือก ไม่บวกคะแนนซ้ำ หากคะแนนเท่ากัน ผู้ที่เข้าร่วมก่อนอยู่ลำดับก่อน</p><p>คะแนนรวมใช้ข้อสอบออนไลน์ที่ตรวจจากเซิร์ฟเวอร์เท่านั้น ไม่รวมเกม ฝึกพูด ห้องติว ข้อสอบนำเข้า และการเล่นออฟไลน์ ผู้เรียนที่เข้าร่วมแล้วทุกคนมีอันดับในรายการรวม แม้ได้ 0 คะแนน</p><p>สัปดาห์เริ่มวันจันทร์ตามเวลาไทย ข้อมูลในช่วงสัปดาห์และเดือนเริ่มนับจากข้อมูลที่ระบบยังเก็บได้และหลังอัปเดตนี้ ส่วนคะแนนห้องเรียนเดิมไม่เปลี่ยน</p><p>กรองชั้นหรือวิชาเฉพาะผู้ที่มีผลสอบในหมวดนั้น ผู้ที่ไม่เปิดเผยรายวิชายังติดอันดับแต่ไม่เปิดชื่อบนกระดานที่กรอง</p></details>';
 const own=me?'<section class="rank-own286">'+rankPhotoAvatar287({...me,mine:true})+'<div><small>อันดับของคุณ</small><b>'+(ownRank?'#'+rankFormat286(ownRank):'ยังไม่มีอันดับในหมวดนี้')+'</b></div><strong>'+rankFormat286(me.score)+' <small>คะแนน</small></strong>'+(ownRank>3&&ownOffset!==rank286.offset?'<button class="rank-show-me286" onclick="rankFindMe286()">ดูอันดับของฉัน</button>':'')+'</section>':
 (loaded?'<section class="rank-join286"><b>ทุกคนมีโอกาสติดอันดับ</b><p>เข้าร่วมด้วยชื่อเล่นและตัวละคร แล้วเริ่มทำข้อสอบออนไลน์</p><button onclick="rankJoinPrompt286(false)">เข้าร่วม Ranking</button></section>':'');
 mainContent('<div class="rank-screen286"><div class="rank-header286"><div class="rank-brand286">Smart <b>Student</b></div><h1>จัดอันดับนักเรียน</h1><button class="rank-refresh286" aria-label="รีเฟรชอันดับ" onclick="rankLoad286()" '+(rank286.busy?'disabled':'')+'>↻</button></div>'+
 '<div class="rank-filters286"><div class="rank-period286" role="group" aria-label="ช่วงเวลา">'+periods.map(([v,l])=>'<button aria-pressed="'+(rank286.period===v)+'" class="'+(rank286.period===v?'selected':'')+'" onclick="rankFilter286(\'period\',\''+v+'\')">'+l+'</button>').join('')+'</div><div class="rank-selects286"><select aria-label="ระดับชั้น" onchange="rankFilter286(\'grade\',this.value)">'+rankOptions286(grades,rank286.grade,'ทุกระดับชั้น',x=>x)+'</select><select aria-label="วิชา" onchange="rankFilter286(\'subject\',this.value)">'+rankOptions286(rankSubjects286,rank286.subject,'ทุกวิชา',subName)+'</select></div></div>'+
 '<div class="rank-stage286" aria-label="สามอันดับแรก">'+[2,1,3].map(n=>rankPodium286(n,leaders.find(x=>Number(x.rank)===n))).join('')+'</div>'+
 '<div class="rank-count286">'+(loaded?'นักเรียน '+rankFormat286(count)+' คน':'จัดอันดับจากคะแนนจริง')+(rank286.busy?' <span role="status">กำลังโหลด…</span>':'')+'</div>'+
 (rank286.error?'<div class="rank-error286" role="alert">'+esc(rank286.error)+'<button onclick="rankLoad286()">ลองใหม่</button></div>':'')+
 (loaded&&count>3?'<section class="rank-list286" aria-label="รายชื่อผู้เล่นอันดับ 4 เป็นต้นไป">'+rows.map(rankRow286).join('')+(rows.length?'':'<p class="rank-empty-list286">ไม่พบอันดับในหน้านี้</p>')+'</section><div class="rank-pagination286"><button onclick="rankPageOffset286(-30)" '+(rank286.offset===0||rank286.busy?'disabled':'')+'>‹ ก่อนหน้า</button><span>'+(rows.length?rankFormat286(rank286.offset+4)+'–'+rankFormat286(last):'—')+' / '+rankFormat286(count)+'</span><button onclick="rankPageOffset286(30)" '+(last>=count||rank286.busy?'disabled':'')+'>ถัดไป ›</button></div>':'')+
 (loaded&&count===0?'<div class="rank-empty-list286">ยังไม่มีผู้เล่นในช่วงเวลาหรือหมวดนี้<br>เลือกทั้งหมด หรือเริ่มทำข้อสอบออนไลน์</div>':'')+
 own+(me?'<div class="rank-photo-entry287">'+photoButton287('ตั้งค่ารูปโปรไฟล์ออนไลน์')+photoNote287()+'</div>':'')+info+'</div>');
}
async function rankLoad286(){
 const req=++rank286.sequence,pid=profile().id,filters={period:rank286.period,grade:rank286.grade,subject:rank286.subject,offset:rank286.offset};
 const key=JSON.stringify(filters)+pid;if(rank286.key!==key){rank286.data=null;rank286.key=key}
 rank286.busy=true;rank286.error='';rankDraw286();
 try{
  const r=await roomCall25('rank',filters,roomToken25(pid));
  if(req!==rank286.sequence||view!=='ranking'||profile().id!==pid)return;
  if(r?.schema!==286||!Array.isArray(r.leaders)||!Array.isArray(r.students))throw Error('ระบบ Ranking ยังไม่พร้อม กรุณาตรวจการอัปเดตฐานข้อมูล');
  rank286.data=r;
  if(rank286.offset>0&&rank286.offset+3>=Number(r.count||0)&&r.students.length===0){rank286.offset=Math.max(0,Math.floor((Number(r.count||0)-4)/30)*30);return rankLoad286()}
 }catch(e){if(req!==rank286.sequence||view!=='ranking'||profile().id!==pid)return;rank286.error=e.message||'โหลดอันดับไม่สำเร็จ'}
 finally{if(req===rank286.sequence&&view==='ranking'&&profile().id===pid){rank286.busy=false;rankDraw286()}}
}
function rankFilter286(key,value){
 if(key==='period'&&!['week','month','all'].includes(value))return;
 if(key==='grade'&&value!==''&&!grades.includes(value))return;
 if(key==='subject'&&value!==''&&!rankSubjects286.includes(value))return;
 if(!['period','grade','subject'].includes(key))return;
 rank286[key]=value;rank286.offset=0;rankLoad286();
}
function rankPageOffset286(delta){
 if(rank286.busy)return;const next=rank286.offset+delta,count=Number(rank286.data?.count||0);
 if(next<0||next+3>=count)return;
 rank286.offset=next;rankLoad286();window.scrollTo(0,0);
}
function rankFindMe286(){
 const n=Number(rank286.data?.me?.rank||0);
 if(n<=3||!n)return;rank286.offset=Math.floor((n-4)/30)*30;rankLoad286();window.scrollTo(0,0);
}
function rankPage286(){
 const pid=profile().id;
 if(rank286.pid!==pid){rank286.pid=pid;rank286.offset=0;rank286.data=null;rank286.key='';}
 rankLoad286();
}
// Offer online enrollment at the first ordinary scored exam, without forcing
// children to publish personal information or converting offline scores into competitive points.
const rankPriorStart286=startExam;
startExam=async function(){
 if(!roomToken25()&&!rankSkipped286()&&subject!=='read'&&sourceMode!=='custom'){
  rankJoinPrompt286(true);return;
 }
 return rankPriorStart286();
};
function rankJoinPrompt286(resume){
 const pid=profile().id,name=(profile().name||'').trim().normalize('NFC'),cur=chosenAvatar24(profile());
 const valid=/^[\p{L}\p{M}\p{N} _.-]{1,24}$/u.test(name)&&!/\d{7,}/.test(name)&&name!=='นักเรียน';
 const offline=resume?'<button type="button" class="secondary wide" id="rankOffline286">ทำแบบฝึกในเครื่อง (ไม่เข้า Ranking)</button>':'';
 if(!valid){
  roomDialog25('<h2>ตั้งชื่อเล่นก่อนเข้าร่วม</h2><p>ใช้ชื่อเล่น ไม่ต้องใช้ชื่อจริงหรือรูปถ่าย อันดับออนไลน์จะใช้ตัวละครแทน</p><button class="primary wide" onclick="document.getElementById(\'roomDialog25\').close();openNickname22()">ตั้งชื่อเล่น</button>'+offline);
  if(resume)$('#rankOffline286').addEventListener('click',()=>rankOffline286(pid));
  return;
 }
 const avatar=cur.kind==='preset'?cur.index:0;
 roomDialog25('<h2>เข้าร่วม Ranking</h2><div class="room-account26">'+avatarHTML24({kind:'preset',index:avatar})+'<div><b>'+esc(name)+'</b><small>โปรไฟล์ Smart Student</small></div></div><p>ทำข้อสอบออนไลน์เพื่อให้ชื่อเล่นของคุณติดอันดับ พร้อมสะสมคะแนนห้องเรียนตามปกติ</p><form id="rankJoinForm286"><label class="room-consent25"><input type="checkbox" id="rankConsent286" required> ยินยอมให้แสดงชื่อเล่น ตัวละคร คะแนนรวมและอันดับออนไลน์ (หากเป็นเด็ก ให้ผู้ปกครองอนุญาตก่อน)</label><label class="room-consent25"><input type="checkbox" id="rankShare286"> อนุญาตแสดงชื่อเล่นในอันดับแยกชั้น/วิชาและคะแนนรายวิชา</label><p class="muted">รูปจริงจะไม่ถูกส่งจนกว่าจะเปิดอนุญาตจากเมนูรูปโปรไฟล์ออนไลน์ • จัดการการเปิดเผยได้ทุกเมื่อ</p><p id="rankJoinStatus286" role="status"></p><button class="primary wide" type="submit">'+(resume?'เข้าร่วมและเริ่มข้อสอบ':'เข้าร่วม')+'</button></form>'+offline);
 if(resume)$('#rankOffline286').addEventListener('click',()=>rankOffline286(pid));
 $('#rankJoinForm286').addEventListener('submit',async event=>{
  event.preventDefault();if(profile().id!==pid||!$('#rankConsent286')?.checked)return;
  const button=event.currentTarget.querySelector('button[type=submit]'),status=$('#rankJoinStatus286'),off=$('#rankOffline286');
  button.disabled=true;if(off)off.disabled=true;
  // Save the pseudonymous device token only after verified successful registration.
  try{
   const token=roomToken25(pid)||roomNewToken25();
   const share=$('#rankShare286')?.checked===true;
   await roomCall25('join',{name,avatar,consent:true,share},token);
   roomSave25(pid,token);rankSetSkip286(pid,false);
   if(profile().id!==pid)return;
   const dialog=$('#roomDialog25'),stillOpen=dialog.open;
   if(stillOpen)dialog.close();
   if(resume&&view==='setup'&&stillOpen)rankPriorStart286();
   else if(view==='ranking')rankLoad286();
  }catch(e){if(status?.isConnected)status.textContent=e.message||'เข้าร่วมไม่สำเร็จ ลองใหม่อีกครั้ง'}
  finally{if(button.isConnected)button.disabled=false;if(off?.isConnected)off.disabled=false}
 });
}
function rankOffline286(pid){
 if(profile().id!==pid)return;rankSetSkip286(pid,true);$('#roomDialog25').close();rankPriorStart286();
}
const rankPriorRender286=render;
render=function(){
 document.body.classList.toggle('ranking-mode286',view==='ranking');
 rankPriorRender286();
 if(view==='ranking')rankPage286();
 if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.8\.5(?!\.\d)/g,'Smart Student V2.8.6');
};
const rankPriorResult286=resultPage;
resultPage=function(){
 rankPriorResult286();
 if(!result)return;
 const r=result,container=$('#app .reward-detail284')||$('#app');
 if(r.online25){
  const factor=Math.min(3,Math.max(1,Number(r.level)+1||1)),score=(Number(r.score)||0)*factor,delta=r.online25.delta;
  container.insertAdjacentHTML('afterbegin','<div class="panel rank-result286"><h3>คะแนน Ranking</h3><p>ตอบถูก '+rankFormat286(r.score)+' ข้อ × '+factor+' = <b>'+rankFormat286(score)+' คะแนน</b></p>'+(Number.isFinite(Number(delta))&&delta!=null?'<p>อันดับสะสมตลอดเวลาเพิ่ม <b>+'+rankFormat286(Number(delta)*factor)+'</b> คะแนน</p>':'<p>นับจากสถิติสูงสุดของคุณ</p>')+'<button class="primary wide" onclick="go(\'ranking\')">ดูอันดับของฉัน</button></div>');
 }else if(!roomToken25()&&r.subject!=='read'&&r.sourceMode!=='custom'){
  container.insertAdjacentHTML('afterbegin','<div class="panel rank-result286"><p>ชุดนี้เป็นผลสอบในเครื่อง ไม่ได้เพิ่มคะแนน Ranking</p><button class="secondary wide" onclick="go(\'ranking\')">เข้าร่วม Ranking</button></div>');
 }
};
const rankPriorChange286=changelogPage;
changelogPage=function(){
 rankPriorChange286();const app=$('#app');
 app.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});
 const html='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.8.6 — Ranking 3D</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>แทนเมนู AI คุณครูด้วย Ranking เวทีรางวัล 3D</li><li>ง่าย ×1 ปานกลาง ×2 ยาก ×3 นับสถิติสูงสุด ไม่สะสมซ้ำ</li><li>แสดงทุกอันดับและอันดับของตัวเอง กรองสัปดาห์ เดือน ชั้น และวิชา</li><li>คงคะแนนห้องเรียนเดิม ข้อมูลและการตั้งค่าความเป็นส่วนตัว</li></ul></div></details>';
 const first=app.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('beforeend',html);
 oneTopicAtATime(app,'.changelog-topic');
};
