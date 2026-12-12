import * as T from 'three';
import {labStations,flightVisualState} from './launch-stage';

type Crew={root:T.Group;legs:T.Group[];arms:T.Group[];homeX:number;homeZ:number};
export type LaunchScenes={crew:Crew[];arms:T.Group[];status:T.Mesh[];screens:T.Mesh[];entry:T.Group;thrusters:T.Group;landingDust:T.Points;ring:T.Mesh;planetHalo:T.Mesh;landingAt:number;previousPhase:number};
const mat=(color:number,metalness=.35,roughness=.6)=>new T.MeshStandardMaterial({color,metalness,roughness});
function box(parent:T.Object3D,w:number,h:number,d:number,color:number,x=0,y=0,z=0){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function glow(parent:T.Object3D,w:number,h:number,d:number,color:number,x:number,y:number,z:number){const m=box(parent,w,h,d,color,x,y,z);const material=m.material as T.MeshStandardMaterial;material.emissive.set(color);material.emissiveIntensity=1.8;m.castShadow=false;return m}
function tube(parent:T.Object3D,points:T.Vector3[],radius:number,color:number){const mesh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),20,radius,6,false),mat(color));parent.add(mesh);return mesh}
function person(parent:T.Object3D,x:number,z:number,color:number):Crew{
 const root=new T.Group();root.name='Técnico de preparación';root.position.set(x,0,z);parent.add(root);
 box(root,.55,.72,.33,color,0,1.15,0);box(root,.18,.14,.08,0xa7ecdf,.13,1.34,-.2);
 const head=new T.Mesh(new T.SphereGeometry(.19,12,8),mat(0xc79d80,0,.85));head.position.y=1.77;root.add(head);box(root,.4,.09,.35,0x243b4c,0,1.93,0);
 const legs:T.Group[]=[],arms:T.Group[]=[];
 for(const side of [-1,1]){const leg=new T.Group();leg.position.set(side*.16,.85,0);box(leg,.17,.64,.21,0x20364b,0,-.32,0);box(leg,.21,.14,.36,0x142630,0,-.7,-.06);root.add(leg);legs.push(leg);const arm=new T.Group();arm.position.set(side*.34,1.43,0);box(arm,.15,.55,.18,color,0,-.25,0);box(arm,.14,.16,.14,0xc79d80,0,-.59,0);root.add(arm);arms.push(arm)}
 return {root,legs,arms,homeX:x,homeZ:z};
}
export function buildLaunchScenes(lab:T.Group,ship:T.Group,planet:T.Mesh,terrain:T.Group):LaunchScenes{
 const crew:Crew[]=[],arms:T.Group[]=[],status:T.Mesh[]=[],screens:T.Mesh[]=[];
 // Shared tile geometry keeps the floor detail in one draw call.
 const tiles=new T.InstancedMesh(new T.BoxGeometry(1.85,.025,1.85),mat(0x647681,.3,.7),112);tiles.name='Suelo modular del laboratorio';const dummy=new T.Object3D();let n=0;
 for(let x=0;x<14;x++)for(let z=0;z<8;z++){dummy.position.set(-14+x*2,-.025,-7+z*2);dummy.updateMatrix();tiles.setMatrixAt(n++,dummy.matrix)}tiles.receiveShadow=true;lab.add(tiles);
 for(const x of [-12,-6,0,6,12]){box(lab,.25,5.8,.35,0x476071,x,2.9,-10.7);box(lab,.25,.25,21.4,0x476071,x,5.65,0);glow(lab,.08,.04,10,0x9fdde4,x,5.47,0)}
 for(const z of [-10.65,10.65]){tube(lab,[new T.Vector3(-13,4.6,z),new T.Vector3(-6,4.6,z),new T.Vector3(5,4.6,z),new T.Vector3(12,3.6,z)],.075,0x293c4b);box(lab,26,.22,.12,0x344b5c,0,.22,z)}
 // Observation windows and equipment behind them provide depth without blocking the lane.
 for(let i=0;i<4;i++){box(lab,3.6,2.1,.18,0x2c4659,-10+i*5,3.15,-10.7);const glass=new T.Mesh(new T.PlaneGeometry(3.3,1.8),new T.MeshStandardMaterial({color:0x5594a2,transparent:true,opacity:.35,metalness:.6,roughness:.12}));glass.position.set(-10+i*5,3.15,-10.58);lab.add(glass);glow(lab,2.7,.03,.07,0x9cf2db,-10+i*5,3.75,-10.48)}
 for(let i=0;i<5;i++){const x=-12+i*5;box(lab,1.4,2.7,.8,0x263e50,x,1.35,9.2);for(let j=0;j<6;j++){box(lab,1.2,.26,.05,0x172a37,x,.3+j*.4,8.77);glow(lab,.1,.06,.06,j%2?0x75d7b5:0xe8b968,x+.4,.3+j*.4,8.73)}}
 for(const [i,s] of labStations.entries()){const x=(s.x-12)*.18-7,g=new T.Group();g.name='Estación '+s.id;g.position.set(x,0,s.z);lab.add(g);
  const ring=new T.Mesh(new T.TorusGeometry(.65,.025,6,36),new T.MeshBasicMaterial({color:0x7fddd0}));ring.rotation.x=-Math.PI/2;ring.position.y=.04;g.add(ring);
  // Consoles sit just outside the test circle so the player can reach the target.
  box(g,.8,1,.5,0x34576b,0,.5,-.95);const monitor=glow(g,.65,.42,.055,0x70d7e0,0,1.25,-.68);screens.push(monitor);const lamp=glow(g,.1,.1,.1,0xf2b567,.42,1.35,-.7);status.push(lamp);
  for(let j=0;j<4;j++)glow(g,.08,.025,.14,0xb1d9d4,-.24+j*.16,1.03,-.61);
  const indicator=new T.Mesh(new T.CylinderGeometry(.08,.08,.8,10),mat(0x6a929c));indicator.position.set(.9,.4,0);g.add(indicator);
 }
 for(const [x,z] of [[-9,-7],[5,7]]){const arm=new T.Group();arm.name='Brazo de mantenimiento';arm.position.set(x,1.2,z);box(lab,1.3,.35,1.3,0x3e5c70,x,1,z);box(arm,.2,.8,.2,0xc8d4cc,0,.4,0);const elbow=new T.Group();elbow.position.y=.8;box(elbow,.9,.16,.16,0xd5b07b,.4,0,0);box(elbow,.15,.4,.15,0x648b9c,.85,-.17,0);arm.add(elbow);lab.add(arm);arms.push(arm)}
 crew.push(person(lab,-10,5.9,0xd6e2df),person(lab,7,-5.9,0x7cabc0));
 for(const x of [-7,8]){const light=new T.PointLight(0xbce9ef,24,15,2);light.position.set(x,4.3,0);lab.add(light)}
 const display=box(lab,5,1.7,.18,0x142a3d,6,3.4,-10.5);for(let i=0;i<18;i++)glow(lab,.14,.15+(i%5)*.16,.02,0x62c3bd,3.9+i*.24,3.15,-10.39);display.name='Panel de telemetría';
 // Cabin ribs, seats, conduits and angled console surfaces.
 for(const x of [-14,-9,-4,1]){for(const z of [-4.75,4.75]){box(ship,.22,4.6,.24,0x8ba6b0,x,2.3,z);glow(ship,.06,.06,8.9,0x60b9c8,x,4.7,0)}box(ship,.26,.22,9.2,0x586e80,x,4.82,0)}
 for(const z of [-3.3,3.3]){const seat=new T.Group();seat.name='Asiento de cabina';seat.position.set(-3.5,0,z);box(seat,.75,.18,.85,0x2d4e60,0,.72,0);box(seat,.15,1.3,.85,0x26485b,-.36,1.27,0);box(seat,.3,.65,.3,0x52697a,0,.34,0);ship.add(seat);const screen=glow(ship,.9,.5,.07,0x5dced9,-.9,1.48,z);screen.rotation.y=Math.PI/2;screens.push(screen);for(let i=0;i<4;i++)glow(ship,.12,.03,.14,0xe3b16f,-1.5+i*.2,.88,z)}
 for(const z of [-4.65,4.65]){tube(ship,[new T.Vector3(-15,.35,z),new T.Vector3(-8,.35,z),new T.Vector3(-2,.35,z),new T.Vector3(.5,1,z)],.06,0x8b9b9b);for(let i=0;i<8;i++)glow(ship,.75,.035,.09,0x73d7d4,-14+i*2,.03,z*.65)}
 box(ship,.3,.5,9.5,0x172c3e,2,4.45,0);for(let i=0;i<7;i++){const screen=glow(ship,.055,.2,.65,0x69bed2,1.8,4.35,-3+i);screens.push(screen)}
 const cabinLight=new T.PointLight(0x8ddce9,20,16,2);cabinLight.position.set(-5,3.7,0);ship.add(cabinLight);
 // Procedural artistic Mars surface, without an external image or a claim of real geography.
 (planet.material as T.Material).dispose();planet.material=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{alpha:{value:1}},vertexShader:'varying vec3 p;varying vec3 n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;varying vec3 n;uniform float alpha;void main(){vec3 q=normalize(p);float v=sin(q.x*14.+sin(q.z*11.))*sin(q.y*18.+q.z*8.);float fine=sin(q.x*79.+q.y*41.)*sin(q.z*61.);vec3 c=mix(vec3(.24,.105,.065),vec3(.79,.36,.16),smoothstep(-.65,.65,v));c+=fine*.035;float ice=smoothstep(.91,.98,abs(q.y));c=mix(c,vec3(.83,.78,.67),ice);float day=.12+.88*max(0.,dot(normalize(n),normalize(vec3(-.6,.4,.8))));gl_FragColor=vec4(c*day,alpha);}' });
 const planetHalo=new T.Mesh(new T.SphereGeometry(7.13,40,24),new T.MeshBasicMaterial({color:0xe6b186,side:T.BackSide,transparent:true,opacity:.12,depthWrite:false}));ship.add(planetHalo);
 const entry=new T.Group();entry.name='Resplandor de entrada';ship.add(entry);
 for(const side of [-1,1])for(let i=0;i<8;i++){const flame=new T.Mesh(new T.ConeGeometry(.12,.9+i*.13,6),new T.MeshBasicMaterial({color:i%2?0xffb967:0xf46c39,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));flame.position.set(2.3,1+i*.35,side*(4.45-i*.08));flame.rotation.z=-Math.PI/2;entry.add(flame)}
 const thrusters=new T.Group();thrusters.name='Propulsores de frenado';ship.add(thrusters);for(const z of [-3.8,3.8]){const flame=new T.Mesh(new T.ConeGeometry(.45,2.2,12),new T.MeshBasicMaterial({color:0x8fe4ff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));flame.position.set(2.3,-1.3,z);flame.rotation.z=Math.PI;thrusters.add(flame)}
 const ring=new T.Mesh(new T.TorusGeometry(2.5,.08,8,64),new T.MeshBasicMaterial({color:0x96f6d4}));ring.rotation.x=-Math.PI/2;ring.position.set(9,-.66,0);ring.name='Referencia de contacto';ship.add(ring);
 const dustPositions=new Float32Array(240*3);for(let i=0;i<240;i++){const a=i*2.39996,r=1+(i%23)*.22;dustPositions.set([Math.cos(a)*r,-.4+(i%13)*.1,Math.sin(a)*r],i*3)}const dustGeo=new T.BufferGeometry();dustGeo.setAttribute('position',new T.BufferAttribute(dustPositions,3));const landingDust=new T.Points(dustGeo,new T.PointsMaterial({color:0xe7af78,size:.17,transparent:true,opacity:0,depthWrite:false}));landingDust.name='Polvo del contacto';landingDust.position.x=9;ship.add(landingDust);
 if(terrain.children[0])terrain.children[0].visible=false;
 const landGeo=new T.PlaneGeometry(160,100,64,40);landGeo.rotateX(-Math.PI/2);const pos=landGeo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i)+60,z=pos.getZ(i),edge=Math.min(1,Math.hypot(x-9,z)/9);pos.setY(i,(Math.sin(x*.13)*Math.cos(z*.19)*1.4+Math.sin(x*.37+z*.24)*.35)*edge)}landGeo.computeVertexNormals();const land=new T.Mesh(landGeo,mat(0xad6843,0,.95));land.position.set(60,-.8,0);land.receiveShadow=true;terrain.add(land);
 const stones=new T.InstancedMesh(new T.DodecahedronGeometry(.35,0),mat(0x8c523b,0,.95),180);for(let i=0;i<180;i++){const a=i*2.39996,r=9+(i%51);dummy.position.set(13+Math.cos(a)*r,-.5,Math.sin(a)*r*.6);dummy.rotation.set(i*.12,i*.31,0);dummy.scale.setScalar(.4+(i%9)*.2);dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix)}terrain.add(stones);
 for(let i=0;i<5;i++){const crater=new T.Mesh(new T.TorusGeometry(2+i*.4,.3,6,40),mat(0x8e503a,0,.95));crater.rotation.x=-Math.PI/2;crater.position.set(24+i*13,-.15,(i%2?1:-1)*(9+i*3));terrain.add(crater)}
 return {crew,arms,status,screens,entry,thrusters,landingDust,ring,planetHalo,landingAt:-1,previousPhase:0};
}
export function updateLaunchScenes(d:LaunchScenes,input:{time:number;stage:number;labTests:number;phase:number;progress:number;altitude:number;braking:boolean;reducedMotion:boolean;planet:T.Mesh;terrain:T.Group}){
 const t=input.time;
 for(const [i,c] of d.crew.entries()){c.root.position.x=c.homeX+Math.sin(t*.32+i)*1.2;c.root.rotation.y=Math.cos(t*.32+i)>0?Math.PI/2:-Math.PI/2;c.legs.forEach((leg,j)=>leg.rotation.x=Math.sin(t*2.4+j*Math.PI+i)*.22);c.arms.forEach((arm,j)=>arm.rotation.x=-Math.sin(t*2.4+j*Math.PI+i)*.13)}
 d.arms.forEach((a,i)=>{a.rotation.y=Math.sin(t*.5+i)*.35;a.children[1].rotation.z=Math.sin(t*.9+i)*.35});
 d.status.forEach((lamp,i)=>{const m=lamp.material as T.MeshStandardMaterial;m.color.set(input.labTests>i?0x79edb5:input.labTests===i?0xf7c273:0x598195);m.emissive.copy(m.color)});
 d.screens.forEach((screen,i)=>(screen.material as T.MeshStandardMaterial).emissiveIntensity=1.2+Math.sin(t*1.3+i)*.25);
 const state=flightVisualState(input.phase,input.progress,input.altitude,input.braking);
 d.entry.visible=input.stage===1&&state.entry>0;d.entry.children.forEach((o,i)=>{const mesh=o as T.Mesh;(mesh.material as T.MeshBasicMaterial).opacity=state.entry*(.2+Math.sin(t*13+i)*.08);mesh.scale.y=input.reducedMotion?1:.8+Math.sin(t*15+i)*.18});
 d.thrusters.visible=input.stage===1&&state.thrust>0;d.thrusters.scale.y=input.reducedMotion?1:1+Math.sin(t*21)*.1;
 input.terrain.position.y=state.terrainY+.8;d.ring.visible=input.stage===1&&(input.phase===2||input.phase===3);d.ring.position.y=state.terrainY+.14;
 if(input.phase===3&&d.previousPhase!==3)d.landingAt=t;if(input.phase!==3)d.landingAt=-1;d.previousPhase=input.phase;
 const dust=input.phase===3?Math.max(0,1-(t-d.landingAt)/5):state.dust;
 d.landingDust.visible=input.stage===1&&dust>0;(d.landingDust.material as T.PointsMaterial).opacity=dust*.6;d.landingDust.rotation.y=t*.25;d.landingDust.position.y=state.terrainY+.8;d.landingDust.scale.setScalar(1+(input.phase===3?Math.max(0,t-d.landingAt)*.25:0));
 input.planet.scale.setScalar(state.planetScale);const alpha=input.phase===2?Math.max(0,Math.min(1,(input.altitude-60)/25)):input.phase===3?0:1;(input.planet.material as T.ShaderMaterial).uniforms['alpha'].value=alpha;input.planet.visible=input.stage===1&&alpha>.01;d.planetHalo.position.copy(input.planet.position);d.planetHalo.scale.copy(input.planet.scale);d.planetHalo.visible=input.stage===1&&input.planet.visible;(d.planetHalo.material as T.MeshBasicMaterial).opacity=alpha*.12;
}
export function disposeLaunchScenes(d:LaunchScenes){d.landingDust.geometry.dispose();(d.landingDust.material as T.Material).dispose()}
