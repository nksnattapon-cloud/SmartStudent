"use strict";
/* Smart Student V2.7 — festival visuals, deliberately isolated from learning and scoring. */
const palette27={
 ordinary:['#1555b5','#e7f2ff','#f4f8ff','#0b3174','#fbc954','0:0'],
 newyear:['#1958a8','#e6effd','#f5f8ff','#162d78','#ffd26a','0:1'],
 kids:['#7044c9','#efe5fc','#faf6ff','#5e2d9f','#f8d167','0:2'],
 teacher:['#995223','#fff0dc','#fff9f1','#78401b','#f6c771','0:3'],
 chinese:['#b92838','#ffe7e5','#fff6f2','#85182e','#ffcf5c','0:4'],
 love:['#c63176','#fce2f0','#fff6fa','#9c235c','#ffbdde','0:5'],
 songkran:['#027fae','#ddf4ff','#f2fbff','#005e91','#b9f6ff','0:6'],
 thai:['#90651f','#fbefd6','#fffaf0','#68451d','#ffe2a0','0:7'],
 buddhist:['#8b611e','#f7ecd8','#fdf9f0','#634928','#f7d497','0:8'],
 nature:['#21764b','#e0f3e6','#f1fbf4','#1b5f40','#c2f0af','0:9'],
 literature:['#91552d','#fcead5','#fff9f1','#714326','#ffe0a1','0:10'],
 mother:['#287ab0','#e1f3ff','#f4fbff','#215f94','#e0f4ff','0:11'],
 science:['#2157bc','#e1ecff','#f5f8ff','#213680','#abedff','1:0'],
 rain:['#127477','#def3f1','#f0fbfa','#15525c','#b7f4ed','1:1'],
 vegetarian:['#a24b19','#ffefd5','#fff9ed','#8b3e16','#ffcd74','1:2'],
 halloween:['#7b3e9d','#f2e5fa','#fcf7ff','#43215f','#ffbf75','1:3'],
 loy:['#7643a8','#f1e6fb','#faf5ff','#37216d','#ffdfa0','1:4'],
 father:['#91651b','#fff0cf','#fff9ee','#785018','#ffe17e','1:5'],
 christmas:['#17694e','#e2f3e9','#f3fcf6','#133f42','#ffd77d','1:6'],
 memorial:['#515c72','#eef0f5','#f6f7fa','#2e394d','#e4e9f4','1:7'],
 candle:['#9a521a','#ffecd7','#fff8f1','#75401b','#ffd38a','1:8'],
 phi:['#9a3681','#fae8f5','#fff5fc','#692657','#ffd185','1:9'],
 eid:['#1b7566','#dff3eb','#f3fbf6','#115349','#f7d484','1:10'],
 culture:['#2f719f','#e4f3fc','#f4faff','#224c82','#f5d478','1:11']
};
const aliases27={reading:'ordinary',language:'literature',math:'science'};
const resolvePalette27=k=>palette27[k]?k:(aliases27[k]||'ordinary');
for(const [k,v] of Object.entries(palette27)){
 if(!seasonPalettes[k])seasonPalettes[k]={accent:v[0],soft:v[1],bg:v[2],hero:v[1],ink:'#28364f',sub:'#647085',line:'#e0e6ee',art:['📚','✨','🌟']};
}
const extraFixed27=[
 [1,4,'วันอักษรเบรลล์โลก','เรียนรู้ได้ทุกคน','เข้าใจการอ่านอักษรเบรลล์และความแตกต่าง','reading',0,0],
 [1,24,'วันการศึกษาสากล','การเรียนรู้สำหรับทุกคน','ทุกคนควรมีโอกาสได้เรียนรู้','culture',0,0],
 [2,11,'วันสตรีและเด็กหญิงในวิทยาศาสตร์สากล','ทุกคนเป็นนักวิทยาศาสตร์ได้','เปิดโอกาสให้ทุกความฝัน','science',0,0],
 [2,21,'วันภาษาแม่สากล','ภาษาเป็นสะพานเชื่อมใจ','เคารพความหลากหลายทางภาษา','language',0,0],
 [3,8,'วันสตรีสากล','ทุกคนมีคุณค่า','ให้เกียรติและเคารพความเท่าเทียม','love',0,0],
 [3,20,'วันความสุขสากล','แบ่งปันความสุข','ทำความดีเล็ก ๆ ให้กันได้ทุกวัน','kids',0,0],
 [3,21,'วันป่าไม้สากล','รักต้นไม้และป่า','ช่วยกันรักษาป่าเพื่อทุกชีวิต','nature',0,0],
 [3,31,'วันพระบาทสมเด็จพระนั่งเกล้าเจ้าอยู่หัว','น้อมรำลึกถึงรัชกาลที่ 3','เรียนรู้ประวัติศาสตร์ไทย','memorial',0,0],
 [3,22,'วันน้ำโลก','น้ำคือชีวิต','ใช้น้ำอย่างรู้คุณค่า','nature',0,0],
 [4,2,'วันอนุรักษ์มรดกไทย','รักษ์มรดกไทย','เรียนรู้ศิลปะ วัฒนธรรม และภูมิปัญญาไทย','thai',0,0],
 [4,7,'วันอนามัยโลก','สุขภาพดี เรียนรู้ดี','ดูแลตนเองและคนรอบข้าง','nature',0,0],
 [4,14,'วันครอบครัว','สุขสันต์วันครอบครัว','ใช้เวลาร่วมกันอย่างอบอุ่นในเทศกาลสงกรานต์','songkran',0,0],
 [5,1,'วันแรงงานแห่งชาติ','ขอบคุณทุกอาชีพ','เรียนรู้คุณค่าของการทำงาน','culture',0,0],
 [5,15,'วันครอบครัวสากล','ครอบครัวของเรา','ให้กำลังใจและช่วยเหลือกัน','mother',0,0],
 [5,21,'วันความหลากหลายทางวัฒนธรรมโลก','เรียนรู้วัฒนธรรมเพื่อนบ้าน','ความแตกต่างคือสิ่งที่เรียนรู้ร่วมกันได้','culture',0,0],
 [5,22,'วันความหลากหลายทางชีวภาพสากล','โลกของพืชและสัตว์','อนุรักษ์ธรรมชาติที่หลากหลาย','nature',0,0],
 [6,8,'วันมหาสมุทรโลก','ทะเลของเรา','ร่วมกันรักษาทะเลให้สะอาด','nature',0,0],
 [7,1,'วันสถาปนาลูกเสือแห่งชาติ','ลูกเสือทำความดี','ช่วยเหลือผู้อื่นและมีระเบียบวินัย','nature',0,0],
 [8,9,'วันชนพื้นเมืองโลก','วัฒนธรรมที่หลากหลาย','เรียนรู้และให้เกียรติทุกชุมชน','culture',0,0],
 [9,8,'วันรู้หนังสือสากล','อ่านออกเขียนได้ เปิดโลก','ฝึกอ่านและแบ่งปันหนังสือ','reading',0,0],
 [9,21,'วันสันติภาพสากล','สร้างสันติภาพด้วยกัน','ใช้คำพูดที่ดีและแก้ปัญหาโดยไม่ใช้ความรุนแรง','culture',0,0],
 [9,24,'วันมหิดล','น้อมรำลึกวันมหิดล','เรียนรู้ความสำคัญของการแพทย์และสาธารณสุข','memorial',0,0],
 [10,4,'วันสัตว์โลก','เพื่อนร่วมโลก','เมตตาสัตว์และดูแลถิ่นอาศัย','nature',0,0],
 [10,5,'วันครูโลก','ขอบคุณคุณครูทั่วโลก','ครูช่วยเปิดประตูสู่การเรียนรู้','teacher',0,0],
 [10,24,'วันสหประชาชาติ','โลกร่วมมือกัน','เรียนรู้การอยู่ร่วมกันอย่างสันติ','culture',0,0],
 [11,20,'วันเด็กสากล','สิทธิของเด็กทุกคน','เด็กทุกคนมีสิทธิได้รับการศึกษาและความปลอดภัย','kids',0,0],
 [12,4,'วันสิ่งแวดล้อมไทย','ดูแลสิ่งแวดล้อมไทย','ใช้ทรัพยากรอย่างรู้คุณค่า','nature',0,0],
 [12,3,'วันคนพิการสากล','เรียนรู้ร่วมกัน','สร้างพื้นที่ที่ทุกคนเข้าถึงได้','culture',0,0],
 [12,11,'วันภูเขาสากล','ภูเขาและธรรมชาติ','ดูแลป่าและแหล่งน้ำ','nature',0,0],
 [12,31,'วันสิ้นปี','ส่งท้ายปีเก่า','ทบทวนสิ่งที่เรียนรู้และตั้งเป้าหมายใหม่','newyear',0,0]
];
const regional27=[
 ['วันอัฏฐมีบูชา','วันอัฏฐมีบูชา','เรียนรู้ความสำคัญของวันทางพระพุทธศาสนา','buddhist','จันทรคติไทย • เลือกแสดงเองจนกว่าจะมีวันที่ยืนยัน'],
 ['ประเพณีแห่เทียนพรรษา','สร้างสรรค์เทียนพรรษา','เรียนรู้ศิลปะท้องถิ่นและความหมายของการถวายเทียน','candle','ช่วงเข้าพรรษา • วันจัดงานขึ้นอยู่กับจังหวัด'],
 ['ประเพณีบุญบั้งไฟ','บุญบั้งไฟ','ศึกษาเรื่องวัฒนธรรมอีสานและความเชื่อเรื่องฝน','candle','วันจัดงานขึ้นอยู่กับชุมชน'],
 ['ประเพณีผีตาโขน','ผีตาโขน','รู้จักหน้ากากและการละเล่นพื้นบ้านเมืองเลย','phi','วันจัดงานประกาศในแต่ละปี'],
 ['ประเพณียี่เป็ง','คืนยี่เป็ง','เรียนรู้ประเพณีล้านนาและดูแลความปลอดภัย','loy','ช่วงวันเพ็ญเดือนยี่ตามปฏิทินล้านนา'],
 ['ประเพณีตักบาตรเทโว','ตักบาตรเทโว','เรียนรู้ประเพณีทำบุญหลังออกพรรษา','buddhist','หนึ่งวันหลังออกพรรษาในหลายพื้นที่'],
 ['ประเพณีทอดกฐิน','ร่วมสืบสานกฐิน','เรียนรู้การทำบุญและการมีน้ำใจ','buddhist','ช่วงหนึ่งเดือนหลังออกพรรษา'],
 ['ประเพณีชักพระ','สืบสานชักพระ','รู้จักประเพณีท้องถิ่นภาคใต้หลังออกพรรษา','buddhist','วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['ประเพณีไหลเรือไฟ','แสงไฟริมแม่น้ำโขง','เรียนรู้ภูมิปัญญาการประดับไฟริมน้ำ','loy','ช่วงออกพรรษา • ตรวจสอบกำหนดการจังหวัด'],
 ['ประเพณีแห่ปราสาทผึ้ง','ปราสาทผึ้ง','เรียนรู้ศิลปะจากขี้ผึ้งและความร่วมมือของชุมชน','candle','ช่วงออกพรรษา • วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['ประเพณีรับบัว','ดอกบัวแห่งศรัทธา','เรียนรู้ประเพณีท้องถิ่นบางพลี','buddhist','ช่วงก่อนออกพรรษา • วันจัดงานอาจเปลี่ยน'],
 ['ประเพณีวิ่งควาย','ภูมิปัญญาชาวนา','เรียนรู้ประเพณีชลบุรี','nature','ช่วงก่อนออกพรรษา • ตรวจสอบกำหนดการ'],
 ['ประเพณีสารทไทย','ระลึกถึงบรรพบุรุษ','เรียนรู้ความกตัญญูและขนมพื้นบ้าน','buddhist','จันทรคติไทย • เลือกแสดงเองจนกว่าจะมีวันที่ยืนยัน'],
 ['ประเพณีสารทเดือนสิบ','สืบสานสารทเดือนสิบ','เรียนรู้ประเพณีทำบุญของภาคใต้','buddhist','จันทรคติไทย • วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['วันอีดิ้ลฟิตริ','สุขสันต์วันอีด','เรียนรู้ความเมตตาและการแบ่งปัน','eid','ขึ้นอยู่กับประกาศดูดวงจันทร์ในประเทศ'],
 ['วันอีดิ้ลอัฎฮา','วันแห่งการแบ่งปัน','เรียนรู้ความสำคัญของการเสียสละ','eid','ขึ้นอยู่กับประกาศดูดวงจันทร์ในประเทศ'],
 ['เดือนรอมฎอน','เดือนรอมฎอน','เรียนรู้ความอดทนและการให้','eid','ขึ้นอยู่กับประกาศดูดวงจันทร์ในประเทศ'],
 ['ประเพณีไหว้ครู','ขอบคุณคุณครู','เรียนรู้ความเคารพต่อครู','teacher','สถานศึกษากำหนดวันจัดพิธี'],
 ['งานประเพณีแข่งเรือยาว','เรือยาวพื้นบ้าน','เรียนรู้กีฬาและความสามัคคีของชุมชน','culture','วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['ประเพณีปอยส่างลอง','ปอยส่างลอง','รู้จักประเพณีทางวัฒนธรรมของชาวไทใหญ่','buddhist','วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['ประเพณีแห่ผ้าขึ้นธาตุ','แห่ผ้าขึ้นธาตุ','เรียนรู้ประเพณีและศรัทธาในท้องถิ่นภาคใต้','buddhist','วันจัดงานขึ้นอยู่กับพื้นที่'],
 ['เทศกาลดีปาวลี','เทศกาลแห่งแสงสว่าง','เรียนรู้วัฒนธรรมฮินดูและความหมายของแสงแห่งความดี','culture','ใช้ปฏิทินฮินดู • เลือกแสดงเอง'],
 ['ฤดูฝน','เรียนรู้อย่างสดชื่น','ดูแลตนเองและสังเกตธรรมชาติในฤดูฝน','rain','ธีมฤดูกาล • เลือกแสดงเอง'],
 ['วันเช็งเม้ง','ระลึกถึงบรรพบุรุษ','เรียนรู้ความกตัญญูของครอบครัวไทยเชื้อสายจีน','chinese','วันที่อาจแตกต่างตามปฏิทินและครอบครัว']
].map(([label,title,msg,palette,note])=>({label,title,msg,palette,note}));
const lunarExtra27={
 2026:{end:[10,26],plow:[5,13]},
 2027:{end:[10,15],plow:[5,10]}
};
function chineseDate27(year,month,day){
 try{const fmt=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'UTC',month:'numeric',day:'numeric'});
  for(let i=0;i<366;i++){const d=new Date(Date.UTC(year,0,1+i));if(d.getUTCFullYear()!==year)break;const p=Object.fromEntries(fmt.formatToParts(d).map(a=>[a.type,a.value]));if(p.month===String(month)&&p.day===String(day))return [d.getUTCMonth()+1,d.getUTCDate()]}
 }catch{}return null;
}
const baseEvents27=yearEvents;
yearEvents=function(y){
 const events=baseEvents27(y);
 const push=(r)=>{const [m,d,label,title,msg,palette,before,after,art]=r;events.push({m,d,label,title,msg,palette,before,after,art,date:Date.UTC(y,m-1,d),year:y})};
 extraFixed27.forEach(push);
 const cEvents=[
 [1,15,'เทศกาลโคมไฟจีน','เทศกาลโคมไฟ','เรียนรู้ประเพณีโคมไฟและการอยู่พร้อมหน้าของครอบครัว','chinese',0,0],
 [5,5,'เทศกาลไหว้บ๊ะจ่าง','เทศกาลไหว้บ๊ะจ่าง','เรียนรู้เรื่องอาหารและวัฒนธรรมจีน','chinese',0,0],
 [7,15,'วันสารทจีน','ระลึกถึงบรรพบุรุษ','เรียนรู้ความสำคัญของครอบครัว','chinese',0,0],
 [8,15,'เทศกาลไหว้พระจันทร์','คืนพระจันทร์เต็มดวง','รู้จักขนมไหว้พระจันทร์และการอยู่ร่วมกันของครอบครัว','loy',2,0],
 [9,1,'เทศกาลกินเจ','สืบสานประเพณีกินเจ','เรียนรู้ความเมตตาและวัฒนธรรมอาหาร','vegetarian',0,8]
 ];
 cEvents.forEach(([m,d,...rest])=>{const dt=chineseDate27(y,m,d);if(dt)push([...dt,...rest])});
 const lunar=lunarExtra27[y];if(lunar){push([...lunar.end,'วันออกพรรษา','วันออกพรรษา','เรียนรู้วัฒนธรรมการทำบุญและการตั้งใจทำความดี','buddhist',0,0]);
 push([...lunar.plow,'วันพืชมงคล','คุณค่าของเกษตรกรรม','เรียนรู้เรื่องข้าวและภูมิปัญญาชาวนา','thai',0,0])}
 for(const e of events){if(e.label==='วันเข้าพรรษา')e.palette='candle';if(e.label==='วันตรุษจีน')e.palette='chinese'}
 return events;
};
// Priority for overlapping dates: official/remembrance observances first, then exact days, then festival periods.
const eventCache27=new Map();
function eventsFor27(y){if(!eventCache27.has(y))eventCache27.set(y,yearEvents(y));return eventCache27.get(y)}
function eventPriority27(e){return /วันนวมินทร|วันปิยมหาราช|วันจักรี|วันฉัตรมงคล|วันเฉลิมพระ|วันแม่แห่งชาติ|วันพ่อแห่งชาติ|วันรัฐธรรมนูญ|วันพืชมงคล|วันมาฆบูชา|วันวิสาขบูชา|วันอาสาฬหบูชา|วันเข้าพรรษา|วันออกพรรษา/.test(e.label)?2:0}
activeSeason=function(date=new Date()){
 const now=thaiToday(date),cur=Date.UTC(now.year,now.month-1,now.day),ms=86400000;
 return [now.year-1,now.year,now.year+1].flatMap(eventsFor27).filter(e=>cur>=e.date-e.before*ms&&cur<=e.date+e.after*ms).sort((a,b)=>{
  const rank=e=>cur===e.date?3:cur>e.date?2:1;
  return rank(b)-rank(a)||(cur===a.date&&cur===b.date?eventPriority27(b)-eventPriority27(a):0)||Math.abs(cur-a.date)-Math.abs(cur-b.date)||Number(b.before>0)-Number(a.before>0);
 })[0]||null;
};
const ordinary27={label:'ธีมห้องเรียน',title:'เรียนสนุกทุกวัน',msg:'เลือกวิชาที่ชอบ แล้วเริ่มผจญภัยกับการเรียนรู้',palette:'ordinary'};
function galleryEntries27(){
 const y=thaiToday().year,all=eventsFor27(y).slice().sort((a,b)=>a.date-b.date);
 if(!thaiLunarDates[y]){for(const e of eventsFor27(2027))if(/วันมาฆบูชา|วันวิสาขบูชา|วันอาสาฬหบูชา|วันเข้าพรรษา|วันออกพรรษา|วันลอยกระทง|วันพืชมงคล/.test(e.label))all.push({...e,date:null,note:'วันที่ของปีนี้ยังไม่ได้ระบุ เลือกธีมเองได้'})}
 // A label is the stable preference, independent of year.
 return [ordinary27,...all,...regional27].filter((e,i,a)=>a.findIndex(x=>x.label===e.label)===i);
}
function selectedTheme27(){
 const s=settings();if(s.festival===false)return ordinary27;
 if(s.festivalChoice27&&s.festivalChoice27!=='auto')return galleryEntries27().find(e=>e.label===s.festivalChoice27)||ordinary27;
 return activeSeason()||ordinary27;
}
function sceneStyle27(e){const p=palette27[resolvePalette27(e.palette)],n=p[5].split(':').map(Number),x=n[1]%4,y=Math.floor(n[1]/4);return '--scene-image:url(festival-atlas-'+(n[0]+1)+'.webp);--scene-x:'+(100*x/3)+'%;--scene-y:'+(y*50)+'%;'}
function sceneMarkup27(e,cl=''){return '<span class="fest-art27 '+cl+'" style="'+sceneStyle27(e)+'" aria-hidden="true"></span>'}
let currentFest27;
function paintFestival27(){
 const e=selectedTheme27(),p=palette27[resolvePalette27(e.palette)],b=document.body;
 currentFest27=e;b.classList.remove('v21-festival');b.dataset.festival27=resolvePalette27(e.palette);
 for(const [i,k] of ['accent','soft','bg','deep','gold'].entries())b.style.setProperty('--ss-'+k,p[i]);
 const n=p[5].split(':').map(Number);b.style.setProperty('--scene-image','url(festival-atlas-'+(n[0]+1)+'.webp)');b.style.setProperty('--scene-x',(100*(n[1]%4)/3)+'%');b.style.setProperty('--scene-y',(Math.floor(n[1]/4)*50)+'%');
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',b.dataset.theme==='มืด'?'#172333':p[3]);
}
const priorPrefs27=applyPrefs;
applyPrefs=function(){priorPrefs27();paintFestival27()};
const priorHome27=home;
home=function(){
 priorHome27();paintFestival27();
 const el=$('#app'),oldHero=el.querySelector('.hero'),e=currentFest27;
 if(!oldHero)return;
 oldHero.outerHTML='<section class="festival-hero27">'+sceneMarkup27(e,'fest-hero-scene27')+'<div class="festival-caption27"><div class="festival-kicker27"><span>'+esc(e.label)+'</span><button onclick="go(\'festival27\')" class="fest-theme-link27" aria-label="เลือกธีมและวันสำคัญ">◈ เปลี่ยนธีม</button></div><h1>'+esc(e.title)+'</h1><p>'+esc(e.msg)+'</p></div><div class="fest-actions27"><button class="fest-main27 exercise27" onclick="startPractice27()"><span class="fest-btn-icon27">📚</span><span><b>แบบฝึกหัด</b><small>เลือกชั้นเรียน • ฝึกทักษะรายวิชา</small></span><strong>›</strong></button><button class="fest-main27 tutor27" onclick="go(\'tutor\')"><span class="fest-btn-icon27">🎓</span><span><b>ติวสอบเข้า</b><small>ม.1 / ม.4 / มหาวิทยาลัย</small></span><strong>›</strong></button></div></section>';
 el.querySelector('.tutor-entry26')?.remove();
 const title=Array.from(el.querySelectorAll('.section-title')).find(x=>x.textContent.includes('เลือกระดับชั้น'));
 if(title)title.id='choose-class27';
 document.body.dataset.view27='home';
};
function startPractice27(){document.getElementById('choose-class27')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function chooseFestival27(label){
 settings().festival=true;settings().festivalChoice27=label;persist();go('home');
}
function disableFestival27(){settings().festival=false;settings().festivalChoice27='auto';persist();go('home')}
let gallerySearch27='',galleryMonth27='all';
function festivalGallery27(){
 paintFestival27();const list=galleryEntries27(),monthNames=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
 $('#app').innerHTML='<div class="row"><button class="back" onclick="go(\'home\')">‹ หน้าหลัก</button><button class="back" onclick="go(\'calendar\')">ปฏิทินวันสำคัญ ›</button></div><h1 class="bighead">ธีมเทศกาลตลอดปี</h1><p class="muted">เปลี่ยนตามวันจริงหรือเลือกธีมโปรดได้ทุกเวลา</p><div class="panel fest-prefs27"><button class="primary wide" onclick="chooseFestival27(\'auto\')">ใช้ธีมอัตโนมัติตามปฏิทิน'+((settings().festival!==false&&(!settings().festivalChoice27||settings().festivalChoice27==='auto'))?' ✓':'')+'</button><button class="secondary wide" onclick="disableFestival27()">ปิดธีมเทศกาล'+(settings().festival===false?' ✓':'')+'</button></div><div class="fest-filter27"><input id="festSearch27" type="search" placeholder="ค้นหาวันสำคัญหรือประเพณี" aria-label="ค้นหาธีม"><select id="festMonth27" aria-label="กรองธีมตามเดือน"><option value="all">ทั้งหมด</option>'+monthNames.map((name,i)=>'<option value="'+(i+1)+'">'+name+'</option>').join('')+'<option value="local">ประเพณีและธีมเลือกเอง</option></select></div><div id="festList27" class="fest-grid27"></div><p class="muted">วันจันทรคติไทยที่ระบุอัตโนมัติรองรับ พ.ศ. 2569–2570; วันจัดงานท้องถิ่นและวันตามจันทรคติอิสลามต้องอิงประกาศจริง จึงเลือกแสดงเองได้</p>';
 const input=$('#festSearch27'),select=$('#festMonth27');input.value=gallerySearch27;select.value=galleryMonth27;
 input.addEventListener('input',()=>{gallerySearch27=input.value;showFestList27()});select.addEventListener('change',()=>{galleryMonth27=select.value;showFestList27()});showFestList27();
}
function showFestList27(){
 const entries=galleryEntries27(),needle=gallerySearch27.trim().toLocaleLowerCase('th'),selected=selectedTheme27().label;
 const cards=entries.map((e,i)=>[e,i]).filter(([e])=>(!needle||(e.label+' '+e.title+' '+e.msg).toLocaleLowerCase('th').includes(needle))&&(galleryMonth27==='all'||(galleryMonth27==='local'?!e.date:e.date&&String(e.m)===galleryMonth27)));
 $('#festList27').innerHTML=cards.length?cards.map(([e,i])=>'<button class="fest-card27'+(e.label===selected?' selected27':'')+'" data-index="'+i+'">'+sceneMarkup27(e)+'<span class="fest-card-copy27"><b>'+esc(e.label)+'</b><small>'+esc(e.date?new Date(e.date).toLocaleDateString('th-TH',{timeZone:'UTC',month:'long',day:'numeric'}):e.note||'ใช้ได้ทุกวัน')+'</small>'+(e.label===selected?'<span class="fest-current27">กำลังแสดง</span>':'')+'</span></button>').join(''):'<p class="empty">ไม่พบธีมที่ค้นหา</p>';
 $('#festList27').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>chooseFestival27(entries[Number(b.dataset.index)].label)));
}
const priorRender27=render;
render=function(){
 priorRender27();paintFestival27();
 if(view==='festival27')festivalGallery27();
 if(['festival27','calendar','guide','caution','changelog'].includes(view))Array.from($('#nav').querySelectorAll('button')).find(b=>b.textContent.includes('ตั้งค่า'))?.classList.add('active');
 if(view==='home'||view==='settings'){for(const e of $('#app').querySelectorAll('p,span,b,.kicker'))if(!e.childElementCount&&e.textContent.includes('Smart Student V2.6.1'))e.textContent=e.textContent.replace('V2.6.1','V2.7');}
 document.body.dataset.view27=view;
};
const priorSettings27=settingsPage;
settingsPage=function(){
 priorSettings27();let p=Array.from($('#app').querySelectorAll('.panel')).find(x=>x.textContent.includes('การแสดงผล'));
 if(p){const labels=p.querySelectorAll('label');for(const label of labels){if(label.textContent.includes('เปลี่ยนธีมเทศกาลอัตโนมัติบนหน้าหลัก'))label.remove()}
 p.insertAdjacentHTML('beforeend','<button class="primary wide fest-settings27" onclick="go(\'festival27\')">เลือกธีมเทศกาลและประเพณี ›</button><p class="muted">ธีมปัจจุบัน: '+esc(selectedTheme27().label)+'</p>')}
};
const priorChange27=changelogPage;
changelogPage=function(){
 priorChange27();let a=$('#app');for(const el of a.querySelectorAll('.badge-good'))if(el.textContent==='เวอร์ชันนี้')el.textContent='เวอร์ชันก่อน';
 a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.7 — โลกแห่งเทศกาล</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>ธีมภาพประกอบ 3 มิติ แยกแบบฝึกหัดและติวสอบเข้าชัดเจน</li><li>ปฏิทินวันสำคัญไทยและสากล พร้อมตัวเลือกธีมประเพณีท้องถิ่น</li><li>เลือกธีมอัตโนมัติหรือกำหนดเอง รองรับโหมดมืด</li><li>คงคลังข้อสอบ โปรไฟล์ ประวัติและคะแนนเดิม</li></ul></div></details>');
 oneTopicAtATime(a,'.changelog-topic');
};
const priorCalendar27=calendarPage;
calendarPage=function(){
 priorCalendar27();
 const panel=$('#app .panel');if(panel){const head=panel.querySelector('h3');if(head)head.insertAdjacentHTML('afterend','<button class="primary wide" onclick="go(\'festival27\')">ดูภาพและเลือกธีมทั้งหมด ›</button>')}
 // Add educational details for new events without inventing historical claims.
 const rows=yearEvents(thaiToday().year).sort((a,b)=>a.date-b.date);
 $('#app').querySelectorAll('.calendar-topic .topic-content').forEach((node,i)=>{const event=rows[i];if(event&&!node.querySelector('.calendar-history'))node.insertAdjacentHTML('beforeend','<p>'+esc(event.msg)+'</p>')});
};
setInterval(()=>{if(view==='home'&&currentFest27?.label!==selectedTheme27().label)home();else if(currentFest27?.label!==selectedTheme27().label)paintFestival27()},60000);
