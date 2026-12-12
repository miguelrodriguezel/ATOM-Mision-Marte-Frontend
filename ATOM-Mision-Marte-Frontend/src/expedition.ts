import {mola} from './mola-data';

export const equipment = [
 {id:'battery',name:'Batería',options:[{name:'Compacta',mass:4,cost:20,detail:'Ligera · autonomía normal'},{name:'Extendida',mass:9,cost:35,detail:'Consumo de batería −35%'}]},
 {id:'sensor',name:'Sensor',options:[{name:'Básico',mass:2,cost:15,detail:'Lectura puntual y escaneo corto'},{name:'Cartográfico',mass:5,cost:25,detail:'Escaneo amplio · muestras +25 puntos'}]},
 {id:'tool',name:'Herramienta',options:[{name:'Llave manual',mass:3,cost:20,detail:'Reparación normal'},{name:'Actuador preciso',mass:6,cost:30,detail:'Reparación más rápida · alineación amplia'}]},
 {id:'shield',name:'Protección',options:[{name:'Ligera',mass:1,cost:5,detail:'Menor masa · sensible al polvo'},{name:'Reforzada',mass:4,cost:20,detail:'Daño de terreno y polvo −60%'}]}
] as const;
export function loadoutStats(selection:number[]){
 const choices=equipment.map((e,i)=>e.options[selection[i]===1?1:0]);
 const mass=8+choices.reduce((s,e)=>s+e.mass,0),cost=choices.reduce((s,e)=>s+e.cost,0);
 return {mass,cost,valid:mass<=26&&cost<=100,drain:(selection[0]===1?.65:1)*(1+(mass-18)*.025),repairRate:selection[2]===1?27:15,protection:selection[3]===1?.4:1};
}
export function molaAt(x:number,z:number){
 const u=Math.max(0,Math.min(1,(x+10)/42)),v=Math.max(0,Math.min(1,(z+20)/40));
 const col=u*(mola.columns-1),row=v*(mola.rows-1),c=Math.min(mola.columns-2,Math.floor(col)),r=Math.min(mola.rows-2,Math.floor(row));
 const a=col-c,b=row-r;
 const elevation=(mola.heights[r][c]*(1-a)+mola.heights[r][c+1]*a)*(1-b)+(mola.heights[r+1][c]*(1-a)+mola.heights[r+1][c+1]*a)*b;
 return {elevation,lat:mola.north-row/16,lon:mola.west+col/16};
}
export function relief(x:number,z:number){
 const measured=(molaAt(x,z).elevation-mola.minimum)/(mola.maximum-mola.minimum)*1.8-.5;
 // An authored graded service lane keeps the longer route accessible.
 const lane=Math.max(0,1-Math.abs(z-11)/3);
 return measured*(1-lane*.8)+.12*lane*.8;
}
export function terrainSlope(x:number,z:number){const e=.3;return Math.atan(Math.hypot((relief(x+e,z)-relief(x-e,z))/(2*e),(relief(x,z+e)-relief(x,z-e))/(2*e)))*180/Math.PI}
export function terrainRisk(x:number,z:number,stage:number){
 const slope=terrainSlope(x,z),dust=stage===2&&x>1&&x<18&&z<3&&z>-5;
 return {slope,dust,risky:slope>18||dust};
}
export const routes=[
 {id:'direct',name:'Paso directo',detail:'Más corto · polvo y pendientes',points:[[12,0],[60,-3],[114,-5],[170,-3],[200,0]]},
 {id:'safe',name:'Ruta de las estaciones',detail:'Más largo · recarga y módulo de base',points:[[12,0],[42,10],[94,11],[140,11],[175,10],[200,0]]}
] as const;
export const landingSites=[{name:'Cuenca protegida',detail:'Desvío hacia estaciones · mayor reserva de frenado',x:12,z:10,fuel:100},{name:'Paso del delta',detail:'Más cerca del relé · menor reserva de frenado',x:58,z:-8,fuel:65}] as const;
export const baseSite={x:140,z:11};
export const archives=[
 {id:'signal-a',title:'Perseverance: un delta antiguo',text:'El rover aterrizó en Jezero el 18 de febrero de 2021. Su misión estudia la geología y busca señales de vida microbiana pasada. Encontrar una muestra no demuestra la existencia de vida.',source:'https://www.nasa.gov/news-release/touchdown-nasas-mars-perseverance-rover-safely-lands-on-red-planet/'},
 {id:'signal-b',title:'MOLA: medir Marte desde órbita',text:'El altímetro láser de Mars Global Surveyor permitió construir mapas de elevación. ATOM utiliza un recorte real del producto MEGT90N000EB, de 16 píxeles por grado. Los mapas jugables comprimen la escala.',source:'https://pds-geosciences.wustl.edu/missions/mgs/megdr.html'},
 {id:'drone',title:'Ingenuity: historia de un vuelo',text:'El 19 de abril de 2021, Ingenuity realizó el primer vuelo propulsado y controlado en otro planeta. El dron que rescatas en ATOM es ficticio y no es Ingenuity.',source:'https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/'}
] as const;
export function restoreSelection(v:unknown):number[]{return Array.isArray(v)&&v.length===4&&v.every(n=>n===0||n===1)&&loadoutStats(v).valid?[...v]:[0,0,0,0]}
