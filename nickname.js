"use strict";
function openNickname22(){
 const d=document.getElementById('nicknameDialog22'),input=document.getElementById('nicknameInput22');
 input.value=profile().name==='นักเรียน'?'':profile().name;document.getElementById('nicknameError22').textContent='';
 if(!d.open)d.showModal();
 // Native dialogue handles keyboard access and prevents background interaction.
}
function closeNickname22(){document.getElementById('nicknameDialog22').close()}
document.getElementById('nicknameForm22').addEventListener('submit',function(e){
 e.preventDefault();const input=document.getElementById('nicknameInput22'),name=input.value.trim(),error=document.getElementById('nicknameError22');
 if(!name){error.textContent='กรุณากรอกชื่อเล่น';input.focus();return}
 profile().name=name.slice(0,40);persist();if(saveError){error.textContent='ยังบันทึกไม่ได้ กรุณาลองใหม่';return}
 closeNickname22();render();
});
document.getElementById('nicknameDialog22').addEventListener('click',e=>{if(e.target===e.currentTarget){let r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeNickname22()}});
document.getElementById('nicknameInput22').addEventListener('input',()=>document.getElementById('nicknameError22').textContent='');
