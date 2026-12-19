"use strict";
// Beginner Mandarin listening vocabulary with distinct picture choices.
const chineseListenRows22 = [
 ['苹果','แอปเปิล','🍎','píngguǒ'],['橙子','ส้ม','🍊','chéngzi'],['香蕉','กล้วย','🍌','xiāngjiāo'],['葡萄','องุ่น','🍇','pútao'],['西瓜','แตงโม','🍉','xīguā'],['草莓','สตรอว์เบอร์รี','🍓','cǎoméi'],['菠萝','สับปะรด','🍍','bōluó'],['梨','ลูกแพร์','🍐','lí'],['桃子','ลูกพีช','🍑','táozi'],
 ['狗','สุนัข','🐶','gǒu'],['猫','แมว','🐱','māo'],['大象','ช้าง','🐘','dàxiàng'],['熊猫','แพนด้า','🐼','xióngmāo'],['猴子','ลิง','🐵','hóuzi'],['兔子','กระต่าย','🐰','tùzi'],['小鸟','นก','🐦','xiǎoniǎo'],['鱼','ปลา','🐟','yú'],['乌龟','เต่า','🐢','wūguī'],['青蛙','กบ','🐸','qīngwā'],['鸭子','เป็ด','🦆','yāzi'],['马','ม้า','🐴','mǎ'],['牛','วัว','🐮','niú'],['猪','หมู','🐷','zhū'],['绵羊','แกะ','🐑','miányáng'],
 ['汽车','รถยนต์','🚗','qìchē'],['公共汽车','รถโดยสาร','🚌','gōnggòng qìchē'],['火车','รถไฟ','🚂','huǒchē'],['飞机','เครื่องบิน','✈️','fēijī'],['自行车','จักรยาน','🚲','zìxíngchē'],['船','เรือ','🚢','chuán'],
 ['书','หนังสือ','📚','shū'],['铅笔','ดินสอ','✏️','qiānbǐ'],['书包','กระเป๋านักเรียน','🎒','shūbāo'],['剪刀','กรรไกร','✂️','jiǎndāo'],['尺子','ไม้บรรทัด','📏','chǐzi'],['钟','นาฬิกา','🕒','zhōng'],['雨伞','ร่ม','☂️','yǔsǎn'],['帽子','หมวก','🧢','màozi'],['鞋子','รองเท้า','👟','xiézi'],
 ['月亮','ดวงจันทร์','🌙','yuèliang'],['太阳','ดวงอาทิตย์','☀️','tàiyáng'],['星星','ดวงดาว','⭐','xīngxing'],['云','เมฆ','☁️','yún'],['雨','ฝน','🌧️','yǔ'],['雪','หิมะ','❄️','xuě'],['花','ดอกไม้','🌷','huā'],['树','ต้นไม้','🌳','shù'],
 ['牛奶','นมวัว','🥛','niúnǎi'],['鸡蛋','ไข่ไก่','🥚','jīdàn'],['面包','ขนมปัง','🍞','miànbāo'],['米饭','ข้าวสวย','🍚','mǐfàn'],['水','น้ำ','💧','shuǐ'],['蛋糕','เค้ก','🍰','dàngāo'],['胡萝卜','แครอต','🥕','húluóbo'],['玉米','ข้าวโพด','🌽','yùmǐ']
].map(([text,meaning,icon,pron])=>({text,meaning,icon,pron}));
function chineseWordListen22(gi,d){
 const out=[],rows=chineseListenRows22;
 for(let r of rows){let others=shuffle(rows.filter(x=>x.icon!==r.icon&&x.meaning!==r.meaning&&x.text!==r.text)).slice(0,3);
   let q=makeQuestion('ฟังคำศัพท์ภาษาจีน แล้วเลือกภาพที่ตรงกัน',r.icon,others.map(x=>x.icon),'คำที่ได้ยิน: '+r.text+' ('+r.pron+')\nหมายถึง '+r.meaning,{kind:'listen',spoken:r.text,lang:'zh-CN',pic:true,topic:'จีน',meaning:r.meaning,id:'listen|จีน|picture|'+r.text});
   out.push(qOrig(q,'จีน'));
 }
 if(gi>=6){for(let r of sentenceRows){let wrong=shuffle(sentenceRows.filter(x=>x[0]!==r[0])).slice(0,3);
   out.push(qOrig(makeQuestion('ฟังประโยคภาษาจีน แล้วเลือกความหมายที่ตรงที่สุด',r[0],wrong.map(x=>x[0]),'ประโยค: '+r[2]+'\nพินอิน: '+r[3]+'\nความหมาย: '+r[0],{kind:'listen',spoken:r[2],lang:'zh-CN',topic:'จีน',id:'listen|จีน|sentence|'+r[2]}),'จีน'))
 }}
 return out;
}
