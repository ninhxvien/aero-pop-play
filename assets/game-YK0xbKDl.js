import{B as ha,a as ye,S as ls,V as F,b as da,C as _t,c as _a,d as Ra,e as jt,U as Ha,f as Oa,g as Ge,I as Ue,D as he,h as ts,i as ja,R as Ga,L as Ua,j as pa,Q as It,E as Fa,P as de,M as wt,O as fa,k as ua,l as ma,m as xa,n as ga,o as Da,T as Na,p as qa,q as $a,W as Wa,r as Va,s as cs}from"./three-core-Cd-7SKTH.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))e(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&e(n)}).observe(document,{childList:!0,subtree:!0});function s(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(i){if(i.ep)return;i.ep=!0;const a=s(i);fetch(i.href,a)}})();const ba="retro5_2026_v1";function gt(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function ve(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":gt(),"aero-pop":gt(),"pogo-relic":gt(),"turbo-ridge":gt(),"crypt-digger":gt()},ghosts:{},customLevels:{}}}function D(){try{const o=localStorage.getItem(ba);if(!o)return ve();const t=JSON.parse(o),s=ve();if(!t||typeof t!="object")return s;if(t.settings&&(s.settings={...s.settings,...t.settings,autoAction:{...s.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const e of Object.keys(s.games))t.games[e]&&(s.games[e]={...gt(),...t.games[e]});return t.ghosts&&(s.ghosts=t.ghosts),t.customLevels&&(s.customLevels=t.customLevels),s}catch{return ve()}}function dt(o){try{localStorage.setItem(ba,JSON.stringify(o))}catch{}}const N={load(){return D()},getSettings(){return D().settings},updateSettings(o){const t=D();return t.settings={...t.settings,...o,autoAction:o.autoAction?{...t.settings.autoAction,...o.autoAction}:t.settings.autoAction},dt(t),t.settings},setAutoAction(o,t){const s=D();s.settings.autoAction[o]=t,dt(s)},getProgress(o){return D().games[o]},recordStageClear(o,t,s,e=3,i){const a=D(),n=a.games[o];n.lastPlayedAt=Date.now(),s>n.highScore&&(n.highScore=s),t+1>n.unlockedStage&&(n.unlockedStage=t+1);const r=n.starsByStage[t]??0;if(e>r&&(n.starsByStage[t]=Math.min(3,Math.max(1,e))),i!==void 0&&i>0){const l=n.bestTimesMs[t];(!l||i<l)&&(n.bestTimesMs[t]=Math.round(i))}return dt(a),n},updateHighScore(o,t){const s=D(),e=s.games[o];e.lastPlayedAt=Date.now(),t>e.highScore&&(e.highScore=t,dt(s))},saveGhost(o,t){const s=D();s.ghosts[o]=t,dt(s)},loadGhost(o){return D().ghosts[o]??null},saveCustomLevels(o,t){const s=D();s.customLevels[o]=t,s.games[o].customCount=t.length,dt(s)},loadCustomLevels(o){return D().customLevels[o]??[]},getTotalStars(){const o=D();let t=0;for(const s of Object.keys(o.games))for(const e of Object.values(o.games[s].starsByStage))t+=e;return t},getTotalCleared(){const o=D();let t=0;for(const s of Object.keys(o.games))t+=Object.keys(o.games[s].starsByStage).length;return t}},Ya={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function hs(o){return 440*Math.pow(2,(o-69)/12)}class Xa{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=N.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,N.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,s){const e=performance.now(),i=this.lastSfxTime[t]??0;return e-i<s?!1:(this.lastSfxTime[t]=e,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const s=Ya[t],e=60/s.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const i=this.ctx.currentTime,a=s.bass[this.bgmStep%s.bass.length],n=s.lead[this.bgmStep%s.lead.length];if(a>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(hs(a),i),l.gain.setValueAtTime(.45,i),l.gain.exponentialRampToValueAtTime(.001,i+e/1e3*.92),r.connect(l).connect(this.bgmGain),r.start(i),r.stop(i+e/1e3)}if(n>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=s.wave,r.frequency.setValueAtTime(hs(n),i);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(s.wave==="sawtooth"?1400:2200,i),l.gain.setValueAtTime(.22,i),l.gain.exponentialRampToValueAtTime(.001,i+e/1e3*.85),r.connect(c).connect(l).connect(this.bgmGain),r.start(i),r.stop(i+e/1e3)}this.bgmStep+=1},e)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,s,e,i="sine",a=.5,n){if(n&&!this.throttle(n,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const r=this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(Math.max(40,t),r),s!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,s),r+e),c.gain.setValueAtTime(a,r),c.gain.exponentialRampToValueAtTime(.001,r+e),l.connect(c).connect(this.sfxGain),l.start(r),l.stop(r+e+.02)}noise(t,s=1200,e=.35,i){if(i&&!this.throttle(i,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const a=this.ctx.currentTime,n=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),l=r.getChannelData(0);for(let p=0;p<n;p++)l[p]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=r;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(s,a);const h=this.ctx.createGain();h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(d).connect(h).connect(this.sfxGain),c.start(a)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const s=Math.pow(2,Math.min(12,t)/12);this.tone(380*s,920*s,.085,"sine",.6),this.noise(.04,2400*s,.22),this.vibrate(10)}playComboHit(t){const s=Math.pow(2,Math.min(14,t)/12);this.tone(260*s,520*s,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const s=t?310:220;this.tone(s,s*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const s=Math.pow(2,Math.min(10,t)/12);this.tone(660*s,990*s,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((s,e)=>{window.setTimeout(()=>this.tone(s,s*1.01,.24,"triangle",.58),e*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((s,e)=>{window.setTimeout(()=>this.tone(s,s*.94,.28,"sawtooth",.35),e*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,s,e,i){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(n).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const a=55+s*105+(e?42:0)+i*24;this.engineOsc.frequency.setTargetAtTime(a,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(e?.22:.12,this.ctx.currentTime,.05)}}const P=new Xa;function Ka(o){return o==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const pt=.115,ds=200;class Qa{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const s=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s)){const e=t.target;(!e||e.tagName!=="INPUT"&&e.tagName!=="TEXTAREA"&&e.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(s,performance.now()),this.keys.add(s)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=pt),t==="actionA"&&(this.state.actionABufferTimer=pt),t==="actionB"&&(this.state.actionBBufferTimer=pt)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const s=this.state;if(!this.enabled)return s.jumpPressed=s.actionAPressed=s.actionBPressed=!1,s.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,s;const e=performance.now(),i=T=>T.some(q=>this.taps.has(q)&&(this.keys.has(q)||e-this.taps.get(q)<ds)),a=T=>T.some(q=>this.keys.has(q))||i(T),n=T=>this.touchFlags[T]||r(T),r=T=>e-(this.taps.get(`touch:${T}`)??-1/0)<ds;let l=0,c=0,d=!1,h=!1,p=!1,u=!1;const f=navigator.getGamepads?.()??[];for(const T of f){if(!T||!T.connected)continue;const q=T.axes[0]??0,Nt=T.axes[1]??0;Math.abs(q)>.22&&(l=q),Math.abs(Nt)>.22&&(c=-Nt),T.buttons[14]?.pressed&&(l=-1),T.buttons[15]?.pressed&&(l=1),T.buttons[12]?.pressed&&(c=1),T.buttons[13]?.pressed&&(c=-1),T.buttons[0]?.pressed&&(d=!0),(T.buttons[2]?.pressed||T.buttons[1]?.pressed)&&(h=!0),(T.buttons[3]?.pressed||T.buttons[5]?.pressed)&&(p=!0),T.buttons[9]?.pressed&&(u=!0);break}const m=a(["ArrowLeft","KeyA"]),g=a(["ArrowRight","KeyD"]),b=a(["ArrowUp","KeyW"]),k=a(["ArrowDown","KeyS"]);s.left=m||n("left")||this.touchStickX<-.24||l<-.3,s.right=g||n("right")||this.touchStickX>.24||l>.3,s.up=b||n("up")||this.touchStickY>.32||c>.32,s.down=k||n("down")||this.touchStickY<-.32||c<-.32;let y=(g?1:0)-(m?1:0);Math.abs(this.touchStickX)>.15?y=this.touchStickX:n("right")?y=1:n("left")?y=-1:Math.abs(l)>.2&&(y=l),s.moveX=Math.max(-1,Math.min(1,y));let w=(b?1:0)-(k?1:0);Math.abs(this.touchStickY)>.15?w=this.touchStickY:n("up")?w=1:n("down")?w=-1:Math.abs(c)>.2&&(w=c),s.moveY=Math.max(-1,Math.min(1,w));const v=Ka(this.keymapMode),z=a(v.jump)||n("jump")||d,A=i(v.jump)||r("jump")||d&&!this.prevPad.jump,B=a(v.actionA)||n("actionA")||h,I=i(v.actionA)||r("actionA")||h&&!this.prevPad.a,Q=a(v.actionB)||n("actionB")||p,V=i(v.actionB)||r("actionB")||p&&!this.prevPad.b;return s.jumpHeld=z,s.jumpPressed=A,s.actionAHeld=B,s.actionAPressed=I,s.actionBHeld=Q,s.actionBPressed=V,s.pausePressed=i(["Escape","KeyP"])||u&&!this.prevPad.start||this.externalPauseQueued,s.rewindPressed=i(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,A?s.jumpBufferTimer=pt:s.jumpBufferTimer=Math.max(0,s.jumpBufferTimer-t),I?s.actionABufferTimer=pt:s.actionABufferTimer=Math.max(0,s.actionABufferTimer-t),V?s.actionBBufferTimer=pt:s.actionBBufferTimer=Math.max(0,s.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:d,a:h,b:p,start:u},s}mountTouchControls(t,s){this.touchRoot&&this.touchRoot.remove();const e=document.createElement("div");e.className="r5-touch-deck",e.style.setProperty("--r5-accent",s.accentColor??"#38bdf8");const i=document.createElement("div");i.className="r5-touch-cluster r5-touch-dpad";const a=(r,l,c,d)=>{const h=document.createElement("button");h.type="button",h.className=`r5-tbtn ${l}`,h.textContent=r,h.setAttribute("aria-label",d);const p=()=>{this.touchFlags[c]=!1,h.classList.remove("is-active")};return h.addEventListener("pointerdown",u=>{u.preventDefault(),h.setPointerCapture?.(u.pointerId),this.touchFlags[c]=!0,this.taps.set(`touch:${c}`,performance.now()),h.classList.add("is-active")}),h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),h.addEventListener("lostpointercapture",p),h};if(s.layout==="race")i.classList.add("r5-dpad-race"),i.append(a("▲","r5-tbtn-sm","up","Lane Up"),a("▼","r5-tbtn-sm","down","Lane Down"),a("↺","r5-tbtn-sm","left","Pitch Back"),a("↻","r5-tbtn-sm","right","Pitch Forward"));else if(s.showUpDown){i.classList.add("r5-dpad-cross");const r=document.createElement("span"),l=document.createElement("span");i.append(r,a("▲","r5-tbtn-sm","up","Up"),l,a("◀","r5-tbtn-sm","left","Left"),a("▼","r5-tbtn-sm","down","Down"),a("▶","r5-tbtn-sm","right","Right"))}else i.classList.add("r5-dpad-lr"),i.append(a("◀","r5-tbtn-lg","left","Left"),a("▶","r5-tbtn-lg","right","Right"));const n=document.createElement("div");return n.className="r5-touch-cluster r5-touch-actions",s.actionBLabel&&n.append(a(s.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",s.actionBLabel)),n.append(a(s.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",s.actionALabel)),s.jumpLabel&&n.append(a(s.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",s.jumpLabel)),e.append(i,n),t.appendChild(e),this.touchRoot=e,e}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}const kt=1/60,ps=4;class Za{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=s=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=s;return}let e=(s-this.lastTime)/1e3;if(this.lastTime=s,e<0&&(e=0),e>.1&&(e=.1),this.frameMs=this.frameMs*.9+e*1e3*.1,this.fpsAccum+=e,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,e);return}if(this.hitStopTimer>0){this.hitStopTimer-=e,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/kt,e);return}this.accumulator+=e;let i=0;for(;this.accumulator>=kt&&i<ps;)this.callbacks.fixedUpdate(kt),this.accumulator-=kt,i+=1;i>=ps&&(this.accumulator=0);const a=Math.max(0,Math.min(1,this.accumulator/kt));this.callbacks.render(a,e)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const s=Math.min(.09,Math.max(0,t/1e3));s>this.hitStopTimer&&(this.hitStopTimer=s)}isInHitStop(){return this.hitStopTimer>0}}let fs=!1;function Ja(){if(fs)return;fs=!0;const o=document.createElement("style");o.textContent=`
    :root {
      --r5-bg: #0b1020;
      --r5-panel: rgba(15, 23, 42, 0.72);
      --r5-border: rgba(148, 163, 184, 0.25);
      --r5-text: #f1f5f9;
      --r5-muted: #94a3b8;
      --r5-accent: #38bdf8;
      --r5-gold: #fbbf24;
      --r5-ok: #34d399;
      --r5-bad: #fb7185;
      font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    html, body {
      margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden;
      background: var(--r5-bg); color: var(--r5-text);
      touch-action: none;
    }
    .r5-app {
      position: fixed; inset: 0; display: flex; flex-direction: column; overflow: hidden;
    }
    .r5-topbar {
      flex: 0 0 auto; z-index: 20;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 12px;
      padding-top: max(8px, env(safe-area-inset-top));
      background: linear-gradient(180deg, rgba(10,15,30,0.88), rgba(10,15,30,0.42));
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--r5-border);
    }
    .r5-bar-group { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: nowrap; }
    .r5-chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px; border-radius: 999px;
      background: rgba(30, 41, 59, 0.78);
      border: 1px solid var(--r5-border);
      font-size: 12px; font-weight: 700; letter-spacing: 0.02em;
      white-space: nowrap; color: var(--r5-text); text-decoration: none;
    }
    .r5-chip b { color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-icon-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      height: 34px; min-width: 34px; padding: 0 10px; border-radius: 10px;
      background: rgba(30, 41, 59, 0.85); color: var(--r5-text);
      border: 1px solid var(--r5-border); cursor: pointer;
      font-size: 12px; font-weight: 700; text-decoration: none;
      white-space: nowrap; flex-shrink: 0;
      transition: transform 0.1s ease, background 0.15s ease, border-color 0.15s ease;
    }
    .r5-icon-btn:hover { background: rgba(51, 65, 85, 0.92); border-color: var(--r5-accent); }
    .r5-icon-btn:active { transform: scale(0.94); }
    .r5-icon-btn.is-on {
      background: linear-gradient(135deg, rgba(14,165,233,0.38), rgba(52,211,153,0.34));
      border-color: var(--r5-ok); color: #d1fae5;
    }
    .r5-stage-wrap {
      position: relative; flex: 1 1 auto; min-height: 0; width: 100%; overflow: hidden;
    }
    .r5-canvas-mount { position: absolute; inset: 0; width: 100%; height: 100%; }
    .r5-screen-flash {
      position: absolute; inset: 0; z-index: 11; pointer-events: none;
      opacity: 0; transition: opacity 0.28s ease-out;
    }
    .r5-float-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 12; }
    .r5-float-text {
      position: absolute; transform: translate(-50%, -50%);
      font-weight: 900; letter-spacing: 0.03em;
      text-shadow: 0 2px 0 rgba(2,6,23,0.98), 0 -1px 0 rgba(2,6,23,0.9), 2px 0 0 rgba(2,6,23,0.9), -2px 0 0 rgba(2,6,23,0.9), 0 0 16px rgba(251,191,36,0.65);
      animation: r5FloatUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      white-space: nowrap;
    }
    @keyframes r5FloatUp {
      0% { opacity: 0; transform: translate(-50%, -30%) scale(0.55); }
      18% { opacity: 1; transform: translate(-50%, -75%) scale(1.22); }
      100% { opacity: 0; transform: translate(-50%, -185%) scale(0.96); }
    }
    .r5-banner-toast {
      position: absolute; top: 14px; left: 50%; transform: translateX(-50%);
      z-index: 18; padding: 8px 18px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.88); border: 1px solid var(--r5-accent);
      font-size: 13px; font-weight: 700; color: #e0f2fe; pointer-events: none;
      box-shadow: 0 10px 28px rgba(0,0,0,0.45);
      transition: opacity 0.25s ease, transform 0.25s ease;
      max-width: calc(100% - 24px); text-align: center;
    }
    .r5-banner-toast.is-hidden { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    .r5-extra-hud {
      position: absolute; top: 10px; left: 10px; right: 10px; z-index: 15;
      display: flex; justify-content: space-between; align-items: flex-start; pointer-events: none; gap: 8px;
    }
    .r5-extra-hud > * { pointer-events: auto; }
    .r5-controls-hint {
      position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
      z-index: 14; padding: 5px 12px; border-radius: 999px;
      background: rgba(15,23,42,0.62); border: 1px solid rgba(148,163,184,0.2);
      font-size: 11px; color: #cbd5e1; white-space: nowrap; pointer-events: none;
      backdrop-filter: blur(6px);
    }
    /* Ergonomic dedicated lower touch deck on mobile portrait — NEVER covers bottom floor! */
    .r5-touch-deck {
      flex: 0 0 auto; z-index: 22;
      display: none; align-items: center; justify-content: space-between;
      gap: 10px; padding: 10px 14px;
      padding-bottom: max(12px, env(safe-area-inset-bottom));
      background: linear-gradient(180deg, rgba(11,16,32,0.92), rgba(7,10,20,0.98));
      border-top: 1px solid var(--r5-border);
    }
    @media (max-width: 900px), (pointer: coarse) {
      .r5-touch-deck { display: flex; }
      .r5-controls-hint { display: none; }
    }
    .r5-touch-cluster { display: flex; align-items: center; gap: 8px; }
    .r5-dpad-cross { display: grid; grid-template-columns: repeat(3, 46px); grid-template-rows: repeat(2, 46px); gap: 5px; }
    .r5-dpad-race { display: grid; grid-template-columns: repeat(2, 52px); grid-template-rows: repeat(2, 48px); gap: 6px; }
    .r5-tbtn {
      display: inline-flex; align-items: center; justify-content: center;
      border-radius: 14px; border: 2px solid rgba(255,255,255,0.22);
      background: rgba(30, 41, 59, 0.92); color: #f8fafc;
      font-weight: 900; font-size: 15px; cursor: pointer;
      box-shadow: 0 4px 0 rgba(2,6,23,0.85);
      touch-action: none;
    }
    .r5-tbtn.is-active {
      transform: translateY(3px); box-shadow: 0 1px 0 rgba(2,6,23,0.9);
      background: var(--r5-accent); color: #082f49; border-color: #ffffff;
    }
    .r5-tbtn-lg { width: 58px; height: 58px; font-size: 20px; }
    .r5-tbtn-sm { width: 46px; height: 46px; font-size: 16px; }
    .r5-dpad-race .r5-tbtn-sm { width: 52px; height: 48px; }
    .r5-tbtn-act { min-width: 62px; height: 58px; padding: 0 12px; font-size: 12px; letter-spacing: 0.04em; border-radius: 18px; }
    .r5-tbtn-a { background: linear-gradient(180deg, rgba(14,165,233,0.72), rgba(2,132,199,0.86)); }
    .r5-tbtn-j { background: linear-gradient(180deg, rgba(52,211,153,0.78), rgba(5,150,105,0.9)); }
    .r5-tbtn-b { background: linear-gradient(180deg, rgba(245,158,11,0.78), rgba(217,119,6,0.9)); }

    /* Glassmorphic Overlay Modals */
    .r5-modal-backdrop {
      position: absolute; inset: 0; z-index: 30;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      background: rgba(5, 8, 20, 0.58);
      backdrop-filter: blur(8px);
      transition: opacity 0.2s ease;
    }
    .r5-modal-backdrop.is-hidden { display: none; }
    .r5-modal {
      width: min(560px, 100%); max-height: calc(100% - 20px); overflow-y: auto;
      padding: 22px 22px 20px; border-radius: 22px;
      background: linear-gradient(160deg, rgba(22, 33, 58, 0.96), rgba(11, 18, 36, 0.96));
      border: 1px solid rgba(148, 163, 184, 0.34);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.12);
      text-align: center;
    }
    .r5-modal h1, .r5-modal h2 {
      margin: 4px 0 6px; font-weight: 900; letter-spacing: -0.025em;
      font-size: clamp(22px, 4.5vw, 32px);
    }
    .r5-eyebrow {
      display: inline-block; padding: 4px 11px; border-radius: 999px;
      background: rgba(56, 189, 248, 0.16); color: #7dd3fc;
      font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      border: 1px solid rgba(56, 189, 248, 0.35);
    }
    .r5-modal p { margin: 8px 0 14px; font-size: 13.5px; color: #cbd5e1; line-height: 1.5; }
    .r5-btn-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 14px; }
    .r5-btn {
      padding: 11px 22px; border-radius: 13px; border: 0; cursor: pointer;
      font-weight: 800; font-size: 14px; letter-spacing: 0.02em;
      transition: transform 0.1s ease, filter 0.15s ease;
    }
    .r5-btn:hover { filter: brightness(1.08); }
    .r5-btn:active { transform: scale(0.96); }
    .r5-btn-primary {
      background: linear-gradient(135deg, var(--r5-accent), #2563eb); color: #ffffff;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.45);
    }
    .r5-btn-ok {
      background: linear-gradient(135deg, #34d399, #059669); color: #022c22;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.38);
    }
    .r5-btn-ghost {
      background: rgba(51, 65, 85, 0.85); color: #f1f5f9;
      border: 1px solid rgba(148,163,184,0.3);
    }
    .r5-stage-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
      gap: 8px; margin: 12px 0 4px;
    }
    .r5-stage-pill {
      padding: 9px 6px; border-radius: 12px; cursor: pointer;
      background: rgba(30, 41, 59, 0.82); border: 1px solid rgba(148,163,184,0.28);
      color: #f8fafc; font-weight: 800; font-size: 13px;
      display: flex; flex-direction: column; align-items: center; gap: 2px;
    }
    .r5-stage-pill.is-boss { border-color: #fb7185; background: rgba(136,19,55,0.42); }
    .r5-stage-pill:hover { border-color: var(--r5-accent); transform: translateY(-1px); }
    .r5-stage-pill small { font-size: 10px; color: #fbbf24; font-weight: 700; }
    .r5-stat-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0;
    }
    .r5-stat-box {
      padding: 10px 8px; border-radius: 12px; background: rgba(30,41,59,0.7);
      border: 1px solid rgba(148,163,184,0.22);
    }
    .r5-stat-box b { display: block; font-size: 20px; color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-stat-box span { font-size: 11px; color: var(--r5-muted); }

    /* Editor Toolbar */
    .r5-editor-bar {
      position: absolute; bottom: 8px; left: 8px; right: 8px; z-index: 25;
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px; justify-content: center;
      padding: 8px 10px; border-radius: 14px;
      background: rgba(11, 18, 36, 0.92); border: 1px solid rgba(148,163,184,0.34);
      backdrop-filter: blur(10px);
    }
    .r5-editor-bar.is-hidden { display: none; }
    .r5-ed-btn {
      padding: 6px 10px; border-radius: 9px; border: 1px solid rgba(148,163,184,0.3);
      background: rgba(30,41,59,0.9); color: #f8fafc; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .r5-ed-btn.is-active { background: var(--r5-accent); color: #082f49; border-color: #fff; }
    @media (max-width: 680px) {
      .r5-topbar { flex-wrap: wrap; padding: 6px 8px; gap: 5px; }
      .r5-bar-group { flex-wrap: wrap; gap: 4px; }
      .r5-chip { padding: 4px 7px; font-size: 11px; flex-shrink: 0; }
      .r5-icon-btn { height: 29px; min-width: 29px; padding: 0 8px; font-size: 11px; }
      .r5-banner-toast { top: 46px; font-size: 12px; padding: 6px 12px; }
    }
  `,document.head.appendChild(o)}class ti{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){Ja(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const s=document.createElement("header");s.className="r5-topbar";const e=document.createElement("div");e.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",e.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const i=document.createElement("div");if(i.className="r5-bar-group",t.autoActionLabel){const l=N.getSettings().autoAction[t.gameId],c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${l?"is-on":""}`,c.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,c.onclick=()=>{P.unlock();const d=!N.getSettings().autoAction[t.gameId];N.setAutoAction(t.gameId,d),c.classList.toggle("is-on",d),c.textContent=`${t.autoActionLabel}: ${d?"ON":"OFF"}`,t.onAutoActionToggle?.(d)},this.autoBtn=c,i.append(c)}if(t.extraTopButton){const r=document.createElement("button");r.type="button",r.className="r5-icon-btn",r.textContent=t.extraTopButton.label,r.onclick=()=>{P.unlock(),t.extraTopButton?.onClick()},i.append(r)}if(t.onVisualTierToggle){const r=N.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${r==="ultra"?"is-on":""}`,l.textContent=r==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{P.unlock();const c=(N.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";N.updateSettings({visualTier:c}),l.classList.toggle("is-on",c==="ultra"),l.textContent=c==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(c)},this.tierBtn=l,i.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=P.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{P.unlock();const r=P.toggleMute();this.muteBtn.textContent=r?"🔇":"🔊"};const a=document.createElement("button");a.type="button",a.className="r5-icon-btn",a.textContent="⏸",a.setAttribute("aria-label","Pause"),a.onclick=()=>{P.unlock(),t.onPauseToggle(!0)},i.append(this.muteBtn,a),s.append(e,i),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const n=document.createElement("div");n.className="r5-controls-hint",n.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,n,this.modalBackdrop),this.appEl.append(s,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,s){const e=document.createElement("div");return e.className="r5-chip",e.innerHTML=`<span>${t}</span> <b>${s}</b>`,e}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,s=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),s)}flashScreen(t,s=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,s))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const s=N.getProgress(this.cfg.gameId),e=new Set(this.cfg.bossStages??[]);let i="";for(let n=0;n<this.cfg.stageCount;n++){const r=this.cfg.stageLabels?.[n]??`${n+1}`,l=s.starsByStage[n]??0,c=l>0?"★".repeat(l)+"☆".repeat(3-l):e.has(n)?"BOSS":"PLAY";i+=`<button type="button" class="r5-stage-pill ${e.has(n)?"is-boss":""}" data-stage="${n}"><span>${r}</span><small>${c}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${s.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(s.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(s.starsByStage).reduce((n,r)=>n+r,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${i}</div>
      <div class="r5-btn-row" id="r5-title-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-play-btn">▶ PLAY STAGE 1</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{P.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(n=>{n.addEventListener("click",()=>{P.unlock();const r=Number(n.dataset.stage);this.hideModal(),this.cfg.onStartStage(r)})});const a=this.modalEl.querySelector("#r5-title-actions");if(a&&t)for(const n of t){const r=document.createElement("button");r.type="button",r.className="r5-btn r5-btn-ghost",r.textContent=n.label,r.onclick=()=>{P.unlock(),this.hideModal(),n.onClick()},a.appendChild(r)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=s=>{const e=this.modalEl.querySelector("#r5-resume-btn");!e||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!s.repeat&&(s.code==="KeyP"||s.code==="Escape")&&(window.removeEventListener("keydown",t,!0),s.stopImmediatePropagation(),e.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const s="★".repeat(t.stars)+"☆".repeat(3-t.stars),e=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",s]]).map(([i,a])=>`<div class="r5-stat-box"><b>${a}</b><span>${i}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${e}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{P.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{P.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${N.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{P.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const s=document.createElement("button");s.type="button",s.className="r5-btn r5-btn-ok",s.textContent=t.extraLabel,s.onclick=()=>{P.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(s)}}}const Fe=o=>Math.min(5,Math.ceil(o.spawns.length/o.wind.gather.length)),nt=[{id:1,name:"Sunbeam Toyroom",subtitle:"Trap the critters, let the wind gather them, then pop them all at once!",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-2.8,w:9.8},{x:-4.8,y:-.2,w:4.4},{x:4.8,y:-.2,w:4.4},{x:0,y:2.3,w:8.4}],spawns:[{kind:"bopper",x:-2.6,y:2.9},{kind:"bopper",x:2.6,y:2.9},{kind:"bopper",x:-4.4,y:.4},{kind:"bopper",x:4.4,y:.4}],elementalDrops:["normal"],theme:"wood"},{id:2,name:"Breeze Carousel",subtitle:"Hold JUMP while landing on a bubble to bounce up.",wind:{preset:"updraft",gather:[{x:0,y:3.7}]},wrapVertical:!1,shelves:[{x:-4.2,y:-2.7,w:5.2},{x:4.2,y:-2.7,w:5.2},{x:0,y:-.1,w:6.2},{x:-5,y:2.4,w:3.8},{x:5,y:2.4,w:3.8}],spawns:[{kind:"bopper",x:-4.8,y:3},{kind:"bopper",x:4.8,y:3},{kind:"hopper",x:0,y:.5},{kind:"bopper",x:-3.5,y:-2.1},{kind:"bopper",x:3.5,y:-2.1}],elementalDrops:["lightning"],theme:"mint"},{id:3,name:"Cascade Loft",subtitle:"A water bubble floods the shelves and sweeps critters away.",wind:{preset:"updraft",gather:[{x:0,y:4.1}]},wrapVertical:!0,shelves:[{x:0,y:-3,w:6.8},{x:-4.6,y:-.6,w:4.8},{x:4.6,y:-.6,w:4.8},{x:0,y:1.9,w:10.6}],spawns:[{kind:"slinger",x:-3.4,y:2.5},{kind:"slinger",x:3.4,y:2.5},{kind:"bopper",x:-4.6,y:0},{kind:"bopper",x:4.6,y:0},{kind:"bopper",x:0,y:-2.4}],elementalDrops:["water","water"],theme:"mint"},{id:4,name:"Zap Corridor",subtitle:"A lightning bubble zaps the whole row it is in.",wind:{preset:"sweep",gather:[{x:0,y:4}]},wrapVertical:!0,shelves:[{x:-4,y:-2.8,w:4.8},{x:4,y:-2.8,w:4.8},{x:0,y:0,w:9},{x:-3.8,y:2.7,w:4.8},{x:3.8,y:2.7,w:4.8}],spawns:[{kind:"glider",x:-3.8,y:3.3},{kind:"glider",x:3.8,y:3.3},{kind:"slinger",x:0,y:.6},{kind:"hopper",x:-3.8,y:-2.2},{kind:"hopper",x:3.8,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","lightning"],theme:"wood"},{id:5,name:"Ember Nursery",subtitle:"A fire bubble drops a burning carpet on the shelf below.",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-3.1,w:11.4},{x:-4.6,y:-.4,w:4.6},{x:4.6,y:-.4,w:4.6},{x:0,y:2.2,w:6.8}],spawns:[{kind:"slinger",x:-2.2,y:2.8},{kind:"slinger",x:2.2,y:2.8},{kind:"glider",x:-4.6,y:.2},{kind:"glider",x:4.6,y:.2},{kind:"bopper",x:-3,y:-2.5},{kind:"bopper",x:3,y:-2.5}],elementalDrops:["fire","fire"],theme:"candy"},{id:6,name:"Pinwheel Attic",subtitle:"Two winds, two clusters. Choose your side.",wind:{preset:"swirl",gather:[{x:-3.4,y:4.5},{x:3.4,y:4.5}]},wrapVertical:!0,shelves:[{x:-5,y:-2.5,w:3.8},{x:0,y:-2.5,w:3.6},{x:5,y:-2.5,w:3.8},{x:-3,y:.3,w:4.4},{x:3,y:.3,w:4.4},{x:0,y:2.9,w:8.6}],spawns:[{kind:"hopper",x:-3.2,y:3.5},{kind:"hopper",x:3.2,y:3.5},{kind:"glider",x:-3,y:.9},{kind:"glider",x:3,y:.9},{kind:"bopper",x:-5,y:-1.9},{kind:"bopper",x:5,y:-1.9},{kind:"slinger",x:0,y:-1.9}],elementalDrops:["water","lightning"],theme:"candy"},{id:7,name:"Sky Well",subtitle:"Fall into the gap and come back from the top.",wind:{preset:"sweep",gather:[{x:3.7,y:4.2}]},wrapVertical:!0,shelves:[{x:-5.4,y:-2.6,w:3.6},{x:5.4,y:-2.6,w:3.6},{x:0,y:-.6,w:5.6},{x:-4.8,y:1.6,w:4.2},{x:4.8,y:1.6,w:4.2},{x:0,y:3.3,w:4.8}],spawns:[{kind:"glider",x:0,y:3.9},{kind:"slinger",x:-4.8,y:2.2},{kind:"slinger",x:4.8,y:2.2},{kind:"hopper",x:0,y:0},{kind:"bopper",x:-5.2,y:-2},{kind:"bopper",x:5.2,y:-2},{kind:"glider",x:0,y:-4.6}],elementalDrops:["water","fire"],theme:"mint"},{id:8,name:"Prism Parlor",subtitle:"All three elements. Chain them!",wind:{preset:"swirl",gather:[{x:0,y:3.4}]},wrapVertical:!0,shelves:[{x:0,y:-3.2,w:10},{x:-5,y:-.9,w:4.2},{x:5,y:-.9,w:4.2},{x:0,y:1.1,w:6},{x:-4.8,y:3,w:4},{x:4.8,y:3,w:4}],spawns:[{kind:"slinger",x:-4.8,y:3.6},{kind:"slinger",x:4.8,y:3.6},{kind:"glider",x:0,y:1.7},{kind:"hopper",x:-5,y:-.3},{kind:"hopper",x:5,y:-.3},{kind:"bopper",x:-2.8,y:-2.6},{kind:"bopper",x:2.8,y:-2.6}],elementalDrops:["lightning","water","fire"],theme:"wood"},{id:9,name:"Grand Windbox",subtitle:"Grumpy escapees run fast. Pop them in time.",wind:{preset:"swirl",gather:[{x:0,y:4.2}]},wrapVertical:!0,shelves:[{x:-3.6,y:-2.8,w:5.4},{x:3.6,y:-2.8,w:5.4},{x:-5.2,y:-.3,w:3.8},{x:0,y:.1,w:3.6},{x:5.2,y:-.3,w:3.8},{x:-3.6,y:2.6,w:5},{x:3.6,y:2.6,w:5}],spawns:[{kind:"glider",x:-3.6,y:3.2},{kind:"glider",x:3.6,y:3.2},{kind:"hopper",x:-5.2,y:.3},{kind:"hopper",x:5.2,y:.3},{kind:"slinger",x:0,y:.7},{kind:"slinger",x:-3.6,y:-2.2},{kind:"slinger",x:3.6,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","water","lightning"],theme:"candy"},{id:10,name:"Baron Alchemist Dome",subtitle:"Zap the Baron out of the sky with element bubbles!",wind:{preset:"updraft",gather:[{x:-5.7,y:2.7},{x:5.7,y:2.7}]},wrapVertical:!1,shelves:[{x:-5.2,y:-2.9,w:4.8},{x:5.2,y:-2.9,w:4.8},{x:0,y:-1.3,w:5},{x:-6.4,y:.6,w:3},{x:6.4,y:.6,w:3}],spawns:[{kind:"bopper",x:-4.8,y:-2.3},{kind:"bopper",x:4.8,y:-2.3},{kind:"hopper",x:0,y:-.7}],elementalDrops:["lightning","fire","lightning","water"],boss:{hp:12,x:0,y:3},theme:"candy"}],et=16,ei=12,E=-5.4,st=5.4,pe=2.4,x={gravity:29,fallGravity:34,runSpeed:5.6,bootsSpeed:7.2,groundAccel:62,groundBrake:80,airAccel:42,jumpSpeed:13.2,jumpCut:.45,jumpBuffer:.1,coyote:.08,bounceSpeed:12.6,playerHalfW:.42,playerHalfH:.58,enemyHalfW:.42,enemyHalfH:.52,bubbleR:.6,trapR:.74,blowTime:.34,blowSpeed:11,candyBlowSpeed:14.5,blowCooldown:.24,candyCooldown:.15,bubbleLife:14,escapeTime:12.5,maxEmpty:14,chainGap:.052,chainReach:.2,hurtTime:.55,invulnTime:2.4,readyTime:1.2,hurryTime:50,bossRadius:1.6,bossAimTime:.5},Mt=[],St=new Set;function si(o,t){t.count=0,St.clear();for(const s of o){if(!s.alive||s.phase!=="float"||s.enemyId===0||St.has(s.id))continue;let e=0,i=0,a=-1/0;for(Mt.length=0,Mt.push(s),St.add(s.id);Mt.length;){const n=Mt.pop();n.enemyId>0&&(e++,i+=n.x),a=Math.max(a,n.y+n.r);for(const r of o)!r.alive||r.phase!=="float"||St.has(r.id)||Math.hypot(n.x-r.x,n.y-r.y)-n.r-r.r>x.chainReach||(St.add(r.id),Mt.push(r))}e>t.count&&(t.count=e,t.x=i/e,t.top=a)}return t}const ai=`
.aero { --wood: #c98d4e; --wood-dark: #8a5a30; --cream: #fff6e2; --ink: #4a2f1c; --red: #e4574a; --teal: #36b39a;
  font-family: ui-rounded, 'Baloo 2', 'Arial Rounded MT Bold', 'Trebuchet MS', 'Segoe UI', sans-serif; background: #cfe3f2; }
.aero .r5-topbar { position: absolute; left: 0; right: 0; top: 0; background: none; border: 0; backdrop-filter: none; pointer-events: none; padding: 10px 12px; }
.aero .r5-topbar > * { pointer-events: auto; }
.aero .r5-topbar .r5-chip { display: none !important; }
.aero .r5-icon-btn { background: var(--cream); color: var(--ink); border: 2px solid var(--wood-dark); border-radius: 12px; box-shadow: 0 3px 0 var(--wood-dark); font-weight: 800; }
.aero .r5-icon-btn:hover { background: #fff; border-color: var(--wood-dark); }
.aero .r5-icon-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--wood-dark); }
.aero .r5-icon-btn.is-on { background: #c9f1df; color: #14614f; border-color: #1f7d68; box-shadow: 0 3px 0 #1f7d68; }
.aero .r5-controls-hint { font-size: 13px; background: rgba(255,246,226,.86); color: var(--ink); border: 0; backdrop-filter: none; font-weight: 700; bottom: 6px; transition: opacity 1.2s; }
.aero.aero-knows .r5-controls-hint { opacity: 0; }
.aero .r5-banner-toast { background: var(--cream); color: var(--ink); border: 2px solid var(--wood-dark); box-shadow: 0 4px 0 rgba(90,55,25,.4); top: 60px; }
.aero .r5-extra-hud { display: none; }

.aero-hud { position: absolute; inset: 0; pointer-events: none; z-index: 13; color: var(--ink); }
.aero-left, .aero-right { position: absolute; top: 58px; display: flex; flex-direction: column; gap: 9px; }
.aero-left { left: 12px; width: clamp(112px, calc(var(--left) - 26px), 168px); }
.aero-right { right: 12px; align-items: flex-end; }
.aero-sign { background: var(--cream); border: 3px solid var(--wood-dark); border-radius: 14px; padding: 5px 11px 6px; box-shadow: 0 4px 0 var(--wood-dark); }
.aero-sign small { display: block; font-size: 12px; font-weight: 800; color: #a0693a; }
.aero-sign b { display: block; font-size: 23px; line-height: 1.05; font-weight: 900; font-variant-numeric: tabular-nums; }
.aero-lives { display: flex; gap: 1px; min-height: 38px; }
.aero-lives i { width: 38px; height: 38px; background: var(--face) center / contain no-repeat; margin-right: 0; }
.aero-extend { display: grid; grid-template-columns: repeat(3, 42px); gap: 4px; }
.aero-extend img { width: 42px; height: 42px; filter: grayscale(1) sepia(.32) brightness(1.06); opacity: .76; transition: filter .25s, opacity .25s; }
.aero-extend img.is-on { filter: none; opacity: 1; animation: aero-hop .5s cubic-bezier(.3,1.7,.5,1); }
@keyframes aero-hop { 0% { transform: scale(.3) rotate(-30deg); } 60% { transform: scale(1.11) rotate(5deg); } 100% { transform: none; } }
.aero-goal { background: rgba(255,246,226,.9); border-radius: 999px; padding: 3px 11px 3px 7px; font-size: 13px; font-weight: 800; display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.aero-goal i { font-style: normal; font-size: 17px; color: #c9b596; }
.aero-goal.is-on i { color: #f2a51d; }
.aero-boss { position: absolute; top: 181px; right: 12px; width: clamp(126px, calc(var(--left) - 24px), 168px);
  opacity: 0; transition: opacity .25s; background: var(--cream); border: 2px solid #6b3f7a; border-radius: 14px;
  box-shadow: 0 3px 0 #6b3f7a; padding: 5px 9px 8px; text-align: center; font-weight: 900; font-size: 14px; color: #6b3f7a; }
.aero-boss.is-on { opacity: 1; }
.aero-boss div { height: 12px; margin-top: 5px; border-radius: 7px; background: #dfcfe6; overflow: hidden; }
.aero-boss i { display: block; height: 100%; background: linear-gradient(#f0776a, #d9463c); transform-origin: left; transition: transform .25s; }
.aero-card { position: absolute; left: 12px; top: 280px; width: clamp(126px, calc(var(--left) - 24px), 168px);
  opacity: 0; background: var(--cream); border: 2px solid var(--wood-dark); border-radius: 16px;
  box-shadow: 0 4px 0 var(--wood-dark); padding: 11px; text-align: center; text-wrap: balance; }
.aero-card b { display: block; font-size: 19px; line-height: 1.1; font-weight: 900; }
.aero-card span { display: block; margin-top: 6px; font-size: 14px; line-height: 1.24; font-weight: 700; color: #794d2b; }
.aero-badge { position: absolute; left: 0; top: 0; opacity: 0; transition: opacity .1s; padding: 0 8px;
  border-radius: 999px; background: var(--cream); border: 2px solid #8a5a33; font-weight: 900; font-size: 17px; line-height: 1.25; }
.aero-badge.is-on { opacity: 1; }
.aero-badge.is-gold { background: #ffd34d; border-color: #b26a12; box-shadow: 0 0 0 2px rgba(255,226,122,.55); }
.aero-floats div { position: absolute; opacity: 0; font-weight: 900; white-space: nowrap; line-height: 1.15; -webkit-text-stroke: .16em #3b2416; paint-order: stroke fill; }

/* Keep all controls inside the side margins of a wide room. */
.aero:not(.is-tall) .r5-topbar { align-items: flex-start; }
.aero:not(.is-tall) .r5-bar-group:last-child { display: grid; grid-template-columns: 1fr 1fr; }
.aero:not(.is-tall) .r5-bar-group:last-child button:first-child { grid-column: span 2; }
.aero:not(.is-tall) .r5-bar-group:last-child button:not(:first-child) { font-size: 17px; }
.aero:not(.is-tall) .aero-right { top: 97px; }
.aero-lives { align-items: center; width: fit-content; background: #fff6e2eb; border-radius: 24px; padding: 0 8px 0 4px; gap: 3px; font-size: 17px; font-weight: bold; }
.aero-extend { width: fit-content; border-radius: 12px; padding: 4px; background: #70421ead; }
.aero-goal { box-shadow: 0 2px 0 #80502970; }
.aero-goal.is-on i { color: #ffa91d; -webkit-text-stroke: 1px #b26312; }

/* Narrow margins leave space above and below the room. */
.is-tall .aero-left { top: 55px; left: 10px; right: 10px; width: auto; flex-flow: row wrap; align-items: center; gap: 8px; }
.is-tall .aero-sign { min-width: 118px; }
.is-tall .aero-extend { grid-template-columns: repeat(6, 34px); gap: 2px; }
.is-tall .aero-extend img { width: 34px; height: 34px; }
.is-tall .aero-right { top: 119px; right: 10px; gap: 5px; }
.is-tall .aero-boss { top: 187px; right: 10%; width: 80%; display: flex; align-items: center; gap: 8px; padding: 6px 9px; }
.is-tall .aero-boss div { margin: 0; flex: 1; }
.is-tall .aero-card { top: calc(var(--floor) + 52px); left: 6%; width: 88%; }
.is-tall .aero-card b { font-size: 22px; }
@media (max-width: 900px), (max-height: 520px) {
  .aero-badge { font-size: 13px; padding: 0 6px; }
}

/* menus */
.aero .r5-modal-backdrop { background: rgba(92, 62, 40, .34); backdrop-filter: none; }
.aero .r5-modal { background: var(--cream); color: var(--ink); border: 5px solid var(--wood); border-radius: 28px; box-shadow: 0 9px 0 var(--wood-dark), 0 26px 50px rgba(70,40,15,.4); }
.aero .r5-modal h1, .aero .r5-modal h2 { letter-spacing: 0; }
.aero .r5-modal p { color: #7a573a; font-weight: 600; }
.aero .r5-eyebrow { background: #ffe2b8 !important; color: #96571d !important; border-color: #e6b778 !important; letter-spacing: .03em; text-transform: none; }
.aero .r5-stat-box { background: #fdebc9; border-color: #ecd0a0; }
.aero .r5-stat-box b { color: #d9731b; }
.aero .r5-stat-box span { color: #8a6240; font-weight: 700; }
.aero .r5-btn { border-radius: 16px; box-shadow: 0 5px 0 rgba(90,50,20,.45); }
.aero .r5-btn:active { transform: translateY(3px); box-shadow: 0 2px 0 rgba(90,50,20,.45); }
.aero .r5-btn-primary, .aero .r5-btn-ok { background: var(--teal); color: #fff; box-shadow: 0 5px 0 #1d7a67; }
.aero .r5-btn-ghost { background: #f2d6a6; color: var(--ink); border: 0; box-shadow: 0 5px 0 #cfa566; }
.aero .r5-stage-pill { background: #fff; color: var(--ink); border: 2px solid #e2c08e; border-radius: 14px; box-shadow: 0 3px 0 #e2c08e; }
.aero .r5-stage-pill small { color: #de8a12; }
.aero .r5-stage-pill.is-boss { background: #f3e2f8; border-color: #a26fb5; box-shadow: 0 3px 0 #a26fb5; }


/* Room picker and result cards */
.aero:has(.r5-modal-backdrop:not(.is-hidden)) :is(.aero-hud, .r5-controls-hint, .r5-touch-cluster) { visibility: hidden; }
.aero .r5-modal { background: linear-gradient(#fff9ed, #fff0d5); }
.aero .r5-modal h1 { display: flex; align-items: center; justify-content: center; gap: 8px;
  font-size: clamp(36px, 5vw, 48px); color: #117969; text-shadow: 0 3px #a5ded0; line-height: 1; }
.aero .r5-modal h1::before { content: ""; background: var(--face) center/contain no-repeat; width: 1.42em; height: 1.42em; }
.aero .r5-modal p { text-wrap: balance; font-size: 15px; line-height: 1.34; }
.aero .r5-stage-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 9px; }
.aero .r5-stage-pill { font-size: 18px; padding: 7px 2px; }
.aero .r5-stage-pill small { font-size: 12px; color: #a75b0c; }
.aero .r5-stage-pill.is-boss small { color: #773f88; }
.aero .r5-stat-box b { color: #ad5410; }
.aero .r5-modal:has(#r5-retry-btn) .r5-stat-box:nth-child(3) b {
  color: #cf7a0a; font-size: 22px; line-height: 1.1; }
.aero .r5-modal:has(#r5-title-actions) .r5-stage-pill:focus-visible { outline: 3px solid #127762; }
.aero .r5-stat-box span { font-size: 12px; }
.aero .r5-btn-primary, .aero .r5-btn-ok { background: #12816c; }
@media (max-width: 520px) {
  .aero .r5-modal { padding: 17px 12px 21px; }
  .aero .r5-modal h2 { font-size: 24px; text-wrap: balance; }
  .aero .r5-stage-grid { gap: 6px; row-gap: 10px; }
  .aero .r5-stage-pill small { font-size: 11px; }
  .aero .r5-stat-grid { gap: 4px; }
  .aero .r5-stat-box { padding: 8px 2px; }
  .aero .r5-stat-box b { font-size: 18px; }
  .aero .r5-btn-row .r5-btn:first-child { width: 100%; }
  .aero .r5-btn-row .r5-btn { flex-grow: 1; padding-inline: 10px; }
}
/* touch: the deck is a tray in portrait and two corner clusters beside the room in landscape */
.aero .r5-touch-deck { background: #f3d9ae; border-top: 4px solid var(--wood-dark); }
.aero .r5-tbtn { background: var(--cream); color: var(--ink); border: 3px solid var(--wood-dark); box-shadow: 0 4px 0 var(--wood-dark); }
.aero .r5-tbtn.is-active { background: #ffe08a; color: var(--ink); border-color: var(--wood-dark); }
.aero .r5-tbtn-lg { width: 70px; height: 66px; font-size: 24px; }
.aero .r5-tbtn-act { min-width: 74px; height: 66px; border-radius: 33px; }
.aero .r5-tbtn-a { background: #8fd8f4; }
.aero .r5-tbtn-j { background: #9be0bd; }
@media (max-height: 520px) and (orientation: landscape) {
  .aero .r5-touch-deck { position: absolute; left: 0; right: 0; bottom: 0; background: none; border: 0; pointer-events: none; padding: 0 10px 12px; align-items: flex-end; }
  .aero .r5-touch-cluster { pointer-events: auto; }
  .aero .r5-tbtn-lg { width: 62px; height: 60px; }
  .aero .r5-touch-actions { flex-direction: column-reverse; gap: 10px; }
  .aero .r5-tbtn-act { min-width: 82px; height: 58px; }
  .aero .r5-topbar { padding: 6px 8px; }
  .aero .r5-icon-btn { height: 30px; min-width: 30px; padding: 0 7px; font-size: 12px; }
  .aero-left, .aero-right { top: 44px; gap: 5px; }
  .aero-sign { padding: 2px 8px 3px; border-width: 2px; }
  .aero-sign b { font-size: 18px; }
  .aero-lives { min-height: 26px; } .aero-lives i { width: 26px; height: 26px; }
  .aero-extend { grid-template-columns: repeat(6, 22px); gap: 1px; } .aero-extend img { width: 22px; height: 22px; }
  .aero:not(.is-tall) .aero-right { top: 85px; }
  .aero-boss { top: 153px; padding: 4px 7px 6px; }
  .aero-goal { font-size: 13px; padding: 2px 8px 2px 5px; }
  .aero-card { top: 162px; padding: 8px; }
  .aero-card b { font-size: 16px; }
  .aero-card span { font-size: 13px; }
  .aero .r5-modal-backdrop { padding: 8px; }
  .aero .r5-modal { padding: 10px 16px 14px; border-width: 3px; max-height: calc(100% - 10px); }
  .aero .r5-modal p { margin: 5px 0 8px; font-size: 14px; }
  .aero .r5-modal:has(h1) .r5-eyebrow { display: none; }
  .aero .r5-modal h1 { margin: 0; font-size: 32px; }
  .aero .r5-stat-grid { margin: 7px 0; }
  .aero .r5-stat-box { padding: 4px; }
  .aero .r5-stage-grid { margin: 8px 0; }
  .aero .r5-stage-pill { padding: 4px 2px; font-size: 16px; }
}
`,Tt=14;class ii{constructor(t,s){this.shell=t,this.view=s;const e=document.createElement("style");e.textContent=ai,document.head.appendChild(e),t.appEl.classList.add("aero"),this.root.className="aero-hud",this.root.innerHTML=`
      <div class="aero-left">
        <div class="aero-sign"><small class="aero-room"></small><b class="aero-score">0</b></div>
        <div class="aero-lives" aria-label="Lives"></div>
        <div class="aero-extend" aria-label="Letters"></div>
      </div>
      <div class="aero-right">
        <div class="aero-goal" data-goal="chain"><i>★</i><span></span></div>
        <div class="aero-goal" data-goal="safe"><i>★</i><span>No bumps</span></div>
      </div>
      <div class="aero-boss"><span>BARON</span><div><i></i></div></div>
      <div class="aero-badge"></div>
      <div class="aero-card"><b></b><span></span></div>
      <div class="aero-floats"></div>`,t.stageWrap.insertBefore(this.root,t.stageWrap.querySelector(".r5-modal-backdrop"));const i=l=>this.root.querySelector(l);this.lives=i(".aero-lives"),this.score=i(".aero-score"),this.room=i(".aero-room"),this.goalChain=i("[data-goal=chain]"),this.goalSafe=i("[data-goal=safe]"),this.boss=i(".aero-boss"),this.bossFill=i(".aero-boss i"),this.card=i(".aero-card"),this.badge=i(".aero-badge");const a=s.portrait("hero.show",96,.75);t.appEl.style.setProperty("--face",`url(${a})`);const n=i(".aero-extend");for(let l=0;l<6;l++){const c=document.createElement("img");c.src=s.portrait(`loot.letter_${l}`,112,Math.PI/2-.3),c.alt="EXTEND"[l],n.append(c),this.letters.push(c)}const r=i(".aero-floats");for(let l=0;l<Tt;l++){const c=document.createElement("div");r.append(c),this.floats.push(c)}}root=document.createElement("div");lives;score;room;letters=[];goalChain;goalSafe;boss;bossFill;card;badge;cluster={count:0,x:0,top:0};badgeX=0;badgeY=0;sampleIn=0;bossX=0;bossY=0;point={x:0,y:0};active=Array.from({length:Tt},()=>({x:0,y:0,w:0,h:0,until:0}));floats=[];next=1;shown=0;seen={};update(t,s){const e=this.seen,i=this.view.cam.rect;e.knows!==t.time>9&&this.shell.appEl.classList.toggle("aero-knows",e.knows=t.time>9),(e.width!==i.width||e.height!==i.height)&&(e.width=i.width,e.height=i.height,this.root.style.setProperty("--left",Math.max(0,i.left)+"px"),this.root.style.setProperty("--floor",i.bottom+"px"),this.shell.appEl.classList.toggle("is-tall",i.left<110)),e.room!==t.stage.id&&(e.room=t.stage.id,this.room.textContent="Room "+t.stage.id),this.shown>t.score&&(this.shown=t.score),this.shown+=Math.ceil((t.score-this.shown)*Math.min(1,s*9)),this.shown!==e.score&&(e.score=this.shown,this.score.textContent=this.shown.toLocaleString("en-US"));const a=t.player.lives;e.lives!==a&&(e.lives=a,this.lives.innerHTML=a>4?"<i></i> × "+a:"<i></i>".repeat(Math.max(0,a)));for(let d=0;d<6;d++)e[d]!==t.extendMask[d]&&this.letters[d].classList.toggle("is-on",e[d]=t.extendMask[d]);const n=Fe(t.stage),r=Math.min(n,t.bestChain);e.chain!==r*10+n&&(e.chain=r*10+n,this.goalChain.querySelector("span").textContent=`Chain ${r}/${n}`,this.goalChain.classList.toggle("is-on",r>=n)),this.showBadge(t,s,n),e.safe!==(t.livesLost===0)&&this.goalSafe.classList.toggle("is-on",e.safe=t.livesLost===0);const l=t.boss;l&&(this.bossX=l.x,this.bossY=l.y);const c=l?.alive?l.hp:-1;c!==e.hp&&(e.hp=c,this.boss.classList.toggle("is-on",c>=0),l&&(this.bossFill.style.transform=`scaleX(${Math.max(0,c/l.maxHp)})`)),l&&e.phase!==l.phase&&(e.phase=l.phase,this.boss.querySelector("span").textContent="Baron · Phase "+l.phase,this.boss.animate([{scale:1.07,background:"#ffe180"},{scale:1}],{duration:480}))}showBadge(t,s,e){const i=this.cluster;this.sampleIn-=s,this.sampleIn<=0&&(si(t.bubbles,i),this.sampleIn=.06);const a=i.count>=2&&t.gameState==="playing"?i.count:0,n=!this.seen.badge;if(a!==this.seen.badge&&(this.seen.badge=a,this.badge.classList.toggle("is-on",!!a),a&&(this.badge.textContent="×"+a,this.badge.classList.toggle("is-gold",a>=e),this.badge.animate([{scale:1.14},{scale:1}],{duration:200}))),!a)return;const r=Math.hypot(i.x-this.badgeX,i.top-this.badgeY)>.8,l=n||r?1:1-Math.exp(-s*12);this.badgeX+=(i.x-this.badgeX)*l,this.badgeY+=(i.top-this.badgeY)*l;const c=this.view.project(this.badgeX,this.badgeY,this.point),d=Math.round(Math.max(24,Math.min(this.view.cam.rect.width-24,c.x))),h=Math.round(Math.max(3,c.y-(this.view.cam.rect.unit<40?25:34)));(d!==this.seen.x||h!==this.seen.y)&&(this.seen.x=d,this.seen.y=h,this.badge.style.translate=`calc(${d}px - 50%) ${h}px`)}stageCard(t){this.sampleIn=0,this.seen.badge=void 0,this.shown=t.score;for(let s=0;s<Tt;s++){this.active[s].until=0;for(const e of this.floats[s].getAnimations())e.cancel()}this.card.querySelector("b").textContent=t.stage.name,this.card.querySelector("span").textContent=t.stage.subtitle;for(const s of this.card.getAnimations())s.cancel();this.card.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none",offset:.08},{opacity:1,transform:"none",offset:.87},{opacity:0,transform:"translateY(-8px)"}],{duration:3100,easing:"ease-out"})}float(t,s,e,i,a){const n=e.startsWith("CHAIN"),r=n||/^[0-9]/.test(e),l=r?0:this.next;r||(this.next=1+this.next%(Tt-1));const c=this.floats[l],d=this.view.cam.rect,h=this.view.project(t,s,this.point),p=Math.max(15,Math.round(a*Math.min(1,d.unit/48)));c.textContent=e,c.style.fontSize=p+"px",c.style.color=n?"#ffe367":i;for(const v of c.getAnimations())v.cancel();const u=performance.now(),f=c.offsetWidth*.56+5,m=p*.75,g=Math.max(0,Math.min(d.left,d.width/2-f));let b=Math.max(g+f,Math.min(d.width-g-f,h.x));const k=Math.max(0,d.top-22)+m+p,y=Math.max(k,Math.min(d.bottom-m,h.y-p*.85));if(typeof this.seen.hp=="number"&&this.seen.hp>=0){const v=this.view.project(this.bossX,this.bossY,this.point),z=2.45*d.unit+f;Math.abs(b-v.x)<z&&Math.abs(y-v.y)<3*d.unit+m&&(b=v.x<d.width/2?Math.min(d.width-g-f,v.x+z):Math.max(g+f,v.x-z))}let w=y;for(let v=0;v<7;v++){let z=!1;for(let B=0;B<Tt;B++){const I=this.active[B];if(l!==B&&u<I.until&&Math.abs(I.x-b)<I.w+f&&Math.abs(I.y-w)<I.h+m){z=!0;break}}if(!z)break;const A=(1+(v>>1))*(m*2+3);w=v%2===0?y-A:y+A,(w<k||w>d.bottom-m)&&(w=y)}Object.assign(this.active[l],{x:b,y:w,w:f,h:m,until:u+600}),c.style.left=b+"px",c.style.top=w+"px",c.animate([{opacity:.75,transform:"translate(-50%,-50%) scale(.84)"},{opacity:1,transform:"translate(-50%,-62%) scale(1.1)",offset:.14},{opacity:1,transform:"translate(-50%,-100%)",offset:.7},{opacity:0,transform:"translate(-50%,-126%)"}],{duration:n?1100:820,easing:"ease-out"})}}const us=new URLSearchParams(globalThis.location?.search??""),ms=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,xs=(o,t)=>us.has(o)?us.get(o)!=="0":t,oi=[-.45,1,.75],$={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},ni=1511695,tt={touch:ms,lite:xs("lite",ms),shadows:xs("shadow",!0)},ri={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},li={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},ci={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function hi(o){const t=new DataView(o);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const s=t.getUint32(12,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(o,20,s))),i=20+s+8,a=r=>{const l=e.accessors[r],c=e.bufferViews[l.bufferView],d=ri[l.componentType],h=c.byteStride?c.byteStride/d.BYTES_PER_ELEMENT:li[l.type];return{array:new d(o,i+(c.byteOffset??0)+(l.byteOffset??0),l.count*h),size:h,normalized:!!l.normalized}},n={};for(const r of e.nodes){const l=e.meshes[r.mesh],{attributes:c,indices:d}=l.primitives[0],h=new ha,p=a(c.POSITION),u=r.scale?.[0]??1,f=new Float32Array(p.array.length/p.size*3);for(let m=0,g=0;m<p.array.length;m+=p.size,g+=3)f[g]=p.array[m]*u,f[g+1]=p.array[m+1]*u,f[g+2]=p.array[m+2]*u;h.setAttribute("position",new ye(f,3));for(const[m,g]of Object.entries(ci)){const b=a(c[m]);h.setAttribute(g,new ye(b.array,b.size,b.normalized))}h.setIndex(new ye(a(d).array,1)),h.userData=l.extras??{},h.computeBoundingSphere(),n[l.name]=h}return n}const di=()=>location.pathname.includes("/games/")?"../models/":"./models/";class pi extends Map{get(t){const s=super.get(t);if(!s)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return s}}async function fi(o,t){const s=new pi;return await Promise.all(t.map(async e=>{const i=async n=>{const r=await fetch(`${di()}${o}/${e}${n}.glb`),l=r.headers.get("content-type")??"";return r.ok&&!l.includes("text/html")?r.arrayBuffer():null},a=tt.lite&&await i(".lite")||await i("");if(!a)throw new Error(`models/${o}/${e}.glb is missing: run node art/build.mjs ${o} ${e}`);for(const[n,r]of Object.entries(hi(a))){if(s.has(n))throw new Error(`two models are called ${n}`);s.set(n,r)}})),s}ls.tonemapping_pars_fragment=ls.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = max(vec3(0.0), mix(vec3(l), color, 0.98));
    color *= mix(vec3(1.0, 0.98, 1.03), vec3(1.0), smoothstep(0.02, 0.45, l));
    float p = max(color.r, max(color.g, color.b));
    if (p > 0.7) {
      float n = 0.7 + 0.3 * (1.0 - exp(-(p - 0.7) / 0.3));
      color *= n / p;
      color = mix(color, vec3(n), 1.0 - 1.0 / (0.25 * (p - n) + 1.0));
    }
    return color;
  }`);const lt=tt.touch?4:8,ft=o=>new _t(o),j={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new F(...oi).normalize()},uSunColor:{value:ft($.sun).multiplyScalar($.sunPower)},uSky:{value:ft($.sky).multiplyScalar($.skyPower)},uBounce:{value:ft($.bounce).multiplyScalar($.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:ft(3818070)},uMirrorMid:{value:ft(15986922)},uMirrorHigh:{value:ft(6262736)},uPoolPos:{value:Array.from({length:lt},()=>new da(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:lt},()=>new F)}};function ui({sun:o=$.sun,sunPower:t=$.sunPower,sky:s=$.sky,skyPower:e=$.skyPower,bounce:i=$.bounce,bouncePower:a=$.bouncePower,dir:n,mirror:r}={}){n&&j.uSunDir.value.set(...n).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,c)=>j[l].value.set(r[c])),j.uSunColor.value.set(o).multiplyScalar(t),j.uSky.value.set(s).multiplyScalar(e),j.uBounce.value.set(i).multiplyScalar(a)}function mi(o,t){j.uInkWidth.value=o*t}function xi(o){o.toneMapping=_a,o.toneMappingExposure=1,o.shadowMap.enabled=tt.shadows,o.shadowMap.type=Ra,o.info.autoReset=!1}const xe=`
  uniform float uTime;
  uniform sampler2D uNoise;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSky;
  uniform vec3 uBounce;
  uniform float uCloud;
  uniform vec3 uMirrorLow;
  uniform vec3 uMirrorMid;
  uniform vec3 uMirrorHigh;
  uniform vec4 uPoolPos[${lt}];
  uniform vec3 uPoolCol[${lt}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${lt}; i++) {
      vec3 d = uPoolPos[i].xyz - p;
      float q = dot(d, d);
      float fall = max(0.0, 1.0 - q * uPoolPos[i].w);
      sum += uPoolCol[i] * fall * fall * (0.3 + 0.7 * max(0.0, dot(n, d) * inversesqrt(q + 1.0)));
    }
    return sum;
  }

  float cloudShade(vec2 xz) {
    float c = texture2D(uNoise, xz / 2600.0 + vec2(uTime * 0.006, uTime * 0.004)).r;
    return 1.0 - uCloud * smoothstep(0.50, 0.70, c);
  }

  vec3 ambient(vec3 n) {
    return mix(uBounce, uSky, n.y * 0.5 + 0.5);
  }

  /** What polished metal sees: floor, bright horizon, sky (setLight mirror). */
  vec3 skyMirror(vec3 r) {
    vec3 c = mix(uMirrorLow, uMirrorMid, smoothstep(-0.30, 0.10, r.y));
    return mix(c, uMirrorHigh, smoothstep(0.10, 0.80, r.y));
  }
`,ya=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,va=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  /** 1 in the sun, 0 in shadow. Bilinear 2x2 compare, 4 reads; desktop adds a second ring. */
  float sunShadow() {
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      c.z += directionalLightShadows[0].shadowBias;
      vec2 size = directionalLightShadows[0].shadowMapSize;
      vec2 t = c.xy * size - 0.5;
      vec2 f = fract(t);
      vec2 o = (floor(t) + 0.5) / size;
      vec2 e = 1.0 / size;
      #define S(x, y) step(c.z, unpackRGBAToDepth(texture2D(directionalShadowMap[0], o + e * vec2(x, y))))
      ${tt.touch?`
      return mix(mix(S(0.0, 0.0), S(1.0, 0.0), f.x), mix(S(0.0, 1.0), S(1.0, 1.0), f.x), f.y);`:`
      vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x);
      vec4 wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
      float sum = 0.0;
      sum += wy.x * dot(wx, vec4(S(-1.0, -1.0), S(0.0, -1.0), S(1.0, -1.0), S(2.0, -1.0)));
      sum += wy.y * dot(wx, vec4(S(-1.0, 0.0), S(0.0, 0.0), S(1.0, 0.0), S(2.0, 0.0)));
      sum += wy.z * dot(wx, vec4(S(-1.0, 1.0), S(0.0, 1.0), S(1.0, 1.0), S(2.0, 1.0)));
      sum += wy.w * dot(wx, vec4(S(-1.0, 2.0), S(0.0, 2.0), S(1.0, 2.0), S(2.0, 2.0)));
      return sum / 9.0;`}
      #undef S
    #else
      return 1.0;
    #endif
  }
`;function wa({uniforms:o={},...t}){return new jt({lights:!0,uniforms:{...Ha.clone(Oa.lights),...j,...o},...t})}class gi{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,s,e,i,{power:a=2,radius:n=4,life:r=.25,delay:l=0,rise:c=.02,flicker:d=0}={}){this.flashes.push({x:t,y:s,z:e,color:i,power:a,radius:n,life:r,born:this.now+l,rise:c,flicker:d}),this.flashes.length>64&&this.flashes.shift()}hold(t,s,e,i,a,n){this.held.push({x:t,y:s,z:e,color:i,level:a,radius:n})}frame(t,s){this.now=t,this.flashes=this.flashes.filter(a=>t-a.born<a.life);const e=this.held;for(const a of this.flashes){const n=t-a.born;if(n<0)continue;const r=n/a.life,l=a.flicker?1-a.flicker*(.5+.5*Math.sin(n*71+a.x)):1;e.push({x:a.x,y:a.y,z:a.z,color:a.color,radius:a.radius,level:a.power*Math.min(1,n/a.rise+.35)*(1-r)*(1-r)*l})}const i=a=>a.level*a.radius/(this.nearby+Math.hypot(a.x-s.x,a.z-s.z));e.length>lt&&e.sort((a,n)=>i(n)-i(a));for(let a=0;a<lt;a++){const n=e[a],r=j.uPoolPos.value[a],l=j.uPoolCol.value[a];n?(r.set(n.x,n.y,n.z,1/(n.radius*n.radius)),l.set(n.color[0]*n.level,n.color[1]*n.level,n.color[2]*n.level)):l.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const Et={LEG_L:1,LEG_R:2,ARM_L:3,ARM_R:4},bi=6.5,es=`
  attribute vec4 aMat;
  attribute vec4 aPivot;
  #ifdef USE_INSTANCING
    attribute vec4 iAnim; // phase, stride 0..1, recoil -1..1, flash 0..1 (heat of the cracks when char > 0)
    attribute vec4 iMore; // spin, steer, char 0..1, open 0..1
    #define PLACE m[3].xz
  #else
    #define PLACE position.xz
    const vec4 iAnim = vec4(0.0);
    const vec4 iMore = vec4(0.0);
  #endif

  vec2 turn(vec2 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }

  void animatePart(inout vec3 p, inout vec3 n, float time, vec2 place) {
    if (iMore.z > 0.0) { // plates buckled by the blast, differently for every wreck
      vec3 w = sin(p.yzx * vec3(0.27, 0.19, 0.23) + place.xyx * 0.37) + 0.5 * sin(p.zxy * vec3(0.51, 0.63, 0.47) + place.yxy * 0.21);
      p += w * 1.5 * iMore.z * smoothstep(1.0, 9.0, p.y);
      n = normalize(n + w.zxy * 0.28 * iMore.z);
    }
    float part = floor(aMat.x * 255.0 + 0.5);
    vec3 o = aPivot.xyz / 64.0;
    float rate = aPivot.w / 256.0;
    vec3 q = p - o;
    float stride = iAnim.y;
    if (part < 0.5) {
      // torso: see below
    } else if (part < 4.5) {
      float side = part == 1.0 || part == 4.0 ? 0.0 : 3.14159;
      float a = sin(iAnim.x + side) * 0.9 * stride * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
      if (part < 2.5) {
        p.y += max(0.0, cos(iAnim.x + side)) * 3.2 * stride;
        return;
      }
    } else if (part < 5.5) {
      p.x -= max(0.0, iAnim.z * sign(rate)) * abs(rate);
    } else if (part < 6.5) {
      float w = max(0.0, q.y) * 0.05 * rate;
      p.x += sin(time * 1.7 + place.y * 0.021 + place.x * 0.013 + q.y * 0.03) * w;
      p.z += cos(time * 1.3 + place.x * 0.017) * w * 0.6;
      return;
    } else if (part < 7.5 || part == 12.0) {
      float a = -iAnim.x * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      if (part == 12.0) {
        q.xz = turn(q.xz, iMore.y);
        n.xz = turn(n.xz, iMore.y);
      }
      p = o + q;
    } else if (part == 9.0) {
      float a = time * rate + iMore.x;
      q.xz = turn(q.xz, a);
      n.xz = turn(n.xz, a);
      p = o + q;
    } else if (part == 10.0) {
      float a = iMore.x * rate;
      q.yz = turn(q.yz, a);
      n.yz = turn(n.yz, a);
      p = o + q;
      p.x -= abs(iAnim.z) * 3.0;
    } else if (part == 13.0) {
      float a = iMore.w * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
    }
    if (stride > 0.0) { // running: bob, lean into it, twist the shoulders
      float twist = sin(iAnim.x) * 0.13 * stride;
      p.xz = turn(p.xz, twist);
      n.xz = turn(n.xz, twist);
      p.x += (p.y - 12.0) * 0.12 * stride;
      p.y += abs(cos(iAnim.x)) * 1.7 * stride;
    }
  }
`,yi=`
  ${ya}
  ${xe}
  ${es}
  attribute vec4 aColor;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;  // ao, gloss, metal, glow
  varying vec4 vFx;   // flash, char, tread coordinate, cloud shade
  varying vec3 vPool;
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec3 p = position;
    vec3 n = normal;
    animatePart(p, n, uTime, PLACE);
    vec4 world = m * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormalW = mat3(m) * n / length(m[0].xyz);
    vObj = position;
    vColor = aColor.rgb;
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor;
    #endif
    float part = floor(aMat.x * 255.0 + 0.5);
    float glow = aMat.w;
    if (part == 11.0) glow *= step(0.45, fract(uTime * aPivot.w / 256.0 + m[3].x * 0.013));
    if (part == 14.0) {
      float at = aPivot.w / 256.0;
      glow *= 1.6 * (at < 0.97 ? smoothstep(at, at + 0.05, iMore.w) : iMore.w * iMore.w);
    }
    vMat = vec4(aColor.a, aMat.y, aMat.z, glow);
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${bi.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,vi=`
  ${va}
  ${xe}
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;
  varying vec4 vFx;
  varying vec3 vPool;
  void main() {
    // Bevel corners carry the normals of the flat faces they join, so the interpolated normal is
    // shorter than 1 exactly on rounded edges. That is where paint wears off.
    float len2 = dot(vNormalW, vNormalW);
    vec3 n = vNormalW * inversesqrt(len2);
    float edge = smoothstep(0.08, 0.40, 1.0 - len2);
    vec3 v = normalize(cameraPosition - vWorld);
    float gloss = vMat.y;
    float metal = vMat.z;

    vec4 noise = texture2D(uNoise, vObj.xz * 0.017 + vObj.y * vec2(0.011, 0.007));
    vec3 albedo = vColor * (0.80 + 0.40 * noise.r) * (0.92 + 0.16 * noise.g);
    albedo = mix(albedo, albedo * 1.7 + 0.035, edge * (0.35 + 0.65 * noise.g) * (0.35 + gloss));

    if (vFx.z > -9000.0) { // track links
      float t = fract(vFx.z);
      float w = fwidth(vFx.z) * 0.8 + 0.06;
      float link = smoothstep(0.0, w, t) * smoothstep(0.72, 0.72 - w, t);
      albedo *= mix(0.28, 1.0, link) * (1.0 + 0.9 * smoothstep(0.3 + w, 0.02, t) * link);
      gloss *= link;
    }

    // Burnt things use the flash channel as heat: glowing cracks that cool down.
    float burnt = vFx.y;
    float hot = 0.0;
    if (burnt > 0.0) {
      vec4 fine = texture2D(uNoise, vObj.xz * 0.031 + vObj.y * vec2(0.023, 0.041));
      float soot = smoothstep(0.0, 0.35, burnt * 1.5 - noise.b * 0.6);
      albedo = mix(albedo, vec3(0.030, 0.024, 0.021) * (0.5 + fine.g), soot * 0.92);
      gloss *= 1.0 - soot * 0.8;
      metal *= 1.0 - soot;
      hot = smoothstep(0.11, 0.0, fine.a) * smoothstep(0.66, 0.92, noise.b * 0.6 + noise.r * 0.5 + vFx.x * 0.12) * vFx.x;
    }

    float ndl = dot(n, uSunDir);
    float sun = clamp(ndl * 1.06 + 0.04, 0.0, 1.0) * vFx.w;
    if (sun > 0.0) sun *= sunShadow();
    float ao = vMat.x * mix(0.62, 1.0, smoothstep(0.0, 16.0, vObj.y));
    vec3 fill = ambient(n) * ao + vPool * (0.4 + 0.6 * ao);
    vec3 lit = albedo * (1.0 - metal * 0.55) * (uSunColor * sun + fill);

    vec3 h = normalize(uSunDir + v);
    float power = mix(10.0, 110.0, gloss * gloss);
    float spec = pow(max(dot(n, h), 0.0), power) * (0.25 + gloss * gloss * 3.2) * sun * gloss;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 tint = mix(vec3(0.05), albedo * 1.5 + 0.02, metal);
    vec3 mirror = skyMirror(reflect(-v, n)) * (tint + fresnel * 0.35 * gloss) * gloss * (0.35 + 0.65 * ao);
    lit += mirror * (0.45 + 0.55 * sun) * 0.72 + uSunColor * spec * mix(vec3(0.55), tint * 1.4 + 0.12, metal);
    lit += albedo * fresnel * uSky * 0.7 * ao;

    lit += vColor * vMat.w * 1.9 * (1.0 - burnt);
    lit += vec3(1.7, 0.36, 0.03) * hot;
    if (burnt == 0.0) lit += (lit * 0.9 + vec3(0.34, 0.30, 0.22)) * vFx.x; // struck: brighter, but the shapes stay readable
    gl_FragColor = vec4(lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function wi(o={}){return wa({vertexShader:yi,fragmentShader:vi,...o})}function ki({color:o=ni,width:t=1,...s}={}){return new jt({...s,side:Ge,shadowSide:Ge,uniforms:{...j,uInk:{value:new _t(o)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${es}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = aSmooth.xyz;
        animatePart(p, n, uTime, PLACE);
        vTone = aColor.rgb;
        vec4 world = m * vec4(p, 1.0);
        vec3 push = normalize(mat3(m) * n) * uWidth * uInkWidth * aSmooth.w;
        push.y = max(push.y, -0.4 * max(0.0, p.y) * length(m[1].xyz)); // never below the feet, where it would flicker
        world.xyz += push;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 uInk;
      varying vec3 vTone;
      void main() {
        gl_FragColor = vec4(uInk + vTone * 0.05, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}let gs=null;function Mi(){return gs??=new jt({side:Ge,uniforms:{uTime:j.uTime},vertexShader:`
      uniform float uTime;
      ${es}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = vec3(0.0, 1.0, 0.0);
        animatePart(p, n, uTime, PLACE);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
      }`,fragmentShader:`
      #include <packing>
      void main() {
        gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
      }`}),gs}function ka(o,t=0,s=1/0){const e=new ha;for(const[i,a]of Object.entries(o.attributes))e.setAttribute(i,a);return e.setIndex(o.index),e.boundingSphere=o.boundingSphere,e.userData=o.userData,e.setDrawRange(t,s),e}const Si=o=>ka(o,o.userData.skip??0),Ti=o=>ka(o,0,o.userData.inkCount??1/0),bs=Object.freeze({});class vt{constructor(t,s,e,{cap:i=48,outline:a=null,shadow:n=!0,order:r=0}={}){const l=Si(s);this.cap=i,this.count=0;const c=h=>new ts(new Float32Array(i*h),h).setUsage(he);this.anim=c(4),this.more=c(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new Ue(l,e,i),this.mesh.instanceMatrix.setUsage(he),this.mesh.instanceColor=c(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let d=this.mesh;a&&(d=new Ue(Ti(l),a,i),d.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(d)),d.customDepthMaterial=Mi(),d.castShadow=n;for(const h of this.meshes)h.frustumCulled=!1,h.visible=!1,h.matrixAutoUpdate=!1,h.renderOrder=r,t.add(h)}begin(){this.count=0}add(t,s,e,i,a=bs){if(this.count>=this.cap)return;const{tilt:n=0,roll:r=0}=a,l=a.scale??1,c=a.sx??l,d=a.sy??l,h=this.mesh.instanceMatrix.array,p=this.count*16,u=Math.cos(i),f=Math.sin(i),m=Math.cos(n),g=Math.sin(n),b=Math.cos(r),k=Math.sin(r),y=-u*g,w=-f*g;h[p]=u*m*c,h[p+1]=g*c,h[p+2]=f*m*c,h[p+3]=0,h[p+4]=(y*b-f*k)*d,h[p+5]=m*b*d,h[p+6]=(w*b+u*k)*d,h[p+7]=0,h[p+8]=(-f*b-y*k)*l,h[p+9]=-m*k*l,h[p+10]=(u*b-w*k)*l,h[p+11]=0,h[p+12]=t,h[p+13]=s,h[p+14]=e,h[p+15]=1,this.fill(a)}addTurned(t,s,e,i,a=bs){if(this.count>=this.cap)return;const{scale:n=1}=a,r=this.mesh.instanceMatrix.array,l=this.count*16,{x:c,y:d,z:h,w:p}=i;r[l]=(1-2*(d*d+h*h))*n,r[l+1]=2*(c*d+h*p)*n,r[l+2]=2*(c*h-d*p)*n,r[l+3]=0,r[l+4]=2*(c*d-h*p)*n,r[l+5]=(1-2*(c*c+h*h))*n,r[l+6]=2*(d*h+c*p)*n,r[l+7]=0,r[l+8]=2*(c*h+d*p)*n,r[l+9]=2*(d*h-c*p)*n,r[l+10]=(1-2*(c*c+d*d))*n,r[l+11]=0,r[l+12]=t,r[l+13]=s,r[l+14]=e,r[l+15]=1,this.fill(a)}fill({phase:t=0,stride:s=0,recoil:e=0,flash:i=0,spin:a=0,steer:n=0,char:r=0,open:l=0,tint:c=null}){const d=this.count++,h=this.anim.array;h[d*4]=t,h[d*4+1]=s,h[d*4+2]=e,h[d*4+3]=i;const p=this.more.array;p[d*4]=a,p[d*4+1]=n,p[d*4+2]=r,p[d*4+3]=l;const u=this.mesh.instanceColor.array;u[d*3]=c?c[0]:1,u[d*3+1]=c?c[1]:1,u[d*3+2]=c?c[2]:1}end(){const t=this.count;for(const s of this.meshes)s.count=t,s.visible=t>0;t&&($t(this.mesh.instanceMatrix,t),$t(this.mesh.instanceColor,t),$t(this.anim,t),$t(this.more,t))}}function $t(o,t){const s=o.live??={start:0,count:0};s.count=t*o.itemSize,o.clearUpdateRanges(),o.updateRanges.push(s),o.needsUpdate=!0}function De(o,t,s){let e=Math.imul(o,374761393)^Math.imul(t,668265263)^Math.imul(s,2147483647);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Wt(o,t,s,e,i){const a=o/t,n=new Float32Array(t*t),r=new Float32Array(t*t);for(let l=0;l<n.length;l++){const c=De(l%t,Math.floor(l/t),s)*Math.PI*2;n[l]=Math.cos(c),r[l]=Math.sin(c)}for(let l=0;l<o;l++){const c=l/a,d=Math.floor(c),h=c-d,p=h*h*h*(h*(h*6-15)+10),u=d%t*t,f=(d+1)%t*t;for(let m=0;m<o;m++){const g=m/a,b=Math.floor(g),k=g-b,y=k*k*k*(k*(k*6-15)+10),w=b%t,v=(b+1)%t,z=n[u+w]*k+r[u+w]*h,A=n[u+v]*(k-1)+r[u+v]*h,B=n[f+w]*k+r[f+w]*(h-1),I=n[f+v]*(k-1)+r[f+v]*(h-1);e[l*o+m]+=i*(z+(A-z)*y+(B+(I-B)*y-z-(A-z)*y)*p)}}}function ys(o,t,s,e,i){const a=o/t;for(let n=0;n<o;n++){const r=n/a,l=Math.floor(r);for(let c=0;c<o;c++){const d=c/a,h=Math.floor(d);let p=9,u=9;for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){const g=(h+m+t)%t,b=(l+f+t)%t,k=h+m+De(g,b,s)-d,y=l+f+De(g,b,s+1)-r,w=k*k+y*y;w<p?(u=p,p=w):w<u&&(u=w)}e[n*o+c]=i?Math.sqrt(u)-Math.sqrt(p):-Math.sqrt(p)}}}function Vt(o,t,s){let e=1/0,i=-1/0;for(const a of o)a<e&&(e=a),a>i&&(i=a);for(let a=0;a<o.length;a++)t[a*4+s]=Math.round((o[a]-e)/(i-e)*255)}function Ei(o=256,t=7){const s=new Uint8Array(o*o*4),e=()=>new Float32Array(o*o),i=e();[4,8,16,32,64].forEach((c,d)=>Wt(o,c,t+d,i,.55**d)),Vt(i,s,0);const a=e();Wt(o,32,t+11,a,.7),Wt(o,64,t+12,a,.8),Wt(o,128,t+13,a,1),Vt(a,s,1);const n=e();ys(o,8,t+21,n,!1),Vt(n,s,2);const r=e();ys(o,7,t+31,r,!0),Vt(r,s,3);const l=new ja(s,o,o);return l.wrapS=l.wrapT=Ga,l.magFilter=Ua,l.minFilter=pa,l.generateMipmaps=!0,l.needsUpdate=!0,l}const C=(o,t=0,s=1)=>Math.max(t,Math.min(s,o)),R=(o,t,s,e)=>t+(o-t)*Math.exp(-s*e);function H(o){const t=C(o);return t*t*(3-2*t)}class Ne{x=0;v=0;step(t,s=21,e=11){const i=Math.exp(-e*t),a=Math.cos(s*t),n=Math.sin(s*t)/s,r=this.x;this.x=i*(r*a+(this.v+e*r)*n),this.v=i*(this.v*a-(e*this.v+(s*s+e*e)*r)*n)}}const qe="animatePart(p, n, uTime, PLACE);",Ai=`
  float joint = floor(aMat.x * 255.0 + 0.5);
  bool paw = joint == ${Et.LEG_L}.0 || joint == ${Et.LEG_R}.0;
  float travel = iMore.y - 2.0;
  vec2 pivot = aPivot.xy / 64.0;
  if (paw && travel >= 0.0) {
    // Phase pi is left midstance. During stance d(local x)/d(distance)
    // is -1 after projection. Ease the return stroke only while airborne.
    float u = fract(iAnim.x / 6.2831853 + (joint == ${Et.LEG_L}.0 ? 0.5 : 0.0));
    float swing = clamp((u - 0.12) / 0.76, 0.0, 1.0);
    float lift = sin(3.14159265 * swing);
    float bend = 1.0 - smoothstep(pivot.y * 0.18, pivot.y * 1.24, p.y);
    p.x += (smoothstep(0.12, 0.88, u) - u) * travel * bend;
    p.y += lift * lift * min(3.65, travel * 0.11) * (0.45 + 0.55 * bend);
  } else {
    // Wing parts share ARM tags, with much smaller rates than the hands.
    bool arm = joint == ${Et.ARM_L}.0 || joint == ${Et.ARM_R}.0;
    if (paw || (arm && abs(aPivot.w) > 128.0)) {
      float angle = paw ? iMore.y : iMore.w;
      p.xy = pivot + turn(p.xy - pivot, angle);
      n.xy = turn(n.xy, angle);
    }
    ${qe}
  }`;class zi{materials=new Map;variant(t){const s=this.materials.get(t);if(s)return s;const e=t;if(!e.vertexShader.includes(qe))throw new Error("Missing kit3d part animation");const i=e.clone();return i.uniforms=e.uniforms,i.vertexShader=e.vertexShader.replace(qe,Ai),this.materials.set(t,i),i}install(t){for(const s of t.meshes)s.material=this.variant(s.material),s.customDepthMaterial&&(s.customDepthMaterial=this.variant(s.customDepthMaterial))}}const U=.035,Ma=.48,vs={bopper:.74,slinger:.56,glider:.62,hopper:.86},Li={bopper:.91,glider:.94,hopper:.88,slinger:.89},Pi=["bopper","slinger","glider","hopper"];class ws{id=-1;yaw=0;lift=0;lean=0;squash=new Ne;grounded=!1;wasTrapped=!1;roll=0;spin=0;stride=0;windup=0;release=0;escaping=0;air=0;reset(t,s){this.id=t,this.yaw=s>0?0:1,this.spin=t,this.grounded=this.wasTrapped=!1,this.squash.x=this.squash.v=this.lift=this.lean=this.air=0,this.stride=this.windup=this.roll=this.release=this.escaping=0}}const Y=(o,t,s)=>t==="x"?o.px+(o.x-o.px)*s:o.py+(o.y-o.py)*s,ks=(o,t=Ma)=>t+(Math.PI-2*t)*(o*o*(3-2*o));class Ci{constructor(t,s,e,i,a){this.cam=a;const n=new zi,r=(l,c,d=!0)=>{const h=new vt(t,s.get(l),e,{cap:c,outline:i,shadow:d});return this.batches.set(l,h),this.drawn.push(h),(l.startsWith("hero.")||l.includes("bopper")||l.includes("slinger")||l.includes("hopper"))&&n.install(h),h};for(const l of["show","run","blow","bounce","hurt"])r(`hero.${l}`,1);for(const l of Pi)this.normal[l]=r(`critters.${l}`,10),this.angry[l]=r(`critters.${l}_angry`,10);r("critters.cloud",1);for(let l=0;l<6;l++)this.gems[l]=r(`loot.gem_${l}`,16),this.letters[l]=r(`loot.letter_${l}`,2);r("loot.boots",3),r("loot.candy",3),r("loot.pebble",12,!1)}batches=new Map;drawn=[];states=Array.from({length:80},()=>new ws);hero=new ws;normal={};angry={};gems=[];letters=[];cloudLook=0;drive=0;push=0;pose={scale:U,sx:U,sy:U,tilt:0,roll:0,phase:0,stride:0,recoil:0,flash:0,spin:0,steer:0,open:0,char:0,tint:null};at=new F;cheer=0;mouth=new F;clear(){for(const t of this.states)t.id=-1;this.hero.reset(0,1),this.cheer=this.drive=this.cloudLook=this.push=0}heroSquash(t){t>0?(this.hero.squash.x=t>5?-.15:-.1,this.push=1):this.push=0,this.hero.squash.v=t}squash(t,s){for(const e of this.states)if(e.id===t){e.squash.v+=s;break}}update(t,s,e,i){for(const a of this.states){if(a.id<0)continue;let n=!1;for(const r of t.enemies)if(r.alive&&r.id===a.id){n=!0;break}n||(a.id=-1)}for(const a of this.drawn)a.begin();this.drawHero(t,s,e,i);for(const a of t.enemies)a.alive&&this.drawEnemy(t,a,s,e,i);for(const a of t.loot)a.alive&&this.drawLoot(a,s,i);for(const a of t.hazards)!a.alive||a.kind!=="orb"||(this.reset(1),this.pose.tilt=-i*14*a.dir,this.cam.lift(Y(a,"x",s),Y(a,"y",s),.8,this.at),this.batches.get("loot.pebble").add(this.at.x,this.at.y,this.at.z,a.dir>0?0:Math.PI,this.pose));if(t.cloud.active){const a=Math.sin(i*3.2)*.05;this.reset(1.15),this.pose.sx*=1+a,this.pose.sy*=1-a,this.pose.roll=Math.sin(i*2.1)*.08,this.pose.open=.5+.5*Math.sin(i*11);const n=Y(t.cloud,"x",s);this.cloudLook=R(this.cloudLook,C(Y(t.player,"x",s)-n,-1,1),9,e),this.cam.lift(n,Y(t.cloud,"y",s)-.55,1.3,this.at),this.batches.get("critters.cloud").add(this.at.x,this.at.y,this.at.z,Math.PI/2-this.cloudLook*.35,this.pose)}for(const a of this.drawn)a.end()}reset(t){const s=this.pose;s.scale=s.sx=s.sy=U*t,s.tilt=s.roll=s.phase=s.stride=s.recoil=s.flash=s.spin=s.steer=s.open=s.char=0,s.tint=null}drawHero(t,s,e,i){const a=t.player,n=this.hero,r=Y(a,"x",s),l=Y(a,"y",s),c=a.onGround,d=Math.abs(a.vx),h=C(d/x.runSpeed),p=!t.enemies.length&&!t.boss?.alive&&t.gameState!=="lose",u=t.gameState==="lose"||a.hurt>0,f=a.blowAnim>0&&!u,m=!c&&!u;this.cheer=p&&c&&h<.1&&!u?this.cheer+e:0;const g=this.cheer>.24&&!f,b=Math.max(0,this.cheer-.24)%.68,k=Math.sin(b*9.24),y=g?Math.sin(Math.PI*C((b-.1)/.32)):0,w=u?"hero.hurt":f?"hero.blow":m?"hero.bounce":g?"hero.show":"hero.run",v=a.facing>0?0:1;n.yaw=R(n.yaw,g?.25+v*.5:v,g?9:20,e),n.lift=R(n.lift,c?.12:.9,c?16:30,e),n.squash.step(e),this.push*=Math.exp(-e*20);const z=c&&!u?h:0;this.drive=R(this.drive,z,10,e);const A=z-this.drive;n.stride=R(n.stride,z,28,e);const B=g?0:4*n.yaw*(1-n.yaw),I=a.runDist-(c?d/60*(1-s):0),Q=Math.sin(i*3.4)*(1-n.stride),V=f?C((.26-a.blowAnim-(1-s)/60)/.26):1,T=Math.sin(Math.PI*Math.sqrt(V)),q=H((a.vy+10)/16),Nt=m?C(Math.abs(a.vy)*.007)*(1-this.push):0;let ht=n.squash.x+Nt-T*.065;c&&(ht+=Q*.021-Math.abs(A)*.09-B*.07),g&&(ht+=y*.06-Math.max(0,Math.cos(b*9.24))*.065),ht=C(ht,-.18,.16),this.reset(1.04);const _=this.pose;if(_.sy*=1+ht,_.scale*=1-ht*.52,_.sx=_.scale,u)_.tilt=.39+.06*Math.sin(C(a.hurt/x.hurtTime)*Math.PI),_.open=.12*Math.sin(a.hurt*20),_.flash=C((a.hurt-.39)*3.1),n.lean=0;else if(g)_.open=.23*Math.sin(b*18.48),_.tilt=.055*k,_.roll=.055*Math.sin(b*9.24-.7);else if(m){const G=.16+.96*q-.44*this.push;_.steer=G-(f?0:1.31),_.open=(f?.45:-.22)-(1-q)*.72-this.push*.32+.07*Math.sin(i*13),n.lean=R(n.lean,-.12*h+.11*(q-.5),15,e),_.tilt=n.lean+(f?.03:-.13)+T*.07}else n.lean=R(n.lean,-.02*h-A*.15,24,e),_.tilt=n.lean+Q*.016+T*.045,this.walk(I,.61,Ma,n.stride,B,r*a.facing,d),f&&(_.open=.14*T);if(!u&&!p&&a.invuln>0){const G=a.invuln+(1-s)/60;_.flash=(.17+.14*Math.cos(G*14))*H(G*5)}this.cam.lift(r,l-x.playerHalfH+y*.085,n.lift,this.at);const ns=this.batches.get(w);if(ns.add(this.at.x,this.at.y,this.at.z,ks(n.yaw),_),f){const G=ns.mesh.instanceMatrix.array,qt=this.mouth;qt.set(G[12]+16.5*G[0]+26.45*G[4],G[13]+16.5*G[1]+26.45*G[5],G[14]+16.5*G[2]+26.45*G[6]);const rs=this.cam.camera.position;qt.lerp(rs,-qt.z/(rs.z-qt.z))}}walk(t,s,e,i,a,n,r){const l=this.pose;l.phase=Math.PI*(1+t/s),l.stride=i*.67;const c=Math.cos(e)+n/this.cam.camera.position.z*Math.sin(e),d=(r>0?1:H(i*2))*(1-.78*a);l.steer=2+2*s*d/(Math.max(.032,l.sx)*c)}drawEnemy(t,s,e,i,a){let n=this.states[0];for(const v of this.states){if(v.id===s.id){n=v;break}v.id<0&&(n=v)}n.id!==s.id&&n.reset(s.id,s.facing),n.yaw=R(n.yaw,s.facing>0?0:1,14,i);const r=Y(s,"x",e),l=Y(s,"y",e),c=(s.angry?this.angry:this.normal)[s.kind],d=ks(n.yaw,vs[s.kind]),h=s.kind==="glider",p=s.kind==="hopper",u=s.state!=="active";this.reset(1);const f=this.pose;if(n.spin+=i*(h?s.angry?26:17:s.angry?9:3.6),f.spin=h?Math.sin(n.spin)*.59:n.spin,u){let v=9;if(s.state==="trapped"){for(const T of t.bubbles)if(T.enemyId===s.id){v=T.escapeTimer;break}}n.wasTrapped||(n.squash.v=4,n.roll=n.windup=n.release=0,n.grounded=!1),n.wasTrapped=!0,n.squash.step(i);const z=C((3-v)/3),A=s.state==="swept";n.roll+=i*(A?9:7+11*z),f.phase=n.roll+s.id;const B=A?n.roll*(s.id%2?1:-1):Math.sin(a*1.7+s.id)*.36+Math.sin(f.phase)*(.055+z*.13);f.stride=h?0:.44+.32*z,f.flash=.18*z*(.5+.5*Math.sin(f.phase));const I=t.boss&&!A?4.55:.75,Q=this.cam.camera.position.z,V=A?1:Li[s.kind]*(Q-I)/(Q-.75);f.scale*=V,f.sx*=V,f.sy*=V*(1+n.squash.x*.55),h&&!A&&(f.scale=f.sx*=.89),this.centred(c,r,l,I,d,B,(h&&!A?.68:.56)*V);return}n.wasTrapped?(n.wasTrapped=!1,n.escaping=1,n.squash.v=4,n.stride=0):s.windup===0&&n.windup>0&&(n.squash.x=p?-.16:0,n.squash.v=p?4:3.5,n.release=1),n.windup=s.windup,n.release*=Math.exp(-i*12),n.escaping*=Math.exp(-i*17),s.onGround&&!n.grounded&&n.air>.08&&(n.squash.v=-5),n.grounded=s.onGround,n.air=s.onGround?0:n.air+i,n.squash.step(i),n.lift=R(n.lift,s.onGround?.05:.7,20,i);const m=!h&&!p&&s.onGround&&s.vx!==0;n.stride=R(n.stride,m?1:0,26,i);const g=H(s.windup),b=!s.onGround&&!h,k=b?Math.abs(s.vy)*.007:0,y=(1-Math.pow(1-C(t.stageTime/.45),3))*(1-.22*n.escaping),w=C(n.squash.x+k-g*(p?.21:.055)+(h?0:Math.sin(a*5+s.id)*.019),-.21,.17);if(f.sy*=(1+w)*y,f.sx*=(1-w*.56)*y,f.scale=f.sx,h){n.lean=R(n.lean,C(s.vy*.072,-.2,.2),9,i),this.centred(c,r,l,.7,d,n.lean+.032*Math.cos(n.spin)+.12*n.escaping,x.enemyHalfH);return}if(b){const v=C(s.vy*.017,-.18,.18);n.lean=R(n.lean,v,20,i),f.tilt=n.lean,f.phase=n.air*9+s.id,f.stride=p?.17:.36,f.steer=p?-.42*H((s.vy+9)/16):.28*Math.sin(n.air*6)}else if(!p){const v=Math.max(0,s.walkDist-Math.abs(s.x-s.px)*(1-e));this.walk(v,s.kind==="bopper"?.345:.36,vs[s.kind],n.stride,4*n.yaw*(1-n.yaw),r*s.facing,Math.abs(s.vx)),n.lean=R(n.lean,0,18,i),f.tilt=n.lean}s.kind==="slinger"&&(f.tilt+=g*.135+n.release*.165,f.recoil=g,f.flash=g*.21),this.cam.lift(r,l-x.enemyHalfH,n.lift,this.at),c.add(this.at.x,this.at.y,this.at.z,d,f)}drawLoot(t,s,e){const i=t.kind==="gem"?this.gems[t.variant]:t.kind==="letter"?this.letters[t.variant]:this.batches.get(t.kind==="sneaker"?"loot.boots":"loot.candy"),a=Math.max(0,t.age-(1-s)/60),n=1-.5*Math.exp(-a*14)*Math.cos(a*19),r=t.grounded&&t.vy===0&&t.vx===0;this.reset(n);const l=t.grounded&&t.vy>0?C(t.vy/3):0;this.pose.sy*=1-l*.135,this.pose.sx*=1+l*.09,this.pose.tilt=r?0:C(t.vx,-1,1)*Math.sin(a*7)*.12,this.cam.lift(Y(t,"x",s),Y(t,"y",s)-.36,.15,this.at);const c=t.kind==="gem"?e*1.9+t.id:t.kind==="letter"?Math.PI/2+Math.sin(e*2.2+t.id)*.32:t.kind==="candy"?1.36+Math.sin(e*2+t.id)*.22+Math.atan2(this.at.x,this.cam.camera.position.z):.6+Math.sin(e*2+t.id)*.44;this.pose.flash=t.life<2.5?.22+.19*Math.sin(t.life*13+t.id):.12*Math.max(0,Math.sin(e*4+t.id*1.7)),i.add(this.at.x,this.at.y,this.at.z,c,this.pose)}centred(t,s,e,i,a,n,r){this.cam.lift(s,e,i,this.at),this.pose.tilt=n;const l=Math.sin(n);t.add(this.at.x+Math.cos(a)*l*r,this.at.y-Math.cos(n)*r,this.at.z+Math.sin(a)*l*r,a,this.pose)}}const Bi={body:[-6,40,0],head:[-3,74,0],arm_l:[-3,66,17],arm_r:[-3,66,-17]},Ii=46,we=new F(0,0,1),_i=new F(0,1,0),Ri=new F(18.35,-5.4,-15.6).multiplyScalar(U),Hi=-.43,Oi=-.2,ji=new It().setFromEuler(new Fa(Oi,0,Hi,"ZXY")),Ms=11*U,Ss=.1,Yt=.4,ke=4.2;class Gi{constructor(t,s,e,i,a){this.cam=a;for(const n of["machine","body","head","arm_l","arm_r"])this.parts[n]=new vt(t,s.get(`baron.${n}`),e,{cap:1,outline:i});this.parts.flask=new vt(t,s.get("baron.flask"),e,{cap:13,outline:i}),this.draws=Object.values(this.parts)}parts={};frame=new It;local=new It;turn=new It;at=new F;offset=new F;releaseCenter=new F;releaseTurn=new It;pose={scale:U,flash:0,spin:0,char:0,open:0,tint:null};soot=[1,1,1];yaw=0;bank=0;hit=0;sinceShot=1/0;releasing=!1;spin=0;deadTime=0;phaseBeat=0;bankArm=0;draws;clear(){this.yaw=1,this.bank=this.hit=this.spin=this.deadTime=this.phaseBeat=this.bankArm=0,this.sinceShot=1/0,this.releasing=!1}struck(){this.hit=1}phaseChanged(){this.phaseBeat=1}threw(){this.sinceShot=0,this.releasing=!0}update(t,s,e,i){for(const r of this.draws)r.begin();const a=t.boss;if(a&&(a.alive||a.y>-12)){const r=a.mode==="dead",l=a.mode==="aim",c=a.mode==="dash_warn",d=a.mode==="dash",h=Math.max(0,a.modeTime-(1-s)/60),p=l?H(h/.32)*(1-H((h-.36)/.145)):0,u=c?H(h/.25):d?1:0;this.yaw=R(this.yaw,a.facing>0?0:1,9,e),this.hit=Math.max(0,this.hit-e*3.2),!this.releasing&&(!r||this.sinceShot>Yt)&&(this.sinceShot+=e),l&&(this.sinceShot=Math.max(this.sinceShot,Yt+h)),this.phaseBeat=Math.max(0,this.phaseBeat-e*1.5);const f=Math.sin(this.phaseBeat*Math.PI)**2;this.deadTime=r?this.deadTime+e:0;const m=H(this.deadTime/.24);this.spin+=e*(r?5:d?46:21+a.phase*3);const g=C(a.aimY*.68,-.62,.36),b=r?-.68-m*.38:d?g:c?.27+(g-.27)*H((h-.46)/.2):C(a.vy*.065,-.35,.33)+f*.17;this.bank=R(this.bank,b,c||d?17:7,e),this.bankArm=R(this.bankArm,u,14,e);const k=this.yaw*this.yaw*(3-2*this.yaw),y=Math.sin((1-this.hit)*12)*this.hit*.1,w=.46+.32*p+.22*f;this.turn.setFromAxisAngle(_i,-(w+(Math.PI-2*w)*k)),this.local.setFromAxisAngle(we,this.bank+y+Math.sin(i*2.3)*.025),this.frame.copy(this.turn).multiply(this.local);const v=a.px+(a.x-a.px)*s,z=a.py+(a.y-a.py)*s;this.cam.lift(v,z,1.9,this.at);const A=this.pose;A.flash=this.hit*this.hit*.9,A.spin=this.spin;const B=H(this.deadTime/1.15);this.soot[0]=1-.39*B,this.soot[1]=1-.55*B,this.soot[2]=1-.51*B,A.tint=r?this.soot:null,A.open=C(.28+.12*a.phase+.17*Math.sin(this.spin*.25)+f*.5);const I=Math.sin(i*6)*.05,Q=r?1:C(this.sinceShot*3),V=Math.sin(Q*Math.PI*1.45)*(1-Q),T=.82*p-.66*V+.05*Math.sin(i*2.2+1);this.place("machine",0,0,0,0),this.mounted("body",Math.sin(i*2.6)*.02-this.bankArm*.09),this.mounted("head",I+this.hit*.27-p*.15-this.bankArm*.19+f*.16),this.mounted("arm_l",.1+Math.sin(i*2.9)*.1+f*1.12+p*.45-this.bankArm*.26+m*(1.25+Math.sin(i*18)*.24)),this.mounted("arm_r",T+f*.76-this.bankArm*.19+m*(1.28+Math.cos(i*17)*.26)),this.grip()}const n=this.pose;n.flash=0,n.tint=null;for(const r of t.hazards)r.alive&&r.kind==="flask"&&this.drawFlask(r,s);for(const r of this.draws)r.end()}grip(){const t=this.sinceShot-Yt;if(!(!this.releasing&&t<=0)){if(this.at.add(this.offset),this.offset.copy(Ri).applyQuaternion(this.turn),this.at.add(this.offset),this.turn.multiply(ji),this.releasing){this.releaseTurn.copy(this.turn),this.releaseCenter.set(0,Ms,0).applyQuaternion(this.turn).add(this.at),this.releasing=!1;return}this.pose.scale=U*(1.12*H(t/.1)-.12*H((t-.1)/.09)),this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=U}}drawFlask(t,s){const e=Math.max(0,t.age-(1-s)/60);this.turn.setFromAxisAngle(we,-(.55+e*9)*(t.vx>=0?1:-1)),this.cam.lift(t.px+(t.x-t.px)*s,t.py+(t.y-t.py)*s,ke,this.at);const i=this.cam.camera.position.z;let a=1.15*(i-ke)/(i-1.1);if(e<Ss&&this.sinceShot<Yt){const n=H(e/Ss);this.at.lerp(this.releaseCenter,1-n);const r=4*n*(1-n)*C(ke-this.releaseCenter.z-.8);this.at.z+=1.2*r,this.at.y+=.15*r,this.turn.slerp(this.releaseTurn,1-n),a=1+(a-1)*n}this.offset.set(0,-Ms*a,0).applyQuaternion(this.turn),this.at.add(this.offset),this.pose.scale=U*a,this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=U}mounted(t,s){const e=Bi[t];this.place(t,e[0],e[1],e[2],s)}place(t,s,e,i,a){this.offset.set(s*U,(e-Ii)*U,i*U).applyQuaternion(this.frame),this.local.setFromAxisAngle(we,a),this.turn.copy(this.frame).multiply(this.local),this.parts[t].addTurned(this.at.x+this.offset.x,this.at.y+this.offset.y,this.at.z+this.offset.z,this.turn,this.pose)}}const At=48,Ui={normal:0,water:1,lightning:2,fire:3};class Fi extends Ne{id=-1;seed=0;ax=0;ay=0;squash=new Ne}const Di=`
  attribute vec4 iPlace;  // x, y, z, radius
  attribute vec4 iShape;  // stretch, stretch angle, wobble, seed
  attribute vec4 iKind;   // element, alarm 0..1, glow 0..1, fade 0..1
  varying vec2 vUv;
  varying vec4 vShape;
  varying vec4 vKind;
  void main() {
    vUv = position.xy * 1.24;
    vShape = iShape;
    vKind = iKind;
    float c = cos(iShape.y), s = sin(iShape.y);
    vec2 p = vUv;
    p = vec2(p.x * c + p.y * s, -p.x * s + p.y * c);
    p *= vec2(1.0 + iShape.x, 1.0 - iShape.x * 0.8);
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    gl_Position = projectionMatrix * viewMatrix * vec4(iPlace.xyz + vec3(p * iPlace.w, 0.0), 1.0);
  }`,Ni=`
  uniform float uTime;
  uniform float uPx; // about one CSS pixel in bubble radii
  varying vec2 vUv;
  varying vec4 vShape;
  varying vec4 vKind;

  vec3 film(float t) {
    return 0.56 + 0.44 * cos(6.28318 * (t * vec3(1.0, 1.17, 1.36) + vec3(0.02, 0.36, 0.63)));
  }
  float tear(vec2 p, float size) { // drop shape, point up; about the signed distance
    float t = clamp((p.y / size + 0.46), 0.0, 1.0);
    float w = 0.66 * (1.0 - t) * sqrt(t) * size;
    float cap = max(-(p.y / size + 0.46), p.y / size - 0.54) * size;
    return max((abs(p.x) - w) * 0.82, cap);
  }
  float edge(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a, w = p - a;
    vec2 q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    return dot(q, q);
  }
  float bolt(vec2 p) {
    vec2 v[6];
    v[0] = vec2(0.10, 0.46); v[1] = vec2(-0.24, -0.06); v[2] = vec2(-0.02, -0.06);
    v[3] = vec2(-0.12, -0.48); v[4] = vec2(0.25, 0.10); v[5] = vec2(0.02, 0.10);
    float d = 1e3, s = 1.0;
    for (int i = 0; i < 6; i++) {
      vec2 a = v[i];
      vec2 b = v[i == 0 ? 5 : i - 1];
      d = min(d, edge(p, a, b));
      bvec3 c = bvec3(p.y >= a.y, p.y < b.y, (b.x - a.x) * (p.y - a.y) > (b.y - a.y) * (p.x - a.x));
      if (all(c) || !any(c)) s = -s;
    }
    return s * sqrt(d);
  }
  void over(inout vec4 base, vec3 color, float a) { base = vec4(color * a, a) + base * (1.0 - a); }

  void main() {
    float ang = atan(vUv.y, vUv.x);
    float w = vShape.z;
    float seed = vShape.w;
    float R = 1.0 + w * (0.050 * sin(2.0 * ang + uTime * 9.0 + seed) + 0.034 * sin(3.0 * ang - uTime * 12.0 + seed * 2.0))
      + 0.010 * sin(2.0 * ang + uTime * 1.7 + seed) + 0.006 * sin(3.0 * ang - uTime * 1.3 + seed);
    float r = length(vUv) / R;
    if (r > 1.0 + uPx) discard;
    float cover = 1.0 - smoothstep(1.0 - uPx, 1.0 + uPx, r);
    vec2 n = vUv / R;
    float nz = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
    float rim = smoothstep(0.52, 1.0, r);

    float swirl = sin(n.x * 2.7 + uTime * 0.7 + seed) * 0.5 + sin(n.y * 3.6 - uTime * 0.55 + n.x * 1.9 + seed * 1.7) * 0.5;
    vec3 rainbow = film(0.42 + 0.30 * n.y + 0.16 * swirl + 0.55 * (1.0 - nz));
    // soap in warm light: lilac, pink and sky, only a breath of green
    rainbow = mix(rainbow, vec3(0.80, 0.72, 1.0) + vec3(0.16, 0.0, -0.10) * swirl, 0.30);
    rainbow.g = min(rainbow.g, 0.5 * (rainbow.r + rainbow.b) + 0.04);
    float element = floor(vKind.x + 0.5);
    vec3 tint = element < 0.5 ? vec3(0.80, 0.90, 1.0) : element < 1.5 ? vec3(0.42, 0.74, 1.0) : element < 2.5 ? vec3(1.0, 0.94, 0.66) : vec3(1.0, 0.66, 0.42);
    float alarm = vKind.y;
    tint = mix(tint, vec3(1.0, 0.42, 0.38), alarm);

    vec4 c = vec4(0.0);
    // body: nearly clear in the middle, more film towards the edge
    over(c, tint, element < 0.5 ? 0.10 + 0.16 * alarm : 0.22);
    over(c, mix(rainbow, tint, 0.16 + 0.6 * alarm), 0.04 + 0.67 * rim * rim);

    if (element > 0.5) {
      vec2 p = n * 1.06;
      p.y += 0.02 * sin(uTime * 2.6 + seed);
      vec3 line = vec3(0.13, 0.20, 0.42);
      vec3 body = vec3(0.18, 0.56, 0.96);
      float d;
      if (element < 1.5) {
        d = tear(p, 0.98);
      } else if (element < 2.5) {
        d = bolt(p * 1.02);
        line = vec3(0.45, 0.25, 0.02); body = vec3(1.0, 0.82, 0.10);
      } else {
        p.x += 0.07 * sin(p.y * 7.0 - uTime * 7.0 + seed) * smoothstep(-0.35, 0.45, p.y);
        d = tear(p, 1.04);
        line = vec3(0.52, 0.12, 0.04); body = vec3(1.0, 0.40, 0.10);
      }
      over(c, line, 1.0 - smoothstep(0.045, 0.045 + 1.5 * uPx, d));
      over(c, body, 1.0 - smoothstep(-uPx, uPx, d));
      if (element < 1.5) over(c, vec3(0.80, 0.94, 1.0), 1.0 - smoothstep(-uPx, uPx, length((p - vec2(-0.09, -0.16)) * vec2(1.5, 0.8)) - 0.075));
      else if (element > 2.5) over(c, vec3(1.0, 0.86, 0.28), 1.0 - smoothstep(-uPx, uPx, tear(p + vec2(0.0, 0.16), 0.56)));
      else over(c, vec3(1.0, 0.97, 0.70), (1.0 - smoothstep(-0.07, -0.05, d)) * step(p.x, p.y * 0.3 + 0.02));
    }

    // two light edges and a thin dark line keep it readable on a pale wall
    float inner = smoothstep(0.80, 0.90, r) * (1.0 - smoothstep(0.90, 0.955, r));
    over(c, mix(vec3(1.0), rainbow, 0.27), inner * 0.82);
    float outline = smoothstep(0.945 - uPx, 0.965, r);
    over(c, mix(vec3(0.36, 0.42, 0.72), vec3(0.78, 0.12, 0.10), alarm), outline * 0.55);

    // the window of the room, bent over the upper left, and its echo below right
    // The curved panes catch the sun at slightly different angles.
    float a1 = ang - 2.25 - 0.16 * sin(seed + uTime * 0.85);
    vec2 pane = vec2(a1 * 2.55, (r - 0.735) * 9.6);
    float win = 1.0 - smoothstep(0.72, 1.12, length(pane));
    over(c, vec3(1.0, 0.99, 0.96), win * 0.98);
    float glint = length(vec2((a1 + 0.51) * 0.78, r - 0.76));
    over(c, vec3(1.0), 1.0 - smoothstep(0.035, 0.075 + uPx, glint));
    float arc = 1.0 - smoothstep(0.025, 0.072, abs(r - 0.93));
    over(c, vec3(1.0, 0.99, 0.9), arc * (0.24 + 0.43 * sin(ang * 3.0 + swirl * 0.6)) * (1.0 - alarm) * 0.9 + arc * 0.19);
    float echo = (1.0 - smoothstep(0.1, 0.64, abs(ang + 0.88))) * (1.0 - smoothstep(0.01, 0.12, abs(r - 0.79)));
    over(c, vec3(1.0, 0.98, 0.92), echo * 0.85);

    c.rgb += (vec3(1.0, 0.98, 0.90) * (0.18 + 0.5 * rim)) * vKind.z * (1.0 - c.a * 0.4);
    gl_FragColor = c * cover * vKind.w;
  }`;class qi{constructor(t,s){this.cam=s;const e=new de(2,2);this.geometry.index=e.index,this.geometry.setAttribute("position",e.getAttribute("position"));const i=(a,n)=>this.geometry.setAttribute(a,new ts(n,4).setUsage(he));i("iPlace",this.place),i("iShape",this.shape),i("iKind",this.kind),this.mesh=new wt(this.geometry,new jt({vertexShader:Di,fragmentShader:Ni,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ma,blendSrc:ua,blendDst:fa})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}mesh;geometry=new xa;place=new Float32Array(At*4);shape=new Float32Array(At*4);kind=new Float32Array(At*4);uniforms={uTime:{value:0},uPx:{value:.03}};state=Array.from({length:At},()=>new Fi);at=new F;clear(){for(const t of this.state)t.id=-1}poke(t,s){for(const e of this.state)if(e.id===t){s<0?(e.squash.x=.19,e.squash.v=1.8):e.v+=s;break}}update(t,s,e,i,a){this.uniforms.uTime.value=i,this.uniforms.uPx.value=1.1/(this.cam.rect.unit*x.bubbleR);for(const r of this.state){if(r.id<0)continue;let l=!1;for(const c of t)if(c.alive&&c.id===r.id){l=!0;break}l||(r.id=-1)}let n=0;for(const r of t){if(!r.alive||n>=At)continue;let l=this.state[0];for(const A of this.state){if(A.id===r.id){l=A;break}A.id<0&&(l=A)}l.id!==r.id&&(l.id=r.id,l.x=l.squash.x=l.squash.v=0,l.v=r.phase==="blow"?5:2,l.seed=r.id*2.399%6.283,l.ax=r.vx,l.ay=r.vy),l.v+=Math.min(6,Math.hypot(r.vx-l.ax,r.vy-l.ay)*.5),l.ax=r.vx,l.ay=r.vy,l.step(e,13.3,3.5),l.squash.step(e,19,9);const c=r.px+(r.x-r.px)*s,d=r.py+(r.y-r.py)*s,h=Math.hypot(r.vx,r.vy),p=(1-s)/60,u=r.phase==="popping"?H(1-(r.popTimer+p)/.076):0,f=r.enemyId?C(3-r.escapeTimer-p,0,3):0,m=H(f*2)*(.35+.2*f)*(.64+.36*Math.sin(f*(8+f*1.7))),g=r.enemyId?x.trapR:x.bubbleR,b=r.r<g?Math.max(.22,r.r-3*p):r.r,k=a?4.8:.95;this.cam.lift(c,d,k,this.at);const y=n*4;this.place[y]=this.at.x,this.place[y+1]=this.at.y,this.place[y+2]=this.at.z,this.place[y+3]=b*(1+u*.095)*(1-k/this.cam.camera.position.z);const w=C(h*.018+l.x*.11,-.12,.23)/(h*h+.24),v=w*(r.vx*r.vx-r.vy*r.vy)+l.squash.x,z=w*2*r.vx*r.vy;this.shape[y]=Math.min(.25,Math.hypot(v,z)),this.shape[y+1]=Math.atan2(z,v)*.5,this.shape[y+2]=Math.min(1.6,Math.abs(l.x)*1.5+Math.abs(l.v)*.05+m),this.shape[y+3]=l.seed,this.kind[y]=Ui[r.elem],this.kind[y+1]=Math.min(1,m),this.kind[y+2]=u*.58,this.kind[y+3]=r.phase!=="popping"&&r.life<1.2&&!r.enemyId?.45+.55*Math.abs(Math.sin(r.life*9)):1,n++}this.geometry.instanceCount=n,this.mesh.visible=n>0,this.geometry.attributes.iPlace.needsUpdate=!0,this.geometry.attributes.iShape.needsUpdate=!0,this.geometry.attributes.iKind.needsUpdate=!0}}const Ts=20,Es=5*Math.PI/180,Xt=12.8,As=et+.9;class $i{camera=new ga(Ts,1,5,90);rect={width:0,height:0,left:0,top:0,right:0,bottom:0,unit:1};viewW=As;viewH=Xt;centerY=0;distance=40;trauma=0;clock=0;punch=0;calm=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;probe=new F;resize(t,s){const e=t/Math.max(1,s);this.viewH=Math.max(Xt,As/e),this.viewW=this.viewH*e;const i=this.viewH-Xt;this.centerY=E+Xt/2-1+i*.1,this.camera.aspect=e,this.distance=this.viewH/2/Math.tan(Ts*Math.PI/360),this.camera.near=Math.max(1,this.distance-14),this.camera.far=this.distance+14,this.camera.updateProjectionMatrix(),mi(t<700?1:1.5,this.viewH/s),this.place(0,0,0);const a=this.project(-et/2,6,t,s);this.rect.width=t,this.rect.height=s,this.rect.left=a.x,this.rect.top=a.y;const n=this.project(et/2,E,t,s);this.rect.right=n.x,this.rect.bottom=n.y,this.rect.unit=(this.rect.right-this.rect.left)/et}shake(t){this.calm||(this.trauma=Math.min(1,Math.max(this.trauma,t)))}kick(t){this.calm||(this.punch=Math.max(this.punch,t))}update(t){this.clock+=t,this.trauma=Math.max(0,this.trauma-t*2.4),this.punch*=Math.exp(-t*9);const s=this.trauma*this.trauma*.34,e=this.clock*34;this.place(s*Math.sin(e)*Math.cos(e*.37),s*Math.sin(e*1.31+1.7),this.punch)}place(t,s,e){const i=this.distance-e;this.camera.position.set(t,this.centerY+s+Math.sin(Es)*i,Math.cos(Es)*i),this.camera.lookAt(t,this.centerY+s,0),this.camera.updateMatrixWorld()}project(t,s,e,i,a={x:0,y:0}){return this.probe.set(t,s,0).project(this.camera),a.x=(this.probe.x*.5+.5)*e,a.y=(.5-this.probe.y*.5)*i,a}lift(t,s,e,i){const a=this.camera.position,n=e/a.z;return i.set(t+(a.x-t)*n,s+(a.y-s)*n,e)}}const K=16,yt=12,Sa=16,Ta=12,$e=(o,t,s)=>Math.max(t,Math.min(s,o)),Me=(o,t,s)=>{const e=$e((o-t)/(s-t),0,1);return e*e*(3-2*e)};function zs(o){const t=new Float32Array(K*yt),s=new Float32Array(K*yt);for(let e=0;e<yt;e++){const i=(e/(yt-1)-.5)*Ta;for(let a=0;a<K;a++){const n=(a/(K-1)-.5)*Sa,r=o.gather.reduce((g,b)=>Math.abs(b.x-n)<Math.abs(g.x-n)?b:g),l=r.x-n,c=r.y-i,d=Math.max(.001,Math.hypot(l,c)),h=1.55*Math.min(1,d/1.5);let p=l/d*h,u=c/d*h;const f=Me(d,1.2,3.4),m=Me(c,.8,2.6);if(o.preset==="updraft")p=p*(1-m)+Math.sign(l)*.22*m,u=u*(1-m)+1.5*m;else if(o.preset==="swirl"){const g=n<r.x?1:-1;p+=-c/d*.95*f*g,u+=l/d*.95*f*g,u+=.5*m}else if(o.preset==="sweep"){const g=Me(c,2.6,4.6),b=5.2,k=(n<0?-1:1)*(Math.abs(n)<b?1:0);p=p*(1-g)+k*1.8*g,u=u*(1-g)+(Math.abs(n)<b?.7+1.3*Math.max(0,1-Math.abs(n)/1.6):2.1)*g}t[e*K+a]=p,s[e*K+a]=u}}return{vx:t,vy:s}}function ss(o,t,s,e){const i=$e((t/Sa+.5)*(K-1),0,K-1.001),a=$e((s/Ta+.5)*(yt-1),0,yt-1.001),n=Math.floor(i),r=Math.floor(a),l=i-n,c=a-r,d=r*K+n,h=p=>(p[d]*(1-l)+p[d+1]*l)*(1-c)+(p[d+K]*(1-l)+p[d+K+1]*l)*c;return e.x=h(o.vx),e.y=h(o.vy),e}const M={glow:0,drop:1,ring:2,shred:3,star:4,paper:5,puff:6,streak:7,flame:8,waterEdge:9,water:10,bolt:11,tear:12,neck:13},Wi=`
  attribute vec4 iPlace; // x, y, z, size
  attribute vec4 iLook;  // turn, stretch, shape, seed
  attribute vec4 iColor; // rgb, alpha
  attribute vec2 iTime;  // age 0..1, light 0..1
  varying vec2 vUv;
  varying vec4 vLook;
  varying vec4 vColor;
  varying vec2 vTime;
  void main() {
    vUv = position.xy;
    vLook = iLook;
    vColor = iColor;
    vTime = iTime;
    float c = cos(iLook.x), s = sin(iLook.x);
    vec2 p = position.xy * vec2(iLook.y, 1.0) * iPlace.w;
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    gl_Position = projectionMatrix * viewMatrix * vec4(iPlace.xyz + vec3(p, 0.0), 1.0);
  }`,Vi=`
  uniform float uTime;
  varying vec2 vUv;
  varying vec4 vLook;
  varying vec4 vColor;
  varying vec2 vTime;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float below(float edge, float v, float soft) { return 1.0 - smoothstep(edge - soft, edge + soft, v); }

  void main() {
    int shape = int(vLook.z + 0.5);
    float age = vTime.x;
    float seed = vLook.w;
    vec3 color = vColor.rgb;
    float a = 0.0;
    float r = length(vUv);
    if (shape == 0) {
      a = pow(max(0.0, 1.0 - r), 2.0);
    } else if (shape == 1) {
      a = below(0.86, r, 0.1);
      color = mix(color, vec3(1.0), below(0.30, length(vUv - vec2(-0.26, 0.30)), 0.08) * 0.9);
      color *= 1.0 - 0.35 * smoothstep(0.55, 0.9, r);
    } else if (shape == 2) {
      // a pressure wave: crisp outside, fading inwards, thinner as it runs
      a = below(0.93, r, 0.025) * pow(min(1.0, r / 0.93), mix(8.0, 34.0, sqrt(age))) * (1.0 - age * 0.7);
      color = mix(color, vec3(1.0), 0.45 * smoothstep(0.84, 0.92, r));
    } else if (shape == 3) { // a piece of soap film: a bent strip that shows colours
      vec2 p = vUv + vec2(0.0, 0.34 * (vUv.x * vUv.x) - 0.12);
      a = below(0.24 * (1.0 - age * 0.6) * (1.0 - vUv.x * vUv.x), abs(p.y), 0.05) * step(abs(vUv.x), 1.0);
      color = mix(color, 0.6 + 0.4 * cos(6.283 * (vUv.x * 0.6 + seed + age + vec3(0.0, 0.33, 0.66))), 0.75);
    } else if (shape == 4) {
      vec2 p = abs(vUv);
      float k = pow(p.x, 0.52) + pow(p.y, 0.52);
      a = below(0.86, k, 0.10);
      color = mix(color, vec3(1.0), below(0.5, k, 0.2));
    } else if (shape == 5) {
      float flip = cos(uTime * (7.0 + 5.0 * fract(seed * 3.7)) + seed * 6.283);
      a = step(abs(vUv.x), 0.92) * below(0.62 * abs(flip) + 0.08, abs(vUv.y), 0.05);
      color *= 0.80 + 0.28 * flip;
    } else if (shape == 6) {
      float n = noise(vUv * 2.6 + seed * 17.0) * 0.32;
      a = below(0.84 - age * 0.55 * (0.4 + noise(vUv * 4.0 + seed * 9.0)), r + n - 0.12, 0.07);
      color *= 0.90 + 0.16 * smoothstep(-0.6, 0.7, vUv.y);
    } else if (shape == 7) {
      float along = 1.0 - abs(vUv.x);
      float bend = 0.55 * sin(vUv.x * 2.4 + seed * 6.283);
      a = below(0.20 * along + 0.02, abs(vUv.y - bend), 0.16) * smoothstep(0.0, 0.5, along) * sin(3.1416 * age);
    } else if (shape == 8) {
      vec2 p = vUv;
      p.x += (noise(vec2(p.y * 1.6 - uTime * 3.4, seed * 31.0)) - 0.5) * 0.75 * smoothstep(-0.6, 0.9, p.y);
      float t = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
      float w = 1.02 * (1.0 - t) * sqrt(t + 0.02) * 1.3;
      float body = w - abs(p.x);
      a = smoothstep(0.0, 0.07, body);
      color = mix(vec3(0.93, 0.22, 0.06), vec3(1.0, 0.56, 0.12), smoothstep(0.05, 0.20, body));
      color = mix(color, vec3(1.0, 0.90, 0.42), smoothstep(0.20, 0.34, body) * smoothstep(0.75, 0.2, t));
    } else if (shape == 9 || shape == 10) {
      float ang = atan(vUv.y, vUv.x);
      float R = 0.84 + 0.07 * sin(ang * 3.0 + uTime * 9.0 + seed * 6.0) + 0.05 * sin(ang * 5.0 - uTime * 12.0 + seed * 11.0);
      if (shape == 9) {
        a = below(R + 0.10, r, 0.03);
      } else {
        a = below(R - 0.06, r, 0.03);
        color = mix(color, vec3(0.62, 0.90, 1.0), smoothstep(0.05, 0.6, vUv.y));
        color = mix(color, vec3(1.0), below(0.13, abs(vUv.y - 0.50 + 0.10 * sin(vUv.x * 5.0 + uTime * 8.0)), 0.05) * below(0.6, abs(vUv.x), 0.1));
      }
    } else if (shape == 11) { // lightning across the room; vUv.x runs along it, stretched
      float x = vUv.x * vLook.y;
      float step1 = floor(uTime * 24.0);
      float y = (noise(vec2(x * 1.7, step1 + seed * 7.0)) - 0.5) * 1.15 + (noise(vec2(x * 5.3, step1 * 1.7 + seed)) - 0.5) * 0.5;
      float d = abs(vUv.y - y * smoothstep(0.0, 0.05, 1.0 - abs(vUv.x)));
      float w = 0.13 * (1.0 - age * 0.7);
      float core = below(w, d, 0.05);
      a = max(core, 0.75 * exp(-d * 7.5)) * (1.0 - age * age);
      color = mix(color, vec3(1.0, 1.0, 0.92), core);
    } else if (shape == 13) {
      float t = 0.5 + 0.5 * vUv.x;
      float w = 0.29 + 0.20 * (1.0 - t) + 0.64 * t * t * t;
      float edge = abs(vUv.y) - w;
      color = mix(vec3(0.83, 0.60, 1.0), vec3(1.0), smoothstep(-0.5, 0.0, vUv.y));
      a = (0.4 + 0.58 * smoothstep(-0.32, -0.05, edge)) * below(0.0, edge, 0.16) * (1.0 - smoothstep(0.8, 1.0, t));
    } else { // 12: the film of a popping bubble, tearing open while it grows
      float ang = atan(vUv.y, vUv.x);
      float hole = noise(vec2(ang * 2.2 + seed * 9.0, seed * 5.0)) * 0.6 + noise(vec2(ang * 5.0, seed * 13.0)) * 0.4;
      float keep = smoothstep(age * 1.15 - 0.08, age * 1.15 + 0.08, hole + 0.10);
      a = below(0.085 * (1.0 - age * 0.6), abs(r - 0.88), 0.035) * keep;
      color = mix(vec3(1.0), 0.6 + 0.4 * cos(6.283 * (ang * 0.32 + seed + vec3(0.0, 0.33, 0.66))), 0.65);
    }
    a *= vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(color * a, a * (1.0 - vTime.y));
  }`,Ls=new Map;function Ps(o){let t=Ls.get(o);return t||Ls.set(o,t=[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255]),t}const bt=17,[Se,Te,Cs,Ee,Kt,Bs,Is,zt,Ae,_s,ze,Le,Rs,Hs,Pe,Os,js]=Array.from({length:bt},(o,t)=>t),Lt=240;class Gs{constructor(t,s,e=900,i=12){this.cam=s,this.cap=e,this.data=new Float32Array(e*bt),this.tone=new Float32Array(e*4),this.place=new Float32Array((e+Lt)*4),this.look=new Float32Array((e+Lt)*4),this.color=new Float32Array((e+Lt)*4),this.times=new Float32Array((e+Lt)*2);const a=new de(2,2);this.geometry.index=a.index,this.geometry.setAttribute("position",a.getAttribute("position"));const n=(r,l,c)=>{const d=new ts(l,c).setUsage(he);this.geometry.setAttribute(r,d),this.uploads.push({attr:d,range:{start:0,count:0}})};n("iPlace",this.place,4),n("iLook",this.look,4),n("iColor",this.color,4),n("iTime",this.times,2),this.mesh=new wt(this.geometry,new jt({vertexShader:Wi,fragmentShader:Vi,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ma,blendSrc:ua,blendDst:fa})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i,t.add(this.mesh)}cap;data;tone;count=0;drawn=0;place;look;color;times;mesh;geometry=new xa;uploads=[];uniforms={uTime:{value:0}};at=new F;seed=.37;rand(t=0,s=1){return this.seed=(this.seed*16807.13+.137)%1,t+(s-t)*this.seed}clear(){this.count=0}add(t){if(this.count>=this.cap)return;const s=this.count++*bt,e=this.data;e[s+Se]=t.x,e[s+Te]=t.y,e[s+Cs]=t.z??1.05,e[s+Ee]=t.vx??0,e[s+Kt]=t.vy??0,e[s+Bs]=t.size,e[s+Is]=t.grow??1,e[s+zt]=-(t.delay??0),e[s+Ae]=t.life,e[s+_s]=t.gravity??0,e[s+ze]=t.drag??0,e[s+Le]=t.turn??0,e[s+Rs]=t.spin??0,e[s+Hs]=t.stretch??1,e[s+Pe]=t.shape,e[s+Os]=this.rand(),e[s+js]=t.alpha??1;const i=Ps(t.color),a=(this.count-1)*4;this.tone[a]=i[0],this.tone[a+1]=i[1],this.tone[a+2]=i[2],this.tone[a+3]=t.light??0}begin(t,s){this.uniforms.uTime.value=s,this.drawn=0;const e=this.data;for(let i=0;i<this.count;i++){const a=i*bt;if(e[a+zt]+=t,e[a+zt]>=e[a+Ae]){this.count--;const d=this.count*bt;for(let h=0;h<bt;h++)e[a+h]=e[d+h];for(let h=0;h<4;h++)this.tone[i*4+h]=this.tone[this.count*4+h];i--;continue}if(e[a+zt]<0)continue;if(e[a+Kt]-=e[a+_s]*t,e[a+ze]>0){const d=Math.exp(-e[a+ze]*t);e[a+Ee]*=d,e[a+Kt]*=d}e[a+Se]+=e[a+Ee]*t,e[a+Te]+=e[a+Kt]*t,e[a+Le]+=e[a+Rs]*t;const n=e[a+zt]/e[a+Ae],r=1-(1-n)*(1-n),l=e[a+Pe]===M.streak?1:Math.min(1,(1-n)*3.2),c=i*4;this.put(e[a+Se],e[a+Te],e[a+Cs],e[a+Bs]*(1+(e[a+Is]-1)*r),e[a+Le],e[a+Hs],e[a+Pe],e[a+Os],this.tone[c],this.tone[c+1],this.tone[c+2],e[a+js]*l,n,this.tone[c+3])}}draw(t,s,e,i,a,n,r,l=0,c=1,d=0,h=0,p=0){const u=Ps(n);this.put(s,e,i,a,l,c,t,d,u[0],u[1],u[2],r,h,p)}end(){this.geometry.instanceCount=this.drawn,this.mesh.visible=this.drawn>0;for(const{attr:t,range:s}of this.uploads)s.count=this.drawn*t.itemSize,t.clearUpdateRanges(),t.updateRanges.push(s),t.needsUpdate=!0}put(t,s,e,i,a,n,r,l,c,d,h,p,u,f){if(this.drawn>=this.cap+Lt)return;this.cam.lift(t,s,e,this.at);const m=this.drawn*4;this.place[m]=this.at.x,this.place[m+1]=this.at.y,this.place[m+2]=this.at.z,this.place[m+3]=i,this.look[m]=a,this.look[m+1]=n,this.look[m+2]=r,this.look[m+3]=l,this.color[m]=c,this.color[m+1]=d,this.color[m+2]=h,this.color[m+3]=p,this.times[this.drawn*2]=u,this.times[this.drawn*2+1]=f,this.drawn++}}const Us=[16757724,12054783,16773800,13220095,11993048],Qt=[16743790,16764762,6277106,8378010,16095940],Ce={normal:16777215,water:5093119,lightning:16769098,fire:16742958},Yi=[1,.5,.18],Xi=46,X=Math.PI*2;class Ki{constructor(t,s,e,i,a,n,r,l){this.sparks=t,this.back=s,this.lights=e,this.cam=i,this.actors=a,this.baron=n,this.bubbles=r,this.room=l;for(let c=0;c<Xi;c++)this.motes.push({x:0,y:0,vx:0,vy:0,age:9,life:0,paper:c<9?Qt[c%Qt.length]:0,seed:c*.618%1})}motes=[];wind={x:0,y:0};windLine={x:0,y:0,z:.2,size:.34,stretch:2.2,life:.75,shape:M.streak,color:16777215,alpha:.5};step={x:0,y:0,size:0,grow:1.8,life:0,drag:5,shape:M.puff,color:16774886,alpha:.85,z:.75};spray={x:0,y:0,size:0,life:.4,gravity:14,shape:M.drop,color:11068159};trail={x:0,y:0,size:0,grow:.3,life:.45,shape:M.drop,color:8844684,alpha:.85};rain={x:0,y:0,vy:-5,size:.06,stretch:.5,life:.4,shape:M.drop,color:8369384};smoke={x:0,y:0,size:0,grow:1.7,life:0,drag:4,shape:M.puff,color:0};coal={x:0,y:0,size:0,grow:.3,life:0,shape:M.star,color:0,light:.4};flasks=new Array(13);flaskCount=0;splash={x:0,y:0,size:.24,grow:2.2,life:.28,shape:M.ring,color:4771400};spill={x:0,y:0,size:0,grow:.15,life:.36,gravity:16,shape:M.drop,color:0};fanTick=0;stepTick=0;fireTick=0;clear(){this.flaskCount=0,this.stepTick=this.fanTick=this.fireTick=0,this.sparks.clear(),this.back.clear(),this.lights.clear()}on(t,s){const e=this.sparks,{x:i,y:a}=t;switch(t.type){case"jump":this.actors.heroSquash(4.6),this.dust(i,a,5,1.6);break;case"land":this.actors.heroSquash(-Math.min(6.5,(t.value??8)*.45)),this.dust(i,a,6,2.6);break;case"blow":for(let n=0;n<4;n++)e.add({x:i-s.player.facing*.08,y:a+.24,vx:s.player.facing*e.rand(3,7),vy:e.rand(-2.4,-.4),size:e.rand(.04,.09),life:e.rand(.2,.4),drag:4,shape:M.drop,color:15137791,alpha:.9});break;case"trap":this.bubbles.poke(t.id,9),e.add({x:i,y:a,size:.6,grow:1.9,life:.3,shape:M.ring,color:16777215,alpha:.9}),this.starBurst(i,a,6,16774848,4.5,.15),this.lights.flash(i,a,1.6,[.7,.95,1],{power:1.2,radius:2.6,life:.25});break;case"bounce":this.bubbles.poke(t.id,-12),this.actors.heroSquash(6),e.add({x:i,y:a+.45,size:.45,grow:2.2,life:.26,stretch:1.8,shape:M.ring,color:16777215,alpha:.75});break;case"pop":this.pop(t);break;case"escape":for(let n=0;n<8;n++)this.puff(i,a,e.rand(0,X),e.rand(2,4),16763325,.2);e.add({x:i,y:a,size:.7,grow:1.6,life:.25,shape:M.tear,color:16777215}),this.cam.shake(.3);break;case"block":this.starBurst(i,a,8,16777215,5,.16),e.add({x:i,y:a,size:.5,grow:1.8,life:.22,shape:M.tear,color:16777215});break;case"water":this.element(i,a,"water");for(let n=0;n<18;n++){const r=e.rand(0,X);e.add({x:i,y:a,vx:Math.cos(r)*e.rand(2,7),vy:Math.sin(r)*e.rand(2,6)+2,size:e.rand(.07,.17),life:e.rand(.4,.8),gravity:18,shape:M.drop,color:5815798})}break;case"lightning":this.element(i,a,"lightning");for(let n=0;n<2;n++)e.add({x:0,y:a,size:.72,stretch:et/2/.72,life:.42+n*.08,delay:n*.05,shape:M.bolt,color:16765471,light:.35,z:1.5});for(let n=0;n<16;n++)e.add({x:e.rand(-7.6,7.6),y:a+e.rand(-.3,.3),vx:e.rand(-2,2),vy:e.rand(-4,5),size:e.rand(.1,.2),grow:.2,life:e.rand(.25,.55),delay:e.rand(0,.15),gravity:9,spin:6,shape:M.star,color:16768845});for(const n of[-6,-2,2,6])this.lights.flash(n,a,1.8,[1,.9,.45],{power:1.3,radius:4.5,life:.4,delay:Math.abs(n-i)*.012});this.cam.shake(.6),this.cam.kick(.5);break;case"fire":this.element(i,a,"fire");for(let n=0;n<12;n++)this.ember(i+e.rand(-.4,.4),a+e.rand(-.4,.4),4);break;case"kill":this.starBurst(i,a,9,16773280,6,.2);for(let n=0;n<6;n++)this.puff(i,a,e.rand(0,X),e.rand(1.5,3.5),16777215,.24);this.lights.flash(i,a,1.6,[1,.9,.7],{power:1.8,radius:3,life:.25});break;case"windup":this.actors.squash(t.id,-3);break;case"shoot":e.add({x:i,y:a,size:.22,grow:2,life:.18,shape:M.ring,color:16773584});break;case"loot":{const n=t.loot==="gem"?[16736122,5618175,6283402,16763197,12614655,16751932][t.variant??0]:16769658;this.starBurst(i,a,7,n,4,.16),e.add({x:i,y:a,size:.35,grow:2.2,life:.28,shape:M.ring,color:n,alpha:.9});break}case"extend":this.confetti(i,a,46,11),this.lights.flash(i,a,2,[1,.85,.4],{power:3,radius:7,life:.7}),this.cam.kick(.8);break;case"hurry":this.cam.shake(.5);break;case"boss_aim":case"boss_dash":e.add({x:i,y:a,size:1.1,grow:.25,life:.42,shape:M.ring,color:t.type==="boss_dash"?16734794:8257418,z:2.6});break;case"boss_shot":this.baron.threw();for(let n=0;n<7;n++)this.puff(i,a,e.rand(0,X),e.rand(1,3),13238210,.2);break;case"boss_hit":this.baron.struck(),this.starBurst(i,a,16,16770666,9,.26);for(let n=0;n<10;n++)this.puff(i,a,e.rand(0,X),e.rand(2,5),16052458,.34);this.lights.flash(i,a,3,[1,.9,.5],{power:4,radius:5,life:.35}),this.cam.shake(.65),this.cam.kick(.6);break;case"boss_phase":this.baron.phaseChanged();for(let n=0;n<16;n++)this.puff(i,a,e.rand(0,X),e.rand(3,7),16777215,.4);this.cam.shake(.7);break;case"boss_defeat":for(let n=0;n<6;n++){const r=e.rand(-1.6,1.6),l=e.rand(-1.4,1.4);e.add({x:i+r,y:a+l,size:.9,grow:2.4,life:.4,delay:n*.16,shape:M.ring,color:16774084,z:2.6});for(let c=0;c<6;c++)e.add({x:i+r,y:a+l,vx:e.rand(-5,5),vy:e.rand(-3,6),size:e.rand(.3,.55),grow:1.5,life:e.rand(.5,.9),delay:n*.16,drag:3,shape:M.puff,color:c%2?16777215:16767392,z:2.5});this.lights.flash(i+r,a+l,3,[1,.8,.45],{power:4,radius:6,life:.4,delay:n*.16})}this.confetti(i,a,80,13),this.cam.shake(1),this.cam.kick(1.2);break;case"player_hurt":this.actors.heroSquash(-7),this.starBurst(i,a+.4,9,16773242,6,.24),e.add({x:i,y:a,size:.6,grow:2.4,life:.3,shape:M.ring,color:16747386}),this.cam.shake(.75);break;case"stage_clear":this.confetti(-5,5,30,6),this.confetti(5,5,30,6);break}}pop(t){const s=this.sparks,{x:e,y:i}=t,a=t.order??0,n=Math.min(1,a/7),r=(t.combo??0)>0,l=r?x.trapR:x.bubbleR;s.add({x:e,y:i,size:l*1.02,grow:1.5+n*.35,life:.22,shape:M.tear,color:16777215}),((t.total??1)>1||r)&&s.add({x:e,y:i,size:l*.8,grow:2.1+n,life:.3,shape:M.ring,color:n>.4?16773288:16777215,alpha:.8});const c=r?9:5;for(let d=0;d<c;d++){const h=(d+s.rand())/c*X,p=s.rand(2.4,4.6)*(1+n*.5);s.add({x:e+Math.cos(h)*l*.9,y:i+Math.sin(h)*l*.9,vx:Math.cos(h)*p,vy:Math.sin(h)*p,size:s.rand(.12,.26),life:s.rand(.26,.5),drag:3.5,gravity:4,turn:h+Math.PI/2,spin:s.rand(-5,5),shape:M.shred,color:Us[d%Us.length],alpha:.95})}for(let d=0;d<(r?12:6);d++){const h=s.rand(0,X),p=s.rand(3,8);s.add({x:e+Math.cos(h)*l*.8,y:i+Math.sin(h)*l*.8,vx:Math.cos(h)*p,vy:Math.sin(h)*p+1,size:s.rand(.035,.085),life:s.rand(.3,.6),gravity:15,drag:1.2,shape:M.drop,color:Ce[t.elem??"normal"]===16777215?14087423:Ce[t.elem??"normal"]})}r&&(this.starBurst(e,i,6+Math.round(n*6),[16777215,16773792,16765527,16754237,16743818][Math.min(4,(t.combo??1)-1)],6+n*4,.18+n*.1),this.lights.flash(e,i,1.8,[1,.92-n*.15,.8-n*.4],{power:1.8+n*1.6,radius:3.4,life:.28}),(t.combo??0)>=3&&this.confetti(e,i,7,8),this.cam.shake(.22+Math.min(.5,(t.combo??0)*.1)),this.cam.kick(.12+(t.combo??0)*.1))}element(t,s,e){const i=Ce[e];this.sparks.add({x:t,y:s,size:.7,grow:2.8,life:.32,shape:M.ring,color:i}),this.sparks.add({x:t,y:s,size:1.5,grow:1.4,life:.24,shape:M.glow,color:i,alpha:.45,light:.4}),this.lights.flash(t,s,1.8,[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],{power:1.3,radius:4.5,life:.4}),this.cam.shake(.4)}dust(t,s,e,i){const a=this.sparks;for(let n=0;n<e;n++){const r=n%2?1:-1,l=this.step;l.x=t+r*.15,l.y=s+.08,l.vx=r*a.rand(.5,1)*i,l.vy=a.rand(.3,1.1),l.size=a.rand(.09,.16),l.life=a.rand(.25,.42),a.add(l)}}puff(t,s,e,i,a,n){const r=this.sparks,l=this.smoke;l.x=t,l.y=s,l.vx=Math.cos(e)*i,l.vy=Math.sin(e)*i,l.size=n*r.rand(.7,1.2),l.life=r.rand(.35,.6),l.color=a,r.add(l)}starBurst(t,s,e,i,a,n){const r=this.sparks,l=r.rand(0,X);for(let c=0;c<e;c++){const d=l+c/e*X,h=a*r.rand(.6,1.1);r.add({x:t,y:s,vx:Math.cos(d)*h,vy:Math.sin(d)*h,size:n*r.rand(.7,1.25),grow:.2,life:r.rand(.3,.55),drag:4,spin:r.rand(-7,7),shape:M.star,color:i,light:.25})}}ember(t,s,e){const i=this.sparks,a=this.coal;a.x=t,a.y=s,a.vx=i.rand(-1,1)*e*.4,a.vy=i.rand(.4,1)*e,a.size=i.rand(.05,.11),a.life=i.rand(.35,.7),a.color=i.rand()<.5?16757053:16742958,i.add(a)}confetti(t,s,e,i){const a=this.sparks;for(let n=0;n<e;n++){const r=a.rand(.15,.85)*Math.PI,l=i*a.rand(.3,1);a.add({x:t,y:s,vx:Math.cos(r)*l,vy:Math.sin(r)*l,size:a.rand(.07,.13),stretch:1.6,life:a.rand(1,1.9),gravity:9,drag:2,turn:a.rand(0,X),spin:a.rand(-6,6),shape:M.paper,color:Qt[n%Qt.length]})}}flaskImpacts(t){const s=this.sparks;for(let e=0;e<this.flaskCount;e++){const i=this.flasks[e];if(i.alive||!t.boss?.alive)continue;const a=i.y<=E+.25,n=Math.abs(i.x)>et/2-.2,r=i.x,l=a?E+.04:i.y,c=this.splash;c.x=r,c.y=l,c.turn=n?Math.PI/2:0,c.stretch=a||n?2.1:1,s.add(c);for(let d=0;d<8;d++){const h=this.spill;h.x=r+(n?0:s.rand(-.17,.17)),h.y=l+(a?0:s.rand(-.17,.17)),h.vx=n?-Math.sign(r)*s.rand(1,4):s.rand(-3.5,3.5),h.vy=a?s.rand(1.8,5.5):s.rand(-2.5,4),h.color=d%3?7396421:15400856,h.size=s.rand(.075,.16),s.add(h)}}this.flaskCount=0}breath(t,s){const e=this.actors.mouth;for(const i of t.bubbles){if(!i.alive||i.phase!=="blow")continue;const a=(1-s)/60,n=Math.max(0,i.age-a);if(n>=.064)continue;const r=i.px+(i.x-i.px)*s-e.x,l=i.py+(i.y-i.py)*s-e.y,c=Math.hypot(r,l),d=Math.max(.22,i.r-3*a),h=c-d*.78;if(h<=0||c>1.45)continue;const p=Math.max(0,(n-.03)/.034),u=h*.5,f=.14*(1-.42*p);this.sparks.draw(M.neck,e.x+r*u/c,e.y+l*u/c,1.8,f,12840447,1-p,Math.atan2(l,r),u/f)}}frame(t,s,e,i,a){const n=this.sparks;this.flaskCount&&this.flaskImpacts(t),t.player.blowAnim>0&&!t.player.hurt&&this.breath(t,e);for(const h of this.motes)this.mote(h,s,i);for(const h of t.stage.wind.gather){this.back.draw(M.glow,h.x,h.y,-.9,1.5+.12*Math.sin(a*1.7),16774863,.34,0,1,0,0,.35);for(let p=0;p<12;p++){const u=(a*.22+p/12)%1,f=.3+2.1*(1-u)*(1-u*.4),m=p*2.399+a*.5+u*3.2;this.back.draw(M.star,h.x+Math.cos(m)*f,h.y+Math.sin(m)*f*.72,-.9,.055+.055*Math.sin(u*Math.PI),16776688,Math.sin(u*Math.PI)*.9,m,1,0,0,.4)}}if(this.fanTick-=i,this.fanTick<=0){this.fanTick+=.16;for(const h of this.room.fanList){const p=this.windLine;p.x=h.x+n.rand(-.35,.35)+h.dx*.6,p.y=h.y+n.rand(-.3,.3)+h.dy*.5,p.vx=h.dx*(2+h.power*1.6),p.vy=h.dy*(2+h.power*1.6),p.turn=Math.atan2(h.dy,h.dx),this.back.add(p)}}const r=t.player;r.onGround&&Math.abs(r.vx)>4&&(this.stepTick-=i*Math.abs(r.vx)),r.onGround&&Math.abs(r.vx)>4&&this.stepTick<=0&&(this.stepTick+=1.83,this.dust(r.px+(r.x-r.px)*e-r.facing*.2,r.py+(r.y-r.py)*e-x.playerHalfH,2,.8));for(const h of t.hazards)h.kind!=="water"||!h.alive||h.age<0||n.draw(M.waterEdge,h.px+(h.x-h.px)*e,h.py+(h.y-h.py)*e+.14,1,this.waterSize(h.age,h.life),2056094,.9,0,1.12,h.id*.37);for(const h of t.hazards){if(!h.alive||h.age<0)continue;const p=h.px+(h.x-h.px)*e,u=h.py+(h.y-h.py)*e;if(h.kind==="water"){if(n.draw(M.water,p,u+.14,1.01,this.waterSize(h.age,h.life),4172272,.95,0,1.12,h.id*.37),n.rand()<i*14){const f=this.spray;f.x=p,f.y=u+.3,f.vx=h.vx*.3+n.rand(-1,1),f.vy=n.rand(1,3.4),f.size=n.rand(.05,.1),n.add(f)}}else if(h.kind==="fire"){const f=h.grounded?Math.min(1,h.age*6)*Math.min(1,h.life*2.2):.8,m=(.52+.1*Math.sin(a*13+h.id*2.1))*f;n.draw(M.flame,p,u-.22+m,.7+h.id%3*.08,m,16742958,1,0,.92,h.id*.31%1)}else if(h.kind==="flask"&&(this.flaskCount<this.flasks.length&&(this.flasks[this.flaskCount++]=h),n.draw(M.glow,p,u,1,.85,7208826,.5,0,1,0,0,.5),n.rand()<i*24)){const f=this.trail;f.x=p,f.y=u,f.vx=n.rand(-.5,.5),f.vy=n.rand(-.5,.5),f.size=n.rand(.07,.14),n.add(f)}}if(this.fireTick-=i,this.fireTick<=0){this.fireTick+=.07;let h=0;for(const p of t.hazards)p.kind==="fire"&&p.alive&&(n.rand()<.35&&this.ember(p.x,p.y,2.4),h++);h>24&&(this.fireTick+=.05)}let l=0;for(const h of t.hazards)h.kind==="fire"&&h.alive&&l++%3===0&&this.lights.hold(h.x,h.y+.3,1.2,Yi,.9+.2*Math.sin(a*17+h.id),2.4);const c=t.boss;if(c?.alive&&(c.mode==="aim"||c.mode==="dash_warn")){const h=c.mode==="dash_warn",p=c.px+(c.x-c.px)*e+(h?0:c.facing*1.7),u=c.py+(c.y-c.py)*e-(h?0:.1),f=Math.max(0,c.modeTime-(1-e)/60),m=c.mode==="aim"?5232996:16734794;for(let g=0;g<9;g++){const b=(h?1.55:.6)+g*.75+f*3%.75;n.draw(M.drop,p+c.aimX*b,u+c.aimY*b,1.6,.13*(1-g*.07),m,Math.min(1,f*6)*(1-g*.08))}}c&&!c.alive&&c.y>-7&&n.rand()<i*22&&this.puff(c.x+n.rand(-.8,.8),c.y+.8,Math.PI/2,2,7169392,.4);const d=t.cloud;d.active&&n.rand()<i*10&&(this.rain.x=d.px+(d.x-d.px)*e+n.rand(-.6,.6),this.rain.y=d.py+(d.y-d.py)*e-.4,n.add(this.rain))}waterSize(t,s){return .4*Math.min(1,t*7)*Math.min(1,s*4)}mote(t,s,e){const i=this.sparks;if(t.age+=e,t.age>=t.life){const l=t.life===0;t.x=i.rand(-7.8,7.8),t.y=i.rand(E,ei/2-1),t.life=i.rand(3.5,7),t.age=l?i.rand(0,t.life):0,t.vx=t.vy=0}ss(s,t.x,t.y,this.wind);const a=1-Math.exp(-e*2.5);t.vx+=(this.wind.x*1.15-t.vx)*a,t.vy+=(this.wind.y*1.15+Math.sin(t.age*2.3+t.seed*9)*.25-t.vy)*a,t.x+=t.vx*e,t.y+=t.vy*e;const n=t.age/t.life,r=Math.min(1,Math.min(n*6,(1-n)*6));t.paper?this.back.draw(M.paper,t.x,t.y,-.9,.085,t.paper,.85*r,t.age*1.4+t.seed*6,1.9,t.seed):this.back.draw(M.glow,t.x,t.y,-.9,.06+t.seed*.05,16776166,.85*r,0,1,0,0,.3)}}const Z=1/40,ut=-.42,Fs=-2.6,Be=-1.1,We=.5,Ds=E+We,Ve=E+.75,Qi=.185,Zi=o=>`${location.pathname.includes("/games/")?"../":"./"}art/aero-pop/${o}.webp`;async function Ji(){const o=new Na,t=async c=>{const d=await o.loadAsync(Zi(c));return d.colorSpace=$a,d.generateMipmaps=!0,d.minFilter=pa,d},[s,e,i,a,n,r,l]=await Promise.all(["room-wood","room-mint","room-candy","room-boss","front-curtain","front-blocks","front-ball"].map(t));return{rooms:{wood:s,mint:e,candy:i,boss:a},curtain:n,blocks:r,ball:l}}const to=`${ya}${xe}
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    projectShadow(world, vec3(0.0, 0.0, 1.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,eo=`${va}${xe}
  uniform sampler2D uPicture;
  uniform vec4 uFrame; // left, bottom, width, height of the picture in the room
  uniform vec3 uTop;
  uniform vec3 uBottom;
  uniform vec3 uHaze;
  varying vec3 vWorld;
  /** The wall is far behind the shelves, so their shadows arrive blurred: a turned spiral of reads, no hard edge. */
  float farShadow() {
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      c.z += directionalLightShadows[0].shadowBias;
      float turn = 6.28318 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float sum = 0.0;
      for (int i = 0; i < ${tt.lite?8:16}; i++) {
        float k = (float(i) + 0.5) / ${tt.lite?"8.0":"16.0"};
        float a = float(i) * 2.39996 + turn;
        sum += step(c.z, unpackRGBAToDepth(textureLod(directionalShadowMap[0], c.xy + vec2(cos(a), sin(a)) * sqrt(k) * 0.021, 0.0)));
      }
      return sum / ${tt.lite?"8.0":"16.0"};
    #else
      return 1.0;
    #endif
  }
  void main() {
    vec2 uv = (vWorld.xy - uFrame.xy) / uFrame.zw;
    vec3 c = texture2D(uPicture, clamp(uv, 0.002, 0.998)).rgb;
    c = mix(c, uTop, smoothstep(0.86, 1.0, uv.y));
    c = mix(uBottom, c, smoothstep(0.0, 0.05, uv.y));
    // Continue the painted floor down a tall screen with perspective boards
    // and a soft contact shadow under the foreground toys.
    float apron = 1.0 - smoothstep(-0.04, 0.06, uv.y);
    if (apron > 0.0) {
      float depth = max(0.0, -vWorld.y - 6.35);
      float x = vWorld.x / (1.0 + depth * 0.095);
      float seam = 1.0 - smoothstep(0.0, 0.045, abs(fract(x / 2.65 + 0.5) - 0.5));
      float shaft = smoothstep(0.4, 0.85, sin(x * 1.65 + depth * 0.44));
      vec2 q = vec2(abs(vWorld.x) - 6.65, vWorld.y + 11.4) / vec2(2.65, 0.62);
      vec3 wood = uBottom * (1.16 - 0.04 * depth - seam * 0.14 + 0.12 * shaft);
      wood *= 1.0 - 0.47 * exp(-dot(q,q));
      c = mix(c, wood, apron);
    }
    c = mix(c, uHaze, 0.105);
    float shade = farShadow();
    shade = mix(1.0, shade, smoothstep(${(Ve-.9).toFixed(2)}, ${(Ve+.6).toFixed(2)}, vWorld.y)); // the painted floor keeps its own light
    c *= mix(vec3(0.80, 0.82, 0.90), vec3(1.0), shade);
    c += c * vPoolLight() * 0.35;
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`.replace("vPoolLight()","poolLight(vWorld, vec3(0.0, 0.0, 1.0))"),so={wood:{top:10275306,bottom:14723176,haze:15266554},mint:{top:12180678,bottom:14922362,haze:15661040},candy:{top:15909060,bottom:15118974,haze:16642286},boss:{top:11117270,bottom:14260842,haze:15788278}};class ao{constructor(t,s,e,i,a){this.pictures=a,this.wallUniforms={uPicture:{value:a.rooms.wood},uFrame:{value:new da},uTop:{value:new _t},uBottom:{value:new _t},uHaze:{value:new _t}},this.wall=new wt(new de(90,90),wa({uniforms:this.wallUniforms,vertexShader:to,fragmentShader:eo})),this.wall.position.z=Fs,this.wall.receiveShadow=!0,this.wall.renderOrder=-10,t.add(this.wall);for(const r of["wood","mint","candy"])for(const[l,c]of[["l",10],["m",80],["r",10],["bracket",24],["floor_l",3],["floor_m",40],["floor_r",3],["post",2]]){const d=`${r}_${l}`;this.pieces.set(d,new vt(t,s.get(`stage.${d}`),e,{cap:c,outline:i,shadow:l!=="post"}))}this.fanHead=new vt(t,s.get("stage.fan"),e,{cap:6,outline:i}),this.fanBase=new vt(t,s.get("stage.fan_base"),e,{cap:6,outline:i});const n=(r,l,c)=>{const d=r.image,h=new wt(new de(l,l*d.height/d.width),new qa({map:r,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return h.renderOrder=c,t.add(h),this.front.push(h),h};n(a.curtain,3.5,30).scale.x=-1,n(a.curtain,3.5,30),n(a.blocks,3.5,31),n(a.ball,3.5,31),this.front[0].material.side=Da}wall;wallUniforms;pieces=new Map;fanHead;fanBase;fans=[];front=[];pose={};build(t,s){const e=t.boss?"boss":t.theme,i=so[e];this.wallUniforms.uPicture.value=this.pictures.rooms[e],this.wallUniforms.uTop.value.set(i.top),this.wallUniforms.uBottom.value.set(i.bottom),this.wallUniforms.uHaze.value.set(i.haze);for(const n of this.pieces.values())n.begin();const a=(n,r,l,c,d,h,p,u,f)=>{const m=Z,g=v=>this.pieces.get(`${t.theme}_${n}${v}`),b=r+(h?u:0),k=l-(p?u:0);h&&g("l").add(b,c-f,d,0,{scale:m}),p&&g("r").add(k,c-f,d,0,{scale:m});const y=Math.max(1,Math.round(k-b)),w=(k-b)/y;for(let v=0;v<y;v++)g("m").add(b+w*(v+.5),c-f,d,0,{scale:m,sx:m*w*1.002,sy:m})};for(const n of t.shelves){a("",n.x-n.w/2,n.x+n.w/2,n.y,ut,!0,!0,.4,.5);const r=Math.min(n.w*.3,n.w/2-.75);for(const l of[-1,1])this.pieces.get(`${t.theme}_bracket`).add(n.x+l*r,n.y-.5,ut,0,{scale:Z})}t.wrapVertical?(a("floor_",-8.4,-pe,E,ut,!1,!0,.5,1),a("floor_",pe,8.4,E,ut,!0,!1,.5,1)):a("floor_",-8.4,8.4,E,ut,!1,!1,0,1);for(const n of[-1,1])this.pieces.get(`${t.theme}_post`).add(n*8.32,E-.2,ut-.1,0,{scale:Z,sx:Z*.72,sy:Z});this.placeFans(t,s);for(const n of this.pieces.values())n.end()}placeFans(t,s){this.fans.length=0;const e={x:0,y:0},i=(a,n)=>t.shelves.some(r=>Math.abs(r.x-a)<r.w/2+.7&&r.y>n-.9&&r.y<n+1.5);this.fanBase.begin();for(const a of[-1,1]){let n=0;for(const r of[1.3,.4,2.2,-1.2,3.2])!n&&!i(a*7.1,r)&&(n=r);for(const r of n?[Ds,n]:[Ds]){const l=a*(r===n?7.55:7.3);ss(s,l,r,e);const c=Math.hypot(e.x,e.y);if(c<.35)continue;const d=e.x/c,h=e.y/c,u=d>0||d===0&&a<0?.42:Math.PI-.42;this.fans.push({x:l,y:r,dx:d,dy:h,power:c,angle:u,tilt:Math.max(-.6,Math.min(1.1,Math.atan2(h,Math.abs(d))))}),this.fanBase.add(l,r-We,Be,u,{scale:Z}),r===n&&this.pieces.get(`${t.theme}_bracket`).add(l+a*.12,r-We,Be,0,{scale:Z,sx:Z*2.2,sy:Z*.8})}}this.fanBase.end()}update(t,s){const e=this.fanHead;e.begin();for(const y of this.fans){const w=this.pose;w.scale=Z,w.tilt=y.tilt,w.spin=t*(5+y.power*6),e.add(y.x,y.y,Be,y.angle,w)}e.end();const i=1-Fs/s.camera.position.z,a=Math.max(25.4,s.viewW*i*1.03),n=a/1.5;this.wallUniforms.uFrame.value.set(-a/2,Ve-n*Qi,a,n);const r=s.viewW/2,l=s.centerY-s.viewH/2,c=s.centerY+s.viewH/2,d=r-8.5,h=Math.sin(t*.8)*.05,[p,u,f,m]=this.front,g=p.geometry.parameters.height;p.visible=u.visible=d>1.6,p.scale.y=u.scale.y=1.02,p.position.set(-r+.62+h,c-g*.5+.2,.9),u.position.set(r-.62+h,c-g*.5+.2,.9);const b=s.viewH>17;f.visible=m.visible=d>1.6||b;const k=b?1.6:1;if(f.scale.setScalar(k),m.scale.setScalar(k),b){const y=Math.min(l+5.7,E-3.9);f.position.set(-r+2,y,.9),m.position.set(r-1.9,y-.3,.9)}else f.position.set(-r+1.05,l+1.15,.9),m.position.set(r-1,l+.95,.9)}get fanList(){return this.fans}}const io=["hero","critters","baron","loot","stage"],Ns=[-.42,.95,.95];class as{constructor(t,s,e){this.mount=t,this.models=s,this.gl=new Wa({antialias:!0,alpha:!0,powerPreference:"high-performance"}),xi(this.gl),this.gl.domElement.style.cssText="display:block;width:100%;height:100%",t.appendChild(this.gl.domElement),j.uNoise.value=Ei(),ui({sun:16773330,sunPower:1.18,sky:13952255,skyPower:.62,bounce:14728084,bouncePower:.46,dir:Ns,mirror:[11898218,16774372,10274542]});const i=new Va(16777215,1);i.castShadow=!0,i.position.set(...Ns).normalize().multiplyScalar(26),i.shadow.mapSize.setScalar(tt.lite?1024:2048),i.shadow.bias=-.0012,i.shadow.normalBias=.02,Object.assign(i.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:8,far:44}),this.scene.add(i,i.target),this.room=new ao(this.scene,s,this.lit,this.ink,e),this.actors=new Ci(this.scene,s,this.lit,this.ink,this.cam),this.baron=new Gi(this.scene,s,this.lit,this.ink,this.cam),this.back=new Gs(this.scene,this.cam,160,-5),this.bubbles=new qi(this.scene,this.cam),this.sparks=new Gs(this.scene,this.cam,tt.lite?420:900),this.effects=new Ki(this.sparks,this.back,this.lights,this.cam,this.actors,this.baron,this.bubbles,this.room),this.resize(),new ResizeObserver(()=>this.resize()).observe(t)}cam=new $i;gl;models;scene=new cs;lights=new gi(12);actors;baron;bubbles;room;sparks;back;effects;lit=wi();ink=ki();middle={x:0,z:0};width=1;height=1;time=0;alpha=0;static async create(t){const[s,e]=await Promise.all([fi("aero-pop",io),Ji()]);return new as(t,s,e)}resize(){this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight),this.gl.setPixelRatio(Math.min(tt.lite?1.75:2,devicePixelRatio||1)),this.gl.setSize(this.width,this.height,!1),this.cam.resize(this.width,this.height)}async warm(t){this.build(t),await this.gl.compileAsync(this.scene,this.cam.camera);const s=[];this.scene.traverse(e=>{e instanceof Ue&&!e.visible&&(e.visible=!0,e.count=1,s.push(e))}),this.gl.render(this.scene,this.cam.camera);for(const e of s)e.visible=!1}build(t){this.actors.clear(),this.baron.clear(),this.bubbles.clear(),this.effects.clear(),this.room.build(t.stage,t.wind)}on(t,s){this.effects.on(t,s)}frame(t,s,e){s!==null&&(this.alpha=s);const i=this.alpha;this.time+=e;const a=this.time;j.uTime.value=a,this.cam.update(e),this.room.update(a,this.cam),this.actors.update(t,i,e,a),this.baron.update(t,i,e,a),this.bubbles.update(t.bubbles,i,e,a,!!t.boss),this.back.begin(e,a),this.sparks.begin(e,a),this.effects.frame(t,t.wind,i,e,a),this.back.end(),this.sparks.end(),this.lights.frame(a,this.middle),this.gl.info.reset(),this.gl.render(this.scene,this.cam.camera)}project(t,s,e){return this.cam.project(t,s,this.width,this.height,e)}portrait(t,s,e){const i=this.models.get(t).clone();i.computeBoundingBox();const a=i.boundingBox,n=a.getCenter(new F),r=Math.max(a.max.y-a.min.y,(a.max.z-a.min.z)*.95,(a.max.x-a.min.x)*.75)*1.12,l=new cs,c=new wt(i,this.lit);c.rotation.y=-e,c.position.set(-n.x*Math.cos(e)+n.z*Math.sin(e),-n.y,0);const d=new wt(i,this.ink);d.position.copy(c.position),d.rotation.copy(c.rotation),l.add(c,d);const h=new ga(14,1,1,5e3);h.position.set(0,r*.35,r/2/Math.tan(7*Math.PI/180)),h.lookAt(0,0,0);const p=j.uInkWidth.value;j.uInkWidth.value=r*.018;const u=this.gl.shadowMap.enabled;this.gl.shadowMap.enabled=!1,this.gl.setPixelRatio(1),this.gl.setSize(s,s,!1),this.gl.render(l,h);const f=this.gl.domElement.toDataURL();return this.gl.shadowMap.enabled=u,j.uInkWidth.value=p,this.resize(),f}stats(){const t=this.gl.info;return{calls:t.render.calls,triangles:t.render.triangles,programs:t.programs?.length??0}}}const qs=.05;function Gt(o,t,s,e,i,a=!1){if(t.vy>0)return!1;const n=i-e,r=t.y-e;if(!a){const c=o.stage.shelves;let d=-1/0;for(let h=0;h<c.length;h++){const p=c[h];n>=p.y-qs&&r<=p.y&&Math.abs(t.x-p.x)<=p.w*.5+s*.6&&p.y>d&&(d=p.y)}if(d>-1/0)return t.y=d+e,t.vy=0,!0}return(!o.stage.wrapVertical||Math.abs(t.x)>=pe)&&r<=E&&(!o.stage.wrapVertical||n>=E-qs)?(t.y=E+e,t.vy=0,!0):!1}function is(o,t,s){return o.stage.wrapVertical&&t.y<E-1?(t.y=st+.6,t.px=t.x,t.py=t.y,t.vy<-6&&(t.vy=-6),!0):!1}const Zt=et*.5-.45,oo=8;function fe(o){if(o.boss!==null&&o.boss.alive)return!1;for(let t=0;t<o.enemies.length;t++)if(o.enemies[t].alive)return!1;return!0}function $s(o){const t=E+x.playerHalfH;return{x:-4.2,y:t,px:-4.2,py:t,vx:0,vy:0,facing:1,onGround:!0,coyote:x.coyote,jumpBuffer:0,jumping:!1,dropTimer:0,lives:o,invuln:0,hurt:0,blowCooldown:0,blowAnim:0,bounceGrace:0,sneakers:!1,candy:!1,runDist:0}}function Ws(o,t,s){const e=t-o;return Math.abs(e)<=s?t:o+Math.sign(e)*s}function no(o,t,s){const e=o.player;e.invuln>0&&(e.invuln=Math.max(0,e.invuln-t)),e.blowCooldown>0&&(e.blowCooldown=Math.max(0,e.blowCooldown-t)),e.blowAnim>0&&(e.blowAnim=Math.max(0,e.blowAnim-t)),e.bounceGrace>0&&(e.bounceGrace=Math.max(0,e.bounceGrace-t)),e.dropTimer>0&&(e.dropTimer=Math.max(0,e.dropTimer-t));const i=e.hurt>0;e.hurt>0&&(e.hurt=Math.max(0,e.hurt-t)),e.onGround?e.coyote=x.coyote:e.coyote>0&&(e.coyote=Math.max(0,e.coyote-t)),e.jumpBuffer>0&&(e.jumpBuffer=Math.max(0,e.jumpBuffer-t));let a=!1;if(i)e.vx=Ws(e.vx,0,oo*t);else{const h=Math.abs(s.moveX)>.01?Math.max(-1,Math.min(1,s.moveX)):(s.right?1:0)-(s.left?1:0);h>.05?e.facing=1:h<-.05&&(e.facing=-1);const p=e.sneakers?x.bootsSpeed:x.runSpeed,u=h*p,f=e.onGround?Math.abs(h)<=.01||u*e.vx<0?x.groundBrake:x.groundAccel:x.airAccel;e.vx=Ws(e.vx,u,f*t),s.jumpPressed&&(s.down&&e.onGround&&e.y-x.playerHalfH>E+.05?(e.dropTimer=.2,e.onGround=!1,e.coyote=0,e.jumpBuffer=0,e.jumping=!1,a=!0):e.jumpBuffer=x.jumpBuffer),e.jumping&&(e.vy<=0?e.jumping=!1:s.jumpHeld||(e.vy*=x.jumpCut,e.jumping=!1)),!a&&e.jumpBuffer>0&&e.coyote>0&&(e.vy=x.jumpSpeed,e.onGround=!1,e.coyote=0,e.jumpBuffer=0,e.jumping=!0,o.emit("jump",e.x,e.y-x.playerHalfH))}let n=e.vy>0?x.gravity:x.fallGravity;!e.onGround&&!i&&s.jumpHeld&&Math.abs(e.vy)<2.2&&(n*=.5),e.vy=Math.max(-15,e.vy-n*t);const r=e.y;e.x+=e.vx*t,e.y+=e.vy*t,e.x<-Zt?(e.x=-Zt,e.vx=0):e.x>Zt&&(e.x=Zt,e.vx=0);const l=st-x.playerHalfH;e.y>l&&(e.vy>0||!o.stage.wrapVertical)&&(e.y=l,e.vy>0&&(e.vy=0));const c=-e.vy,d=Gt(o,e,x.playerHalfW,x.playerHalfH,r,e.dropTimer>0);e.onGround=d,d&&(e.jumping=!1,c>4&&o.emit("land",e.x,e.y-x.playerHalfH,{value:c}),!i&&e.jumpBuffer>0&&(e.vy=x.jumpSpeed,e.onGround=!1,e.coyote=0,e.jumpBuffer=0,e.jumping=!0,o.emit("jump",e.x,e.y-x.playerHalfH))),is(o,e),e.onGround&&(e.runDist+=Math.abs(e.vx)*t)}function Ut(o,t,s){const e=o.player;e.invuln>0||o.gameState!=="playing"||fe(o)||(e.lives=Math.max(0,e.lives-1),o.livesLost+=1,e.hurt=x.hurtTime,e.invuln=x.invulnTime,e.vx=(e.x>=t?1:-1)*6,e.vy=7,e.onGround=!1,e.jumping=!1,e.coyote=0,e.jumpBuffer=0,e.sneakers=!1,e.candy=!1,o.emit("player_hurt",e.x,e.y),e.lives<=0&&(o.gameState="lose",o.loseReason=s,o.emit("game_over",e.x,e.y)))}const Ft=8,Pt=.3,Ye=6.5,Rt=.25,Vs=.55,Ie=9,Ea=3.2;function Aa(o,t){for(let s=0;s<o.enemies.length;s++){const e=o.enemies[s];if(e.id===t)return e}return null}function Ys(o,t,s){if(Math.abs(t)>Ft-Rt)return!1;const e=s-Rt;if(Math.abs(e-E)<=.15)return!(o.stage.wrapVertical&&Math.abs(t)<pe);for(let i=0;i<o.stage.shelves.length;i++){const a=o.stage.shelves[i];if(Math.abs(e-a.y)<=.15&&Math.abs(t-a.x)<=a.w*.5)return!0}return!1}function Xs(o,t,s){const e={id:o.newId(),kind:"fire",x:t,y:s,px:t,py:s,vx:0,vy:0,dir:1,age:0,life:Ea,grounded:!0,carryId:0,alive:!0};o.hazards.push(e)}function _e(o,t){if(t.carryId>0){const s=Aa(o,t.carryId);s&&s.alive&&Dt(o,s,2e3),t.carryId=0}t.alive=!1}function ro(o,t){if(t.elem==="lightning"){o.emit("lightning",t.x,t.y,{id:t.id});const s=o.newId();for(let e=0;e<2;e++){const i=e===0?-1:1,a={id:o.newId(),kind:"bolt",x:t.x,y:t.y,px:t.x,py:t.y,vx:24*i,vy:0,dir:i,age:0,life:2,grounded:!1,carryId:0,alive:!0,pairId:s,hitBoss:!1};o.hazards.push(a)}}else if(t.elem==="water"){o.emit("water",t.x,t.y,{id:t.id});const s=t.x>=o.player.x?1:-1;for(let e=0;e<9;e++){const i={id:o.newId(),kind:"water",x:t.x,y:t.y,px:t.x,py:t.y,vx:s*Ye,vy:0,dir:s,age:-e*.05,life:5,grounded:!1,carryId:0,alive:!0,wallHits:0,endTimer:-1,carryTime:0,hitBoss:!1};o.hazards.push(i)}}else if(t.elem==="fire"){o.emit("fire",t.x,t.y,{id:t.id});const s={id:o.newId(),kind:"fire",x:t.x,y:t.y,px:t.x,py:t.y,vx:0,vy:-9,dir:1,age:0,life:4,grounded:!1,carryId:0,alive:!0,spreadTimer:0,spreadLeft:0,spreadRight:0,spreadCount:0,spreadLeftDone:!1,spreadRightDone:!1};o.hazards.push(s)}}function lo(o,t){const s=t.x+t.facing*.6,e=t.y+.1,i={id:o.newId(),kind:"orb",x:s,y:e,px:s,py:e,vx:t.facing*6.4,vy:0,dir:t.facing,age:0,life:2.6,grounded:!1,carryId:0,alive:!0};return o.hazards.push(i),o.emit("shoot",s,e,{id:i.id,dir:t.facing}),i}function Jt(o,t,s,e,i,a){const n=Math.hypot(e,i)||1,r=e/n,l=i/n,c={id:o.newId(),kind:"flask",x:t,y:s,px:t,py:s,vx:r*a,vy:l*a,dir:r>=0?1:-1,age:0,life:4,grounded:!1,carryId:0,alive:!0};return o.hazards.push(c),c}function co(o,t,s){t.age+=s,t.life-=s,t.x+=t.vx*s;const e=Ft-.15;t.x<=-e?(t.x=-e,t.alive=!1):t.x>=e&&(t.x=e,t.alive=!1);const i=t.px<t.x?t.px:t.x,a=t.px>t.x?t.px:t.x,n=i-x.enemyHalfW,r=a+x.enemyHalfW;for(let l=0;l<o.enemies.length;l++){const c=o.enemies[l];!c.alive||c.state==="trapped"||Math.abs(c.y-t.y)<.95&&c.x>=n&&c.x<=r&&Dt(o,c,1500)}if(o.boss&&o.boss.alive&&!t.hitBoss){const l=o.boss.x<i?i:o.boss.x>a?a:o.boss.x;if(Math.hypot(o.boss.x-l,o.boss.y-t.y)<x.bossRadius){if(t.hitBoss=!0,t.pairId)for(let c=0;c<o.hazards.length;c++){const d=o.hazards[c];d.pairId===t.pairId&&(d.hitBoss=!0)}ge(o,2,l,t.y)}}t.life<=0&&(t.alive=!1)}function ho(o,t,s){if(t.age+=s,t.age<0){t.px=t.x,t.py=t.y;return}if(t.life-=s,t.endTimer!==void 0&&t.endTimer>=0&&(t.endTimer-=s,t.endTimer<=0)){_e(o,t);return}const e=t.y;if(t.vy=Math.max(-15,t.vy-x.gravity*s),t.vx=t.dir*Ye,t.x+=t.vx*s,t.y+=t.vy*s,t.grounded=Gt(o,t,Pt,Pt,e),t.y<E-.35){_e(o,t);return}const i=Ft-Pt-.05;if(t.x<=-i||t.x>=i){t.x=t.x<0?-i:i;const a=t.wallHits??0,n=t.grounded&&t.y<=E+Pt+.15;t.dir=t.dir===1?-1:1,t.vx=t.dir*Ye,t.wallHits=a+1,a>=1&&n&&(t.endTimer===void 0||t.endTimer<0)&&(t.endTimer=.5)}if(t.carryId===0)for(let a=0;a<o.enemies.length;a++){const n=o.enemies[a];if(!(!n.alive||n.state!=="active")&&Math.hypot(t.x-n.x,t.y-n.y)<.85){n.state="swept",n.windup=0,t.carryId=n.id,t.carryTime=0;break}}if(t.carryId>0){const a=Aa(o,t.carryId);!a||!a.alive?t.carryId=0:(a.x=t.x,a.y=t.y,a.vx=t.vx,a.vy=t.vy,t.carryTime=(t.carryTime??0)+s,t.carryTime>=1.6&&(Dt(o,a,2e3),t.carryId=0))}o.boss&&o.boss.alive&&!t.hitBoss&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<x.bossRadius+Pt&&(t.hitBoss=!0,ge(o,1,t.x,t.y)),t.life<=0&&_e(o,t)}function po(o,t,s){if(t.age+=s,t.life-=s,t.grounded){if(t.life<=0){t.alive=!1;return}if(t.spreadCount!==void 0&&t.spreadCount>0&&t.spreadCount<Ie&&(!t.spreadLeftDone||!t.spreadRightDone)&&(t.spreadTimer=(t.spreadTimer??0)-s,t.spreadTimer<=0)){if(t.spreadTimer+=.06,!t.spreadLeftDone&&t.spreadCount<Ie){const e=t.spreadLeft??1,i=t.x-e*Vs;Ys(o,i,t.y)?(Xs(o,i,t.y),t.spreadLeft=e+1,t.spreadCount++):t.spreadLeftDone=!0}if(!t.spreadRightDone&&t.spreadCount<Ie){const e=t.spreadRight??1,i=t.x+e*Vs;Ys(o,i,t.y)?(Xs(o,i,t.y),t.spreadRight=e+1,t.spreadCount++):t.spreadRightDone=!0}}for(let e=0;e<o.enemies.length;e++){const i=o.enemies[e];!i.alive||i.state==="trapped"||Math.hypot(t.x-i.x,t.y-i.y)<.75&&Dt(o,i,1500)}}else{const e=t.y;if(t.y+=t.vy*s,Gt(o,t,Rt,Rt,e))t.grounded=!0,t.vx=0,t.vy=0,t.life=Ea,t.spreadTimer=.06,t.spreadLeft=1,t.spreadRight=1,t.spreadCount=1,t.spreadLeftDone=!1,t.spreadRightDone=!1;else if(t.y<E-.5||t.life<=0){t.alive=!1;return}}o.boss&&o.boss.alive&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<x.bossRadius+Rt&&ge(o,1,t.x,t.y)}function fo(o,t,s){if(t.age+=s,t.life-=s,t.x+=t.vx*s,t.y+=t.vy*s,Math.abs(t.x)>=Ft-.15||t.life<=0){t.alive=!1;return}const e=o.player;e.invuln<=0&&e.hurt<=0&&Math.hypot(t.x-e.x,t.y-e.y)<.62&&(t.alive=!1,Ut(o,t.x,"A slinger pebble hit you!"))}function uo(o,t,s){if(t.age+=s,t.life-=s,t.x+=t.vx*s,t.y+=t.vy*s,Math.abs(t.x)>=Ft-.15||t.y<=E+.2||t.y>=st+1||t.life<=0){t.alive=!1;return}const e=o.player;e.invuln<=0&&e.hurt<=0&&Math.hypot(t.x-e.x,t.y-e.y)<.7&&(t.alive=!1,Ut(o,t.x,"The Baron got you with a flask!"))}function mo(o,t){const s=o.hazards.length;for(let i=0;i<s;i++){const a=o.hazards[i];a.alive&&(a.kind==="bolt"?co(o,a,t):a.kind==="water"?ho(o,a,t):a.kind==="fire"?po(o,a,t):a.kind==="orb"?fo(o,a,t):a.kind==="flask"&&uo(o,a,t))}let e=0;for(let i=0;i<o.hazards.length;i++){const a=o.hazards[i];a.alive&&(o.hazards[e++]=a)}o.hazards.length=e}const Ks=.36,te=et*.5-.45,xo=1.7,Qs=.75;function Xe(o,t,s=-1){for(let e=0;e<o.loot.length;e++){const i=o.loot[e];if(!(!i.alive||i.kind!==t)&&(s<0||i.variant===s))return!0}return!1}function go(o){for(let t=0;t<6;t++)if(!o.extendMask[t]&&!Xe(o,"letter",t))return t;return-1}function Ct(o,t,s,e,i,a,n,r){const l={id:o.newId(),kind:t,variant:s,points:e,x:i,y:a,px:i,py:a,vx:n,vy:r,age:0,life:12,grounded:!1,alive:!0};o.loot.push(l),o.emit("drop",i,a,{id:l.id,loot:t,variant:s,value:e})}function za(o,t,s,e){const i=(o.rand()*2-1)*2.2,a=go(o);if(a>=0&&(e===3||o.rand()<.12))Ct(o,"letter",a,2e3,t,s,i,5);else{const n=o.rand(),r=!o.player.sneakers&&!Xe(o,"sneaker"),l=!o.player.candy&&!Xe(o,"candy");if(n<.07&&r)Ct(o,"sneaker",0,800,t,s,i,5);else if(n<.14&&l)Ct(o,"candy",0,800,t,s,i,5);else{const c=Math.max(0,Math.min(5,e)),d=c===0?o.rand()<.5?0:1:c,h=500*(1<<c);Ct(o,"gem",d,h,t,s,i,5)}}if(e>=3)for(let n=0;n<2;n++){const r=Math.floor(o.rand()*3),l=(n===0?-1:1)*(1.8+o.rand()*1.4);Ct(o,"gem",r,300,t,s,l,5)}}function bo(o,t){const s=o.player,e=fe(o),i=o.gameState==="playing"&&s.lives>0&&s.hurt<=0;for(let n=0;n<o.loot.length;n++){const r=o.loot[n];if(!r.alive)continue;if(r.age+=t,r.life-=t,!e&&r.life<=0){r.alive=!1;continue}const l=s.x-r.x,c=s.y-r.y,d=Math.hypot(l,c);if(e){if(d>.001){const u=Math.min(18,Math.max(8,d*9));r.vx=l/d*u,r.vy=c/d*u,r.x+=r.vx*t,r.y+=r.vy*t}}else if(i&&r.age>.35&&d<xo&&d>.001){const u=36*t;r.vx+=l/d*u,r.vy+=c/d*u;const f=Math.hypot(r.vx,r.vy);if(f>12){const m=12/f;r.vx*=m,r.vy*=m}r.x+=r.vx*t,r.y+=r.vy*t}else{const u=r.y;r.vy=Math.max(-15,r.vy-x.gravity*t),r.x+=r.vx*t,r.y+=r.vy*t,r.x<-te?(r.x=-te,r.vx=Math.abs(r.vx)*.4):r.x>te&&(r.x=te,r.vx=-Math.abs(r.vx)*.4);const f=-r.vy;Gt(o,r,Ks,Ks,u,!1)&&(!r.grounded&&f>1.2?(r.grounded=!0,r.vy=f*.35,r.vx*=.6):(r.grounded=!0,r.vy=0,r.vx=0)),is(o,r)}const h=s.x-r.x,p=s.y-r.y;if(s.lives>0&&h*h+p*p<=Qs*Qs){if(r.alive=!1,o.score+=r.points,o.emit("loot",r.x,r.y,{loot:r.kind,variant:r.variant,value:r.points,id:r.id}),r.kind==="sneaker")s.sneakers=!0;else if(r.kind==="candy")s.candy=!0;else if(r.kind==="letter"){r.variant>=0&&r.variant<6&&(o.extendMask[r.variant]=!0);let u=!0;for(let f=0;f<6;f++)if(!o.extendMask[f]){u=!1;break}if(u){for(let f=0;f<6;f++)o.extendMask[f]=!1;s.lives+=1,o.emit("extend",r.x,r.y,{value:s.lives})}}}}let a=0;for(let n=0;n<o.loot.length;n++)o.loot[n].alive&&(a!==n&&(o.loot[a]=o.loot[n]),a++);o.loot.length=a}const W=et*.5-.45,yo=1.45,vo=.15,Zs=.12,wo=1.05,ue=new WeakMap;function ko(o,t){const s=ue.get(o);s!==void 0&&ue.set(t,s)}function La(o,t,s,e){return{id:o.newId(),kind:t,x:s,y:e,px:s,py:e,vx:0,vy:0,facing:s>0?-1:1,onGround:!1,state:"active",angry:!1,timer:1.2+o.rand()*1.4,windup:0,walkDist:0,alive:!0}}function Mo(o,t,s){const e=o.stage.shelves;for(let i=0;i<e.length;i++){const a=e[i],n=a.y-s;if(n>.3&&n<=3.1&&Math.abs(t-a.x)<=a.w*.5+x.enemyHalfW*.5)return!0}return!1}function Js(o,t){t.facing=o.player.x>=t.x?1:-1,t.onGround&&o.player.y-t.y>1.2&&Mo(o,t.x,t.y-x.enemyHalfH)&&(t.vy=13,t.onGround=!1)}function So(o,t,s,e,i){const a=e-x.enemyHalfH;if(a<=E+.05)return;const n=o.stage.shelves;for(let r=0;r<n.length;r++){const l=n[r];if(Math.abs(a-l.y)>.08||Math.abs(s-l.x)>l.w*.5+x.enemyHalfW*.6)continue;const c=Math.max(0,l.w*.5-vo),d=t.facing>0?s-l.x<c:l.x-s<c,h=t.facing>0?t.x-l.x>=c:l.x-t.x>=c;d&&h&&o.rand()<.5&&(t.facing=t.facing===1?-1:1,t.x=l.x-t.facing*c,t.vx=t.facing*i);return}}function Bt(o,t,s,e,i){const a=t.x,n=t.y,r=t.onGround,l=t.vy>0?x.gravity:x.fallGravity;t.vy=Math.max(-15,t.vy-l*s),t.x+=t.vx*s,t.y+=t.vy*s,i&&r&&So(o,t,a,n,e),t.x<-W?(t.x=-W,t.facing=1,t.vx<0&&(t.vx=-t.vx)):t.x>W&&(t.x=W,t.facing=-1,t.vx>0&&(t.vx=-t.vx));const c=st-x.enemyHalfH;t.y>c&&t.vy>0&&(t.y=c,t.vy=0),t.onGround=Gt(o,t,x.enemyHalfW,x.enemyHalfH,n,!1),is(o,t),t.onGround&&(t.walkDist+=Math.abs(t.x-a))}function To(o,t){const s=o.enemies;for(let e=0;e<s.length;e++){const i=s[e];if(!(!i.alive||i.state!=="active"||!i.onGround))for(let a=e+1;a<s.length;a++){const n=s[a];if(!n.alive||n.state!=="active"||!n.onGround||Math.abs(i.y-n.y)>.3)continue;const r=n.x-i.x;if(Math.abs(r)>=wo)continue;const l=(r>=0?1:-1)*.9*t;i.x=Math.max(-W,i.x-l),n.x=Math.min(W,Math.max(-W,n.x+l)),i.x=Math.min(W,i.x)}}}function Eo(o,t){const s=o.stageTime>=x.readyTime,e=o.player,i=x.playerHalfW+x.enemyHalfW-Zs,a=x.playerHalfH+x.enemyHalfH-Zs;for(let r=0;r<o.enemies.length;r++){const l=o.enemies[r];if(!l.alive||l.state==="trapped"||l.state==="swept")continue;if(!s){l.kind!=="glider"&&(l.vx=0,Bt(o,l,t,0,!1));continue}const c=l.angry?yo:1;if(l.kind==="glider"){const d=2.7*c;l.vx===0?l.vx=l.facing*d:l.vx=(l.vx>0?1:-1)*d,l.vy===0?l.vy=d:l.vy=(l.vy>0?1:-1)*d,l.x+=l.vx*t,l.y+=l.vy*t,l.x<=-W?(l.x=-W,l.vx=Math.abs(l.vx)):l.x>=W&&(l.x=W,l.vx=-Math.abs(l.vx)),l.y>=st-.5?(l.y=st-.5,l.vy=-Math.abs(l.vy)):l.y<=E+.55&&(l.y=E+.55,l.vy=Math.abs(l.vy)),l.facing=l.vx>=0?1:-1}else if(l.kind==="bopper"){const d=2.2*c;l.vx=l.facing*d,l.timer-=t,l.timer<=0&&(l.timer=(1.6+o.rand()*.4)/c,Js(o,l),l.vx=l.facing*d),Bt(o,l,t,d,!0)}else if(l.kind==="slinger"){const d=1.7*c;l.windup>0?(l.vx=0,l.windup+=t/.45*c,l.windup>=1&&(l.windup=0,lo(o,l),l.timer=2.4/c),Bt(o,l,t,0,!1)):(l.vx=l.facing*d,l.timer-=t,l.timer<=0&&(Math.abs(e.y-l.y)<=1.3?(l.facing=e.x>=l.x?1:-1,l.vx=0,l.windup=.001,o.emit("windup",l.x,l.y,{id:l.id,enemy:l.kind,dir:l.facing})):(Js(o,l),l.vx=l.facing*d,l.timer=.8/c)),Bt(o,l,t,d,l.windup===0))}else{if(l.onGround)if(l.vx=0,l.windup>0){if(l.windup+=t/.28*c,l.windup>=1){l.windup=0;const d=(ue.get(l)??0)+1;ue.set(l,d),d%3===0&&(l.facing=e.x>=l.x?1:-1),l.vy=11.5,l.vx=3.2*c*l.facing,l.onGround=!1,l.timer=(.5+o.rand()*.4)/c}}else l.timer-=t,l.timer<=0&&(l.windup=.001);Bt(o,l,t,0,!1),l.onGround&&(l.vx=0)}Math.abs(e.x-l.x)<i&&Math.abs(e.y-l.y)<a&&Ut(o,l.x,"A wind-up critter bumped you!")}let n=0;for(let r=0;r<o.enemies.length;r++)o.enemies[r].alive&&(n!==r&&(o.enemies[n]=o.enemies[r]),n++);o.enemies.length=n,To(o,t)}function Dt(o,t,s){t.alive&&(t.alive=!1,o.score+=s,o.emit("kill",t.x,t.y,{id:t.id,value:s,enemy:t.kind}),za(o,t.x,t.y,0))}const ta=1.6,me=8,ea=2.9,sa=9,ee=6.2,aa=.24,Ao=.7,ia=13,zo=.75,Lo=8;function Ke(o){return o===1?2.6:o===2?2.2:1.9}function Qe(o,t,s,e){const i=La(o,t,s,e);o.enemies.indexOf(i)<0&&o.enemies.push(i)}function oa(o,t,s,e){const i=t-o.x,a=s-o.y,n=Math.hypot(i,a);n<=e||n<1e-6?(o.x=t,o.y=s):(o.x+=i/n*e,o.y+=a/n*e)}function Po(o){if(!o.boss)return null;const t=o.boss.x;return{x:t,y:me,px:t,py:me,vx:0,vy:0,hp:o.boss.hp,maxHp:o.boss.hp,phase:1,time:0,mode:"fly",modeTime:0,fireTimer:Ke(1),aimX:-1,aimY:0,facing:-1,hitCooldown:0,alive:!0,facingTimer:0,attackCount:0,noCritterTimer:0,dropSide:-1}}function ge(o,t,s,e){const i=o.boss;if(!i||!i.alive||o.stageTime<1.2||i.hitCooldown>0)return;if(i.hitCooldown=.3,i.hp=Math.max(0,i.hp-t),o.score+=2e3,o.emit("boss_hit",s,e,{value:i.hp}),i.hp<=0){i.mode="dead",i.modeTime=0,i.alive=!1,i.vx=i.facing*.8,i.vy=-1,o.score+=2e4;for(let r=0;r<o.enemies.length;r++){const l=o.enemies[r];l.alive&&Dt(o,l,1e3)}for(let r=0;r<o.hazards.length;r++){const l=o.hazards[r];l.alive&&(l.kind==="orb"||l.kind==="flask")&&(l.alive=!1)}o.emit("boss_defeat",i.x,i.y,{value:2e4});return}const a=i.hp/i.maxHp,n=a>2/3?1:a>1/3?2:3;for(;i.phase<n;){const r=i.phase+1;i.phase=r,o.emit("boss_phase",i.x,i.y,{value:r});let l=0;for(let c=0;c<o.enemies.length;c++)o.enemies[c].alive&&l++;l<4&&(Qe(o,"bopper",-3,5),Qe(o,"hopper",3,5))}}function Co(o,t){const s=o.boss;if(!s)return;if(!s.alive||s.mode==="dead"){s.vy=Math.max(-5,s.vy-9*t),s.vx*=Math.pow(.4,t),s.x+=s.vx*t,s.y+=s.vy*t,s.y<-10&&(s.y=-10,s.vx=0,s.vy=0);return}s.hitCooldown>0&&(s.hitCooldown=Math.max(0,s.hitCooldown-t)),(s.facingTimer??0)>0&&(s.facingTimer=Math.max(0,(s.facingTimer??0)-t));const e=s.x,i=s.y,a=o.player;if(o.stageTime<ta){const r=Math.max(0,Math.min(1,o.stageTime/ta)),l=r*r*(3-2*r),d=(o.stage.boss?o.stage.boss.x:0)*(1-l),h=me+(ea-me)*l;oa(s,d,h,sa*t),s.vx=t>0?(s.x-e)/t:0,s.vy=t>0?(s.y-i)/t:0;return}if(s.mode==="fly"&&(s.facingTimer??0)<=0){const r=a.x>=s.x?1:-1;r!==s.facing&&(s.facing=r,s.facingTimer=.4)}if(s.modeTime+=t,s.mode!=="dash"){let r=s.phase===1?1:s.phase===2?1.15:1.3;(s.mode==="aim"||s.mode==="dash_warn")&&(r=.25),s.time+=t*r;const l=4.9*Math.sin(.62*s.time),c=ea+.75*Math.sin(1.24*s.time);oa(s,l,c,sa*t)}if(s.mode==="fly"){if(s.fireTimer-=t,s.fireTimer<=0)if(s.attackCount=(s.attackCount??0)+1,s.phase===3&&s.attackCount%3===0){s.mode="dash_warn",s.modeTime=0;const r=a.x-s.x,l=a.y-s.y,c=Math.hypot(r,l)||1;s.aimX=r/c,s.aimY=l/c,o.emit("boss_dash",s.x,s.y)}else{s.mode="aim",s.modeTime=0;const r=s.x+s.facing*1.7,l=s.y-.1,c=a.x-r,d=a.y-l,h=Math.hypot(c,d)||1;s.aimX=c/h,s.aimY=d/h,o.emit("boss_aim",r,l)}}else if(s.mode==="aim"){if(s.modeTime>=x.bossAimTime){const r=s.x+s.facing*1.7,l=s.y-.1;if(s.phase===1)Jt(o,r,l,s.aimX,s.aimY,ee);else{const c=Math.cos(aa),d=Math.sin(aa);Jt(o,r,l,s.aimX*c+s.aimY*d,-s.aimX*d+s.aimY*c,ee),Jt(o,r,l,s.aimX,s.aimY,ee),Jt(o,r,l,s.aimX*c-s.aimY*d,s.aimX*d+s.aimY*c,ee)}o.emit("boss_shot",r,l),s.mode="fly",s.modeTime=0,s.fireTimer=Ke(s.phase)}}else if(s.mode==="dash_warn")s.modeTime>=Ao&&(s.mode="dash",s.modeTime=0);else if(s.mode==="dash"){s.x+=s.aimX*ia*t,s.y+=s.aimY*ia*t;const r=Lo-x.bossRadius,l=E+1.7,c=st-.5;let d=!1;s.x<-r?s.x=-r:s.x>r&&(s.x=r),s.y<=l?(s.y=l,d=!0):s.y>c&&(s.y=c),(d||s.modeTime>=zo)&&(s.mode="fly",s.modeTime=0,s.fireTimer=Ke(s.phase))}s.vx=t>0?(s.x-e)/t:0,s.vy=t>0?(s.y-i)/t:0,a.invuln<=0&&a.hurt<=0&&Math.hypot(a.x-s.x,a.y-s.y)<1.35&&Ut(o,s.x,"The Baron bumped into you!");let n=0;for(let r=0;r<o.enemies.length;r++)o.enemies[r].alive&&n++;if(n>0)s.noCritterTimer=0;else if(s.noCritterTimer=(s.noCritterTimer??0)+t,s.noCritterTimer>=6){s.noCritterTimer=0;const r=s.dropSide===1?-1:1;s.dropSide=r,Qe(o,"bopper",r*3,5)}}const be=8,Bo=.02,Io=4,_o=.96,Ro=.35,Re=.12,Ho=.35,He=.25,Oe={x:0,y:0},at=[],na=[],ra=[],se=[],ae=[],ie=[],oe=[],ne=[],re=[],mt=[],xt=[],le=[],la=[];function Ot(o,t,s){return o<t?t:o>s?s:o}function Pa(o,t){for(let s=0;s<o.enemies.length;s++)if(o.enemies[s].id===t)return o.enemies[s];return null}function Ze(o){const t=be-o.r-.05,s=E+o.r,e=st+.35-o.r;o.x=Ot(o.x,-t,t),o.y=Ot(o.y,s,e)}function Je(o,t){o.x=t.x,o.y=t.y-.02,o.px=o.x,o.py=o.y,o.vx=0,o.vy=0}function Ca(o,t,s,e,i,a,n,r,l,c,d){return{id:o.newId(),x:t,y:s,px:t,py:s,vx:e,vy:i,r:a,elem:n,phase:r,age:0,blowTimer:l,popTimer:0,popOrder:0,popTotal:0,popGroup:0,enemyId:0,escapeTimer:0,life:c,alive:!0,popCombo:0,floatTime:d}}function Oo(o){const t=o.player,s=.22,e=be-s-.05,i=Ot(t.x+t.facing*.55,-e,e),a=Ot(t.y+.12,E+s,st+.35-s),n=t.candy?x.candyBlowSpeed:x.blowSpeed,r=Ca(o,i,a,t.facing*n,0,s,"normal","blow",t.candy?.44:x.blowTime,x.bubbleLife,0);o.bubbles.push(r),t.blowCooldown=t.candy?x.candyCooldown:x.blowCooldown,t.blowAnim=.26,o.emit("blow",i,a,{id:r.id,dir:t.facing});let l=0;for(let c=0;c<o.bubbles.length;c++){const d=o.bubbles[c];d.alive&&d.elem==="normal"&&d.enemyId===0&&d.phase!=="popping"&&l++}for(;l>x.maxEmpty;){let c=null;for(let d=0;d<o.bubbles.length;d++){const h=o.bubbles[d];!h.alive||h.elem!=="normal"||h.enemyId!==0||h.phase==="popping"||h===r||(!c||h.age>c.age||h.age===c.age&&h.id<c.id)&&(c=h)}if(!c)break;c.phase="popping",c.popOrder=0,c.popTotal=1,c.popGroup=o.newId(),c.popTimer=0,c.popCombo=0,c.vx=0,c.vy=0,l--}return r}function jo(o,t,s){const e=x.bubbleR,i=be-e-.05,a=Ca(o,Ot(s,-i,i),E+.8,0,1.4,e,t,"float",0,18,1);return o.bubbles.push(a),a}function Go(o,t){if(!t.alive||t.phase!=="float")return;let s=0,e=-1;for(let n=0;n<o.bubbles.length;n++){const r=o.bubbles[n];!r.alive||r.phase!=="float"||(r===t&&(e=s),mt[s]=r,xt[s]=1/0,le[s]=0,s++)}if(e<0)return;xt[e]=0;let i=0;for(let n=0;n<s;n++){let r=-1,l=1/0;for(let d=0;d<s;d++){if(le[d]||xt[d]===1/0)continue;const h=xt[d];(r<0||(Math.abs(h-l)<=1e-9?mt[d].id<mt[r].id:h<l))&&(r=d,l=h)}if(r<0)break;le[r]=1,la[i++]=r;const c=mt[r];for(let d=0;d<s;d++){if(le[d])continue;const h=mt[d],p=Math.hypot(h.x-c.x,h.y-c.y);if(p-c.r-h.r<=x.chainReach){const u=l+p;u<xt[d]&&(xt[d]=u)}}}const a=o.newId();for(let n=0;n<i;n++){const r=mt[la[n]];r.phase="popping",r.popOrder=n,r.popTotal=i,r.popGroup=a,r.popTimer=n*x.chainGap,r.popCombo=0,r.vx=0,r.vy=0}}function Uo(o,t){t.alive=!1;const s=t.enemyId>0?Pa(o,t.enemyId):null,e=s&&s.alive?s:null;if(e){const i=(t.popCombo??0)+1;for(let n=0;n<o.bubbles.length;n++){const r=o.bubbles[n];r.alive&&r.phase==="popping"&&r.popGroup===t.popGroup&&(r.popCombo=i)}const a=Math.min(64e3,1e3*(1<<(i-1<10?i-1:10)));o.score+=a,i>o.bestChain&&(o.bestChain=i),e.alive=!1,za(o,t.x,t.y,i-1),o.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,enemy:e.kind,combo:i,value:a}),o.boss&&o.boss.alive&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<=2.4&&ge(o,1,t.x,t.y)}else o.score+=10,o.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,combo:0,value:10});t.elem!=="normal"&&ro(o,t)}function Fo(o,t,s){t.vx*=Math.pow(Bo,s),t.x+=t.vx*s,t.blowTimer-=s;const e=be-t.r-.05;(t.x<=-e||t.x>=e)&&(t.x=t.x<0?-e:e,t.vx=0,t.blowTimer=0),Ze(t);for(let i=0;i<o.hazards.length;i++){const a=o.hazards[i];if(!(!a.alive||a.kind!=="orb"&&a.kind!=="flask")&&Math.hypot(t.x-a.x,t.y-a.y)<t.r+.4){a.alive=!1,t.alive=!1,o.emit("block",t.x,t.y,{id:t.id});return}}for(let i=0;i<o.enemies.length;i++){const a=o.enemies[i];if(!(!a.alive||a.state!=="active")&&Math.hypot(t.x-a.x,t.y-a.y)<t.r+.42){a.state="trapped",a.windup=0,Je(a,t),t.enemyId=a.id,t.escapeTimer=x.escapeTime,t.phase="float",t.floatTime=0,t.vx*=.25,o.emit("trap",t.x,t.y,{id:t.id,enemy:a.kind});return}}t.blowTimer<=0&&(t.phase="float",t.floatTime=0)}function Do(o,t){let s=0;for(let e=0;e<o.bubbles.length;e++){const i=o.bubbles[e];i.alive&&i.phase==="float"&&(at[s]=e,ie[s]=0,oe[s]=0,s++)}if(s!==0){for(let e=0;e<s;e++){const i=o.bubbles[at[e]];for(let a=e+1;a<s;a++){const n=o.bubbles[at[a]],r=n.x-i.x,l=n.y-i.y,c=r*r+l*l,d=i.r+n.r+Ho,h=(i.r+n.r)*.99;if(c>=d*d||c<=h*h)continue;const p=Math.sqrt(c),u=(p-h)/(d-h),f=He*(u<.15?u/.15:1)*(1-.5*u),m=r/p,g=l/p;ie[e]+=m*f,oe[e]+=g*f,ie[a]-=m*f,oe[a]-=g*f}}for(let e=0;e<s;e++){const i=o.bubbles[at[e]];ss(o.wind,i.x,i.y,Oe);let a=ie[e],n=oe[e];const r=Math.hypot(a,n);if(r>He){const h=He/r;a*=h,n*=h}const l=i.floatTime!==void 0?i.floatTime:1,c=l<.25?1.8:5;i.floatTime!==void 0&&(i.floatTime=l+t);const d=1-Math.exp(-c*t);i.vx+=(Oe.x+a-i.vx)*d,i.vy+=(Oe.y+n-i.vy)*d,na[e]=i.x,ra[e]=i.y,i.x+=i.vx*t,i.y+=i.vy*t,Ze(i),se[e]=i.x,ae[e]=i.y}for(let e=0;e<Io;e++){for(let i=0;i<s;i++)ne[i]=0,re[i]=0;for(let i=0;i<s;i++){const a=o.bubbles[at[i]];for(let n=i+1;n<s;n++){const r=o.bubbles[at[n]],l=r.x-a.x,c=r.y-a.y,d=(a.r+r.r)*_o,h=l*l+c*c;if(h>=d*d)continue;let p,u,f;if(h<1e-10){p=a.id<r.id?1:-1,u=(a.id%3-1)*.2;const g=Math.hypot(p,u);p/=g,u/=g,f=0}else f=Math.sqrt(h),p=l/f,u=c/f;const m=(d-f)*Ro*.5;ne[i]-=p*m,re[i]-=u*m,ne[n]+=p*m,re[n]+=u*m}}for(let i=0;i<s;i++){const a=o.bubbles[at[i]];let n=a.x+ne[i],r=a.y+re[i];const l=n-se[i],c=r-ae[i],d=l*l+c*c;if(d>Re*Re){const h=Re/Math.sqrt(d);n=se[i]+l*h,r=ae[i]+c*h}a.x=n,a.y=r,Ze(a)}}if(t>0){const e=1/t;for(let i=0;i<s;i++){const a=o.bubbles[at[i]],n=a.x-se[i],r=a.y-ae[i];n*n+r*r>1e-10&&(a.vx=(a.x-na[i])*e*.65,a.vy=(a.y-ra[i])*e*.65)}}}}function No(o,t){const s=o.player;if(!(s.hurt>0)){if(t.jumpHeld&&s.vy<=.5){let e=null,i=1/0;const a=s.y-x.playerHalfH;for(let n=0;n<o.bubbles.length;n++){const r=o.bubbles[n];if(!r.alive||r.phase!=="float"||r.age<=.3)continue;const l=Math.hypot(s.x-r.x,s.y-r.y);l<r.r+.5&&a>=r.y-.05&&l<i&&(i=l,e=r)}if(e){s.vy=x.bounceSpeed,s.jumping=!1,s.bounceGrace=.22,s.onGround=!1,e.vy-=3,o.emit("bounce",e.x,e.y,{id:e.id});return}}if(!(s.bounceGrace>0))for(let e=0;e<o.bubbles.length;e++){const i=o.bubbles[e];if(!(!i.alive||i.phase!=="float"||i.age<=.3)&&!(Math.hypot(s.x-i.x,s.y-i.y)>=i.r+.5)&&!(s.y>i.y&&s.vy>0)){if(i.elem==="normal"&&i.enemyId===0&&t.jumpHeld&&s.vy>0){let a=i.x-s.x,n=i.y-s.y;const r=Math.hypot(a,n);r<1e-4?(a=i.x>=s.x?1:-1,n=0):(a/=r,n/=r);const l=i.vx*a+i.vy*n;if(l<3){const c=Math.min(3,3-l);i.vx+=a*c,i.vy+=n*c}continue}Go(o,i)}}}}function qo(o,t,s){for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];if(!a.alive)continue;a.age+=t;const n=a.enemyId>0?x.trapR:x.bubbleR;a.r=a.r<n?Math.min(n,a.r+3*t):Math.max(n,a.r-3*t),a.phase==="popping"&&(a.vx=0,a.vy=0,a.popTimer-=t)}for(;;){let i=null;for(let a=0;a<o.bubbles.length;a++){const n=o.bubbles[a];!n.alive||n.phase!=="popping"||n.popTimer>0||(!i||n.popOrder<i.popOrder||n.popOrder===i.popOrder&&n.id<i.id)&&(i=n)}if(!i)break;Uo(o,i)}for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];a.alive&&a.phase==="blow"&&Fo(o,a,t)}Do(o,t);for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];if(a.alive)if(a.enemyId>0){const n=Pa(o,a.enemyId);!n||!n.alive?a.enemyId=0:a.phase==="float"?(a.escapeTimer-=t,a.escapeTimer<=0?(n.state="active",n.angry=!0,n.vy=4,n.vx=0,n.x=a.x,n.y=a.y,n.px=n.x,n.py=n.y,a.alive=!1,o.emit("escape",a.x,a.y,{id:n.id,enemy:n.kind})):Je(n,a)):a.phase==="popping"&&Je(n,a)}else a.phase!=="popping"&&(a.life-=t,a.life<=0&&(a.alive=!1,o.emit("pop",a.x,a.y,{id:a.id,order:0,total:1,elem:a.elem,combo:0,value:0})))}No(o,s);let e=0;for(let i=0;i<o.bubbles.length;i++)o.bubbles[i].alive&&(o.bubbles[e++]=o.bubbles[i]);o.bubbles.length=e}class je{state;constructor(t){this.state=t>>>0}next(){const t=this.state+1831565813>>>0;this.state=t;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}class os{stageIndex=0;seed=1;stage=nt[0];wind=zs(nt[0].wind);time=0;stageTime=0;score=0;autoBubble=!0;gameState="playing";loseReason="";bestChain=0;livesLost=0;extendMask=[!1,!1,!1,!1,!1,!1];player=$s(3);bubbles=[];enemies=[];hazards=[];loot=[];boss=null;cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};events=[];rng=new je(1);nextEntityId=1;elemTimer=3;elemIdx=0;elemSide=-1;clearTimer=0;hadBoss=!1;startScore=0;startSeed=1;startExtendMask=[!1,!1,!1,!1,!1,!1];constructor(t=0,s=1){this.seed=s,this.loadStage(t,{score:0,lives:3,seed:s})}rand(){return this.rng.next()}newId(){return this.nextEntityId++}emit(t,s,e,i){const a={type:t,x:s,y:e};i&&(i.id!==void 0&&(a.id=i.id),i.value!==void 0&&(a.value=i.value),i.order!==void 0&&(a.order=i.order),i.total!==void 0&&(a.total=i.total),i.combo!==void 0&&(a.combo=i.combo),i.elem!==void 0&&(a.elem=i.elem),i.enemy!==void 0&&(a.enemy=i.enemy),i.loot!==void 0&&(a.loot=i.loot),i.variant!==void 0&&(a.variant=i.variant),i.dir!==void 0&&(a.dir=i.dir)),this.events.push(a)}drainEvents(){if(this.events.length===0)return[];const t=this.events;return this.events=[],t}loadStage(t,s={}){const e=s.score??0,i=s.lives??3,a=s.seed??this.seed,n=s.extendMask;this.stageIndex=Math.max(0,Math.min(nt.length-1,t)),this.stage=nt[this.stageIndex],this.wind=zs(this.stage.wind),this.seed=a,this.rng=new je(a),this.stageTime=0,this.score=e,this.gameState="playing",this.loseReason="",this.bestChain=0,this.livesLost=0,this.nextEntityId=1,this.elemTimer=3,this.elemIdx=0,this.elemSide=-1,this.clearTimer=0,this.extendMask=[!!n?.[0],!!n?.[1],!!n?.[2],!!n?.[3],!!n?.[4],!!n?.[5]],this.startScore=e,this.startSeed=a,this.startExtendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],this.player=$s(i),this.bubbles=[],this.enemies=[],this.hazards=[],this.loot=[],this.events=[],this.cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};const r=this.stage.spawns;for(let l=0;l<r.length;l++){const c=r[l];this.enemies.push(La(this,c.kind,c.x,c.y))}this.boss=Po(this.stage),this.hadBoss=this.boss!==null}retry(){this.loadStage(this.stageIndex,{score:this.startScore,lives:3,extendMask:this.startExtendMask,seed:this.startSeed})}nextStage(){const t=this.player.sneakers,s=this.player.candy,e=(this.stageIndex+1)%nt.length;this.loadStage(e,{score:this.score,lives:Math.max(3,this.player.lives),extendMask:this.extendMask,seed:this.seed}),this.player.sneakers=t,this.player.candy=s}stars(){return 1+(this.livesLost===0?1:0)+(this.bestChain>=Fe(this.stage)?1:0)}get objectives(){return{clear:this.gameState==="clear",noLoss:this.livesLost===0,chain:this.bestChain,goal:Fe(this.stage)}}step(t,s){if(this.gameState!=="playing")return;this.time+=t,this.stageTime+=t;const e=this.player;e.px=e.x,e.py=e.y;for(let l=0;l<this.bubbles.length;l++){const c=this.bubbles[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.enemies.length;l++){const c=this.enemies[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.hazards.length;l++){const c=this.hazards[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.loot.length;l++){const c=this.loot[l];c.px=c.x,c.py=c.y}if(this.boss!==null&&(this.boss.px=this.boss.x,this.boss.py=this.boss.y),this.cloud.px=this.cloud.x,this.cloud.py=this.cloud.y,no(this,t,s),e.blowCooldown<=0&&e.hurt<=0){let l=s.actionAPressed||s.actionAHeld;if(!l&&this.autoBubble)for(let c=0;c<this.enemies.length;c++){const d=this.enemies[c];if(!d.alive||d.state!=="active")continue;const h=(d.x-e.x)*e.facing;if(h>-.2&&h<=4.4&&Math.abs(d.y-e.y)<=1.2){l=!0;break}}l&&Oo(this)}const i=this.stage.elementalDrops;if(i.length>0&&!fe(this)&&(this.elemTimer-=t,this.elemTimer<=0)){this.elemTimer=this.boss!==null&&this.boss.alive?3.2:5.5;const l=i[this.elemIdx%i.length];if(this.elemIdx++,l!=="normal"){let c=0;for(let d=0;d<this.bubbles.length;d++){const h=this.bubbles[d];h.alive&&h.elem!=="normal"&&c++}if(c<3){const d=this.elemSide*6.4;this.elemSide=this.elemSide===-1?1:-1,jo(this,l,d)}}}qo(this,t,s),Eo(this,t),mo(this,t),bo(this,t),Co(this,t);const a=this.boss!==null&&this.boss.alive,n=fe(this);if(!a&&!n){if(!this.cloud.active&&this.stageTime>=x.hurryTime&&(this.cloud.active=!0,this.cloud.age=0,this.cloud.x=0,this.cloud.y=6.4,this.cloud.px=0,this.cloud.py=6.4,this.cloud.vx=0,this.cloud.vy=0,this.emit("hurry",0,6.4)),this.cloud.active){this.cloud.age+=t;const l=1.9+.03*this.cloud.age,c=e.x-this.cloud.x,d=e.y-this.cloud.y,h=Math.hypot(c,d);h>.001&&(this.cloud.vx=c/h*l,this.cloud.vy=d/h*l,this.cloud.x+=this.cloud.vx*t,this.cloud.y+=this.cloud.vy*t);const p=e.x-this.cloud.x,u=e.y-this.cloud.y;p*p+u*u<.85*.85&&Ut(this,this.cloud.x,"Caught by the storm cloud!")}}else n&&this.cloud.active&&(this.cloud.active=!1);if(this.gameState!=="playing")return;if(n){let l=0;for(let d=0;d<this.hazards.length;d++){const h=this.hazards[d];if(!h.alive||h.kind==="orb"||h.kind==="flask"){h.alive=!1;continue}l!==d&&(this.hazards[l]=h),l++}this.hazards.length=l,this.clearTimer+=t;const c=this.hadBoss?3.2:2;this.clearTimer>=c&&(this.gameState="clear",this.emit("stage_clear",e.x,e.y,{value:this.score}))}else this.clearTimer=0;let r=0;for(let l=0;l<this.enemies.length;l++)this.enemies[l].alive&&(r!==l&&(this.enemies[r]=this.enemies[l]),r++);this.enemies.length=r}clone(){const t=Object.create(os.prototype);t.stageIndex=this.stageIndex,t.seed=this.seed,t.stage=this.stage,t.wind=this.wind,t.time=this.time,t.stageTime=this.stageTime,t.score=this.score,t.autoBubble=this.autoBubble,t.gameState=this.gameState,t.loseReason=this.loseReason,t.bestChain=this.bestChain,t.livesLost=this.livesLost,t.extendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],t.player={...this.player},t.cloud={...this.cloud},t.boss=this.boss!==null?{...this.boss}:null,t.bubbles=new Array(this.bubbles.length);for(let e=0;e<this.bubbles.length;e++)t.bubbles[e]={...this.bubbles[e]};t.enemies=new Array(this.enemies.length);for(let e=0;e<this.enemies.length;e++){const i={...this.enemies[e]};ko(this.enemies[e],i),t.enemies[e]=i}t.hazards=new Array(this.hazards.length);for(let e=0;e<this.hazards.length;e++)t.hazards[e]={...this.hazards[e]};t.loot=new Array(this.loot.length);for(let e=0;e<this.loot.length;e++)t.loot[e]={...this.loot[e]};t.events=new Array(this.events.length);for(let e=0;e<this.events.length;e++)t.events[e]={...this.events[e]};const s=new je(0);return s.state=this.rng.state,t.rng=s,t.nextEntityId=this.nextEntityId,t.elemTimer=this.elemTimer,t.elemIdx=this.elemIdx,t.elemSide=this.elemSide,t.clearTimer=this.clearTimer,t.hadBoss=this.hadBoss,t.startScore=this.startScore,t.startSeed=this.startSeed,t.startExtendMask=[this.startExtendMask[0],this.startExtendMask[1],this.startExtendMask[2],this.startExtendMask[3],this.startExtendMask[4],this.startExtendMask[5]],t}}function $o(){const o=P.sfxGain;if(!o||o.context.state!=="running"||document.hidden||P.isMuted()){ot?.silence();return}(!ot||ot.input!==o)&&(ot?.dispose(),ot=new Yo(o));const t=Math.min(1,P.sfxVol)*.38;return ot.trim=t>0?t/Math.max(t,o.gain.value):0,ot}let ot;const Wo=1.9;function Vo(){const o=new Float32Array(1025);for(let t=0;t<o.length;t++){const s=t/512-1,e=Math.max(0,Math.abs(s)-.45);o[t]=e?Math.sign(s)*(.45+.3*Math.tanh(e/.3)):s}return o}class Yo{constructor(t){this.input=t;const s=this.ctx=t.context;this.out=s.createWaveShaper(),this.out.curve=Vo(),this.out.connect(t),this.air=s.createBuffer(1,s.sampleRate,s.sampleRate);const e=this.air.getChannelData(0);for(let a=0;a<e.length;a++)e[a]=Math.random()*2-1;const i={signal:this.listeners.signal,capture:!0};window.addEventListener("pagehide",this.silence,i),window.addEventListener("blur",this.silence,i),document.addEventListener("visibilitychange",this.silence,i),window.addEventListener("keydown",a=>{!a.repeat&&["KeyP","Escape","Backspace","KeyR","KeyU"].includes(a.code)&&this.silence()},i),window.addEventListener("click",a=>{a.target instanceof Element&&a.target.closest('.r5-modal button, [aria-label="Pause"], [aria-label="Toggle audio"], a[href]')&&this.silence()},i)}ctx;out;air;trim=1;voices=new Set;last=new Map;listeners=new AbortController;frame=0;previousPop;watch=()=>{if(this.frame=0,!!this.voices.size){if(document.hidden||P.isMuted()||this.ctx.state!=="running"||document.querySelector(".r5-modal-backdrop:not(.is-hidden) #r5-resume-btn")){this.silence();return}this.frame=requestAnimationFrame(this.watch)}};release(t){const s=this.ctx.currentTime;t.gate.gain.setTargetAtTime(0,s,7e-4),t.source.stop(s+.004),this.voices.delete(t)}silence=()=>{for(const t of this.voices)this.release(t);this.last.clear(),this.previousPop=void 0,cancelAnimationFrame(this.frame),this.frame=0};dispose(){this.silence(),this.listeners.abort(),this.out.disconnect()}begin(t,s,e,i,a){const n=this.ctx.currentTime;if(n-(this.last.get(t)??-1)<e/1e3)return;if(this.last.set(t,n),t==="boss_defeat")for(const c of this.voices)(c.key==="boss_aim"||c.key==="boss_dash")&&this.release(c);let r=n+.006;const l=this.previousPop;return l&&l.order+1<l.total&&(t==="drop"||l.total===a&&l.order+1===i)&&(r=Math.min(r+.016,Math.max(r,l.time+.045))),i!==void 0&&a!==void 0&&a>1&&(this.previousPop={order:i,total:a,time:r}),new Xo(this,r,s,t)}allocate(t){if(this.trim===0)return!1;if(this.voices.size>=30){let s;for(const e of this.voices)e.priority<(s?.priority??t.priority)&&(s=e);if(!s)return!1;this.release(s)}return this.voices.add(t),t.source.onended=()=>{this.voices.delete(t)},this.frame||(this.frame=requestAnimationFrame(this.watch)),!0}}class Xo{constructor(t,s,e,i){this.room=t,this.time=s,this.priority=e,this.key=i}shape(t,s,e,i,a,n,r,l,c,d){const h=this.room.ctx,p=h.createGain();if(!this.room.allocate({priority:this.priority,key:this.key,source:t,gate:p}))return;const u=h.createGain(),f=Math.max(h.currentTime+.003,this.time+a/1e3),m=f+i/1e3;r.setValueAtTime(l,f),l!==c&&r.exponentialRampToValueAtTime(c,f+d/1e3),u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(e,f+n/1e3),u.gain.exponentialRampToValueAtTime(e*.005,m-.003),u.gain.linearRampToValueAtTime(0,m),p.gain.value=this.room.trim*Wo,s.connect(u).connect(p).connect(this.room.out),t instanceof AudioBufferSourceNode?t.start(f,Math.random()*(1-i/1e3)):t.start(f),t.stop(m+.001)}tone(t,s,e,i=0,a=3,n=t,r=s*.45,l="sine"){const c=this.room.ctx.createOscillator();c.type=l,this.shape(c,c,e,s,i,a,c.frequency,t,n,r)}air(t,s,e,i=0,a=4,n=t){const r=this.room.ctx.createBufferSource();r.buffer=this.room.air;const l=this.room.ctx.createBiquadFilter();l.type="bandpass",r.connect(l),this.shape(r,l,e,s,i,a,l.frequency,t,n,s)}wood(t,s,e,i=0){this.tone(t,s,e,i,2),this.tone(t*2.76,s*.45,e*.45,i,1.5)}}const S=o=>440*2**((o-69)/12),Ko=[0,2,4,7,9],ce=o=>S(72+Ko[o%5]+12*Math.floor(o/5)),Qo=[0,2,4,5,7,9,11];function Zo(o,t){if(t<=10)return ce(o);const s=t<=14?60:48;return S(Math.min(96,s+12*Math.floor(o/7)+Qo[o%7]))}const Jo={drop:0,land:0,blow:0,pop:2,trap:2,windup:2,hurry:2,boss_aim:2,boss_dash:2,boss_shot:2,boss_hit:2,player_hurt:3,extend:3,boss_defeat:3,game_over:4,stage_clear:4};function tn(o,t){const s=t.order??0,e=Zo(s,t.total??s+1),i=(t.combo??0)>0,a=s===(t.total??1)-1;if(o.air(2500+e,23,i?.14:.095,0,1.5,1700),!i&&(t.total??1)===1){o.tone(e*.68,62,t.value===0?.095:.19,0,2,e,12);return}o.tone(e*.72,a?142:65,i?.28:.2,0,2,e,4),o.tone(e*2,40,.06,1,2),a&&(t.combo??0)>=3&&(o.tone(e*2,205,.088,12,15),o.tone(e/2,205,.12,6,9))}let en=0;function sn(o){const t=S([64,67,64,62,64,67,69,67][en++%8]),s=112+Math.random()*25;o.air(950+Math.random()*350,s,.23,0,13,2150),o.tone(t*.7,s,.125,4,11,t,34)}function an(o,t){const s=t.variant??0;switch(t.loot){case"gem":o.tone(ce(5+s%4),105,.16),o.tone(ce(5+s%4)*2,48,.045);break;case"letter":o.wood(ce(s),165,.225);break;case"sneaker":o.wood(S(67),105,.21),o.wood(S(74),125,.225,64),o.air(1450,145,.14,30,22,3100);break;case"candy":[76,81,84].forEach((e,i)=>o.tone(S(e-3),116,.2,i*54,4,S(e),10));break}}function on(o){const t=$o();if(!t)return;const s=o.type==="loot"?"loot-"+o.loot:o.type==="pop"?"pop-"+(o.order??0):o.type,e=t.begin(s,Jo[o.type]??1,o.type==="pop"?12:28,o.order,o.total);if(e)switch(o.type){case"jump":e.tone(S(64),146,.21,0,5,S(74),68,"triangle");break;case"land":{const i=Math.min(1,(o.value??9)/15);e.wood(238-i*55,96,.075+.115*i),e.air(720,57,.16*i);break}case"blow":sn(e);break;case"trap":e.tone(S(72),102,.195,0,4,S(79),26),e.tone(S(79),150,.205,57,4,S(84),17),e.wood(370,52,.085,58);break;case"pop":tn(e,o),P.vibrate(o.combo?14:6);break;case"bounce":e.tone(205,182,.26,0,4,S(79),72),e.tone(410,85,.07,0,3,S(84),57),P.vibrate(8);break;case"escape":e.air(2200,80,.175),e.wood(420,86,.175),e.wood(355,86,.16,34),e.tone(240,197,.21,46,6,S(69),49,"triangle");break;case"block":e.tone(935,81,.205,0,2,S(72),30),e.wood(615,55,.115);break;case"water":e.air(900,645,.38,0,26,390),[79,74,67].forEach((i,a)=>e.tone(S(i-5),158,.15,a*91,5,S(i),21));break;case"lightning":e.air(3750,182,.335,0,3,1100),e.tone(1820,165,.19,0,3,188,64,"triangle"),e.air(4200,84,.23,51,2),P.vibrate(30);break;case"fire":e.air(310,566,.55,0,38,1100),e.tone(115,290,.13,0,15,260,120),[0,62,185,244].forEach((i,a)=>e.air(2150-310*a,57,.16,i,2));break;case"kill":e.wood(S(67),110,.18),e.tone(S(79),140,.18,35);break;case"shoot":e.air(1950,69,.195),e.tone(745,118,.185,0,3,S(60),34);break;case"windup":[0,111,199,268].forEach((i,a)=>e.wood(S([69,72,74,76][a]),82,.21,i));break;case"drop":e.wood(S(60),48,.132,1);break;case"loot":an(e,o);break;case"extend":[72,76,79,84,88,91].forEach((i,a)=>e.tone(S(i),213,.215,54+a*74,4)),e.tone(S(72),264,.16,424);break;case"hurry":[74,69,74,67].forEach((i,a)=>e.tone(S(i),139,.26,a*122,5,S(i),0,"triangle")),e.air(390,480,.36,0,75,1300);break;case"boss_aim":[0,190,341,433].forEach((i,a)=>{const n=S([62,67,71,74][a]);e.tone(n,a===3?65:126,.25,i,4,n,0,"triangle")});break;case"boss_shot":e.wood(272,129,.22),e.tone(455,187,.24,0,4,145,67),e.tone(S(84),124,.115,21);break;case"boss_dash":e.tone(125,744,.17,0,594,S(67),655,"triangle"),e.air(380,815,.285,0,673,2110),e.wood(245,105,.2);break;case"boss_hit":e.wood(312,139,.215),e.tone(216,245,.26,0,4,86,70),e.air(1140,137,.25),P.vibrate(35);break;case"boss_phase":(o.value===3?[55,62,67]:[55,62]).forEach((i,a)=>e.wood(S(i),216,.23,80+122*a));break;case"boss_defeat":e.tone(355,825,.22,0,55,68,573,"triangle"),[0,123,272,481,740].forEach((i,a)=>e.wood(410-a*64,183,.184,i)),e.air(530,435,.45,730,17,230),P.vibrate([20,40,30]);break;case"player_hurt":e.tone(S(67),263,.315,0,4,109,93,"triangle"),e.air(680,163,.29),e.tone(225,145,.155,75,5,146,45),P.vibrate([25,30,40]);break;case"stage_clear":[72,76,79,84].forEach((i,a)=>e.wood(S(i),224,.24,a*93)),e.tone(S(79),332,.138,279),P.vibrate([20,40,30]);break;case"game_over":[67,65,64,60].forEach((i,a)=>e.wood(S(i),201,.232,136+a*116));break;default:o.type}}const L=new os(0);L.autoBubble=N.getSettings().autoAction["aero-pop"];let ct=!1,rt=null,it=null;function Ht(){rt?.build(L),L.drainEvents(),ct=!0,J.setPaused(!1),P.startBgm("aero-pop"),it?.stageCard(L)}const O=new ti({gameId:"aero-pop",title:"Aero Pop",eyebrow:"The windy toy room",subtitle:"Blow bubbles around the wind‑up critters. The wind gathers them. Touch one and the whole bunch pops!",accentColor:"#36b39a",stageCount:nt.length,bossStages:[9],controlsHint:"← → move · Space jump, hold it to bounce on bubbles · J blow · P pause",autoActionLabel:"AUTO-BUBBLE",onStartStage:o=>{L.loadStage(o,{seed:(Date.now()&65535)+1}),Ht()},onRetry:()=>{L.retry(),Ht()},onNext:()=>{L.nextStage(),Ht()},onPauseToggle:o=>{!ct||o&&O.isModalOpen()||J.setPaused(o)},onAutoActionToggle:o=>{L.autoBubble=o}}),Ba=new Qa;Ba.mountTouchControls(O.appEl,{actionALabel:"BLOW",jumpLabel:"JUMP",accentColor:"#36b39a",layout:"platform"});function nn(){const o=L.stars(),t=L.objectives;N.recordStageClear("aero-pop",L.stageIndex,L.score,o),ct=!1,O.showWinModal({title:`${L.stage.name} cleared!`,subtitle:`★ Room cleared${t.noLoss?" &nbsp; ★ No bumps":" &nbsp; ☆ Get through without a bump"}${t.chain>=t.goal?` &nbsp; ★ Chain of ${t.goal}`:` &nbsp; ☆ Pop ${t.goal} critters in one chain`}`,score:L.score,stars:o,stats:[["SCORE",L.score.toLocaleString("en-US")],["BEST CHAIN",`x${t.chain}`],["STARS","★".repeat(o)+"☆".repeat(3-o)]],hasNext:L.stageIndex<nt.length-1})}const ca=new Map;function Ia(o){on(o),rt?.on(o,L);const t=(s,e,i)=>it?.float(o.x,o.y,s,e,i);switch(o.type){case"pop":o.combo&&t((o.value??0).toLocaleString("en-US"),["#ffffff","#fff3a6","#ffd95c","#ffb443","#ff8f7a"][Math.min(4,o.combo-1)],20+Math.min(5,o.combo)*4);{const s=o.total??1,e=o.combo||(o.order?ca.get(s)??0:0);ca.set(s,e),e>=3&&o.order===s-1&&(it?.float(o.x,o.y+1.1,`CHAIN x${e}!`,"#fff",38),J.hitStop(60))}break;case"kill":t(`+${(o.value??0).toLocaleString("en-US")}`,"#ffe07a",22);break;case"loot":t(o.loot==="sneaker"?"Speed boots!":o.loot==="candy"?"Rapid bubbles!":`+${(o.value??0).toLocaleString("en-US")}`,"#b9f5c9",19);break;case"escape":t("Grr!","#ff9d8e",24);break;case"extend":it?.float(0,1,"EXTEND! +1 life","#ffe07a",44);break;case"hurry":it?.float(0,1,"Hurry up! A storm is coming","#ffb1a6",34);break;case"boss_hit":t("+2,000","#ffe07a",28),J.hitStop(70);break;case"boss_defeat":J.hitStop(90);break;case"player_hurt":J.hitStop(75),O.flashScreen("rgba(228,87,74,0.55)",.5);break;case"stage_clear":nn();break;case"game_over":ct=!1,N.updateHighScore("aero-pop",L.score),window.setTimeout(()=>O.showLoseModal({reason:L.loseReason,score:L.score}),700);break}}const J=new Za({fixedUpdate:o=>{if(!ct||O.isModalOpen())return;const t=Ba.sample(o);if(t.pausePressed){J.setPaused(!0);return}if(t.rewindPressed){L.retry(),Ht();return}L.step(o,t);for(const s of L.drainEvents())Ia(s)},render:(o,t)=>{const s=J.isPaused();rt?.frame(L,s||!ct?null:o,s?0:t),it?.update(L,t)},onPauseChange:o=>{o&&ct&&!O.isModalOpen()&&O.showPauseModal()}});async function rn(){O.showToast("Winding up the toys...",6e4);try{rt=await as.create(O.canvasMount),await rt.warm(L),it=new ii(O,rt)}catch(o){throw O.showToast(`The room could not be opened: ${o instanceof Error?o.message:String(o)}`,6e4),o}O.showToast("",0),J.start(),O.showTitleScreen(),new URLSearchParams(location.search).has("debug")&&Object.assign(globalThis,{aero:{sim:L,view:rt,loop:J,shell:O,hud:it,enterStage:Ht,present:Ia}})}O.hideModal();rn();
