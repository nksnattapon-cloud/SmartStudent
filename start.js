"use strict";
render();
// Prompt the first time a learner without a nickname opens this app in this session.
if(profile().name==='นักเรียน'){
 let shown=false,flag='smartstudent-nickname-prompt:'+profile().id;
 try{shown=sessionStorage.getItem(flag)==='1';if(!shown)sessionStorage.setItem(flag,'1')}catch(e){}
 if(!shown)requestAnimationFrame(()=>{if(view==='home'&&profile().name==='นักเรียน')openNickname22()});
}
