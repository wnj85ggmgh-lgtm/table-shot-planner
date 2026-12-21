import {test} from 'node:test';
import assert from 'node:assert/strict';
import {plan,table} from '../geometry.mjs';
const setup={cue:[50,32],object:[50,16],pocket:1};
test('straight shot places ghost one diameter behind object',()=>{
 const result=plan(setup);assert.equal(result.ok,true);
 assert.deepEqual(result.contact,[50,16+2*table.radius]);assert.equal(result.angle,0);
});
test('left/right mirror cuts yield equal nonzero angles',()=>{
 const a=plan({...setup,cue:[43,32]}), b=plan({...setup,cue:[57,32]});
 assert.equal(a.ok,true);assert.equal(b.ok,true);assert.ok(a.angle>0&&a.angle<90);assert.equal(a.angle,b.angle);
});
for(const [label,obstacle] of [['cue lane',[50,25]],['object lane',[50,8]],['tangent',[52.25,24]]]){
 test('reject '+label,()=>assert.match(plan({...setup,obstacles:[obstacle]}).reason,/blocks/));
}
test('allow unrelated blocker',()=>assert.equal(plan({...setup,obstacles:[[65,25]]}).ok,true));
test('reject backwards shot',()=>assert.match(plan({...setup,cue:[49,6]}).reason,/no direct forward/));
test('reject unreachable near-rail contact',()=>assert.match(plan({cue:[60,40],object:[98.7,25],pocket:0}).reason,/inside the rails/));
test('reject overlapping balls',()=>assert.match(plan({...setup,cue:[50,17]}).reason,/overlapping/));
test('reject malformed geometry and invalid pocket',()=>{
 for(const bad of [{cue:null},{cue:[NaN,22]},{cue:[0,32]},{obstacles:12},{obstacles:[[99.8,12]]},{pocket:9},{pocket:1.5}])
   assert.equal(plan({...setup,...bad}).ok,false);
});
test('reject cue placed exactly at the calculated contact point',()=>assert.equal(plan({...setup,cue:[50,18.25]}).ok,false));
test('regular direct layouts obey diameter and angle bounds',()=>{
 for(let x=19;x<=90;x+=5){
   const r=plan({...setup,cue:[x,45]});
   assert.equal(r.ok,true);assert.ok(r.angle>=0&&r.angle<90);assert.equal(Math.hypot(r.contact[0]-50,r.contact[1]-16),2.25);
 }
});
