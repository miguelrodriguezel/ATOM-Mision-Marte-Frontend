export const marsPhenomena=[
 {id:'vortex',name:'Remolino de polvo',fact:'Perseverance fotografió un remolino en Jezero el 30 de agosto de 2023. NASA estimó su posición y movimiento a partir de las imágenes.',adaptation:'El remolino de ATOM es pequeño, cíclico y ficticio. Obsérvalo con F a 3–7 metros del juego; no empuja ni lanza al robot.',source:'https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-perseverance-captures-dust-filled-martian-whirlwind/'},
 {id:'quake',name:'Sismo marciano',fact:'El sismómetro de InSight detectó actividad sísmica en Marte, incluido un gran evento el 4 de mayo de 2022.',adaptation:'La vibración y el sensor sísmico de ATOM son una representación educativa. Pulsa F durante el evento y permanece quieto tres segundos. No se predicen sismos reales.',source:'https://www.nasa.gov/missions/insight/nasas-insight-records-monster-quake-on-mars/'},
 {id:'cold',name:'Frío nocturno',fact:'NASA explicó que Ingenuity necesitaba un calefactor para proteger su batería y electrónica durante las noches marcianas.',adaptation:'El ciclo de luz se acelera. El calefactor de ATOM consume una pequeña reserva; el panel no genera de noche. Los refugios usan baterías ficticias para recargar.',source:'https://science.nasa.gov/blog/its-cold-on-mars/'},
 {id:'panel',name:'Polvo sobre el panel',fact:'El polvo redujo la energía solar de InSight. NASA ensayó retirar parte de él dejando caer arena cerca de un panel para que el viento la arrastrara.',adaptation:'La acumulación reduce la recarga de ATOM. Detente y pulsa C para activar su cepillo ficticio. Perseverance usa un generador radioisótopo, no este panel solar.',source:'https://science.nasa.gov/resource/insights-robotic-arm-helps-remove-solar-panel-dust-trickles-sand-in-the-wind/'}
] as const;
export function martianEvents(time:number,stage:number){
 const phase=((Math.max(0,time)%160)+160)%160,enabled=stage===2||stage===3;
 const vortex=enabled&&phase>=12&&phase<32;
 const quake=enabled&&phase>=65&&phase<80?Math.sin((phase-65)/15*Math.PI)**2:0;
 const night=enabled&&phase>=90&&phase<125?Math.min(1,(phase-90)/5,(125-phase)/5):0;
 return {vortex,vortexX:55+(phase-12)/20*100,vortexZ:4+Math.sin((phase-12)*.22)*4,quake,night};
}
export function panelEfficiency(dust:number,night:number,station:boolean){return station?1:(night>.5?0:Math.max(.2,1-Math.max(0,Math.min(80,dust))/100))}
