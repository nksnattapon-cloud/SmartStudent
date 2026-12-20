"use strict";
// V2.8.7: optional profile picture publication, never automatic upload of a real photo.
// Local accounts/avatars and classroom/ranking scores do not depend on photo sharing.
const photoJobs287=new Map(),photoLastRetry287=new Map();
let photoDialogSeq287=0,photoDialogBusy287=false;
const photoKeyOK287=k=>typeof k==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(k);
const photoLink287=key=>photoKeyOK287(key)?'/api/classroom?photo='+encodeURIComponent(key):'';
function photoLocal287(p=profile()){const a=chosenAvatar24(p);return a.kind==='photo'?a.data:''}
function photoMarkup287(s,base,large=false){
 // A local-only photo is visible just to its owner on this device; a masked
 // stranger (avatar null) must never reveal a photo on filtered ranking pages.
 const src=s?.mine?photoLocal287():s?.avatar===null||s?.avatar===undefined?'':photoLink287(s?.photo_key);
 const fallback=base;
 if(!src)return fallback;
 const img='<img class="photo-online-img287" alt="" src="'+esc(src)+'" '+(large?'':'loading="lazy"')+' decoding="async" onerror="this.remove()">';
 return '<span class="photo-wrap287'+(large?' photo-large287':'')+'">'+fallback+img+'</span>';
}
roomAvatar26=function(s,cl=''){
 const chosen=s?.mine?chosenAvatar24(profile()):null;
 const base=avatarHTML24({kind:'preset',index:chosen?.kind==='preset'?chosen.index:Number(s.avatar)},cl);
 return '<span class="room-avatar-wrap26">'+photoMarkup287(s,base)+(s.leader?roomCrown26():'')+'</span>';
};
function rankPhotoAvatar287(s,large=false){
 const avatar=s?.mine&&chosenAvatar24(profile()).kind==='preset'?chosenAvatar24(profile()).index:s?.avatar;
 return photoMarkup287(s,rankAvatar286(avatar,large),large);
}
function photoPending287(pid){try{return localStorage.getItem('ss-photo-revoke287:'+pid)==='yes'}catch{return false}}
function photoSetPending287(pid,on){try{if(on)localStorage.setItem('ss-photo-revoke287:'+pid,'yes');else localStorage.removeItem('ss-photo-revoke287:'+pid)}catch{}}
function photoForgetBoards287(pid){
 if(profile().id!==pid)return;
 roomData25=null;rank286.data=null;rank286.key='';
 if(view==='classroom')roomRefresh25();else if(view==='ranking')rankLoad286();
}
async function photoHideNow287(pid,force=false){
 if(photoJobs287.has(pid))return photoJobs287.get(pid);
 if(!force&&!photoPending287(pid))return true;
 const token=roomToken25(pid);if(!token){photoSetPending287(pid,false);return true;}
 const user=db.profiles.find(x=>x.id===pid),av=chosenAvatar24(user);
 photoLastRetry287.set(pid,Date.now());
 const job=(async()=>{
  const r=await roomCall25('photo_hide',av.kind==='preset'?{avatar:av.index}:{},token);
  photoSetPending287(pid,false);photoForgetBoards287(pid);return r;
 })();
 photoJobs287.set(pid,job);
 try{return await job}finally{photoJobs287.delete(pid)}
}
function photoRetryPending287(){
 const pid=profile().id;
 if(photoPending287(pid)&&!photoJobs287.has(pid)&&Date.now()-(photoLastRetry287.get(pid)||0)>15000)photoHideNow287(pid).catch(()=>{});
}
function photoNote287(){
 const pending=photoPending287(profile().id);
 return (pending?'<p class="photo-warning287">กำลังรอยืนยันการซ่อนรูปออนไลน์ โปรดเชื่อมอินเทอร์เน็ตและตรวจสอบสถานะอีกครั้ง</p>':'');
}
function photoButton287(label='รูปโปรไฟล์ออนไลน์'){
 return '<button type="button" class="secondary wide photo-entry287" onclick="openPhotoDialog287()">'+label+'</button>';
}
const photoPriorAccountRender287=renderAccount24;
renderAccount24=function(){
 photoPriorAccountRender287();
 if(accountState24.mode==='welcome'){
  const body=accountDialog24.querySelector('.account-welcome-body24');
  if(body)body.insertAdjacentHTML('beforeend',photoButton287('ตั้งค่ารูปโปรไฟล์ออนไลน์')+photoNote287());
 }else if(accountState24.mode==='avatar'){
  const note=accountDialog24.querySelector('.account-footnote24');
  if(note)note.textContent='รูปที่เลือกจะอยู่ในเครื่องก่อน คุณเลือกอนุญาตให้แสดงออนไลน์ได้ภายหลัง';
 }
};
const photoPriorSaveAvatar287=saveAvatar24;
saveAvatar24=function(){
 const p=profile(),id=p.id,old=chosenAvatar24(p);
 photoPriorSaveAvatar287();
 if(profile().id===id&&!avatarEqual24(old,chosenAvatar24(profile())))photoLocalChanged287(id);
};
const photoPriorSaveEditor287=saveAccountEditor24;
saveAccountEditor24=function(e){
 const p=profile(),id=p.id,old=chosenAvatar24(p);
 photoPriorSaveEditor287(e);
 if(profile().id===id&&!avatarEqual24(old,chosenAvatar24(profile())))photoLocalChanged287(id);
};
function photoLocalChanged287(pid){
 if(!roomToken25(pid))return;
 // Old online picture permission does not extend to the new picture.
 photoSetPending287(pid,true);
 const isPhoto=!!photoLocal287();
 if(accountDialog24.open&&isPhoto)closeNickname22();
 if(isPhoto){openPhotoDialog287();return}
 photoHideNow287(pid,true).catch(()=>{if(profile().id===pid){alert('รูปใหม่บันทึกในเครื่องแล้ว แต่ยังซ่อนรูปออนไลน์เดิมไม่ได้ กรุณาเชื่อมต่อเน็ตและตรวจสถานะรูปออนไลน์');}});
}
function photoDialog287(){return $('#photoDialog287')}
function closePhotoDialog287(){if(photoDialogBusy287)return;const d=photoDialog287();if(d?.open)d.close();photoDialogSeq287++}
function photoPanel287(content){
 const d=photoDialog287();
 d.innerHTML='<div class="photo-panel287"><button class="photo-close287" aria-label="ปิด" onclick="closePhotoDialog287()">×</button><h2 id="photo-title287">รูปโปรไฟล์ออนไลน์</h2>'+content+'</div>';
 if(!d.open)d.showModal();
}
async function openPhotoDialog287(){
 const d=photoDialog287();if(photoDialogBusy287&&d.open)return;
 if(accountDialog24.open)closeNickname22();
 if($('#roomDialog25').open)$('#roomDialog25').close();
 const pid=profile().id,token=roomToken25(pid),seq=++photoDialogSeq287;
 const title='<div class="photo-preview287">'+avatarHTML24(chosenAvatar24(profile()))+'<div><b>'+esc(profile().name)+'</b><small>รูปปัจจุบันจากบัญชีบนเครื่อง</small></div></div>';
 if(!token){
  photoPanel287(title+'<p>เข้าร่วม Ranking ก่อน แล้วกลับมาเปิดอนุญาตรูปโปรไฟล์ได้</p><button class="primary wide" onclick="closePhotoDialog287();go(\'ranking\')">ไปที่ Ranking</button>');
  return;
 }
 photoPanel287(title+'<p role="status">กำลังตรวจสอบการเปิดเผยรูปออนไลน์…</p>');
 try{
  if(photoPending287(pid))await photoHideNow287(pid);
  const state=await roomCall25('photo_status',{},token);
  if(seq!==photoDialogSeq287||pid!==profile().id||!d.open)return;
  const local=photoLocal287(),published=photoKeyOK287(state?.key);
  const current=published?'<div class="photo-published287"><img src="'+photoLink287(state.key)+'" alt="รูปออนไลน์ปัจจุบัน" onerror="this.remove()"><div><b>กำลังแสดงรูปออนไลน์</b><small>ผู้อื่นเห็นรูปนี้ในห้องเรียนและ Ranking</small></div></div>':'<p class="photo-status287">ขณะนี้ใช้ตัวละคร 3D สำหรับผู้เล่นคนอื่น</p>';
  photoPanel287(title+current+
   '<p class="photo-help287">การเปิดเผยรูปจริงเป็นทางเลือก ผู้เล่นอื่นสามารถเห็นรูปและอาจบันทึกภาพได้ หากเป็นเด็กควรให้ผู้ปกครองตรวจสอบก่อน กรุณาใช้ภาพที่ไม่แสดงชื่อจริง โรงเรียน ที่อยู่ หรือข้อมูลส่วนตัว</p>'+
   (local?'<form id="photoPublishForm287"><label class="room-consent25"><input id="photoConsent287" type="checkbox" required> ฉันอนุญาตให้เผยแพร่รูปปัจจุบันในห้องเรียนและ Ranking และได้รับอนุญาตจากผู้ปกครองแล้วหากเป็นเด็ก</label><button type="submit" class="primary wide">'+(published?'อัปเดตรูปออนไลน์':'ใช้รูปนี้ออนไลน์')+'</button></form>':'<button class="primary wide" onclick="closePhotoDialog287();openNickname22();openAvatarPicker24(\'profile\')">เลือกรูปจากโทรศัพท์</button>')+
   (published?'<button class="secondary wide" id="photoHideBtn287" onclick="photoHideClick287()">ซ่อนรูปจริง / ใช้ตัวละคร 3D</button>':'')+
   '<p id="photoStatus287" role="status" class="muted"></p><p class="photo-help287">สามารถเปลี่ยนใจและซ่อนได้ทุกเมื่อ คะแนนและอันดับไม่เปลี่ยน</p>');
  const form=$('#photoPublishForm287');if(form)form.addEventListener('submit',photoPublish287);
 }catch(e){if(seq===photoDialogSeq287&&pid===profile().id&&d.open)photoPanel287(title+photoNote287()+'<p role="alert">'+esc(e.message||'ตรวจสอบรูปไม่สำเร็จ')+'</p><button class="primary wide" onclick="openPhotoDialog287()">ลองใหม่</button>')}
}
// Canvas encodes only visible image pixels at 320×320, stripping image metadata.
function photoToJPEG287(data){
 return new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=320;const cx=c.getContext('2d');cx.fillStyle='#f5f0e7';cx.fillRect(0,0,320,320);const side=Math.min(im.naturalWidth,im.naturalHeight);if(!side)throw Error('ไม่สามารถอ่านรูปได้');cx.drawImage(im,(im.naturalWidth-side)/2,(im.naturalHeight-side)/2,side,side,0,0,320,320);let out=c.toDataURL('image/jpeg',.8);if(out.length>215000)out=c.toDataURL('image/jpeg',.65);if(!/^data:image\/jpeg;base64,/.test(out)||out.length>215000)throw Error('รูปมีขนาดใหญ่เกินไป');resolve(out)}catch(e){reject(e)}};
  im.onerror=()=>reject(Error('เปิดรูปไม่ได้ กรุณาเลือกรูปใหม่'));im.src=data;
 });
}
function photoBusy287(on){
 photoDialogBusy287=on;
 const d=photoDialog287();for(const el of d.querySelectorAll('button,input'))el.disabled=on;
}
async function photoPublish287(e){
 e.preventDefault();if(photoDialogBusy287||!$('#photoConsent287')?.checked)return;
 const pid=profile().id,token=roomToken25(pid),data=photoLocal287(),seq=photoDialogSeq287,status=$('#photoStatus287');
 if(!token||!data)return;
 photoBusy287(true);status.textContent='กำลังเตรียมและบันทึกรูป…';
 try{
  if(photoPending287(pid))await photoHideNow287(pid);
  const image=await photoToJPEG287(data);
  if(profile().id!==pid||photoLocal287()!==data)throw Error('รูปในบัญชีเปลี่ยนแล้ว กรุณาเปิดการตั้งค่ารูปอีกครั้ง');
  await roomCall25('photo_publish',{image,consent:true},token);
  photoForgetBoards287(pid);
  if(seq===photoDialogSeq287&&profile().id===pid&&photoDialog287().open){
   photoBusy287(false);await openPhotoDialog287();const s=$('#photoStatus287');if(s)s.textContent='เผยแพร่รูปเรียบร้อยแล้ว';
  }
 }catch(err){if(status?.isConnected)status.textContent=err.message||'บันทึกรูปไม่สำเร็จ'}
 finally{photoBusy287(false)}
}
async function photoHideClick287(){
 if(photoDialogBusy287)return;
 const pid=profile().id,seq=photoDialogSeq287,status=$('#photoStatus287');
 photoSetPending287(pid,true);photoBusy287(true);if(status)status.textContent='กำลังซ่อนรูปออนไลน์…';
 try{
  const r=await photoHideNow287(pid,true);
  if(seq===photoDialogSeq287&&profile().id===pid&&photoDialog287().open){photoBusy287(false);await openPhotoDialog287();const s=$('#photoStatus287');if(s)s.textContent='ซ่อนรูปจากผู้เล่นอื่นเรียบร้อย'+(r?.cleaned===false?' (ไม่สามารถยืนยันการลบไฟล์เก่าจากพื้นที่จัดเก็บ แต่ผู้เล่นอื่นเข้าถึงไม่ได้)':'');}
 }catch(e){if(status?.isConnected)status.textContent='ยังซ่อนรูปไม่ได้ โปรดเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่ • '+e.message}
 finally{photoBusy287(false)}
}
const photoPriorSettings287=settingsPage;
settingsPage=function(){photoPriorSettings287();$('#app').insertAdjacentHTML('beforeend','<div class="panel"><h3>รูปโปรไฟล์ออนไลน์</h3><p class="muted">เปิดหรือปิดการแสดงรูปจริงในห้องเรียนและ Ranking</p>'+photoButton287()+photoNote287()+'</div>')};
const photoPriorRender287=render;
render=function(){
 photoPriorRender287();photoRetryPending287();
 if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.8\.6(?!\.\d)/g,'Smart Student V2.8.7');
};
const photoPriorChange287=changelogPage;
changelogPage=function(){
 photoPriorChange287();const app=$('#app');
 app.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});
 const html='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.8.7 — รูปโปรไฟล์ออนไลน์</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ใช้รูปปัจจุบันจากบัญชีในห้องเรียนและ Ranking รวมถึงแท่นรางวัล 3D</li><li>อนุญาตรูปจริงแยกจากการเข้าร่วมคะแนนออนไลน์ และซ่อนรูปได้</li><li>รูปใหม่ต้องได้รับอนุญาตก่อนเผยแพร่ คะแนนและประวัติเดิมไม่เปลี่ยน</li></ul></div></details>';
 const first=app.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('beforeend',html);oneTopicAtATime(app,'.changelog-topic');
};
window.addEventListener('online',()=>{photoLastRetry287.delete(profile().id);photoRetryPending287()});
$('#photoDialog287').addEventListener('cancel',e=>{if(photoDialogBusy287)e.preventDefault();else photoDialogSeq287++});
