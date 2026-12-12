export type PadLike={index:number;id:string;connected:boolean;mapping:string;axes:readonly number[];buttons:readonly {pressed:boolean;value:number}[]};
export function stick(x=0,y=0,zone=.18):[number,number]{
 x=Number.isFinite(x)?Math.max(-1,Math.min(1,x)):0;y=Number.isFinite(y)?Math.max(-1,Math.min(1,y)):0;
 const length=Math.hypot(x,y);if(length<=zone)return [0,0];const gain=(Math.min(1,length)-zone)/(1-zone)/length;return [x*gain,y*gain];
}
export class PadReader{
 private previous=new Set<number>();private identity='';
 reset(){this.previous.clear();this.identity=''}
 read(pads:readonly (PadLike|null)[]){
  const pad=pads.find(p=>p?.connected&&p.mapping==='standard');if(!pad){this.reset();return null}
  const identity=`${pad.index}:${pad.id}`;if(identity!==this.identity)this.previous.clear();this.identity=identity;
  const held=new Set<number>();pad.buttons.forEach((b,i)=>{if(b.pressed||b.value>.5)held.add(i)});
  const pressed=new Set([...held].filter(i=>!this.previous.has(i)));this.previous=held;
  return {pad,held,pressed,move:stick(pad.axes[0],pad.axes[1]),look:stick(pad.axes[2],pad.axes[3],.14),brake:Math.max(0,Math.min(1,pad.buttons[6]?.value||0)),boost:Math.max(0,Math.min(1,pad.buttons[7]?.value||0))};
 }
}
