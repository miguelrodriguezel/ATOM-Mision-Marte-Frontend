export class Soundscape {
 private wind:AudioBufferSourceNode;private motor:OscillatorNode;private windGain:GainNode;private motorGain:GainNode;private filter:BiquadFilterNode;
 constructor(private context:AudioContext){
  const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),channel=buffer.getChannelData(0);let seed=983;
  for(let i=0;i<channel.length;i++){seed=(seed*1664525+1013904223)>>>0;channel[i]=(seed/4294967296*2-1)*.45}
  this.wind=context.createBufferSource();this.wind.buffer=buffer;this.wind.loop=true;this.filter=context.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=500;this.windGain=context.createGain();this.windGain.gain.value=0;this.wind.connect(this.filter).connect(this.windGain).connect(context.destination);this.wind.start();
  this.motor=context.createOscillator();this.motor.type='triangle';this.motor.frequency.value=55;this.motorGain=context.createGain();this.motorGain.gain.value=0;this.motor.connect(this.motorGain).connect(context.destination);this.motor.start();
 }
 update(enabled:boolean,stage:number,speed:number,storm:number,working:boolean){const t=this.context.currentTime;const outdoors=stage>=2;
  this.windGain.gain.setTargetAtTime(enabled?(outdoors?.014+storm*.045:.004):0,t,.18);
  this.filter.frequency.setTargetAtTime(350+storm*1200,t,.3);
  this.motorGain.gain.setTargetAtTime(enabled&&(speed>.1||working)?.009:0,t,.1);
  this.motor.frequency.setTargetAtTime(48+speed*15+(working?35:0),t,.1);
 }
 dispose(){this.wind.stop();this.motor.stop();this.wind.disconnect();this.motor.disconnect();this.filter.disconnect();this.windGain.disconnect();this.motorGain.disconnect()}
}
