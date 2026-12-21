"use strict";
const lessonOriginalSetup292=setup;
setup=function(){
 if(lessonApplicable292(grade,subject)&&!String(category).startsWith('L292:'))category='L292:all';
 return lessonOriginalSetup292()
};
function lessonSelect292(mode,i){
 let list=lessonList292(grade,subject),mask=lessonMask292(category,list),all=(1<<list.length)-1;
 if(mode==='all')mask=all;
 else if(mode==='only')mask=1<<i;
 else if(mode==='toggle'){if(mask===all)mask=1<<i;else {mask^=1<<i;if(!mask)mask=1<<i}}
 category=lessonCategory292(mask,list);setup()
}
function lessonPanel292(g,s){
 if(!lessonApplicable292(g,s))return '';
 let list=lessonList292(g,s),selected=lessonSelected292(g,s,category),all=selected.length===list.length;
 return '<section class="lesson292" aria-label="เลือกบทเรียน"><h2>เลือกบทเรียน</h2><p class="muted">เลือกบทเดียว หลายบท หรือรวมทุกบท • หัวข้อฝึกตามระดับชั้น</p><button type="button" class="lesson-all292 '+(all?'sel292':'')+'" onclick="lessonSelect292(\'all\',0)" aria-pressed="'+all+'"><b>รวมทุกบทเรียน</b><small>'+list.length+' หมวด</small></button><div class="lesson-grid292">'+list.map(l=>'<button type="button" class="lesson-item292 '+(!all&&selected.some(x=>x.id===l.id)?'sel292':'')+'" aria-pressed="'+(!all&&selected.some(x=>x.id===l.id))+'" onclick="lessonSelect292(\'toggle\','+l.id+')"><span class="lesson-check292">'+(!all&&selected.some(x=>x.id===l.id)?'✓':'+')+'</span><span>'+esc(l.name)+'</span></button>').join('')+'</div><p class="lesson-note292" role="status">'+(all?'กำลังเลือกทุกบท':('เลือก '+selected.length+' บท • '+esc(selected.map(x=>x.name).join(', '))))+'</p></section>'
}
const lessonOriginalChangelog292=changelogPage;
changelogPage=function(){lessonOriginalChangelog292();const app=$('#app');app.querySelectorAll('.badge-good').forEach(e=>{if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน'});const html='<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.9.2 — แบบฝึกรายบทเรียน</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>เลือกบทเดียว หลายบท หรือรวมทุกบท ตั้งแต่ ป.1–ม.6</li><li>โจทย์แต่งใหม่และคลังเดิมที่จัดเป็นหมวดทบทวน</li><li>ห้องก่อนวัยเรียน อนุบาล และติวสอบยังแยกกัน ไม่เปลี่ยนคะแนนเดิม</li><li>หัวข้อฝึกจัดตามแนวหลักสูตร ไม่ใช่ชื่อบทหรือแผนภาคเรียนทางการของทุกโรงเรียน</li></ul></div></details>';const first=app.querySelector('.changelog-topic');if(first)first.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('beforeend',html);oneTopicAtATime(app,'.changelog-topic')};
const lessonOriginalRender292=render;
render=function(){lessonOriginalRender292();if(view==='home'||view==='settings')for(let e of $('#app').querySelectorAll('p,span,b,.kicker'))if(!e.childElementCount)e.textContent=e.textContent.replace(/Smart Student V2\.9\.[01](?!\.\d)/g,'Smart Student V2.9.2')};
