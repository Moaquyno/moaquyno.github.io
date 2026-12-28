// Sons sintetizados na hora (sem arquivos)
let AC=null,mudo=false;
function som(t,v=1){if(!AC||mudo)return;const n=AC.currentTime,o=AC.createGain();o.connect(AC.destination);
  const noise=(d,f,q,g,type='bandpass')=>{const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=AC.createBufferSource();s.buffer=b;const F=AC.createBiquadFilter();F.type=type;F.frequency.setValueAtTime(f[0],n);F.frequency.exponentialRampToValueAtTime(f[1],n+d);F.Q.value=q;const G=AC.createGain();G.gain.value=g*v;s.connect(F).connect(G).connect(o);s.start()};
  const tom=(f,f2,d,g,type='sine')=>{const s=AC.createOscillator(),G=AC.createGain();s.type=type;s.frequency.setValueAtTime(f,n);s.frequency.exponentialRampToValueAtTime(f2,n+d);G.gain.setValueAtTime(g*v,n);G.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(G).connect(o);s.start();s.stop(n+d)};
  if(t==='vento')noise(.2,[500,1700],1.2,.35);if(t==='soco'){tom(170,48,.16,.9);noise(.09,[2600,500],.7,.8)}if(t==='pesado'){tom(130,34,.32,1.2);noise(.16,[1900,220],.6,1.1)}if(t==='bloq'){tom(240,120,.08,.4,'triangle');noise(.07,[1100,500],1.4,.6)}if(t==='queda'){tom(85,30,.35,1.1);noise(.22,[500,120],.6,.9,'lowpass')}
  if(t==='plaft'){noise(.05,[5200,2200],.5,1.5,'highpass');noise(.12,[1700,600],.9,1.3);tom(240,70,.12,.7)}
  if(t==='corte'){noise(.10,[7000,3200],2.2,1.1);noise(.06,[2400,900],.8,.8);tom(2600,1900,.10,.10,'triangle')}
  if(t==='fio'){noise(.07,[5200,9000],3,.55);tom(3100,4300,.09,.10,'triangle');tom(900,520,.05,.12,'triangle')}
  if(t==='parry'){tom(1900,1500,.35,.35,'triangle');tom(2850,2500,.28,.2);noise(.05,[6000,3000],1,.8)}
  if(t==='tiro'){noise(.22,[1800,160],.5,1.4,'lowpass');tom(150,40,.2,.9)}
  if(t==='flecha'){noise(.16,[900,3200],2.5,.5);tom(320,190,.08,.3,'triangle')}
  if(t==='bau'){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>som('nota',f),i*90))}
  if(t==='moeda'){[988,1319,1568].forEach((f,i)=>setTimeout(()=>som('nota',f),i*62))}
  if(t==='nota'){const s=AC.createOscillator(),G=AC.createGain();s.type='triangle';s.frequency.value=v;G.gain.setValueAtTime(.16,n);G.gain.exponentialRampToValueAtTime(.001,n+.35);s.connect(G).connect(o);s.start(n);s.stop(n+.36)}
  if(t==='apito'){for(const d of[0,.18]){const s=AC.createOscillator(),G=AC.createGain();s.type='sine';s.frequency.setValueAtTime(2300,n+d);s.frequency.linearRampToValueAtTime(2750,n+d+.13);G.gain.setValueAtTime(.12,n+d);G.gain.exponentialRampToValueAtTime(.001,n+d+.16);s.connect(G).connect(o);s.start(n+d);s.stop(n+d+.17)}}
  if(t==='assobio'){const s=AC.createOscillator(),G=AC.createGain();s.frequency.setValueAtTime(1100,n);s.frequency.linearRampToValueAtTime(1900,n+.18);s.frequency.linearRampToValueAtTime(1300,n+.42);G.gain.setValueAtTime(.12,n);G.gain.exponentialRampToValueAtTime(.001,n+.45);s.connect(G).connect(o);s.start(n);s.stop(n+.46)}
  if(t==='latido'){for(const d of[0,.17]){const s=AC.createOscillator(),G=AC.createGain();s.type='sawtooth';s.frequency.setValueAtTime(420,n+d);s.frequency.exponentialRampToValueAtTime(190,n+d+.1);G.gain.setValueAtTime(.16*v,n+d);G.gain.exponentialRampToValueAtTime(.001,n+d+.11);s.connect(G).connect(o);s.start(n+d);s.stop(n+d+.12)}}
  if(t==='rosnado'){tom(120,70,.45,.5,'sawtooth');noise(.4,[300,120],1,.6)}
  if(t==='uivo'){for(const [d,k] of[[0,1],[.02,1.5]]){const s=AC.createOscillator(),G=AC.createGain();s.type=d?'triangle':'sawtooth';s.frequency.setValueAtTime(210*k,n+d);s.frequency.exponentialRampToValueAtTime(520*k,n+d+.5);s.frequency.setValueAtTime(520*k,n+d+1.3);s.frequency.exponentialRampToValueAtTime(250*k,n+d+2.2);G.gain.setValueAtTime(0,n+d);G.gain.linearRampToValueAtTime(.09*v,n+d+.4);G.gain.exponentialRampToValueAtTime(.001,n+d+2.3);s.connect(G).connect(o);s.start(n+d);s.stop(n+d+2.35)}}
  if(t==='agua'){noise(.5,[1800,260],.6,1.1,'lowpass');noise(.25,[3200,1400],.8,.5)}
  if(t==='raio'){tom(1400,300,.22,.25,'square')}
  if(t==='cura'){[659,880].forEach((f,i)=>setTimeout(()=>som('nota',f),i*110))}
  if(t==='passo'){noise(.05,[420,160],.8,.18*v,'lowpass')}
  if(t==='sino')for(const d of[0,.24])[880,1318,2217].forEach((f,i)=>{const s=AC.createOscillator(),G=AC.createGain();s.frequency.value=f;G.gain.setValueAtTime(0,n+d);G.gain.linearRampToValueAtTime(.16/(i+1),n+d+.005);G.gain.exponentialRampToValueAtTime(.001,n+d+1.1);s.connect(G).connect(o);s.start(n+d);s.stop(n+d+1.2)})}
const liga=()=>{try{AC=AC||new (window.AudioContext||webkitAudioContext)();AC.resume()}catch(e){}};

