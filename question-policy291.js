"use strict";
// V2.9.1 content policy. Old results and backups remain on device, but no imported question is eligible for a new exam.
const practicePrevChoose291=chooseSet;
chooseSet=function(g,s,d,cat,mode,count=30){return practicePrevChoose291(g,s,d,cat,mode==='custom'?'all':mode,count)};
const practicePrevSetup291=setup;
setup=function(){if(sourceMode==='custom')sourceMode='all';return practicePrevSetup291()};
const practicePrevStart291=startExam;
startExam=function(){if(sourceMode==='custom')sourceMode='all';return practicePrevStart291()};
const practicePrevRender291=render;
render=function(){practicePrevRender291();if(view==='home'||view==='settings')for(const el of $('#app').querySelectorAll('p,span,b,.kicker'))if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.9\.0(?!\.\d)/g,'Smart Student V2.9.1')};
const practicePrevChangelog291=changelogPage;
changelogPage=function(){
 practicePrevChangelog291();const app=$('#app');app.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});
 const html='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.9.1 — ทบทวนที่มาของโจทย์</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>แต่งโจทย์ภาษาและอ่านวิเคราะห์ในห้องติวใหม่ 60 ข้อ และประโยคฝึกภาษาใหม่ 11 ชุด (ไทย อังกฤษ จีน)</li><li>ถอดรายการลิงก์ข้อสอบย้อนหลังจากคลังโจทย์ และระงับโจทย์ที่นำเข้าจากภายนอกจนกว่าจะตรวจสิทธิ์</li><li>คงคลังความรู้และแม่แบบเดิม รวมถึงแหล่งอ้างอิงความรู้และเครดิตเสียง</li><li>ไม่ลบคะแนน ประวัติ ดาว หรือข้อมูลผู้เล่นเดิม</li></ul></div></details>';
 const first=app.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('beforeend',html);oneTopicAtATime(app,'.changelog-topic');
};
