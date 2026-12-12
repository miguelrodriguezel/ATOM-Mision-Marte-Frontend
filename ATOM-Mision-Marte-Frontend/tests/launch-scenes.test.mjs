import test from 'node:test';import assert from 'node:assert/strict';import * as T from 'three';
import {buildLaunchScenes,updateLaunchScenes,disposeLaunchScenes} from '../src/launch-scenes.ts';
import {labStations,flightVisualState,cruiseProgressPerSecond} from '../src/launch-stage.ts';
import fs from 'node:fs';import {toWorldX,surfaceHeight,roverX} from '../src/map.ts';

test('entering a new map faces the robot toward the forward scene once',()=>{
 const method=fs.readFileSync('src/world3d.ts','utf8').split('\n').find(line=>line.trimStart().startsWith('ngOnChanges()')).trim();
 const change=new Function('toWorldX','surfaceHeight','roverX','return function '+method)(toWorldX,surfaceHeight,roverX);
 let resets=0,heading;const w={active:true,firstPerson:true,controls:{enabled:false},previousStage:0,stage:1,x:12,z:0,yaw:2,pitch:.5,direction:{emit:v=>heading=v},robot:new T.Group(),resetCamera:()=>resets++};
 change.call(w);assert.equal(w.yaw,0);assert.equal(w.pitch,-.08);assert.equal(heading,0);assert.equal(resets,1);
 w.yaw=.3;change.call(w);assert.equal(w.yaw,.3);assert.equal(resets,1);
});

test('training stations stay inside the laboratory and cruise lasts sixteen seconds',()=>{
 assert.equal(labStations.length,3);for(const s of labStations){assert.ok(s.x>=8&&s.x<=95);assert.ok(Math.abs(s.z)<=9)}assert.equal(cruiseProgressPerSecond*16,100);
});
test('descent effects track height and actual braking with bounded values',()=>{
 const high=flightVisualState(2,100,90,false),low=flightVisualState(2,100,10,true),landed=flightVisualState(3,100,0,false);
 assert.ok(high.terrainY<low.terrainY);assert.equal(high.thrust,0);assert.equal(low.thrust,1);assert.ok(low.dust>high.dust);assert.equal(landed.entry,0);assert.equal(landed.thrust,0);
 for(const a of [-100,0,15,60,100,999,NaN]){const s=flightVisualState(2,NaN,a,true);for(const key of ['entry','thrust','dust'])assert.ok(s[key]>=0&&s[key]<=1);assert.ok(Number.isFinite(s.terrainY));}
});
test('launch scenes contain crew, workstation signals and reusable detailed geometry',()=>{
 const lab=new T.Group(),ship=new T.Group(),terrain=new T.Group(),planet=new T.Mesh(new T.SphereGeometry(7),new T.MeshStandardMaterial());terrain.add(new T.Mesh(new T.PlaneGeometry(2,2)));
 const d=buildLaunchScenes(lab,ship,planet,terrain);assert.equal(d.crew.length,2);assert.equal(d.status.length,3);assert.equal(planet.material.type,'ShaderMaterial');assert.ok(lab.getObjectByName('Suelo modular del laboratorio'));assert.ok(ship.getObjectByName('Propulsores de frenado'));
 updateLaunchScenes(d,{time:20,stage:1,labTests:1,phase:2,progress:100,altitude:12,braking:true,reducedMotion:true,planet,terrain});assert.equal(d.thrusters.visible,true);assert.equal(d.entry.visible,true);assert.equal(d.ring.visible,true);assert.equal(d.thrusters.scale.y,1);assert.ok(d.landingDust.material.opacity>0);
 updateLaunchScenes(d,{time:22,stage:1,labTests:3,phase:3,progress:100,altitude:0,braking:false,reducedMotion:false,planet,terrain});assert.equal(d.thrusters.visible,false);assert.equal(planet.visible,false);assert.equal(d.landingDust.visible,true);
 updateLaunchScenes(d,{time:28,stage:1,labTests:3,phase:3,progress:100,altitude:0,braking:false,reducedMotion:false,planet,terrain});assert.equal(d.landingDust.visible,false);
 const green=new T.Color(0x79edb5);assert.ok(d.status.every(l=>l.material.color.equals(green)));
 lab.traverse(o=>{assert.ok(o.position.toArray().every(Number.isFinite))});
 let geometryReleased=false,materialReleased=false;d.landingDust.geometry.addEventListener('dispose',()=>geometryReleased=true);d.landingDust.material.addEventListener('dispose',()=>materialReleased=true);disposeLaunchScenes(d);assert.equal(geometryReleased,true);assert.equal(materialReleased,true);
});
