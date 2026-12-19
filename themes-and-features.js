"use strict";
// Smart Student V2.1 — same local data key; additions preserve older profiles and results.
v2Defaults.festival=true;
const V21_VERSION='2.1', V21_DATE='19 ธันวาคม 2569';
const vehicleRows=[
['🚗','รถยนต์','บก','ครอบครัวใช้เดินทางไปสถานที่ต่าง ๆ ด้วยรถส่วนตัว'],
['🚌','รถโดยสาร','บก','รับผู้โดยสารหลายคนตามป้ายรถเมล์'],
['🚂','รถไฟ','บก','วิ่งบนราง มีขบวนตู้ต่อกัน'],
['✈️','เครื่องบิน','อากาศ','มีปีก บินรับผู้โดยสารระหว่างเมืองหรือประเทศ'],
['🚁','เฮลิคอปเตอร์','อากาศ','มีใบพัดด้านบนและบินขึ้นลงในแนวดิ่ง'],
['🚲','จักรยาน','บก','มีสองล้อ ใช้เท้าถีบให้เคลื่อนที่'],
['🚑','รถพยาบาล','บก','รับผู้ป่วยหรือผู้บาดเจ็บไปโรงพยาบาล'],
['🚒','รถดับเพลิง','บก','พานักดับเพลิงและอุปกรณ์ไปดับไฟ'],
['🚓','รถตำรวจ','บก','ตำรวจใช้เดินทางไปช่วยเหลือและดูแลความปลอดภัย'],
['🚜','รถแทรกเตอร์','บก','ชาวนาใช้ลากอุปกรณ์และไถดิน'],
['🚕','แท็กซี่','บก','รับส่งผู้โดยสารโดยคิดค่าโดยสาร'],
['🚀','จรวด','อวกาศ','พายานหรือดาวเทียมขึ้นสู่อวกาศ'],
['🏍️','รถจักรยานยนต์','บก','มีสองล้อและใช้เครื่องยนต์ ผู้ขับขี่สวมหมวกนิรภัย'],
['🚚','รถบรรทุก','บก','มีกระบะหรือช่องบรรทุกของขนาดใหญ่เพื่อส่งสินค้า'],
['🚐','รถตู้','บก','รถมีหลังคาสูงและหลายที่นั่ง ขนาดเล็กกว่ารถโดยสารใหญ่'],
['🛻','รถกระบะ','บก','มีพื้นที่บรรทุกของแบบเปิดด้านหลัง'],
['🚇','รถไฟใต้ดิน','บก','วิ่งบนรางในอุโมงค์ใต้เมือง'],
['🚊','รถราง','บก','รถไฟขนาดเล็กวิ่งตามรางบนถนนในเมือง'],
['🚝','รถไฟรางเดี่ยว','บก','รถไฟที่วิ่งบนรางหลักเพียงรางเดียว'],
['🚄','รถไฟความเร็วสูง','บก','ขบวนรถไฟที่ออกแบบให้เดินทางระหว่างเมืองอย่างรวดเร็ว'],
['🚤','เรือเร็ว','น้ำ','ใช้เครื่องยนต์แล่นไปบนผิวน้ำได้เร็ว'],
['⛵','เรือใบ','น้ำ','ใช้ลมพัดใบเรือเพื่อเคลื่อนไปบนผิวน้ำ'],
['🚢','เรือเดินทะเล','น้ำ','เรือขนาดใหญ่เดินทางข้ามทะเล'],
['🛶','เรือพาย','น้ำ','ใช้ไม้พายช่วยให้เรือเคลื่อนที่'],
['🛳️','เรือโดยสารท่องเที่ยว','น้ำ','เรือใหญ่มีพื้นที่พักผ่อนสำหรับนักเดินทาง'],
['🛥️','เรือยนต์','น้ำ','เรือขนาดเล็กถึงปานกลางที่ใช้เครื่องยนต์'],
['🛩️','เครื่องบินขนาดเล็ก','อากาศ','เครื่องบินขนาดเล็ก ใช้เดินทางระยะสั้นหรือฝึกบิน'],
['🚡','กระเช้าลอยฟ้า','บก','ห้องโดยสารห้อยกับสายเคเบิลเพื่อข้ามพื้นที่สูง'],
['🛵','สกู๊ตเตอร์','บก','รถสองล้อแบบมีพื้นที่วางเท้าและเครื่องยนต์'],
['🚎','รถโดยสารไฟฟ้าแบบสาย','บก','รับผู้โดยสารโดยใช้ไฟฟ้าจากสายไฟเหนือรถ']
].map(([icon,th,domain,clue])=>({icon,th,domain,clue}));
const vehicleFamilies=['vehicle-pick','vehicle-name','vehicle-match','vehicle-clue','vehicle-category','vehicle-count'];
function v21Q(q,t,f,targets=[],id=''){return {...q,topic:t,family:f,targets:[...new Set(targets)],id:id||q.id||questionID(q),source:'แบบฝึกหัดที่จัดทำขึ้นใหม่'};}
function v21VehiclePool(gi,d){
 const name='ยานพาหนะ', easy=vehicleRows.slice(0,16), rows=gi===0?vehicleRows.filter(r=>easy.includes(r)||r.domain==='น้ำ'):vehicleRows;
 let pool=[], put=(q,f,ts,id)=>pool.push(v21Q(q,name,f,ts,id));
 const choices=(r,key='icon')=>shuffle(rows.filter(x=>x[key]!==r[key])).slice(0,3).map(x=>x[key]);
 for(let r of rows){
   put(makeQuestion('ภาพใดคือ '+r.th+'?',r.icon,choices(r),r.icon+' คือ '+r.th,{pic:true}),vehicleFamilies[0],[r.th],'v21vp|'+r.th);
   put(makeQuestion('ภาพนี้เรียกว่าอะไร?\n'+r.icon,r.th,choices(r,'th'),r.icon+' คือ '+r.th,{pic:true}),vehicleFamilies[1],[r.th],'v21vn|'+r.th);
   put(makeQuestion('ยานพาหนะใดตรงกับคำใบ้นี้?\n'+r.clue,r.icon,shuffle(rows.filter(x=>x.domain!==r.domain&&x.icon!==r.icon)).slice(0,3).map(x=>x.icon),r.th+' '+r.clue,{pic:true}),vehicleFamilies[3],[r.th],'v21vc|'+r.th);
 }
 const groupLabel={บก:'ทางบก',น้ำ:'ทางน้ำ',อากาศ:'ทางอากาศ',อวกาศ:'ในอวกาศ'};
 const commonDomains=['บก','น้ำ','อากาศ'];
 for(let n=0;n<150;n++){
  let size=gi===0?2:gi===2&&d===2?4:3, ms=shuffle(rows).slice(0,size);
  let match=mkMatch(ms.map(r=>[r.icon,gi===0?r.icon:r.th,r.th]),name,gi===0?'จับคู่ภาพยานพาหนะที่เหมือนกัน':'จับคู่ยานพาหนะกับชื่อให้ถูกต้อง');
  put(match,vehicleFamilies[2],ms.map(r=>r.th),'v21vm|'+ms.map(r=>r.th).sort().join('|'));
  let domain=commonDomains[n%3],same=rows.filter(r=>r.domain===domain&&r.icon!=='🚡'),others=rows.filter(r=>r.domain!==domain&&r.icon!=='🚡');
  if(same.length&&others.length>=3){
   let r=pick(same),o=shuffle(others).slice(0,3);
   put(makeQuestion('รถหรือยานพาหนะใดเดินทาง'+groupLabel[domain]+'?',r.icon,o.map(x=>x.icon),r.th+' เป็นยานพาหนะ'+groupLabel[domain],{pic:true}),vehicleFamilies[4],[r.th],'v21vcat|'+domain+'|'+r.th);
  }
  let a=rnd(1,gi===0?4:gi===1?5:7),b=rnd(1,gi===0?3:gi===1?4:5),p=pick(rows),other=pick(rows.filter(x=>x.icon!==p.icon));
  let display=shuffle([...Array(a).fill(p.icon),...Array(b).fill(other.icon)]).join(' ');
  put(numberQ('นับภาพ'+p.th+'ทั้งหมด มีกี่ภาพ?\n'+display,a,'นับเฉพาะ '+p.icon+' '+p.th+' ได้ '+a+' ภาพ'),vehicleFamilies[5],[p.th,other.th],'v21vcount|'+p.th+'|'+other.th+'|'+a+'|'+b);
 }
 return [...new Map(pool.map(q=>[questionID(q),q])).values()];
}

function v21MatchingPool(gi,d){
 const size=gi===0?2:gi===2&&d===2?4:3, out=[],put=(rows,f,topic,prompt)=>{let q=mkMatch(rows,topic,prompt);out.push(v21Q(q,topic,f,rows.map(r=>r[0]),'v21matching|'+f+'|'+rows.map(r=>r[0]+'='+r[1]).sort().join('|')))};
 for(let n=0;n<120;n++){
  let group=picGroups[n%picGroups.length],rs=shuffle(group).slice(0,size);
  put(rs.map(r=>[r.icon,r.icon,'ภาพเหมือนกัน']),'same-'+group[0].cat,'จับคู่ภาพเหมือน','จับคู่ภาพที่เหมือนกัน');
  let rel=[];for(let r of shuffle(pairsRelations)){if(!rel.some(x=>x[0]===r[0]||x[1]===r[1]))rel.push(r);if(rel.length===size)break}
  put(relationRows22(rel),'relationship','จับคู่ภาพสัมพันธ์','จับคู่ภาพตามคำถาม');
  let base=shuffle(picGroups[1]).slice(0,size),ns=shuffle(Array.from({length:gi===0?5:gi===1?7:9},(_,i)=>i+1)).slice(0,size);
  put(base.map((r,j)=>[Array(ns[j]).fill(r.icon).join(' '),String(ns[j]),'นับได้ '+ns[j]+' ภาพ']),'quantity','จับคู่จำนวน','จับคู่จำนวนภาพกับตัวเลข');
  if(gi>0){
   let different=shuffle(picGroups.slice(0,4).flat()).slice(0,size);
   put(different.map(r=>[r.icon,r.th,r.th]),'picture-word','จับคู่ภาพกับชื่อ','จับคู่ภาพกับชื่อภาษาไทย');
   let different2=shuffle(pick(picGroups.slice(-2))).slice(0,size);
   put(different2.map(r=>[r.icon,r.th,r.th]),'shape-color','สีและรูปทรง','จับคู่สีหรือรูปทรงกับชื่อ');
  }else{
   let ns2=shuffle([1,2,3,4,5]).slice(0,size);
   put(ns2.map((v,i)=>[Array(v).fill('🍎').join(' '),Array(v).fill('⭐').join(' '),'จำนวนเท่ากัน '+v]),'equal-quantity','จับคู่จำนวนเท่ากัน','จับคู่สองกลุ่มที่มีจำนวนเท่ากัน');
  }
 }
 return [...new Map(out.map(q=>[questionID(q),q])).values()];
}
function v21CountingPool(gi,d){
 let a=[],put=(q,f,ts,id)=>a.push(v21Q(q,'นับจำนวน',f,ts,id));
 let cap=gi===0?5:gi===1?8:12;cap+=d;
 for(let k=0;k<170;k++){
  let [p,r]=shuffle(picGroups.slice(0,4).flat()).slice(0,2),n=rnd(1,cap),m=rnd(1,Math.max(2,Math.floor(cap/2))),icons=shuffle([...Array(n).fill(p.icon),...Array(m).fill(r.icon)]).join(' ');
  put(numberQ('นับภาพ'+p.th+'ทั้งหมด มีกี่ภาพ?\n'+icons,n,'นับเฉพาะ '+p.icon+' ได้ '+n+' ภาพ'),'count-target',[p.th,r.th],'v21ct|'+p.th+'|'+r.th+'|'+n+'|'+m);
  put(numberQ('ภาพทั้งหมดมีกี่ภาพ?\n'+icons,n+m,'มี '+n+' ภาพและ '+m+' ภาพ รวม '+(n+m)+' ภาพ'),'count-all',[p.th,r.th],'v21ca|'+p.th+'|'+r.th+'|'+n+'|'+m);
  let valid=[...new Set([n,n+1,Math.max(1,n-1),n+2,n+3])].slice(0,4);
  if(valid.length===4){let right=valid.map(v=>Array(v).fill(p.icon).join(' '));put(makeQuestion('กลุ่มใดมี '+n+' ภาพ?',right[0],right.slice(1),'นับกลุ่มที่ตรงกับจำนวน '+n+' ภาพ',{pic:true}),'pick-quantity',[p.th],'v21cq|'+p.th+'|'+n)}
  let ns=shuffle(Array.from({length:Math.min(cap,7)},(_,i)=>i+1)).slice(0,gi===0?2:3);
  let match=mkMatch(ns.map((x,j)=>[Array(x).fill(j%2?p.icon:r.icon).join(' '),String(x),'นับได้ '+x]),'นับจำนวน','จับคู่ภาพกับตัวเลขที่ตรงกับจำนวน');
  put(match,'count-match',[p.th,r.th],'v21cm|'+p.th+'|'+r.th+'|'+ns.slice().sort().join('|'));
  if(gi>0){let k1=rnd(1,cap-1),k2=k1+1;put(numberQ('ต่อจากเลข '+k1+' คือเลขใด?',k2,'นับจาก '+k1+' เพิ่มทีละหนึ่ง ได้ '+k2),'count-next',[],'v21cn|'+k1);}
 }
 return [...new Map(a.map(q=>[questionID(q),q])).values()];
}

const v21OldPool=buildPool;
function taggedFamily(q,cat){
 if(q.family)return q.family;
 if(q.kind==='match')return 'match-'+q.topic;
 if(q.kind==='memory')return 'memory';
 if(q.kind==='read'||q.kind==='listen')return q.kind;
 let base=String(q.question).split('\n')[0].replace(/\d+/g,'#');
 if(/^ภาพใดคือ|^เลือกภาพที่ตรงกับ/.test(base))return 'identify-'+q.topic;
 if(/^ภาพนี้เรียกว่าอะไร|^ภาพนี้คืออะไร/.test(base))return 'name-'+q.topic;
 if(/^นับจำนวนภาพ/.test(base))return 'count-'+q.topic;
 return (q.topic||cat)+'|'+base.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,'').slice(0,48);
}
function diversifyTargets(q){
 if(q.targets)return q.targets;
 if(q.kind==='match')return q.left.map(String);
 if(q.kind==='read')return [q.readText];
 const answer=String(q.options?.[q.answer]||'');
 return /^\d+$/.test(answer)?[]:[answer];
}
function extraKidPool(gi,d,cat,s){
 let a=[],push=(q,t,f,ts,id)=>a.push(v21Q(q,t,f,ts,id));
 if(cat==='สีและรูปทรง'||(cat==='ทั้งหมด'&&s==='general')){
  for(let p of picGroups.slice(-2))for(let r of p){
   let wrong=shuffle(p.filter(x=>x.icon!==r.icon&&x.th!==r.th)).slice(0,3);
   if(wrong.length<3)continue;
   push(makeQuestion('เลือกภาพ '+r.th,r.icon,wrong.map(x=>x.icon),r.icon+' คือ '+r.th,{pic:true}), 'สีและรูปทรง','color-pick',[r.th],'v21color-pick|'+r.th);
   push(makeQuestion('ภาพนี้มีชื่อว่าอะไร?\n'+r.icon,r.th,wrong.map(x=>x.th),r.icon+' คือ '+r.th,{pic:true}),'สีและรูปทรง','color-name',[r.th],'v21color-name|'+r.th);
   for(let n=1;n<=(gi===0?4:gi===1?6:9);n++){
    push(numberQ('มีภาพ '+r.th+' กี่รูป?\n'+Array(n).fill(r.icon).join(' '),n,'นับภาพทีละรูป ได้ '+n+' รูป'),'สีและรูปทรง','color-count',[r.th],'v21color-count|'+r.th+'|'+n);
   }
  }
  const shapeClues=[['🔺','สามเหลี่ยม','มี 3 ด้าน'],['◼️','สี่เหลี่ยมจัตุรัส','มี 4 ด้านยาวเท่ากันและ 4 มุมฉาก'],['⚪','วงกลม','เป็นเส้นโค้งปิด ไม่มีมุม'],['⬭','วงรี','โค้งและยาวกว่าวงกลมในทิศหนึ่ง'],['⬟','ห้าเหลี่ยม','มี 5 ด้าน']];
  for(let [ic,n,c] of shapeClues){push(makeQuestion('รูปทรงใด'+c+'?',ic,shuffle(shapeClues.filter(x=>x[0]!==ic)).slice(0,3).map(x=>x[0]),n+' '+c,{pic:true}),'สีและรูปทรง','shape-clue',[n],'v21shape-clue|'+n)}
 }
 if(cat==='ทั้งหมด'&&['general','sci','thai','eng','chinese'].includes(s)){
  const pools=s==='sci'?[picGroups[0],picGroups[1]]:picGroups.slice(0,4);
  const lang=s==='eng'?'en':s==='chinese'?'zh':'th';
  for(let p of pools)for(let r of p){
   const o=shuffle(p.filter(x=>x[lang]!==r[lang]&&x.icon!==r.icon)).slice(0,3);
   if(o.length===3){
    push(makeQuestion('ภาพนี้คือคำใด?\n'+r.icon,r[lang],o.map(x=>x[lang]),r.icon+' คือ '+r.th+(lang==='th'?'':' ('+r[lang]+')'),{pic:true}),'ศัพท์ภาพ','name-'+r.cat,[r.th],'v21word|'+lang+'|'+r.th);
    let ask=lang==='en'?'เลือกภาพที่ตรงกับคำศัพท์ภาษาอังกฤษ\n'+r.en:lang==='zh'?'เลือกภาพที่ตรงกับคำศัพท์ภาษาจีน\n'+r.zh:'ภาพใดคือ '+r.th+'?';
    push(makeQuestion(ask,r.icon,o.map(x=>x.icon),r.icon+' คือ '+r.th,{pic:true}),'ศัพท์ภาพ','identify-'+r.cat,[r.th],'v21pick|'+lang+'|'+r.th);
   }
  }
 }
 if(cat==='ทั้งหมด'&&s==='general')a.push(...v21VehiclePool(gi,d));
 return a;
}
buildPool=function(g,s,d,cat,opts={}){
 let gi=grades.indexOf(g);
 if(gi>=0&&gi<3&&s==='general'&&cat==='ยานพาหนะ')return v21VehiclePool(gi,d);
 if(gi>=0&&gi<3&&s==='general'&&cat==='จับคู่ภาพ')return v21MatchingPool(gi,d);
 if(gi>=0&&gi<3&&s==='math'&&cat==='นับจำนวน')return v21CountingPool(gi,d);
 const old=v21OldPool(g,s,d,cat,opts);
 if(gi<0||gi>=3||['read','listen','iq'].includes(s))return old;
 const out=[...extraKidPool(gi,d,cat,s),...old];
 return [...new Map(out.map(q=>[questionID(q),q])).values()];
};
function diversityPick(pool,count,seen,isVehicle=false,cat='ทั้งหมด'){
 const by=new Map();
 for(const q of pool){let f=taggedFamily(q,cat);if(!by.has(f))by.set(f,[]);by.get(f).push(q);}
 for(let [f,qs] of by)by.set(f,shuffle(qs));
 let selected=[],used=new Set(),targetCounts=new Map(),families=new Map(),last=[];
 // A family must not force a previously attempted question when enough fresh questions remain.
 const freshCount=pool.filter(q=>!seen.has(questionID(q))).length;
 if(freshCount>=count){for(let [f,qs] of by){let fresh=qs.filter(q=>!seen.has(questionID(q)));if(fresh.length)by.set(f,fresh);else by.delete(f)}}
 const maxPerFamily=isVehicle?Math.ceil(count/6):Math.max(5,Math.ceil(count/Math.min(by.size,6)));
 while(selected.length<count){
  let types=[...by.keys()].filter(f=>by.get(f).some(q=>!used.has(questionID(q))));
  if(!types.length)break;
  let available=types.filter(f=>(families.get(f)||0)<maxPerFamily);
  if(!available.length)available=types;
  // Round-robin by format first, then prefer unseen and less-repeated correct targets.
  let nextType=shuffle(available).sort((x,y)=>(families.get(x)||0)-(families.get(y)||0)+(x===last[0]?.family?2:0)-(y===last[0]?.family?2:0))[0];
  let options=by.get(nextType).filter(q=>!used.has(questionID(q)));
  options.sort((a,b)=>{
   const score=q=> (seen.has(questionID(q))?100:0)+diversifyTargets(q).reduce((n,t)=>n+(targetCounts.get(t)||0)*3+last.reduce((m,l,i)=>m+(diversifyTargets(l).includes(t)?(8-i*2):0),0),0);
   return score(a)-score(b);
  });
  let q=options[0];if(!q)break;
  used.add(questionID(q));families.set(nextType,(families.get(nextType)||0)+1);
  for(let t of diversifyTargets(q))targetCounts.set(t,(targetCounts.get(t)||0)+1);
  q={...q,family:nextType};selected.push(q);last=[q,...last].slice(0,3);
 }
 return selected;
}
const v21OldChoose=chooseSet;
chooseSet=function(g,s,d,cat,mode,count=30){
 if(grades.indexOf(g)>=3||['read','listen','iq'].includes(s)||mode==='custom')return v21OldChoose(g,s,d,cat,mode,count);
 let custom=mode==='original'?[]:db.custom.filter(q=>q.grade===g&&q.subject===s&&q.level===d&&(cat==='ทั้งหมด'||q.topic===cat));
 const pool=[...new Map([...custom,...buildPool(g,s,d,cat)].map(q=>[questionID(q),q])).values()];
 const sk=stableKey(g,s,d,cat,'',mode),seen=new Set(db.seen[sk]||[]);
 // Reuse historical question IDs too so an immediate repeat after an update is less likely.
 for(const h of (db.history||[]).filter(h=>h.profile===profile().id&&h.grade===g&&h.subject===s&&h.level===d).slice(0,3))for(const q of h.qs||[])seen.add(questionID(q));
 if(pool.filter(q=>!seen.has(questionID(q))).length<count){db.seen[sk]=[];seen.clear();const recent=db.history.find(h=>h.profile===profile().id&&h.grade===g&&h.subject===s&&h.level===d);for(const q of recent?.qs||[])seen.add(questionID(q));}
 return {qs:diversityPick(pool,count,seen,s==='general'&&cat==='ยานพาหนะ'&&custom.length===0,cat).map(mixOptions),seenKey:sk,available:pool.length};
};
// Speech synthesis: retain the utterance, choose a compatible installed voice, never cancel an idle queue.
let v21Speech=null,v21SpeechSeq=0,v21SpeechTimer=null,v21SpeechId='',v21SpeechText='',v21SpeechStarted=false;
function v21VoiceList(){try{return window.speechSynthesis?.getVoices()||[]}catch(e){return []}}
if(window.speechSynthesis){v21VoiceList();window.speechSynthesis.addEventListener?.('voiceschanged',()=>v21VoiceList())}
function v21SetVoiceStatus(id,txt){if(id){let e=document.getElementById(id);if(e)e.textContent=txt;}v21SpeechId=id;v21SpeechText=txt;}
function v21CancelVoice(){
 clearTimeout(v21SpeechTimer);v21SpeechSeq++;
 try{if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}catch(e){}
 v21Speech=null;v21SpeechStarted=false;v21SpeechId='';v21SpeechText='';
}
stopMedia=function(){
 cancelReadCapture();
 clearTimeout(memoryTimer);
 if(exam?.memSeen)for(const i of Object.keys(exam.memSeen))if(exam.memSeen[i]==='show')exam.memSeen[i]='done';
 if(activeMedia){try{activeMedia.pause()}catch(e){}activeMedia=null}
 v21CancelVoice();
 if(speechEngine){const r=speechEngine;speechToken++;speechEngine=null;
  if(exam?.readDraft)for(const i of Object.keys(exam.readDraft))if(exam.readDraft[i]?.recording)exam.readDraft[i]={status:'หยุดบันทึกเสียงแล้ว กดไมโครโฟนเพื่ออ่านใหม่',manual:true};
  if(teacherVoiceEngine===r)teacherVoiceEngine=null;
  try{r.abort()}catch(e){}
 }
};
speak=function(text,code='th-TH',statusId='',after=null){
 const say=String(text||'').trim();
 if(!say||!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){v21SetVoiceStatus(statusId,'อุปกรณ์นี้ไม่รองรับเสียงอ่าน');return false}
 if(activeMedia){try{activeMedia.pause()}catch(e){}activeMedia=null}
 v21CancelVoice();const stamp=++v21SpeechSeq;
 const voices=v21VoiceList(), short=code.slice(0,2).toLowerCase();
 const voice=voices.find(x=>x.lang?.toLowerCase().replace('_','-')===code.toLowerCase()&&x.localService)||voices.find(x=>x.lang?.toLowerCase().startsWith(short)&&x.localService)||voices.find(x=>x.lang?.toLowerCase().startsWith(short));
 if(voices.length&&!voice){v21SetVoiceStatus(statusId,'ยังไม่พบเสียงภาษา '+({th:'ไทย',en:'อังกฤษ',zh:'จีน'}[short]||code)+' ในเครื่อง กรุณาตรวจคู่มือการตั้งค่าเสียง');}
 const doSpeak=()=>{if(stamp!==v21SpeechSeq)return;try{
  const u=new SpeechSynthesisUtterance(say);v21Speech=u;u.lang=code;if(voice)u.voice=voice;u.volume=1;u.rate={ช้า:.77,ปกติ:.93,เร็ว:1.10}[settings().speed]||.93;
  v21SetVoiceStatus(statusId,'กำลังเตรียมเสียงอ่าน…');
  u.onstart=()=>{if(stamp!==v21SpeechSeq)return;v21SpeechStarted=true;clearTimeout(v21SpeechTimer);v21SetVoiceStatus(statusId,'🔊 กำลังอ่าน…')};
  u.onend=()=>{if(stamp!==v21SpeechSeq)return;clearTimeout(v21SpeechTimer);v21Speech=null;v21SetVoiceStatus(statusId,'อ่านจบแล้ว กดฟังซ้ำได้');if(after)after()};
  u.onerror=(e)=>{if(stamp!==v21SpeechSeq)return;clearTimeout(v21SpeechTimer);v21Speech=null;v21SetVoiceStatus(statusId,'เสียงอ่านไม่สำเร็จ ลองกดฟังอีกครั้งหรือตรวจการตั้งค่าเสียงภาษาไทยในคู่มือ')};
  if(speechSynthesis.paused)speechSynthesis.resume();
  speechSynthesis.speak(u);
  if(!v21SpeechStarted)v21SpeechTimer=setTimeout(()=>{if(stamp===v21SpeechSeq&&!v21SpeechStarted){v21SetVoiceStatus(statusId,'ยังไม่ได้ยินเสียง? ลองกดฟังซ้ำ เพิ่มระดับเสียงสื่อ หรือดาวน์โหลดเสียงภาษาไทยในเครื่อง')}} ,4200);
  return true;
 }catch(e){v21SetVoiceStatus(statusId,'เปิดเสียงไม่ได้ กรุณากดลองอีกครั้ง');return false}};
 return doSpeak();
};
function cleanSpeechText(s){return String(s).replaceAll('×',' คูณ ').replaceAll('÷',' หาร ').replaceAll('+',' บวก ').replaceAll('−',' ลบ ').replaceAll('= ?',' เท่ากับเท่าไร').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,' ').replace(/\s+/g,' ').trim();}
speakQuestion=function(i){let q=exam?.qs[i];if(!q)return;let lines=String(q.question).split('\n'),x=cleanSpeechText(lines[0]);if(q.kind==='match'){x+=' แตะด้านซ้าย แล้วแตะคู่ที่ถูกต้องทางขวา';if(q.topic==='จับคู่ภาพสัมพันธ์')x+=' แตะภาพด้านซ้ายเพื่อฟังคำถามของแต่ละภาพ';}let next=lines[1]||'';if(q.family==='vehicle-clue'&&next)x+=' '+cleanSpeechText(next);let targetCode=exam.subject==='eng'&&/^[A-Za-z][A-Za-z .?!'-]+$/.test(next)?'en-US':exam.subject==='chinese'&&/[\u4e00-\u9fff]/.test(next)?'zh-CN':null;const e=exam,pg=e.page;speak(x||'เลือกคำตอบที่ถูกต้อง','th-TH','qstatus'+i,targetCode?()=>{if(exam===e&&exam.page===pg)speak(next,targetCode,'qstatus'+i)}:null);};
speakOption=function(i,j){let q=exam?.qs[i];if(!q)return;let x=q.options[j],p=[...vehicleRows,...pictures].find(r=>r.icon===x);if(p)x=p.th;else if(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]\s*)+$/u.test(String(x))){let chars=Array.from(String(x)).filter(c=>/\p{Extended_Pictographic}/u.test(c));let a=[...vehicleRows,...pictures].find(r=>r.icon.replace(/\uFE0F/g,'')===chars[0]);if(a&&chars.every(c=>c===chars[0]))x=a.th+' จำนวน '+chars.length+' ภาพ';else x='ตัวเลือกที่ '+(j+1);}
 speak(x,q.kind==='listen'?(q.lang||'th-TH'):exam.subject==='eng'&&/^[A-Za-z .'-]+$/.test(x)?'en-US':exam.subject==='chinese'&&/[\u4e00-\u9fff]/.test(x)?'zh-CN':'th-TH','qstatus'+i);
};
const v21ExamQuestion=examQuestion;
examQuestion=function(q,i,kg){
 let html=v21ExamQuestion(q,i,kg);
 if(kg&&!html.includes('id="qstatus'+i+'"'))html=html.replace('</div><h3','</div><p id="qstatus'+i+'" class="v21-voice-status muted center" role="status">'+esc(v21SpeechId==='qstatus'+i?v21SpeechText:'')+'</p><h3');
 if(kg&&q.kind==='match'){
  html=html.replace('จับคู่ใหม่</button>','จับคู่ใหม่</button><div class="match-speak-row">'+q.right.map((v,j)=>'<button class="back small-btn" onclick="speakMatch('+i+','+j+')">🔊 ฟังตัวเลือก '+(j+1)+'</button>').join('')+'</div>');
 }
 return html;
};
function speakMatch(i,j){let q=exam?.qs[i];if(!q)return;let v=q.right[j],p=[...vehicleRows,...pictures].find(r=>r.icon===v);speak(p?.th||v,/[\u4e00-\u9fff]/.test(v)?'zh-CN':/^[a-zA-Z ]+$/.test(v)?'en-US':'th-TH','qstatus'+i)}
function testThaiVoice(){speak('สวัสดีค่ะ คุณครูพร้อมอ่านคำถามให้ฟังแล้วค่ะ','th-TH','voice-demo')}
// Festival calendar — Thai local date, accurate fixed holidays and dated lunar holidays.
const seasonPalettes={
 christmas:{accent:'#33765a',soft:'#e6f2e9',bg:'#f5f8f3',hero:'#dcefe1',ink:'#263d31',sub:'#62796b',line:'#dae5dc',art:['🎄','🎁','❄️']},
 newyear:{accent:'#987025',soft:'#fbefd7',bg:'#f9f7f2',hero:'#faeac2',ink:'#4d3923',sub:'#8b795f',line:'#efe3cc',art:['🎆','🎊','✨']},
 chinese:{accent:'#bb383b',soft:'#fce7df',bg:'#fff6ee',hero:'#ffe0d5',ink:'#542e30',sub:'#9b6260',line:'#f2dad0',art:['🐉','🧧','🏮']},
 songkran:{accent:'#277da4',soft:'#e2f3fa',bg:'#f1f9fc',hero:'#d9f3fc',ink:'#28435a',sub:'#608091',line:'#d9eaf0',art:['💦','🌺','🪣']},
 loy:{accent:'#6953a6',soft:'#ede6fa',bg:'#f7f4fc',hero:'#e3dcf8',ink:'#3b3157',sub:'#83759c',line:'#e6deef',art:['🪷','🕯️','🌙']},
 halloween:{accent:'#a85d28',soft:'#ffead5',bg:'#fff7f0',hero:'#ffe4c4',ink:'#503625',sub:'#9b795e',line:'#f1dfd0',art:['🎃','👻','🍬']},
 kids:{accent:'#5e62bd',soft:'#eae9ff',bg:'#f8f7ff',hero:'#e9e4ff',ink:'#34345e',sub:'#716da2',line:'#e6e2f5',art:['🎈','🧸','🧩']},
 teacher:{accent:'#a86b40',soft:'#fbebde',bg:'#fffaf4',hero:'#fae5cf',ink:'#5a3e32',sub:'#a17a64',line:'#eee2d6',art:['📚','🌷','✏️']},
 thai:{accent:'#9c742b',soft:'#f6ecd6',bg:'#faf7f0',hero:'#f5e6c5',ink:'#4c3c27',sub:'#8b7757',line:'#e9e1d2',art:['🇹🇭','🌿','✨']},
 buddhist:{accent:'#936e30',soft:'#f5eddc',bg:'#fbf8f1',hero:'#f5e7cc',ink:'#54452f',sub:'#8a7857',line:'#ece3d6',art:['🪷','🕯️','🌿']},
 mother:{accent:'#3c83af',soft:'#e1f1fb',bg:'#f5fbff',hero:'#dbeefd',ink:'#2a4357',sub:'#688799',line:'#dbe8ef',art:['💙','🌼','🤍']},
 father:{accent:'#926b25',soft:'#f9efd0',bg:'#fffaf0',hero:'#f8e8b7',ink:'#534121',sub:'#998356',line:'#efe4c7',art:['💛','🌼','🤍']},
 memorial:{accent:'#676e80',soft:'#eeedf0',bg:'#f6f6f8',hero:'#e8e9ef',ink:'#3e4150',sub:'#727482',line:'#dedee6',art:['🇹🇭','🌼','🤍']},
 literature:{accent:'#8a663d',soft:'#f6e9d5',bg:'#fffbf4',hero:'#f1e3c9',ink:'#4f3b26',sub:'#92785a',line:'#ebdfcc',art:['📜','📚','🎶']},
 language:{accent:'#a76847',soft:'#fce9de',bg:'#fff9f5',hero:'#f7e3d4',ink:'#553a30',sub:'#9b7863',line:'#efe1d7',art:['📖','✏️','🇹🇭']},
 science:{accent:'#4770af',soft:'#e5edff',bg:'#f5f8ff',hero:'#deebff',ink:'#2f4266',sub:'#6b82a5',line:'#dce5f6',art:['🚀','🪐','🔬']},
 nature:{accent:'#388160',soft:'#e0f2e8',bg:'#f4faf6',hero:'#d8f0df',ink:'#2c533d',sub:'#6a947d',line:'#dcece1',art:['🌍','🌱','🐘']},
 reading:{accent:'#725bb8',soft:'#ede5fd',bg:'#faf7ff',hero:'#eadffc',ink:'#4a3868',sub:'#8c78aa',line:'#e6dcf3',art:['📚','📖','✨']},
 math:{accent:'#3779a7',soft:'#e4f3fd',bg:'#f4faff',hero:'#dceefb',ink:'#2e4861',sub:'#6b879c',line:'#dbe9f3',art:['🔢','📐','⭐']},
 love:{accent:'#b65375',soft:'#fce6ed',bg:'#fff6f9',hero:'#f9dce9',ink:'#66394b',sub:'#a57689',line:'#efdee6',art:['❤️','💝','🌷']}
};
const fixedSeasons=[
 [1,1,'ปีใหม่','สวัสดีปีใหม่','เริ่มต้นปีใหม่ด้วยการเรียนรู้สิ่งใหม่','newyear',7,1],
 [1,16,'วันครู','ขอบคุณคุณครู','น้อมระลึกถึงครูผู้ให้ความรู้','teacher',0,0],
 [2,14,'วันวาเลนไทน์','ส่งต่อความรักและมิตรภาพ','แบ่งปันความสุขให้เพื่อน ๆ','love',7,0],
 [3,13,'วันช้างไทย','รักและรู้จักช้างไทย','เรียนรู้เรื่องสัตว์และการอนุรักษ์','nature',0,0,['🐘','🌿','🌱']],
 [3,14,'วันคณิตศาสตร์สากล','สนุกกับคณิตศาสตร์','ตัวเลขรอบตัวเราเต็มไปด้วยเรื่องน่าค้นหา','math',0,0],
 [4,2,'วันรักการอ่าน','เปิดหนังสือ เปิดโลก','อ่านวันละนิด เก่งขึ้นทุกวัน','reading',0,0],
 [4,6,'วันจักรี','วันจักรี','เรียนรู้ประวัติศาสตร์ไทยด้วยความเคารพ','thai',0,0],
 [4,13,'วันสงกรานต์','สวัสดีปีใหม่ไทย','สืบสานประเพณีไทยและเรียนรู้อย่างสนุก','songkran',7,2],
 [4,22,'วันคุ้มครองโลก','ช่วยกันดูแลโลก','เริ่มจากสิ่งเล็ก ๆ รอบตัวเรา','nature',0,0],
 [4,23,'วันหนังสือโลก','หนังสือพาเราไปได้ทุกที่','วันนี้ลองอ่านเรื่องใหม่กันเถอะ','reading',0,0],
 [5,4,'วันฉัตรมงคล','วันฉัตรมงคล','เรียนรู้ความสำคัญของวันสำคัญของไทย','thai',0,0],
 [6,3,'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี','วันสำคัญของไทย','น้อมรำลึกด้วยความเคารพ','thai',0,0],
 [6,5,'วันสิ่งแวดล้อมโลก','รักษ์ธรรมชาติ','ลดขยะและดูแลสิ่งแวดล้อมไปด้วยกัน','nature',0,0],
 [6,26,'วันสุนทรภู่','วันสุนทรภู่','สนุกกับภาษาไทย กลอน และพระอภัยมณี','literature',0,0],
 [7,28,'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว','วันสำคัญของไทย','เรียนรู้วันสำคัญของประเทศไทย','thai',0,0],
 [7,29,'วันภาษาไทยแห่งชาติ','รักภาษาไทย','อ่าน เขียน และใช้ภาษาไทยอย่างสร้างสรรค์','language',0,0],
 [8,12,'วันแม่แห่งชาติ','รักแม่และครอบครัว','ส่งต่อความรักและความกตัญญู','mother',0,0],
 [8,18,'วันวิทยาศาสตร์แห่งชาติ','นักวิทยาศาสตร์ตัวน้อย','ตั้งคำถาม ทดลอง และค้นหาคำตอบ','science',0,0],
 [9,28,'วันพระราชทานธงชาติไทย','ธงชาติไทย','เรียนรู้ความหมายของธงไตรรงค์','thai',0,0],
 [10,13,'วันนวมินทรมหาราช','วันนวมินทรมหาราช','น้อมรำลึกด้วยความเคารพ','memorial',0,0],
 [10,23,'วันปิยมหาราช','วันปิยมหาราช','น้อมรำลึกและเรียนรู้ประวัติศาสตร์ไทย','memorial',0,0],
 [10,31,'ฮาโลวีน','Happy Halloween','ผจญภัยกับโจทย์สนุก ๆ','halloween',7,0],
 [12,5,'วันพ่อแห่งชาติ','วันพ่อแห่งชาติ','ระลึกถึงความรักและความกตัญญูในครอบครัว','father',0,0],
 [12,10,'วันรัฐธรรมนูญ','วันรัฐธรรมนูญ','เรียนรู้หน้าที่และการอยู่ร่วมกัน','thai',0,0],
 [12,25,'คริสต์มาส','Merry Christmas!','มาสนุกกับการเรียนรู้ในเทศกาลแห่งความสุข','christmas',7,0]
];
// Verified Gregorian dates (actual observances, not substitute leave dates).
const thaiLunarDates={
 2026:[[3,3],[5,31],[7,29],[7,30],[11,24]],
 2027:[[2,21],[5,20],[7,18],[7,19],[11,13]]
};
const lunarSeasons=[
 ['วันมาฆบูชา','วันมาฆบูชา','เรียนรู้เรื่องความดีและการมีเมตตา','buddhist',0,0],
 ['วันวิสาขบูชา','วันวิสาขบูชา','เรียนรู้ความสำคัญของวันทางพระพุทธศาสนา','buddhist',0,0],
 ['วันอาสาฬหบูชา','วันอาสาฬหบูชา','เรียนรู้หลักความดีและการอยู่ร่วมกัน','buddhist',0,0],
 ['วันเข้าพรรษา','วันเข้าพรรษา','เรียนรู้ประเพณีเทียนพรรษา','buddhist',0,0],
 ['วันลอยกระทง','คืนวันเพ็ญแสนสุข','สืบสานประเพณีไทยและดูแลแม่น้ำ','loy',7,0]
];
function thaiToday(date=new Date()){
 let p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',calendar:'gregory',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(x=>[x.type,x.value]));
 return {year:+p.year,month:+p.month,day:+p.day};
}
function chineseNewYear(y){
 try{let fmt=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'UTC',month:'numeric',day:'numeric'});
 for(let i=0;i<62;i++){let d=new Date(Date.UTC(y,0,15+i));let p=Object.fromEntries(fmt.formatToParts(d).map(x=>[x.type,x.value]));if(p.month==='1'&&p.day==='1')return [d.getUTCMonth()+1,d.getUTCDate()];}}catch(e){}
 return ({2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3]})[y]||null;
}
function yearEvents(y){
 let arr=fixedSeasons.map(x=>[...x]);let janFirst=new Date(Date.UTC(y,0,1)).getUTCDay(),firstSat=1+(6-janFirst+7)%7;
 arr.push([1,firstSat+7,'วันเด็กแห่งชาติ','สุขสันต์วันเด็ก','สนุกกับการเรียนรู้และค้นหาความฝัน','kids',0,0]);
 const cn=chineseNewYear(y);if(cn)arr.push([...cn,'ตรุษจีน','ซินเจียยู่อี่','ขอให้มีความสุขและเรียนรู้เก่ง ๆ','chinese',7,2]);
 if(thaiLunarDates[y])for(let i=0;i<lunarSeasons.length;i++)arr.push([...thaiLunarDates[y][i],...lunarSeasons[i]]);
 return arr.map(([m,d,label,title,msg,palette,before,after,art])=>({m,d,label,title,msg,palette,before,after,art,date:Date.UTC(y,m-1,d),year:y}));
}
function activeSeason(date=new Date()){
 let day=thaiToday(date),cur=Date.UTC(day.year,day.month-1,day.day),ms=86400000;
 const events=[...yearEvents(day.year-1),...yearEvents(day.year),...yearEvents(day.year+1)].filter(e=>cur>=e.date-e.before*ms&&cur<=e.date+e.after*ms);
 // Actual day > ongoing period > approaching celebration. Respect national/remembrance observances on the date.
 events.sort((a,b)=>{const rank=e=>cur===e.date?3:cur>e.date?2:1;return rank(b)-rank(a)||Number(a.before>0)-Number(b.before>0)||Math.abs(cur-a.date)-Math.abs(cur-b.date)});
 return events[0]||null;
}
let festivalNow=null;
const oldApplyPrefs21=applyPrefs;
applyPrefs=function(){
 oldApplyPrefs21();
 festivalNow=view==='home'&&settings().festival!==false?activeSeason():null;
 const p=festivalNow?seasonPalettes[festivalNow.palette]:null;
 document.body.classList.toggle('v21-festival',!!p);
 for(const key of ['accent','soft','bg','hero','ink','sub','line']){
  if(p)document.body.style.setProperty('--fest-'+key,p[key]);else document.body.style.removeProperty('--fest-'+key);
 }
 if(p)document.querySelector('meta[name=theme-color]')?.setAttribute('content',p.bg);
};
const oldHome21=home;
home=function(){
 applyPrefs();oldHome21();
 let first=$('#app .hero'),k=first?.querySelector('.kicker');
 if(k)k.textContent='Smart Student V2.1';
 if(!first||!festivalNow)return;
 let f=festivalNow,p=seasonPalettes[f.palette],art=f.art||p.art;
 first.classList.add('v21-season-hero');
 if(k)k.textContent=f.label;
 first.querySelector('h1').textContent=f.title;
 first.querySelector('p').textContent=f.msg;
 first.querySelector('.hero-art').innerHTML='<span class="v21-scene-main">'+esc(art[0])+'</span><span class="v21-scene-extra">'+esc(art[1])+'</span><span class="v21-scene-tiny">'+esc(art[2])+'</span>';
 first.querySelector('h1').insertAdjacentHTML('beforebegin','<div class="v21-fest-name">สวัสดี '+esc(profile().name)+' 👋</div>');
};
// Change the theme even when a student leaves the home page open across midnight.
setInterval(()=>{if(view==='home'){let before=festivalNow?.label;let current=settings().festival!==false?activeSeason()?.label:undefined;if(before!==current)home()}},60000);
// A local teacher helper. An actual generative AI backend is deliberately not faked.
let teacherLog=[],teacherProfile='';let teacherVoiceEngine=null;
const teacherSample=['8 × 7 เท่ากับเท่าไร','12 + 15 = 27 ถูกไหม','cat แปลว่าอะไร','เมืองหลวงของญี่ปุ่นคืออะไร','พืชต้องการอะไรเพื่อเจริญเติบโต'];
const simpleKnowledge=[
 ['พืชต้องการอะไรเพื่อเจริญเติบโต','พืชต้องการน้ำ แสงแดด อากาศ และธาตุอาหารจากดินอย่างเหมาะสม'],
 ['ทำไมท้องฟ้าถึงเป็นสีฟ้า','แสงจากดวงอาทิตย์กระเจิงในบรรยากาศ แสงสีฟ้ากระเจิงได้มากกว่าแสงสีแดง จึงมองเห็นฟ้าเป็นสีฟ้าในเวลากลางวัน'],
 ['ทำไมฝนตก','น้ำระเหยเป็นไอน้ำ เมื่อเย็นลงไอน้ำกลั่นตัวเป็นหยดน้ำในเมฆ เมื่อหยดน้ำมีขนาดใหญ่พอจึงตกลงมาเป็นฝน'],
 ['โลกหมุนรอบดวงอาทิตย์กี่วัน','ประมาณ 365 วันกับอีกเกือบ 6 ชั่วโมง จึงมีการเพิ่มวันในปีอธิกสุรทินเพื่อให้ปฏิทินสอดคล้องกับฤดูกาล'],
 ['ทำไมต้องแปรงฟัน','การแปรงฟันช่วยกำจัดคราบอาหารและคราบจุลินทรีย์ ลดโอกาสฟันผุและปัญหาเหงือก'],
 ['สระภาษาไทยมีกี่รูป','แบบเรียนภาษาไทยใช้การนับรูปสระ 21 รูป และเสียงสระตามเกณฑ์การนับที่ใช้กันทั่วไป 32 เสียง ควรดูวิธีนับในหนังสือเรียนของชั้นเรียนประกอบ'],
 ['คำเป็นคำตายคืออะไร','คำเป็น ได้แก่ พยางค์ที่ออกเสียงสระยาวโดยไม่มีตัวสะกด หรือสะกดด้วยแม่กง กน กม เกย เกอว และกรณีสระ อำ ไอ ใอ เอา ส่วนคำตาย ได้แก่ พยางค์สระสั้นไม่มีตัวสะกด หรือสะกดแม่กก กด กบ'],
 ['วันสุนทรภู่ตรงกับวันไหน','26 มิถุนายนของทุกปี เป็นวันระลึกถึงกวีเอกสุนทรภู่'],
 ['ภาษาไทยวันภาษาไทยแห่งชาติ','วันภาษาไทยแห่งชาติตรงกับวันที่ 29 กรกฎาคมของทุกปี'],
 ['วันวิทยาศาสตร์แห่งชาติตรงกับวันไหน','18 สิงหาคมของทุกปี'],
 ['วันเด็กแห่งชาติตรงกับวันไหน','วันเสาร์ที่สองของเดือนมกราคมของทุกปี'],
 ['ทำไมต้องล้างมือ','การล้างมือด้วยสบู่และน้ำสะอาดช่วยกำจัดสิ่งสกปรกและเชื้อโรคที่อาจติดอยู่บนมือ'],
 ['สัตว์มีกระดูกสันหลังคืออะไร','สัตว์ที่มีกระดูกสันหลัง เช่น ปลา สัตว์สะเทินน้ำสะเทินบก สัตว์เลื้อยคลาน นก และสัตว์เลี้ยงลูกด้วยนม'],
 ['ประเทศไทยมีกี่ภาค','การแบ่งภูมิภาคมีหลายเกณฑ์ เช่น 6 ภาคตามภูมิศาสตร์ และเกณฑ์อื่นในแบบเรียน ให้ดูเกณฑ์ที่โจทย์กำหนด'],
 ['เศษส่วนคืออะไร','เศษส่วนแสดงจำนวนส่วนที่เลือกเทียบกับส่วนทั้งหมดที่แบ่งเท่ากัน เช่น 1/4 คือหนึ่งส่วนจากสี่ส่วนเท่า ๆ กัน'],
 ['เลขคู่คืออะไร','เลขคู่คือจำนวนเต็มที่หารด้วย 2 ลงตัว เช่น 0, 2, 4, 6, 8'],
 ['สามเหลี่ยมมีกี่ด้าน','สามเหลี่ยมมี 3 ด้านและ 3 มุม'],
 ['สี่เหลี่ยมมีกี่ด้าน','สี่เหลี่ยมมี 4 ด้านและ 4 มุม'],
 ['หน่วยของเวลา','1 นาที = 60 วินาที, 1 ชั่วโมง = 60 นาที, 1 วัน = 24 ชั่วโมง']
];
function normTeacher(t){return String(t||'').toLowerCase().replace(/[\s?!？。,.ๆ]/g,'').trim()}
function mathTeacher(q){
 const digits='๐๑๒๓๔๕๖๗๘๙';let text=String(q).replace(/[๐-๙]/g,c=>String(digits.indexOf(c))).replace(/คูณ|times|multiply/gi,'×').replace(/หาร|divide/gi,'÷').replace(/บวก|plus/gi,'+').replace(/ลบ|minus/gi,'−');
 let m=text.match(/(-?\d+(?:\.\d+)?)\s*([+×xX*÷/−-])\s*(-?\d+(?:\.\d+)?)(?:\s*(?:=|เท่ากับ)\s*(-?\d+(?:\.\d+)?))?/);
 if(!m)return null;
 if(/[+×xX*÷/−-]\s*-?\d/.test(text.slice(m.index+m[0].length))||/\d/.test(text.slice(0,m.index)))return 'ผู้ช่วยในเครื่องคำนวณได้ทีละสองจำนวน ลองแยกโจทย์เป็นขั้นตอน หรือให้คุณครูช่วยอธิบายลำดับการคำนวณและเศษส่วน';
 let a=Number(m[1]),b=Number(m[3]),op=m[2],r,reason;
 if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>1e9||Math.abs(b)>1e9)return 'ลองพิมพ์โจทย์ตัวเลขขนาดเล็กลงเพื่อฝึกคำนวณนะ';
 if(op==='+'){r=a+b;reason='นำจำนวน '+a+' มารวมกับ '+b;}
 else if(op==='−'||op==='-'){r=a-b;reason='เริ่มจาก '+a+' แล้วลบออก '+b;}
 else if(['×','x','X','*'].includes(op)){r=a*b;reason=a>=0&&b>0&&Number.isInteger(b)&&b<=10?'บวก '+a+' ซ้ำ '+b+' ครั้ง':'คูณ '+a+' ด้วย '+b;}
 else{if(b===0)return 'หารด้วยศูนย์ไม่ได้ เพราะไม่มีจำนวนที่คูณ 0 แล้วได้ตัวตั้งที่ไม่ใช่ 0 และ 0 ÷ 0 ก็ไม่มีคำตอบที่กำหนดได้เพียงค่าเดียว';r=a/b;reason='แบ่ง '+a+' ออกเป็น '+b+' ส่วนเท่า ๆ กัน (ถ้าเป็นจำนวนบวก)';}
 let out=Number.isInteger(r)?String(r):String(Number(r.toPrecision(10)))+(Math.abs(r-Number(r.toPrecision(10)))>1e-12?' (ประมาณ)':'');
 const checked=m[4]!=null?(Math.abs(Number(m[4])-r)<1e-9?'ถูกต้องแล้ว เก่งมาก!\n':'เกือบแล้ว ลองดูวิธีคิดอีกครั้งนะ\n'):'';
 return checked+reason+'\n'+a+' '+op+' '+b+' = '+out+'\nตอบ '+out;
}
function teacherAnswer(q){
 const m=mathTeacher(q);if(m)return m;
 const n=normTeacher(q);
 for(const [x,y] of simpleKnowledge){let k=normTeacher(x);if(n===k||n===k+'ครับ'||n===k+'คะ'||n===k+'ค่ะ')return y}
 const langWord=q.match(/(?:คำว่า\s*)?([A-Za-z][A-Za-z -]{0,35}|[\u4e00-\u9fff]{1,12})\s*(?:แปลว่า|หมายถึง|คืออะไร|แปลไทย)/i);
 if(langWord){let word=langWord[1].trim().toLowerCase(),p=pictures.find(r=>r.en.toLowerCase()===word||r.zh===word),f=bank.find(r=>['eng','chinese'].includes(r.s)&&r.word.toLowerCase()===word);if(f)return f.word+' แปลว่า '+f.meaning+(f.extra?'\nคำอ่าน: '+f.extra:'');if(p)return langWord[1]+' แปลว่า '+p.th;}
 const thaiWord=q.match(/(?:คำว่า\s*)?([ก-๙]+)\s*(?:ภาษาอังกฤษ|ภาษาจีน)(?:ว่าอะไร|คืออะไร|เขียนว่าอะไร|แปลว่าอะไร)?/);
 if(thaiWord){let p=pictures.find(r=>r.th===thaiWord[1]);if(p)return thaiWord[1]+' '+(q.includes('จีน')?'ภาษาจีนคือ '+p.zh:'ภาษาอังกฤษคือ '+p.en);}
 if(q.includes('เมืองหลวง')){
  const rows=bank.filter(r=>r.cat==='เมืองหลวง');
  let f=rows.find(r=>n.includes(normTeacher(r.meaning))&&q.includes('ประเทศ'))||rows.find(r=>n.includes(normTeacher(r.meaning)))||rows.find(r=>n.includes(normTeacher(r.word)));
  if(f)return f.word+' เป็นเมืองหลวงของประเทศ'+f.meaning;
 }
 for(const f of bank){if(!['eng','chinese','general'].includes(f.s)&&normTeacher(f.word).length>=3&&(n===normTeacher(f.word)+'คืออะไร'||n===normTeacher(f.word)+'หมายถึงอะไร'||n==='อะไรคือ'+normTeacher(f.word)))return f.word+' หมายถึง '+f.meaning+(f.extra?'\n'+f.extra:'');}
 return 'ข้อนี้อยู่นอกคลังความรู้ที่มีในเครื่อง คุณครูผู้ช่วยยังตอบไม่ได้อย่างมั่นใจนะ\nลองถามเป็นคำสั้น ๆ เช่น “8 × 7”, “cat แปลว่าอะไร”, “เมืองหลวงของญี่ปุ่นคืออะไร” หรือถามคุณครูและผู้ปกครองเพิ่มเติมได้เลย';
}
function teacherSubmit(){
 let input=$('#teacher-input'),q=input?.value.trim();if(!q)return;
 if(q.length>300){alert('กรุณาพิมพ์คำถามไม่เกิน 300 ตัวอักษร');return}
 let privacy=/(รหัสผ่าน|เลขบัตรประชาชน|เลขบัญชีธนาคาร|\b\d{13}\b)/.test(q);
 let a=privacy?'อย่าพิมพ์รหัสผ่าน เลขบัตรประชาชน หรือข้อมูลส่วนตัวลงในช่องถามคำถามนะ ลองถามเฉพาะเนื้อหาการเรียน':teacherAnswer(q);
 teacherLog.push({q:privacy?'[ไม่บันทึกข้อความส่วนตัว]':q,a});teacherLog=teacherLog.slice(-12);
 teacherPage();window.setTimeout(()=>document.getElementById('teacher-last')?.scrollIntoView({behavior:'smooth',block:'center'}),50);
}
function teacherExample(i){let e=$('#teacher-input');if(e){e.value=teacherSample[i];teacherSubmit()}}
function teacherSpeak(i){let row=teacherLog[i];if(row)speak(row.a,'th-TH','teacher-voice-'+i)}
function teacherDictate(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$('#teacher-mic-status').textContent='เบราว์เซอร์นี้ไม่รองรับการถอดเสียง กรุณาพิมพ์คำถาม';return}
 if(!confirm('การรู้จำเสียงอาจส่งเสียงไปยังบริการของเบราว์เซอร์ ควรมีผู้ปกครองดูแล ห้ามพูดข้อมูลส่วนตัว อนุญาตให้ใช้ไมโครโฟนหรือไม่?'))return;
 try{
  stopMedia();const r=new SR();teacherVoiceEngine=r;speechEngine=r;r.lang=$('#teacher-lang').value;r.interimResults=false;r.maxAlternatives=1;
  $('#teacher-mic-status').textContent='กำลังฟัง… พูดคำถามได้เลย';
  r.onresult=e=>{if(view!=='teacher'||teacherVoiceEngine!==r)return;let v=e.results[0][0].transcript;$('#teacher-input').value=v.slice(0,300);$('#teacher-mic-status').textContent='ตรวจคำที่ได้ยิน แล้วกดส่ง'};
  r.onerror=()=>{if(view==='teacher'&&teacherVoiceEngine===r)$('#teacher-mic-status').textContent='รับเสียงไม่สำเร็จ กรุณาตรวจสิทธิ์ไมโครโฟนหรือพิมพ์คำถาม'};
  r.onend=()=>{if(teacherVoiceEngine===r){teacherVoiceEngine=null;let el=$('#teacher-mic-status');if(el&&el.textContent.startsWith('กำลังฟัง'))el.textContent='ไม่พบคำพูด ลองใหม่หรือพิมพ์คำถาม'}if(speechEngine===r)speechEngine=null};
  r.start();
 }catch(e){teacherVoiceEngine=null;speechEngine=null;$('#teacher-mic-status').textContent='เปิดไมโครโฟนไม่สำเร็จ'}
}
function teacherPage(){
 if(teacherProfile!==profile().id){teacherProfile=profile().id;teacherLog=[];}
 mainContent('<div class="row"><h1 class="bighead">🤖 AI คุณครู</h1><span class="badge-v2">'+esc(profile().grade)+'</span></div><div class="teacher-intro panel"><b>คุณครูผู้ช่วยในเครื่อง</b><p class="muted">ยังไม่ได้เชื่อมต่อ AI ออนไลน์ ตอบโจทย์คำนวณ คำศัพท์ และคำถามที่มีในคลังความรู้ ไม่ส่งคำถามไปยังเซิร์ฟเวอร์</p><p class="muted">ไม่ควรบอกชื่อจริง ที่อยู่ รหัสผ่าน หรือข้อมูลติดต่อ</p></div><div class="panel teacher-chat"><div class="teacher-answer"><b>สวัสดีค่ะ 👋</b><p>วันนี้อยากถามอะไรเกี่ยวกับการเรียน?</p></div>'+teacherLog.map((r,i)=>'<div class="teacher-user">'+esc(r.q)+'</div><div class="teacher-answer" '+(i===teacherLog.length-1?'id="teacher-last"':'')+'><b>คุณครูผู้ช่วย</b><p>'+esc(r.a).replace(/\n/g,'<br>')+'</p><button class="back small-btn" onclick="teacherSpeak('+i+')">🔊 ฟังคำตอบ</button><div id="teacher-voice-'+i+'" class="muted" role="status"></div></div>').join('')+(!teacherLog.length?'<div class="teacher-samples">'+teacherSample.map((x,i)=>'<button class="btn" onclick="teacherExample('+i+')">'+esc(x)+'</button>').join('')+'</div>':'')+'</div><div class="panel"><label for="teacher-input">ถามคุณครู</label><textarea id="teacher-input" rows="3" maxlength="300" placeholder="พิมพ์คำถาม เช่น 8 × 7 เท่ากับเท่าไร"></textarea><div class="row" style="margin-top:8px"><select id="teacher-lang" style="max-width:115px" aria-label="ภาษาสำหรับพูด"><option value="th-TH">ไทย</option><option value="en-US">English</option><option value="zh-CN">中文</option></select><button class="btn" onclick="teacherDictate()">🎙️ พูด</button><button class="primary" onclick="teacherSubmit()">ส่งคำถาม ↑</button></div><div id="teacher-mic-status" class="muted" role="status"></div><p class="muted">การถ่ายรูปให้ AI อ่านการบ้านและการสนทนาแบบอิสระจะพร้อมเมื่อเชื่อมระบบ AI ภายนอกอย่างปลอดภัย</p>'+(teacherLog.length?'<button class="back" onclick="teacherLog=[];teacherPage()">ล้างบทสนทนา</button>':'')+'</div>');
}
// Help and settings — keep user-facing changes in a visible release history.
const guideItems=[
 ['👤','ตั้งโปรไฟล์และชื่อเล่น',['เข้าหน้าตั้งค่า','เลือกผู้เรียนเดิม หรือกดเพิ่มผู้เรียน','ใส่ชื่อเล่นและระดับชั้นเริ่มต้น แล้วกดบันทึก'],'ชื่อเล่นจะอยู่บนหน้าสรุปคะแนนและประวัติการเรียน'],
 ['🏫','เลือกชั้นและวิชา',['ไปหน้าหลัก เลือกระดับชั้น อ.1 ถึง ม.6','รายการวิชาจะปรากฏหลังเลือกชั้น','เลือกวิชาและระดับง่าย ปานกลาง หรือยาก จากนั้นกดเริ่มทำแบบทดสอบ'],'แต่ละชุดมี 30 ข้อ เมื่อครบทุกข้อระบบจะตรวจคะแนนทันที'],
 ['📖','ทำแบบทดสอบแบบหนังสือ',['เลือกคำตอบที่คิดว่าถูก','กดถัดไปทางขวา หรือก่อนหน้าทางซ้าย','ตัวเลขตรงกลางคือหน้าปัจจุบัน/จำนวนหน้าทั้งหมด'],'กลับไปแก้คำตอบได้ก่อนทำครบ 30 ข้อ'],
 ['🧩','จับคู่ภาพ',['แตะภาพด้านซ้ายหนึ่งภาพ','แตะคู่ที่ถูกต้องทางขวา','ทำจนครบทุกคู่ แล้วกดถัดไป'],'หากต้องการแก้ทั้งหมดของข้อนั้น ให้กดจับคู่ใหม่'],
 ['🔊','ฟังเสียงอ่านและฝึกฟัง',['เด็กอนุบาลจะได้ยินคำถามเมื่อเริ่มและเปลี่ยนข้อ หากเปิดเสียงอัตโนมัติและเครื่องรองรับ','กดฟังคำถามหรือฟังตัวเลือกเพื่อฟังซ้ำ','วิชาฝึกฟังเสียง ให้กดลำโพงกลางหน้าก่อนเลือกคำตอบ'],'เสียงบันทึกจริง 33 คลิปในวิชาฝึกฟังเล่นจากไฟล์ที่ฝังในแอป ไม่ใช่เสียงสังเคราะห์ของเครื่อง'],
 ['🎙️','ฝึกอ่านออกเสียง',['เลือกรายวิชาฝึกอ่านออกเสียง แล้วเลือกไทย อังกฤษ หรือจีน','ฟังเสียงตัวอย่างก่อนอ่าน','กดไมค์ค้าง รอข้อความพร้อมแล้วจึงพูด ปล่อยเมื่ออ่านจบ หากข้อความตรงและเป็นผลสุดท้ายจะบันทึกเอง ส่วนข้อความเบื้องต้นหรือไม่ตรงให้ตรวจและยืนยัน หรือแตะเริ่ม/หยุดเป็นทางเลือก'],'หากระบบไม่รองรับหรืออ่านคลาดเคลื่อน ให้ผู้ปกครองช่วยประเมิน อย่าถือผลรู้จำเสียงเป็นการประเมินการออกเสียงทางคลินิก'],
 ['🏆','ผลสอบและเฉลย',['เมื่อส่งครบ 30 ข้อ ระบบแสดงผลและชื่อเล่น','เปิดหนังสือเฉลยเพื่อดูคำตอบและเหตุผล','เลือกดูเฉพาะข้อผิดได้'],'หน้า ผลการเรียน ใช้ดูประวัติและวิชาที่ควรฝึกเพิ่ม'],
 ['🤖','AI คุณครู',['เปิดเมนู AI คุณครู แยกจากการสอบ','พิมพ์คำถามหรือกดพูดหากอุปกรณ์รองรับ','กดฟังคำตอบเพื่อให้ระบบอ่านคำอธิบาย'],'รุ่นนี้เป็นผู้ช่วยในเครื่องจากกฎคำนวณและคลังความรู้ ยังไม่ใช่ AI สนทนาอิสระหรืออ่านรูปการบ้าน'],
 ['🎮','เกมพักสมอง',['เปิดหน้าเกม เลือก OX หรือจับคู่ภาพ','OX เลือกเล่นกับระบบหรือเล่นสองคน','เกมจับคู่ เปิดภาพทีละสองใบและหาคู่'],'ควรแบ่งเวลาเล่นเกมและพักสายตา'],
 ['🗓️','ธีมเทศกาล',['เปิดหรือปิดธีมเทศกาลได้ที่ ตั้งค่า > การแสดงผล','เทศกาลที่มีช่วงเตรียมงานจะแสดงล่วงหน้า 7 วัน วันสำคัญจะแสดงตามวันจริง','ธีมเปลี่ยนเฉพาะหน้าหลักตามเวลาไทย'],'ถ้าวันสำคัญหลายวันตรงกัน ระบบให้ความสำคัญกับวันจริงก่อน ธีมจันทรคติไทยมีข้อมูลปี 2569 และ 2570 ต้องอัปเดตวันในปีถัดไป'],
 ['💾','สำรองและกู้คืนข้อมูล',['ไปที่ตั้งค่า > จัดการข้อมูล','กดสำรองข้อมูล แล้วเก็บไฟล์ JSON ในที่ปลอดภัย','เมื่อเปลี่ยนเครื่อง ให้กดกู้คืนข้อมูลและเลือกไฟล์สำรอง'],'ข้อมูลไม่ซิงก์ข้ามเครื่อง และอาจหายเมื่อล้างข้อมูลเว็บไซต์ ควรสำรองก่อนอัปเดตหรือล้างข้อมูล']
];
function headExtra(title){return '<button class="back" onclick="go(\'settings\')">‹ กลับตั้งค่า</button><h1 class="bighead">'+title+'</h1>'}

function guideVisual(title){
 const sequences={
 'ตั้งโปรไฟล์และชื่อเล่น':['⚙️ ตั้งค่า','👤 ชื่อเล่น','✓ บันทึก'],
 'เลือกชั้นและวิชา':['อ.3','🚗 ยานพาหนะ','▶ เริ่มทำข้อสอบ'],
 'ทำแบบทดสอบแบบหนังสือ':['‹ ก่อนหน้า','2 / 30','ถัดไป ›'],
 'จับคู่ภาพ':['🚗','↔','รถยนต์'],
 'ฟังเสียงอ่านและฝึกฟัง':['🔊 ฟังคำถาม','👂 ฟังให้จบ','✓ เลือก'],
 'ฝึกอ่านออกเสียง':['🔊 ฟังตัวอย่าง','🎙️ กดค้างแล้วพูด','✓ ปล่อยและตรวจคำ'],
 'ผลสอบและเฉลย':['🏆 27/30','📖 เฉลย','📊 ผลการเรียน'],
 'AI คุณครู':['🤖 AI คุณครู','💬 พิมพ์คำถาม','↑ ส่ง'],
 'เกมพักสมอง':['🎮 เกม','❌⭕ OX','🧩 จับคู่'],
 'ธีมเทศกาล':['📅 วันสำคัญ','🎄 เปลี่ยนธีม','⌂ กลับหน้าหลัก'],
 'สำรองและกู้คืนข้อมูล':['⚙️ ตั้งค่า','💾 สำรอง','⬆️ กู้คืน']
 };
 return sequences[title]?'<div class="guide-figure" aria-label="ตัวอย่างหน้าจอ">'+sequences[title].map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'';
}
function guidePage(){mainContent(headExtra('📖 คู่มือการใช้งาน')+guideItems.map(([ic,title,steps,note])=>'<details class="panel v21-guide"><summary><span class="guide-ico">'+ic+'</span><b>'+esc(title)+'</b></summary>'+guideVisual(title)+'<ol>'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><div class="notice">'+esc(note)+'</div></details>').join('')+'<div class="panel"><h3>🔊 หากเสียงไม่ทำงาน</h3><ol class="v21-steps"><li>เปิดเว็บไซต์ใน Safari หรือ Chrome โดยตรง ไม่ใช้หน้าเว็บที่เปิดในแอปอื่น หากกำลังเปิดจาก Facebook ให้เลือกเปิดในเบราว์เซอร์</li><li>เพิ่มระดับเสียงสื่อ ตรวจอุปกรณ์ Bluetooth และกดฟังคำถามหนึ่งครั้ง</li><li>บน iPhone ลองไปที่ การตั้งค่า > การช่วยการเข้าถึง > เนื้อหาที่พูด (หรือการอ่านและการพูด) > เสียง แล้วเลือกดาวน์โหลดเสียงไทย หากชื่อเมนูต่างกัน ให้ค้นหา “เสียงอ่าน” ในการตั้งค่า</li><li>กลับมาที่แอป เปิดอ่านคำถามอัตโนมัติ แล้วกดทดสอบเสียง</li><li>หากยังไม่ได้ยินเสียง ให้ลองเปลี่ยนเบราว์เซอร์หรืออุปกรณ์ ระบบขึ้นกับเสียงที่อุปกรณ์รองรับ</li></ol><button class="secondary wide" onclick="testThaiVoice()">🔊 ทดสอบเสียงภาษาไทย</button><p class="muted" id="voice-demo" role="status"></p></div>')}
function cautionPage(){mainContent(headExtra('⚠️ คำแนะนำและข้อควรระวัง')+'<div class="panel"><h3>💡 คำแนะนำสำหรับเด็กและผู้ปกครอง</h3><ul class="v21-steps"><li>เลือกชั้นและระดับความยากให้เหมาะกับเด็ก</li><li>อ่านหรือฟังโจทย์ให้จบก่อนตอบ ทบทวนเฉลยเพื่อเข้าใจวิธีคิด ไม่จำเพียงคำตอบ</li><li>ให้เด็กพักสายตาและสลับทำกิจกรรมอื่น ไม่กดดันเรื่องคะแนน</li><li>ใช้ผลการเรียนประกอบการสังเกตพัฒนาการ และสอบถามครูเมื่อไม่เข้าใจ</li></ul></div><div class="panel"><h3>⚠️ ข้อควรระวัง</h3><ul class="v21-steps"><li>แอปเป็นสื่อเสริมการเรียน ไม่ใช่ข้อสอบทางการ โจทย์ส่วนใหญ่จัดทำขึ้นใหม่ ไม่ใช่คลังข้อสอบแข่งขันย้อนหลังทั้งหมด</li><li>โจทย์หรือเฉลยอาจคลาดเคลื่อน ให้ตรวจสอบกับหนังสือและคุณครู</li><li>คะแนนไม่ได้บอกสติปัญญาหรือความสามารถทั้งหมด แบบทดสอบเชาวน์ปัญญาไม่ใช่การวัด IQ มาตรฐาน</li><li>ผู้ช่วยในเครื่องและ AI ภายนอก (เมื่อมี) อาจตอบผิด ไม่ใช้แทนการตัดสินใจของครูหรือผู้ปกครอง</li><li>การรู้จำเสียงอาจผิดพลาดตามสำเนียง เสียงรบกวน และการรองรับของเครื่อง ไม่ใช่การวินิจฉัยปัญหาการพูด</li><li>แอปไม่เก็บไฟล์เสียง แต่บริการรู้จำเสียงของเบราว์เซอร์อาจประมวลผลเสียงผ่านอินเทอร์เน็ต ต้องได้รับอนุญาตจากผู้ปกครองก่อนใช้</li><li>ใช้ชื่อเล่นเท่านั้น ไม่ใส่ชื่อจริง ที่อยู่ เบอร์โทรศัพท์ รหัสผ่าน หรือเอกสารส่วนบุคคล</li><li>ประวัติบันทึกในเบราว์เซอร์ที่ใช้อยู่ ไม่ได้ส่งไปยังผู้ดูแลหรือซิงก์ข้ามเครื่อง หากล้างข้อมูลอาจสูญหาย</li><li>ตรวจแหล่งที่มาและสิทธิ์การใช้ก่อนนำเข้าข้อสอบจากภายนอก</li></ul></div><button class="secondary wide" onclick="go(\'guide\')">📖 อ่านคู่มือการใช้งาน</button>')}
function changelogPage(){mainContent(headExtra('🕘 ประวัติการอัปเดต')+'<div class="panel"><div class="row"><h3>Smart Student V2.1</h3><span class="badge-good">เวอร์ชันนี้</span></div><p class="muted">'+V21_DATE+'</p><ul class="v21-steps"><li>คละข้อสอบอนุบาลตามรูปแบบโจทย์ และลดข้อซ้ำ โดยชุดยานพาหนะมี 6 แบบอย่างละ 5 ข้อเมื่อใช้คลังของแอป</li><li>เพิ่มยานพาหนะทั้งทางบก ทางน้ำ ทางอากาศและอวกาศ</li><li>ปรับกลไกอ่านคำถามอัตโนมัติ และเพิ่มสถานะเสียง ปุ่มฟังตัวเลือกจับคู่ และทดสอบเสียง</li><li>ปรับธีมหน้าหลักตามเทศกาลและวันสำคัญของไทย/สากล พร้อมเปิด–ปิดได้</li><li>เพิ่ม AI คุณครู (ผู้ช่วยออฟไลน์ ยังไม่เชื่อม AI ภายนอก)</li><li>เพิ่มคู่มือ คำแนะนำ ข้อควรระวัง และประวัติอัปเดต</li></ul></div><div class="panel"><h3>Smart Student V2.0</h3><p class="muted">19 ธันวาคม 2569</p><ul class="v21-steps"><li>เลือกชั้นก่อนแสดงวิชา ชื่อเล่นแยกโปรไฟล์</li><li>ข้อสอบรูปแบบหนังสือ จับคู่ภาพ ฝึกอ่าน 3 ภาษาและฝึกฟังเสียงจริง 33 คลิป</li><li>แบบฝึกเชาวน์ปัญญา สรุปผลหลายระดับ เฉลยพร้อมเหตุผล</li><li>ดูประวัติและวิชาที่ยังไม่ได้ฝึก เกม OX และจับคู่</li></ul></div><div class="panel"><h3>Smart Student V1.0</h3><p class="muted">เวอร์ชันแรก</p><ul class="v21-steps"><li>แบบฝึกหัดแยกชั้นและวิชา เลือกความยาก 3 ระดับ</li><li>30 ข้อต่อชุด ตรวจคำตอบพร้อมสรุปคะแนน</li></ul></div>')}
// One expanded topic at a time, including browsers without native details grouping.
function oneTopicAtATime(root, selector){
 const sections=[...root.querySelectorAll(selector)];
 sections.forEach(section=>{
  section.addEventListener('toggle',()=>{
   if(section.open)sections.forEach(other=>{if(other!==section)other.open=false});
  });
 });
}
function calendarHistoryDetails(event){
 const note=calendarHistory[event.label];
 if(!note)return '';
 return '<div class="calendar-history"><h4>ประวัติความเป็นมา</h4><p>'+esc(note[0])+'</p><h4>ความสำคัญ</h4><p>'+esc(note[1])+'</p><a class="calendar-source" href="'+esc(note[3])+'" target="_blank" rel="noopener noreferrer">แหล่งข้อมูล: '+esc(note[2])+' ↗</a></div>';
}
function calendarPage(){
 let y=thaiToday().year;let rows=yearEvents(y).sort((a,b)=>a.date-b.date);
 mainContent(headExtra('📅 วันสำคัญและเทศกาล')+'<div class="panel"><h3>ปฏิทินปี '+(y+543)+'</h3><p class="muted">เทศกาลที่เหมาะสมเปลี่ยนธีมล่วงหน้า 7 วัน วันสำคัญและวันรำลึกแสดงตามวันจริง</p>'+rows.map(f=>'<details class="calendar-topic topic-fold" name="calendar-topic"><summary><span class="calendar-art">'+esc((f.art||seasonPalettes[f.palette].art)[0])+'</span><b>'+esc(f.label)+'</b></summary><div class="topic-content"><b>วันที่ '+new Date(f.date).toLocaleDateString('th-TH',{timeZone:'UTC',day:'numeric',month:'long'})+'</b>'+calendarHistoryDetails(f)+'<p class="muted calendar-period">'+(f.before?'เริ่มเปลี่ยนธีมล่วงหน้า '+f.before+' วัน':'เปลี่ยนธีมเฉพาะวันสำคัญ')+'</p></div></details>').join('')+'</div><details class="panel calendar-topic topic-fold" name="calendar-topic"><summary><b>แหล่งข้อมูลปฏิทิน</b></summary><div class="topic-content"><p class="muted">วันทางจันทรคติไทยตรวจสอบสำหรับ พ.ศ. 2569–2570 เท่านั้น ไม่เดาวันเมื่อไม่มีข้อมูลยืนยัน</p><p><a href="https://www.asean.or.jp/en/learn-about-asean-japan/public-holidays-thailand/" target="_blank" rel="noopener noreferrer">ASEAN-Japan Centre: วันหยุดปี 2569</a></p><p><a href="https://www.timeanddate.com/holidays/thailand/2027" target="_blank" rel="noopener noreferrer">ปฏิทินวันสำคัญไทยปี 2570</a></p><p><a href="https://pscd.prd.go.th/th/content/category/detail/id/36/iid/558420" target="_blank" rel="noopener noreferrer">กรมประชาสัมพันธ์: วันลอยกระทง 2569</a></p><p><a href="https://horoscope.trueid.net/detail/Zyxx19AV2d7y" target="_blank" rel="noopener noreferrer">ปฏิทินวันพระปี 2570</a></p></div></details>');
 oneTopicAtATime($('#app'),'.calendar-topic');
}
const oldSettings21=settingsPage;
settingsPage=function(){
 oldSettings21();
 const panels=[...$('#app').querySelectorAll('.panel')],voice=panels.find(x=>x.textContent.includes('การตั้งค่าเสียง')),theme=panels.find(x=>x.textContent.includes('การแสดงผล'));
 if(voice)voice.insertAdjacentHTML('beforeend','<button class="secondary wide" onclick="testThaiVoice()">🔊 ทดสอบเสียงภาษาไทย</button><div id="voice-demo" class="muted" role="status"></div><button class="back" onclick="go(\'guide\')">เสียงไม่ทำงาน? ดูวิธีแก้ไข ›</button>');
 if(theme)theme.insertAdjacentHTML('beforeend','<label class="checkline" style="margin-top:12px"><input type="checkbox" '+(settings().festival!==false?'checked':'')+' onchange="setPref(\'festival\',this.checked)"> เปลี่ยนธีมเทศกาลอัตโนมัติบนหน้าหลัก</label><button class="secondary wide" onclick="go(\'calendar\')">📅 ดูวันสำคัญและเทศกาล</button>');
 let last=$('#app > p:last-child');if(last)last.remove();
 $('#app').insertAdjacentHTML('beforeend','<div class="panel"><h3>ข้อมูลและความช่วยเหลือ</h3>'+[['guide','📖','คู่มือการใช้งาน'],['caution','⚠️','คำแนะนำและข้อควรระวัง'],['changelog','🕘','ประวัติการอัปเดต']].map(([v,ic,n])=>'<button class="v21-settings-link" onclick="go(\''+v+'\')"><span>'+ic+'</span><b>'+n+'</b><span>›</span></button>').join('')+'</div><p class="center muted">Smart Student V2.1</p>');
};
const oldRender21=render;
render=function(){
 oldRender21();
 const nav=$('#nav');
 const settingsBtn=[...nav.querySelectorAll('button')].find(b=>b.textContent.includes('ตั้งค่า'));
 if(settingsBtn)settingsBtn.insertAdjacentHTML('beforebegin','<button class="'+(view==='teacher'?'active':'')+'" onclick="go(\'teacher\')"><span>🤖</span>AI คุณครู</button>');
 if(['guide','caution','changelog','calendar'].includes(view))settingsBtn?.classList.add('active');
 const custom={teacher:teacherPage,guide:guidePage,caution:cautionPage,changelog:changelogPage,calendar:calendarPage};custom[view]?.();
};

// Read contextual prompts for kindergarten matching without revealing the answer.
const selectMatchLeftAudit22=selectMatchLeft;
selectMatchLeft=function(i,j){selectMatchLeftAudit22(i,j);const q=exam?.qs[i];if(q&&q.topic==='จับคู่ภาพสัมพันธ์'&&settings().auto){const v=String(q.left[j]||'');const cue=cleanSpeechText(v);if(cue)speak(cue,'th-TH','qstatus'+i)}};
