import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const source=ts.transpileModule(fs.readFileSync('src/soundscape.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
function setup(){const gains=[],sources=[];const param=()=>({value:0,last:0,setTargetAtTime(v){this.last=v}});const node=()=>({gain:param(),frequency:param(),connect(target){return target},disconnect(){},start(){},stop(){this.stopped=true}});const context={sampleRate:100,currentTime:0,destination:node(),createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)}),createBufferSource(){const n=node();sources.push(n);return n},createBiquadFilter:node,createGain(){const n=node();gains.push(n);return n},createOscillator(){const n=node();sources.push(n);return n}};const scope={exports:{}};vm.createContext(scope);vm.runInContext(source,scope);return {sound:new scope.exports.Soundscape(context),gains,sources}}
test('ambient sound responds to wind and motion and fully mutes on request',()=>{
 const {sound,gains}=setup();sound.update(true,2,3,1,false);assert.ok(gains[0].gain.last>0);assert.ok(gains[1].gain.last>0);
 sound.update(false,2,3,1,true);assert.equal(gains[0].gain.last,0);assert.equal(gains[1].gain.last,0);
 sound.update(true,4,0,0,false);assert.equal(gains[1].gain.last,0);sound.update(true,4,0,0,true);assert.ok(gains[1].gain.last>0);
});
test('ambient sources stop during teardown',()=>{const {sound,sources}=setup();sound.dispose();assert.ok(sources.every(n=>n.stopped))});
