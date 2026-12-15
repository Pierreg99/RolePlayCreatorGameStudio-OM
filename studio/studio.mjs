import {sample,validate,start,move,interact,attack,editTile,parseProject} from '../src/core.mjs';
const $=id=>document.getElementById(id);
let project=sample(),session=null,selected={x:0,y:0};
const copy=o=>JSON.parse(JSON.stringify(o));
const notice=m=>{$('status').textContent=m};
function edit(fn){try{if(session)throw Error('Stop playtest before editing');const p=copy(project);fn(p);project=validate(p);render();notice('Project updated');}catch(e){notice(e.message)}}
function list(el,values){el.replaceChildren(...values.map(v=>{const li=document.createElement('li');li.textContent=v;return li}))}
function fields(){ $('projectName').value=project.name;$('heroName').value=project.hero.name;$('heroHP').value=project.hero.hp;$('heroAttack').value=project.hero.attack; }
function render(){const p=session?.project??project;const h=session??p.hero;const map=$('map');map.style.setProperty('--cols',p.width);map.replaceChildren();for(let i=0;i<p.tiles.length;i++){const x=i%p.width,y=Math.floor(i/p.width),b=document.createElement('button'),ev=p.events.find(e=>e.x===x&&e.y===y);b.className='tile '+p.tiles[i]+(x===selected.x&&y===selected.y?' chosen':'')+(x===h.x&&y===h.y?' hero':'');b.textContent=x===h.x&&y===h.y?'H':ev?'!':'';b.setAttribute('aria-label',x+', '+y+' '+p.tiles[i]+(ev?' '+ev.label:''));b.addEventListener('click',()=>{selected={x,y};if(!session){try{project=editTile(project,x,y,$('brush').value);notice('Tile painted')}catch(e){notice(e.message)}}render()});map.append(b)}
$('selected').textContent='Tile: '+selected.x+', '+selected.y;
$('mode').textContent=session?'Playtest · '+p.name:'World Editor';
$('hud').textContent=session?'HP '+session.hp+' | Turn '+session.turn+' | Inventory '+session.inventory.join(', ')+' | Quests '+session.quests.join(', ')+(session.battle?' | Enemy HP '+session.battle.hp:''):'Spawn: '+p.hero.x+', '+p.hero.y;
list($('items'),project.items.map(i=>i.id+' · '+i.name+' · '+i.value));list($('events'),project.events.map(e=>e.id+' · '+e.kind+' ('+e.x+','+e.y+')'));}
$('projectName').addEventListener('change',()=>edit(p=>{p.name=$('projectName').value}));
$('heroApply').onclick=()=>edit(p=>{p.hero.name=$('heroName').value;p.hero.hp=Number($('heroHP').value);p.hero.attack=Number($('heroAttack').value)});
$('itemAdd').onclick=()=>edit(p=>p.items.push({id:$('itemId').value,name:$('itemName').value,value:Number($('itemValue').value)}));
$('eventApply').onclick=()=>edit(p=>{const e={id:$('eventId').value,label:$('eventLabel').value,kind:$('eventKind').value,text:$('eventText').value,x:selected.x,y:selected.y,once:$('eventOnce').checked};if(e.kind==='reward')e.item=$('eventItem').value;if(e.kind==='battle'){e.hp=Number($('enemyHP').value);e.attack=Number($('enemyAttack').value)}p.events=p.events.filter(old=>old.id!==e.id);p.events.push(e)});
$('eventRemove').onclick=()=>edit(p=>{p.events=p.events.filter(e=>e.id!==$('eventId').value)});
$('play').onclick=()=>{session=start(project);render();notice(session.log)};$('stop').onclick=()=>{session=null;render();notice('Editor active')};
function action(fn){if(!session)return notice('Start playtest first');fn(session);render();notice(session.log)}
for(const b of document.querySelectorAll('[data-move]'))b.onclick=()=>action(s=>move(s,...b.dataset.move.split(',').map(Number)));
$('interact').onclick=()=>action(interact);$('attack').onclick=()=>action(attack);
document.addEventListener('keydown',e=>{if(!session||['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){e.preventDefault();action(s=>move(s,...d))}else if(e.key==='e')action(interact);else if(e.key==='a')action(attack)});
$('save').onclick=()=>{try{localStorage.setItem('roleplay-ultra-v1',JSON.stringify(project));notice('Saved locally')}catch(e){notice(e.message)}};
$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='omega-project.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>1000000)throw Error('Import exceeds 1 MB');project=parseProject(await f.text());session=null;selected={x:0,y:0};fields();render();notice('Project imported')}catch(err){notice(err.message)}finally{e.target.value=''}};
try{const saved=localStorage.getItem('roleplay-ultra-v1');if(saved)project=parseProject(saved)}catch(e){notice('Saved project rejected: '+e.message)}fields();render();
