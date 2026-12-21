export const table = Object.freeze({width:100,height:50,radius:1.125});
export const pockets = Object.freeze([[0,0],[50,0],[100,0],[0,50],[50,50],[100,50]].map(Object.freeze));
const minus = ([a,b],[c,d]) => [a-c,b-d];
const dot = ([a,b],[c,d]) => a*c+b*d;
const norm = v => Math.hypot(...v);
function inside(p,r) {
  return Array.isArray(p) && p.length===2 && p.every(Number.isFinite)
    && p[0]>=r && p[0]<=table.width-r && p[1]>=r && p[1]<=table.height-r;
}
function pathGap(p,a,b) {
  const ab=minus(b,a), ap=minus(p,a);
  const t=Math.max(0,Math.min(1,dot(ap,ab)/dot(ab,ab)));
  return norm([ap[0]-t*ab[0],ap[1]-t*ab[1]]);
}
export function plan({cue,object,pocket,obstacles=[]}={}) {
  const r=table.radius,d=2*r, tiny=1e-9;
  if(![cue,object,...(Array.isArray(obstacles)?obstacles:[])].every(p=>inside(p,r))||!Array.isArray(obstacles)||!Number.isInteger(pocket)||!pockets[pocket]) return {ok:false,reason:'Place both balls inside the rails and select a pocket.'};
  const balls=[cue,object,...obstacles];
  if(balls.some((p,i)=>balls.slice(i+1).some(q=>norm(minus(p,q))<d-tiny))) return {ok:false,reason:'Separate the overlapping balls.'};
  const pocketAt=pockets[pocket], outgoing=minus(pocketAt,object), n=norm(outgoing);
  const contact=[object[0]-d*outgoing[0]/n,object[1]-d*outgoing[1]/n];
  if(!inside(contact,r)) return {ok:false,reason:'The cue ball cannot reach that contact point inside the rails.'};
  const incoming=minus(contact,cue);
  const cos=dot(incoming,outgoing)/(norm(incoming)*n);
  if(!Number.isFinite(cos)||cos<=tiny) return {ok:false,reason:'There is no direct forward shot from this cue-ball position.'};
  const blocked=obstacles.some(p=>pathGap(p,cue,contact)<=d+tiny||pathGap(p,object,pocketAt)<=d+tiny);
  if(blocked) return {ok:false,reason:'Another ball touches or blocks one of the two shot paths.'};
  const angle=Math.acos(Math.max(-1,Math.min(1,cos)))*180/Math.PI;
  return {ok:true,contact,pocketAt,angle};
}
