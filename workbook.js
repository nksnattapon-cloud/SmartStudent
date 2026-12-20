"use strict";
// Illustrated exercises: grapheme-aware pictograms and precise matching drawn between ports.
function glyphs22(s){const p=String(s||'');return typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(p)].map(x=>x.segment):Array.from(p)}
function isGlyph22(x){return /\p{Extended_Pictographic}|\p{Regional_Indicator}|[↑↗→↘↓↙←↖⬭⬟]/u.test(x)}
function visualParts22(s){const a=glyphs22(s);let icons=a.filter(isGlyph22),label=a.filter(x=>!isGlyph22(x)).join('').trim();return {icons,label,pure:icons.length>0&&!label}}
      function drawFruit22(canvas,kind){
        canvas.width=180;canvas.height=180;const c=canvas.getContext('2d');
        c.scale(2,2);
        c.save();c.translate(45,75);c.scale(1,.23);let shadow=c.createRadialGradient(0,0,2,0,0,39);shadow.addColorStop(0,'rgba(76,43,32,.24)');shadow.addColorStop(1,'rgba(76,43,32,0)');c.fillStyle=shadow;c.beginPath();c.arc(0,0,39,0,Math.PI*2);c.fill();c.restore();
        let orange=kind==='orange';
        const g=c.createRadialGradient(27,22,6,48,48,46);
        if(orange){g.addColorStop(0,'#ffe59b');g.addColorStop(.42,'#ffb239');g.addColorStop(.83,'#ed7a20');g.addColorStop(1,'#ca5010')}
        else {g.addColorStop(0,'#ffaaa0');g.addColorStop(.35,'#fa5d61');g.addColorStop(.78,'#d72b42');g.addColorStop(1,'#a81732')}
        c.beginPath();
        if(orange){c.ellipse(45,43,32,31.5,0,0,Math.PI*2)}
        else{c.moveTo(45,24);c.bezierCurveTo(20,9,8,28,12,48);c.bezierCurveTo(14,64,24,78,34,75);c.bezierCurveTo(39,74,42,71,45,72);c.bezierCurveTo(51,72,55,77,62,74);c.bezierCurveTo(77,68,83,46,76,31);c.bezierCurveTo(69,16,57,16,45,24)}
        c.fillStyle=g;c.fill();
        c.save();c.clip();
        c.beginPath();c.ellipse(27,35,9,14,.55,0,Math.PI*2);
        let hl=c.createRadialGradient(26,29,0,26,35,14);hl.addColorStop(0,'rgba(255,255,255,.77)');hl.addColorStop(.55,'rgba(255,255,255,.26)');hl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=hl;c.fill();
        if(orange){c.fillStyle='rgba(177,78,16,.15)';for(let i=0;i<30;i++){const x=15+(i*19)%62,y=18+(i*17)%51;c.beginPath();c.arc(x,y,0.7,0,Math.PI*2);c.fill()}}
        c.restore();
        c.lineCap='round';c.strokeStyle='#86542f';c.lineWidth=4;c.beginPath();c.moveTo(45,25);c.quadraticCurveTo(42,16,47,8);c.stroke();
        c.strokeStyle='#ba8350';c.lineWidth=1;c.beginPath();c.moveTo(44,21);c.quadraticCurveTo(43,14,47,8);c.stroke();
        const leaf=c.createLinearGradient(49,6,69,26);leaf.addColorStop(0,'#a3d35d');leaf.addColorStop(1,'#3b9247');
        c.fillStyle=leaf;c.beginPath();c.moveTo(46,16);c.bezierCurveTo(51,4,64,4,75,8);c.bezierCurveTo(67,21,55,25,46,16);c.fill();c.strokeStyle='#4a9a48';c.lineWidth=1.25;c.beginPath();c.moveTo(47,16);c.quadraticCurveTo(58,13,69,10);c.stroke();
      }
function ill22(glyph){let f=glyph==='🍎'?'apple':glyph==='🍊'?'orange':null;return f?'<canvas class="v22-fruit" data-fruit="'+f+'" role="img" aria-label="'+(f==='apple'?'แอปเปิล':'ส้ม')+'"></canvas>':'<span class="v22-icon" aria-label="'+esc([...vehicleRows,...pictures].find(x=>x.icon===glyph)?.th||glyph)+'">'+esc(glyph)+'</span>'}
function choiceVisual22(s){let p=visualParts22(s);if(!p.icons.length)return '<span>'+esc(s)+'</span>';return '<span class="v22-visual '+(p.icons.length>2?'many':'')+'">'+p.icons.map(ill22).join('')+'</span>'+(p.label?'<span class="v22-label">'+esc(p.label)+'</span>':'')}
const regularChoices22=regularChoices;
regularChoices=function(q,i,kg){if(!kg)return regularChoices22(q,i,kg);let pv=q.options.map(visualParts22),pic=pv.some(p=>p.icons.length),num=q.options.every(o=>/^\d+$/.test(o)),long=!pic&&!num&&q.options.some(o=>o.length>23);return '<div class="v22-choice-grid '+(num?'numeric':long?'text-long':'')+'">'+q.options.map((o,j)=>'<div class="v22-choice-cell"><button class="v22-choice '+(exam.answers[i]===j?'picked':'')+'" onclick="markAnswer('+i+','+j+')" aria-pressed="'+(exam.answers[i]===j)+'"><span class="letter">'+letters[j]+'</span>'+choiceVisual22(o)+'</button>'+(q.kind!=='listen'?'<button class="back small-btn" aria-label="ฟังตัวเลือก '+(j+1)+'" onclick="speakOption('+i+','+j+')">🔊 ฟังตัวเลือก</button>':'')+'</div>').join('')+'</div>'}
function markCount22(i,j,btn){if(!exam)return;exam.countMarks=exam.countMarks||{};let a=exam.countMarks[i]||[];exam.countMarks[i]=a.includes(j)?a.filter(x=>x!==j):[...a,j];btn.classList.toggle('marked',exam.countMarks[i].includes(j));btn.setAttribute('aria-pressed',exam.countMarks[i].includes(j))}
function clearCount22(i){if(exam?.countMarks)exam.countMarks[i]=[];document.querySelectorAll('#question'+i+' .v22-object.marked').forEach(b=>{b.classList.remove('marked');b.setAttribute('aria-pressed','false')})}
function heading22(q,i,interactive){let ls=String(q.question).split('\n'),images=[],lines=[];for(let l of ls){let p=visualParts22(l);if(p.pure)images.push(...p.icons);else lines.push(l)}if(!images.length)return null;let count=/นับ|กี่ภาพ|กี่รูป|กี่ช่อง|กี่ลูก|กี่ตัว|กี่ผล|กี่อัน/.test(lines.join(' '))&&!/ลำดับ|ถัดไป/.test(lines.join(' ')),marks=interactive?(exam?.countMarks?.[i]||[]):[],cols=images.length<=2?2:images.length<=9?3:images.length<=16?4:5;
 return '<h3 class="visual">'+esc(lines.join('\n'))+'</h3><div class="v22-picture-board '+(cols>=4?'dense':'')+'" style="--cols:'+cols+'">'+images.map((g,j)=>{let b=count&&interactive;return '<'+(b?'button':'div')+' class="v22-object '+(marks.includes(j)?'marked':'')+'" '+(b?'onclick="markCount22('+i+','+j+',this)" aria-pressed="'+marks.includes(j)+'" aria-label="ทำเครื่องหมายภาพที่ '+(j+1)+'"':'')+'>'+ill22(g)+(b?'<span class="v22-tick" aria-hidden="true">✓</span>':'')+'</'+(b?'button':'div')+'>'}).join('')+'</div>'+(count&&interactive?'<div class="v22-counter-help"><span>แตะภาพที่นับแล้วเพื่อทำเครื่องหมาย ✓</span><button class="back small-btn" onclick="clearCount22('+i+')">เริ่มนับใหม่</button></div>':'')
}
const wire22=['#c96891','#6488d2','#cd933b','#37957e','#9a78c9','#c16c4e'];
function matchBoard22(q,i,map,sel,readonly=false,correct=false){
 const m=matchDraft285(q,map),expected=readonly?matchDraft285(q,q.map):[];
 const card=(v,j,side)=>{
  const left=side==='left',k=left?j:m.indexOf(j),linked=k>=0&&m[k]!==null;
  const wrong=readonly&&!correct&&linked&&expected[k]!==m[k];
  const color=linked?(wrong?'#d34a55':wire22[k%wire22.length]):'#b9b3ca',tag=readonly?'div':'button';
  const note=readonly&&left&&!correct?(linked?(wrong?' <b class="match-wrong285">✗</b>':' <b class="match-right285">✓</b>'):' <span class="match-unanswered285">ยังไม่เชื่อม</span>'):'';
  return '<'+tag+' class="v22-match-card '+(linked?'linked22 ':'')+(wrong?'match-wrong-card285 ':'')+(left&&sel===j?'active22':'')+'" style="--wire:'+color+'" data-'+side+'="'+j+'" '+(!readonly?'type="button" onclick="'+(left?'selectMatchLeft':'selectMatchRight')+'('+i+','+j+')" aria-pressed="'+(left?sel===j:linked)+'"':'')+'>'+choiceVisual22(v)+'<small>'+(left?letters[j]:j+1)+(linked?(left?' → '+(m[k]+1):' · '+letters[k]):'')+note+'</small><span class="v22-port"></span></'+tag+'>';
 };
 return '<div class="v22-match '+(readonly?'v22-match-review':'')+'" data-map="'+esc(JSON.stringify(m))+'" data-wrong="'+esc(JSON.stringify(readonly&&!correct?m.map((v,j)=>v!==null&&v!==expected[j]):[]))+'"><div class="v22-match-side v22-match-left">'+q.left.map((v,j)=>card(v,j,'left')).join('')+'</div><div class="v22-match-side v22-match-right">'+q.right.map((v,j)=>card(v,j,'right')).join('')+'</div><svg class="v22-match-connector" aria-hidden="true" preserveAspectRatio="none"></svg></div>';
}
matchQuestionHTML=function(q,i){
 const draft=matchDraft285(q,exam.matchDraft[i]??exam.answers[i]),done=draft.filter(v=>v!==null).length;
 return '<div class="center muted">แตะด้านซ้าย แล้วแตะคู่ทางขวา • เชื่อมแล้ว '+done+'/'+draft.length+' คู่</div>'+matchBoard22(q,i,draft,exam.matchLeft[i])+'<button class="secondary wide" onclick="clearMatch('+i+')">จับคู่ใหม่</button>';
}
const examQuestion22=examQuestion;
examQuestion=function(q,i,kg){let h=examQuestion22(q,i,kg);if(kg&&q.kind!=='read'){let hd=heading22(q,i,true);if(hd)h=h.replace(/<h3 class="[^"]*">[\s\S]*?<\/h3>/,hd)}return h}
const reviewAnswer22=reviewAnswer;
reviewAnswer=function(q,a){if(q.kind==='match'){
 const selected=matchDraft285(q,a),expected=matchDraft285(q,q.map),n=selected.filter((x,j)=>x!==null&&x===expected[j]).length,ok=correctAnswer(q,a);
 return '<div class="match-feedback285 '+(ok?'all-right285':'not-all-right285')+'"><b>'+(ok?'✓ ถูกต้องทุกคู่ — ได้ 1 คะแนน':'✗ ยังไม่ถูกทุกคู่ — ได้ 0 คะแนน')+'</b><span>เชื่อมถูก '+n+' / '+q.left.length+' คู่</span></div><b>คู่ที่เลือก</b>'+matchBoard22(q,-1,selected,-1,true,false)+(ok?'':'<b>คู่ที่ถูกต้อง</b>'+matchBoard22(q,-1,expected,-1,true,true));
 }if(q.kind!=='read'&&grades.indexOf(result.grade)<3){return '<div class="v22-choice-grid">'+q.options.map((o,j)=>'<div class="v22-choice '+(j===q.answer?'good':j===a?'bad':'')+'"><span class="letter">'+letters[j]+'</span>'+choiceVisual22(o)+'<small>'+(j===q.answer?'✓ ถูกต้อง':j===a?'✗ เลือกข้อนี้':'')+'</small></div>').join('')+'</div><p>คำตอบที่ถูกต้อง: <b>'+esc(q.options[q.answer])+'</b></p>'}return reviewAnswer22(q,a)}
let resize22,matchFrame285=0;
function redraw22(){
 document.querySelectorAll('.v22-match').forEach(board=>{
  const layer=board.querySelector('.v22-match-connector');if(!layer)return;
  const br=layer.getBoundingClientRect();if(!br.width||!br.height)return;
  let map,wrong;try{map=JSON.parse(board.dataset.map);wrong=JSON.parse(board.dataset.wrong||'[]')}catch{return}
  layer.setAttribute('viewBox','0 0 '+br.width+' '+br.height);
  layer.replaceChildren();
  map.forEach((right,left)=>{
   if(!Number.isInteger(right)||right<0)return;
   const a=board.querySelector('[data-left="'+left+'"] .v22-port'),b=board.querySelector('[data-right="'+right+'"] .v22-port');if(!a||!b)return;
   const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),line=document.createElementNS('http://www.w3.org/2000/svg','line');
   const coords={x1:x.left+x.width/2-br.left,y1:x.top+x.height/2-br.top,x2:y.left+y.width/2-br.left,y2:y.top+y.height/2-br.top};
   for(const [key,value] of Object.entries(coords))line.setAttribute(key,String(value));
   line.setAttribute('stroke',getComputedStyle(a).backgroundColor);line.setAttribute('stroke-width','4');line.setAttribute('stroke-linecap','round');line.setAttribute('vector-effect','non-scaling-stroke');
   if(wrong[left])line.setAttribute('stroke-dasharray','6 4');
   layer.appendChild(line);
  });
 });
}
function scheduleMatch285(){if(matchFrame285)return;matchFrame285=requestAnimationFrame(()=>{matchFrame285=0;redraw22()})}
function decorate22(){
 document.querySelectorAll('canvas[data-fruit]').forEach(c=>{if(!c.dataset.painted){drawFruit22(c,c.dataset.fruit);c.dataset.painted='1'}});
 if(resize22)resize22.disconnect();
 const b=[...document.querySelectorAll('.v22-match')];if(!b.length)return;
 redraw22();scheduleMatch285();
 if(typeof ResizeObserver==='function'){resize22=new ResizeObserver(scheduleMatch285);b.forEach(x=>{resize22.observe(x);x.querySelectorAll('.v22-match-card,.v22-port').forEach(c=>resize22.observe(c))})}
 if(document.fonts?.ready)document.fonts.ready.then(scheduleMatch285);
}
window.addEventListener('resize',scheduleMatch285);window.visualViewport?.addEventListener('resize',scheduleMatch285);
const examPage22=examPage;
examPage=function(){examPage22();decorate22()};
const reviewPage22=reviewPage;
reviewPage=function(){reviewPage22();if(result&&grades.indexOf(result.grade)<3){let i=reviewIndices()[reviewIndex],q=result.qs[i],el=document.querySelector('.paper .question');if(q&&el){let h=heading22(q,i,false);if(h)el.innerHTML=h}}decorate22()};
window.addEventListener('resize',redraw22);
const settingsPage22=settingsPage;
settingsPage=function(){settingsPage22();const app=$('#app');for(const el of app.querySelectorAll('p,span,b'))if(el.textContent.trim()==='Smart Student V2.1')el.textContent='Smart Student V2.2';app.insertAdjacentHTML('beforeend','<div class="panel"><h3>การจัดเก็บข้อมูล</h3><p>ระบบไม่ตัดประวัติเมื่อครบ 80 ชุดแล้ว ข้อมูลยังอยู่ในเบราว์เซอร์เครื่องนี้ ควรสำรองเป็นระยะ เพราะพื้นที่จัดเก็บมีจำกัด</p><small class="muted">ข้อมูลปัจจุบันประมาณ '+(new Blob([JSON.stringify(db)]).size/1024/1024).toFixed(2)+' MB</small></div>')};
const changelog22=changelogPage;
changelogPage=function(){changelog22();let app=$('#app'),old=[...app.querySelectorAll('.badge-good')].find(x=>x.textContent==='เวอร์ชันนี้');if(old)old.textContent='เวอร์ชันก่อน';let p=app.querySelector('.panel');p?.insertAdjacentHTML('beforebegin','<div class="panel"><div class="row"><h3>Smart Student V2.2</h3><span class="badge-good">เวอร์ชันนี้</span></div><p class="muted">19 ธันวาคม 2569</p><ul class="v21-steps"><li>เปลี่ยนฝึกอ่านเป็นห้องฝึกพูดตาม 3 ภาษา ฟังตัวอย่างและพูดตามได้อิสระ ไม่มีการใช้ไมโครโฟน การสอบ คะแนน หรือเวลาจำกัด</li><li>เพิ่มเสียงอ่านชื่อพยัญชนะไทยแบบเต็ม เช่น จอ จาน และเก็บประวัติผลสอบเดิมไว้</li><li>แก้ปุ่มข้อสุดท้ายให้พาไปข้อที่ยังไม่ได้ตอบ และตรวจคะแนนอัตโนมัติเมื่อตอบครบ</li><li>แก้ไมโครโฟนค้างเมื่อเปลี่ยนหน้า แก้ความคืบหน้าอนุบาลตามหัวข้อจริง และตรวจสอบไฟล์สำรองก่อนกู้คืน</li><li>ตรวจโครงสร้างคลังคำถามและเฉลย แก้โจทย์กำกวม ตรวจสูตรคำนวณ และปรับให้เลือกข้อใหม่ก่อนข้อที่เคยทำ</li><li>เพิ่มแบบฝึกตามชั้นและแยกทักษะคณิตศาสตร์</li><li>ลดการเลือกโจทย์ซ้ำโดยให้โจทย์ที่ยังไม่เคยทำมาก่อน</li><li>ภาพอนุบาลและตัวเลือกใหญ่ขึ้น แตะรูปเพื่อช่วยนับ</li><li>เส้นจับคู่เชื่อมจุดที่เลือกจริง รวมหน้าหนังสือเฉลย</li><li>เพิ่มหน้าต่างกรอกชื่อเล่นครั้งแรก และแสดงชื่อเล่นบนหน้าหลัก</li><li>เพิ่มแบบฝึกฟังภาษาจีนตามระดับชั้นและความยาก</li><li>เพิ่มหมวดศาสนา ศีลธรรม และจริยธรรม ในวิชาสังคมศึกษา ป.1–ม.6</li><li>เพิ่มประวัติความเป็นมาและความสำคัญของวันสำคัญ พร้อมแหล่งอ้างอิง และปรับรายการวันสำคัญกับประวัติอัปเดตให้เปิดรายละเอียดทีละหัวข้อ</li><li>เก็บประวัติโดยไม่ตัดอัตโนมัติที่ 80 ชุด</li><li>แยกไฟล์โปรแกรมและคลังข้อสอบเพื่อให้อัปเดตได้สะดวก</li></ul><p class="muted">ข้อสอบเป็นแบบฝึกต้นฉบับ ไม่ใช่ข้อสอบจริงทั้งหมดจากคลังการแข่งขัน • เสียงจริงมี 33 คลิปและอาจพบสัตว์หรือเสียงเดิมต่างคลิป • ยังไม่ใช่ AI ออนไลน์</p></div>');
 for(const panel of [...app.querySelectorAll('.panel')]){
  const h=panel.querySelector('h3');
  if(!h)continue;
  const fold=document.createElement('details');fold.className='panel changelog-topic topic-fold';fold.name='changelog-topic';fold.setAttribute('name','changelog-topic');
  const summary=document.createElement('summary');const title=document.createElement('b');title.textContent=h.textContent;summary.append(title);
  const badge=panel.querySelector('.badge-good');if(badge)summary.append(badge);
  const heading=h.closest('.row')||h;heading.remove();
  const content=document.createElement('div');content.className='topic-content';while(panel.firstChild)content.append(panel.firstChild);
  fold.append(summary,content);panel.replaceWith(fold);
 }
 oneTopicAtATime(app,'.changelog-topic');
};
const render22=render;
render=function(){render22();if(view==='home'||view==='settings'){for(let x of document.querySelectorAll('#app .kicker,#app .muted,#app .small'))if(x.childElementCount===0&&x.textContent.includes('V2.1'))x.textContent=x.textContent.replaceAll('V2.1','V2.2')}decorate22()};
const sourcesPage22=sourcesPage;
sourcesPage=function(){sourcesPage22();let panel='<div class="panel"><h3>แนวทางจัดเนื้อหาตามชั้นเรียน</h3><p class="muted">แบบฝึกต้นฉบับอาศัยแนวทางพัฒนาทักษะและระดับชั้นทั่วไป ยังไม่ใช่การรับรองว่าครบทุกตัวชี้วัดของหลักสูตรหรือข้อสอบแข่งขันจริง</p><p><a href="'+v22CurriculumUrls.obec+'" target="_blank" rel="noopener noreferrer">สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน — หลักสูตรปฐมวัยและประถมศึกษาตอนต้น</a></p><p><a href="'+v22CurriculumUrls.ipst+'" target="_blank" rel="noopener noreferrer">สสวท. — หลักสูตรคณิตศาสตร์ วิทยาศาสตร์และเทคโนโลยี</a></p></div>';$('#app').insertAdjacentHTML('beforeend',panel)};
const teacherPage22=teacherPage;
teacherPage=function(){teacherPage22();let app=$('#app');app.insertAdjacentHTML('afterbegin','<div class="notice" role="note"><b>ผู้ช่วยเรียนแบบออฟไลน์</b> — ตอบจากความรู้และรูปแบบคำถามที่มีในแอป ยังไม่ได้เชื่อมต่อโมเดล AI ออนไลน์ ไม่ควรใช้แทนครู</div>')};
