import test from 'node:test';
import assert from 'node:assert/strict';
import {stormAt,shelteredAt,advanceHeat,shelterSites} from '../src/survival.ts';
import {obstacles,toWorldX} from '../src/map.ts';
test('weather warns before arriving, peaks, clears and stays out of indoor maps',()=>{
 assert.equal(stormAt(0,2).intensity,0);assert.equal(stormAt(27,2).warning,true);
 assert.equal(stormAt(44,2).intensity,1);assert.equal(stormAt(61,2).intensity,0);
 for(const stage of [0,1,4])assert.equal(stormAt(44,stage).intensity,0);
 assert.deepEqual(stormAt(134,3),stormAt(44,3));
});
test('all shelter destinations are reachable and have bounded protection',()=>{
 for(const s of shelterSites){assert.equal(shelteredAt(s.stage,s.x,s.z),true);assert.equal(shelteredAt(s.stage,s.x,s.z+5),false);assert.ok(obstacles.every(o=>Math.hypot(toWorldX(s.x)-o.x,s.z-o.z)>o.r+.65))}
});
test('boost locks at full heat and unlocks only after cooling below threshold',()=>{
 let state={heat:0,locked:false};for(let i=0;i<32;i++)state=advanceHeat(state.heat,state.locked,true,true,.1);
 assert.equal(state.heat,100);assert.equal(state.locked,true);assert.equal(state.boosting,false);
 state=advanceHeat(100,true,true,true,1);assert.equal(state.locked,true);assert.equal(state.boosting,false);
 state=advanceHeat(36,true,false,false,.1);assert.equal(state.heat,34);assert.equal(state.locked,false);
 assert.equal(advanceHeat(0,false,true,false,1).heat,0);
});
