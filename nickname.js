"use strict";
// V2.4: Local learner accounts and private profile pictures (no upload or remote authentication).
const profileArt24='profile-art24.png';
const avatarNames24=[
 'เด็กชาย ผมสั้น ผิวอ่อน','เด็กชาย ผมยาว ผิวอ่อน','เด็กหญิง ผมสั้น ผิวอ่อน','เด็กหญิง ผมยาว ผิวอ่อน',
 'เด็กชาย ผมสั้น ผิวสีน้ำผึ้ง','เด็กชาย ผมยาว ผิวสีน้ำผึ้ง','เด็กหญิง ผมสั้น ผิวสีน้ำผึ้ง','เด็กหญิง ผมยาว ผิวสีน้ำผึ้ง',
 'เด็กชาย ผมสั้น ผิวเข้ม','เด็กชาย ผมยาว ผิวเข้ม','เด็กหญิง ผมสั้น ผิวเข้ม','เด็กหญิง ผมยาว ผิวเข้ม'
];
const validPhoto24=v=>typeof v==='string'&&v.length<=210000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
function cleanAvatar24(v){
 if(v?.kind==='preset'&&Number.isInteger(v.index)&&v.index>=0&&v.index<avatarNames24.length)return {kind:'preset',index:v.index};
 if(v?.kind==='photo'&&validPhoto24(v.data))return {kind:'photo',data:v.data};
 return {kind:'preset',index:0};
}
const chosenAvatar24=p=>cleanAvatar24(p?.avatar);
function avatarHTML24(v,extra=''){
 v=cleanAvatar24(v);
 if(v.kind==='photo')return '<span class="avatar24 '+extra+'"><img src="'+esc(v.data)+'" alt="" decoding="async"></span>';
 // Sprite centers are calibrated to the approved 4×3 portrait artwork.
 const x=[2.95,34.33,65.61,97.1][v.index%4],y=[3.04,50,96.96][Math.floor(v.index/4)];
 return '<span class="avatar24 avatar24-preset '+extra+'" style="background-position:'+x+'% '+y+'%" aria-hidden="true"></span>';
}
function avatarEqual24(a,b){a=cleanAvatar24(a);b=cleanAvatar24(b);return a.kind===b.kind&&(a.kind==='preset'?a.index===b.index:a.data===b.data)}
const subjectArtIds24=['math','thai','eng','sci','social','hist','chinese','tech','health','art','work','general','read','listen','iq'];
function subjectArt24(id){const i=subjectArtIds24.indexOf(id);if(i<0)return '';const c=i%3,r=Math.floor(i/3);
 return '<span class="subject-art24" aria-hidden="true" style="background-position:'+c*50+'% '+r*25+'%"></span>';}
const oldHomeTiles24=homeTiles;
homeTiles=function(){
 if(grades.indexOf(grade)<3)return oldHomeTiles24();
 document.body.classList.remove('kindergarten23');
 return '<div class="grid subject-grid24">'+subjects.map(([id,ic,name,color])=>'<button class="tile subject-card24" style="--t:'+color+'" onclick="chooseSubject(\''+id+'\',\'ทั้งหมด\')">'+subjectArt24(id)+'<strong>'+esc(name)+'</strong></button>').join('')+'</div>';
};
const oldSetup24=setup;
setup=function(){oldSetup24();if(grades.indexOf(grade)<3)return;let art=$('#app .hero-art');if(art&&subjectArtIds24.includes(subject)){art.classList.add('subject-hero24');art.innerHTML=subjectArt24(subject)}};
const oldPracticeSetup24=practiceSetup;
practiceSetup=function(){oldPracticeSetup24();if(grades.indexOf(grade)>=3){const art=$('#app .hero-art');if(art){art.classList.add('subject-hero24');art.innerHTML=subjectArt24('read')}}};
const accountDialog24=$('#nicknameDialog22');
let accountState24={mode:'welcome'},avatarJob24=0;
function setAccountMode24(mode){accountState24.mode=mode;avatarJob24++;renderAccount24()}
function showAccount24(mode){
 accountState24={mode};renderAccount24();
 if(!accountDialog24.open)accountDialog24.showModal();
}
function closeNickname22(){avatarJob24++;if(accountDialog24.open)accountDialog24.close()}
function openNickname22(){
 if(profile().name==='นักเรียน'&&!profile().named24&&db.history.every(r=>r.profile!==profile().id)){
  accountState24={mode:'editor',editKind:'initial',draft:{name:'',avatar:chosenAvatar24(profile())},returnMode:'welcome'};renderAccount24();if(!accountDialog24.open)accountDialog24.showModal();
 }else showAccount24('welcome');
}
function accountError24(msg){const e=$('#account-error24');if(e)e.textContent=msg}
function accountCloseButton24(){return '<button class="account-close24" type="button" aria-label="ปิดหน้าต่าง" onclick="closeNickname22()">×</button>'}
function profileImageButton24(avatar,click='openAvatarPicker24(\'profile\')'){
 return '<button class="profile-image-button24" type="button" aria-label="เปลี่ยนรูปโปรไฟล์" onclick="'+click+'">'+avatarHTML24(avatar)+'<span class="avatar-edit24" aria-hidden="true">✎</span></button>';
}
function renderAccount24(){
 const d=accountDialog24,mode=accountState24.mode,p=profile();
 d.className='account-dialog24 account-'+mode+'24';
 d.setAttribute('aria-labelledby','account-title24');
 if(mode==='welcome'){
  // Current festival palette is inherited from the application theme.
  const festival=settings().festival!==false&&typeof activeSeason==='function'?activeSeason():null;
  const showFestival=festival?.label?'<span class="welcome-festival24">'+esc(festival.label)+'</span>':'';
  d.innerHTML='<div class="account-banner24">'+showFestival+accountCloseButton24()+'</div><div class="account-welcome-body24">'+profileImageButton24(chosenAvatar24(p))+'<h2 id="account-title24">ยินดีต้อนรับกลับมา!</h2><div class="account-name24">'+esc(p.name)+'</div><p class="account-sub24">พร้อมเรียนรู้ต่อแล้วหรือยัง?</p><div class="account-last24">บัญชีที่ใช้งานล่าสุดบนเครื่องนี้</div><button class="account-primary24" type="button" onclick="closeNickname22()">เข้าใช้งานต่อ <span aria-hidden="true">›</span></button><button class="account-secondary24" type="button" onclick="setAccountMode24(\'accounts\')">เปลี่ยนบัญชี</button><button class="account-link24" type="button" onclick="openAccountEditor24(\'edit\')">แก้ไขชื่อเล่นและรูปโปรไฟล์</button><div class="account-footnote24">คะแนนและประวัติการเรียนแยกตามบัญชี</div></div>';
 }else if(mode==='accounts'){
  d.innerHTML='<div class="account-mini-banner24">'+accountCloseButton24()+'</div><div class="account-body24"><button class="account-link24 account-back24" onclick="setAccountMode24(\'welcome\')">‹ กลับ</button><h2 id="account-title24">เปลี่ยนบัญชี</h2><p class="account-sub24">เลือกนักเรียนที่ใช้เครื่องนี้</p><div class="account-list24">'+db.profiles.map((a,i)=>'<button class="account-row24 '+(a.id===db.active?'selected':'')+'" type="button" onclick="selectAccount24('+i+')">'+avatarHTML24(chosenAvatar24(a))+'<span class="account-row-name24"><b>'+esc(a.name)+'</b><small>'+esc(a.grade)+(a.id===db.active?' · บัญชีล่าสุด':'')+'</small></span><span class="account-row-mark24">'+(a.id===db.active?'✓':'›')+'</span></button>').join('')+'</div><button class="account-primary24" onclick="openAccountEditor24(\'new\')">＋ เพิ่มนักเรียนใหม่</button><p id="account-error24" role="alert" class="account-error24"></p><div class="account-footnote24">ข้อมูลของแต่ละคนเก็บในเครื่องนี้</div></div>';
 }else if(mode==='editor'){
  const v=accountState24.draft,initial=accountState24.editKind==='initial',isNew=accountState24.editKind==='new';
  d.innerHTML='<div class="account-mini-banner24">'+accountCloseButton24()+'</div><form id="account-form24" class="account-body24" novalidate><button class="account-link24 account-back24" type="button" onclick="accountBackEditor24()">‹ กลับ</button><h2 id="account-title24">'+(initial?'ยินดีต้อนรับ!':isNew?'เพิ่มนักเรียนใหม่':'แก้ไขโปรไฟล์')+'</h2>'+profileImageButton24(v.avatar,"openAvatarPicker24('editor')")+'<div class="account-avatar-hint24">แตะรูปเพื่อเลือกโปรไฟล์</div><label for="nicknameInput22">ชื่อเล่นนักเรียน</label><input id="nicknameInput22" name="nickname" type="text" maxlength="40" autocomplete="off" placeholder="เช่น น้องต้นฝน" value="'+esc(v.name)+'" required><p id="account-error24" role="alert" class="account-error24"></p><button class="account-primary24" type="submit">'+(initial?'เริ่มเรียน':isNew?'สร้างบัญชี':'บันทึกโปรไฟล์')+'</button><div class="account-footnote24">ไม่ต้องกรอกอีเมลหรือรหัสผ่าน</div></form>';
  $('#account-form24').addEventListener('submit',saveAccountEditor24);
 }else if(mode==='avatar'){
  const v=accountState24.avatarDraft;
  d.innerHTML='<div class="account-mini-banner24">'+accountCloseButton24()+'</div><div class="account-body24"><button class="account-link24 account-back24" type="button" onclick="backAvatar24()">‹ กลับ</button><h2 id="account-title24">เลือกรูปโปรไฟล์</h2><div class="avatar-preview24">'+avatarHTML24(v)+'</div><div class="avatars-grid24">'+avatarNames24.map((name,i)=>'<button type="button" class="avatar-option24 '+(avatarEqual24(v,{kind:'preset',index:i})?'selected':'')+'" onclick="chooseAvatar24('+i+')" aria-label="'+esc(name)+'" aria-pressed="'+avatarEqual24(v,{kind:'preset',index:i})+'">'+avatarHTML24({kind:'preset',index:i})+'<span class="avatar-check24" aria-hidden="true">✓</span></button>').join('')+'</div><label class="account-secondary24 photo-label24" for="photo-input24">เลือกรูปจากโทรศัพท์</label><input id="photo-input24" type="file" accept="image/*" class="photo-input24" onchange="uploadAvatar24(this)"><p id="account-error24" role="status" aria-live="polite" class="account-error24"></p><button class="account-primary24" id="save-avatar24" type="button" onclick="saveAvatar24()">ใช้รูปนี้</button><div class="account-footnote24">รูปถ่ายถูกเก็บในเบราว์เซอร์เครื่องนี้เท่านั้น</div></div>';
 }
}
function openAccountEditor24(kind){
 accountState24={mode:'editor',editKind:kind,draft:{name:kind==='new'?'':profile().name==='นักเรียน'?'':profile().name,avatar:kind==='new'?{kind:'preset',index:0}:chosenAvatar24(profile())},returnMode:kind==='new'?'accounts':'welcome'};
 avatarJob24++;renderAccount24();
}
function newProfile(){showAccount24('accounts');openAccountEditor24('new')}
function accountBackEditor24(){let m=accountState24.returnMode;if(accountState24.editKind==='initial'){closeNickname22();return}setAccountMode24(m||'welcome')}
function saveAccountEditor24(e){
 e.preventDefault();let name=$('#nicknameInput22').value.trim().slice(0,40);
 if(!name){accountError24('กรุณากรอกชื่อเล่น');$('#nicknameInput22').focus();return;}
 const draft=accountState24.draft,kind=accountState24.editKind;
 if(kind==='new'){
  if(exam&&view==='exam'&&!confirm('ออกจากข้อสอบชุดนี้เพื่อเพิ่มบัญชีใหม่? คำตอบที่ยังไม่ส่งจะหายไป'))return;
  const previous=db.active;
  let id='p'+Date.now()+Math.random().toString(36).slice(2,9);
  const p={id,name,grade:'ป.3',avatar:cleanAvatar24(draft.avatar),named24:true};
  db.profiles.push(p);db.active=id;
  if(!persist()){db.profiles.pop();db.active=previous;accountError24('ยังบันทึกไม่ได้ กรุณาลองใหม่');return}
  resetLearner24('home');closeNickname22();render();window.scrollTo(0,0);return;
 }
 const p=profile(),oldName=p.name,oldAvatar=p.avatar,oldNamed=p.named24;
 p.name=name;p.avatar=cleanAvatar24(draft.avatar);p.named24=true;
 if(!persist()){p.name=oldName;p.avatar=oldAvatar;p.named24=oldNamed;accountError24('ยังบันทึกไม่ได้ กรุณาลองใหม่');return}
 closeNickname22();render();
}
function resetLearner24(next){
 stopMedia();clearInterval(quizClock);clearTimeout(gameTimer);exam=null;result=null;game=null;speakingPractice=null;
 grade=grades.includes(profile().grade)?profile().grade:'ป.3';chosenGrade=grade;libraryGrade=grade;librarySubject='math';classSelected=false;histGrade=histSubject=histLevel=historyPeriod='ทั้งหมด';subject='math';category='ทั้งหมด';level=0;sourceMode='all';reviewIndex=0;filter='all';teacherLog=[];teacherProfile='';view=next;
}
function switchLearner24(id,next='home'){
 if(!db.profiles.some(p=>p.id===id))return false;
 if(id===db.active){closeNickname22();return true}
 if(view==='exam'&&exam&&!confirm('เปลี่ยนบัญชี? คำตอบที่ยังไม่ส่งในข้อสอบชุดนี้จะหายไป'))return false;
 const old=db.active;db.active=id;
 if(!persist()){db.active=old;accountError24('ยังเปลี่ยนบัญชีไม่ได้ กรุณาลองใหม่');return false}
 resetLearner24(next);closeNickname22();render();window.scrollTo(0,0);return true;
}
function selectAccount24(i){const p=db.profiles[i];if(p)switchLearner24(p.id,'home')}
switchProfile=function(id){if(!switchLearner24(id,'settings')){const el=$('#app select');if(el)el.value=db.active}};
function openAvatarPicker24(context){
 if(context==='editor'){
  accountState24.draft.name=$('#nicknameInput22').value;
  accountState24.avatarDraft=cleanAvatar24(accountState24.draft.avatar);
 }else accountState24.avatarDraft=chosenAvatar24(profile());
 accountState24.avatarContext=context;accountState24.avatarProfileId=profile().id;setAccountMode24('avatar');
}
function chooseAvatar24(i){if(!Number.isInteger(i)||i<0||i>=avatarNames24.length)return;accountState24.avatarDraft={kind:'preset',index:i};avatarJob24++;renderAccount24()}
function backAvatar24(){setAccountMode24(accountState24.avatarContext==='editor'?'editor':'welcome')}
function saveAvatar24(){
 if(accountState24.mode!=='avatar')return;
 const v=cleanAvatar24(accountState24.avatarDraft);
 if(accountState24.avatarContext==='editor'){accountState24.draft.avatar=v;setAccountMode24('editor');return;}
 if(profile().id!==accountState24.avatarProfileId){closeNickname22();return}
 const p=profile(),old=p.avatar;p.avatar=v;
 if(!persist()){p.avatar=old;accountError24('ยังบันทึกรูปไม่ได้ กรุณาลองใหม่');return}
 setAccountMode24('welcome');render();
}
function imageData24(file){return new Promise((resolve,reject)=>{
 if(!file||file.size>12*1024*1024){reject(Error('กรุณาเลือกรูปขนาดไม่เกิน 12 MB'));return}
 if(file.type&&!file.type.startsWith('image/')){reject(Error('กรุณาเลือกไฟล์รูปภาพ'));return}
 const url=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{
  try{
   const side=Math.min(img.naturalWidth,img.naturalHeight);
   if(!side||!Number.isFinite(side))throw Error('ไม่สามารถอ่านรูปนี้ได้');
   const c=document.createElement('canvas');c.width=c.height=320;let ctx=c.getContext('2d');
   ctx.fillStyle='#f5f0e7';ctx.fillRect(0,0,320,320);ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,320,320);
   let data=c.toDataURL('image/jpeg',.83);if(!validPhoto24(data))data=c.toDataURL('image/jpeg',.65);
   if(!validPhoto24(data))throw Error('ไม่สามารถย่อขนาดรูปได้');resolve(data);
  }catch(e){reject(e)}finally{URL.revokeObjectURL(url)}
 };
 img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('อ่านรูปนี้ไม่ได้ กรุณาลองรูป JPG หรือ PNG'))};
 img.src=url;
})}
async function uploadAvatar24(input){
 const file=input.files?.[0];if(!file)return;
 const stamp=++avatarJob24;accountError24('กำลังเตรียมรูป…');const btn=$('#save-avatar24');if(btn)btn.disabled=true;
 try{const data=await imageData24(file);if(stamp!==avatarJob24||!accountDialog24.open||accountState24.mode!=='avatar')return;accountState24.avatarDraft={kind:'photo',data};renderAccount24()}
 catch(e){if(stamp===avatarJob24&&accountState24.mode==='avatar')accountError24(e.message||'ไม่สามารถใช้รูปนี้ได้')}
 finally{if(stamp===avatarJob24){const b=$('#save-avatar24');if(b)b.disabled=false;}input.value=''}
}
accountDialog24.addEventListener('close',()=>{avatarJob24++});
accountDialog24.addEventListener('click',e=>{if(e.target===accountDialog24){const r=accountDialog24.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeNickname22()}});
// Extend existing pages without changing the question banks or exam scoring.
const oldSettings24=settingsPage;
settingsPage=function(){oldSettings24();const label=$('#pname');const panel=label?.closest('.panel');if(panel){const h=panel.querySelector('h3');h?.insertAdjacentHTML('afterend','<div class="profile-settings24">'+profileImageButton24(chosenAvatar24(profile()),"openNickname22();openAvatarPicker24('profile')")+'<div><b>'+esc(profile().name)+'</b><button class="account-link24" onclick="showAccount24(\'accounts\')">สลับบัญชี / เพิ่มนักเรียน</button></div></div>')}}
const oldResult24=resultPage;
resultPage=function(){oldResult24();const hero=$('#app .resulthero');if(hero&&result){let user=db.profiles.find(p=>p.id===result.profile)||profile();hero.querySelector('h1')?.insertAdjacentHTML('beforebegin','<div class="result-avatar24">'+avatarHTML24(chosenAvatar24(user))+'</div>')}};
const oldGuide24=guidePage;
guidePage=function(){oldGuide24();$('#app').insertAdjacentHTML('beforeend','<details class="panel v21-guide"><summary><b>บัญชีและรูปโปรไฟล์</b></summary><ol><li>เลือกชื่อเล่นครั้งแรก จากนั้นเปิดแอปใหม่จะพบชื่อเดิม</li><li>แตะชื่อหรือรูปโปรไฟล์เพื่อเปลี่ยนรูป แก้ชื่อ หรือเปลี่ยนบัญชี</li><li>เลือกจากรูปประกอบ 12 แบบหรือรูปจากโทรศัพท์</li><li>แต่ละบัญชีมีคะแนนและประวัติแยกกันในเครื่องนี้ ควรสำรองข้อมูลเป็นระยะ</li></ol></details>');oneTopicAtATime($('#app'),'.v21-guide')};
const oldChange24=changelogPage;
changelogPage=function(){oldChange24();let a=$('#app');for(const e of a.querySelectorAll('.badge-good'))if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน';a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.4 — ภาพประกอบและบัญชี</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>เปลี่ยนภาพวิชา ป.1–ม.6 เป็นภาพสีน้ำพาสเทล 15 วิชา โดยอนุบาลคงภาพการ์ตูน 3 มิติ</li><li>หน้าต้อนรับจดจำชื่อเล่นล่าสุดและสลับบัญชีได้</li><li>เลือกภาพโปรไฟล์ได้ 12 แบบหรือรูปจากโทรศัพท์ แยกตามผู้เรียน</li><li>รูปโปรไฟล์แสดงบนหน้าหลักและหน้าสรุปคะแนน เก็บในเครื่องไม่ส่งออกไปเอง</li><li>รองรับประวัติเดิมและระบบแบบฝึกหัด V2.3</li></ul></div></details>');oneTopicAtATime(a,'.changelog-topic')};
const oldRender24=render;
render=function(){oldRender24();let header=$('#profileButton24');if(header){header.innerHTML=avatarHTML24(chosenAvatar24(profile()))+'<span id="profileLabel">'+esc(profile().name)+'</span>';}
 if(view==='home'||view==='settings')for(let el of $('#app').querySelectorAll('p,span,b,.kicker'))if(el.childElementCount===0&&el.textContent.includes('Smart Student V2.3'))el.textContent=el.textContent.replace('Smart Student V2.3','Smart Student V2.4');
};


// V2.4.1: Approved Smart Student brand mark. Existing local data and learning logic are unchanged.
const oldChange241=changelogPage;
changelogPage=function(){
 oldChange241();
 const a=$('#app');
 for(const e of a.querySelectorAll('.badge-good'))if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน';
 a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.4.1 — โลโก้ใหม่</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ปรับโลโก้แอปเป็นเด็กถือหนังสือและชูนิ้ว สีเขียวธรรมชาติและสีทอง</li><li>เปลี่ยนไอคอนเว็บไซต์และไอคอนสำหรับเพิ่มไปยังหน้าจอโฮม</li><li>คงระบบการเรียน ข้อสอบ และข้อมูลผู้เรียนเดิม</li></ul></div></details>');
 oneTopicAtATime(a,'.changelog-topic');
};
const oldRender241=render;
render=function(){
 oldRender241();
 if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(el.childElementCount===0&&el.textContent.includes('Smart Student V2.4'))el.textContent=el.textContent.replace('Smart Student V2.4','Smart Student V2.4.1');
};
