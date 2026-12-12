import {relief} from './expedition';
// All navigation, landmarks and collision geometry share these coordinates.
export const toWorldX=(x:number)=>(x-12)*.18-7;
export const sites=[{id:0,x:48,z:5},{id:1,x:108,z:-6},{id:2,x:166,z:5.5}];
export const relay={x:118,z:0};
export const roverX=28;
export const obstacles=[{x:1,z:0,r:1.5},{x:2.6,z:4.2,r:1},{x:7,z:-4.5,r:1.3},{x:12,z:3,r:1.7},{x:15,z:-2,r:1.2},{x:20,z:.6,r:1.5},{x:24,z:-5,r:1.1}];
export function surfaceHeight(x:number,z:number){return relief(x,z)}
