/* Smart Student 2.8.4 — result presentation only. Original grading,
   profile history, classroom API, and answer review remain authoritative. */
(() => {
'use strict';
const tiers = [
 {id:'perfect', label:'คะแนนเต็ม', title:'ยินดีด้วยครับ!', encouragement:'ยอดเยี่ยมมาก รักษามาตรฐานต่อไปนะ', award:'ถ้วยทองคำระดับสูงสุด', art:'reward-perfect.webp', particles:20},
 {id:'gold', label:'ดีเยี่ยม', title:'ยอดเยี่ยมมาก!', encouragement:'อีกนิดเดียวก็เต็มแล้ว พัฒนาต่อไปนะ', award:'ถ้วยทองคำ', art:'reward-gold.webp', particles:10},
 {id:'silver', label:'ดีมาก', title:'เก่งมากครับ!', encouragement:'ทำได้ดีมาก ฝึกต่อไปอีกนิดนะ', award:'ถ้วยเงิน', art:'reward-silver.webp', particles:5},
 {id:'bronze', label:'ดี', title:'ทำได้ดีครับ!', encouragement:'ทุกครั้งที่ฝึก เราจะเก่งขึ้น', award:'ถ้วยทองแดง', art:'reward-bronze.webp', particles:3},
 {id:'star', label:'พอใช้', title:'พยายามต่อไปนะ!', encouragement:'ทบทวนข้อที่ยังไม่เข้าใจ แล้วลองอีกครั้ง', award:'เหรียญดาวสีฟ้า', art:'reward-star.webp', particles:0},
 {id:'encourage', label:'ควรฝึกเพิ่มเติม', title:'สู้ต่อไปนะ!', encouragement:'ค่อย ๆ ฝึก ไม่ต้องท้อ ทุกคนพัฒนาได้', award:'รางวัลให้กำลังใจ', art:'reward-encourage.webp', particles:0}
];
function chooseTier(score,count) {
 const p=count>0 ? Number(score)/Number(count) : 0;
 return tiers[count>0 && p===1 ? 0 : p>=.9 ? 1 : p>=23/30 ? 2 : p>=.6 ? 3 : p>=.5 ? 4 : 5];
}
// Only this chime was used by the previous result page. Quiz listening and
// practice audio use different functions and are intentionally unchanged.
playChime=function(){};
const previousResult=resultPage;
resultPage=function(){
 previousResult();
 if(!result)return;
 const app=$('#app'), oldHero=app.querySelector('.resulthero');
 if(!oldHero)return;
 const r=result, tier=chooseTier(r.score,r.count), count=Number(r.count)||0;
 const score=Number(r.score)||0, percent=count>0 ? (score/count*100) : 0;
 const pct=Number(percent.toFixed(1))+'%';
 const animate=settings().effects!==false;
 const firstStage=document.createElement('section');
 firstStage.className='reward-stage284'+(animate?' reward-motion284':'');
 firstStage.dataset.tier=tier.id;
 firstStage.setAttribute('aria-label','ผลสอบและรางวัล '+tier.award);
 const title=esc(r.title||subName(r.subject));
 const gradeText=esc(r.grade||'');
 const difficulty=esc(levels[r.level]||'');
 const student=esc(nicknameFor(r)||'นักเรียน');
 const confetti=animate?Array.from({length:tier.particles},(_,i)=>{
   const left=(i*37+9)%92+4, delay=(i%7)*.19, duration=2.5+(i%4)*.33;
   return '<i style="--x:'+left+'%;--delay:'+delay+'s;--travel:'+duration+'s;--spin:'+((i%2?1:-1)*(130+i*39))+'deg"></i>';
 }).join(''):'';
 firstStage.innerHTML=
  '<img class="reward-art284" src="'+tier.art+'?v=284" alt="'+esc(tier.award)+' พร้อมนักเรียนร่วมยินดี" decoding="sync" fetchpriority="high">'+
  '<div class="reward-light284" aria-hidden="true"></div>'+
  '<div class="reward-confetti284" aria-hidden="true">'+confetti+'</div>'+
  '<div class="reward-heading284">'+
   '<div class="reward-brand284"><span>Smart</span> <b>Student</b></div>'+
   '<h1>'+esc(tier.title)+'</h1><p class="reward-name284">'+student+'</p>'+
  '</div>'+
  '<div class="reward-score284" aria-label="'+score+' จาก '+count+' คะแนน '+pct+' '+tier.label+'">'+
   '<strong class="reward-number284">'+score+'/'+count+'</strong>'+
   '<span class="reward-percent284">'+pct+'</span><b class="reward-label284">'+esc(tier.label)+'</b>'+
  '</div>'+
  '<div class="reward-actions284">'+
   '<p class="reward-meta284">'+[title,gradeText,difficulty].filter(Boolean).join(' • ')+'</p>'+
   '<button class="reward-review284" onclick="openReview(\'all\')">ดูเฉลย</button>'+
   '<button class="reward-retry284" onclick="newFromResult()">ทำชุดใหม่</button>'+
  '</div>';
 oldHero.replaceWith(firstStage);
 // Move the other, unchanged result UI below the full-screen celebration.
 const detail=document.createElement('section');
 detail.className='reward-detail284';
 detail.setAttribute('aria-label','รายละเอียดผลสอบ');
 while(firstStage.nextSibling)detail.appendChild(firstStage.nextSibling);
 detail.insertAdjacentHTML('afterbegin','<p class="reward-encouragement284">'+esc(tier.encouragement)+'</p>');
 app.appendChild(detail);
 // Keep all other actions, notices and existing score data. Remove duplicate
 // buttons from the old result menu because the primary actions are above.
 detail.querySelector('button[onclick="openReview(\'all\')"]')?.remove();
 detail.querySelector('button[onclick="newFromResult()"]')?.remove();
 const rubric=[...detail.querySelectorAll('.panel')].find(p=>p.querySelector('h3')?.textContent==='เกณฑ์การประเมิน');
 if(rubric){
  const rows=['30','27–29','23–26','18–22','15–17','0–14'];
  rubric.innerHTML='<h3>เกณฑ์รางวัล (สำหรับ 30 ข้อ)</h3>'+tiers.map((t,i)=>
    '<div class="reward-rubric284'+(tier.id===t.id?' chosen284':'')+'"><span>'+rows[i]+' คะแนน</span><b>'+esc(t.label)+(tier.id===t.id?' ✓':'')+'</b></div>'
  ).join('')+(count!==30?'<p class="muted">ชุดนี้มี '+count+' ข้อ ระบบใช้สัดส่วนคะแนนเทียบกับเกณฑ์ 30 ข้อ</p>':'');
 }
 detail.insertAdjacentHTML('beforeend','<button class="btn wide reward-home284" onclick="go(\'home\')">กลับหน้าหลัก</button>');
 document.body.classList.add('reward-mode284');
};
const previousRender=render;
render=function(){
 // Clear reward-specific layout before all other app views.
 document.body.classList.toggle('reward-mode284',view==='result' && !!result);
 previousRender();
 if(view==='home'||view==='settings') for(const el of $('#app').querySelectorAll('p,span,b,.kicker')){
  if(!el.childElementCount)el.textContent=el.textContent.replace(/Smart Student V2\.8(?!\.\d)/g,'Smart Student V2.8.5');
 }
};
const previousSettings=settingsPage;
settingsPage=function(){
 previousSettings();
 for(const label of $('#app').querySelectorAll('label')){
  if(label.textContent.includes('เปิดเสียงเอฟเฟกต์และเสียงฉลอง')){
   for(const node of label.childNodes)if(node.nodeType===3)node.textContent=node.textContent.replace('เปิดเสียงเอฟเฟกต์และเสียงฉลอง','เปิดภาพเคลื่อนไหวหน้าประกาศรางวัล');
  }
 }
};
const previousChange=changelogPage;
changelogPage=function(){
 previousChange();
 const app=$('#app');
 app.querySelectorAll('.badge-good').forEach(el=>{if(el.textContent==='เวอร์ชันนี้')el.textContent='เวอร์ชันก่อน'});
 const entry='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.8.4 — ประกาศรางวัล 3D</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ฉากประกาศรางวัลเต็มหน้าจอ 6 ระดับ ตามคะแนนจริง</li><li>ภาพถ้วยทองคำ เงิน ทองแดง เหรียญดาว และรางวัลให้กำลังใจ พร้อมเอฟเฟกต์เคลื่อนไหวตามลำดับ</li><li>ไม่มีเสียงประกาศหรือเสียงเอฟเฟกต์ในหน้ารางวัล เสียงโจทย์และฝึกพูดยังทำงานตามเดิม</li><li>คงคลังข้อสอบ เฉลย ประวัติ โปรไฟล์ และระบบคะแนนห้องเรียนเดิม</li></ul></div></details>';
 const first=app.querySelector('.changelog-topic');
 if(first)first.insertAdjacentHTML('beforebegin',entry);
 else app.insertAdjacentHTML('beforeend',entry);
 app.querySelectorAll('.badge-good').forEach(el=>{if(el.textContent==='เวอร์ชันนี้')el.textContent='เวอร์ชันก่อน'});
 const fix='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.8.5 — ปรับการโยงเส้นและเพิ่มภาพอนุบาล</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ตรวจการโยงจากซ้ายไปขวาตามคู่จริง ข้อละ 1 คะแนนเมื่อตรงทุกคู่ พร้อมแจ้งคู่ที่ถูกและผิดในเฉลย</li><li>วาดเส้นให้ตรงจุดเชื่อมและจัดตำแหน่งใหม่เมื่อหน้าจอเปลี่ยน</li><li>เพิ่มภาพการ์ตูน 50 แบบ และสุ่มลดภาพซ้ำในชุดคำถาม</li><li>รักษาประวัติ คะแนนห้องเรียน ธีมเทศกาล และรางวัลเดิม</li></ul></div></details>';
 const latest=app.querySelector('.changelog-topic');if(latest)latest.insertAdjacentHTML('beforebegin',fix);else app.insertAdjacentHTML('beforeend',fix);
 oneTopicAtATime(app,'.changelog-topic');
};
})();
