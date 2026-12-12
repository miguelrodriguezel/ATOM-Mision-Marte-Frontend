export const shelterSites=[
 {stage:2,x:45,z:11},{stage:2,x:100,z:11},{stage:2,x:140,z:11},{stage:2,x:182,z:11},
 {stage:3,x:60,z:-10},{stage:3,x:122,z:10},{stage:3,x:176,z:-10}
] as const;
export function stormAt(time:number,stage:number){
 if(stage!==2&&stage!==3)return {intensity:0,warning:false,remaining:0};
 const phase=((Math.max(0,time)%90)+90)%90;
 const intensity=phase<33?0:phase<40?(phase-33)/7:phase<52?1:phase<60?(60-phase)/8:0;
 return {intensity,warning:phase>=25&&phase<33,remaining:phase>=25&&phase<60?Math.ceil(60-phase):0};
}
export function shelteredAt(stage:number,x:number,z:number){return shelterSites.some(s=>s.stage===stage&&Math.hypot((s.x-x)*.18,s.z-z)<2.7)}
export function advanceHeat(heat:number,locked:boolean,requested:boolean,moving:boolean,dt:number){
 const boosting=requested&&moving&&!locked;
 const next=Math.max(0,Math.min(100,heat+(boosting?32:-20)*dt));
 const nextLocked=next>=100||locked&&next>35;
 return {heat:next,locked:nextLocked,boosting:boosting&&!nextLocked};
}
export const fieldChallenges=[
 {id:'geologist',title:'Geólogo de campo',description:'Analiza las tres muestras',reward:100},
 {id:'historian',title:'Memoria de Marte',description:'Recupera los tres registros',reward:100},
 {id:'stormwise',title:'A salvo del polvo',description:'Acumula 8 segundos en refugios durante tormentas',reward:75}
] as const;
