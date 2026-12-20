"use strict";
// Smart Student 2.0 — compatible with the version 1 local database.
subjects.push(['read','🗣️','ฝึกพูดตาม','#e9e1fd'],['listen','🎧','ฝึกฟังเสียง','#dff5ea'],['iq','🧠','เชาวน์ปัญญา','#ffe9d8']);
const v2Defaults={auto:true,effects:true,speed:'ปกติ',limit:0,theme:'สว่าง',size:'ปกติ'};
function settings(){db.preferences={...v2Defaults,...(db.preferences||{})};return db.preferences}
let classSelected=false, chosenGrade=grade, language='อังกฤษ', iqType='ทั้งหมด', listenType='เสียงจริง', reviewIndex=0, historyPeriod='ทั้งหมด',histGrade='ทั้งหมด',histSubject='ทั้งหมด',histLevel='ทั้งหมด', bookInput=null, speechStatus='',speechEngine=null, activeMedia=null, speechToken=0, memoryTimer=null, expiryBusy=false, profilePromptDone=false, goStart=0;
const langCodes={ไทย:'th-TH',อังกฤษ:'en-US',จีน:'zh-CN'};
const iqTypes=['ทั้งหมด','ลำดับตัวเลข','ลำดับรูปภาพ','หาภาพที่แตกต่าง','มิติสัมพันธ์','ความจำ','คิดวิเคราะห์','หาความสัมพันธ์'];
const kidTiles=[['general','🧩','จับคู่ภาพ','จับคู่ภาพ','#eee4ff'],['general','🎨','สีและรูปทรง','สีและรูปทรง','#ffe6e9'],['math','🔢','นับจำนวน','นับจำนวน','#e5eeff'],['general','🔍','หาภาพที่แตกต่าง','หาภาพที่แตกต่าง','#fff0d4'],['general','🌈','เรียงลำดับ','เรียงลำดับ','#e1f4f0'],['math','⚖️','เปรียบเทียบ','เปรียบเทียบ','#e8ecff'],['math','➕','บวก–ลบจากภาพ','บวก–ลบจากภาพ','#e9e5fc'],['thai','📖','ภาษาไทย','ทั้งหมด','#ffe8dc'],['eng','🔤','ภาษาอังกฤษ','ทั้งหมด','#dff1ff'],['chinese','🇨🇳','ภาษาจีน','ทั้งหมด','#ffe2e4'],['sci','🐘','สัตว์และธรรมชาติ','ทั้งหมด','#e0f4e7'],['general','🚗','ยานพาหนะ','ยานพาหนะ','#dfeeff'],['general','🌍','ความรู้ทั่วไป','ทั้งหมด','#e5f4ee'],['read','🗣️','ฝึกพูดตาม','ทั้งหมด','#e9e1fd'],['listen','🎧','ฝึกฟังเสียง','ทั้งหมด','#dff5ea'],['iq','🧠','เชาวน์ปัญญา','ทั้งหมด','#ffe9d8']];
const kidTopics=['จับคู่ภาพ','สีและรูปทรง','นับจำนวน','หาภาพที่แตกต่าง','เรียงลำดับ','เปรียบเทียบ','บวก–ลบจากภาพ','ยานพาหนะ'];
const picGroups=[
['สัตว์','🐶|สุนัข|dog|狗;🐱|แมว|cat|猫;🐘|ช้าง|elephant|大象;🐰|กระต่าย|rabbit|兔子;🐮|วัว|cow|牛;🐷|หมู|pig|猪;🐴|ม้า|horse|马;🐑|แกะ|sheep|羊;🐔|ไก่|chicken|鸡;🦆|เป็ด|duck|鸭子;🐵|ลิง|monkey|猴子;🦁|สิงโต|lion|狮子;🐯|เสือ|tiger|老虎;🦒|ยีราฟ|giraffe|长颈鹿;🐸|กบ|frog|青蛙;🐟|ปลา|fish|鱼;🐢|เต่า|turtle|乌龟;🦋|ผีเสื้อ|butterfly|蝴蝶;🐝|ผึ้ง|bee|蜜蜂;🐧|เพนกวิน|penguin|企鹅;🐼|แพนด้า|panda|熊猫;🐊|จระเข้|crocodile|鳄鱼;🦓|ม้าลาย|zebra|斑马;🐬|โลมา|dolphin|海豚'],
['ผลไม้','🍎|แอปเปิล|apple|苹果;🍌|กล้วย|banana|香蕉;🍊|ส้ม|orange|橙子;🍇|องุ่น|grape|葡萄;🍉|แตงโม|watermelon|西瓜;🍓|สตรอว์เบอร์รี|strawberry|草莓;🍍|สับปะรด|pineapple|菠萝;🥭|มะม่วง|mango|芒果;🍒|เชอร์รี|cherry|樱桃;🍐|ลูกแพร์|pear|梨;🥝|กีวี|kiwi|猕猴桃;🍑|ลูกพีช|peach|桃子'],
['ยานพาหนะ','🚗|รถยนต์|car|汽车;🚌|รถโดยสาร|bus|公共汽车;🚂|รถไฟ|train|火车;✈️|เครื่องบิน|airplane|飞机;🚁|เฮลิคอปเตอร์|helicopter|直升机;🚲|จักรยาน|bicycle|自行车;🚑|รถพยาบาล|ambulance|救护车;🚒|รถดับเพลิง|fire engine|消防车;🚓|รถตำรวจ|police car|警车;🚜|รถแทรกเตอร์|tractor|拖拉机;🚕|แท็กซี่|taxi|出租车;🚀|จรวด|rocket|火箭'],
['ของใช้','📚|หนังสือ|books|书;✏️|ดินสอ|pencil|铅笔;✂️|กรรไกร|scissors|剪刀;☂️|ร่ม|umbrella|雨伞;🎒|กระเป๋า|backpack|书包;⏰|นาฬิกาปลุก|alarm clock|闹钟;🔑|กุญแจ|key|钥匙;🧸|ตุ๊กตาหมี|teddy bear|玩具熊;🪑|เก้าอี้|chair|椅子;☎️|โทรศัพท์|telephone|电话;🍽️|จานและช้อนส้อม|plate and cutlery|餐具;🧹|ไม้กวาด|broom|扫帚;🧤|ถุงมือ|gloves|手套;🧢|หมวกแก๊ป|cap|帽子;👟|รองเท้า|shoes|鞋子;🧦|ถุงเท้า|socks|袜子'],
['สี','🔴|สีแดง|red|红色;🔵|สีน้ำเงิน|blue|蓝色;🟢|สีเขียว|green|绿色;🟡|สีเหลือง|yellow|黄色;🟠|สีส้ม|orange color|橙色;🟣|สีม่วง|purple|紫色;⚪|สีขาว|white|白色;⚫|สีดำ|black|黑色;🟤|สีน้ำตาล|brown|棕色'],
['รูปทรง','🔺|สามเหลี่ยม|triangle|三角形;◼️|สี่เหลี่ยมจัตุรัส|square|正方形;⚪|วงกลม|circle|圆形;⬭|วงรี|oval|椭圆形;⭐|ดาว|star|星形;♦️|ข้าวหลามตัด|diamond shape|菱形;❤️|หัวใจ|heart|心形;⬟|ห้าเหลี่ยม|pentagon|五边形']
].map(([cat,s])=>s.split(';').map(x=>{let [icon,th,en,zh]=x.split('|');return {cat,icon,th,en,zh}}));
const pictures=picGroups.flat();
const pairsRelations=[['🐝','🌼','ผึ้งตอมดอกไม้'],['🐇','🥕','กระต่ายและแครอต'],['🐄','🥛','วัวให้นม'],['🐔','🥚','ไก่ออกไข่'],['🐟','🌊','ปลาอาศัยในน้ำ'],['🐛','🦋','หนอนผีเสื้อเติบโตเป็นผีเสื้อ'],['🌱','🌳','ต้นอ่อนเติบโตเป็นต้นไม้'],['🦷','🪥','แปรงสีฟันใช้ทำความสะอาดฟัน'],['🔑','🔒','กุญแจใช้ไขแม่กุญแจ'],['☔','🌧️','ร่มใช้กันฝน'],['👟','🧦','ถุงเท้าใช้สวมกับรองเท้า'],['✏️','📄','ดินสอใช้เขียนบนกระดาษ'],['🍽️','🍚','จานใช้ใส่อาหาร'],['🎁','🎀','ริบบิ้นใช้ผูกของขวัญ'],['👨‍🍳','🍳','พ่อครัวใช้กระทะทำอาหาร'],['👨‍🚒','🚒','นักดับเพลิงใช้รถดับเพลิง'],['👨‍⚕️','🏥','แพทย์ทำงานในโรงพยาบาล'],['👩‍🏫','📚','ครูใช้หนังสือในการสอน'],['🌻','☀️','พืชต้องการแสงอาทิตย์เพื่อสร้างอาหาร'],['🚲','🪖','ควรสวมหมวกนิรภัยเมื่อขี่จักรยาน'],['🛏️','😴','เตียงใช้สำหรับนอน'],['📷','🖼️','กล้องใช้ถ่ายภาพ'],['🎨','🖌️','พู่กันใช้ระบายสี'],['📖','👓','แว่นตาช่วยในการมองเห็นเวลาอ่านหนังสือ'],['🚗','🛞','รถยนต์มีล้อ'],['⛵','🌊','เรือแล่นในน้ำ'],['🧊','❄️','น้ำแข็งมีความเย็น'],['🏀','⛹️','บาสเกตบอลใช้ลูกบาส'],['🧤','✋','ถุงมือใช้สวมมือ'],['🧢','🙂','หมวกใช้สวมศีรษะ']];
const relationPrompts22=['ผึ้งตอมอะไร','กระต่ายกินผักชนิดใด','วัวให้อะไรที่ใช้ดื่ม','ไก่ออกอะไร','ปลาอาศัยอยู่ที่ใด','หนอนผีเสื้อโตเป็นอะไร','ต้นอ่อนโตเป็นอะไร','ใช้อะไรทำความสะอาดฟัน','กุญแจใช้ไขอะไร','ร่มใช้กันอะไร','สวมอะไรที่เท้าก่อนใส่รองเท้า','ดินสอใช้เขียนลงบนอะไร','จานใช้ใส่อาหารชนิดใด','ใช้อะไรผูกตกแต่งของขวัญ','พ่อครัวใช้อะไรทอดอาหาร','นักดับเพลิงใช้รถอะไร','แพทย์ตรวจรักษาคนไข้ที่ใด','ครูใช้อะไรให้นักเรียนอ่าน','พืชได้รับแสงจากอะไร','ขี่จักรยานควรสวมอะไรป้องกันศีรษะ','เตียงใช้ทำกิจกรรมใด','กล้องถ่ายภาพได้อะไร','ใช้เครื่องมือใดระบายสี','ใส่อะไรเพื่อช่วยมองตัวหนังสือ','รถยนต์ใช้ส่วนใดกลิ้งไปบนถนน','เรือแล่นบนอะไร','สัญลักษณ์ใดแสดงถึงความหนาวเย็น','ภาพคนเล่นกีฬาใดตรงกับลูกบอลนี้','ถุงมือใช้สวมส่วนใด','หมวกใช้สวมส่วนใด'];
function relationRows22(rows){return rows.map(r=>[r[0]+' '+relationPrompts22[pairsRelations.indexOf(r)]+'?',r[1],r[2]])}
function qOrig(q,topic,id){return {...q,topic,source:q.source||'แบบฝึกหัดที่จัดทำขึ้นใหม่',id:id||q.id}}
function picLabels(list,key){return list.map(r=>r[key])}
function picQ(r,peers,prompt,key='th',show=true){let wrong=shuffle(peers.filter(x=>x.icon!==r.icon&&x[key]!==r[key])).slice(0,3);if(wrong.length<3)wrong=shuffle(pictures.filter(x=>x.icon!==r.icon&&x[key]!==r[key]&&x.cat!=='สี'&&x.cat!=='รูปทรง')).slice(0,3);let label=x=>show?x.icon+' '+x[key]:x.icon;return makeQuestion(prompt,label(r),wrong.map(label),r.icon+' คือ '+r.th+' ('+r.en+')',{pic: true})}
function mkMatch(rows,topic,prompt='แตะภาพซ้าย แล้วแตะคู่ที่ถูกต้องทางขวา'){
 let left=rows.map(r=>r[0]),right=shuffle(rows.map(r=>r[1])),map=rows.map(r=>right.indexOf(r[1]));return {kind:'match',question:prompt,left,right,map,options:[rows.map(r=>r[0]+' → '+r[1]).join('  •  '),'','',''],answer:0,explain:rows.map(r=>r[0]+' → '+r[1]+(r[2]?' : '+r[2]:'')).join('\n'),topic,source:'แบบฝึกหัดที่จัดทำขึ้นใหม่',id:'match|'+topic+'|'+rows.map(r=>r[0]+'='+r[1]).sort().join('|')}}
function createMatch(gi,d){
 let type=rnd(0,gi===0?1:gi===1?3:4),size=gi===0?2:3;
 if(type===4){let selected=[];for(let r of shuffle(pairsRelations))if(!selected.some(x=>x[1]===r[1])){selected.push(r);if(selected.length===size)break}return mkMatch(relationRows22(selected),'จับคู่ภาพสัมพันธ์','จับคู่ภาพตามคำถาม')}
 let pool=pick(picGroups.slice(0,6)),rs=shuffle(pool).slice(0,size);
 if(type===0||gi===0)return mkMatch(rs.map(r=>[r.icon,r.icon,'ภาพเหมือนกัน']),'จับคู่ภาพเหมือน');
 if(type===1)return mkMatch(rs.map(r=>[r.icon,r.th,'ภาพและชื่อตรงกัน']),'จับคู่ภาพกับคำ');
 if(type===2)return mkMatch(rs.map((r,i)=>[r.icon.repeat(i+d+1),String(i+d+1),'นับจำนวนภาพ']),'จับคู่จำนวนกับตัวเลข');
 return mkMatch(rs.map(r=>[r.icon,r.en,r.th]),'จับคู่คำศัพท์อังกฤษ')
}
function kidQuestion(gi,d,topic,s){
 let q,t=topic;
 if(topic==='ทั้งหมด'){let choices=s==='math'?['นับจำนวน','เปรียบเทียบ','บวก–ลบจากภาพ','เรียงลำดับ']:s==='thai'||s==='eng'||s==='chinese'?['ศัพท์ภาพ','จับคู่คำศัพท์']:s==='sci'?['สัตว์และธรรมชาติ','หาภาพที่แตกต่าง','จับคู่ภาพ']:kidTopics;t=pick(choices)}
 if(t==='จับคู่ภาพ')return createMatch(gi,d);
 if(t==='ยานพาหนะ'&&Math.random()<.72){let rs=shuffle(picGroups[2]).slice(0,gi===0?2:3);let type=rnd(0,gi===0?1:2);return mkMatch(rs.map(r=>[r.icon,type===0?r.icon:type===1?r.th:r.en,r.th]),'ยานพาหนะ',type===0?'จับคู่ภาพยานพาหนะที่เหมือนกัน':'จับคู่ภาพยานพาหนะกับชื่อ');}
 if(t==='สีและรูปทรง'&&Math.random()<.6){let pool=pick(picGroups.slice(-2)),rs=shuffle(pool).slice(0,gi===0?2:3);return mkMatch(rs.map(r=>[r.icon,gi===0?r.icon:r.th,r.th]),'สีและรูปทรง',gi===0?'จับคู่สีหรือรูปทรงที่เหมือนกัน':'จับคู่สีหรือรูปทรงกับคำ');}

 if(t==='นับจำนวน'||t==='บวก–ลบจากภาพ'||t==='เปรียบเทียบ'){let max=[6,9,13][gi]+d, a=rnd(2,max),b=rnd(1,Math.min(a,max-a+4)),r=pick(picGroups[1]),r2=pick(picGroups[0]),icon=r.icon;
 if(t==='นับจำนวน')q=numberQ('นับจำนวนภาพ '+r.th+'\n'+icon.repeat(a),a,'นับภาพทีละภาพ มี '+a+' ภาพ');
 else if(t==='บวก–ลบจากภาพ'){let plus=gi===0||Math.random()<.6;if(plus)q=numberQ('รวม '+r.th+' สองกลุ่ม มีกี่ผล?\n'+icon.repeat(a)+' + '+icon.repeat(b),a+b,a+' + '+b+' = '+(a+b));else q=numberQ('มี '+icon.repeat(a)+'\nเอาออก '+b+' ผล เหลือเท่าไร?',a-b,a+' − '+b+' = '+(a-b))}
 else {let n=rnd(1,Math.min(max,8)),m=n+rnd(1,3),reverse=Math.random()<.5;let pics=shuffle([icon.repeat(n),icon.repeat(m),icon.repeat(Math.max(0,n-1)),icon.repeat(m+1)]);let lengths=pics.map(x=>x.split(icon).length-1);let ans=reverse?Math.min(...lengths):Math.max(...lengths);q=makeQuestion('กลุ่มใดมี '+r.th+(reverse?' น้อยที่สุด?':' มากที่สุด?'),pics[lengths.indexOf(ans)]||'ไม่มี',pics.filter((x,i)=>i!==lengths.indexOf(ans)).map(x=>x||'ไม่มี'),'นับแต่ละกลุ่มแล้วพบว่ากลุ่มนี้มี '+ans+' ผล จึง'+(reverse?'น้อย':'มาก')+'ที่สุด',{pic:true})}
 return qOrig(q,t);
 }
 if(t==='สีและรูปทรง'){let pool=pick(picGroups.slice(-2)),r=pick(pool);if(Math.random()<.5)q=picQ(r,pool,'ภาพใดคือ '+r.th,'th',false);else q=makeQuestion('ภาพนี้คืออะไร?\n'+r.icon,r.th,shuffle(pool.filter(x=>x.th!==r.th)).slice(0,3).map(x=>x.th),r.icon+' คือ '+r.th,{pic:true});return qOrig(q,t)}
 if(t==='หาภาพที่แตกต่าง'){let a=pick(picGroups.slice(0,4)),b=pick(picGroups.filter(x=>x!==a).slice(0,4)),r=pick(b),other=shuffle(a).slice(0,3);return qOrig(makeQuestion('ภาพใดอยู่คนละหมวดกับภาพอื่น?',r.icon,other.map(x=>x.icon),'ภาพ '+r.icon+' อยู่ในหมวด'+r.cat+' ส่วนอีกสามภาพอยู่ในหมวด'+a[0].cat,{pic:true}),t,'odd|'+[r.icon,...other.map(x=>x.icon)].sort().join(''))}
 if(t==='เรียงลำดับ'){let arr=shuffle(pick(picGroups.slice(0,6))).slice(0,d===2&&gi>0?3:2),len=gi===0?4:5+d,seq=Array.from({length:len},(_,i)=>arr[i%arr.length].icon),correct=arr[len%arr.length].icon;return qOrig(makeQuestion('ภาพถัดไปคือรูปใด?\n'+seq.join('  ')+'  ❓',correct,shuffle(pictures.filter(x=>x.icon!==correct)).slice(0,8).map(x=>x.icon),'ลำดับซ้ำแบบ '+arr.map(x=>x.icon).join(' → ')+' เมื่อวนซ้ำจึงเป็น '+correct,{pic:true}),t)}
 if(t==='จับคู่คำศัพท์'){let rs=shuffle(pictures.filter(x=>x.cat!=='รูปทรง')).slice(0,3),key=s==='eng'?'en':s==='chinese'?'zh':'th';return mkMatch(rs.map(r=>[r.icon,r[key],r.th]),'จับคู่คำศัพท์')}
 let key=s==='eng'?'en':s==='chinese'?'zh':'th', pool=t==='ยานพาหนะ'?picGroups[2]:t==='สัตว์และธรรมชาติ'?picGroups[0]:pictures.filter(x=>x.cat!=='รูปทรง'),r=pick(pool),prompt=key==='en'?'เลือกภาพที่ตรงกับคำศัพท์\n'+r.en:key==='zh'?'เลือกภาพที่ตรงกับคำศัพท์จีน\n'+r.zh:'ภาพใดคือ '+r.th+'?';
 if(d>=1&&gi>0&&Math.random()<.45){q=makeQuestion('ภาพนี้เรียกว่าอะไร?\n'+r.icon,r[key],shuffle(pool.filter(x=>x[key]!==r[key]&&x.icon!==r.icon)).slice(0,5).map(x=>x[key]),r.icon+' คือ '+r.th+(key!=='th'?' — '+r[key]:''),{pic:true});}
 else q=picQ(r,pool,prompt,key,false);
 return qOrig(q,t);
}
// Reading/listening: word pairs and original short passages; no pronunciation score claims.
const sentenceRows=[
['ฉันมีแมวหนึ่งตัว','I have a cat.','我有一只猫。','wǒ yǒu yì zhī māo'],
['ฉันชอบกินแอปเปิล','I like apples.','我喜欢苹果。','wǒ xǐhuan píngguǒ'],
['วันนี้อากาศดี','The weather is nice today.','今天天气很好。','jīntiān tiānqì hěn hǎo'],
['ฉันไปโรงเรียนทุกวัน','I go to school every day.','我每天去学校。','wǒ měitiān qù xuéxiào'],
['พี่ชายของฉันอ่านหนังสือ','My older brother reads a book.','我哥哥看书。','wǒ gēge kàn shū'],
['แม่กำลังทำอาหาร','My mother is cooking.','妈妈在做饭。','māma zài zuòfàn'],
['พ่อกำลังทำงาน','My father is working.','爸爸在工作。','bàba zài gōngzuò'],
['ฉันอยากดื่มน้ำ','I want to drink water.','我想喝水。','wǒ xiǎng hē shuǐ'],
['นี่คือเพื่อนของฉัน','This is my friend.','这是我的朋友。','zhè shì wǒ de péngyou'],
['ฉันมีดินสอสองแท่ง','I have two pencils.','我有两支铅笔。','wǒ yǒu liǎng zhī qiānbǐ'],
['นกอยู่บนต้นไม้','The bird is in the tree.','小鸟在树上。','xiǎoniǎo zài shù shàng'],
['สุนัขกำลังวิ่ง','The dog is running.','狗在跑。','gǒu zài pǎo'],
['เด็ก ๆ เล่นที่สวนสาธารณะ','The children play in the park.','孩子们在公园玩。','háizimen zài gōngyuán wán'],
['ฉันเรียนภาษาจีน','I study Chinese.','我学中文。','wǒ xué Zhōngwén'],
['ครูอยู่ในห้องเรียน','The teacher is in the classroom.','老师在教室里。','lǎoshī zài jiàoshì lǐ'],
['พรุ่งนี้เราไปเที่ยว','We will travel tomorrow.','我们明天去旅行。','wǒmen míngtiān qù lǚxíng'],
['เมื่อวานฝนตก','It rained yesterday.','昨天下雨了。','zuótiān xiàyǔ le'],
['ฉันรักครอบครัวของฉัน','I love my family.','我爱我的家人。','wǒ ài wǒ de jiārén'],
['ร้านค้าอยู่ด้านขวา','The shop is on the right.','商店在右边。','shāngdiàn zài yòubiān'],
['รถไฟมาถึงแล้ว','The train has arrived.','火车到了。','huǒchē dào le'],
['กรุณาเปิดประตู','Please open the door.','请开门。','qǐng kāimén'],
['ฉันไม่เข้าใจคำถามนี้','I do not understand this question.','我不明白这个问题。','wǒ bù míngbai zhège wèntí'],
['เราช่วยกันทำความสะอาด','We clean together.','我们一起打扫。','wǒmen yìqǐ dǎsǎo'],
['น้องสาวชอบว่ายน้ำ','My younger sister likes swimming.','妹妹喜欢游泳。','mèimei xǐhuan yóuyǒng'],
['ผลไม้เหล่านี้สดมาก','These fruits are very fresh.','这些水果很新鲜。','zhèxiē shuǐguǒ hěn xīnxiān'],
['รถบัสจอดหน้าโรงเรียน','The bus stops in front of the school.','公共汽车停在学校前面。','gōnggòng qìchē tíng zài xuéxiào qiánmiàn'],
['วันนี้ฉันรู้สึกมีความสุข','I feel happy today.','我今天很开心。','wǒ jīntiān hěn kāixīn'],
['เราเดินทางด้วยเครื่องบิน','We travel by airplane.','我们坐飞机旅行。','wǒmen zuò fēijī lǚxíng'],
['ฉันออกกำลังกายตอนเช้า','I exercise in the morning.','我上午运动。','wǒ shàngwǔ yùndòng'],
['ห้องสมุดมีหนังสือมากมาย','The library has many books.','图书馆有很多书。','túshūguǎn yǒu hěn duō shū'],
['นักเรียนทุกคนตั้งใจเรียน','All the students study hard.','学生们都努力学习。','xuéshengmen dōu nǔlì xuéxí'],
['ฉันต้องการซื้อกล้วย','I want to buy bananas.','我想买香蕉。','wǒ xiǎng mǎi xiāngjiāo'],
['เราควรประหยัดน้ำ','We should save water.','我们应该节约用水。','wǒmen yīnggāi jiéyuē yòngshuǐ'],
['เราช่วยเพื่อนเมื่อเขาต้องการ','We help friends when they need us.','朋友需要帮助时，我们会帮忙。','péngyou xūyào bāngzhù shí, wǒmen huì bāngmáng'],
['การออกกำลังกายมีประโยชน์ต่อสุขภาพ','Exercise is good for our health.','运动对健康有好处。','yùndòng duì jiànkāng yǒu hǎochu'],
['เราควรเคารพความคิดเห็นของผู้อื่น','We should respect other people’s opinions.','我们应该尊重别人的意见。','wǒmen yīnggāi zūnzhòng biérén de yìjiàn'],
['ขยะควรได้รับการคัดแยกก่อนนำไปทิ้ง','Waste should be sorted before disposal.','垃圾应该先分类再丢掉。','lājī yīnggāi xiān fēnlèi zài diūdiào'],
['การเรียนรู้ต้องอาศัยความพยายามและความอดทน','Learning requires effort and patience.','学习需要努力和耐心。','xuéxí xūyào nǔlì hé nàixīn'],
['เราสามารถลดขยะโดยใช้สิ่งของซ้ำ','We can reduce waste by reusing things.','我们可以通过重复使用物品来减少垃圾。','wǒmen kěyǐ tōngguò chóngfù shǐyòng wùpǐn lái jiǎnshǎo lājī'],
['เทคโนโลยีช่วยให้เราค้นหาข้อมูลได้รวดเร็วขึ้น','Technology helps us find information faster.','科技帮助我们更快地查找信息。','kējì bāngzhù wǒmen gèng kuài de cházhǎo xìnxī'],
['เราควรตรวจสอบข้อมูลก่อนแชร์ให้ผู้อื่น','We should verify information before sharing it.','分享信息之前，我们应该先核实。','fēnxiǎng xìnxī zhīqián, wǒmen yīnggāi xiān héshí'],
['การฟังอย่างตั้งใจช่วยให้เราเข้าใจผู้อื่น','Listening carefully helps us understand others.','认真倾听能帮助我们理解别人。','rènzhēn qīngtīng néng bāngzhù wǒmen lǐjiě biérén']
];
function vocab(lang,gi){if(lang==='ไทย')return [...pictures.filter(x=>x.cat!=='รูปทรง').map(r=>({text:r.th,meaning:r.th,pron:'',icon:r.icon})),...bank.filter(x=>x.s==='thai'&&gi>=x.from&&gi<=x.to).map(r=>({text:r.word,meaning:r.meaning,pron:'',icon:''}))];
let s=lang==='อังกฤษ'?'eng':'chinese';let rows=bank.filter(r=>r.s===s&&gi>=r.from&&gi<=r.to).map(r=>({text:r.word,meaning:r.meaning,pron:r.extra,icon:pictures.find(x=>x.th===r.meaning)?.icon||''}));
if(lang==='อังกฤษ')rows=rows.concat(pictures.filter(x=>x.cat!=='รูปทรง').map(x=>({text:x.en,meaning:x.th,pron:'',icon:x.icon})));
return [...new Map(rows.map(r=>[r.text,r])).values()]}
function readingPool(gi,d,lang){let v=vocab(lang,gi),sentenceMode=(gi>=6&&d>=1)||(gi>=9)||(gi>=3&&d===2),rows=[],idx=lang==='ไทย'?0:lang==='อังกฤษ'?1:2;
if(gi<=2&&d===0&&lang==='อังกฤษ'){rows=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(x=>({text:x,meaning:'ตัวอักษร '+x,pron:'',icon:''})).concat(v.slice(0,42))}
else if(gi<=2&&d===0&&lang==='ไทย'){rows=Array.from('กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ').map(x=>({text:x,meaning:'พยัญชนะ '+x,pron:'',icon:''})).concat(v.slice(0,30))}
else if(sentenceMode){let ss=(gi>=9)?sentenceRows.slice(10):sentenceRows.slice(0,34);rows=ss.map(r=>({text:r[idx],meaning:r[0],pron:lang==='จีน'?r[3]:'',icon:''}));if(gi>=9&&d>=1){for(let i=0;i<ss.length;i++){let a=ss[i],b=ss[(i+5)%ss.length];rows.push({text:a[idx]+' '+b[idx],meaning:a[0]+' '+b[0],pron:lang==='จีน'?a[3]+' / '+b[3]:'',icon:''})}}}
else rows=v;
return rows.map(r=>({kind:'read',question:'อ่านออกเสียง',options:[r.text,'','',''],answer:0,readText:r.text,meaning:r.meaning,pron:r.pron,icon:r.icon,lang:langCodes[lang],topic:lang,source:'แบบฝึกอ่านที่จัดทำขึ้นใหม่',explain:'คำหรือข้อความที่ควรอ่าน: '+r.text+(r.pron?'\nคำอ่าน: '+r.pron:'')+(lang!=='ไทย'?'\nความหมาย: '+r.meaning:''),id:'read|'+lang+'|'+r.text}))
}
function wordListen(gi,d,lang){if(lang==='จีน')return chineseWordListen22(gi,d);let idx=lang==='ไทย'?0:1,code=langCodes[lang],out=[];
 if(gi<=5||d===0){let rows=pictures.filter(x=>x.cat!=='รูปทรง'), k=lang==='ไทย'?'th':'en';for(let r of rows){let peers=gi>2&&d>0?rows.filter(x=>x.cat===r.cat):rows;let wrong=shuffle(peers.filter(x=>x.icon!==r.icon&&x[k]!==r[k])).slice(0,3);if(wrong.length<3)wrong=shuffle(rows.filter(x=>x.icon!==r.icon&&x[k]!==r[k])).slice(0,3);
 let q=makeQuestion('ฟังเสียงคำศัพท์ แล้วเลือกภาพที่ตรงกัน',r.icon,wrong.map(x=>x.icon),r[k]+' หมายถึง '+r.th+' '+r.icon,{kind:'listen',spoken:r[k],lang:code,pic:true,topic:lang,meaning:r.th,id:'listen|'+lang+'|'+r[k]});out.push(qOrig(q,lang));}
 }else{for(let row of sentenceRows){let ds=shuffle(sentenceRows.filter(r=>r[0]!==row[0])).slice(0,3);let q=makeQuestion('ฟังประโยค แล้วเลือกความหมายที่ตรงที่สุด',row[0],ds.map(r=>r[0]),'ข้อความที่ได้ยิน: '+row[idx]+'\nหมายถึง: '+row[0],{kind:'listen',spoken:row[idx],lang:code,topic:lang,id:'listen|sentence|'+lang+'|'+row[idx]});out.push(qOrig(q,lang))}
 // Short passages with specific factual comprehension, varying names and quantities.
 for(let i=0;i<50;i++){let name=['มะลิ','ฟ้า','ต้น','นัท','พิม'][i%5],enname=['Mali','Fah','Ton','Nut','Pim'][i%5],count=2+i%10,fruit=picGroups[1][Math.floor(i/5)%12],loc=['ตลาด','บ้าน','สวน','โรงเรียน','ร้านค้า'][i%5],enloc=['market','home','garden','school','shop'][i%5],text=lang==='ไทย'?name+'ไปที่'+loc+' เขาพบ'+fruit.th+'จำนวน '+count+' ผล':enname+' went to the '+enloc+'. There were '+count+' '+(fruit.en==='cherry'?'cherries':fruit.en==='peach'?'peaches':fruit.en==='strawberry'?'strawberries':fruit.en==='kiwi'?'kiwis':fruit.en+'s')+' there.';let q=numberQ('ฟังเรื่องสั้น: พบผลไม้กี่ผล?',count,'เรื่องกล่าวว่าพบ '+fruit.th+' '+count+' ผล');q={...q,kind:'listen',spoken:text,lang:code,topic:lang,id:'listen|passage|'+lang+'|'+text,explain:'ข้อความที่ฟัง: '+text+'\nคำตอบ: '+count+' ผล'};out.push(qOrig(q,lang))}
 }return out;
}
function realSoundPool(lang){let key=lang==='จีน'?'zh':lang==='อังกฤษ'?'en':'th',out=[];const unique=[...new Map(soundData.map(x=>[x.th,x])).values()];for(let s of soundData){let wrong=shuffle(unique.filter(r=>r.th!==s.th&&r.icon!==s.icon)).slice(0,3);if(wrong.length<3)continue;let q=makeQuestion('ฟังเสียงจริง แล้วเลือกภาพที่ตรงกับเสียง',s.icon+' '+s[key],wrong.map(x=>x.icon+' '+x[key]),'เสียงที่ได้ยินคือ '+s.th+' ('+(lang==='จีน'?s.zh:s.en)+')',{kind:'listen',soundId:s.id,topic:s.cat,pic:true,source:s.name+' • '+s.author+' • '+s.license,url:s.url,id:'sound|'+lang+'|'+s.id});out.push(q)}return out;}
// Original reasoning question templates, scaled to grade band.
const arrows=['↑','↗','→','↘','↓','↙','←','↖'];
const symbols=['🔴','🔵','🟢','🟡','🟠','🟣','⭐','🔺','🟦','🟩','🍎','🌙','❤️'];
function iqQuestion(gi,d,t){
 if(t==='ทั้งหมด')t=pick(iqTypes.slice(1));let q, a,b,c,n,seq,arr,correct;
 if(t==='ลำดับตัวเลข'){a=rnd(1,gi<3?5+gi+d:gi<9?25:60);b=rnd(1,gi<3?3+gi+d:gi<9?9:20);n=gi<3?rnd(3,5):4+d;let style=gi<3?0:d===0?rnd(0,1):rnd(0,4);let reason;
 if(style===0){seq=Array.from({length:n+1},(_,i)=>a+i*b);reason='เพิ่มทีละ '+b}
 else if(style===1){a+=n*b;seq=Array.from({length:n+1},(_,i)=>a-i*b);reason='ลดทีละ '+b}
 else if(style===2){b=rnd(2,3);seq=Array.from({length:n+1},(_,i)=>a*Math.pow(b,i));reason='คูณ '+b+' ทุกครั้ง'}
 else if(style===3){seq=[a,a+b];while(seq.length<=n)seq.push(seq.at(-1)+seq.at(-2));reason='เอาสองจำนวนก่อนหน้ามาบวกกัน'}
 else{seq=Array.from({length:n+1},(_,i)=>a+b*i+i*i);reason='ผลต่างเพิ่มขึ้นทีละ 2 (ผลต่างแรกคือ '+(b+1)+')'}
 correct=seq.pop();q=numberQ('เติมจำนวนถัดไปตามแบบรูป'+(style===0?'ที่เพิ่มเท่ากัน':style===1?'ที่ลดเท่ากัน':style===2?'ที่คูณด้วยจำนวนเดิม':style===3?'ที่บวกสองพจน์ก่อนหน้า':'ที่ผลต่างเพิ่มขึ้นเท่ากัน')+'\n'+seq.join(', ')+' , ?',correct,reason+' ดังนั้นคำตอบคือ '+correct);
 }else if(t==='ลำดับรูปภาพ'){arr=shuffle(symbols).slice(0,gi<3?2:2+d);n=rnd(arr.length*2,arr.length*2+3);seq=Array.from({length:n},(_,i)=>arr[i%arr.length]);correct=arr[n%arr.length];q=makeQuestion('ภาพถัดไปคืออะไร?\n'+seq.join(' ')+'  ❓',correct,shuffle(symbols.filter(x=>x!==correct)).slice(0,3),'รูปแบบซ้ำ '+arr.join(' → ')+' จึงเป็น '+correct,{pic:true});
 }else if(t==='หาภาพที่แตกต่าง'){q=kidQuestion(Math.min(gi,2),d,'หาภาพที่แตกต่าง','general');}
 else if(t==='มิติสัมพันธ์'){let i=rnd(0,7),rot=gi<3?pick([2,4]):pick([1,2,3,4,6]),clock=Math.random()<.5,style=rnd(0,2),target;
 if(style===0){target=(i+(clock?rot:-rot)+8)%8;q=makeQuestion('หมุนลูกศร '+arrows[i]+' '+(clock?'ตามเข็ม':'ทวนเข็ม')+'นาฬิกา '+rot*45+'° จะชี้ทางใด?',arrows[target],shuffle(arrows.filter(x=>x!==arrows[target])).slice(0,3),'หมุน '+rot*45+' องศา '+(clock?'ตาม':'ทวน')+'เข็มนาฬิกา ได้ '+arrows[target],{pic:true});}
 else if(style===1){target=(8-i)%8;q=makeQuestion('ถ้าส่องกระจกแนวตั้ง (สลับซ้าย–ขวา) ลูกศร '+arrows[i]+' จะเป็นข้อใด?',arrows[target],shuffle(arrows.filter(x=>x!==arrows[target])).slice(0,3),'กระจกแนวตั้งสลับทิศซ้ายและขวา ได้ '+arrows[target],{pic:true});}
 else{a=rnd(1,gi<3?3:6);b=rnd(1,gi<3?3:5);q=numberQ('นับจำนวนช่องสี่เหลี่ยมทั้งหมด\n'+Array.from({length:a},()=> '🟦'.repeat(b)).join('\n'),a*b,'มี '+a+' แถว แถวละ '+b+' ช่อง รวม '+a*b+' ช่อง');}
 }else if(t==='ความจำ'){let pool=shuffle(symbols),size=gi<3?2+d:3+d+(gi>=9?1:0);let items=pool.slice(0,size);let target=rnd(0,size-1),correct=items[target];q=makeQuestion('ภาพลำดับที่ '+(target+1)+' คือรูปใด?',correct,shuffle(symbols.filter(x=>x!==correct)).slice(0,3),'ภาพที่แสดงก่อนหน้า: '+items.join(' ')+'\nลำดับที่ '+(target+1)+' คือ '+correct,{kind:'memory',memoryText:items.join('  '),pic:true,id:'mem|'+items.join('')+'|'+target});
 }else if(t==='หาความสัมพันธ์'){let style=gi<3?0:rnd(0,2);if(style===0){let ri=rnd(0,pairsRelations.length-1),r=pairsRelations[ri];q=makeQuestion(r[0]+' '+relationPrompts22[ri]+'?',r[1],shuffle(pairsRelations.filter(x=>x[1]!==r[1]&&x[0]!==r[0])).slice(0,5).map(x=>x[1]),r[2],{pic:true});}
 else if(style===1){a=rnd(2,10);b=rnd(2,10);c=rnd(2,12);q=numberQ('ใช้ตัวคูณเดียวกัน: '+a+' → '+a*b+' แล้ว '+c+' → ?',c*b,'จำนวนด้านขวาเท่ากับจำนวนด้านซ้ายคูณ '+b+' ดังนั้น '+c+' × '+b+' = '+c*b);}
 else{a=rnd(2,20);b=rnd(2,12);c=rnd(2,20);q=numberQ('ใช้กติกาเพิ่มจำนวนเท่าเดิม: '+a+' → '+(a+b)+' แล้ว '+c+' → ?',c+b,'เพิ่ม '+b+' ให้แต่ละจำนวน ได้ '+(c+b));}
 }else{let style=rnd(0,gi<3?1:4);a=rnd(2,gi<3?5:15);b=rnd(1,gi<3?4:10);c=rnd(2,gi<3?4:10);let who=shuffle(['ฟ้า','ต้น','ปั้น','มะลิ']);if(style===0)q=numberQ(who[0]+' มีลูกบอล '+a+' ลูก '+who[1]+' มีมากกว่า '+b+' ลูก แล้ว '+who[1]+' มีกี่ลูก?',a+b,'มากกว่า หมายถึงนำ '+a+' บวก '+b+' ได้ '+(a+b));else if(style===1)q=numberQ('มีดาว '+a+' ดวง ได้เพิ่ม '+b+' ดวง แล้วให้เพื่อน '+Math.min(a,c)+' ดวง เหลือกี่ดวง?',a+b-Math.min(a,c),'รวม '+a+' + '+b+' แล้วลบ '+Math.min(a,c)+' เหลือ '+(a+b-Math.min(a,c)));else if(style===2){q=makeQuestion(who[0]+' สูงกว่า '+who[1]+' และ '+who[1]+' สูงกว่า '+who[2]+' ส่วน '+who[3]+' เตี้ยกว่า '+who[2]+' ใครสูงที่สุด?',who[0],who.slice(1),'เรียงลำดับจากสูงไปต่ำ: '+who.join(' > '));}
 else if(style===3){b=Math.min(b,a*c);q=numberQ('มี '+a+' แถว แถวละ '+c+' คน หากออกไป '+b+' คน เหลือกี่คน?',a*c-b,'ทั้งหมด '+a+' × '+c+' = '+a*c+' ลบ '+b+' คน');}
 else {let x=rnd(1,5),y=rnd(2,9);q=numberQ('เริ่มจาก '+x+' ทำตามกติกา “คูณด้วย '+y+' แล้วบวก '+a+'” สองครั้ง ได้เท่าไร?',(x*y+a)*y+a,'ครั้งแรก '+x+' × '+y+' + '+a+' = '+(x*y+a)+' ครั้งที่สอง '+(x*y+a)+' × '+y+' + '+a+' = '+((x*y+a)*y+a));}
 }
 return qOrig(q,t,q.id);
}
const originalQuestionID=questionID;
questionID=function(q){
 const norm=x=>String(x??'').normalize('NFC').replace(/\s+/g,' ').trim();
 if(q.kind==='match')return 'match|'+q.left.map((x,i)=>norm(x)+'='+norm(q.right[q.map[i]])).sort().join('|');
 if(q.kind==='read')return 'read|'+q.lang+'|'+norm(q.readText);
 if(q.soundId)return 'sound|'+q.soundId+'|'+norm(q.options[q.answer]);
 if(q.kind==='listen')return 'listen|'+q.lang+'|'+norm(q.spoken)+'|'+norm(q.options[q.answer]);
 if(q.kind==='memory')return 'memory|'+norm(q.memoryText)+'|'+norm(q.question);
 return norm(q.question)+'|'+norm(q.options?.[q.answer]);
};
const stableKey=(g,s,d,cat,lang,type)=>[profile().id,g,s,d,cat,lang||'',type||''].join('|');
function buildPool(g,s,d,cat,opts={}){
 let gi=grades.indexOf(g),lang=opts.lang||language,typ=opts.iq||iqType,lt=opts.listen||listenType,gen=[],ids=new Set();
 const push=q=>{if(!q)return;let id=questionID(q);if(!ids.has(id)){ids.add(id);gen.push(q)}};
 if(s==='read')readingPool(gi,d,lang).forEach(push);
 else if(s==='listen'){if(lt==='เสียงจริง'){realSoundPool(lang).forEach(push);wordListen(gi,d,lang).forEach(push)}else wordListen(gi,d,lt).forEach(push)}
 else if(s==='iq'){for(let i=0;i<1800&&gen.length<350;i++){try{push(iqQuestion(gi,d,typ))}catch(e){}}}
 else if(gi<3){for(let i=0;i<1800&&gen.length<400;i++){try{push(kidQuestion(gi,d,cat,s))}catch(e){}}}
 else if(s==='math'){for(let i=0;i<1600&&gen.length<340;i++){try{let q=mathQ(gi,d);push(qOrig(q,'การคำนวณและแก้โจทย์'))}catch(e){}}}
 else{factQuestions(s,gi,d,cat).forEach(push);if(s==='eng'||s==='chinese'||s==='thai'){let l=s==='eng'?'อังกฤษ':s==='chinese'?'จีน':'ไทย',v=vocab(l,gi);if(cat==='ทั้งหมด'){for(let r of v){let wrong=shuffle(safePeers(v.map(x=>({...x,word:x.text})),{...r,word:r.text})).slice(0,5);try{push(qOrig(makeQuestion('คำนี้มีความหมายใดในตัวเลือก?\n'+r.text,r.meaning,wrong.map(x=>x.meaning),r.text+' มีความหมายว่า '+r.meaning+(r.pron?'\nคำอ่าน: '+r.pron:'')),'คำศัพท์'))}catch(e){}}
 if(gi>=5&&d>0){let idx=s==='eng'?1:s==='chinese'?2:0;if(s!=='thai')for(let r of sentenceRows){let wr=shuffle(sentenceRows.filter(x=>x[0]!==r[0])).slice(0,3);push(qOrig(makeQuestion('ประโยคนี้หมายถึงอะไร?\n'+r[idx],r[0],wr.map(x=>x[0]),'ความหมาย: '+r[0]+(s==='chinese'?'\nพินอิน: '+r[3]:'')),'ความเข้าใจประโยค'))}}}}}
 return gen;
}
function mixOptions(q){if(q.kind==='match'||q.kind==='read')return q;let opt=shuffle(q.options);return {...q,options:opt,answer:opt.indexOf(q.options[q.answer])}}
function chooseSet(g,s,d,cat,mode,count=30){
 let custom=db.custom.filter(q=>q.grade===g&&q.subject===s&&q.level===d&&(cat==='ทั้งหมด'||q.topic===cat));
 let gen=mode==='custom'?[]:buildPool(g,s,d,cat);
 let pool=mode==='custom'?custom:mode==='original'?gen:[...custom,...gen];
 let unique=[...new Map(pool.map(q=>[questionID(q),q])).values()];
 let sk=stableKey(g,s,d,cat,s==='read'||s==='listen'?language:'',s==='iq'?iqType:s==='listen'?listenType:mode),seen=new Set(db.seen[sk]||[]);
 let fresh=shuffle(unique.filter(q=>!seen.has(questionID(q)))),old=shuffle(unique.filter(q=>seen.has(questionID(q))));
 // Real-sound mode includes each available distinct recording before supplementing the set with spoken vocabulary.
 let order=[...fresh,...old];if(s==='listen'&&listenType==='เสียงจริง'&&mode!=='custom'){
  let hard=order.filter(q=>q.soundId),soft=order.filter(q=>!q.soundId);
  order=shuffle([...hard.slice(0,count),...soft.slice(0,Math.max(0,count-hard.length))]);}
 if(fresh.length<count&&unique.length>=count)db.seen[sk]=[];
 return {qs:order.slice(0,count).map(mixOptions),seenKey:sk,available:unique.length};
}
function applyPrefs(){let p=settings(),theme=p.theme==='ตามระบบ'?(matchMedia('(prefers-color-scheme: dark)').matches?'มืด':'สว่าง'):p.theme;document.body.dataset.theme=theme;document.body.dataset.size=p.size;document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='มืด'?'#24222f':'#f7f8ff')}
function stopMedia(){clearTimeout(memoryTimer);if(activeMedia){try{activeMedia.pause()}catch(e){}activeMedia=null}try{speechSynthesis.cancel()}catch(e){}if(speechEngine){speechToken++;try{speechEngine.abort()}catch(e){}speechEngine=null}}
function speak(text,code='th-TH',statusId=''){if(!('speechSynthesis'in window)){if(statusId&&document.getElementById(statusId))document.getElementById(statusId).textContent='เครื่องนี้ไม่รองรับเสียงอ่าน';else alert('เครื่องนี้ไม่รองรับระบบเสียงอ่าน');return false}try{if(activeMedia){activeMedia.pause();activeMedia=null}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(String(text));u.lang=code;u.rate={ช้า:.72,ปกติ:.92,เร็ว:1.12}[settings().speed]||.92;let voices=speechSynthesis.getVoices(),v=voices.find(x=>x.lang.toLowerCase()===code.toLowerCase())||voices.find(x=>x.lang.slice(0,2)===code.slice(0,2));if(v)u.voice=v;u.onstart=()=>{let e=document.getElementById(statusId);if(e)e.textContent='กำลังอ่าน…'};u.onend=()=>{let e=document.getElementById(statusId);if(e)e.textContent='กดฟังซ้ำได้'};u.onerror=()=>{let e=document.getElementById(statusId);if(e)e.textContent='ไม่สามารถเล่นเสียงนี้ได้ ตรวจการตั้งค่าเสียงของเครื่อง'};speechSynthesis.speak(u);return true}catch(e){return false}}
// Audio fallback: a failed media API should never stop the exercise.
function playSound(id,statusId){
 let s=soundData.find(x=>x.id===id);
 const status=t=>{let e=document.getElementById(statusId);if(e)e.textContent=t};
 const failed=()=>status(String(statusId)==='kidsSimStatus289'?'เปิดเสียงไม่ได้ ลองฟังใหม่หรือดูภาพกับคำศัพท์':String(statusId)==='soundPreview289'?'เปิดเสียงไม่ได้ ลองตรวจระดับเสียงและกดใหม่':String(statusId).startsWith('rstatus')?'เปิดเสียงไม่ได้บนเครื่องนี้':'เปิดเสียงไม่ได้ • กด “อ่านโจทย์แทน” เพื่อทำต่อ');
 if(!s){failed();return false}
 try{
  try{speechSynthesis.cancel()}catch(e){}
  if(activeMedia)activeMedia.pause();
  if(typeof Audio!=='function'){failed();return false}
  let a=new Audio(s.src);activeMedia=a;status('กำลังเล่นเสียง…');
  a.addEventListener('ended',()=>{if(activeMedia===a)status('กดฟังซ้ำได้')});
  a.addEventListener('error',()=>{if(activeMedia===a)failed()});
  const playback=a.play();
  if(playback&&typeof playback.catch==='function')playback.catch(()=>{if(activeMedia===a)failed()});
  return true;
 }catch(e){failed();return false}
}
const soundTextClues282={
 'ไก่ตัวผู้':['เอ้ก อี เอ้ก เอ้ก','สัตว์ปีกที่มักส่งเสียงตอนเช้า'],
 'สุนัข':['โฮ่ง โฮ่ง','สัตว์เลี้ยงที่มักเฝ้าบ้าน'],
 'แมว':['เหมียว เหมียว','สัตว์เลี้ยงที่มีหนวดและชอบนอน'],
 'วัว':['มอ มอ','สัตว์สี่ขาที่ให้เราได้นม'],
 'ช้าง':['แปร๋น แปร๋น','สัตว์ตัวใหญ่ที่มีงวงยาว'],
 'หมู':['อู๊ด อู๊ด','สัตว์ที่มีจมูกกลมและชอบคุ้ยดิน'],
 'อีกา':['กา กา','นกสีดำที่ส่งเสียงแหบ'],
 'รถไฟ':['ฉึกฉัก ฉึกฉัก / ปู๊น ปู๊น','ยานพาหนะที่วิ่งตามราง'],
 'รถยนต์':['บรื้น บรื้น','ยานพาหนะสี่ล้อที่วิ่งบนถนน'],
 'ฝนตก':['ซ่า ซ่า / เปาะแปะ','หยดน้ำจำนวนมากตกลงมาจากท้องฟ้า'],
 'ฟ้าร้อง':['ครืน โครม','เสียงดังจากท้องฟ้าตอนมีพายุ'],
 'กระดิ่งประตู':['ติ๊ง ต่อง','เสียงเรียกคนในบ้านให้มาเปิดประตู'],
 'กบ':['อ๊บ อ๊บ','สัตว์ที่กระโดดเก่งและมักอยู่ใกล้น้ำ'],
 'นาฬิกาปลุก':['ติ๊ด ติ๊ด','เสียงเตือนเมื่อถึงเวลาตื่นนอน'],
 'แกะ':['แบะ แบะ','สัตว์สี่ขาที่มีขนฟูใช้ทำเสื้อกันหนาวได้'],
 'แป้นพิมพ์':['ก๊อก แก๊ก','เสียงกดปุ่มตัวอักษรเพื่อพิมพ์ข้อความ'],
 'คลื่นทะเล':['ซู่ ซ่า','น้ำเคลื่อนขึ้นลงกระทบชายหาด'],
 'โทรศัพท์':['กริ๊ง กริ๊ง','เสียงเตือนเมื่อมีคนโทรเข้ามา'],
 'เปียโน':['ติ๊ง ต่อง ทำนอง','เครื่องดนตรีที่กดคีย์สีขาวและดำ'],
 'กีตาร์':['ตึง ติง ติง','เครื่องดนตรีที่ดีดสาย'],
 'กลอง':['ตึ้บ ตุ้ม ตุ้ม','เครื่องดนตรีที่ใช้มือตีหรือใช้ไม้ตี'],
 'ขลุ่ย':['ฟิ้ว วี๊ด เป็นทำนอง','เครื่องดนตรีที่เป่าลมผ่านท่อ'],
 'เป็ด':['ก๊าบ ก๊าบ','สัตว์ปีกที่ชอบว่ายน้ำและมีปากแบน'],
 'เครื่องบิน':['บรืนนนน','ยานพาหนะที่มีปีก บินรับส่งผู้โดยสารบนท้องฟ้า'],
 'นก':['จิ๊บ จิ๊บ','สัตว์ปีกที่มักเกาะอยู่บนกิ่งไม้'],
 'เฮลิคอปเตอร์':['ฟึ่บ ฟึ่บ ฟึ่บ','ยานพาหนะบินได้ที่มีใบพัดหมุนอยู่ด้านบน'],
 'จิ้งหรีด':['จิ๊บ จิ๊บ','แมลงตัวเล็กที่มักส่งเสียงยามค่ำคืน']
};
function listeningText282(q){
 if(!q||q.kind!=='listen')return null;
 if(q.soundId){
  let sound=soundData.find(s=>s.id===q.soundId),clue=sound&&soundTextClues282[sound.th];
  return clue?{title:'เสียงอะไรเอ่ย?',text:clue[0],hint:clue[1],lang:'th',instruction:'อ่านคำใบ้ แล้วเลือกภาพหรือคำตอบที่ตรงกัน'}:null;
 }
 if(typeof q.spoken==='string'&&q.spoken.trim())return {title:'อ่านแทนเสียง',text:q.spoken,hint:'',lang:String(q.lang||'th-TH').split('-')[0],instruction:'อ่านคำหรือประโยค แล้วเลือกคำตอบที่ตรงกัน'};
 return null;
}
function listeningTextHTML282(q,i){
 let c=listeningText282(q);
 if(!c)return '';
 let open=Boolean(exam?.listenTextOpen282?.[i]);
 return '<div class="listen-alt282"><button type="button" id="listenAltBtn'+i+'" class="secondary wide listen-alt-btn282" onclick="toggleListeningText282('+i+')" aria-controls="listenAltText'+i+'" aria-expanded="'+open+'">'+(open?'ซ่อนโจทย์แบบอ่าน':'🔇 ไม่มีเสียง? อ่านโจทย์แทน')+'</button><div class="listen-alt-card282" id="listenAltText'+i+'" '+(open?'':'hidden')+'><strong class="listen-alt-title282">'+esc(c.title)+'</strong><div class="listen-alt-main282" lang="'+esc(c.lang)+'">'+esc(c.text)+'</div>'+(c.hint?'<div class="listen-alt-hint282">'+esc(c.hint)+'</div>':'')+'<small>'+esc(c.instruction)+'</small></div></div>';
}
function toggleListeningText282(i){
 const e=exam,q=e?.qs[i],c=listeningText282(q);
 if(!e||!c||e.online25?.locked)return;
 let card=document.getElementById('listenAltText'+i),btn=document.getElementById('listenAltBtn'+i);
 if(!card||!btn)return;
 e.listenTextOpen282=e.listenTextOpen282||{};
 e.listenTextUsed282=e.listenTextUsed282||{};
 const open=!e.listenTextOpen282[i];
 e.listenTextOpen282[i]=open;
 if(open){e.listenTextUsed282[i]=true;stopMedia()}
 card.hidden=!open;btn.setAttribute('aria-expanded',String(open));
 btn.textContent=open?'ซ่อนโจทย์แบบอ่าน':'🔇 ไม่มีเสียง? อ่านโจทย์แทน';
 let status=document.getElementById('qstatus'+i);
 if(open&&status)status.textContent='อ่านโจทย์แทนเสียงได้';
}
function speakQuestion(i){let q=exam?.qs[i];if(!q)return;let x=q.question;if(q.pic||q.kind==='match'||q.kind==='memory')x=x.split('\n')[0];else x=x.replaceAll('×',' คูณ ').replaceAll('÷',' หาร ').replaceAll('+',' บวก ').replaceAll('−',' ลบ ').replaceAll('= ?',' เท่ากับเท่าไร');speak(x,'th-TH','qstatus'+i)}
function speakOption(i,j){let q=exam?.qs[i];if(!q)return;let x=q.options[j];let p=pictures.find(r=>r.icon===x);if(p)x=p.th;speak(x,q.kind==='listen'?(q.lang||'th-TH'):exam.subject==='eng'&&/^[A-Za-z ]+$/.test(x)?'en-US':exam.subject==='chinese'&&/[\u4e00-\u9fff]/.test(x)?'zh-CN':'th-TH','qstatus'+i)}
function playListening(i,review=false){let q=review?result?.qs[i]:exam?.qs[i];if(!q)return;let id=(review?'rstatus':'qstatus')+i;if(q.soundId)playSound(q.soundId,id);else if(q.spoken){try{if(speak(q.spoken,q.lang||'th-TH',id)===false){let el=document.getElementById(id);if(el)el.textContent=review?'เครื่องนี้ไม่รองรับเสียงอ่าน':'เปิดเสียงไม่ได้ • กด “อ่านโจทย์แทน” เพื่อทำต่อ'}}catch(e){let el=document.getElementById(id);if(el)el.textContent=review?'เครื่องนี้ไม่รองรับเสียงอ่าน':'เปิดเสียงไม่ได้ • กด “อ่านโจทย์แทน” เพื่อทำต่อ'}}}
function readExample(i,review=false){let q=review?result?.qs[i]:exam?.qs[i];if(q)speak(practiceSpoken(q),q.lang,(review?'rstatus':'readexample'+i))}
function setPref(k,v){settings()[k]=v;persist();applyPrefs()}
function footer(page,total,prev,next,disablePrev,disableNext,nextLabel='ถัดไป ›',status=''){return '<div class="book-footer" id="bookfooter"><div><button class="btn" '+(disablePrev?'disabled':'')+' onclick="'+prev+'">‹ ก่อนหน้า</button></div><div>'+page+' / '+total+(status?'<small style="display:block;color:var(--sub);font-size:12px;font-weight:600" aria-live="polite">'+esc(status)+'</small>':'')+'</div><div><button class="primary" '+(disableNext?'disabled':'')+' onclick="'+next+'">'+esc(nextLabel)+'</button></div></div>'}
function addFooter(html){document.getElementById('bookfooter')?.remove();document.body.insertAdjacentHTML('beforeend',html)}
function mainContent(html){$('#app').innerHTML=html}
function setView(v){stopMedia();view=v;render();window.scrollTo(0,0)}
go=function(v){if(view==='exam'&&exam&&v!=='exam'&&!confirm('ออกจากข้อสอบชุดนี้? คำตอบที่ยังไม่ส่งจะหายไป'))return;stopMedia();if(v!=='exam'){exam=null;clearInterval(quizClock)}clearTimeout(gameTimer);game=null;view=v;render();window.scrollTo(0,0)}
render=function(){applyPrefs();$('#profileLabel').textContent=profile().name;document.getElementById('bookfooter')?.remove();document.body.classList.toggle('bookmode',['exam','review','practice'].includes(view));$('#nav').innerHTML=[['home','⌂','หน้าหลัก'],['history','📊','ผลการเรียน'],['games','🎮','เกม'],['settings','⚙️','ตั้งค่า']].map(([v,i,l])=>'<button class="'+((view===v||(v==='home'&&['setup','result','exam','review','practice'].includes(view))||(v==='games'&&['xo','memory'].includes(view))||(v==='settings'&&view==='sources'))?'active':'')+'" onclick="go(\''+v+'\')"><span>'+i+'</span>'+l+'</button>').join('');
 let fs={home,setup,practice:practicePage,exam:examPage,result:resultPage,review:reviewPage,history:historyPage,games:gamesPage,xo:xoPage,memory:memoryPage,settings:settingsPage,sources:sourcesPage};fs[view]?.();}
function chooseGrade(g){grade=g;chosenGrade=g;classSelected=true;profile().grade=g;persist();home();requestAnimationFrame(()=>$('#subject-section')?.scrollIntoView({behavior:'smooth',block:'start'}))}
function homeTiles(){let gi=grades.indexOf(grade),data=gi<3?kidTiles:subjects.map(([id,ic,name,color])=>[id,ic,name,'ทั้งหมด',color]);return '<div class="grid">'+data.map(([id,ic,name,cat,color])=>'<button class="tile" style="--t:'+color+'" onclick="chooseSubject(\''+id+'\',\''+esc(cat)+'\')"><span class="emoji">'+ic+'</span><strong>'+name+'</strong></button>').join('')+'</div>'}
home=function(){let st=stats();let groups=[['🧸 อนุบาล',grades.slice(0,3)],['📚 ประถมศึกษา',grades.slice(3,9)],['🎓 มัธยมศึกษาตอนต้น',grades.slice(9,12)],['🎓 มัธยมศึกษาตอนปลาย',grades.slice(12)]];
 mainContent('<div class="hero"><div><div class="kicker">Smart Student V2.0</div><h1>สวัสดี '+esc(profile().name)+' 👋</h1><p>วันนี้อยากเรียนระดับชั้นไหน?</p>'+'</div><div class="hero-art" aria-hidden="true">📚</div></div><div class="stats"><div class="stat"><b>'+st[0]+'</b><small>ชุดที่ทำแล้ว</small></div><div class="stat"><b>'+st[1]+'%</b><small>คะแนนเฉลี่ย</small></div><div class="stat"><b>'+st[2]+'</b><small>ตอบถูกสะสม</small></div></div><div class="section-title"><h2 style="margin:0">เลือกระดับชั้น</h2>'+(classSelected?'<span class="badge-v2">'+esc(grade)+'</span>':'')+'</div>'+groups.map(([n,gs])=>'<div class="grade-group"><strong>'+n+'</strong><div class="grade-grid">'+gs.map(g=>'<button class="grade-btn '+(classSelected&&grade===g?'active':'')+'" onclick="chooseGrade(\''+g+'\')">'+g+'</button>').join('')+'</div></div>').join('')+(classSelected?'<div id="subject-section" style="scroll-margin-top:78px"><div class="section-title"><h2 style="margin:0">เลือกวิชา '+esc(grade)+'</h2><button class="back" onclick="classSelected=false;home()">ซ่อน ✕</button></div>'+homeTiles()+'</div>':'<div class="notice">กรุณาเลือกระดับชั้นเพื่อแสดงวิชาเรียน</div>')+'<div class="section-title"><h2 style="margin:0">พักสมอง</h2><button class="back" onclick="go(\'games\')">ห้องเกม →</button></div><div class="game-grid"><button class="tile" onclick="openGame(\'xo\')"><span class="emoji">❌⭕</span><strong>เกม OX</strong></button><button class="tile" onclick="openGame(\'memory\')"><span class="emoji">🃏</span><strong>จับคู่ภาพ</strong></button></div>');
}
chooseSubject=function(s,cat='ทั้งหมด'){if(!classSelected){classSelected=true;grade=profile().grade||'ป.3'}chosenGrade=grade;profile().grade=grade;persist();subject=s;category=cat;sourceMode='all';level=0;iqType='ทั้งหมด';listenType='เสียงจริง';language='อังกฤษ';setView('setup')}
function titleFor(){if((grades.indexOf(grade)<3&&category!=='ทั้งหมด'&&kidTopics.includes(category))||(subject==='social'&&category===religionTopic22))return category;return subName(subject)}
setup=function(){if(subject==='read'){practiceSetup();return}let gi=grades.indexOf(grade), title=titleFor(),catOptions=subject==='general'&&gi>=3?['ทั้งหมด',...new Set(bank.filter(x=>x.s==='general'&&gi>=x.from&&gi<=x.to).map(x=>x.cat))]:subject==='social'&&gi>=3?['ทั้งหมด',religionTopic22]:[];
 let langs=subject==='read'?['ไทย','อังกฤษ','จีน']:subject==='listen'?['ไทย','อังกฤษ','จีน']:[];let languageUI=langs.length?'<h2>เลือกภาษา</h2><div class="flex" style="flex-wrap:nowrap">'+langs.map(l=>'<button class="level '+(language===l?'active':'')+'" onclick="language=\''+l+'\';setup()">'+({ไทย:'🇹🇭',อังกฤษ:'🇬🇧',จีน:'🇨🇳'}[l])+' '+l+'</button>').join('')+'</div>':'';
 let iqUI=subject==='iq'?'<h2>ประเภทแบบทดสอบ</h2><div class="mode-grid">'+iqTypes.map((v,i)=>'<button class="mode-tile '+(iqType===v?'active':'')+'" style="background:'+['#eee5ff','#e5edff','#dcf5e8','#fff1d2','#ffe5ee','#e5f0fc','#fff0de','#def5ea'][i]+'" onclick="iqType=\''+v+'\';setup()"><span>'+['🎯','🔢','🧩','🔍','🧊','🧠','💡','🔗'][i]+'</span><b>'+(i===0?'รวมทุกประเภท':v)+'</b></button>').join('')+'</div>':'';
 let listenUI=subject==='listen'?'<h2>รูปแบบการฟัง</h2><div class="mode-grid">'+[['เสียงจริง','🐾','ฟังเสียงจริงรอบตัว'],['ไทย','🇹🇭','ฟังภาษาไทย'],['อังกฤษ','🇬🇧','ฟังภาษาอังกฤษ'],['จีน','🇨🇳','ฟังภาษาจีน']].map(([v,ic,n])=>'<button class="mode-tile '+(listenType===v?'active':'')+'" style="background:#e1f4eb" onclick="listenType=\''+v+'\';if(listenType!==\'เสียงจริง\')language=listenType;setup()"><span>'+ic+'</span><b>'+n+'</b></button>').join('')+'</div>':'';
 let bankUI=(!['read','listen','iq'].includes(subject))?'<details style="margin-top:14px"><summary class="muted">แหล่งโจทย์</summary><select style="margin-top:8px" onchange="sourceMode=this.value"><option value="all" '+(sourceMode==='all'?'selected':'')+'>ทั้งหมด</option><option value="original" '+(sourceMode==='original'?'selected':'')+'>แบบฝึกหัดในแอป</option><option value="custom" '+(sourceMode==='custom'?'selected':'')+'>เฉพาะข้อสอบนำเข้า</option></select></details>':'';
 mainContent('<button class="back" onclick="go(\'home\')">‹ เลือกวิชาอื่น</button><div class="hero" style="margin:8px 0 16px"><div><div class="kicker">'+esc(grade)+' • '+esc(profile().name)+'</div><h1>'+esc(title)+'</h1></div><div class="hero-art">'+(subjects.find(s=>s[0]===subject)?.[1]||'📘')+'</div></div><div class="panel"><div class="row"><b>ระดับชั้น '+esc(grade)+'</b><button class="btn small-btn" onclick="go(\'home\')">เปลี่ยนชั้น</button></div>'+iqUI+listenUI+((subject==='listen'&&listenType==='เสียงจริง')||subject==='read'?languageUI:'')+(catOptions.length?'<h2>หมวดหมู่</h2><select onchange="category=this.value;setup()">'+catOptions.map(c=>'<option '+(c===category?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select>':'')+'<h2>ระดับความยาก</h2><div class="flex" style="flex-wrap:nowrap">'+levels.map((x,i)=>'<button class="level '+(level===i?'active':'')+'" onclick="level='+i+';setup()">'+['🌱','⭐','🏆'][i]+' '+x+'</button>').join('')+'</div><div class="panel" style="box-shadow:none;background:var(--surface2)"><div class="row"><span>จำนวนข้อ</span><b>30 ข้อ</b></div><div class="row muted"><span>เวลาทำข้อสอบ</span><b>'+(settings().limit?settings().limit+' นาที':'ไม่จำกัดเวลา')+'</b></div></div>'+(subject==='listen'&&listenType==='เสียงจริง'?'<p class="muted">มีไฟล์เสียงบันทึกจริง '+soundData.length+' คลิป'+(soundData.length<30?' และโจทย์ฟังคำศัพท์เพื่อครบ 30 ข้อ':'')+'</p>':'')+bankUI+'<button class="primary wide" style="margin-top:15px" onclick="startExam()">เริ่มทำแบบทดสอบ →</button></div>')
}
startExam=function(){if(subject==='read'){startPractice();return}stopMedia();let {qs,seenKey,available}=chooseSet(grade,subject,level,category,sourceMode);if(qs.length<30){alert('คลังนี้มี '+available+' ข้อ ต้องมีอย่างน้อย 30 ข้อ ลองเปลี่ยนวิชาหรือระดับความยาก หรือเพิ่มข้อสอบในคลัง');return}
 let single=grades.indexOf(grade)<3||['read','listen','iq'].includes(subject);exam={id:Date.now(),qs,seenKey,answers:Array(30).fill(null),matchDraft:{},matchLeft:{},readDraft:{},memSeen:{},index:0,page:0,pageSize:single?1:2,start:Date.now(),grade,subject,level,category,sourceMode,lang:language,iqType,listenType,title:titleFor(),nickname:profile().name,limit:settings().limit||0};
 expiryBusy=false;view='exam';render();clearInterval(quizClock);quizClock=setInterval(updateClock,750);window.scrollTo(0,0);autoQuestion();}
function updateClock(){if(!exam||view!=='exam')return;let elapsed=Date.now()-exam.start;let el=$('#clock');if(el)el.textContent=exam.limit?duration(Math.max(0,exam.limit*60000-elapsed)):duration(elapsed);if(exam.limit&&elapsed>=exam.limit*60000&&!expiryBusy){expiryBusy=true;finishExam(true)}}
function autoQuestion(){if(exam&&grades.indexOf(exam.grade)<3&&settings().auto)speakQuestion(exam.page*exam.pageSize)}
function navigatePage(p){if(!exam)return;let pages=Math.ceil(exam.qs.length/exam.pageSize);if(p<0||p>=pages)return;for(const k of Object.keys(exam.memSeen))if(exam.memSeen[k]==='show')exam.memSeen[k]='done';stopMedia();exam.page=p;exam.index=p*exam.pageSize;examPage();window.scrollTo(0,0);autoQuestion()}
function isAnswered(a){return a!==null&&a!==undefined}
function nextUnanswered(){
 if(!exam)return;
 let e=exam,i=e.answers.findIndex(a=>!isAnswered(a));
 if(i===-1){finishExam();return}
 let p=Math.floor(i/e.pageSize);
 if(e.page!==p)navigatePage(p);
 requestAnimationFrame(()=>{if(exam===e){document.getElementById('question'+i)?.scrollIntoView({block:'center',behavior:'instant'})}});
}
function nextExamPage(){
 if(!exam)return;
 let lastPage=Math.ceil(exam.qs.length/exam.pageSize)-1;
 if(exam.page<lastPage)navigatePage(exam.page+1);
 else nextUnanswered();
}
function pendingExamNotice(e){
 if(e.page!==Math.ceil(e.qs.length/e.pageSize)-1)return '';
 let missing=e.answers.flatMap((a,i)=>isAnswered(a)?[]:[i+1]);
 if(!missing.length)return '<div class="notice">ตอบครบแล้ว สามารถตรวจคำตอบได้</div>';
 return '<div class="notice" role="status"><b>เหลืออีก '+missing.length+' ข้อ</b><p style="margin:6px 0 10px">ยังไม่ได้ตอบข้อ '+missing.join(', ')+' กรุณาตอบให้ครบเพื่อดูคะแนน</p><button class="secondary wide" onclick="nextUnanswered()">ไปยังข้อที่ยังไม่ได้ตอบ</button></div>';
}
function questionVisual(q){return q.pic||q.kind==='match'||q.kind==='memory'}
function markAnswer(i,a){if(!exam)return;exam.answers[i]=a;if(exam.answers.every(isAnswered)){finishExam();return}examPage()}
answer=function(i){if(exam)markAnswer(exam.index,i)};
jump=function(i){if(exam)navigatePage(Math.floor(i/exam.pageSize))};
const matchColors=['#d16e94','#688ed2','#d09a43','#529d73'];
// One canonical map for drawing, editing and scoring. Null is never index zero.
function matchIndex285(value,count){
 const n=typeof value==='number'?value:typeof value==='string'&&/^(0|[1-9][0-9]*)$/.test(value)?Number(value):NaN;
 return Number.isInteger(n)&&n>=0&&n<count?n:null;
}
function matchDraft285(q,input){
 const n=q?.left?.length||0, r=q?.right?.length||0,used=new Set();
 return Array.from({length:n},(_,i)=>{
  const x=Array.isArray(input)?matchIndex285(input[i],r):null;
  if(x===null||used.has(x))return null;
  used.add(x);return x;
 });
}
function matchComplete285(q,input){
 if(!Array.isArray(input)||!q?.left?.length||input.length!==q.left.length)return null;
 const map=matchDraft285(q,input);return map.every(x=>x!==null)?map:null;
}
function syncMatchAnswers285(e){
 if(!e)return;
 e.qs.forEach((q,i)=>{
  if(q.kind!=='match')return;
  const raw=e.online25?.locked?e.answers[i]:e.matchDraft?.[i]??e.answers[i];
  e.answers[i]=matchComplete285(q,raw);
 });
}
function selectMatchLeft(i,j){
 const e=exam,q=e?.qs[i];
 if(!e||e.online25?.locked||q?.kind!=='match'||matchIndex285(j,q.left.length)===null)return;
 e.matchLeft[i]=Number(j);examPage();
}
function selectMatchRight(i,j){
 const e=exam,q=e?.qs[i];
 if(!e||e.online25?.locked||q?.kind!=='match')return;
 const left=matchIndex285(e.matchLeft[i],q.left.length),right=matchIndex285(j,q.right.length);
 if(left===null||right===null)return;
 const draft=matchDraft285(q,e.matchDraft[i]??e.answers[i]);
 for(let k=0;k<draft.length;k++)if(draft[k]===right)draft[k]=null;
 draft[left]=right;e.matchDraft[i]=draft;e.matchLeft[i]=-1;
 const answer=matchComplete285(q,draft);
 if(answer)markAnswer(i,answer);else{e.answers[i]=null;examPage()}
}
function clearMatch(i){
 const e=exam,q=e?.qs[i];
 if(!e||e.online25?.locked||q?.kind!=='match')return;
 e.matchDraft[i]=Array(q.left.length).fill(null);e.matchLeft[i]=-1;e.answers[i]=null;examPage();
}
function matchQuestionHTML(q,i){let d=exam.matchDraft[i]||Array(q.left.length).fill(null),sel=exam.matchLeft[i];return '<div class="muted center">แตะด้านซ้าย แล้วแตะคู่ทางขวา</div><div class="match-grid"><div class="match-col">'+q.left.map((x,j)=>'<button class="match-option '+(sel===j?'selected':d[j]!==null?'linked':'')+'" style="--match:'+matchColors[j]+'" onclick="selectMatchLeft('+i+','+j+')">'+esc(x)+'<small>'+(d[j]!==null?'→ '+(d[j]+1):letters[j])+'</small></button>').join('')+'</div><div class="match-center">'+q.left.map((_,j)=>'<div style="height:83px;color:'+matchColors[j]+'">'+(d[j]!==null?'→':'·')+'</div>').join('')+'</div><div class="match-col">'+q.right.map((x,j)=>{let f=d.indexOf(j);return '<button class="match-option '+(f>=0?'linked':'')+'" style="--match:'+matchColors[Math.max(0,f)]+'" onclick="selectMatchRight('+i+','+j+')">'+esc(x)+'<small>'+(j+1)+(f>=0?' • '+letters[f]:'')+'</small></button>'}).join('')+'</div></div><button class="secondary wide" onclick="clearMatch('+i+')">จับคู่ใหม่</button>'}
// Listen and repeat: independent of exam answers, timer, scoring, and speech recognition.
let speakingPractice=null;
const thaiLetterNames=Object.fromEntries(Array.from('กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ').map((letter,i)=>[letter,('กอ ไก่|ขอ ไข่|ขอ ขวด|คอ ควาย|คอ คน|คอ ระฆัง|งอ งู|จอ จาน|ฉอ ฉิ่ง|ชอ ช้าง|ซอ โซ่|ชอ เฌอ|ยอ หญิง|ดอ ชฎา|ตอ ปฏัก|ถอ ฐาน|ทอ มณโฑ|ทอ ผู้เฒ่า|นอ เณร|ดอ เด็ก|ตอ เต่า|ถอ ถุง|ทอ ทหาร|ทอ ธง|นอ หนู|บอ ใบไม้|ปอ ปลา|ผอ ผึ้ง|ฝอ ฝา|พอ พาน|ฟอ ฟัน|พอ สำเภา|มอ ม้า|ยอ ยักษ์|รอ เรือ|ลอ ลิง|วอ แหวน|สอ ศาลา|สอ ฤๅษี|สอ เสือ|หอ หีบ|ลอ จุฬา|ออ อ่าง|ฮอ นกฮูก').split('|')[i]]));
function practiceSpoken(q){return q.lang==='th-TH'&&thaiLetterNames[q.readText]?thaiLetterNames[q.readText]:q.readText}
function practiceSetup(){
 stopMedia();
 mainContent('<button class="back" onclick="go(\'home\')">‹ เลือกวิชาอื่น</button><div class="hero" style="margin:8px 0 16px"><div><div class="kicker">'+esc(grade)+' • '+esc(profile().name)+'</div><h1>ฝึกพูดตาม</h1><p>ฟังเสียงตัวอย่าง แล้วลองพูดตามได้เลย</p></div><div class="hero-art" aria-hidden="true">🗣️</div></div><div class="panel"><div class="row"><b>ระดับชั้น '+esc(grade)+'</b><button class="btn small-btn" onclick="go(\'home\')">เปลี่ยนชั้น</button></div><h2>เลือกภาษา</h2><div class="flex" style="flex-wrap:nowrap">'+['ไทย','อังกฤษ','จีน'].map(l=>'<button class="level '+(language===l?'active':'')+'" aria-pressed="'+(language===l)+'" onclick="language=\''+l+'\';practiceSetup()">'+({ไทย:'🇹🇭',อังกฤษ:'🇬🇧',จีน:'🇨🇳'}[l])+' '+l+'</button>').join('')+'</div><h2>เลือกระดับการฝึก</h2><div class="flex" style="flex-wrap:nowrap">'+levels.map((l,i)=>'<button class="level '+(level===i?'active':'')+'" aria-pressed="'+(level===i)+'" onclick="level='+i+';practiceSetup()">'+['🌱','⭐','🏆'][i]+' '+l+'</button>').join('')+'</div><div class="notice practice-note">ฝึกได้ตามสบาย ไม่จับเวลา ไม่คิดคะแนน และไม่ใช้ไมโครโฟน</div><button class="primary wide" onclick="startPractice()">เริ่มฝึกพูดตาม →</button></div>');
}
function startPractice(){
 const rows=readingPool(grades.indexOf(grade),level,language).filter(q=>typeof q.readText==='string'&&q.readText.trim());
 const items=[...new Map(rows.map(q=>[q.readText.normalize('NFC').trim(),q])).values()];
 if(!items.length){alert('ยังไม่มีคำฝึกสำหรับระดับนี้ กรุณาเลือกระดับอื่น');return}
 // No 30-item limit: offer the available learning material in order.
 speakingPractice={items,index:0,showHelp:true,lang:language,grade,level};
 go('practice');
}
function practicePage(){
 const p=speakingPractice;if(!p||!p.items.length){go('setup');return}
 const q=p.items[p.index],letter=q.lang==='th-TH'?thaiLetterNames[q.readText]:'',sentence=q.readText.length>18,help=[q.pron,letter||(q.meaning!==q.readText?q.meaning:'')].filter(Boolean);
 mainContent('<div class="row practice-heading"><button class="back" onclick="go(\'setup\')">‹ เลือกภาษา</button><button class="btn small-btn" onclick="go(\'home\')">จบการฝึก</button></div><div class="row"><h1 class="bighead" style="margin:8px 0">ฝึกพูดตาม</h1><span class="badge-v2">'+esc(p.lang)+' • '+esc(p.grade)+'</span></div><div class="book-cover practice-cover"><div class="paper practice-paper"><div class="paper-top"><b>ภาษา'+esc(p.lang)+'</b><span class="muted">'+esc(levels[p.level])+'</span></div><div class="practice-content"><p class="muted">ฟังแล้วพูดตาม</p>'+(q.icon?'<div class="practice-picture" aria-hidden="true">'+esc(q.icon)+'</div>':'')+'<div class="practice-word '+(sentence?'practice-sentence':'')+'" lang="'+esc(q.lang)+'">'+esc(q.readText)+'</div><div id="practice-help" class="practice-help" '+(p.showHelp?'':'hidden')+'>'+help.map(v=>'<div>'+esc(v)+'</div>').join('')+'</div>'+(help.length?'<label class="checkline practice-check"><input type="checkbox" '+(p.showHelp?'checked':'')+' onchange="practiceHelp(this.checked)"> แสดงคำอ่านและความหมาย</label>':'')+'<button class="sound-btn practice-play" onclick="playPractice()">🔊 ฟังเสียงตัวอย่าง</button><div id="practice-status" class="practice-status muted" role="status" aria-live="polite">กดฟัง แล้วลองพูดตามด้วยตัวเอง</div></div></div></div><div class="notice practice-note">พูดตามได้หลายครั้ง ไม่ต้องส่งคำตอบ และหยุดพักเมื่อไรก็ได้</div>');
 const last=p.index===p.items.length-1;
 addFooter(footer(p.index+1,p.items.length,'practiceMove(-1)',last?"practiceRestart()":'practiceMove(1)',p.index===0,false,last?'เริ่มใหม่ ↻':'ถัดไป ›','คำฝึก'));
}
function practiceHelp(show){if(!speakingPractice)return;speakingPractice.showHelp=show;const el=document.getElementById('practice-help');if(el)el.hidden=!show}
function playPractice(){
 const p=speakingPractice,q=p?.items[p.index];if(view!=='practice'||!q)return;
 speak(practiceSpoken(q),q.lang,'practice-status',()=>{if(view==='practice'&&speakingPractice===p&&p.items[p.index]===q){const e=document.getElementById('practice-status');if(e)e.textContent='ถึงตาของเราแล้ว พูดตามได้เลย! กดฟังอีกครั้งได้'}})
}
function practiceMove(step){const p=speakingPractice;if(view!=='practice'||!p)return;const index=p.index+step;if(index<0||index>=p.items.length)return;stopMedia();p.index=index;practicePage();window.scrollTo(0,0)}
function practiceRestart(){const p=speakingPractice;if(view!=='practice'||!p)return;stopMedia();p.index=0;practicePage();window.scrollTo(0,0)}
// Historical reading scores can still be reviewed, but cannot start a new reading examination.
function readQuestionHTML(q,i){return '<div class="center"><div class="read-target">'+esc(q.readText)+'</div><button class="sound-btn" onclick="readExample('+i+')">🔊 ฟังตัวอย่าง</button><div id="readexample'+i+'" role="status"></div></div>'}
function revealMemory(i){if(!exam)return;let q=exam.qs[i];if(exam.memSeen[i])return;exam.memSeen[i]='show';examPage();let e=exam;clearTimeout(memoryTimer);memoryTimer=setTimeout(()=>{if(exam===e&&view==='exam'){exam.memSeen[i]='done';examPage()}},grades.indexOf(exam.grade)<3?6000:4000)}
function regularChoices(q,i,kg){let pic=questionVisual(q)&&q.options.every(x=>String(x).length<=20),isListen=q.kind==='listen',containsListen=q.kind==='listen';return '<div class="'+(q.options.every(x=>String(x).length<=42)?'choices-grid ':' ')+(pic?'picchoice ':'')+(kg?'kidchoice':'')+'">'+q.options.map((o,j)=>'<div><button class="choice '+(exam.answers[i]===j?'picked':'')+'" onclick="markAnswer('+i+','+j+')"><span class="letter">'+letters[j]+'</span><span>'+esc(o)+'</span></button>'+(kg&&!isListen?'<button class="back small-btn" style="margin:0 0 5px" onclick="speakOption('+i+','+j+')">🔊 ฟังตัวเลือก</button>':'')+'</div>').join('')+'</div>'}
function examQuestion(q,i,kg){let qtext=q.kind==='read'?'อ่านคำหรือประโยคที่แสดง':q.question;let h='<section class="paper-question" id="question'+i+'"><div class="row"><span class="question-number">ข้อที่ '+(i+1)+'</span>'+(kg&&q.kind!=='read'?'<button class="back small-btn" onclick="speakQuestion('+i+')">🔊 ฟังคำถาม</button>':'')+'</div><h3 class="'+(kg||questionVisual(q)?'visual':'')+'">'+esc(qtext)+'</h3>'+imageHTML(q);
 if(q.kind==='match')h+=matchQuestionHTML(q,i);
 else if(q.kind==='read')h+=readQuestionHTML(q,i);
 else if(q.kind==='listen'){h+='<div class="center"><button class="audio-ball" onclick="playListening('+i+')" aria-label="ฟังเสียง">🔊</button><b>กดเพื่อฟังเสียง</b><div id="qstatus'+i+'" class="muted" role="status">ฟังซ้ำได้</div>'+'</div>'+listeningTextHTML282(q,i)+regularChoices(q,i,kg)}
 else if(q.kind==='memory'){let m=exam.memSeen[i];if(m==='show'){h+='<div class="reading-pic" style="font-size:35px">'+esc(q.memoryText)+'</div><p class="center muted">จดจำลำดับภาพ</p>'}else if(m==='done'){h+=regularChoices(q,i,kg)}else{h+='<button class="secondary wide" onclick="revealMemory('+i+')">👀 เปิดภาพให้จดจำ</button><p class="muted center">ภาพจะปิดอัตโนมัติ แล้วจึงเลือกคำตอบ</p>'}}
 else h+=regularChoices(q,i,kg);
 return h+'</section>'
}
examPage=function(){if(!exam){go('home');return}let e=exam,pages=Math.ceil(e.qs.length/e.pageSize),start=e.page*e.pageSize,done=e.answers.filter(isAnswered).length,kg=grades.indexOf(e.grade)<3;mainContent('<div class="row"><button class="back" onclick="go(\'setup\')">‹ ออกจากข้อสอบ</button><span class="badge-v2">⏱ <span id="clock">'+(e.limit?duration(Math.max(0,e.limit*60000-Date.now()+e.start)):duration(Date.now()-e.start))+'</span></span></div><div class="row"><b>'+esc(e.title)+' '+esc(e.grade)+'</b><span class="badge-v2">'+levels[e.level]+'</span></div><div class="row muted"><span>'+esc(e.nickname)+'</span><span>ตอบแล้ว '+done+' / 30</span></div><div class="progress"><div style="width:'+done/30*100+'%"></div></div><div class="book-cover"><div class="paper"><div class="paper-top"><b style="color:var(--purple)">'+esc(e.title)+'</b><span class="muted">'+(e.pageSize===1?'ข้อ '+(start+1):'ข้อ '+(start+1)+'–'+Math.min(start+2,30))+'</span></div>'+e.qs.slice(start,start+e.pageSize).map((q,j)=>examQuestion(q,start+j,kg)).join('')+'</div></div>'+pendingExamNotice(e)+'<details class="panel"><summary>เลือกหน้าหนังสือ</summary><div class="page-choices">'+Array.from({length:pages},(_,p)=>'<button class="'+(e.answers.slice(p*e.pageSize,p*e.pageSize+e.pageSize).every(isAnswered)?'done ':'')+(p===e.page?'now':'')+'" onclick="navigatePage('+p+')">'+(p+1)+'</button>').join('')+'</div><div class="muted">สีเขียวคือหน้าที่ตอบครบแล้ว</div></details><div class="bookfooter-placeholder"></div>');addFooter(footer(e.page+1,pages,'navigatePage('+(e.page-1)+')','nextExamPage()',e.page===0,false,e.page===pages-1?(done===e.qs.length?'ตรวจคำตอบ':'ไปข้อที่ขาด'):'ถัดไป ›','ตอบ '+done+'/'+e.qs.length));updateClock()}
let swipeStart=null;
document.addEventListener('touchstart',ev=>{if(!['exam','review','practice'].includes(view)||ev.target.closest('button,input,select,textarea,details'))return;let t=ev.touches[0];swipeStart={x:t.clientX,y:t.clientY}}, {passive:true});
document.addEventListener('touchend',ev=>{if(!swipeStart)return;let t=ev.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>75&&Math.abs(dx)>Math.abs(dy)*1.7){if(view==='exam'&&exam)navigatePage(exam.page+(dx<0?1:-1));if(view==='review')reviewJump(reviewIndex+(dx<0?1:-1))}},{passive:true});
function correctAnswer(q,a){if(a===null||a===undefined)return false;if(q.kind==='match'){const selected=matchComplete285(q,a),expected=matchComplete285(q,q.map);return !!selected&&!!expected&&selected.every((v,j)=>v===expected[j]);}if(q.kind==='read')return typeof a==='object'&&a.matched===true;return q.answer===a}
function feedback(score,count){let p=count?score/count:0;return p>=.9?{name:'ดีเยี่ยม',icon:'🏆',bg:'#fff0c3',accent:'#e5ae32',text:'#9a6810',message:'สุดยอดเลย',effect:'gold',sub:'ความตั้งใจของหนูยอดเยี่ยมมาก'}:p>=23/30?{name:'ดีมาก',icon:'🌟',bg:'#ece5ff',accent:'#8467d6',text:'#5942a7',message:'เก่งมาก',effect:'stars',sub:'ทำได้ดีมาก พัฒนาต่อไปนะ'}:p>=.6?{name:'ดี',icon:'🎉',bg:'#e0f5e7',accent:'#53ae80',text:'#267f54',message:'ทำได้ดีเลย',effect:'balloons',sub:'ทุกครั้งที่ฝึกทำให้เราเก่งขึ้น'}:p>=.5?{name:'พอใช้',icon:'💪',bg:'#e4efff',accent:'#6594d1',text:'#3469aa',message:'พยายามได้ดีมาก',effect:'gentle',sub:'มาทบทวนข้อที่ยังไม่เข้าใจกัน'}:{name:'ควรฝึกเพิ่มเติม',icon:'🌱',bg:'#fff1df',accent:'#de9a58',text:'#96642f',message:'ไม่เป็นไรนะ',effect:'gentle',sub:'ทุกครั้งที่ฝึกคือการพัฒนาตัวเอง'};}
function playChime(effect){if(!settings().effects)return;try{let AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let ctx=new AC(),notes=effect==='gold'?[523,659,784,1047]:effect==='stars'?[523,659,784]:effect==='balloons'?[523,659,698]:[440,523];ctx.resume().then(()=>{notes.forEach((hz,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.15;o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.26)});setTimeout(()=>ctx.close(),1300)}).catch(()=>{})}catch(e){}}
finishExam=function(timedOut=false){let e=exam;if(!e)return;syncMatchAnswers285(e);clearInterval(quizClock);stopMedia();let score=e.qs.reduce((n,q,i)=>n+Number(correctAnswer(q,e.answers[i])),0);result={id:String(Date.now())+Math.random(),profile:profile().id,nickname:e.nickname,grade:e.grade,subject:e.subject,title:e.title,level:e.level,category:e.category,sourceMode:e.sourceMode,lang:e.lang,iqType:e.iqType,listenType:e.listenType,date:new Date().toISOString(),score,count:e.qs.length,ms:Date.now()-e.start,qs:e.qs,answers:e.answers,timedOut,listenTextUsed282:Object.keys(e.listenTextUsed282||{}).length,manual:e.answers.filter(a=>a&&typeof a==='object'&&!Array.isArray(a)&&a.manual).length};db.history.unshift(result);let seen=new Set(db.seen[e.seenKey]||[]);e.qs.filter((q,i)=>isAnswered(e.answers[i])).forEach(q=>seen.add(questionID(q)));db.seen[e.seenKey]=[...seen].slice(-3000);persist();exam=null;view='result';filter='all';reviewIndex=0;render();window.scrollTo(0,0);playChime(feedback(score,result.count).effect)}
function nicknameFor(r){return r.nickname||db.profiles.find(p=>p.id===r.profile)?.name||'นักเรียน'}
function taskBars(r){let by={};r.qs.forEach((q,i)=>{let k=q.topic||'ทั่วไป';if(!by[k])by[k]={n:0,c:0};by[k].n++;by[k].c+=Number(correctAnswer(q,r.answers[i]))});return '<div class="panel"><h3>ผลการประเมินแยกตามทักษะ</h3>'+Object.entries(by).map(([k,x])=>'<div style="margin:12px 0"><div class="row"><span>'+esc(k)+'</span><b>'+x.c+'/'+x.n+'</b></div><div class="historybar"><div style="width:'+x.c/x.n*100+'%;background:'+(x.c===x.n?'#66b68f':'#e1b758')+'"></div></div></div>').join('')+(Object.entries(by).some(([k,x])=>x.c<x.n)?'<div class="notice"><b>ทักษะที่ควรทบทวน:</b> '+Object.entries(by).filter(([k,x])=>x.c<x.n).map(([k])=>esc(k)).join('、')+'</div>':'')+'</div>'}
resultPage=function(){if(!result){go('history');return}let r=result,p=r.count?r.score/r.count:0,t=feedback(r.score,r.count),name=nicknameFor(r),effect=t.effect==='gold'||t.effect==='stars'||t.effect==='balloons';
let conf=effect?Array.from({length:t.effect==='gold'?32:16},(_,i)=>'<i aria-hidden="true" class="confetti" style="--x:'+(i*37%100)+'%;--c:'+['#f3c64f','#a48de8','#e793a8','#7bd0a8','#71b7ed'][i%5]+';--dur:'+(1.8+i%5*.23)+'s;--delay:'+(i%9*.07)+'s;'+(t.effect==='stars'?'border-radius:50%':'')+'"></i>').join(''):'';
mainContent('<div class="resulthero" style="background:'+t.bg+';color:'+t.text+'">'+conf+'<div class="success-art">'+t.icon+'</div><h1 style="margin:8px 0">'+esc(t.message)+' '+esc(name)+'!</h1><p style="margin:0">'+esc(t.sub)+'</p><p style="font-size:13px;margin:8px 0">'+esc(r.title||subName(r.subject))+' • '+esc(r.grade)+' • '+levels[r.level]+'</p><div class="score-ring" style="--pct:'+p*100+'%;background:conic-gradient('+t.accent+' '+p*100+'%,#ffffff8c 0)"><div style="background:#fffdf9;color:'+t.text+'"><b>'+r.score+'/'+r.count+'</b><span>'+(p*100).toFixed(2)+'%</span></div></div><h2 style="margin:10px 0 0">ผลประเมิน: '+t.name+'</h2></div><div class="stats"><div class="stat"><b style="color:#25845d">'+r.score+'</b><small>ตอบถูก</small></div><div class="stat"><b style="color:#cc616b">'+(r.count-r.score)+'</b><small>ตอบผิด / ไม่ตอบ</small></div><div class="stat"><b>'+duration(r.ms)+'</b><small>เวลาที่ใช้</small></div></div>'+(r.timedOut?'<div class="notice">หมดเวลาที่กำหนด ข้อที่ยังไม่ตอบนับเป็นไม่ถูก</div>':'')+(r.listenTextUsed282?'<div class="notice"><b>ใช้โจทย์แบบอ่านแทนเสียง '+Number(r.listenTextUsed282)+' ข้อ</b><br>คะแนนรวมตามคำตอบเดิม แต่ส่วนนี้เป็นการอ่าน/คำใบ้ ไม่ใช่การทดสอบฟังเสียงโดยตรง</div>':'')+(r.subject==='iq'?taskBars(r)+'<p class="muted">เป็นคะแนนแบบฝึกทักษะ ไม่ใช่ค่า IQ มาตรฐาน</p>':'')+(r.subject==='read'?'<div class="notice">การประเมินเป็นการเปรียบเทียบข้อความที่ระบบรู้จำ ไม่ใช่คะแนนความถูกต้องของเสียงหรือวรรณยุกต์'+(r.manual?' • ผู้ปกครองตรวจเอง '+r.manual+' ข้อ':'')+'</div>':'')+'<div class="panel"><h3>เกณฑ์การประเมิน</h3>'+[['27–30','ดีเยี่ยม'],['23–26','ดีมาก'],['18–22','ดี'],['15–17','พอใช้'],['0–14','ควรฝึกเพิ่มเติม']].map(([s,n])=>'<div class="row" style="border-radius:9px;padding:9px;'+(t.name===n?'background:'+t.bg+';color:'+t.text:'')+'"><span>'+s+' คะแนน</span><b>'+n+(t.name===n?' ✓':'')+'</b></div>').join('')+'</div><div class="panel"><button class="primary wide" onclick="openReview(\'all\')">📖 เปิดหนังสือเฉลย '+r.count+' ข้อ</button><button class="secondary wide" style="margin-top:9px" '+(r.score===r.count?'disabled':'')+' onclick="openReview(\'wrong\')">ทบทวนเฉพาะข้อที่ตอบผิด</button><div class="flex" style="margin-top:9px"><button class="btn" style="flex:1" onclick="newFromResult()">ทำชุดใหม่</button><button class="btn" style="flex:1" onclick="go(\'games\')">🎮 เล่นเกม</button></div><p class="muted center">'+(saveError?'ไม่สามารถบันทึกผลลงเครื่องได้':'บันทึกผลสอบแล้ว')+'</p></div>');}
function newFromResult(){grade=result.grade;chosenGrade=grade;profile().grade=grade;classSelected=true;persist();subject=result.subject;level=result.level;category=result.category||'ทั้งหมด';language=result.lang||'อังกฤษ';iqType=result.iqType||'ทั้งหมด';listenType=result.listenType||'เสียงจริง';sourceMode=result.sourceMode||'all';go('setup')}
function openReview(f){filter=f;reviewIndex=0;setView('review')}
function reviewIndices(){return result?result.qs.map((q,i)=>i).filter(i=>filter==='all'||!correctAnswer(result.qs[i],result.answers[i])):[]}
function reviewJump(p){let n=reviewIndices().length;if(p<0||p>=n)return;stopMedia();reviewIndex=p;reviewPage();window.scrollTo(0,0)}
function explainAudio(i){let q=result.qs[i];speak(q.explain,'th-TH','rstatus'+i)}
function reviewAnswer(q,a){if(q.kind==='match'){let map=Array.isArray(a)?a:[];return '<div class="muted">คู่ที่เลือก</div>'+q.left.map((l,j)=>'<div class="choice '+(map[j]===q.map[j]?'good':'bad')+'">'+esc(l)+' → '+esc(q.right[map[j]]||'ไม่ได้จับคู่')+'</div>').join('')+'<p><b>คู่ที่ถูกต้อง:</b></p>'+q.left.map((l,j)=>'<div class="choice good">'+esc(l)+' → '+esc(q.right[q.map[j]])+' ✓</div>').join('')}
 if(q.kind==='read'){return '<div class="center"><div class="read-target">'+esc(q.readText)+'</div><div class="muted">'+esc(q.pron||'')+'<br>'+esc(q.meaning||'')+'</div></div><p>คำพูดที่ระบบได้ยิน: <b>'+esc(a?.transcript||'ไม่มีข้อความ')+'</b></p>'+(a?.manual?'<div class="notice">ผลประเมินจากผู้ปกครอง</div>':a?.provisional?'<div class="notice">ข้อความเบื้องต้นที่ผู้เรียนยืนยันแล้ว</div>':'')+'<button class="sound-btn" onclick="readExample('+result.qs.indexOf(q)+',true)">🔊 ฟังเสียงตัวอย่าง</button>'}
 return '<div class="choices-grid">'+q.options.map((o,j)=>'<div class="choice '+(j===q.answer?'good':j===a?'bad':'')+'"><span class="letter">'+letters[j]+'</span><span>'+esc(o)+(j===q.answer?' ✓':j===a?' ✗':'')+'</span></div>').join('')+'</div><p class="muted">คำตอบของ '+esc(nicknameFor(result))+': '+esc(q.options[a]??'ไม่ได้ตอบ')+'</p><b>คำตอบที่ถูกต้อง: '+esc(q.options[q.answer])+'</b>'}
function reviewSoundSource290(q){
 const r=q.soundId&&soundData.find(s=>s.id===q.soundId);
 const title=r?r.name+' • '+r.author+' • '+r.license+' • เสียงที่เปิดฟังเป็นคลิปที่ใช้ในเวอร์ชันปัจจุบัน':q.source||'แบบฝึกหัด';
 const u=r?r.url:q.url;
 return esc(title)+(u&&/^https?:\/\//.test(u)?' • <a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">ดูต้นฉบับ</a>':'');
}
reviewPage=function(){if(!result){go('history');return}let ids=reviewIndices();if(!ids.length){mainContent('<button class="back" onclick="setView(\'result\')">‹ ผลสอบ</button><div class="panel center">ตอบถูกทุกข้อ เยี่ยมมาก!</div>');return}reviewIndex=Math.min(reviewIndex,ids.length-1);let i=ids[reviewIndex],q=result.qs[i],a=result.answers[i],ok=correctAnswer(q,a);mainContent('<div class="row"><button class="back" onclick="setView(\'result\')">‹ กลับผลสอบ</button><span class="badge-v2">'+result.score+'/'+result.count+' คะแนน</span></div><h1 class="bighead">📖 หนังสือเฉลย</h1><div class="flex" style="flex-wrap:nowrap"><button class="level '+(filter==='all'?'active':'')+'" onclick="openReview(\'all\')">เฉลยทั้งหมด</button><button class="level '+(filter==='wrong'?'active':'')+'" onclick="openReview(\'wrong\')">เฉพาะข้อที่ผิด</button></div><div class="book-cover" style="margin-top:12px"><div class="paper"><div class="paper-top"><b>ข้อที่ '+(i+1)+'</b><span class="'+(ok?'badge-good':'badge-warn')+'">'+(ok?'✓ ตอบถูก':'✗ ตอบผิด / ไม่ตอบ')+'</span></div><div class="question" style="font-size:20px">'+esc(q.soundId?q.question.replace('เสียงจำลอง','เสียงจริง'):q.question)+'</div>'+imageHTML(q)+(q.kind==='listen'?'<button class="sound-btn" onclick="playListening('+i+',true)">🔊 ฟังเสียงอีกครั้ง</button>':'')+reviewAnswer(q,a)+'<div class="explain" style="margin-top:15px"><h3 style="color:var(--purple)">💡 ทำไมจึงตอบข้อนี้?</h3>'+esc(q.explain)+'</div><button class="sound-btn" onclick="explainAudio('+i+')">🔊 ฟังคำอธิบาย</button><div id="rstatus'+i+'" class="muted"></div><p class="muted small">ที่มา: '+reviewSoundSource290(q)+'</p></div></div>');addFooter(footer(reviewIndex+1,ids.length,'reviewJump('+(reviewIndex-1)+')','reviewJump('+(reviewIndex+1)+')',reviewIndex===0,reviewIndex===ids.length-1));}
function filteredHistory(){let h=myHist(),now=new Date(),start=null;if(historyPeriod==='วันนี้'){start=new Date(now);start.setHours(0,0,0,0)}else if(historyPeriod==='สัปดาห์นี้'){start=new Date(now);start.setDate(now.getDate()-((now.getDay()+6)%7));start.setHours(0,0,0,0)}else if(historyPeriod==='เดือนนี้'){start=new Date(now.getFullYear(),now.getMonth(),1)}return h.filter(r=>(!start||new Date(r.date)>=start)&&(histGrade==='ทั้งหมด'||r.grade===histGrade)&&(histSubject==='ทั้งหมด'||r.subject===histSubject)&&(histLevel==='ทั้งหมด'||String(r.level)===histLevel))}
function histFilterOpt(vals,current){return vals.map(([a,b])=>'<option value="'+esc(a)+'" '+(current===a?'selected':'')+'>'+esc(b)+'</option>').join('')}
historyPage=function(){let h=filteredHistory(),all=myHist(),st=[h.length,h.length?Math.round(h.reduce((a,x)=>a+x.score/x.count*100,0)/h.length):0,h.reduce((a,x)=>a+x.score,0)],scope=histGrade==='ทั้งหมด'?chosenGrade:histGrade;let relevant=all.filter(r=>r.grade===scope),curriculum=(grades.indexOf(scope)<3?kidTiles.map(([id,icon,name,cat,color])=>[id,icon,name,color,cat]):subjects.map(s=>[...s,'ทั้งหมด'])).filter(s=>(s[0]!=='read'||relevant.some(r=>r.subject==='read'))&&(s[0]!=='chinese'||grades.indexOf(scope)>=3||settings().kgChinese!==false||relevant.some(r=>r.subject==='chinese'))).map(s=>s[0]==='read'?[s[0],s[1],'ฝึกอ่าน (ผลสอบเดิม)',...s.slice(3)]:s),recordsFor=s=>relevant.filter(r=>r.subject===s[0]&&(grades.indexOf(scope)>=3||(r.category||'ทั้งหมด')===s[4]||(s[4]==='สิ่งต่าง ๆ รอบตัว'&&['ยานพาหนะ','วันและเดือน'].includes(r.category))||(s[4]==='ทักษะชีวิต'&&r.category==='จราจรและความปลอดภัย')));let done=curriculum.filter(s=>recordsFor(s).length),un=curriculum.filter(s=>!recordsFor(s).length),last=h.slice(0,7).reverse(),subjectStats=done.map(s=>{let arr=recordsFor(s),avg=arr.reduce((a,r)=>a+r.score/r.count*100,0)/arr.length;return {s,avg,hi:Math.max(...arr.map(r=>r.score)),lo:Math.min(...arr.map(r=>r.score)),n:arr.length}}),weak=subjectStats.filter(x=>x.avg<60);
mainContent('<div class="row"><h1 class="bighead">📊 ผลการเรียน</h1><span class="badge-v2">'+esc(profile().name)+'</span></div><div class="flex" style="flex-wrap:nowrap">'+['วันนี้','สัปดาห์นี้','เดือนนี้','ทั้งหมด'].map(p=>'<button class="level '+(historyPeriod===p?'active':'')+'" onclick="historyPeriod=\''+p+'\';historyPage()">'+p+'</button>').join('')+'</div><div class="panel"><div class="fields"><div><label>ระดับชั้น</label><select onchange="histGrade=this.value;historyPage()">'+histFilterOpt([['ทั้งหมด','ทั้งหมด'],...grades.map(g=>[g,g])],histGrade)+'</select></div><div><label>วิชา</label><select onchange="histSubject=this.value;historyPage()">'+histFilterOpt([['ทั้งหมด','ทุกวิชา'],...subjects.filter(s=>s[0]!=='read'||all.some(r=>r.subject==='read')).map(s=>[s[0],s[0]==='read'?'ฝึกอ่าน (ผลสอบเดิม)':s[2]])],histSubject)+'</select></div><div><label>ความยาก</label><select onchange="histLevel=this.value;historyPage()">'+histFilterOpt([['ทั้งหมด','ทุกระดับ'],...levels.map((l,i)=>[String(i),l])],histLevel)+'</select></div></div></div><div class="stats"><div class="stat"><b>'+st[0]+'</b><small>ชุดที่ทำ</small></div><div class="stat"><b>'+st[1]+'%</b><small>คะแนนเฉลี่ย</small></div><div class="stat"><b>'+st[2]+'</b><small>ตอบถูกสะสม</small></div></div><div class="panel"><h3>พัฒนาการ 7 ครั้งล่าสุด</h3>'+(last.length?'<div class="timeline-chart">'+last.map((r,i)=>'<div class="timeline-col"><b>'+r.score+'/'+r.count+'</b><div style="height:'+Math.round(r.score/r.count*90)+'%"></div><span>'+(i+1)+'</span></div>').join('')+'</div>':'<div class="empty">ยังไม่มีผลการสอบในช่วงนี้</div>')+'</div><div class="panel"><div class="row"><h3>ความคืบหน้าการเรียน '+esc(scope)+'</h3><span class="badge-v2">'+done.length+'/'+curriculum.length+' วิชา</span></div><div class="historybar"><div style="width:'+done.length/curriculum.length*100+'%"></div></div><div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><b style="color:var(--green)">'+done.length+'</b><small>ฝึกแล้ว</small></div><div class="stat"><b>'+un.length+'</b><small>ยังไม่ได้ฝึก</small></div></div><h3>วิชาที่ฝึกแล้ว</h3>'+(done.length?subjectStats.map(x=>'<div class="subrow"><div style="font-size:24px">'+x.s[1]+'</div><div class="grow"><b>'+x.s[2]+'</b><div class="historybar"><div style="width:'+x.avg+'%"></div></div><span class="muted">เฉลี่ย '+x.avg.toFixed(0)+'% • สูงสุด '+x.hi+' • ต่ำสุด '+x.lo+'</span></div><span class="badge-good">ฝึกแล้ว</span></div>').join(''):'<p class="muted">ยังไม่มีวิชาที่ฝึก</p>')+(weak.length?'<div class="notice">วิชาที่ควรทบทวน: '+weak.map(x=>x.s[2]).join('、')+'</div>':'')+'<h3 style="margin-top:16px">วิชาที่ยังไม่ได้ฝึก</h3>'+un.map(s=>'<div class="subrow"><div style="font-size:24px">'+s[1]+'</div><div class="grow"><b>'+s[2]+'</b><div class="muted">ยังไม่มีผลสอบ</div></div><button class="btn small-btn" onclick="grade=\''+scope+'\';classSelected=true;chooseSubject(\''+s[0]+'\',\''+esc(s[4])+'\')">เริ่มฝึก</button></div>').join('')+'</div><div class="panel"><h3>ประวัติการสอบ</h3>'+(h.length?h.map(r=>'<div class="history-row"><div class="grow"><b>'+esc(r.title||subName(r.subject))+' '+esc(r.grade)+'</b><div class="muted">'+esc(nicknameFor(r))+' • '+levels[r.level]+' • '+new Date(r.date).toLocaleString('th-TH')+'</div></div><span class="badge-v2">'+r.score+'/'+r.count+'</span><button class="btn small-btn" onclick="showHistory('+all.indexOf(r)+')">ดูผล</button></div>').join(''):'<div class="empty">ยังไม่มีประวัติ</div>')+'<button class="primary wide" style="margin-top:10px" onclick="exportHistory()">ดาวน์โหลดรายงานผลการเรียน</button></div>')}
function exportHistory(){let rows=[['ชื่อเล่น','วันที่','ระดับชั้น','วิชา','ความยาก','คะแนน','คะแนนเต็ม','เวลา'],...filteredHistory().map(r=>[nicknameFor(r),new Date(r.date).toLocaleString('th-TH'),r.grade,r.title||subName(r.subject),levels[r.level],r.score,r.count,duration(r.ms)])];let csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),a=document.createElement('a'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.href=url;a.download='SmartStudent_report.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function settingsSelect(k,options){let current=settings()[k];return '<select onchange="setPref(\''+k+'\',this.value)">'+options.map(x=>'<option '+(x===current?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>'}
settingsPage=function(){let p=settings();mainContent('<h1 class="bighead">⚙️ ตั้งค่า</h1><div class="panel"><h3>👤 โปรไฟล์นักเรียน</h3><label>เลือกผู้เรียน</label><select onchange="switchProfile(this.value)">'+db.profiles.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===db.active?'selected':'')+'>'+esc(x.name)+' — '+esc(x.grade)+'</option>').join('')+'</select><label style="margin-top:12px">ชื่อเล่น</label><input id="pname" value="'+esc(profile().name)+'" maxlength="40" placeholder="ชื่อเล่น"><label style="margin-top:12px">ระดับชั้นเริ่มต้น</label><select id="pgrade">'+gradeOptions(profile().grade)+'</select><div class="flex" style="margin-top:12px"><button class="primary" onclick="saveProfile()">บันทึก</button><button class="btn" onclick="newProfile()">＋ เพิ่มผู้เรียน</button></div></div><div class="panel"><h3>🔊 การตั้งค่าเสียง</h3><label class="checkline"><input type="checkbox" '+(p.auto?'checked':'')+' onchange="setPref(\'auto\',this.checked)"> อ่านคำถามอัตโนมัติสำหรับอนุบาล</label><label class="checkline"><input type="checkbox" '+(p.effects?'checked':'')+' onchange="setPref(\'effects\',this.checked)"> เปิดเสียงเอฟเฟกต์และเสียงฉลอง</label><label>ความเร็วเสียงอ่าน</label>'+settingsSelect('speed',['ช้า','ปกติ','เร็ว'])+'<p class="muted">เสียงอ่านขึ้นอยู่กับเสียงที่ติดตั้งในโทรศัพท์ อาจถูกจำกัดเมื่อแอปเปิดอยู่เบื้องหลัง</p></div><div class="panel"><h3>📝 การสอบ</h3><div class="row"><span>จำนวนข้อสอบต่อชุด</span><b>30 ข้อ</b></div><label style="margin-top:12px">เวลาทำข้อสอบ</label><select onchange="setPref(\'limit\',+this.value)">'+[0,15,20,30,45,60].map(n=>'<option value="'+n+'" '+(+p.limit===n?'selected':'')+'>'+(n?n+' นาที':'ไม่จำกัดเวลา')+'</option>').join('')+'</select><p class="muted">หากกำหนดเวลา ระบบตรวจเมื่อทำครบหรือหมดเวลา ข้อที่ไม่ได้ตอบเมื่อหมดเวลาจะนับว่าไม่ถูก</p></div><div class="panel"><h3>🎨 การแสดงผล</h3><label>ธีม</label>'+settingsSelect('theme',['สว่าง','มืด','ตามระบบ'])+'<label style="margin-top:12px">ขนาดตัวอักษร</label>'+settingsSelect('size',['ปกติ','ใหญ่','ใหญ่มาก'])+'</div><div class="panel"><h3>💾 จัดการข้อมูล</h3><button class="secondary wide" onclick="go(\'sources\')">📚 คลังข้อสอบและแหล่งข้อมูล</button><button class="primary wide" style="margin-top:8px" onclick="downloadJSON(db,\'SmartStudent_backup.json\')">สำรองข้อมูล</button><label for="restore" class="btn wide center" style="margin-top:8px;cursor:pointer">กู้คืนข้อมูล</label><input type="file" accept=".json,application/json" id="restore" class="hidden" onchange="restoreFile(this)"><button class="danger wide" style="margin-top:8px" onclick="clearProfileHistory()">ล้างประวัติของผู้เรียนนี้</button><p class="muted">ข้อมูลเก็บในเบราว์เซอร์เดิม ไม่มีการซิงค์ข้ามเครื่อง ควรสำรองข้อมูลก่อนเปลี่ยนอุปกรณ์หรือล้างเบราว์เซอร์</p></div><p class="muted center">Smart Student V2.0</p>')}
switchProfile=function(id){db.active=id;grade=profile().grade||'ป.3';chosenGrade=grade;libraryGrade=grade;histGrade=histSubject=histLevel=historyPeriod='ทั้งหมด';classSelected=false;persist();render()}
saveProfile=function(){let n=$('#pname').value.trim();if(!n)return alert('กรุณากรอกชื่อเล่น');profile().name=n;profile().grade=$('#pgrade').value;grade=profile().grade;chosenGrade=grade;classSelected=false;persist();render();alert('บันทึกชื่อเล่นแล้ว')}
function clearProfileHistory(){if(!confirm('ยืนยันการล้างประวัติการสอบของ '+profile().name+' เท่านั้น?')||!confirm('ประวัติที่ลบจะไม่สามารถกู้คืนได้หากไม่มีไฟล์สำรอง ยืนยันอีกครั้ง?'))return;let id=profile().id;db.history=db.history.filter(r=>r.profile!==id);for(let k of Object.keys(db.seen))if(k.split('|')[0]===id)delete db.seen[k];persist();render()}
let libraryGrade=grades.includes(grade)?grade:'ป.3',librarySubject='math';
function bankCounts(g,s){let gi=grades.indexOf(g),items=bank.filter(x=>x.s===s&&gi>=x.from&&gi<=x.to).length;return levels.map((_,i)=>{let imported=db.custom.filter(q=>q.grade===g&&q.subject===s&&q.level===i).length;let built=0,kind='ข้อในคลัง';if(s==='math'||s==='iq'||gi<3&&!['read','listen'].includes(s)){kind='สร้างโจทย์จากแม่แบบ';built=null}else if(s==='read'){built=readingPool(gi,i,'ไทย').length+readingPool(gi,i,'อังกฤษ').length+readingPool(gi,i,'จีน').length;kind='โจทย์ทั้ง 3 ภาษา'}else if(s==='listen'){built=wordListen(gi,i,'ไทย').length+wordListen(gi,i,'อังกฤษ').length+wordListen(gi,i,'จีน').length+soundData.length;kind='โจทย์ทั้ง 3 ภาษาและคลิป'}else {built=items;kind='คู่ความรู้พื้นฐาน (สร้างคำถามได้หลายรูปแบบ)'}let h=myHist().filter(r=>r.grade===g&&r.subject===s&&r.level===i);let seen=new Set(h.flatMap(r=>r.qs.filter((q,j)=>isAnswered(r.answers[j])).map(questionID)));return{built,imported,seen:seen.size,kind}})}
function licenseUrl(l){if(l==='Public domain')return 'https://creativecommons.org/publicdomain/mark/1.0/';if(l==='CC0 1.0')return 'https://creativecommons.org/publicdomain/zero/1.0/';if(l==='CC BY 3.0')return 'https://creativecommons.org/licenses/by/3.0/';return 'https://creativecommons.org/licenses/by-sa/'+(l.includes('4.0')?'4.0':'3.0')+'/'}
sourcesPage=function(){let cnt=bankCounts(libraryGrade,librarySubject),seen=cnt.reduce((a,x)=>a+x.seen,0);mainContent('<button class="back" onclick="go(\'settings\')">‹ ตั้งค่า</button><div class="hero" style="background:#e4eeff;color:#315b90"><div><h1>คลังข้อสอบ</h1><p>เลือกชั้นและวิชาเพื่อดูคลังโจทย์</p></div><div class="hero-art">📚</div></div><div class="panel"><div class="fields"><div><label>ระดับชั้น</label><select onchange="libraryGrade=this.value;sourcesPage()">'+gradeOptions(libraryGrade)+'</select></div><div><label>วิชา</label><select onchange="librarySubject=this.value;sourcesPage()">'+histFilterOpt(subjects.filter(s=>s[0]!=='read').map(s=>[s[0],s[2]]),librarySubject)+'</select></div></div></div><div class="stats"><div class="stat" style="background:#e5edff;color:#486bbc"><b>'+db.custom.length+'</b><small>นำเข้าทั้งหมด</small></div><div class="stat" style="background:#e1f5e8;color:#28845b"><b>'+seen+'</b><small>ข้อที่เคยทำ</small></div><div class="stat" style="background:#fff0db;color:#bb7d2d"><b>'+soundData.length+'</b><small>เสียงบันทึกจริง</small></div></div><h2>ข้อสอบแต่ละระดับ</h2>'+cnt.map((c,i)=>'<div class="pastel" style="background:'+['#e4f6e9','#fff4d6','#ffe5e5'][i]+';color:#453747;margin:10px 0"><div class="row"><h3 style="margin:0">'+['🌱','⭐','🏆'][i]+' '+levels[i]+'</h3><b>'+c.seen+' ข้อที่ทำแล้ว</b></div><p class="muted" style="margin:8px 0;color:#5c5862">'+(c.built===null?c.kind:c.built+' '+c.kind)+' • นำเข้า '+c.imported+' ข้อ</p></div>').join('')+'<h2>หมวดคลังข้อสอบ</h2><div class="mode-grid">'+[['📘','ตามหลักสูตร','#e3edff'],['🏆','สอบแข่งขัน','#fff0cf'],['🎓','สอบระดับชาติ','#eae2fc'],['🧩','เสริมทักษะ','#ddf4e8'],['📝','ข้อสอบนำเข้า','#ffe7ed'],['🔄','ข้อที่เคยตอบผิด','#e0f3f6']].map(([ic,n,c],i)=>'<button class="mode-tile" style="background:'+c+'" onclick="'+(i===5?'go(\'history\')':i===4?'document.getElementById(\'import\').click()':'document.getElementById(\'archives\').scrollIntoView({behavior:\'smooth\'})')+'"><span>'+ic+'</span><b>'+n+'</b></button>').join('')+'</div><div id="archives" class="panel" style="scroll-margin-top:80px"><h3>แหล่งข้อสอบย้อนหลัง</h3><p class="muted">ลิงก์ต้นฉบับ ต้องใช้อินเทอร์เน็ต เนื้อหาในแอปเป็นโจทย์แต่งใหม่และโจทย์ที่ผู้ใช้มีสิทธิ์นำเข้า ไม่ได้อ้างว่าเป็นข้อสอบจริง</p>'+anchorSources.map(([n,d,u])=>'<div class="source"><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer"><b>'+esc(n)+'</b></a><br><span class="muted">'+esc(d)+'</span></div>').join('')+'</div><div class="panel"><h3>เพิ่มข้อสอบที่มีสิทธิ์ใช้</h3><p class="muted">ไฟล์ JSON มีโจทย์ 4 ตัวเลือก เฉลย เหตุผล ระดับชั้น ความยาก และแหล่งที่มา</p><button class="secondary wide" onclick="downloadJSON(example,\'question_template.json\')">ดาวน์โหลดไฟล์ตัวอย่าง</button><label for="import" class="btn wide center" style="margin-top:10px;cursor:pointer">เลือกไฟล์ข้อสอบ JSON</label><input type="file" id="import" accept=".json,application/json" class="hidden" onchange="importQuestions(this)"><p class="muted">ข้อสอบที่นำเข้า '+db.custom.length+' ข้อ</p>'+(db.custom.length?'<button class="danger" onclick="if(confirm(\'ลบคลังนำเข้าทั้งหมด?\')){db.custom=[];persist();sourcesPage()}">ล้างคลังนำเข้า</button>':'')+'<details><summary class="muted" style="margin-top:12px">รูปแบบไฟล์และรหัสวิชา</summary><div class="muted">'+subjects.map(x=>x[0]+' = '+x[2]).join('<br>')+'<br>level: 0 ง่าย / 1 ปานกลาง / 2 ยาก<br>answer: 0 ก / 1 ข / 2 ค / 3 ง<br>image: data URL ถ้ามี</div></details></div><div class="panel"><h3>คลังเสียงบันทึกจริง Smart Student</h3><p class="muted">เสียงชุด V2.9.0 ใช้เสียงบันทึกจากแหล่งที่ระบุ CC0 1.0 (27 ไฟล์) หรือ Public Domain (8 ไฟล์) ที่ Wikimedia Commons และ Freesound โดย Smart Student ตัดช่วง ปรับความดัง และลดเสียงรบกวนเบา ๆ เสียงสั้นบางรายการเล่นซ้ำ บางไฟล์เป็นไฟล์ตัวอย่างคุณภาพสูงแบบบีบอัดจากต้นทาง ดูชื่อผู้สร้างและสิทธิได้รายไฟล์ เสียงอ่านคำศัพท์ยังใช้ระบบอ่านออกเสียงของอุปกรณ์</p><details><summary>ดูและทดลองฟังเสียง ('+soundData.length+' รายการ)</summary>'+soundData.map(s=>'<div class="source"><b>'+esc(s.name)+'</b><div class="muted">'+esc(s.author)+' • <a href="'+esc(licenseUrl(s.license))+'" target="_blank" rel="noopener noreferrer">'+esc(s.license)+'</a> • <a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">แหล่งเสียง</a></div><button class="secondary small-btn" onclick="playSound(\''+s.id+'\',\'soundPreview289\')">ฟังเสียงจริง</button></div>').join('')+'<p id="soundPreview289" class="muted" role="status"></p></details></div><div class="notice">คลังเริ่มต้นใช้โจทย์จากแม่แบบและคู่ความรู้ตามช่วงวัย จำนวน 300 ข้อต่อความยากเป็นเป้าหมายเพิ่มเติม ไม่ใช่จำนวนข้อสอบจริงที่ตรวจสอบครบทุกวิชาแล้ว</div>')}
