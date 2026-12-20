"use strict";
// V2.8.9: recorded CC0 / Public Domain sound collection; legacy ID & scores stay stable.
const soundPrevRender289=render;
render=function(){
 soundPrevRender289();
 if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.8\.8(?!\.\d)/g,'Smart Student V2.9.0');
};
const soundPrevChange289=changelogPage;
changelogPage=function(){
 soundPrevChange289();
 const app=$('#app');app.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});
 const h='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.9.0 — เปลี่ยนเป็นเสียงบันทึกจริง</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ใช้ไฟล์เสียงบันทึกจริง 35 คลิปที่ทดลองฟังแล้ว • CC0 27 / Public Domain 8 • MP3 44.1 kHz</li><li>แสดงชื่อผู้สร้าง แหล่งที่มา และสิทธิใช้งานรายไฟล์ในคลังเสียง</li><li>เสียงอ่านไทย อังกฤษ และจีนยังใช้ระบบเสียงของอุปกรณ์</li><li>ไม่แก้คะแนนและดาวเดิม</li></ul></div></details>';
 const first=app.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',h);else app.insertAdjacentHTML('beforeend',h);
 oneTopicAtATime(app,'.changelog-topic');
};
