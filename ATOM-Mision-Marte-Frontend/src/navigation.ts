export type NavTarget={id:string;label:string;x:number;z:number;kind:string};
export type TrailBeacon={id:number;stage:number;x:number;z:number};
export function targetDistance(target:Pick<NavTarget,'x'|'z'>,x:number,z:number){return Math.hypot((target.x-x)*.18,target.z-z)}
export function targetBearing(target:Pick<NavTarget,'x'|'z'>,x:number,z:number,yaw:number){const angle=Math.atan2(target.z-z,(target.x-x)*.18)-yaw;return ((angle*180/Math.PI+540)%360+360)%360-180}
export function restoreBeacons(value:unknown):TrailBeacon[]{
 if(!Array.isArray(value))return [];
 const seen=new Set<number>(),valid:TrailBeacon[]=[];
 for(const b of value){if(!b||!Number.isSafeInteger(b.id)||b.id<1||b.id>1000000||seen.has(b.id)||(b.stage!==2&&b.stage!==3)||!Number.isFinite(b.x)||b.x<8||b.x>210||!Number.isFinite(b.z)||Math.abs(b.z)>20)continue;seen.add(b.id);valid.push({id:b.id,stage:b.stage,x:b.x,z:b.z})}
 return valid.slice(-3);
}
