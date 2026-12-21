import {plan,pockets,table} from './geometry.mjs';
const byId=id=>document.getElementById(id);
const board=byId('table'), choice=byId('pocket'), status=byId('status');
const names=['Top left','Top middle','Top right','Bottom left','Bottom middle','Bottom right'];
const initial=()=>({cue:[30,30],object:[68,20],pocket:2,obstacles:[]});
let state=initial(), place='cue';
names.forEach((name,i)=>choice.add(new Option(name,String(i))));
function art(tag,attrs){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  board.append(el);
}
function ball([cx,cy],fill,r=table.radius){
  art('circle',{cx,cy,r,fill,stroke:'#17232b','stroke-width':'.3'});
}
function line(a,b,color){
  art('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':'.46','stroke-dasharray':'1.5 1'});
}
function paint(){
  board.replaceChildren();
  art('rect',{width:100,height:50,rx:1.2,fill:'#1c604b'});
  const result=plan(state);
  if(result.ok){
    line(state.cue,result.contact,'#faf3db');line(state.object,result.pocketAt,'#ffc968');
    art('circle',{cx:result.contact[0],cy:result.contact[1],r:table.radius,fill:'none',stroke:'#faf3db','stroke-width':'.38'});
  }
  pockets.forEach((p,i)=>ball(p,i===state.pocket?'#ffd484':'#15232b',1.8));
  for(const p of state.obstacles) ball(p,'#df8e89');
  if(state.cue.every(Number.isFinite))ball(state.cue,'#fff9e4');
  if(state.object.every(Number.isFinite))ball(state.object,'#efae50');
  status.textContent=result.ok?`Estimated cut: ${result.angle.toFixed(1)}°. The outlined circle is the intended cue-ball center at contact.`:result.reason;
}
const fields={cx:['cue',0],cy:['cue',1],ox:['object',0],oy:['object',1]};
function sync(){for(const [id,[k,i]] of Object.entries(fields)) byId(id).value=state[k][i];choice.value=state.pocket;}
for(const [id,[k,i]] of Object.entries(fields)) byId(id).addEventListener('input',e=>{state[k][i]=e.target.valueAsNumber;paint();});
function updateBlockers(ballAt){
  if(!ballAt.every(Number.isFinite)||ballAt[0]<table.radius||ballAt[0]>table.width-table.radius||ballAt[1]<table.radius||ballAt[1]>table.height-table.radius){status.textContent='Place the blocker inside the rails.';return;}
  if(state.obstacles.length===12){status.textContent='Remove a blocker before adding another (maximum 12).';return;}
  state.obstacles.push(ballAt);paint();
}
choice.addEventListener('change',()=>{state.pocket=Number(choice.value);paint();});
document.querySelectorAll('[data-place]').forEach(button=>button.addEventListener('click',()=>{
  place=button.dataset.place;
  document.querySelectorAll('[data-place]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
}));
board.addEventListener('click',e=>{
  const matrix=board.getScreenCTM(); if(!matrix)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const vals=[+p.x.toFixed(1),+p.y.toFixed(1)];
  const near=pockets.findIndex(([x,y])=>Math.hypot(p.x-x,p.y-y)<2.5);
  if(near>=0){state.pocket=near;sync();paint();return;}
  if(place==='obstacle'){updateBlockers(vals);return;}
  const r=table.radius;
  state[place]=vals.map((v,i)=>Math.max(r,Math.min((i?table.height:table.width)-r,v)));
  sync();paint();
});
byId('block').addEventListener('click',()=>updateBlockers([byId('bx').valueAsNumber,byId('by').valueAsNumber]));
byId('undo').addEventListener('click',()=>{state.obstacles.pop();paint();});
byId('reset').addEventListener('click',()=>{state=initial();document.querySelector('[data-place="cue"]').click();sync();paint();});
sync();paint();
