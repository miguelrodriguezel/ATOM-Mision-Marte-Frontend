import test from 'node:test';
import assert from 'node:assert/strict';
import {targetDistance,targetBearing,restoreBeacons} from '../src/navigation.ts';
test('navigation distances use the same world scale as movement',()=>{
 assert.ok(Math.abs(targetDistance({x:22,z:0},12,0)-1.8)<1e-9);
 assert.equal(targetDistance({x:12,z:4},12,0),4);
});
test('bearings follow camera yaw and wrap behind the robot',()=>{
 assert.equal(targetBearing({x:22,z:0},12,0,0),0);
 assert.equal(targetBearing({x:12,z:4},12,0,0),90);
 assert.equal(targetBearing({x:12,z:4},12,0,Math.PI/2),0);
 assert.equal(targetBearing({x:2,z:0},12,0,0),-180);
 assert.ok(Math.abs(targetBearing({x:22,z:0},12,0,Math.PI*12))<.000001);
});
test('malformed and duplicate beacons cannot corrupt a restored route',()=>{
 const valid={id:1,stage:2,x:20,z:3};
 assert.deepEqual(restoreBeacons([null,{...valid,x:NaN},valid,valid,{...valid,id:2,stage:0},{...valid,id:3,z:21}]),[valid]);
 assert.equal(restoreBeacons([1,2,3,4].map(id=>({...valid,id}))).length,3);
 assert.deepEqual(restoreBeacons(undefined),[]);
});
