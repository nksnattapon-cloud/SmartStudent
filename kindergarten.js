"use strict";
// Preschool curriculum and visual activity mode. Existing exams and learner history stay compatible.
const kgAtlas={};
function kgRegister(file,cols,keys){keys.split(' ').forEach((key,i)=>kgAtlas[key]={file,cols,i})}
kgRegister('kg-art-a.png',6,'dog cat rabbit elephant cow pig chicken duck fish turtle butterfly bee apple banana orange grape watermelon mango strawberry pineapple cherry carrot sunflower tree pencil book toothbrush spoon umbrella backpack waterbottle hat shoes clock chair key');
kgRegister('kg-art-b.png',5,'car bus train airplane helicopter bicycle ambulance firetruck police taxi motorcycle truck sailboat rocket motorboat teddy ball house school hospital ear eye nose hand tooth');
kgRegister('kg-art-c.png',4,'wash brush sleep read eat drink tidy litter cross runroad playroad betweencars helmet seatbelt sidewalk busline');
const kgInfo={
 dog:'สุนัข',cat:'แมว',rabbit:'กระต่าย',elephant:'ช้าง',cow:'วัว',pig:'หมู',chicken:'ไก่',duck:'เป็ด',fish:'ปลา',turtle:'เต่า',butterfly:'ผีเสื้อ',bee:'ผึ้ง',apple:'แอปเปิล',banana:'กล้วย',orange:'ส้ม',grape:'องุ่น',watermelon:'แตงโม',mango:'มะม่วง',strawberry:'สตรอว์เบอร์รี',pineapple:'สับปะรด',cherry:'เชอร์รี',carrot:'แคร์รอต',sunflower:'ดอกทานตะวัน',tree:'ต้นไม้',pencil:'ดินสอ',book:'หนังสือ',toothbrush:'แปรงสีฟัน',spoon:'ช้อน',umbrella:'ร่ม',backpack:'กระเป๋านักเรียน',waterbottle:'ขวดน้ำ',hat:'หมวก',shoes:'รองเท้า',clock:'นาฬิกา',chair:'เก้าอี้',key:'กุญแจ',car:'รถยนต์',bus:'รถโดยสาร',train:'รถไฟ',airplane:'เครื่องบิน',helicopter:'เฮลิคอปเตอร์',bicycle:'จักรยาน',ambulance:'รถพยาบาล',firetruck:'รถดับเพลิง',police:'รถตำรวจ',taxi:'แท็กซี่',motorcycle:'รถจักรยานยนต์',truck:'รถบรรทุก',sailboat:'เรือใบ',rocket:'จรวด',motorboat:'เรือยนต์',teddy:'ตุ๊กตาหมี',ball:'ลูกบอล',house:'บ้าน',school:'โรงเรียน',hospital:'โรงพยาบาล',ear:'หู',eye:'ตา',nose:'จมูก',hand:'มือ',tooth:'ฟัน',wash:'ล้างมือด้วยสบู่',brush:'แปรงฟัน',sleep:'นอนหลับพักผ่อน',read:'อ่านหนังสือ',eat:'กินอาหาร',drink:'ดื่มน้ำ',tidy:'เก็บของเล่นเข้าที่',litter:'ทิ้งขยะลงถัง',cross:'จับมือผู้ใหญ่ข้ามทางม้าลายเมื่อปลอดภัย',runroad:'วิ่งข้ามถนนคนเดียว',playroad:'เล่นลูกบอลริมถนน',betweencars:'เดินระหว่างรถที่จอดอยู่',helmet:'สวมหมวกนิรภัย',seatbelt:'คาดเข็มขัดนิรภัยในรถ',sidewalk:'รอกับผู้ใหญ่บนทางเท้า',busline:'เข้าแถวรอรถโรงเรียน'};
const kgEmojiMap={
 '🐶':'dog','🐱':'cat','🐰':'rabbit','🐘':'elephant','🐮':'cow','🐷':'pig','🐔':'chicken','🦆':'duck','🐟':'fish','🐢':'turtle','🦋':'butterfly','🐝':'bee','🍎':'apple','🍌':'banana','🍊':'orange','🍇':'grape','🍉':'watermelon','🥭':'mango','🍓':'strawberry','🍍':'pineapple','🍒':'cherry','🥕':'carrot','🌻':'sunflower','🌳':'tree','✏️':'pencil','✏':'pencil','📚':'book','📖':'book','🪥':'toothbrush','🥄':'spoon','☂️':'umbrella','☂':'umbrella','🎒':'backpack','🧢':'hat','👟':'shoes','⏰':'clock','🪑':'chair','🔑':'key','🚗':'car','🚌':'bus','🚂':'train','✈️':'airplane','✈':'airplane','🚁':'helicopter','🚲':'bicycle','🚑':'ambulance','🚒':'firetruck','🚓':'police','🚕':'taxi','🏍️':'motorcycle','🏍':'motorcycle','🚚':'truck','⛵':'sailboat','🚀':'rocket','🚤':'motorboat','🧸':'teddy','⚽':'ball','🏠':'house','🏫':'school','🏥':'hospital','👂':'ear','👁️':'eye','👁':'eye','👃':'nose','✋':'hand','🦷':'tooth'};
const kgAnimals='dog cat rabbit elephant cow pig chicken duck fish turtle butterfly bee'.split(' '),kgFruits='apple banana orange grape watermelon mango strawberry pineapple cherry'.split(' '),kgObjects='pencil book toothbrush spoon umbrella backpack waterbottle hat shoes clock chair key teddy ball'.split(' '),kgVehicles='car bus train airplane helicopter bicycle ambulance firetruck police taxi motorcycle truck sailboat rocket motorboat'.split(' '),kgBody='ear eye nose hand tooth'.split(' '),kgPlaces=['house','school','hospital'],kgActions='wash brush sleep read eat drink tidy litter cross runroad playroad betweencars helmet seatbelt sidewalk busline'.split(' ');

const kgExtraRows285=[["horse","ม้า","horse","马","🐴"],["sheep","แกะ","sheep","羊","🐑"],["monkey","ลิง","monkey","猴子","🐵"],["lion","สิงโต","lion","狮子","🦁"],["tiger","เสือ","tiger","老虎","🐯"],["giraffe","ยีราฟ","giraffe","长颈鹿","🦒"],["frog","กบ","frog","青蛙","🐸"],["penguin","เพนกวิน","penguin","企鹅","🐧"],["panda","แพนด้า","panda","熊猫","🐼"],["crocodile","จระเข้","crocodile","鳄鱼","🐊"],["zebra","ม้าลาย","zebra","斑马","🦓"],["dolphin","โลมา","dolphin","海豚","🐬"],["pear","ลูกแพร์","pear","梨","🍐"],["kiwi","กีวี","kiwi","猕猴桃","🥝"],["peach","ลูกพีช","peach","桃子","🍑"],["dragonfruit","แก้วมังกร","dragon fruit","火龙果",""],["papaya","มะละกอ","papaya","木瓜",""],["mangosteen","มังคุด","mangosteen","山竹",""],["rambutan","เงาะ","rambutan","红毛丹",""],["coconut","มะพร้าว","coconut","椰子","🥥"],["guava","ฝรั่ง","guava","番石榴",""],["corn","ข้าวโพด","corn","玉米","🌽"],["pumpkin","ฟักทอง","pumpkin","南瓜","🎃"],["broccoli","บรอกโคลี","broccoli","西兰花","🥦"],["cabbage","กะหล่ำปลี","cabbage","卷心菜",""],["scissors","กรรไกร","scissors","剪刀","✂️"],["telephone","โทรศัพท์","telephone","电话","☎️"],["plate","จาน","plate","盘子","🍽️"],["broom","ไม้กวาด","broom","扫帚","🧹"],["gloves","ถุงมือ","gloves","手套","🧤"],["socks","ถุงเท้า","socks","袜子","🧦"],["cup","แก้วน้ำมีหูจับ","cup","杯子","☕"],["fork","ส้อม","fork","叉子",""],["bowl","ชาม","bowl","碗","🥣"],["comb","หวี","comb","梳子",""],["bed","เตียง","bed","床","🛏️"],["lamp","โคมไฟ","lamp","台灯",""],["glasses","แว่นตา","glasses","眼镜","👓"],["eraser","ยางลบ","eraser","橡皮",""],["ruler","ไม้บรรทัด","ruler","尺子","📏"],["notebook","สมุด","notebook","笔记本","📓"],["paintbrush","พู่กัน","paintbrush","画笔","🖌️"],["kite","ว่าว","kite","风筝","🪁"],["drum","กลอง","drum","鼓","🥁"],["whistle","นกหวีด","whistle","哨子",""],["tractor","รถแทรกเตอร์","tractor","拖拉机","🚜"],["scooter","สกูตเตอร์ใช้เท้าไถ","kick scooter","滑板车","🛴"],["van","รถตู้","van","面包车","🚐"],["pickup","รถกระบะ","pickup truck","皮卡","🛻"],["bulldozer","รถตีนตะขาบดันดิน","bulldozer","推土机",""]];
kgRegister('kg-art-d285.webp',5,'horse sheep monkey lion tiger giraffe frog penguin panda crocodile zebra dolphin pear kiwi peach dragonfruit papaya mangosteen rambutan coconut guava corn pumpkin broccoli cabbage');
kgRegister('kg-art-e285.webp',5,'scissors telephone plate broom gloves socks cup fork bowl comb bed lamp glasses eraser ruler notebook paintbrush kite drum whistle tractor scooter van pickup bulldozer');
for(const [key,th,en,zh,icon] of kgExtraRows285){kgInfo[key]=th;if(icon)kgEmojiMap[icon]=key;}
kgAnimals.push("horse","sheep","monkey","lion","tiger","giraffe","frog","penguin","panda","crocodile","zebra","dolphin");
kgFruits.push("pear","kiwi","peach","dragonfruit","papaya","mangosteen","rambutan","coconut","guava");
const kgVegetables285=["carrot","corn","pumpkin","broccoli","cabbage"];
kgObjects.push("scissors","telephone","plate","broom","gloves","socks","cup","fork","bowl","comb","bed","lamp","glasses","eraser","ruler","notebook","paintbrush","kite","drum","whistle");
kgVehicles.push("tractor","scooter","van","pickup","bulldozer");
const kgDays=['จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์','อาทิตย์'],kgMonths=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const kgColors=[['red','สีแดง','#f04d56'],['blue','สีน้ำเงิน','#3d79dd'],['green','สีเขียว','#58b85d'],['yellow','สีเหลือง','#ffc928'],['orange','สีส้ม','#ff9634'],['purple','สีม่วง','#9c72d8'],['white','สีขาว','#fff9eb'],['black','สีดำ','#3a3b46'],['brown','สีน้ำตาล','#a66e45'],['pink','สีชมพู','#ee91ba'],['gray','สีเทา','#a4a5ae'],['sky','สีฟ้า','#75c9ed']];
const kgShapes=[['circle','วงกลม'],['triangle','สามเหลี่ยม'],['square','สี่เหลี่ยมจัตุรัส'],['rectangle','สี่เหลี่ยมผืนผ้า'],['oval','วงรี'],['star','ดาว'],['heart','หัวใจ'],['diamond','สี่เหลี่ยมข้าวหลามตัด'],['pentagon','ห้าเหลี่ยม'],['hexagon','หกเหลี่ยม'],['semicircle','ครึ่งวงกลม'],['sphere','ทรงกลม'],['cube','ลูกบาศก์'],['cone','ทรงกรวย'],['cylinder','ทรงกระบอก']];
const kgTok=k=>'@'+k;
function kgLabel(v){if(typeof v!=='string')return String(v);if(v[0]==='@'){let k=v.slice(1);if(kgInfo[k])return kgInfo[k];if(k.startsWith('day-'))return 'วัน'+kgDays[+k.slice(4)];if(k.startsWith('month-'))return 'เดือน'+kgMonths[+k.slice(6)];if(k.startsWith('color-'))return kgColors.find(c=>c[0]===k.slice(6))?.[1]||'สี';if(k.startsWith('shape-'))return kgShapes.find(c=>c[0]===k.split('-')[1])?.[1]||'รูปร่าง';if(k.startsWith('light-'))return 'ไฟ'+({red:'แดง',yellow:'เหลือง',green:'เขียว'}[k.slice(6)]||'');if(k==='sun')return 'กลางวัน';if(k==='moon')return 'กลางคืน'}
 return kgInfo[kgEmojiMap[v]]||v;}
function kgLabelAll(s){return String(s).replace(/@[a-z0-9-]+/g,m=>kgLabel(m))}
function kgArt(v){
 const key=v.startsWith('@')?v.slice(1):kgEmojiMap[v];
 if(kgAtlas[key]){let a=kgAtlas[key],x=a.i%a.cols,y=Math.floor(a.i/a.cols),crop=a.file==='kg-art-a.png'?.88:1,inset=(1-crop)/2,scale=a.cols/crop*100;return '<span class="kg-art" role="img" aria-label="'+esc(kgLabel('@'+key))+'" style="background-image:url('+a.file+');background-size:'+scale+'% '+scale+'%;background-position:'+(x+inset)/(a.cols-crop)*100+'% '+(y+inset)/(a.cols-crop)*100+'%"></span>'}
 if(key?.startsWith('day-')||key?.startsWith('month-')){let month=key.startsWith('month-'),i=+key.split('-')[1];return '<span class="kg-calendar" role="img" aria-label="'+esc(kgLabel(v))+'"><i></i><strong>'+esc(month?kgMonths[i]:kgDays[i])+'</strong><small>'+(month?i+1:'วัน')+'</small></span>'}
 if(key?.startsWith('color-')||key?.startsWith('shape-')){let bits=key.split('-'),color=kgColors.find(c=>c[0]===(bits[0]==='color'?bits[1]:bits[2]))||kgColors[0],shape=bits[0]==='color'?'circle':bits[1];return '<span class="kg-shape-wrap" role="img" aria-label="'+esc(kgLabel(v))+'"><span class="kg-shape kg-'+esc(shape)+'" style="--clay:'+color[2]+'"><i></i><b></b><em></em></span></span>'}
 if(key?.startsWith('light-'))return '<span class="kg-trafficlight" role="img" aria-label="'+esc(kgLabel(v))+'">'+['red','yellow','green'].map(c=>'<i class="'+c+(key==='light-'+c?' lit':'')+'"></i>').join('')+'</span>';
 if(key==='sun'||key==='moon')return '<span class="kg-sky kg-'+key+'" role="img" aria-label="'+esc(kgLabel(v))+'"><i></i></span>';
 return null;
}
const kgOldIll=ill22,kgOldParts=visualParts22,kgOldChoice=choiceVisual22;
ill22=function(g){return String(g).startsWith('@')||grades.indexOf(view==='review'?result?.grade:view==='exam'?exam?.grade:grade)<3?kgArt(String(g))||kgOldIll(g):kgOldIll(g)};
visualParts22=function(s){let st=String(s||''),matches=st.match(/@[a-z0-9-]+/g);if(matches?.length){let label=st.replace(/@[a-z0-9-]+/g,'').trim();return {icons:matches,label,pure:!label}}return kgOldParts(s)};
choiceVisual22=function(s){let p=visualParts22(s);if(!p.icons.length)return '<span>'+esc(s)+'</span>';return '<span class="v22-visual '+(p.icons.length>2?'many':'')+'">'+p.icons.map(ill22).join('')+'</span>'+(p.label?'<span class="v22-label">'+esc(p.label)+'</span>':'')};
const kgOldSpeakOption=speakOption;
speakOption=function(i,j){let q=exam?.qs[i],o=q?.options[j];if(q?.kgConcept){let p=visualParts22(o),spoken=p.icons.length>1?'จำนวน '+p.icons.length+' ภาพ':kgLabelAll(o);speak(spoken,q.optionLang||'th-TH','qstatus'+i);return}kgOldSpeakOption(i,j)};
const kgOldSpeakMatch=speakMatch;
speakMatch=function(i,j){let q=exam?.qs[i],o=q?.right[j];if(q?.kgConcept&&typeof o==='string'){speak(kgLabelAll(o),q.optionLang||'th-TH','qstatus'+i);return}kgOldSpeakMatch(i,j)};
const kgOldSpeakQuestion=speakQuestion;
speakQuestion=function(i){let q=exam?.qs[i];if(q?.kgConcept){let line=q.question.split('\n')[0];speak(q.spokenPrompt||line,'th-TH','qstatus'+i,q.cue?()=>{if(view==='exam'&&exam?.qs[i]===q)speak(q.cue,q.cueLang||'th-TH','qstatus'+i)}:null);return}kgOldSpeakQuestion(i)};
const kgOldReviewAnswer=reviewAnswer;
reviewAnswer=function(q,a){let h=kgOldReviewAnswer(q,a);if(q.kgConcept&&q.kind!=='match'){const raw='<b>'+esc(q.options[q.answer])+'</b>';h=h.replace(raw,'<b>'+esc(kgLabelAll(q.options[q.answer]))+'</b>')}return h};
const kgPracticePage=practicePage;
practicePage=function(){kgPracticePage();if(view!=='practice'||grades.indexOf(grade)>=3)return;let q=speakingPractice?.items[speakingPractice.index],el=document.querySelector('.practice-picture');if(el&&q?.icon){let h=kgArt(q.icon);if(h)el.innerHTML=h}};
const kgOldReadingPool=readingPool;
readingPool=function(gi,d,lang){
 if(gi>=3)return kgOldReadingPool(gi,d,lang);
 let ix=lang==='จีน'?3:lang==='อังกฤษ'?2:1,code=langCodes[lang]||'th-TH';
 let words=kgLangRows.filter(r=>r[ix]&&kgAtlas[r[0]]).map(r=>({kind:'read',question:'ฝึกพูดตาม',options:[r[ix],'','',''],answer:0,readText:r[ix],meaning:r[1],pron:lang==='จีน'?(vocab(lang,gi).find(v=>v.text===r[ix])?.pron||''):'',icon:kgTok(r[0]),lang:code,topic:lang,source:'คำศัพท์ฝึกพูดตาม',explain:r[1]}));
 if(d===0&&lang!=='จีน')return kgOldReadingPool(gi,d,lang).filter(q=>!q.icon&&q.readText.length===1).concat(words);
 return words;
};
const kgOldQuestionId=questionID;
questionID=function(q){return q.kgConcept?'kg23|'+q.kgConcept:kgOldQuestionId(q)};
function kgBuilder(gi,d,topic){
 const out=[],n=gi===2?4:3,sz=gi===0?2:gi===2&&d===2?4:3,ids=new Set();
 function add(format,concept,question,correct,wrong,explain,extra={}){
  const code=topic+'|'+concept;if(ids.has(code))return;
  const ans=String(correct),choices=[ans,...shuffle([...new Set(wrong.map(String).filter(x=>x!==ans))]).slice(0,extra.binary?1:n-1)];if(choices.length<2||(!extra.binary&&choices.length<3))return;
  ids.add(code);out.push({question,options:choices,answer:0,explain,topic,kgConcept:code,family:format,kgTarget:extra.target||kgLabelAll(ans),source:'แบบฝึกปฐมวัยที่จัดทำขึ้นใหม่',pic:true,...extra})
 }
 function match(concept,pairs,prompt='จับคู่ภาพที่เหมือนกัน',family='match'){
  if(pairs.length<2)return;const code=topic+'|match|'+pairs.map(r=>String(r[0])+'='+r[1]).sort().join('|');if(ids.has(code)||new Set(pairs.map(r=>r[0])).size!==pairs.length||new Set(pairs.map(r=>r[1])).size!==pairs.length)return;ids.add(code);let q=mkMatch(pairs,topic,prompt);
  out.push({...q,kgConcept:code,family,kgTarget:pairs.map(r=>kgLabelAll(r[0])).join('|'),explain:pairs.map(r=>kgLabelAll(r[0])+' ตรงกับ '+kgLabelAll(r[1])).join('\n')})
 }
 const picture=(k,list)=>list.filter(a=>a!==k).map(kgTok);
 function objects(keys,opts={}){
  const available=keys.filter(k=>kgInfo[k]);
  for(const k of available){
   const name=kgInfo[k],wrong=available.filter(x=>x!==k);
   add('recognize','find|'+k,'ภาพใดคือ'+name+'?',kgTok(k),picture(k,available),'ภาพนี้คือ '+name,{target:k});
   if(gi>0||d>0)add('name','name|'+k,'ภาพนี้เรียกว่าอะไร?\n'+kgTok(k),name,wrong.map(x=>kgInfo[x]),'ภาพคือ '+name,{target:k});
  }
  for(let j=0;j<60;j++){let rs=shuffle(available).slice(0,sz);
   match('same',rs.map(k=>[kgTok(k),kgTok(k)]),'จับคู่ภาพที่เหมือนกัน','match-picture');
   if(gi>0)match('words',rs.map(k=>[kgTok(k),kgInfo[k]]),'จับคู่ภาพกับชื่อ','match-name');
  }
 }
 function scene(concept,prompt,good,bad,reason,format='situation'){add(format,concept,prompt,kgTok(good),bad.map(kgTok),reason,{target:good})}
 function yes(concept,prompt,good,why,visual){add('judge',concept,prompt+(visual?'\n'+kgTok(visual):''),good?'ทำได้':'ไม่ควรทำ',[good?'ไม่ควรทำ':'ทำได้'],why,{binary:true,target:concept})}
 function number(format,concept,prompt,answer,why,cap){add(format,concept,prompt,String(answer),Array.from({length:cap+1},(_,i)=>String(i)),why,{target:'เลข '+answer,numeric:true})}
 return {out,add,match,picture,objects,scene,yes,number,sz,n}
}
const kgUses={
 pencil:'ใช้เขียนหรือวาดรูป',book:'ใช้อ่านหรือดูภาพ',toothbrush:'ใช้แปรงฟัน',spoon:'ใช้ตักอาหาร',umbrella:'ใช้กันฝน',backpack:'ใช้ใส่อุปกรณ์ไปโรงเรียน',waterbottle:'ใช้ใส่น้ำดื่ม',hat:'ใช้สวมศีรษะ',shoes:'ใช้สวมเท้า',clock:'ใช้ดูเวลา',chair:'ใช้สำหรับนั่ง',key:'ใช้ไขกุญแจ',teddy:'เป็นตุ๊กตาไว้กอด',ball:'ใช้เล่นกลิ้งหรือเตะ',ear:'ใช้ฟังเสียง',eye:'ใช้มองเห็น',nose:'ใช้ดมกลิ่น',hand:'ใช้หยิบจับสิ่งของ',tooth:'ใช้กัดและบดอาหาร',house:'ที่พักอาศัยของครอบครัว',school:'สถานที่ไปเรียนกับคุณครู',hospital:'สถานที่ที่มีบุคลากรดูแลผู้ป่วย',car:'นั่งเดินทางกับครอบครัว',bus:'รับส่งผู้โดยสารหลายคน',train:'วิ่งไปตามราง',airplane:'มีปีกบินบนท้องฟ้า',helicopter:'มีใบพัดด้านบนและบินขึ้นได้',bicycle:'มีสองล้อและใช้เท้าถีบ',ambulance:'รับส่งผู้ป่วย',firetruck:'ใช้ช่วยดับไฟ',police:'ตำรวจใช้เดินทางปฏิบัติหน้าที่',taxi:'รถรับส่งผู้โดยสารคิดค่าโดยสาร',motorcycle:'ยานพาหนะสองล้อใช้เครื่องยนต์',truck:'ใช้บรรทุกสินค้า',sailboat:'แล่นในน้ำโดยใช้ใบเรือ',rocket:'เดินทางขึ้นสู่อวกาศ',motorboat:'แล่นในน้ำโดยใช้เครื่องยนต์'};
Object.assign(kgUses,{"scissors":"ใช้ตัดกระดาษ","telephone":"ใช้โทรคุยกับคนที่อยู่ไกล","broom":"ใช้กวาดพื้น","comb":"ใช้หวีผม","bed":"ใช้สำหรับนอน","lamp":"ใช้ให้แสงสว่างบนโต๊ะ","glasses":"ใช้ช่วยให้มองเห็นชัดเจน","eraser":"ใช้ลบรอยดินสอ","ruler":"ใช้วัดความยาวและขีดเส้นตรง","paintbrush":"ใช้ระบายสีน้ำ","kite":"ของเล่นที่ลอยบนฟ้าเมื่อมีลมและมีเชือก","drum":"ใช้ตีให้เกิดเสียงดนตรี","whistle":"ใช้เป่าให้เกิดเสียงสัญญาณ","tractor":"ใช้ลากเครื่องมือทำไร่ไถนา","scooter":"มีล้อเล็กและใช้เท้าไถพื้นให้เคลื่อนที่","van":"รถลักษณะทรงตู้มีที่นั่งหลายแถว","pickup":"มีพื้นที่กระบะเปิดโล่งด้านหลัง","bulldozer":"มีแผ่นดันดินขนาดใหญ่ด้านหน้า"});
const kgWords=Object.entries(kgEmojiMap).map(([icon,key])=>{let row=pictures.find(r=>r.icon===icon);return row?[key,row.th,row.en,row.zh]:null}).filter(Boolean);
const kgLangRows=[...new Map([...kgWords,...kgExtraRows285.map(r=>r.slice(0,4))].map(x=>[x[0],x])).values()];
const kgInitials={dog:'ส',cat:'ม',rabbit:'ก',elephant:'ช',cow:'ว',pig:'ห',chicken:'ก',duck:'ป',fish:'ป',turtle:'ต',butterfly:'ผ',bee:'ผ',apple:'อ',banana:'ก',orange:'ส',grape:'อ',watermelon:'ต',mango:'ม',strawberry:'ส',pineapple:'ส',cherry:'ช',carrot:'ค',sunflower:'ด',tree:'ต',pencil:'ด',book:'ห',toothbrush:'ป',spoon:'ช',umbrella:'ร',backpack:'ก',hat:'ห',shoes:'ร',clock:'น',chair:'ก',key:'ก',car:'ร',bus:'ร',train:'ร',airplane:'ค',bicycle:'จ',ambulance:'ร',firetruck:'ร',taxi:'ท',rocket:'จ',teddy:'ต',ball:'ล',house:'บ',school:'ร',hospital:'ร',ear:'ห',eye:'ต',nose:'จ',hand:'ม',tooth:'ฟ'};
function kgLanguage(b,s,gi,d){
 let ix=s==='eng'?2:s==='chinese'?3:1,words=kgLangRows.filter(r=>r[ix]&&kgAtlas[r[0]]),lang=s==='eng'?'en-US':s==='chinese'?'zh-CN':'th-TH';
 for(let row of words){
  let [key,th]=row,val=row[ix],others=words.filter(r=>r[0]!==key&&r[ix]!==val);
  b.add('vocab-picture','word|'+key,s==='thai'?'ภาพใดคือ'+th+'?':'ภาพใดตรงกับคำว่า '+val+'?',kgTok(key),others.map(r=>kgTok(r[0])),val+' หมายถึง '+th,{target:key,cue:s==='thai'?null:val,cueLang:lang,spokenPrompt:s==='thai'?null:'ฟังคำศัพท์แล้วเลือกภาพ'});
  if(gi>0||d>0)b.add('vocab-name','name|'+key,'ภาพนี้ตรงกับคำใด?\n'+kgTok(key),val,others.map(r=>r[ix]),'ภาพ '+th+' คือ '+val,{target:key,optionLang:lang});
  if(s==='thai'&&kgInitials[key]){
   let initial=kgInitials[key],peers=words.filter(r=>kgInitials[r[0]]&&kgInitials[r[0]]!==initial);
   b.add('letter','initial|'+initial,'ภาพใดมีพยัญชนะต้น '+initial+'?',kgTok(key),peers.map(r=>kgTok(r[0])),th+' มีพยัญชนะต้น '+initial,{target:'letter-'+initial})
  }
 }
 for(let i=0;i<60;i++){let p=shuffle(words).slice(0,b.sz);b.match('words',p.map(r=>[kgTok(r[0]),gi===0?kgTok(r[0]):r[ix]]),gi===0?'จับคู่ภาพเหมือนกัน':'จับคู่ภาพกับคำศัพท์','match');}
 if(s==='eng')for(let c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){b.add('letter','matchletter|'+c,'ตัวอักษรเล็กของ '+c+' คือข้อใด?',c.toLowerCase(),Array.from('abcdefghijklmnopqrstuvwxyz'),c+' เขียนเป็นตัวพิมพ์เล็ก '+c.toLowerCase(),{target:c,optionLang:'en-US'})}
 if(s==='thai')for(let [k,name] of Object.entries(thaiLetterNames)){b.add('letter-name','letter-name|'+k,'ตัวอักษร '+k+' ชื่อว่าอะไร?',name,Object.values(thaiLetterNames).filter(x=>x!==name),k+' อ่านว่า '+name,{target:k})}
}
const kgHabitData=[
 ['wash','ก่อนกินข้าวควรทำอะไร?','ล้างมือช่วยลดสิ่งสกปรกก่อนกินอาหาร'],['brush','ก่อนเข้านอนควรดูแลฟันอย่างไร?','แปรงฟันช่วยทำความสะอาดฟัน'],['sleep','เมื่อถึงเวลานอนควรทำอะไร?','พักผ่อนให้เพียงพอ'],['read','ภาพใดเป็นกิจกรรมอ่านนิทาน?','อ่านหนังสือเป็นกิจกรรมเรียนรู้'],['eat','เมื่อถึงเวลาอาหารควรทำอะไร?','กินอาหารที่หลากหลายให้เหมาะสม'],['drink','เมื่อกระหายน้ำควรทำอะไร?','ดื่มน้ำสะอาด'],['tidy','เมื่อเล่นของเล่นเสร็จควรทำอย่างไร?','เก็บเข้าที่ให้เรียบร้อย'],['litter','เมื่อมีขยะควรทำอย่างไร?','ทิ้งลงถังขยะ'],
 ['wash','กลับจากเล่นดินควรทำอะไรกับมือ?','ล้างมือให้สะอาด'],['brush','ภาพใดกำลังทำความสะอาดฟัน?','ใช้แปรงสีฟันเพื่อทำความสะอาดฟัน'],['drink','ภาพใดแสดงการดื่มน้ำสะอาด?','ดื่มน้ำเมื่อกระหาย'],['tidy','ภาพใดแสดงความรับผิดชอบต่อของเล่น?','เก็บของหลังเล่น'],['litter','ภาพใดช่วยให้บริเวณโรงเรียนสะอาด?','ขยะควรทิ้งลงถัง'],['sleep','ภาพใดเป็นการพักผ่อนตอนกลางคืน?','เด็กควรนอนพักให้เพียงพอ']];
const kgLifeJudges=[
 ['แบ่งของเล่นให้เพื่อนเมื่อเพื่อนอยากเล่นด้วย','ทำได้','แบ่งปันและผลัดกันเล่น'],['พูดขอบคุณเมื่อมีคนช่วยเรา','ทำได้','คำขอบคุณแสดงความสุภาพ'],['แกล้งผลักเพื่อน','ไม่ควรทำ','อาจทำให้เพื่อนเจ็บหรือเสียใจ'],['หยิบของของเพื่อนโดยไม่ขอ','ไม่ควรทำ','ควรขออนุญาตก่อน'],['พูดขอโทษเมื่อทำเพื่อนเสียใจ','ทำได้','ขอโทษและปรับปรุงพฤติกรรม'],['บอกคุณครูเมื่อรู้สึกไม่สบาย','ทำได้','ผู้ใหญ่จะช่วยดูแล'],['แตะปลั๊กไฟเพื่อเล่น','ไม่ควรทำ','ควรอยู่ห่างจากปลั๊กไฟและให้ผู้ใหญ่ดูแล'],['เล่นของมีคมคนเดียว','ไม่ควรทำ','ของมีคมอาจบาดมือ'],['บอกผู้ใหญ่เมื่อพบของที่ไม่รู้จัก','ทำได้','ผู้ใหญ่ช่วยตรวจความปลอดภัย'],['รับของจากคนแปลกหน้าแล้วเดินตามไป','ไม่ควรทำ','อยู่กับผู้ดูแลและขออนุญาตก่อน'],['ขอความช่วยเหลือจากครูเมื่อทำของหาย','ทำได้','คุณครูช่วยหาได้'],['ต่อแถวรอคิวอย่างสุภาพ','ทำได้','ผลัดกันและไม่แซงคิว'],['ใช้คำพูดสุภาพกับเพื่อน','ทำได้','ทำให้เราอยู่ด้วยกันอย่างมีความสุข'],['ปิดก๊อกน้ำเมื่อใช้เสร็จ','ทำได้','ช่วยประหยัดน้ำ'],['บอกผู้ใหญ่เมื่อมีคนทำให้เราไม่สบายใจ','ทำได้','ผู้ใหญ่ที่ไว้ใจช่วยคุ้มครองได้'],['ปีนขึ้นหน้าต่างเพื่อเล่น','ไม่ควรทำ','เสี่ยงตกจากที่สูง'],['กินอาหารที่ตกพื้นโดยไม่ถามผู้ใหญ่','ไม่ควรทำ','อาหารอาจสกปรก'],['เล่นกับสัตว์ที่ไม่รู้จักตามลำพัง','ไม่ควรทำ','ควรให้ผู้ใหญ่ดูแล'],['ไอจามใส่หน้าเพื่อน','ไม่ควรทำ','ควรปิดปากและจมูกด้วยข้อพับแขน'],['ช่วยเก็บอุปกรณ์หลังทำกิจกรรม','ทำได้','ช่วยให้ห้องเรียนเป็นระเบียบ']];
const kgTrafficData=[
 ['cross','ภาพใดเป็นวิธีข้ามถนนที่เหมาะสม?','จับมือผู้ใหญ่ ใช้ทางม้าลาย และข้ามเมื่อรถหยุดและปลอดภัย'],
 ['sidewalk','ระหว่างรอข้ามถนนควรอยู่ตรงไหน?','ยืนกับผู้ใหญ่บนทางเท้า ไม่ลงไปในถนน'],
 ['helmet','ก่อนขี่จักรยานควรสวมอะไร?','สวมหมวกนิรภัยให้พอดีและให้ผู้ใหญ่ดูแล'],
 ['seatbelt','ภาพใดแสดงการคาดเข็มขัดนิรภัย?','นั่งในที่นั่งนิรภัยที่เหมาะกับวัยและคาดสายรัดให้ถูกต้องโดยผู้ใหญ่ช่วย'],
 ['busline','ภาพใดแสดงการรอรถโรงเรียนอย่างเหมาะสม?','เข้าแถวบนทางเท้าและรอครูหรือผู้ดูแล']];
const kgTrafficJudges=[
 ['จับมือผู้ใหญ่ก่อนข้ามถนน',true,'เด็กเล็กควรอยู่กับผู้ใหญ่','cross'],
 ['วิ่งข้ามถนนคนเดียว',false,'รอผู้ใหญ่และข้ามเมื่อปลอดภัย','runroad'],
 ['เล่นลูกบอลริมถนน',false,'เล่นในพื้นที่ที่ปลอดจากรถ','playroad'],
 ['เดินออกจากระหว่างรถที่จอดอยู่เพื่อข้ามถนน',false,'คนขับอาจมองไม่เห็นเด็ก','betweencars'],
 ['รอรถบนทางเท้ากับผู้ใหญ่',true,'ไม่ยืนในช่องทางรถ','sidewalk'],
 ['เข้าแถวรอรถโรงเรียน',true,'รอให้รถหยุดสนิทแล้วขึ้นตามผู้ดูแล','busline'],
 ['ยื่นมือออกนอกหน้าต่างรถ',false,'ให้อวัยวะอยู่ภายในรถ'],
 ['เปิดประตูรถเองขณะรถยังเคลื่อนที่',false,'ให้ผู้ใหญ่ช่วยเมื่อรถจอดสนิท'],
 ['เดินข้ามเมื่อสัญญาณคนเดินเป็นรูปคนสีแดง',false,'หยุดรอสัญญาณและผู้ใหญ่'],
 ['ข้ามทันทีเมื่อเห็นไฟเขียวโดยไม่มองรถ',false,'ต้องแน่ใจก่อนว่ารถหยุดและปลอดภัย'],
 ['เมื่อเห็นลูกบอลกลิ้งลงถนน วิ่งไปเก็บทันที',false,'บอกผู้ใหญ่ให้ช่วย ไม่วิ่งลงถนน'],
 ['หยุดที่ขอบทางเท้าก่อนมองรถ',true,'หยุดเพื่อดูว่าปลอดภัยก่อนข้าม'],
 ['มองทั้งสองด้านก่อนข้ามพร้อมผู้ใหญ่',true,'ตรวจว่ารถจากทุกทิศทางปลอดภัย'],
 ['เดินตามผู้ใหญ่บนทางม้าลาย ไม่วิ่ง',true,'คอยสังเกตรถและเดินข้ามอย่างระมัดระวัง'],
 ['เล่นซ่อนแอบหลังรถที่จอดอยู่',false,'ผู้ขับรถอาจไม่เห็นเด็ก'],
 ['ยืนใกล้ล้อรถโดยสารเพื่อรอเพื่อน',false,'รอในที่ปลอดภัยห่างจากรถ'],
 ['รอให้รถโรงเรียนจอดสนิทก่อนขึ้น',true,'ขึ้นตามคำแนะนำของผู้ดูแล'],
 ['ผลักเพื่อนตอนขึ้นรถโรงเรียน',false,'รอคิวและขึ้นลงทีละคน'],
 ['วิ่งไปข้างหน้ารถโรงเรียนทันทีหลังลงรถ',false,'รอให้ผู้ดูแลพาไปจุดปลอดภัย'],
 ['นั่งอยู่กับที่ขณะรถโรงเรียนกำลังวิ่ง',true,'ไม่เดินเล่นในรถที่กำลังเคลื่อนที่'],
 ['สวมหมวกนิรภัยขนาดเหมาะสมเมื่อซ้อนรถจักรยานยนต์',true,'ผู้ใหญ่ต้องตรวจให้สวมและรัดถูกต้อง','helmet'],
 ['เล่นสวิตช์ประตูรถขณะเดินทาง',false,'ไม่เล่นอุปกรณ์ควบคุมรถ'],
 ['ยืนบนเบาะรถยนต์ขณะรถกำลังวิ่ง',false,'นั่งในที่นั่งที่เหมาะกับวัยและใช้สายรัด'],
 ['เดินบนทางเท้าด้านในกับผู้ใหญ่',true,'อยู่ห่างจากรถที่วิ่งบนถนน'],
 ['เดินข้ามถนนขณะก้มดูของเล่น',false,'ต้องมองทางและรถอยู่เสมอ'],
 ['วิ่งตามรถที่กำลังออกจากป้าย',false,'รอผู้ใหญ่ในจุดปลอดภัย'],
 ['เล่นจักรยานกลางถนนโดยลำพัง',false,'ใช้พื้นที่ปลอดรถโดยมีผู้ใหญ่ดูแล'],
 ['เมื่อหลงทางใกล้ถนนควรหยุดในที่ปลอดภัยแล้วขอความช่วยเหลือจากเจ้าหน้าที่',true,'ไม่เดินข้ามถนนเพื่อหาผู้ปกครองเอง'],
 ['ยืนรอรถห่างจากขอบถนน',true,'เว้นระยะจากรถขณะรอ'],
 ['เล่นโทรศัพท์ระหว่างข้ามถนน',false,'ให้ความสนใจกับการเดินและรถ'],
 ['รถหยุดที่ทางม้าลายแล้ว เด็กควรตรวจรถอีกด้านพร้อมผู้ใหญ่',true,'อาจมีรถจากช่องทางอื่น จึงต้องตรวจทั้งสองด้าน'],
 ['เมื่อผู้ใหญ่บอกให้หยุดก่อนข้ามถนน ควรหยุดตาม',true,'ฟังผู้ดูแลเพื่อความปลอดภัย']];
function kgHealth(b,traffic,gi,d){
 if(traffic){
  for(const [key,prompt,why] of kgTrafficData)b.scene('scene|'+key,prompt,key,(key==='cross'?['runroad','playroad','betweencars']:kgActions.filter(x=>x!==key)),why);
  for(let [i,r] of kgTrafficJudges.entries())b.yes('traffic-rule|'+i,r[0],r[1],r[2],r[3]);
  for(const [c,t] of [['red','หยุดรถ'],['yellow','เตรียมหยุดหากหยุดได้อย่างปลอดภัย'],['green','รถไปได้เมื่อทางปลอดภัย']]){
   b.add('signal','signal|'+c,'ไฟนี้บอกให้ผู้ขับรถทำอะไร?\n@light-'+c,t,['หยุดรถ','เตรียมหยุดหากหยุดได้อย่างปลอดภัย','รถไปได้เมื่อทางปลอดภัย'],'สัญญาณไฟสี'+({red:'แดง',yellow:'เหลือง',green:'เขียว'}[c])+' หมายถึง '+t,{binary:gi===0,target:c});
   b.add('signal','signal-picture|'+c,'ไฟสีใดตรงกับคำแนะนำ: '+t+'?','@light-'+c,['@light-red','@light-yellow','@light-green'],'ไฟจราจรสำหรับรถ: '+t,{binary:gi===0,target:c});
  }
  for(let z=0;z<15;z++){let p=shuffle(kgTrafficData).slice(0,Math.min(b.sz,3));b.match('traffic',p.map(r=>[kgTok(r[0]),gi===0?kgTok(r[0]):kgInfo[r[0]]]),gi===0?'จับคู่ภาพที่เหมือนกัน':'จับคู่ภาพกับการปฏิบัติที่ปลอดภัย','match');}
 }else{
  for(let [i,[key,prompt,why]] of kgHabitData.entries())b.scene('habit|'+i,prompt,key,kgActions.slice(0,8).filter(x=>x!==key),why);
  for(let [i,[prompt,yes,why]] of kgLifeJudges.entries())b.yes('life|'+i,prompt,yes==='ทำได้',why);
  for(let z=0;z<24;z++){let p=shuffle(kgActions.slice(0,8)).slice(0,b.sz);b.match('life',p.map(k=>[kgTok(k),gi===0?kgTok(k):kgInfo[k]]),'จับคู่ภาพกิจวัตร','match')}
 }
}
function kgCalendarPool(b,gi,d){
 let days=kgDays.map((x,i)=>['วัน'+x,'@day-'+i]),months=kgMonths.map((x,i)=>[x,'@month-'+i]);
 for(let i=0;i<7;i++){
   let next=(i+1)%7,prev=(i+6)%7;
   b.add('day-next','day-next|'+i,'วันใดถัดจากวัน'+kgDays[i]+'?\n@day-'+i,days[next][1],days.map(r=>r[1]),'ถัดจากวัน'+kgDays[i]+' คือวัน'+kgDays[next],{target:'day'+next});
   b.add('day-before','day-before|'+i,'วันใดอยู่ก่อนวัน'+kgDays[i]+'?\n@day-'+i,days[prev][1],days.map(r=>r[1]),'ก่อนวัน'+kgDays[i]+' คือวัน'+kgDays[prev],{target:'day'+prev});
   b.add('day-order','day-middle|'+i,'วันใดอยู่ระหว่างวัน'+kgDays[prev]+' กับวัน'+kgDays[next]+'?',days[i][1],days.map(r=>r[1]),'เรียงตามลำดับ: '+kgDays[prev]+' → '+kgDays[i]+' → '+kgDays[next],{target:'day'+i});
 }
 if(gi===2)for(let i=0;i<12;i++){
  let next=(i+1)%12,prev=(i+11)%12;
  b.add('month-next','month-next|'+i,'เดือนใดถัดจาก'+kgMonths[i]+'?\n@month-'+i,months[next][1],months.map(r=>r[1]),'ถัดจาก'+kgMonths[i]+' คือ'+kgMonths[next],{target:'month'+next});
  b.add('month-prev','month-prev|'+i,'เดือนใดอยู่ก่อน'+kgMonths[i]+'?',months[prev][1],months.map(r=>r[1]),'ก่อน'+kgMonths[i]+' คือ'+kgMonths[prev],{target:'month'+prev});
  b.add('month-number','month-number|'+i,'เดือนที่ '+(i+1)+' ของปีคือเดือนใด?',months[i][1],months.map(r=>r[1]),'เดือนที่ '+(i+1)+' คือ'+kgMonths[i],{target:'month'+i});
 }
 for(let [i,[question,ans,reason]] of [['ตอนเช้าท้องฟ้าสว่าง มักเป็นช่วงใด?','@sun','กลางวันมีแสงจากดวงอาทิตย์'],['เมื่อเข้านอนตามกิจวัตรตอนค่ำ มักเป็นช่วงใด?','@moon','ตอนกลางคืนมักมืดและเป็นเวลาพักผ่อน'],['เรามักมองเห็นดวงอาทิตย์ในช่วงใด?','@sun','มองเห็นดวงอาทิตย์ในเวลากลางวัน'],['ท้องฟ้ามืดหลังพระอาทิตย์ตกเป็นช่วงใด?','@moon','หลังพระอาทิตย์ตกเป็นช่วงกลางคืน']].entries())b.add('time','time|'+i,question,ans,['@sun','@moon'],reason,{binary:true,target:ans});
 for(let i=0;i<35;i++){let set=shuffle(gi===2&&i%2===0?months:days).slice(0,b.sz);b.match('calendar',set.map(x=>[x[1],gi===0?x[1]:x[0]]),gi===0?'จับคู่ปฏิทินที่เหมือนกัน':'จับคู่ปฏิทินกับชื่อ','match')}
}
function kgMath(b,gi,d){
 let cap=gi===0?5:gi===1?8:10+d*2,objs=kgFruits.concat(kgAnimals,kgVegetables285,kgObjects);
 let group=(k,n)=>Array(n).fill(kgTok(k)).join(' ');
 for(let n=1;n<=cap;n++){
  const k=pick(objs);
  b.number('count','count|'+n,'นับจำนวนภาพทั้งหมด มีกี่ภาพ?\n'+group(k,n),n,'นับได้ '+n+' ภาพ',cap);
  let wrong=shuffle(Array.from({length:cap},(_,i)=>i+1).filter(x=>x!==n)).slice(0,b.n-1);
  b.add('quantity','quantity|'+n,'กลุ่มใดมี '+n+' ภาพ?',group(k,n),wrong.map(x=>group(k,x)),'กลุ่มนี้มี '+n+' ภาพ',{target:'เลข '+n,numeric:true,numericValue:n});
  if(n<cap)b.number('number-next','next|'+n,'จำนวนใดอยู่หลังเลข '+n+'?',n+1,'นับเพิ่มหนึ่ง ได้ '+(n+1),cap);
  if(n>1)b.number('number-prev','prev|'+n,'จำนวนใดอยู่ก่อนเลข '+n+'?',n-1,'ถอยหนึ่ง ได้ '+(n-1),cap);
  for(let m=1;m<=cap;m++){
   if(m===n)continue;let a=group(k,n),c=group(k,m),larger=n>m?a:c,smaller=n<m?a:c;
   if(n<m){b.add('compare-more','more|'+n+'|'+m,'กลุ่มใดมีจำนวนมากกว่า?',larger,[smaller],'มี '+m+' ภาพ มากกว่า '+n+' ภาพ',{binary:true,target:'เลข '+m,numeric:true,numericValue:m});b.add('compare-less','less|'+n+'|'+m,'กลุ่มใดมีจำนวนน้อยกว่า?',smaller,[larger],'มี '+n+' ภาพ น้อยกว่า '+m+' ภาพ',{binary:true,target:'เลข '+n,numeric:true,numericValue:n});}
   if(gi>0&&n<=m&&n+m<=cap){b.number('add','add|'+n+'|'+m,'มี '+n+' ภาพ ได้เพิ่ม '+m+' ภาพ รวมกี่ภาพ?\n'+group(k,n+m),n+m,'รวม '+n+' กับ '+m+' เป็น '+(n+m),cap)}
   if(gi>0&&n>m)b.number('subtract','sub|'+n+'|'+m,'มี '+n+' ภาพ เอาออก '+m+' ภาพ เหลือกี่ภาพ?',n-m,n+' ลบ '+m+' เหลือ '+(n-m),cap)
  }
 }
 for(let i=0;i<45;i++){
  let ks=shuffle(objs).slice(0,b.sz),nums=shuffle(Array.from({length:Math.min(cap,7)},(_,i)=>i+1)).slice(0,b.sz);
  b.match('quantity',ks.map((k,j)=>[group(k,nums[j]),String(nums[j])]),'จับคู่จำนวนภาพกับตัวเลข','match');
  let [a,c]=shuffle(objs).slice(0,2),pattern=i%2?[a,c,c,a,c,c,a,c]:[a,c,a,c,a,c,a];let answer=c;
  b.add('pattern','pattern|'+pattern.join('|'),'ภาพใดอยู่ถัดไป?\n'+pattern.map(kgTok).join(' '),kgTok(answer),objs.filter(k=>k!==answer).map(kgTok),'เรียงภาพตามแบบรูปซ้ำ',{target:answer})
 }
}
function kgColorShape(b,gi,d){
 let shapes=kgShapes.slice(0,gi===0?6:gi===1?11:15);
 for(const [k,label] of kgColors){
  b.add('color','color|'+k,'ภาพใดมี'+label+'?', '@color-'+k,kgColors.filter(x=>x[0]!==k).map(x=>'@color-'+x[0]),'ภาพนี้มี'+label,{target:k});
  if(gi>0)b.add('color-name','color-name|'+k,'ภาพนี้มีสีอะไร?\n@color-'+k,label,kgColors.map(x=>x[1]),'สีของภาพคือ '+label,{target:k});
 }
 for(const [k,label] of shapes){
  // All choices share one random color; each new question draws a new color.
  const c=pick(kgColors.filter(x=>!['white','black','gray'].includes(x[0])))[0];
  b.add('shape','shape|'+k,'ภาพใดเป็นรูป'+label+'?', '@shape-'+k+'-'+c,shapes.filter(x=>x[0]!==k).map(x=>'@shape-'+x[0]+'-'+c),'ภาพนี้เป็น'+label,{target:k});
  if(gi>0)b.add('shape-name','shape-name|'+k,'ภาพนี้คือรูปอะไร?\n@shape-'+k+'-'+c,label,shapes.map(x=>x[1]),'ภาพคือ '+label,{target:k});
 }
 for(let i=0;i<35;i++){let rs=shuffle(kgColors).slice(0,b.sz);b.match('colors',rs.map(c=>['@color-'+c[0],gi===0?'@color-'+c[0]:c[1]]),'จับคู่สีที่ตรงกัน','match-color');let ss=shuffle(shapes).slice(0,b.sz),c=pick(kgColors)[0];b.match('shapes',ss.map(s=>['@shape-'+s[0]+'-'+c,gi===0?'@shape-'+s[0]+'-'+c:s[1]]),'จับคู่รูปที่ตรงกัน','match-shape')}
}
function kgLearnObjects(b,keys,gi,d){
 b.objects(keys);
 for(const k of keys){if(!kgUses[k])continue;const label=kgInfo[k],clue=kgUses[k];b.add('function','use|'+k,'สิ่งใด'+clue+'?',kgTok(k),keys.filter(x=>x!==k).map(kgTok),label+' '+clue,{target:k});}
}
function kgNature(b,gi,d){
 const keys=kgAnimals.concat(kgFruits,kgVegetables285,['sunflower','tree']); b.objects(keys);
 const domains={dog:'สัตว์',cat:'สัตว์',rabbit:'สัตว์',elephant:'สัตว์',cow:'สัตว์',pig:'สัตว์',chicken:'สัตว์',duck:'สัตว์',fish:'สัตว์',turtle:'สัตว์',butterfly:'แมลง',bee:'แมลง',apple:'ผลไม้',banana:'ผลไม้',orange:'ผลไม้',grape:'ผลไม้',watermelon:'ผลไม้',mango:'ผลไม้',strawberry:'ผลไม้',pineapple:'ผลไม้',cherry:'ผลไม้',carrot:'ผัก',sunflower:'พืช',tree:'พืช'};
 for(const k of kgAnimals)if(!domains[k])domains[k]='สัตว์'; for(const k of kgFruits)domains[k]='ผลไม้'; for(const k of kgVegetables285)domains[k]='ผัก';
 for(const k of shuffle(keys)){const cat=domains[k];b.add('category','group|'+cat,cat==='พืช'?'ภาพใดเป็นต้นไม้หรือดอกไม้?':'ภาพใดเป็น'+cat+'?',kgTok(k),keys.filter(x=>domains[x]!==cat&&!(cat==='สัตว์'&&domains[x]==='แมลง')).map(kgTok),kgInfo[k]+' อยู่ในกลุ่ม '+cat,{target:k})}
 for(let [k,prompt,why,wrong] of [['fish','สัตว์ใดอาศัยอยู่ในน้ำ?','ปลาอาศัยอยู่ในน้ำ',['cat','chicken','rabbit']],['bee','สัตว์ใดบินไปหาน้ำหวานจากดอกไม้?','ผึ้งบินหาอาหารจากดอกไม้',['cow','pig','fish']],['elephant','สัตว์ใดมีงวง?','ช้างมีงวงยาว',['dog','pig','duck']],['rabbit','สัตว์ใดมีหูยาวและชอบกระโดด?','กระต่ายมีหูยาว',['fish','cat','cow']],['sunflower','ภาพใดคือดอกไม้?','ดอกทานตะวันเป็นดอกไม้',['carrot','dog','apple']]])b.scene('clue|'+k,prompt,k,wrong,why,'feature');
}
function kgGames(b,gi,d){
 const groups=[kgAnimals,kgFruits,kgVegetables285,kgObjects,kgVehicles],keys=groups.flat();
 for(let z=0;z<60;z++){let group=pick(groups),rs=shuffle(group).slice(0,b.sz);
  b.match('same',rs.map(k=>[kgTok(k),kgTok(k)]),'จับคู่ภาพที่เหมือนกัน','match-picture');
  if(gi>0)b.match('name',rs.map(k=>[kgTok(k),kgInfo[k]]),'จับคู่ภาพกับชื่อ','match-word');
  let [a,c]=shuffle(keys).slice(0,2),seq=[a,c,a,c,a];
  b.add('pattern','pattern|'+a+'|'+c,'ภาพใดอยู่ถัดไป?\n'+seq.map(kgTok).join(' '),kgTok(c),keys.filter(x=>x!==c).map(kgTok),'แบบรูปซ้ำสลับกัน',{target:c});
  let odd=pick(keys.filter(k=>!group.includes(k))),same=shuffle(group).slice(0,b.n-1);
  b.add('odd','odd|'+odd+'|'+group[0],'ภาพใดอยู่ต่างกลุ่มกับภาพอื่น?',kgTok(odd),same.map(kgTok),'ภาพอื่นอยู่ในกลุ่มเดียวกัน ส่วน '+kgInfo[odd]+' อยู่ต่างกลุ่ม',{target:odd});
 }
}
function kgResolve(s,cat){
 if(s==='math')return 'คณิตศาสตร์พื้นฐาน';if(s==='thai'||s==='eng'||s==='chinese')return subName(s);
 if(s==='art'||cat==='สีและรูปทรง')return 'สีและรูปทรง';if(s==='sci')return 'ธรรมชาติรอบตัว';
 if(s==='health')return cat==='จราจรและความปลอดภัย'?cat:'ทักษะชีวิต';
 if(cat==='ยานพาหนะ'||cat==='วันและเดือน'||cat==='ตัวเราและครอบครัว')return cat;
 if(['เกมการศึกษา','จับคู่ภาพ','หาภาพที่แตกต่าง','เรียงลำดับ'].includes(cat)||s==='iq')return 'เกมการศึกษา';
 return 'สิ่งต่าง ๆ รอบตัว';
}
function kgPool(g,s,d,cat){
 let gi=grades.indexOf(g),topic=kgResolve(s,cat),b=kgBuilder(gi,d,topic);
 if(['thai','eng','chinese'].includes(s))kgLanguage(b,s,gi,d);
 else if(s==='math')kgMath(b,gi,d);
 else if(topic==='สีและรูปทรง')kgColorShape(b,gi,d);
 else if(s==='sci')kgNature(b,gi,d);
 else if(s==='health')kgHealth(b,topic==='จราจรและความปลอดภัย',gi,d);
 else if(topic==='วันและเดือน')kgCalendarPool(b,gi,d);
 else if(topic==='ยานพาหนะ')kgLearnObjects(b,kgVehicles,gi,d);
 else if(topic==='ตัวเราและครอบครัว'){kgLearnObjects(b,kgBody.concat(kgPlaces,kgActions.slice(0,8),['shoes','hat','backpack','chair','bed','lamp','comb','glasses','socks','gloves','cup','bowl']),gi,d);for(let [i,r] of kgLifeJudges.slice(0,12).entries())b.yes('social|'+i,r[0],r[1]==='ทำได้',r[2]);}
 else if(topic==='เกมการศึกษา')kgGames(b,gi,d);
 else kgLearnObjects(b,kgObjects.concat(kgPlaces,kgFruits,kgVegetables285),gi,d);
 return b.out;
}
function kgListenPool(g,d,typ=listenType,lang=language){
 const gi=grades.indexOf(g),b=kgBuilder(gi,d,'ฝึกฟังเสียง'),actual=typ==='เสียงจริง',l=actual?lang:typ,ix=l==='จีน'?3:l==='อังกฤษ'?2:1,code=langCodes[l]||'th-TH';
 const words=kgLangRows.filter(r=>r[ix]&&kgAtlas[r[0]]);
 if(actual){
  const clips=soundData.filter(r=>kgEmojiMap[r.icon]||r.icon==='🐓');
  const distinct=[...new Map(shuffle(clips).map(r=>[kgEmojiMap[r.icon]||'chicken',r])).entries()];
  for(const [key,r] of distinct){
   const others=distinct.filter(x=>x[0]!==key).map(x=>kgTok(x[0]));
   b.add('real-sound','sound|'+key,'ฟังเสียงจริง แล้วเลือกภาพที่ตรงกัน',kgTok(key),others,'เสียงที่ได้ยินคือ '+r.th,{kind:'listen',soundId:r.id,target:key,source:r.name+' • '+r.author+' • '+r.license+' (ตัดทอนและแปลงเป็น MP3)',url:r.url});
  }
 }
 for(const r of words)b.add('spoken-word','listen|'+l+'|'+r[0],'ฟังคำศัพท์ แล้วเลือกภาพที่ตรงกัน',kgTok(r[0]),words.filter(w=>w[0]!==r[0]&&w[ix]!==r[ix]).map(w=>kgTok(w[0])),r[ix]+' หมายถึง '+r[1],{kind:'listen',spoken:r[ix],lang:code,target:r[0]});
 return b.out;
}
const kgOldBuild=buildPool,kgOldChoose=chooseSet;
function kgApplicable(g,s){return grades.indexOf(g)>=0&&grades.indexOf(g)<3&&!['read','listen'].includes(s)}
buildPool=function(g,s,d,cat,opts={}){return grades.indexOf(g)<3&&s==='listen'?kgListenPool(g,d,opts.listen||listenType,opts.lang||language):kgApplicable(g,s)?kgPool(g,s,d,cat):kgOldBuild(g,s,d,cat,opts)};
function kgNumeric(q){return q.numericValue??(q.numeric&&/^\d+$/.test(q.options[q.answer])?+q.options[q.answer]:q.numeric&&/^เลข \d+$/.test(q.kgTarget)?+q.kgTarget.slice(4):null)}
let kgPriorPictures285=[];
function kgQuestionPictures285(q){
 const keys=values=>[...new Set(values.flatMap(v=>typeof v==='string'?Array.from(v.matchAll(/@([a-z0-9-]+)/g),m=>m[1]).filter(k=>kgAtlas[k]):[]))];
 const focus=keys([q.question,...(q.left||[]),q.options?.[q.answer]]);
 const all=keys([q.question,...(q.left||[]),...(q.right||[]),...(q.options||[])]);
 return {focus,all};
}
function kgRecentPictures285(g,s,d,cat){
 // Only fixed picture IDs, never names, answers or other personal content.
 const recent=db.history.filter(h=>h.profile===profile().id&&h.grade===g&&h.subject===s&&h.category===cat&&h.level===d).slice(0,2);
 const ids=recent.flatMap(h=>(h.qs||[]).flatMap(q=>kgQuestionPictures285(q).focus));
 return [...new Set(ids)].slice(0,70);
}
function kgBalanced(pool,count,seen,prior=[]){
 let remain=shuffle(pool),result=[],families=new Map(),targets=new Map(),numbers=new Map(),positions=new Map(),images=new Map(),focuses=new Map();
 const features=new Map(remain.map(q=>[q,kgQuestionPictures285(q)]));
 const previous=new Set([...prior,...kgPriorPictures285].filter(k=>typeof k==='string'&&Object.hasOwn(kgAtlas,k)));
 while(remain.length&&result.length<count){
  let recent=result.slice(-3),last=recent.at(-1),eligible=remain.filter(q=>q.family!==last?.family);
  if(!eligible.length)eligible=remain;
  let spaced=eligible.filter(q=>kgNumeric(q)===null||!recent.some(x=>kgNumeric(x)===kgNumeric(q)));
  if(spaced.length)eligible=spaced;
  const recentAll=new Set(recent.flatMap(x=>kgQuestionPictures285(x).all)),recentFocus=new Set(recent.slice(-2).flatMap(x=>kgQuestionPictures285(x).focus));
  const score=q=>{
   const num=kgNumeric(q),f=q.family,t=q.kgTarget,{focus,all}=features.get(q);
   const variety=all.reduce((n,k)=>n+(images.get(k)||0)*3+(recentAll.has(k)?6:0),0)+focus.reduce((n,k)=>n+(focuses.get(k)||0)*8+(recentFocus.has(k)?24:0)+(previous.has(k)?6:0),0);
   return (seen.has(questionID(q))?1000:0)+(families.get(f)||0)*9+(targets.get(t)||0)*7+(num===null?0:(numbers.get(num)||0)*16)+variety+recent.reduce((sum,x,i)=>sum+(x.kgTarget===t?20+5*i:0),0);
  };
  const q=eligible.reduce((a,x)=>score(x)<score(a)?x:a);remain=remain.filter(x=>questionID(x)!==questionID(q));
  families.set(q.family,(families.get(q.family)||0)+1);targets.set(q.kgTarget,(targets.get(q.kgTarget)||0)+1);
  let num=kgNumeric(q);if(num!==null)numbers.set(num,(numbers.get(num)||0)+1);
  for(const k of features.get(q).all)images.set(k,(images.get(k)||0)+1);
  for(const k of features.get(q).focus)focuses.set(k,(focuses.get(k)||0)+1);
  if(q.kind==='match'){result.push(q);continue}
  let options=shuffle(q.options),correct=q.options[q.answer],len=options.length,arr=positions.get(len)||Array(len).fill(0),pos=shuffle([...arr.keys()]).sort((a,b)=>arr[a]-arr[b])[0];arr[pos]++;positions.set(len,arr);options=options.filter(x=>x!==correct);options.splice(pos,0,correct);result.push({...q,options,answer:pos})
 }
 return result;
}
chooseSet=function(g,s,d,cat,mode,count=30){
 if(grades.indexOf(g)<3&&s==='listen'&&mode!=='custom'){let pool=kgListenPool(g,d),sk=stableKey(g,s,d,cat,language,'kg23|'+listenType),seen=new Set(db.seen[sk]||[]),real=pool.filter(q=>q.soundId),words=pool.filter(q=>!q.soundId),chosen=kgBalanced(words.filter(q=>!real.some(r=>r.kgTarget===q.kgTarget)),Math.max(0,count-real.length),seen,kgRecentPictures285(g,s,d,cat));if(chosen.length<count-real.length)chosen=kgBalanced(words,Math.max(0,count-real.length),seen,kgRecentPictures285(g,s,d,cat));return {qs:shuffle([...kgBalanced(real,Math.min(count,real.length),seen),...chosen]),seenKey:sk,available:pool.length}}
 if(!kgApplicable(g,s)||mode==='custom')return kgOldChoose(g,s,d,cat,mode,count);
 let pool=kgPool(g,s,d,cat),sk=stableKey(g,s,d,cat,'','kg23'),seen=new Set(db.seen[sk]||[]);
 let fresh=pool.filter(q=>!seen.has(questionID(q)));
 if(fresh.length<count){let h=db.history.find(h=>h.profile===profile().id&&h.grade===g&&h.subject===s&&h.category===cat&&h.level===d);seen=new Set((h?.qs||[]).map(questionID))}
 return {qs:kgBalanced(pool,count,seen,kgRecentPictures285(g,s,d,cat)),seenKey:sk,available:pool.length};
};
const kgMenu=[
 ['thai','book','ภาษาไทย','ทั้งหมด','#ffe8dc'],['eng','pencil','ภาษาอังกฤษ','ทั้งหมด','#dff1ff'],['chinese','sunflower','ภาษาจีน (เสริม)','ทั้งหมด','#ffe2e4'],['math','ball','คณิตศาสตร์พื้นฐาน','ทั้งหมด','#e5eeff'],['sci','elephant','ธรรมชาติรอบตัว','ทั้งหมด','#e0f4e7'],['general','backpack','สิ่งต่าง ๆ รอบตัว','สิ่งต่าง ๆ รอบตัว','#e5f4ee'],['general','house','ตัวเราและครอบครัว','ตัวเราและครอบครัว','#fff1d2'],['art','teddy','ศิลปะ สีและรูปทรง','สีและรูปทรง','#ffe6e9'],['health','wash','ทักษะชีวิตและความปลอดภัย','ทักษะชีวิต','#dbf4eb'],['general','cat','เกมการศึกษา','เกมการศึกษา','#eee4ff'],['read','apple','ฝึกพูดตาม','ทั้งหมด','#e9e1fd'],['listen','duck','ฝึกฟังเสียง','ทั้งหมด','#dff5ea']];
kidTiles.splice(0,kidTiles.length,...kgMenu.map(([s,key,name,cat,color])=>[s,Object.keys(kgEmojiMap).find(x=>kgEmojiMap[x]===key)||'📘',name,cat,color]));
const kgOldHomeTiles=homeTiles;
homeTiles=function(){document.body.classList.toggle('kindergarten23',grades.indexOf(grade)<3);if(grades.indexOf(grade)>=3)return kgOldHomeTiles();return '<div class="grid kg-home-grid">'+kgMenu.filter(r=>r[0]!=='chinese'||settings().kgChinese!==false).map(([s,k,name,cat,color])=>'<button class="tile kg-tile" style="--t:'+color+'" onclick="chooseSubject(\''+s+'\',\''+esc(cat)+'\')">'+kgArt(kgTok(k))+'<strong>'+esc(name)+'</strong></button>').join('')+'</div>'};
const kgOldTitle=titleFor;
titleFor=function(){return kgApplicable(grade,subject)?kgResolve(subject,category):kgOldTitle()};
const kgOldSetup=setup;
setup=function(){
 if(!kgApplicable(grade,subject)){kgOldSetup();return}
 let cats=subject==='health'?['ทักษะชีวิต','จราจรและความปลอดภัย']:subject==='general'&&['สิ่งต่าง ๆ รอบตัว','วันและเดือน','ยานพาหนะ'].includes(category)?['สิ่งต่าง ๆ รอบตัว','ยานพาหนะ','วันและเดือน']:[];
 let title=kgResolve(subject,category),icon=kgMenu.find(r=>r[0]===subject&&(r[3]===category||cats.includes(r[3])))?.[1]||kgMenu.find(r=>r[0]===subject)?.[1]||'book';
 mainContent('<button class="back" onclick="go(\'home\')">‹ เลือกหมวดอื่น</button><div class="hero kg-setup-hero" style="margin:8px 0 16px"><div><div class="kicker">'+esc(grade)+' • '+esc(profile().name)+'</div><h1>'+esc(title)+'</h1></div>'+kgArt(kgTok(icon))+'</div><div class="panel"><div class="row"><b>ระดับชั้น '+esc(grade)+'</b><button class="btn small-btn" onclick="go(\'home\')">เปลี่ยนชั้น</button></div>'+(cats.length?'<h2>เลือกหัวข้อ</h2><div class="mode-grid">'+cats.map(c=>'<button class="mode-tile '+(category===c?'active':'')+'" onclick="category=\''+esc(c)+'\';setup()"><b>'+esc(c)+'</b></button>').join('')+'</div>':'')+'<h2>ระดับการฝึก</h2><div class="flex" style="flex-wrap:nowrap">'+levels.map((x,i)=>'<button class="level '+(level===i?'active':'')+'" onclick="level='+i+';setup()">'+esc(x)+'</button>').join('')+'</div><div class="notice">แบบฝึก 30 ข้อ • ภาพใหญ่ เสียงอ่าน และเฉลยพร้อมคำอธิบาย</div><button class="primary wide" onclick="startExam()">เริ่มทำแบบฝึกหัด →</button></div>')
};
const kgOldSettings=settingsPage;
settingsPage=function(){kgOldSettings();let a=document.getElementById('app'),p=document.createElement('div');p.className='panel';p.innerHTML='<h3>การเรียนระดับอนุบาล</h3><label class="checkline"><input type="checkbox" '+(settings().kgChinese!==false?'checked':'')+' onchange="setPref(\'kgChinese\',this.checked)"> แสดงภาษาจีนเป็นวิชาเสริม</label>';a.insertBefore(p,a.children[1]||null)};
const kgOldRender=render;
render=function(){document.body.classList.toggle('kindergarten23',grades.indexOf(view==='exam'?exam?.grade:view==='review'?result?.grade:grade)<3);kgOldRender();if(view==='settings'||view==='home')for(let x of document.querySelectorAll('#app p,#app span,#app b,#app .kicker'))if(x.childElementCount===0&&x.textContent.includes('Smart Student V2.2'))x.textContent=x.textContent.replace('Smart Student V2.2','Smart Student V2.3')};
const kgOldExamPage=examPage;
examPage=function(){document.body.classList.toggle('kindergarten23',grades.indexOf(exam?.grade)<3);kgOldExamPage()};
const kgOldReviewPage=reviewPage;
reviewPage=function(){document.body.classList.toggle('kindergarten23',grades.indexOf(result?.grade)<3);kgOldReviewPage()};
const kgOldGuidePage=guidePage;guidePage=function(){kgOldGuidePage();const a=document.getElementById('app');a.insertAdjacentHTML('beforeend','<details class="panel v21-guide"><summary><b>การเรียนระดับอนุบาล</b></summary><ol><li>เลือกชั้นก่อนเลือกหมวด</li><li>ฟังคำถามแล้วแตะภาพ หรือลองจับคู่และนับภาพ</li><li>เลือกหมวดจราจรได้ในทักษะชีวิต</li><li>ฝึกพูดตามไม่ใช่ข้อสอบและไม่เปิดไมค์</li></ol></details>');oneTopicAtATime(a,'.v21-guide')};
const kgOldChange=changelogPage;changelogPage=function(){kgOldChange();const a=document.getElementById('app');for(const e of a.querySelectorAll('.badge-good'))if(e.textContent==='เวอร์ชันนี้')e.textContent='เวอร์ชันก่อน';a.querySelector('.changelog-topic')?.insertAdjacentHTML('beforebegin','<details class="panel changelog-topic topic-fold" name="changelog-topic"><summary><b>Smart Student V2.3 — ห้องเรียนอนุบาล</b><span class="badge-good">เวอร์ชันนี้</span></summary><div class="topic-content"><ul><li>จัดหมวดตามการเรียนรู้ปฐมวัยและแยกกิจกรรมตามวัย</li><li>เพิ่มภาพการ์ตูนดินปั้นในตัวเลือกขนาดใหญ่</li><li>เพิ่มเรื่องวัน เดือน (เดือนสำหรับ อ.3) จราจรและความปลอดภัย ทักษะชีวิต สีและรูปทรง</li><li>คัดข้อคำถามตามแนวคิดและตัวเลือก ลดคำถามและตัวเลขซ้ำใกล้กัน</li><li>เก็บระบบฝึกพูดตามแบบไม่ใช้ไมโครโฟน และคะแนนเดิมของวิชาอื่น</li></ul></div></details>');oneTopicAtATime(a,'.changelog-topic')};
