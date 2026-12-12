import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadoutStats,restoreSelection,molaAt,relief,terrainRisk,baseSite,routes} from '../src/expedition.ts';
import {mola} from '../src/mola-data.ts';
import {obstacles,toWorldX,surfaceHeight} from '../src/map.ts';

test('equipment rejects an overloaded mission and preserves useful alternatives',()=>{
 assert.equal(loadoutStats([1,1,1,1]).valid,false);
 for(const choice of [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,1,0,1]])assert.equal(loadoutStats(choice).valid,true);
 assert.ok(loadoutStats([1,0,0,0]).drain<loadoutStats([0,0,0,0]).drain);
 assert.ok(loadoutStats([0,0,1,0]).repairRate>loadoutStats([0,0,0,0]).repairRate);
 assert.deepEqual(restoreSelection([1,1,1,1]),[0,0,0,0]);
 assert.deepEqual(restoreSelection([2,0,0,0]),[0,0,0,0]);
});
test('bundled PDS crop matches the rendering dataset and original pixel grid',()=>{
 const publicData=JSON.parse(fs.readFileSync('public/data/mola-jezero.json'));
 assert.deepEqual(publicData.heights,mola.heights);
 assert.equal(mola.heights.length,41);assert.equal(mola.heights[0].length,81);
 assert.equal(molaAt(-10,-20).elevation,mola.heights[0][0]);
 assert.equal(molaAt(32,20).elevation,mola.heights[40][80]);
 assert.ok(mola.heights.flat().every(h=>Number.isInteger(h)&&h>=-8177&&h<=21171));
 assert.match(mola.sha256,/^[a-f0-9]{64}$/);
});
test('real elevations influence the shared surface, with bounded normalized relief',()=>{
 const heights=[];
 for(let x=-10;x<=32;x+=.5)for(let z=-20;z<=20;z+=1){const h=surfaceHeight(x,z);assert.equal(h,relief(x,z));assert.ok(h>=-.5&&h<=1.3);heights.push(h)}
 assert.ok(Math.max(...heights)-Math.min(...heights)>1);
});
test('the authored service lane avoids dust and the base is reachable',()=>{
 for(let x=-7;x<28;x+=.25)assert.equal(terrainRisk(x,11,2).dust,false);
 assert.equal(terrainRisk(5,0,2).dust,true);
 assert.equal(terrainRisk(5,0,3).dust,false);
 assert.ok(obstacles.every(o=>Math.hypot(toWorldX(baseSite.x)-o.x,baseSite.z-o.z)>o.r+.65));
 assert.equal(routes.length,2);
});
