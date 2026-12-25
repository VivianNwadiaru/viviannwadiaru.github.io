const button=document.getElementById('menu'),nav=document.getElementById('nav'),groups=[...nav.querySelectorAll('.nav-group')];
function closeDropdowns(except){groups.forEach(group=>{if(group!==except)group.open=false})}
function closeMenu(){nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');closeDropdowns()}
button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation':'Open navigation');if(!open)closeDropdowns()});
groups.forEach(group=>group.addEventListener('toggle',()=>{if(group.open)closeDropdowns(group)}));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!button.contains(e.target))closeMenu()});
