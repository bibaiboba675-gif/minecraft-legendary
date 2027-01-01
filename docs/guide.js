'use strict';
const $=q=>document.querySelector(q);
// Карточки различаются по предмету или эффекту. В рецептах у всех чар одна книга.
const icons={
 drill:'diamond_pickaxe',magnet:'compass',autosmelt:'furnace',lumberjack:'diamond_axe',
 indestructible:'diamond_chestplate',soul:'totem_of_undying',lavawalker:'diamond_boots',
 reach:'ender_pearl',template:'netherite_upgrade_smithing_template'
};
function img(id,alt=''){
 const file=id.startsWith('legendary_')?id:'items/'+(icons[id]||id);
 return '<img alt="'+alt+'" src="assets/'+file+'.png">';
}
const books=[
 ['drill','Бур',1,'Кирки и лопаты','Ломает до девяти блоков за раз в области 3×3.','Смотри прямо для прохода 3×3. Наклони взгляд вверх или вниз минимум на 45°, чтобы копать горизонтальный слой. Бур пропускает воду, лаву и неразрушаемые блоки. Будь осторожен рядом с сундуками и другими постройками.','#57e2e4'],
 ['magnet','Магнит',1,'Инструменты и ножницы','Притягивает добытые предметы прямо к тебе.','Подходит для кирки, топора, лопаты, мотыги и ножниц. Свежая добыча перемещается к ногам и сразу подбирается, если есть место. Уже лежащие вещи остаются на земле.','#ff7779'],
 ['autosmelt','Автоплавка',1,'Кирки, топоры и лопаты','Сразу переплавляет добычу по рецептам печи.','Рудное железо превращается в слитки, песок — в стекло, а брёвна — в древесный уголь. Топливо не требуется. На легендарном инструменте плавка проходит перед сбором «Магнитом».','#ffa64f'],
 ['lumberjack','Лесоруб',1,'Топоры','Валит всё дерево, когда ты ломаешь одно бревно.','Сломай одно бревно, чтобы убрать ещё до 512 связанных блоков древесины, в том числе по диагонали. Вплотную стоящие деревья и деревянные постройки тоже могут попасть под топор.','#7fe3aa'],
 ['indestructible','Нерушимость',3,'Предметы с прочностью','Полностью останавливает износ предмета.','Подходит для брони, оружия, инструментов, элитр, щитов, удочек и других вещей с прочностью. Уже потерянная прочность не восстанавливается. От потери при смерти защищает «Связь души».','#b995ff'],
 ['soul','Связь души',3,'Снаряжение и блоки','Возвращает зачарованную вещь после смерти.','Если вещь выпала при смерти, она сохраняется для владельца и возвращается после возрождения. Освободи место в инвентаре и подбери её у ног. Блок должен находиться в инвентаре.','#ff97cc'],
 ['night_vision','Ночное зрение',2,'Шлемы','Поддерживает ночное зрение, пока шлем надет.','Эффект обновляется каждые две секунды. После снятия шлема он может длиться ещё до 14 секунд.','#bea3ff'],
 ['lavawalker','Лавоход',2,'Ботинки · I–II','Превращает открытую лаву под ногами в обсидиан.','I уровень покрывает квадрат 3×3, II — 5×5. Соедини две книги I уровня на наковальне, чтобы получить II. Обсидиан остаётся на месте. Ботинки не дают огнестойкость.','#ff934c'],
 ['reach','Длинная рука',2,'Нагрудники','Добавляет два блока к дальности твоей руки.','Надень нагрудник, чтобы дальше ставить и ломать блоки, взаимодействовать с существами и атаковать. В выживании обычный меч достаёт до 5 блоков, а короткий клинок — до 4,25.','#50e8df']
].map(([id,name,group,tools,desc,note,color])=>({id,name,group,tools,desc,note,color}));
const labels={diamond:'Алмаз',iron_ingot:'Железный слиток',redstone:'Редстоуновая пыль',coal:'Уголь',netherite_ingot:'Незеритовый слиток',magma_cream:'Сгусток магмы',obsidian:'Обсидиан',oak_log:'Дубовое бревно',golden_carrot:'Золотая морковь',torch:'Факел',ender_pearl:'Жемчуг Эндера',echo_shard:'Осколок эха',amethyst_shard:'Осколок аметиста',book:'Книга',heavy_core:'Тяжёлое ядро',soul_shard:'Осколок души Вардена',dragon_egg:'Яйцо дракона',nether_star:'Звезда Незера',netherite_upgrade_smithing_template:'Шаблон «Незеритовое улучшение»',template:'Легендарный кузнечный шаблон',enchanted_book:'Зачарованная книга'};
const template=['netherite_upgrade_smithing_template','heavy_core','soul_shard','dragon_egg','nether_star'];
const gear=[
 ['sword','Меч','Незеритовый меч'],['short_blade','Клинок','Незеритовый меч'],['spear','Копьё','Незеритовое копьё'],['mace','Булава'],['trident','Трезубец'],['bow','Лук'],['crossbow','Арбалет'],['shield','Щит'],['pickaxe','Кирка','Незеритовая кирка','drill magnet autosmelt'],['axe','Топор','Незеритовый топор','magnet autosmelt lumberjack'],['shovel','Лопата','Незеритовая лопата','drill magnet autosmelt'],['hoe','Мотыга','Незеритовая мотыга','magnet'],['helmet','Шлем','Незеритовый шлем','night_vision'],['chestplate','Нагрудник','Незеритовый нагрудник','reach'],['leggings','Поножи','Незеритовые поножи'],['boots','Ботинки','Незеритовые ботинки','lavawalker'],['elytra','Элитры'],['totem','Тотем','Тотем бессмертия']
].map(([id,name,base=name,extra=''])=>({id,name,base,extra,addition:id==='short_blade'?'amethyst_shard':'netherite_ingot'}));
const surfaces=[['stone','Камень','raw_iron','Рудное железо','1 %','100'],['deepslate','Глубинный сланец','diamond','Алмаз','0,2 %','500'],['netherrack','Незерак','ancient_debris','Древний обломок','0,1 %','1 000']];
const special=['sword','short_blade','pickaxe','trident','totem'];
const baseIcons={
 axe:'netherite_axe', boots:'netherite_boots', bow:'bow',
 chestplate:'netherite_chestplate', crossbow:'crossbow', elytra:'elytra',
 helmet:'netherite_helmet', hoe:'netherite_hoe', leggings:'netherite_leggings',
 mace:'mace', pickaxe:'netherite_pickaxe', shield:'shield',
 short_blade:'netherite_sword', shovel:'netherite_shovel', spear:'netherite_spear',
 sword:'netherite_sword', totem:'totem_of_undying', trident:'trident'
};
const resultIcon=id=>special.includes(id)?'legendary_'+id:baseIcons[id];
const cards=$('#cards'),modal=$('#recipe');
const gridIcon='<svg viewBox="0 0 16 16" fill="currentColor">'+[0,1,2,3,4,5,6,7,8].map(i=>'<rect x="'+(1+i%3*5)+'" y="'+(1+Math.floor(i/3)*5)+'" width="3.5" height="3.5" rx=".45"/>').join('')+'</svg>';
function card(b){return '<button class="card" style="--accent:'+b.color+'" data-book="'+b.id+'"><span class="cardhead"><span class="tile">'+img(b.id)+'</span><span><b>'+b.name+'</b><span class="tools">'+b.tools+'</span></span></span><span class="desc">'+b.desc+'</span><span class="action">'+gridIcon+'Рецепт и детали<span>→</span></span></button>'}
function filter(i){
 [...$('#filters').children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
 let visible=books.filter(b=>!i||b.group===i);
 cards.innerHTML=visible.map(card).join('');$('#books small').textContent=visible.length;
}
[...$('#filters').children].forEach((el,i)=>el.onclick=()=>filter(i));filter(0);
function craft(ids,result){
 return '<div class="craft"><div class="slots">'+ids.map(k=>'<div class="slot" title="'+(labels[k]||'')+'">'+(k?img(k,labels[k]):'')+'</div>').join('')+'</div><span aria-hidden="true">→</span><div class="slot result">'+img(result,labels[result])+'</div></div>';
}
function ingredient(id,n,where=''){return '<div class="ingredient">'+img(id)+'<strong>'+n+' ×</strong> '+labels[id]+(where?'<span>'+where+'</span>':'')+'</div>'}
$('#ingredients').innerHTML=template.map(k=>ingredient(k,1)).join('');
$('#templateGrid').innerHTML=craft(['',template[1],'',template[2],template[0],template[3],'',template[4],''],'template');
function openBook(b){
 const [a,c]=recipes[b.id];
 $('#body').innerHTML='<div class="cardhead" style="--accent:'+b.color+'"><span class="tile">'+img(b.id)+'</span><div><h2 id="modalName">'+b.name+'</h2><span class="tools">'+b.tools+'</span></div></div><p>'+b.desc+' '+b.note+'</p><div class="eyebrow">Верстак · 1 книга'+(b.id==='lavawalker'?' I уровня':'')+'</div>'+craft([a,c,a,c,'book',c,a,c,a],'enchanted_book')+ingredient(a,4,'Углы')+ingredient(c,4,'По сторонам')+ingredient('book',1,'Центр')+'<p class="hint">На наковальне положи предмет слева, а зачарованную книгу справа.</p>';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const showGear=(id)=>{
 const g=gear.find(x=>x.id===id);
 const spells=books.filter(b=>g.extra.split(' ').includes(b.id)||b.group===3);
 $('#gear').innerHTML=gear.map(v=>'<button data-gear="'+v.id+'" aria-pressed="'+(v===g)+'">'+img(resultIcon(v.id))+v.name+'</button>').join('');
 const outcome=img(resultIcon(id));
 $('#formula').innerHTML='<div class="equation"><div>'+img('template')+'Легендарный шаблон</div><b>+</b><div>'+img(baseIcons[id])+'<strong>'+g.base+'</strong></div><b>+</b><div>'+img(g.addition)+labels[g.addition]+'</div><b>→</b><div>'+outcome+'<strong>'+g.name+'</strong></div></div>'+
 (id==='totem'?'<a href="#totem">Как работают два срабатывания →</a>':'<div class="compat">Совместимые книги '+spells.map(b=>'<button class="link" data-book="'+b.id+'">'+b.name+'</button>').join(' ')+'</div>')+
 (id==='short_blade'||id==='sword'?'<a href="#blade">Сравнить урон и скорость →</a>':'');
};
showGear('pickaxe');
$('#gallery').innerHTML=special.map(n=>'<button data-gear="'+n+'">'+img('legendary_'+n)+gear.find(g=>g.id===n).name+'</button>').join('');
$('#drops').innerHTML=surfaces.map(([id,n,r,out,chance,qty])=>'<article class="panel"><div class="drop">'+img(id)+' → '+img(r)+'<b>'+chance+'</b></div><h3>'+out+'</h3><p>'+n+' · в среднем 1 на '+qty+' блоков</p></article>').join('');
function navigate(){
 let key=location.hash.slice(1);
 const b=books.find(x=>key==='book-'+x.id);
 if(b){openBook(b);return}
 if(modal.open)modal.close();
 const g=gear.find(x=>key==='gear-'+x.id);
 if(g){showGear(g.id);$('#smith').scrollIntoView()}
}
function go(k){if(location.hash==='#'+k){navigate();document.getElementById(k)?.scrollIntoView()}else location.hash=k}
window.addEventListener('hashchange',navigate);
modal.addEventListener('close',()=>{if(location.hash.startsWith('#book-'))history.replaceState(null,'',location.pathname+location.search)});
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.close'))modal.close()});
document.addEventListener('click',e=>{
 const book=e.target.closest('[data-book]'),g=e.target.closest('[data-gear]');
 if(book)go('book-'+book.dataset.book);
 if(g){
 if(g.parentElement.id==='gear'){showGear(g.dataset.gear);history.replaceState(null,'','#gear-'+g.dataset.gear);$('#gear [aria-pressed=true]').focus({preventScroll:true})}
 else go('gear-'+g.dataset.gear);
 }
 if(!e.target.closest('.search'))hideResults();
});
const index=[
 ...books.map(b=>[b.name,'Книга','book-'+b.id,b.tools+' '+gear.filter(g=>g.extra.split(' ').includes(b.id)).map(g=>g.name).join(' ')+' '+b.desc+' книга '+recipes[b.id].map(i=>labels[i]).join(' '),b.id]),
 ...gear.map(g=>[g.name,'Кузница','gear-'+g.id,g.base+(g.id==='totem'?' Кириенко Киреенко ':' ')+labels[g.addition]+' легендарный легендарная легендарные',resultIcon(g.id)]),
 ['Легендарный шаблон','Верстак','template',template.map(k=>labels[k]).join(' '),'template'],
 ...surfaces.map(([id,n,r,out])=>[out,'Добыча','loot',n+' шанс дроп',r]),
 ['Душа Вардена','Добыча','warden','осколок скалк варден хранитель','soul_shard'],['Два яйца дракона','Добыча','egg','факел яйцо','dragon_egg'],['Быстрый листопад','Мир','leaves','листва листья дерево','oak_log'],
 ['Меч и клинок','Сравнение','blade','урон скорость дальность','legendary_sword'],['Ресурспак','Скачать','pack','текстуры модели дрель ресурс пак','legendary_pickaxe'],['Помощь','Инструкции','help','команда книги сервер помощь установка мод','book']
];
const input=$('#search'),list=$('#results');
let selected=-1,matches=[];
function hideResults(){list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
const norm=s=>s.toLowerCase().replaceAll('ё','е');
function search(){
 let q=norm(input.value.trim());if(!q){hideResults();return}
 matches=index.filter(row=>q.split(/\s+/).every(w=>norm(row[0]+' '+row[1]+' '+row[3]).includes(w))).sort((a,b)=>Number(norm(b[0]).startsWith(q))-Number(norm(a[0]).startsWith(q)));
 selected=-1;input.removeAttribute('aria-activedescendant');
 list.innerHTML=matches.map(([n,t,k,s,ic],i)=>'<button role="option" id="opt'+i+'" data-i="'+i+'">'+img(ic)+n+'<span>'+t+'</span></button>').join('')||'<p>Ничего не найдено. Попробуй «кирка» или «алмаз».</p>';
 list.scrollTop=0;list.hidden=false;input.setAttribute('aria-expanded','true');
}
function pick(i){if(!matches[i])return;hideResults();input.value='';input.blur();go(matches[i][2])}
input.oninput=search;input.onfocus=search;
list.onclick=e=>{let b=e.target.closest('[data-i]');if(b)pick(+b.dataset.i)};
input.onkeydown=e=>{
 if(e.key==='Escape'){hideResults();input.blur()}
 if(list.hidden||!matches.length)return;
 if(e.key==='Enter'){e.preventDefault();pick(Math.max(0,selected))}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:selected===-1?0:-1)+matches.length)%matches.length;
  [...list.children].forEach((b,i)=>b.setAttribute('aria-selected',selected===i));
  input.setAttribute('aria-activedescendant','opt'+selected);list.children[selected].scrollIntoView({block:'nearest'});
 }
};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&document.activeElement!==input){e.preventDefault();input.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('.search'))hideResults()});
function highlight(){
 const active=['help','loot','forge','books'].find(id=>document.getElementById(id).getBoundingClientRect().top<145)||'books';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active))
}
window.addEventListener('scroll',highlight,{passive:true});highlight();navigate();
