import * as launchStage from '../src/launch-stage.ts';
import * as marsEvents from '../src/mars-events.ts';
import * as navigation from '../src/navigation.ts';
import * as survival from '../src/survival.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import * as expedition from '../src/expedition.ts';
import {activities,trainingGates} from '../src/activities.ts';
import {obstacles,sites,relay,toWorldX} from '../src/map.ts';
import {PadReader} from '../src/gamepad.ts';
const source=fs.readFileSync('src/main.ts','utf8');
const classText=source.slice(source.indexOf('class Game implements'),source.indexOf('bootstrapApplication(Game)'));
const js=ts.transpileModule(classText+'\nglobalThis.Game=Game;',{compilerOptions:{target:ts.ScriptTarget.ES2022,experimentalDecorators:true}}).outputText;
function create(saved){const storage=new Map(saved?[['atom-save',JSON.stringify(saved)]]:[]);const c={...launchStage,...expedition,...survival,...navigation,...marsEvents,PadReader,activities,trainingGates,obstacles,sites,relay,toWorldX,MarsWorld:class{},missions:[],inject:()=>({markForCheck(){}}),ChangeDetectorRef:class{},ViewChild:()=>()=>{},HostListener:()=>()=>{},performance,console,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setInterval:()=>1,clearInterval(){},navigator:{getGamepads:()=>[]},document:{hasFocus:()=>true},fetch:async()=>({ok:true}),setTimeout};vm.createContext(c);vm.runInContext(js,c);const game=new c.Game();return {game,storage}}
test('base resources fail, can restart, and cannot award duplicate points',()=>{
 const {game:g}=create();g.started=true;g.showHome=false;g.stage=2;g.baseOpen=true;g.baseOxygen=.01;g.tick(.1);assert.equal(g.baseFailed,true);
 g.baseAction(0);assert.equal(g.baseSteps.length,0);g.retryBase();g.baseAction(2);assert.equal(g.baseSteps.length,0);
 g.baseAction(0);g.baseAction(1);g.baseAction(2);assert.equal(g.baseStable,true);assert.equal(g.score,150);
 g.baseAction(2);assert.equal(g.score,150);
});
test('equipment and mission discoveries survive a reload',()=>{
 const {game:g,storage}=create();g.stage=3;g.selection=[0,1,1,0];g.baseSteps=[0,1,2];g.completedActivities=['signal-a'];g.routeChoice='direct';g.landingChoice=1;g.energyUsed=24;g.save();
 const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.stage,3);assert.equal(r.selection[1],1);assert.equal(r.baseStable,true);assert.equal(r.unlockedArchives.length,1);assert.equal(r.routeChoice,'direct');assert.equal(r.energyUsed,24);
});
test('landing choice controls arrival position and fuel resets on retry',()=>{
 const {game:g}=create();g.stage=1;g.started=true;g.showHome=false;g.chooseLanding(1);g.interact();assert.equal(g.fuel,65);g.flightPhase=2;g.altitude=100;g.descentSpeed=8;g.braking=true;g.tick(.1);assert.ok(g.fuel<65);
 g.answered=true;g.next();assert.equal(g.stage,2);assert.equal(g.x,58);assert.equal(g.z,-8);assert.equal(g.plannerOpen,true);
});
test('moving on authored dust costs more than the service lane',()=>{
 const run=z=>{const {game:g}=create();g.stage=2;g.x=72;g.z=z;g.energy=100;g.drive(1,0);return {energy:g.energy,health:g.health}};
 const dust=run(0),safe=run(11);assert.ok(dust.energy<safe.energy);assert.ok(dust.health<safe.health);
});

test('repair requires inspection, manual torque and the correct wiring order',()=>{
 const {game:g}=create();g.stage=4;g.started=true;g.showHome=false;
 g.repairAction(0);assert.equal(g.repairStep,0);
 [0,1,2].forEach(i=>g.inspectPart(i));g.repairAction(0);assert.equal(g.repairStep,1);g.repairAction(1);
 for(let i=0;i<3;i++){g.missionTime=0;g.alignCooldown=0;g.alignRepair()}
 assert.equal(g.repairBolts,3);assert.equal(g.repairing,false);assert.equal(g.score,50);
 g.connectPin(0);assert.equal(g.repairPins.length,0);assert.equal(g.health,98);
 [2,0,1].forEach(i=>g.connectPin(i));assert.equal(g.repairStep,2);
 g.repairAction(2);assert.equal(g.testingArm,true);for(let i=0;i<41;i++)g.tick(.1);
 assert.equal(g.repairStep,3);assert.equal(g.testProgress,100);assert.equal(g.testingArm,false);
});
test('waiting cannot complete the manual tightening and misses remain retryable',()=>{
 const {game:g}=create();g.stage=4;g.started=true;g.showHome=false;g.inspected=[0,1,2];g.repairAction(0);g.repairAction(1);
 for(let i=0;i<200;i++)g.tick(.1);assert.equal(g.repairBolts,0);assert.equal(g.repairStep,1);
 g.missionTime=Math.PI/6.4;g.alignRepair();assert.equal(g.repairBolts,0);assert.equal(g.health,99);
});
test('workshop practice does not replace the campaign save',()=>{
 const {game:g,storage}=create({stage:2,score:300});const original=storage.get('atom-save');g.practiceRepair();g.save();assert.equal(storage.get('atom-save'),original);assert.equal(g.stage,4);
});
test('emergency kits heal once and are not wasted at full health',()=>{
 const {game:g}=create();g.started=true;g.showHome=false;g.kits=1;g.health=100;g.useKit();assert.equal(g.kits,1);
 g.health=50;g.useKit();assert.equal(g.health,80);assert.equal(g.kits,0);g.useKit();assert.equal(g.health,80);
});
test('field rewards award once and persist across reloading',()=>{
 const {game:g,storage}=create();g.stage=3;g.samples=[0,1,2];g.completedActivities=['signal-a','signal-b','drone'];g.shelterTime=8;
 g.updateChallenges();assert.equal(g.score,275);assert.equal(g.challengeIds.length,3);g.updateChallenges();assert.equal(g.score,275);
 const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.challengeIds.length,3);r.updateChallenges();assert.equal(r.score,275);
});
test('shelter blocks storm damage and preserves solar charging',()=>{
 const run=(x,z)=>{const {game:g}=create();g.started=true;g.showHome=false;g.stage=2;g.missionTime=44;g.x=x;g.z=z;g.energy=50;g.charging=true;g.tick(.1);return g};
 const safe=run(45,11),exposed=run(45,0);assert.equal(safe.health,100);assert.ok(exposed.health<100);assert.ok(safe.energy>exposed.energy);assert.ok(safe.shelterTime>0);
});
test('weather and thermal state resume without losing supplies',()=>{
 const {game:g,storage}=create();g.stage=2;g.missionTime=43;g.boostHeat=90;g.boostLocked=true;g.kits=2;g.save();
 const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.weather.intensity,1);assert.equal(r.boostHeat,90);assert.equal(r.boostLocked,true);assert.equal(r.kits,2);
});
test('scanner returns nearby uncollected targets and improves with a survey sensor',()=>{
 const {game:g}=create();g.stage=2;g.x=12;g.z=0;g.diagnosed=true;g.started=true;g.showHome=false;
 const basic=g.scanReadings.map(t=>t.id);assert.ok(basic.includes('sample-0'));assert.ok(!basic.includes('relay'));
 g.selection=[0,1,0,0];assert.ok(g.scanReadings.some(t=>t.id==='relay'));g.samples=[0];assert.ok(!g.navigationTargets.some(t=>t.id==='sample-0'));
 g.scan();assert.ok(g.selectedTargetId);assert.equal(g.energy,98);
});
test('beacons remain reusable, bounded and persistent without duplicating a location',()=>{
 const {game:g,storage}=create();g.stage=2;g.started=true;g.showHome=false;
 for(let i=0;i<4;i++){g.x=12+i*20;g.beaconCooldown=0;g.dropBeacon()}
 assert.equal(g.beacons.length,3);assert.equal(g.beacons[0].id,2);g.beaconCooldown=0;g.dropBeacon();assert.equal(g.beacons.length,3);
 g.save();const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.beacons.length,3);assert.equal(r.beaconSerial,4);
 r.selectedTargetId='beacon-2';r.navigationPinned=true;r.clearBeacons();assert.equal(r.beacons.length,0);assert.equal(r.navigationPinned,false);
});
test('a selected target and reduced camera motion survive campaign reload',()=>{
 const {game:g,storage}=create();g.stage=2;g.x=12;g.z=0;g.chooseTarget('relay');g.reducedMotion=true;g.save();
 const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.selectedTargetId,'relay');assert.equal(r.navigationPinned,true);assert.equal(r.reducedMotion,true);
});
test('a seismic observation requires stationarity and awards only once',()=>{
 const {game:g}=create();g.stage=2;g.started=true;g.showHome=false;g.diagnosed=true;g.missionTime=70;g.scan();assert.equal(g.scienceTask,'quake');g.updateMarsEvents(.1,true);assert.equal(g.scienceTask,'');
 g.scanTime=0;g.scan();for(let i=0;i<31;i++)g.updateMarsEvents(.1,false);assert.ok(g.observedPhenomena.includes('quake'));assert.equal(g.score,50);g.observePhenomenon('quake');assert.equal(g.score,50);
});
test('panel cleaning can be interrupted and restores generation on completion',()=>{
 const {game:g}=create();g.stage=2;g.started=true;g.showHome=false;g.panelDust=60;g.cleanPanel();assert.equal(g.cleaning,true);g.updateMarsEvents(.1,true);assert.equal(g.cleaning,false);assert.equal(g.panelDust,60);
 g.cleanPanel();for(let i=0;i<31;i++)g.updateMarsEvents(.1,false);assert.equal(g.panelDust,0);assert.ok(g.observedPhenomena.includes('panel'));
});
test('the vortex can be recorded from the stated distance and night preserves energy bounds',()=>{
 const {game:g}=create();g.stage=2;g.started=true;g.showHome=false;g.diagnosed=true;g.missionTime=20;g.x=g.events.vortexX;g.z=g.events.vortexZ+5;g.scan();assert.equal(g.scienceTask,'vortex');for(let i=0;i<21;i++)g.updateMarsEvents(.1,false);assert.ok(g.observedPhenomena.includes('vortex'));
 g.missionTime=105;g.x=12;g.z=0;g.energy=.01;g.updateMarsEvents(.1,false);assert.equal(g.energy,0);g.charge();assert.equal(g.charging,false);assert.ok(g.observedPhenomena.includes('cold'));
});
test('observed NASA phenomena and panel dust survive a reload',()=>{const {game:g,storage}=create();g.stage=2;g.panelDust=37;g.observePhenomenon('panel');g.save();const {game:r}=create(JSON.parse(storage.get('atom-save')));assert.equal(r.panelDust,37);assert.ok(r.observedPhenomena.includes('panel'))});

test('the educational lab selects phenomena without replacing the campaign',()=>{
 const {game:g,storage}=create({stage:3,score:500});const original=storage.get('atom-save');g.startScienceLab();assert.equal(g.scienceLab,true);assert.equal(g.events.vortex,true);g.demonstratePhenomenon('quake');assert.ok(g.events.quake>.5);g.demonstratePhenomenon('cold');assert.equal(g.events.night,1);g.demonstratePhenomenon('panel');assert.equal(g.panelDust,55);g.save();assert.equal(storage.get('atom-save'),original);
});

test('mission guidance follows mandatory objectives and uses the actual target distance',()=>{
 const {game:g}=create();g.stage=2;g.diagnosed=true;g.x=12;g.z=0;
 assert.equal(g.missionTarget.kind,'sample');assert.equal(g.goalDistance,g.missionDistance.toFixed(1));
 g.samples=[0];assert.equal(g.missionTarget.id,'relay');g.relayActive=true;assert.equal(g.missionTarget.id,'exit');
 g.stage=3;g.relayActive=false;assert.equal(g.missionTarget.id,'perseverance');
 g.scienceLab=true;assert.equal(g.missionTarget,undefined);
});
test('low battery guides to a nearby refuge without consuming scan energy',()=>{
 const {game:g}=create();g.stage=2;g.diagnosed=true;g.x=90;g.z=0;g.energy=12;
 assert.equal(g.missionTarget.kind,'shelter');assert.equal(g.missionTarget.x,100);assert.equal(g.energy,12);
 g.x=100;g.z=11;assert.equal(g.missionTarget.kind,'sample');
});
test('a refuge checkpoint and guidance preference survive a reload',()=>{
 const {game:g,storage}=create();g.stage=3;g.x=60;g.z=-10;g.updateCheckpoint();g.guideEnabled=false;g.save();
 const {game:r}=create(JSON.parse(storage.get('atom-save')));r.started=true;r.showHome=false;r.x=150;r.z=0;r.recover();
 assert.equal(r.x,60);assert.equal(r.z,-10);assert.equal(r.guideEnabled,false);
});
test('rescue stops transient actions and cannot be used from pause or a completed mission',()=>{
 const {game:g}=create();g.stage=2;g.started=true;g.showHome=false;g.x=100;g.jump=1;g.jumpSpeed=3;g.charging=true;g.cleaning=true;g.scienceTask='quake';g.boostHeat=90;g.speed=5;g.recover();
 assert.equal(g.jump,0);assert.equal(g.jumpSpeed,0);assert.equal(g.speed,0);assert.equal(g.scienceTask,'');assert.equal(g.charging,false);assert.equal(g.cleaning,false);assert.equal(g.boostHeat,0);
 g.x=100;g.paused=true;g.recover();assert.equal(g.x,100);g.paused=false;g.complete=true;g.recover();assert.equal(g.x,100);
});
test('invalid or cross-map checkpoints do not override a safe spawn',()=>{
 for(const checkpoint of [{stage:2,x:NaN,z:0},{stage:3,x:60,z:-10},{stage:2,x:999,z:0},{stage:2,x:12,z:99}]){
  const {game:g}=create({stage:2,checkpoint});assert.equal(g.lastCheckpoint.x,12);assert.equal(g.lastCheckpoint.z,0);
 }
});
test('battery advice distinguishes night, panel dust and station power',()=>{
 const {game:g}=create();g.stage=2;g.x=12;g.z=0;g.missionTime=105;assert.match(g.batteryAdvice,/amanecer/);
 g.missionTime=0;g.panelDust=60;assert.match(g.batteryAdvice,/Limpia/);g.x=45;g.z=11;assert.match(g.batteryAdvice,/batería del refugio/);
});

test('reading preferences persist independently of campaign and practice progress',()=>{
 const {game:g,storage}=create({stage:3,score:700});const original=storage.get('atom-save');g.practiceMode=true;
 g.toggleLargeText();g.toggleContrast();g.cycleLookSensitivity();assert.equal(storage.get('atom-save'),original);
 const pref=storage.get('atom-accessibility');assert.ok(pref);const {game:r,storage:rs}=create();rs.set('atom-accessibility',pref);r.loadAccessibility();
 assert.equal(r.largeText,true);assert.equal(r.highContrast,true);assert.equal(r.lookSensitivity,1.45);
});
test('camera sensitivity cycles through bounded levels and malformed preferences are safe',()=>{
 const {game:g,storage}=create();g.cycleLookSensitivity();assert.equal(g.sensitivityName,'rápida');g.cycleLookSensitivity();assert.equal(g.lookSensitivity,.65);g.cycleLookSensitivity();assert.equal(g.lookSensitivity,1);
 storage.set('atom-accessibility',JSON.stringify({lookSensitivity:999,largeText:'true',highContrast:1}));g.loadAccessibility();assert.equal(g.lookSensitivity,1);assert.equal(g.largeText,false);assert.equal(g.highContrast,false);
 storage.set('atom-accessibility','{broken');assert.doesNotThrow(()=>g.loadAccessibility());
});
test('long messages allow additional reading time while repeated messages do not extend forever',()=>{
 const {game:g}=create();g.feedback='Aviso corto';const short=g.messageUntil-performance.now();assert.ok(short>4300&&short<=4500);
 g.feedback='Un mensaje largo para leer '.repeat(10);const end=g.messageUntil;assert.ok(end-performance.now()>7700);g.feedback=g.message;assert.equal(g.messageUntil,end);
 g.feedback='';assert.equal(g.feedback,'');
});

test('Earth training requires reaching each physical station without blocking completion',()=>{
 const {game:g}=create();g.stage=0;g.started=true;g.showHome=false;g.x=12;g.z=0;
 g.interact();assert.equal(g.labTests,0);assert.equal(g.missionTarget.id,'sensor');
 for(let i=0;i<3;i++){const site=launchStage.labStations[i];g.x=site.x;g.z=site.z;g.labDistance=6;assert.equal(g.actionAvailable,true);g.interact();assert.equal(g.labTests,i+1)}
 assert.equal(g.missionOpen,true);assert.equal(g.missionTarget,undefined);
});
