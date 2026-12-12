import test from 'node:test';
import assert from 'node:assert/strict';
import {activities,trainingGates} from '../src/activities.ts';
import {obstacles,toWorldX} from '../src/map.ts';
test('optional objectives have unique persistent identifiers',()=>{const ids=[...activities,...trainingGates].map(a=>a.id);assert.equal(new Set(ids).size,ids.length)});
test('interactive props are inside playable bounds and outside blocking rocks',()=>{for(const a of activities){assert.ok(a.x>=8&&a.x<=210&&Math.abs(a.z)<=20);assert.ok(obstacles.every(o=>Math.hypot(toWorldX(a.x)-o.x,a.z-o.z)>o.r+.65),a.id)}});
test('all optional destinations belong to exploration maps',()=>{assert.ok(activities.every(a=>a.stage===2||a.stage===3));assert.equal(activities.filter(a=>a.kind==='drone').length,1)});
