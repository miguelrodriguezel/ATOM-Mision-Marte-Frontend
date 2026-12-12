export const labStations=[
 {id:'sensor',label:'Comprobar sensores',x:22,z:-3.5},
 {id:'motors',label:'Validar motores',x:55,z:0},
 {id:'power',label:'Probar panel solar',x:72,z:3.5}
] as const;
export const cruiseProgressPerSecond=100/16;
export function flightVisualState(phase:number,progress:number,altitude:number,braking:boolean){
 const p=Math.max(0,Math.min(100,Number.isFinite(progress)?progress:0))/100;
 const a=Math.max(0,Math.min(100,Number.isFinite(altitude)?altitude:100));
 const descent=phase===2,landed=phase===3;
 return {planetScale:phase===1?1+p*.6:descent?1.6+(100-a)*.012:1,
  terrainY:descent?-.8-a*.2:-.8,
  entry:descent?Math.max(0,Math.min(1,(100-a)/12))*Math.min(1,a/28):0,
  thrust:descent&&braking?1:0,dust:landed?1:descent?Math.max(0,1-a/22):0,
  label:landed?'CONTACTO CONFIRMADO':descent?(a>65?'ENTRADA ATMOSFÉRICA':a>22?'DESCENSO PROPULSADO':'APROXIMACIÓN FINAL'):phase===1?(p<.35?'CRUCERO':p<.75?'APROXIMACIÓN A MARTE':'PREPARANDO ENTRADA'):'NAVE LISTA'};
}
