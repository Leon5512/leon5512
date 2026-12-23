(function(){
var U='leon_users',SS='leon_session';
function rd(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}}
function me(){var s=rd(SS,null);return s&&rd(U,{})[String(s.name).toLowerCase()]||null;}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var st=document.createElement('style');st.textContent='#adm-btn{position:fixed;right:14px;bottom:58px;z-index:9000;display:none;background:#1a1204;color:#facc15;border:1px solid #facc15;border-radius:999px;padding:9px 14px;font:13px ui-monospace,monospace;cursor:pointer}#adm-modal{position:fixed;inset:0;z-index:9500;background:rgba(5,4,10,.8);display:none;align-items:center;justify-content:center;padding:14px}#adm-modal.open{display:flex}.adm-card{background:#0f0c1c;border:1px solid #facc15;border-radius:14px;padding:16px;width:min(560px,100%);max-height:86vh;overflow:auto;color:#e9e7f5;font:13px/1.5 ui-monospace,monospace}.adm-card table{width:100%;border-collapse:collapse;margin:10px 0}.adm-card td,.adm-card th{border-bottom:1px solid #2a2440;padding:5px 6px;text-align:left}.adm-card button{background:transparent;color:#e9e7f5;border:1px solid #3a3358;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer;margin:2px}.adm-card h3{margin:0 0 6px;color:#facc15}.adm-st{color:#4ade80}';document.head.appendChild(st);
var b=document.createElement('button');b.id='adm-btn';b.type='button';b.textContent='🛠 Админка';document.body.appendChild(b);
var m=document.createElement('div');m.id='adm-modal';document.body.appendChild(m);
function isAdmin(){var u=me();return !!u&&u.name.toLowerCase()==='leon5512';}
function show(){b.style.display=isAdmin()?'block':'none';if(!isAdmin())m.classList.remove('open');}
function draw(){if(!isAdmin())return;var all=rd(U,{}),ks=Object.keys(all),xp=0;ks.forEach(function(k){xp+=all[k].xp||0;});
m.innerHTML='<div class="adm-card"><h3>🛠 Админка · leon5512</h3><div class="adm-st">БД: локальная (этот браузер) · пользователей: '+ks.length+' · всего XP: '+xp+'</div><table><tr><th>Ник</th><th>Ур.</th><th>XP</th><th>Ачивки</th><th></th></tr>'+ks.map(function(k){var u=all[k];return '<tr><td>'+esc(u.avatar||'')+' '+esc(u.name)+'</td><td>'+(Math.floor((u.xp||0)/25)+1)+'</td><td>'+(u.xp||0)+'</td><td>'+((u.ach||[]).length)+'</td><td>'+(k==='leon5512'?'админ':'<button data-d="'+esc(k)+'">удалить</button>')+'</td></tr>';}).join('')+'</table><button id="adm-ex">⬇ Экспорт JSON</button><label><button id="adm-im" type="button">⬆ Импорт JSON</button></label><input id="adm-f" type="file" accept="application/json" hidden><button id="adm-x">Закрыть</button><p>Общая база для всех посетителей требует сервера (например Supabase). Сейчас данные хранятся в браузере.</p></div>';
[].forEach.call(m.querySelectorAll('[data-d]'),function(x){x.onclick=function(){if(!confirm('Удалить '+x.dataset.d+'?'))return;var a=rd(U,{});delete a[x.dataset.d];localStorage.setItem(U,JSON.stringify(a));draw();};});
document.getElementById('adm-ex').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({users:rd(U,{})},null,1)],{type:'application/json'}));a.download='leon5512-db.json';a.click();};
var f=document.getElementById('adm-f');document.getElementById('adm-im').onclick=function(){f.click();};
f.onchange=function(){var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(j&&j.users){var a=rd(U,{});Object.keys(j.users).forEach(function(k){a[k]=j.users[k];});localStorage.setItem(U,JSON.stringify(a));draw();}}catch(e){alert('Не JSON');}};r.readAsText(f.files[0]);};
document.getElementById('adm-x').onclick=function(){m.classList.remove('open');};}
b.onclick=function(){m.classList.add('open');draw();};m.onclick=function(e){if(e.target===m)m.classList.remove('open');};
show();setInterval(show,1000);
})();
