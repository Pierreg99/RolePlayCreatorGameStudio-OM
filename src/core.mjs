export function fail(msg){throw new Error(msg)}

export function integer(v,min,max){return Number.isSafeInteger(v)&&v>=min&&v<=max}

export function str(v,max=120){return typeof v==="string"&&v.trim().length>0&&v.length<=max}

export function validate(p){
 if(!p||p.version!==1||!str(p.name)||!integer(p.width,3,64)||!integer(p.height,3,64))fail("Invalid project header");
 if(!Array.isArray(p.tiles)||p.tiles.length!==p.width*p.height||p.tiles.some(t=>!["grass","wall","water","path"].includes(t)))fail("Invalid tiles");
 const point=o=>o&&integer(o.x,0,p.width-1)&&integer(o.y,0,p.height-1)&&!["wall","water"].includes(p.tiles[o.y*p.width+o.x]);
 if(!point(p.hero)||!str(p.hero.name)||!integer(p.hero.hp,1,999)||!integer(p.hero.attack,1,999))fail("Invalid hero");
 if(!Array.isArray(p.items)||p.items.length>128||p.items.some(i=>!i||!str(i.id,40)||!str(i.name)||!integer(i.value,0,9999))||new Set(p.items.map(i=>i.id)).size!==p.items.length)fail("Invalid items");
 if(!Array.isArray(p.events)||p.events.length>128||new Set(p.events.map(e=>e?.id)).size!==p.events.length)fail("Invalid events");
 for(const e of p.events){if(!point(e)||!str(e.id,40)||!str(e.label)||!str(e.text,500)||!["dialogue","reward","quest","battle"].includes(e.kind)||typeof e.once!=="boolean")fail("Invalid event");if(e.kind==="reward"&&!p.items.some(i=>i.id===e.item))fail("Unknown reward");if(e.kind==="battle"&&(!integer(e.hp,1,999)||!integer(e.attack,1,999)))fail("Invalid enemy");}
 return p;
}

export function sample(){const width=12,height=9,tiles=Array.from({length:width*height},(_,i)=>{const x=i%width,y=Math.floor(i/width);return x===0||y===0||x===width-1||y===height-1?"wall":y===4?"path":x===8&&y<4?"water":"grass"});return validate({version:1,name:"Echoes of Omega",width,height,tiles,hero:{name:"Ari",x:2,y:4,hp:30,attack:8},items:[{id:"crystal",name:"Rift crystal",value:15}],events:[{id:"elder",label:"Elder",x:4,y:4,kind:"quest",text:"Find the rift crystal beyond the guardian.",once:true},{id:"guardian",label:"Guardian",x:6,y:4,kind:"battle",hp:16,attack:3,text:"The guardian challenges you.",once:true},{id:"crystal",label:"Crystal chest",x:9,y:4,kind:"reward",item:"crystal",text:"You recovered the rift crystal!",once:true}]});}

export function start(p){validate(p);const project=JSON.parse(JSON.stringify(p));return {project,x:project.hero.x,y:project.hero.y,hp:project.hero.hp,inventory:[],quests:[],done:[],turn:0,log:"Welcome to "+project.name,battle:null}}

export function move(s,dx,dy){if(!integer(dx,-1,1)||!integer(dy,-1,1)||Math.abs(dx)+Math.abs(dy)!==1||s.hp<=0||s.battle)return false;const x=s.x+dx,y=s.y+dy,p=s.project;if(x<0||y<0||x>=p.width||y>=p.height||["wall","water"].includes(p.tiles[y*p.width+x]))return false;s.x=x;s.y=y;s.turn++;return true}

export function interact(s){if(s.hp<=0||s.battle)return false;const e=s.project.events.find(e=>e.x===s.x&&e.y===s.y&&(!e.once||!s.done.includes(e.id)));if(!e){s.log="No active event on this tile.";return false;}s.log=e.text;s.turn++;if(e.kind==="reward")s.inventory.push(e.item);if(e.kind==="quest"&&!s.quests.includes(e.id))s.quests.push(e.id);if(e.kind==="battle"){s.battle={id:e.id,hp:e.hp,attack:e.attack,once:e.once};return true;}if(e.once)s.done.push(e.id);return true;}

export function attack(s){if(!s.battle||s.hp<=0)return false;const b=s.battle;s.turn++;b.hp=Math.max(0,b.hp-s.project.hero.attack);if(b.hp===0){if(b.once)s.done.push(b.id);s.log="Victory!";s.battle=null;}else{s.hp=Math.max(0,s.hp-b.attack);s.log=s.hp?"Enemy HP: "+b.hp:"Defeated. Restart playtest.";}return true;}

export function editTile(p,x,y,tile){const q=JSON.parse(JSON.stringify(p));if(!integer(x,0,p.width-1)||!integer(y,0,p.height-1))fail("Invalid position");q.tiles[y*q.width+x]=tile;return validate(q);}

export function parseProject(raw){if(typeof raw!=="string"||raw.length>1000000)fail("Project exceeds import limit");return validate(JSON.parse(raw));}
