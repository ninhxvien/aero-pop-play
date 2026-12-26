import{B as Ui,a as Fe,S as Is,V as Y,b as Ss,C as Zt,c as va,d as wa,e as ie,U as ka,f as Ma,g as ls,I as Jt,D as ze,h as Ts,i as Fi,R as Di,L as qi,j as Ni,T as Sa,k as Ta,Q as Kt,E as Ea,P as Be,M as vt,O as Wi,l as $i,m as Vi,n as te,o as Xi,p as Aa,q as La,r as Yi,W as Pa,s as Ca}from"./three-core-BsN8y3Ce.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const Ki="retro5_2026_v1";function Lt(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function De(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":Lt(),"aero-pop":Lt(),"pogo-relic":Lt(),"turbo-ridge":Lt(),"crypt-digger":Lt()},ghosts:{},customLevels:{}}}function K(){try{const o=localStorage.getItem(Ki);if(!o)return De();const t=JSON.parse(o),e=De();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const s of Object.keys(e.games))t.games[s]&&(e.games[s]={...Lt(),...t.games[s]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return De()}}function wt(o){try{localStorage.setItem(Ki,JSON.stringify(o))}catch{}}const Q={load(){return K()},getSettings(){return K().settings},updateSettings(o){const t=K();return t.settings={...t.settings,...o,autoAction:o.autoAction?{...t.settings.autoAction,...o.autoAction}:t.settings.autoAction},wt(t),t.settings},setAutoAction(o,t){const e=K();e.settings.autoAction[o]=t,wt(e)},getProgress(o){return K().games[o]},recordStageClear(o,t,e,s=3,i){const a=K(),r=a.games[o];r.lastPlayedAt=Date.now(),e>r.highScore&&(r.highScore=e),t+1>r.unlockedStage&&(r.unlockedStage=t+1);const n=r.starsByStage[t]??0;if(s>n&&(r.starsByStage[t]=Math.min(3,Math.max(1,s))),i!==void 0&&i>0){const l=r.bestTimesMs[t];(!l||i<l)&&(r.bestTimesMs[t]=Math.round(i))}return wt(a),r},updateHighScore(o,t){const e=K(),s=e.games[o];s.lastPlayedAt=Date.now(),t>s.highScore&&(s.highScore=t,wt(e))},saveGhost(o,t){const e=K();e.ghosts[o]=t,wt(e)},loadGhost(o){return K().ghosts[o]??null},saveCustomLevels(o,t){const e=K();e.customLevels[o]=t,e.games[o].customCount=t.length,wt(e)},loadCustomLevels(o){return K().customLevels[o]??[]},getTotalStars(){const o=K();let t=0;for(const e of Object.keys(o.games))for(const s of Object.values(o.games[e].starsByStage))t+=s;return t},getTotalCleared(){const o=K();let t=0;for(const e of Object.keys(o.games))t+=Object.keys(o.games[e].starsByStage).length;return t}},za={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function Rs(o){return 440*Math.pow(2,(o-69)/12)}class Ba{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=Q.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,Q.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const s=performance.now(),i=this.lastSfxTime[t]??0;return s-i<e?!1:(this.lastSfxTime[t]=s,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=za[t],s=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const i=this.ctx.currentTime,a=e.bass[this.bgmStep%e.bass.length],r=e.lead[this.bgmStep%e.lead.length];if(a>0){const n=this.ctx.createOscillator(),l=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(Rs(a),i),l.gain.setValueAtTime(.45,i),l.gain.exponentialRampToValueAtTime(.001,i+s/1e3*.92),n.connect(l).connect(this.bgmGain),n.start(i),n.stop(i+s/1e3)}if(r>0){const n=this.ctx.createOscillator(),l=this.ctx.createGain();n.type=e.wave,n.frequency.setValueAtTime(Rs(r),i);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,i),l.gain.setValueAtTime(.22,i),l.gain.exponentialRampToValueAtTime(.001,i+s/1e3*.85),n.connect(c).connect(l).connect(this.bgmGain),n.start(i),n.stop(i+s/1e3)}this.bgmStep+=1},s)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,s,i="sine",a=.5,r){if(r&&!this.throttle(r,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const n=this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(Math.max(40,t),n),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e),n+s),c.gain.setValueAtTime(a,n),c.gain.exponentialRampToValueAtTime(.001,n+s),l.connect(c).connect(this.sfxGain),l.start(n),l.stop(n+s+.02)}noise(t,e=1200,s=.35,i){if(i&&!this.throttle(i,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const a=this.ctx.currentTime,r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=n.getChannelData(0);for(let p=0;p<r;p++)l[p]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=n;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(e,a);const d=this.ctx.createGain();d.gain.setValueAtTime(s,a),d.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(h).connect(d).connect(this.sfxGain),c.start(a)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,s)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),s*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,s)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),s*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,s,i){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(r).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const a=55+e*105+(s?42:0)+i*24;this.engineOsc.frequency.setTargetAtTime(a,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(s?.22:.12,this.ctx.currentTime,.05)}}const z=new Ba;function Ia(o){return o==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const kt=.115,_s=200;class Ra{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const s=t.target;(!s||s.tagName!=="INPUT"&&s.tagName!=="TEXTAREA"&&s.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=kt),t==="actionA"&&(this.state.actionABufferTimer=kt),t==="actionB"&&(this.state.actionBBufferTimer=kt)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const s=performance.now(),i=T=>T.some(C=>this.taps.has(C)&&(this.keys.has(C)||s-this.taps.get(C)<_s)),a=T=>T.some(C=>this.keys.has(C))||i(T),r=T=>this.touchFlags[T]||n(T),n=T=>s-(this.taps.get(`touch:${T}`)??-1/0)<_s;let l=0,c=0,h=!1,d=!1,p=!1,f=!1;const m=navigator.getGamepads?.()??[];for(const T of m){if(!T||!T.connected)continue;const C=T.axes[0]??0,F=T.axes[1]??0;Math.abs(C)>.22&&(l=C),Math.abs(F)>.22&&(c=-F),T.buttons[14]?.pressed&&(l=-1),T.buttons[15]?.pressed&&(l=1),T.buttons[12]?.pressed&&(c=1),T.buttons[13]?.pressed&&(c=-1),T.buttons[0]?.pressed&&(h=!0),(T.buttons[2]?.pressed||T.buttons[1]?.pressed)&&(d=!0),(T.buttons[3]?.pressed||T.buttons[5]?.pressed)&&(p=!0),T.buttons[9]?.pressed&&(f=!0);break}const u=a(["ArrowLeft","KeyA"]),x=a(["ArrowRight","KeyD"]),b=a(["ArrowUp","KeyW"]),v=a(["ArrowDown","KeyS"]);e.left=u||r("left")||this.touchStickX<-.24||l<-.3,e.right=x||r("right")||this.touchStickX>.24||l>.3,e.up=b||r("up")||this.touchStickY>.32||c>.32,e.down=v||r("down")||this.touchStickY<-.32||c<-.32;let k=(x?1:0)-(u?1:0);Math.abs(this.touchStickX)>.15?k=this.touchStickX:r("right")?k=1:r("left")?k=-1:Math.abs(l)>.2&&(k=l),e.moveX=Math.max(-1,Math.min(1,k));let y=(b?1:0)-(v?1:0);Math.abs(this.touchStickY)>.15?y=this.touchStickY:r("up")?y=1:r("down")?y=-1:Math.abs(c)>.2&&(y=c),e.moveY=Math.max(-1,Math.min(1,y));const M=Ia(this.keymapMode),w=a(M.jump)||r("jump")||h,L=i(M.jump)||n("jump")||h&&!this.prevPad.jump,B=a(M.actionA)||r("actionA")||d,O=i(M.actionA)||n("actionA")||d&&!this.prevPad.a,G=a(M.actionB)||r("actionB")||p,H=i(M.actionB)||n("actionB")||p&&!this.prevPad.b;return e.jumpHeld=w,e.jumpPressed=L,e.actionAHeld=B,e.actionAPressed=O,e.actionBHeld=G,e.actionBPressed=H,e.pausePressed=i(["Escape","KeyP"])||f&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=i(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,L?e.jumpBufferTimer=kt:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),O?e.actionABufferTimer=kt:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),H?e.actionBBufferTimer=kt:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:h,a:d,b:p,start:f},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const s=document.createElement("div");s.className="r5-touch-deck",s.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const i=document.createElement("div");i.className="r5-touch-cluster r5-touch-dpad";const a=(n,l,c,h)=>{const d=document.createElement("button");d.type="button",d.className=`r5-tbtn ${l}`,d.textContent=n,d.setAttribute("aria-label",h);const p=()=>{this.touchFlags[c]=!1,d.classList.remove("is-active")};return d.addEventListener("pointerdown",f=>{f.preventDefault(),d.setPointerCapture?.(f.pointerId),this.touchFlags[c]=!0,this.taps.set(`touch:${c}`,performance.now()),d.classList.add("is-active")}),d.addEventListener("pointerup",p),d.addEventListener("pointercancel",p),d.addEventListener("lostpointercapture",p),d};if(e.layout==="race")i.classList.add("r5-dpad-race"),i.append(a("▲","r5-tbtn-sm","up","Lane Up"),a("▼","r5-tbtn-sm","down","Lane Down"),a("↺","r5-tbtn-sm","left","Pitch Back"),a("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){i.classList.add("r5-dpad-cross");const n=document.createElement("span"),l=document.createElement("span");i.append(n,a("▲","r5-tbtn-sm","up","Up"),l,a("◀","r5-tbtn-sm","left","Left"),a("▼","r5-tbtn-sm","down","Down"),a("▶","r5-tbtn-sm","right","Right"))}else i.classList.add("r5-dpad-lr"),i.append(a("◀","r5-tbtn-lg","left","Left"),a("▶","r5-tbtn-lg","right","Right"));const r=document.createElement("div");return r.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&r.append(a(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),r.append(a(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&r.append(a(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),s.append(i,r),t.appendChild(s),this.touchRoot=s,s}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}function _a(){let o=!1;const t={};return e=>(Object.assign(t,e),t.jumpHeld=e.jumpHeld||e.up,t.jumpPressed=e.jumpPressed||e.up&&!o,o=e.up,t)}const Ht=1/60,js=4;class ja{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let s=(e-this.lastTime)/1e3;if(this.lastTime=e,s<0&&(s=0),s>.1&&(s=.1),this.frameMs=this.frameMs*.9+s*1e3*.1,this.fpsAccum+=s,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,s);return}if(this.hitStopTimer>0){this.hitStopTimer-=s,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/Ht,s);return}this.accumulator+=s;let i=0;for(;this.accumulator>=Ht&&i<js;)this.callbacks.fixedUpdate(Ht),this.accumulator-=Ht,i+=1;i>=js&&(this.accumulator=0);const a=Math.max(0,Math.min(1,this.accumulator/Ht));this.callbacks.render(a,s)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let Hs=!1;function Ha(){if(Hs)return;Hs=!0;const o=document.createElement("style");o.textContent=`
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
  `,document.head.appendChild(o)}class Oa{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){Ha(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const s=document.createElement("div");s.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",s.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const i=document.createElement("div");if(i.className="r5-bar-group",t.autoActionLabel){const l=Q.getSettings().autoAction[t.gameId],c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${l?"is-on":""}`,c.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,c.onclick=()=>{z.unlock();const h=!Q.getSettings().autoAction[t.gameId];Q.setAutoAction(t.gameId,h),c.classList.toggle("is-on",h),c.textContent=`${t.autoActionLabel}: ${h?"ON":"OFF"}`,t.onAutoActionToggle?.(h)},this.autoBtn=c,i.append(c)}if(t.extraTopButton){const n=document.createElement("button");n.type="button",n.className="r5-icon-btn",n.textContent=t.extraTopButton.label,n.onclick=()=>{z.unlock(),t.extraTopButton?.onClick()},i.append(n)}if(t.onVisualTierToggle){const n=Q.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${n==="ultra"?"is-on":""}`,l.textContent=n==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{z.unlock();const c=(Q.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";Q.updateSettings({visualTier:c}),l.classList.toggle("is-on",c==="ultra"),l.textContent=c==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(c)},this.tierBtn=l,i.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=z.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{z.unlock();const n=z.toggleMute();this.muteBtn.textContent=n?"🔇":"🔊"};const a=document.createElement("button");a.type="button",a.className="r5-icon-btn",a.textContent="⏸",a.setAttribute("aria-label","Pause"),a.onclick=()=>{z.unlock(),t.onPauseToggle(!0)},i.append(this.muteBtn,a),e.append(s,i),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const r=document.createElement("div");r.className="r5-controls-hint",r.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,r,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const s=document.createElement("div");return s.className="r5-chip",s.innerHTML=`<span>${t}</span> <b>${e}</b>`,s}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=Q.getProgress(this.cfg.gameId),s=new Set(this.cfg.bossStages??[]);let i="";for(let r=0;r<this.cfg.stageCount;r++){const n=this.cfg.stageLabels?.[r]??`${r+1}`,l=e.starsByStage[r]??0,c=l>0?"★".repeat(l)+"☆".repeat(3-l):s.has(r)?"BOSS":"PLAY";i+=`<button type="button" class="r5-stage-pill ${s.has(r)?"is-boss":""}" data-stage="${r}"><span>${n}</span><small>${c}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${e.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(e.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(e.starsByStage).reduce((r,n)=>r+n,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${i}</div>
      <div class="r5-btn-row" id="r5-title-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-play-btn">▶ PLAY STAGE 1</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{z.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(r=>{r.addEventListener("click",()=>{z.unlock();const n=Number(r.dataset.stage);this.hideModal(),this.cfg.onStartStage(n)})});const a=this.modalEl.querySelector("#r5-title-actions");if(a&&t)for(const r of t){const n=document.createElement("button");n.type="button",n.className="r5-btn r5-btn-ghost",n.textContent=r.label,n.onclick=()=>{z.unlock(),this.hideModal(),r.onClick()},a.appendChild(n)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const s=this.modalEl.querySelector("#r5-resume-btn");!s||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),s.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),s=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([i,a])=>`<div class="r5-stat-box"><b>${a}</b><span>${i}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${s}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{z.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{z.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${Q.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{z.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{z.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}const Os=new URLSearchParams(globalThis.location?.search??""),Gs=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,Us=(o,t)=>Os.has(o)?Os.get(o)!=="0":t,Ga=[-.45,1,.75],Z={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},Ua=1511695,N={touch:Gs,lite:Us("lite",Gs),shadows:Us("shadow",!0)},Fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Da={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},qa={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function Na(o){const t=new DataView(o);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(o,20,e))),i=20+e+8,a=n=>{const l=s.accessors[n],c=s.bufferViews[l.bufferView],h=Fa[l.componentType],d=c.byteStride?c.byteStride/h.BYTES_PER_ELEMENT:Da[l.type];return{array:new h(o,i+(c.byteOffset??0)+(l.byteOffset??0),l.count*d),size:d,normalized:!!l.normalized}},r={};for(const n of s.nodes){const l=s.meshes[n.mesh],{attributes:c,indices:h}=l.primitives[0],d=new Ui,p=a(c.POSITION),f=n.scale?.[0]??1,m=new Float32Array(p.array.length/p.size*3);for(let u=0,x=0;u<p.array.length;u+=p.size,x+=3)m[x]=p.array[u]*f,m[x+1]=p.array[u+1]*f,m[x+2]=p.array[u+2]*f;d.setAttribute("position",new Fe(m,3));for(const[u,x]of Object.entries(qa)){const b=a(c[u]);d.setAttribute(x,new Fe(b.array,b.size,b.normalized))}d.setIndex(new Fe(a(h).array,1)),d.userData=l.extras??{},d.computeBoundingSphere(),r[l.name]=d}return r}const Wa=()=>location.pathname.includes("/games/")?"../models/":"./models/";class Qi extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}async function $a(o,t){const e=new Qi;return await Promise.all(t.map(async s=>{const i=async r=>{const n=await fetch(`${Wa()}${o}/${s}${r}.glb`),l=n.headers.get("content-type")??"";return n.ok&&!l.includes("text/html")?n.arrayBuffer():null},a=N.lite&&await i(".lite")||await i("");if(!a)throw new Error(`models/${o}/${s}.glb is missing: run node art/build.mjs ${o} ${s}`);for(const[r,n]of Object.entries(Na(a))){if(e.has(r))throw new Error(`two models are called ${r}`);e.set(r,n)}})),e}Is.tonemapping_pars_fragment=Is.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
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
  }`);const yt=N.touch?4:8,Mt=o=>new Zt(o),X={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Y(...Ga).normalize()},uSunColor:{value:Mt(Z.sun).multiplyScalar(Z.sunPower)},uSky:{value:Mt(Z.sky).multiplyScalar(Z.skyPower)},uBounce:{value:Mt(Z.bounce).multiplyScalar(Z.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:Mt(3818070)},uMirrorMid:{value:Mt(15986922)},uMirrorHigh:{value:Mt(6262736)},uPoolPos:{value:Array.from({length:yt},()=>new Ss(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:yt},()=>new Y)}};function Va({sun:o=Z.sun,sunPower:t=Z.sunPower,sky:e=Z.sky,skyPower:s=Z.skyPower,bounce:i=Z.bounce,bouncePower:a=Z.bouncePower,dir:r,mirror:n}={}){r&&X.uSunDir.value.set(...r).normalize(),n&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,c)=>X[l].value.set(n[c])),X.uSunColor.value.set(o).multiplyScalar(t),X.uSky.value.set(e).multiplyScalar(s),X.uBounce.value.set(i).multiplyScalar(a)}function Xa(o,t){X.uInkWidth.value=o*t}function Fs(o){o.toneMapping=va,o.toneMappingExposure=1,o.shadowMap.enabled=N.shadows,o.shadowMap.type=wa,o.info.autoReset=!1}const He=`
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
  uniform vec4 uPoolPos[${yt}];
  uniform vec3 uPoolCol[${yt}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${yt}; i++) {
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
`,Zi=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,Ji=`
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
      ${N.touch?`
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
`;function ta({uniforms:o={},...t}){return new ie({lights:!0,uniforms:{...ka.clone(Ma.lights),...X,...o},...t})}class Ya{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,e,s,i,{power:a=2,radius:r=4,life:n=.25,delay:l=0,rise:c=.02,flicker:h=0}={}){this.flashes.push({x:t,y:e,z:s,color:i,power:a,radius:r,life:n,born:this.now+l,rise:c,flicker:h}),this.flashes.length>64&&this.flashes.shift()}hold(t,e,s,i,a,r){this.held.push({x:t,y:e,z:s,color:i,level:a,radius:r})}frame(t,e){this.now=t,this.flashes=this.flashes.filter(a=>t-a.born<a.life);const s=this.held;for(const a of this.flashes){const r=t-a.born;if(r<0)continue;const n=r/a.life,l=a.flicker?1-a.flicker*(.5+.5*Math.sin(r*71+a.x)):1;s.push({x:a.x,y:a.y,z:a.z,color:a.color,radius:a.radius,level:a.power*Math.min(1,r/a.rise+.35)*(1-n)*(1-n)*l})}const i=a=>a.level*a.radius/(this.nearby+Math.hypot(a.x-e.x,a.z-e.z));s.length>yt&&s.sort((a,r)=>i(r)-i(a));for(let a=0;a<yt;a++){const r=s[a],n=X.uPoolPos.value[a],l=X.uPoolCol.value[a];r?(n.set(r.x,r.y,r.z,1/(r.radius*r.radius)),l.set(r.color[0]*r.level,r.color[1]*r.level,r.color[2]*r.level)):l.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const Ot={LEG_L:1,LEG_R:2,ARM_L:3,ARM_R:4},Ka=6.5,Es=`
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
`,Qa=`
  ${Zi}
  ${He}
  ${Es}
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
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${Ka.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Za=`
  ${Ji}
  ${He}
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
  }`;function Ja(o={}){return ta({vertexShader:Qa,fragmentShader:Za,...o})}function to({color:o=Ua,width:t=1,...e}={}){return new ie({...e,side:ls,shadowSide:ls,uniforms:{...X,uInk:{value:new Zt(o)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${Es}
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
      }`})}let Ds=null;function eo(){return Ds??=new ie({side:ls,uniforms:{uTime:X.uTime},vertexShader:`
      uniform float uTime;
      ${Es}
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
      }`}),Ds}function ea(o,t=0,e=1/0){const s=new Ui;for(const[i,a]of Object.entries(o.attributes))s.setAttribute(i,a);return s.setIndex(o.index),s.boundingSphere=o.boundingSphere,s.userData=o.userData,s.setDrawRange(t,e),s}const so=o=>ea(o,o.userData.skip??0),io=o=>ea(o,0,o.userData.inkCount??1/0),qs=Object.freeze({});class It{constructor(t,e,s,{cap:i=48,outline:a=null,shadow:r=!0,order:n=0}={}){const l=so(e);this.cap=i,this.count=0;const c=d=>new Ts(new Float32Array(i*d),d).setUsage(ze);this.anim=c(4),this.more=c(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new Jt(l,s,i),this.mesh.instanceMatrix.setUsage(ze),this.mesh.instanceColor=c(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let h=this.mesh;a&&(h=new Jt(io(l),a,i),h.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(h)),h.customDepthMaterial=eo(),h.castShadow=r;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=n,t.add(d)}begin(){this.count=0}add(t,e,s,i,a=qs){if(this.count>=this.cap)return;const{tilt:r=0,roll:n=0}=a,l=a.scale??1,c=a.sx??l,h=a.sy??l,d=this.mesh.instanceMatrix.array,p=this.count*16,f=Math.cos(i),m=Math.sin(i),u=Math.cos(r),x=Math.sin(r),b=Math.cos(n),v=Math.sin(n),k=-f*x,y=-m*x;d[p]=f*u*c,d[p+1]=x*c,d[p+2]=m*u*c,d[p+3]=0,d[p+4]=(k*b-m*v)*h,d[p+5]=u*b*h,d[p+6]=(y*b+f*v)*h,d[p+7]=0,d[p+8]=(-m*b-k*v)*l,d[p+9]=-u*v*l,d[p+10]=(f*b-y*v)*l,d[p+11]=0,d[p+12]=t,d[p+13]=e,d[p+14]=s,d[p+15]=1,this.fill(a)}addTurned(t,e,s,i,a=qs){if(this.count>=this.cap)return;const{scale:r=1}=a,n=this.mesh.instanceMatrix.array,l=this.count*16,{x:c,y:h,z:d,w:p}=i;n[l]=(1-2*(h*h+d*d))*r,n[l+1]=2*(c*h+d*p)*r,n[l+2]=2*(c*d-h*p)*r,n[l+3]=0,n[l+4]=2*(c*h-d*p)*r,n[l+5]=(1-2*(c*c+d*d))*r,n[l+6]=2*(h*d+c*p)*r,n[l+7]=0,n[l+8]=2*(c*d+h*p)*r,n[l+9]=2*(h*d-c*p)*r,n[l+10]=(1-2*(c*c+h*h))*r,n[l+11]=0,n[l+12]=t,n[l+13]=e,n[l+14]=s,n[l+15]=1,this.fill(a)}fill({phase:t=0,stride:e=0,recoil:s=0,flash:i=0,spin:a=0,steer:r=0,char:n=0,open:l=0,tint:c=null}){const h=this.count++,d=this.anim.array;d[h*4]=t,d[h*4+1]=e,d[h*4+2]=s,d[h*4+3]=i;const p=this.more.array;p[h*4]=a,p[h*4+1]=r,p[h*4+2]=n,p[h*4+3]=l;const f=this.mesh.instanceColor.array;f[h*3]=c?c[0]:1,f[h*3+1]=c?c[1]:1,f[h*3+2]=c?c[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(ce(this.mesh.instanceMatrix,t),ce(this.mesh.instanceColor,t),ce(this.anim,t),ce(this.more,t))}}function ce(o,t){const e=o.live??={start:0,count:0};e.count=t*o.itemSize,o.clearUpdateRanges(),o.updateRanges.push(e),o.needsUpdate=!0}function cs(o,t,e){let s=Math.imul(o,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function he(o,t,e,s,i){const a=o/t,r=new Float32Array(t*t),n=new Float32Array(t*t);for(let l=0;l<r.length;l++){const c=cs(l%t,Math.floor(l/t),e)*Math.PI*2;r[l]=Math.cos(c),n[l]=Math.sin(c)}for(let l=0;l<o;l++){const c=l/a,h=Math.floor(c),d=c-h,p=d*d*d*(d*(d*6-15)+10),f=h%t*t,m=(h+1)%t*t;for(let u=0;u<o;u++){const x=u/a,b=Math.floor(x),v=x-b,k=v*v*v*(v*(v*6-15)+10),y=b%t,M=(b+1)%t,w=r[f+y]*v+n[f+y]*d,L=r[f+M]*(v-1)+n[f+M]*d,B=r[m+y]*v+n[m+y]*(d-1),O=r[m+M]*(v-1)+n[m+M]*(d-1);s[l*o+u]+=i*(w+(L-w)*k+(B+(O-B)*k-w-(L-w)*k)*p)}}}function Ns(o,t,e,s,i){const a=o/t;for(let r=0;r<o;r++){const n=r/a,l=Math.floor(n);for(let c=0;c<o;c++){const h=c/a,d=Math.floor(h);let p=9,f=9;for(let m=-1;m<=1;m++)for(let u=-1;u<=1;u++){const x=(d+u+t)%t,b=(l+m+t)%t,v=d+u+cs(x,b,e)-h,k=l+m+cs(x,b,e+1)-n,y=v*v+k*k;y<p?(f=p,p=y):y<f&&(f=y)}s[r*o+c]=i?Math.sqrt(f)-Math.sqrt(p):-Math.sqrt(p)}}}function de(o,t,e){let s=1/0,i=-1/0;for(const a of o)a<s&&(s=a),a>i&&(i=a);for(let a=0;a<o.length;a++)t[a*4+e]=Math.round((o[a]-s)/(i-s)*255)}function Ws(o=256,t=7){const e=new Uint8Array(o*o*4),s=()=>new Float32Array(o*o),i=s();[4,8,16,32,64].forEach((c,h)=>he(o,c,t+h,i,.55**h)),de(i,e,0);const a=s();he(o,32,t+11,a,.7),he(o,64,t+12,a,.8),he(o,128,t+13,a,1),de(a,e,1);const r=s();Ns(o,8,t+21,r,!1),de(r,e,2);const n=s();Ns(o,7,t+31,n,!0),de(n,e,3);const l=new Fi(e,o,o);return l.wrapS=l.wrapT=Di,l.magFilter=qi,l.minFilter=Ni,l.generateMipmaps=!0,l.needsUpdate=!0,l}function hs(){if(document.hidden)return;z.unlock();const o=z.ctx;o&&String(o.state)==="interrupted"&&o.resume().catch(()=>{})}function ao(o,t){function e(){o.clear();for(const s of t.querySelectorAll(".r5-tbtn.is-active"))s.classList.remove("is-active")}return window.addEventListener("pointerdown",hs,!0),window.addEventListener("touchend",hs,{capture:!0,passive:!0}),window.addEventListener("pointercancel",e),window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("orientationchange",e),matchMedia("(orientation: landscape)").addEventListener("change",e),document.addEventListener("visibilitychange",e),e}const Rt=document.querySelector("#winding"),oo=Rt.querySelector("span"),Qt=Rt.querySelector("progress"),$s=Rt.querySelector("button");function lt(o="",t){Rt.isConnected||document.body.append(Rt),Rt.hidden=!o,oo.textContent=o,$s.hidden=!t,$s.onclick=t??null,Qt.hidden=!!t,o&&Qt.value===Qt.max&&Qt.removeAttribute("value")}function mt(){Qt.value++}function st(){return new Promise(o=>{window.requestIdleCallback?window.requestIdleCallback(()=>o(),{timeout:32}):setTimeout(o,0)})}function ct(o){let t;return()=>t??=o().catch(e=>{throw t=void 0,e})}function sa(o){return ct(async()=>{const t=await $a("aero-pop",[o]);for(const[e,s]of t)Pt.set(e,s);o!=="baron"&&mt()})}const Pt=new Qi,no=["hero","loot","stage","critters"].map(sa),As=ct(async()=>{await Promise.all(no.map(o=>o()))}),ro=sa("baron");function bt(o){return ct(async()=>{const t=location.pathname.includes("/games/")?"../":"./",e=new Image;e.crossOrigin="anonymous",e.src=t+"art/aero-pop/"+o+".webp",await e.decode();const s=new Sa(e);return s.colorSpace=Ta,s.needsUpdate=!0,o==="room-wood"&&mt(),s})}const ia={wood:bt("room-wood"),mint:bt("room-mint"),candy:bt("room-candy"),boss:bt("room-boss")},lo=bt("front-curtain"),co=bt("front-blocks"),ho=bt("front-ball"),po=ct(async()=>{const o=await Promise.all([lo(),co(),ho()]);return mt(),o}),aa=ct(async()=>{if(!N.lite){await st();const t=Ws();return mt(),t}const o=await new Promise((t,e)=>{const s=new Worker(new URL(""+new URL("noise.worker-D-R-MgTK.js",import.meta.url).href,import.meta.url),{type:"module"});s.onmessage=({data:{data:i,width:a}})=>{s.terminate();const r=new Fi(i,a,a);r.wrapS=r.wrapT=Di,r.magFilter=qi,r.minFilter=Ni,r.generateMipmaps=r.needsUpdate=!0,t(r)},s.onerror=()=>{s.terminate(),e()}}).catch(()=>Ws());return mt(),o}),ds=o=>Math.min(5,Math.ceil(o.spawns.length/o.wind.gather.length)),gt=[{id:1,name:"Sunbeam Toyroom",subtitle:"Trap the critters, let the wind gather them, then pop them all at once!",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-2.8,w:9.8},{x:-4.8,y:-.2,w:4.4},{x:4.8,y:-.2,w:4.4},{x:0,y:2.3,w:8.4}],spawns:[{kind:"bopper",x:-2.6,y:2.9},{kind:"bopper",x:2.6,y:2.9},{kind:"bopper",x:-4.4,y:.4},{kind:"bopper",x:4.4,y:.4}],elementalDrops:["normal"],theme:"wood"},{id:2,name:"Breeze Carousel",subtitle:"Hold JUMP while landing on a bubble to bounce up.",wind:{preset:"updraft",gather:[{x:0,y:3.7}]},wrapVertical:!1,shelves:[{x:-4.2,y:-2.7,w:5.2},{x:4.2,y:-2.7,w:5.2},{x:0,y:-.1,w:6.2},{x:-5,y:2.4,w:3.8},{x:5,y:2.4,w:3.8}],spawns:[{kind:"bopper",x:-4.8,y:3},{kind:"bopper",x:4.8,y:3},{kind:"hopper",x:0,y:.5},{kind:"bopper",x:-3.5,y:-2.1},{kind:"bopper",x:3.5,y:-2.1}],elementalDrops:["lightning"],theme:"mint"},{id:3,name:"Cascade Loft",subtitle:"A water bubble floods the shelves and sweeps critters away.",wind:{preset:"updraft",gather:[{x:0,y:4.1}]},wrapVertical:!0,shelves:[{x:0,y:-3,w:6.8},{x:-4.6,y:-.6,w:4.8},{x:4.6,y:-.6,w:4.8},{x:0,y:1.9,w:10.6}],spawns:[{kind:"slinger",x:-3.4,y:2.5},{kind:"slinger",x:3.4,y:2.5},{kind:"bopper",x:-4.6,y:0},{kind:"bopper",x:4.6,y:0},{kind:"bopper",x:0,y:-2.4}],elementalDrops:["water","water"],theme:"mint"},{id:4,name:"Zap Corridor",subtitle:"A lightning bubble zaps the whole row it is in.",wind:{preset:"sweep",gather:[{x:0,y:4}]},wrapVertical:!0,shelves:[{x:-4,y:-2.8,w:4.8},{x:4,y:-2.8,w:4.8},{x:0,y:0,w:9},{x:-3.8,y:2.7,w:4.8},{x:3.8,y:2.7,w:4.8}],spawns:[{kind:"glider",x:-3.8,y:3.3},{kind:"glider",x:3.8,y:3.3},{kind:"slinger",x:0,y:.6},{kind:"hopper",x:-3.8,y:-2.2},{kind:"hopper",x:3.8,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","lightning"],theme:"wood"},{id:5,name:"Ember Nursery",subtitle:"A fire bubble drops a burning carpet on the shelf below.",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-3.1,w:11.4},{x:-4.6,y:-.4,w:4.6},{x:4.6,y:-.4,w:4.6},{x:0,y:2.2,w:6.8}],spawns:[{kind:"slinger",x:-2.2,y:2.8},{kind:"slinger",x:2.2,y:2.8},{kind:"glider",x:-4.6,y:.2},{kind:"glider",x:4.6,y:.2},{kind:"bopper",x:-3,y:-2.5},{kind:"bopper",x:3,y:-2.5}],elementalDrops:["fire","fire"],theme:"candy"},{id:6,name:"Pinwheel Attic",subtitle:"Two winds, two clusters. Choose your side.",wind:{preset:"swirl",gather:[{x:-3.4,y:4.5},{x:3.4,y:4.5}]},wrapVertical:!0,shelves:[{x:-5,y:-2.5,w:3.8},{x:0,y:-2.5,w:3.6},{x:5,y:-2.5,w:3.8},{x:-3,y:.3,w:4.4},{x:3,y:.3,w:4.4},{x:0,y:2.9,w:8.6}],spawns:[{kind:"hopper",x:-3.2,y:3.5},{kind:"hopper",x:3.2,y:3.5},{kind:"glider",x:-3,y:.9},{kind:"glider",x:3,y:.9},{kind:"bopper",x:-5,y:-1.9},{kind:"bopper",x:5,y:-1.9},{kind:"slinger",x:0,y:-1.9}],elementalDrops:["water","lightning"],theme:"candy"},{id:7,name:"Sky Well",subtitle:"Fall into the gap and come back from the top.",wind:{preset:"sweep",gather:[{x:3.7,y:4.2}]},wrapVertical:!0,shelves:[{x:-5.4,y:-2.6,w:3.6},{x:5.4,y:-2.6,w:3.6},{x:0,y:-.6,w:5.6},{x:-4.8,y:1.6,w:4.2},{x:4.8,y:1.6,w:4.2},{x:0,y:3.3,w:4.8}],spawns:[{kind:"glider",x:0,y:3.9},{kind:"slinger",x:-4.8,y:2.2},{kind:"slinger",x:4.8,y:2.2},{kind:"hopper",x:0,y:0},{kind:"bopper",x:-5.2,y:-2},{kind:"bopper",x:5.2,y:-2},{kind:"glider",x:0,y:-4.6}],elementalDrops:["water","fire"],theme:"mint"},{id:8,name:"Prism Parlor",subtitle:"All three elements. Chain them!",wind:{preset:"swirl",gather:[{x:0,y:3.4}]},wrapVertical:!0,shelves:[{x:0,y:-3.2,w:10},{x:-5,y:-.9,w:4.2},{x:5,y:-.9,w:4.2},{x:0,y:1.1,w:6},{x:-4.8,y:3,w:4},{x:4.8,y:3,w:4}],spawns:[{kind:"slinger",x:-4.8,y:3.6},{kind:"slinger",x:4.8,y:3.6},{kind:"glider",x:0,y:1.7},{kind:"hopper",x:-5,y:-.3},{kind:"hopper",x:5,y:-.3},{kind:"bopper",x:-2.8,y:-2.6},{kind:"bopper",x:2.8,y:-2.6}],elementalDrops:["lightning","water","fire"],theme:"wood"},{id:9,name:"Grand Windbox",subtitle:"Grumpy escapees run fast. Pop them in time.",wind:{preset:"swirl",gather:[{x:0,y:4.2}]},wrapVertical:!0,shelves:[{x:-3.6,y:-2.8,w:5.4},{x:3.6,y:-2.8,w:5.4},{x:-5.2,y:-.3,w:3.8},{x:0,y:.1,w:3.6},{x:5.2,y:-.3,w:3.8},{x:-3.6,y:2.6,w:5},{x:3.6,y:2.6,w:5}],spawns:[{kind:"glider",x:-3.6,y:3.2},{kind:"glider",x:3.6,y:3.2},{kind:"hopper",x:-5.2,y:.3},{kind:"hopper",x:5.2,y:.3},{kind:"slinger",x:0,y:.7},{kind:"slinger",x:-3.6,y:-2.2},{kind:"slinger",x:3.6,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","water","lightning"],theme:"candy"},{id:10,name:"Baron Alchemist Dome",subtitle:"Zap the Baron out of the sky with element bubbles!",wind:{preset:"updraft",gather:[{x:-5.7,y:2.7},{x:5.7,y:2.7}]},wrapVertical:!1,shelves:[{x:-5.2,y:-2.9,w:4.8},{x:5.2,y:-2.9,w:4.8},{x:0,y:-1.3,w:5},{x:-6.4,y:.6,w:3},{x:6.4,y:.6,w:3}],spawns:[{kind:"bopper",x:-4.8,y:-2.3},{kind:"bopper",x:4.8,y:-2.3},{kind:"hopper",x:0,y:-.7}],elementalDrops:["lightning","fire","lightning","water"],boss:{hp:12,x:0,y:3},theme:"candy"}],rt=16,fo=12,P=-5.4,ht=5.4,Ie=2.4,g={gravity:29,fallGravity:34,runSpeed:5.6,bootsSpeed:7.2,groundAccel:62,groundBrake:80,airAccel:42,jumpSpeed:14.2,jumpCut:.75,jumpCutFrom:7,jumpBuffer:.14,coyote:.12,bounceSpeed:13.6,playerHalfW:.42,playerHalfH:.58,enemyHalfW:.42,enemyHalfH:.52,bubbleR:.6,trapR:.74,blowTime:.34,blowSpeed:11,candyBlowSpeed:14.5,blowCooldown:.24,candyCooldown:.15,bubbleLife:14,escapeTime:12.5,maxEmpty:14,chainGap:.052,chainReach:.2,hurtTime:.55,invulnTime:2.4,readyTime:1.2,hurryTime:50,bossRadius:1.6,bossAimTime:.5},Gt=[],Ut=new Set;function uo(o,t){t.count=0,Ut.clear();for(const e of o){if(!e.alive||e.phase!=="float"||e.enemyId===0||Ut.has(e.id))continue;let s=0,i=0,a=-1/0;for(Gt.length=0,Gt.push(e),Ut.add(e.id);Gt.length;){const r=Gt.pop();r.enemyId>0&&(s++,i+=r.x),a=Math.max(a,r.y+r.r);for(const n of o)!n.alive||n.phase!=="float"||Ut.has(n.id)||Math.hypot(r.x-n.x,r.y-n.y)-r.r-n.r>g.chainReach||(Ut.add(n.id),Gt.push(n))}s>t.count&&(t.count=s,t.x=i/s,t.top=a)}return t}const Ft=(o,t,e)=>Math.max(t,Math.min(e,o)),_t=rt/2+.4,zt=(o,t)=>o.px+(o.x-o.px)*t,ps=(o,t)=>o.py+(o.y-o.py)*t;class mo{count=0;x=0;top=0;left=0;right=0;stack=new Uint16Array(128);seen=new Uint8Array(128);sample(t){this.count=0;const e=Math.min(this.stack.length,t.length);this.seen.fill(0,0,e);for(let s=0;s<e;s++){const i=t[s];if(!i.alive||!i.enemyId||i.phase!=="float"||this.seen[s])continue;let a=1,r=0,n=0,l=-1/0,c=1/0,h=-1/0;for(this.stack[0]=s,this.seen[s]=1;a;){const d=t[this.stack[--a]];d.enemyId&&(r++,n+=d.x),l=Math.max(l,d.y+d.r),c=Math.min(c,d.x-d.r),h=Math.max(h,d.x+d.r);for(let p=0;p<e;p++){const f=t[p];if(this.seen[p]||!f.alive||f.phase!=="float")continue;const m=d.x-f.x,u=d.y-f.y,x=d.r+f.r+g.chainReach;Math.abs(m)>x||Math.abs(u)>x||Math.hypot(m,u)-d.r-f.r>g.chainReach||(this.stack[a++]=p,this.seen[p]=1)}}r>this.count&&(this.count=r,this.x=n/r,this.top=l,this.left=c,this.right=h)}}}function Vs(o,t,e){return Math.abs(o)<=(e?6:4.3)&&Math.abs(t)<=(e?3.8:3)}const oa=o=>Math.min(2.15,_t-Math.abs(o));class xo{x=0;span=0;velocity=0;lead=0;anchor=0;last=0;held=0;delay=0;scaleSpeed=0;grace=0;clusterL=0;clusterR=0;left=0;right=0;reset(){this.span=this.velocity=this.lead=this.delay=this.scaleSpeed=this.grace=0}include(t,e){this.left=Math.min(this.left,t-e),this.right=Math.max(this.right,t+e)}threat(t,e,s,i,a=!1){const r=zt(t,i),n=ps(t,i),l=a?.35:.18;(Vs(r-e,n-s,a)||Vs(r+t.vx*l-e,n+t.vy*l-s,a))&&this.include(r,a?.65:.95)}step(t,e,s,i,a,r){const n=t.player,l=zt(n,i),c=ps(n,i),h=!this.span;h&&(this.last=this.anchor=l,this.lead=r?0:n.facing*1.05),this.left=1/0,this.right=-1/0,e.count>=2?(this.clusterL=e.left-.35,this.clusterR=e.right+.35,this.grace=.52):this.grace-=a,this.grace>0&&(this.left=this.clusterL,this.right=this.clusterR);for(const m of t.enemies)m.alive&&m.state==="active"&&this.threat(m,l,c,i);for(const m of t.bubbles)m.alive&&m.enemyId&&m.phase==="float"&&m.escapeTimer<=3&&this.threat(m,l,c,i);for(const m of t.hazards)m.alive&&(m.kind==="flask"?this.include(zt(m,i),.85):m.kind==="orb"&&this.threat(m,l,c,i,!0));t.cloud.active&&this.threat(t.cloud,l,c,i,!0);const d=t.boss;if(d?.alive){const m=zt(d,i);this.include(m,2.35),this.include(m+Ft(d.vx*.55,-2,2),2.15)}const p=Math.max(s,d?11.95:0),f=Math.max(1,Math.ceil(a*120));for(let m=1;m<=f;m++){const u=this.last+(l-this.last)*(m/f);this.advance(u,n.facing,p,a/f,r,h&&m===1)}this.last=l}advance(t,e,s,i,a,r){const n=oa(t),l=Math.max(-_t,Math.min(this.left,t-n)),c=Math.min(_t,Math.max(this.right,t+n)),h=Math.max(s,c-l);r&&(this.span=this.held=h),h>=this.held?(this.delay=a?2:.95,this.held=h):(this.delay-=i)<=0&&(this.held=h);const d=this.held>this.span?7:2.5,p=Math.exp(-d*i),f=this.span-this.held,m=this.scaleSpeed+d*f;this.span=this.held+(f+m*i)*p,this.scaleSpeed=(this.scaleSpeed-d*m*i)*p,((this.span-this.held)*f<=0||Math.abs(this.span-this.held)<.001)&&(this.span=this.held,this.scaleSpeed=0);const u=this.span/2,x=_t-u,b=u-n,v=Math.max(-x,t-b),k=Math.min(x,t+b),y=a?1.7:.85;this.anchor=Ft(this.anchor,t-y,t+y),this.lead+=((a?0:e*1.05)-this.lead)*(1-Math.exp(-i*5));const M=this.anchor+this.lead,w=Ft(c-l>this.span?(l+c)/2:Ft(M,c-u,l+u),v,k);r&&(this.x=w);const L=11,B=Math.exp(-L*i),O=this.x-w,G=this.velocity+L*O,H=w+(O+G*i)*B;this.x=Ft(H,v,k),this.velocity=H===this.x?(this.velocity-L*G*i)*B:0,Math.abs(w-this.x)<1e-4&&Math.abs(this.velocity)<.001&&(this.x=w,this.velocity=0)}}const na=['<circle r="7" fill="#ff9375"/><path d="M-3 -2v2m6-2v2M-2 3h4"/>','<circle r="8" fill="#c9edff" stroke="#8054ad"/><path stroke="#b12d27" d="M0 -4v5M0 4v.2"/>','<circle r="8" fill="#e94936"/><path stroke="white" d="M-5 -3l3 2m7-2L2-1M-3 4Q0 0 3 4"/>','<path fill="#8371ac" d="M-7 1Q-10-4-5-4Q-2-10 3-5Q10-5 7 1Z"/><path fill="#ffe254" d="M0 0l-4 5h4l-1 4 6-6H1l2-3"/>','<path fill="#a168c3" d="M-7 -6l4 4 3-5 3 5 4-4-2 11H-5Z"/><path d="M-5 2H5"/>','<path d="M-8 3h4M-7-2h4"/><circle cx="2" r="5" fill="#fc6242"/><circle cx="1" cy="-2" r="1" stroke="white"/>','<path fill="#92df50" d="M-3 -7h6v6l4 6-1 2H-6l-1-2 4-6Z"/><path d="M-4-7h8M-3 1h6"/>'],go=na.map((o,t)=>"#aero-pin-"+t),Dt=4,qe="http://www.w3.org/2000/svg";class bo{constructor(t,e){this.view=e,this.svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",this.svg.setAttribute("aria-hidden","true"),this.svg.setAttribute("stroke","#552d1c"),this.svg.setAttribute("stroke-width","2"),this.svg.setAttribute("stroke-linecap","round"),this.svg.setAttribute("stroke-linejoin","round");const s=document.createElementNS(qe,"defs");s.innerHTML=na.map((i,a)=>`<g id="aero-pin-${a}">${i}</g>`).join(""),this.svg.append(s),t.append(this.svg)}svg=document.createElementNS(qe,"svg");point={x:0,y:0};slots=Array.from({length:2*Dt},(t,e)=>{const s=document.createElementNS(qe,"g"),i=this.svg.createSVGTransform();return s.transform.baseVal.appendItem(i),s.innerHTML=`<path transform="scale(${e<Dt?-1:1} 1)" fill="#fff6df" stroke="#784527"
      d="M9 -6L16 0 9 6A11 11 0 1 1 9 -6Z"/>
      <use/><circle cx="7" cy="-8" r="3" fill="#ffcc36" stroke="#76411f"/>`,s.style.display="none",this.svg.append(s),{pin:s,move:i,type:-1,y:0,group:!1,drawn:-1,lastY:-1,lastX:-1,multiple:!0}});add(t,e){const{rect:s,rail:i,alpha:a}=this.view.cam,r=this.view.project(zt(t,a),ps(t,a),this.point);if(r.x>=i+4&&r.x<=s.width-i-4)return;const n=r.x<s.width/2?0:Dt,l=Math.round(Math.max(i?13:149,Math.min(s.height-14,r.y)));let c=this.slots[n];for(let h=n;h<n+Dt;h++){const d=this.slots[h];if(d.type>=0&&Math.abs(d.y-l)<25){d.type=Math.max(d.type,e),d.group=!0;return}d.type<c.type&&(c=d)}c.type>=e||(c.type=e,c.y=l,c.group=!1)}draw(t){const{rail:e,rect:s}=this.view.cam;for(const i of this.slots)i.type=-1;t.boss?.alive&&this.add(t.boss,4);for(const i of t.hazards)i.alive&&(i.kind==="flask"||i.kind==="orb")&&this.add(i,i.kind==="flask"?6:5);t.cloud.active&&this.add(t.cloud,3);for(const i of t.enemies)i.alive&&i.state==="active"&&this.add(i,i.angry?2:0);for(const i of t.bubbles)i.alive&&i.enemyId&&i.phase==="float"&&i.escapeTimer<=3&&this.add(i,1);for(let i=0;i<this.slots.length;i++){const a=this.slots[i];if(a.type!==a.drawn&&(a.drawn=a.type,a.pin.style.display=a.type<0?"none":"",a.type>=0&&a.pin.children[1].setAttribute("href",go[a.type])),a.type<0)continue;a.multiple!==a.group&&(a.multiple=a.group,a.pin.lastElementChild.setAttribute("visibility",a.group?"visible":"hidden"));const r=i<Dt?e+18:s.width-e-18;(a.lastX!==r||a.lastY!==a.y)&&a.move.setTranslate(a.lastX=r,a.lastY=a.y)}}}const yo=`
body { background: linear-gradient(#9cc9ea, #f3d9ae); }
.aero { inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  -webkit-touch-callout: none; overscroll-behavior: none; touch-action: none;
  --wood: #c98d4e; --wood-dark: #8a5a30; --cream: #fff6e2; --ink: #4a2f1c; --red: #e4574a; --teal: #36b39a;
  font-family: ui-rounded, 'Baloo 2', 'Arial Rounded MT Bold', 'Trebuchet MS', 'Segoe UI', sans-serif; background: #cfe3f2; }
.aero, .aero .r5-stage-wrap { overflow: visible; }
.aero .r5-canvas-mount {
  width: auto; height: auto;
  inset: calc(-1 * env(safe-area-inset-top)) calc(-1 * env(safe-area-inset-right)) calc(-1 * env(safe-area-inset-bottom)) calc(-1 * env(safe-area-inset-left));
}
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

.aero-hud:not(.is-following) > svg { display: none; }
.aero-badge.to-left::before { content: "◀"; margin-right: 2px; }
.aero-badge.to-right::after { content: "▶"; margin-left: 2px; }

/* menus */
.aero .r5-modal-backdrop { background: rgba(92, 62, 40, .34); backdrop-filter: none; }
.aero .r5-modal { background: var(--cream); color: var(--ink); border: 5px solid var(--wood); border-radius: 28px; box-shadow: 0 9px 0 var(--wood-dark), 0 26px 50px rgba(70,40,15,.4); }
.aero .r5-modal h1, .aero .r5-modal h2 { letter-spacing: 0; }
.aero .r5-modal p { color: #7a573a; font-weight: 600; }
.aero .r5-eyebrow { font-size: 12px; background: #ffe2b8 !important; color: #96571d !important; border-color: #e6b778 !important; letter-spacing: .03em; text-transform: none; }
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
.aero .r5-modal h1 { min-height: 1.42em; }
.aero.has-portrait .r5-modal h1::before { content: ""; background: var(--face) center/contain no-repeat; width: 1.42em; height: 1.42em; }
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
@media (pointer: coarse), (max-width: 900px) {
  .aero .r5-topbar { padding: 5px 8px; flex-wrap: nowrap; }
  .aero .r5-bar-group { flex-wrap: nowrap; }
  .aero .r5-icon-btn { height: 44px; min-width: 44px; padding: 0 6px; font-size: 12px; }
  .aero .r5-icon-btn[aria-label] { font-size: 17px; }
  .aero .r5-touch-deck { padding: 10px 12px 12px; }
  .aero .r5-btn { min-height: 44px; }
  .aero .r5-modal { overscroll-behavior: contain; touch-action: pan-y; }
  .aero .r5-modal-backdrop { position: fixed; padding: calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left)); }
  .aero:has(.r5-modal-backdrop:not(.is-hidden)) .r5-topbar { z-index: 31; }
  .aero:has(.r5-modal-backdrop:not(.is-hidden)) [aria-label="Pause"] { visibility: hidden; }
  .aero .r5-stat-box b { overflow-wrap: anywhere; }
}
@media (orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 900px) {
  .aero { --upright: 1; }
  .aero .r5-canvas-mount { bottom: 0; }
  .aero .r5-modal-backdrop { padding-top: calc(54px + env(safe-area-inset-top)); }
  .aero .r5-touch-deck { box-shadow: 0 60px #f3d9ae; }
  .aero:has(.r5-modal-backdrop:not(.is-hidden)) .r5-bar-group:last-child button:last-child { display: none; }
  .is-tall .aero-left { top: 60px; left: 8px; right: 8px; gap: 4px; justify-content: space-between; flex-wrap: nowrap; }
  .is-tall .aero-sign { min-width: 80px; padding: 3px 7px; border-width: 2px; }
  .is-tall .aero-sign b { font-size: clamp(15px, 4.3vw, 21px); }
  .is-tall .aero-extend { grid-template-columns: repeat(6, auto); gap: 1px; padding: 3px; }
  .is-tall .aero-extend img { width: clamp(19px, 6.7vw, 34px); height: auto; aspect-ratio: 1; }
  .is-tall .aero-lives { gap: 0; min-height: 0; padding: 2px 5px 2px 2px; font-size: 14px; }
  .is-tall .aero-lives i { width: clamp(20px, 6.5vw, 36px); height: auto; aspect-ratio: 1; }
  .is-tall .aero-right { top: 109px; right: 8px; left: 8px; flex-direction: row; justify-content: center; gap: 10px; }
  .is-tall .aero-goal { padding-block: 1px; }
  .is-tall .aero-boss { top: 138px; width: 84%; left: 8%; font-size: 13px; padding: 4px 10px; }
  .is-tall .aero-card { top: calc(var(--floor) + 34px); left: 4%; width: 92%; padding: 7px; }
  .is-tall .aero-card b { font-size: 18px; }
  .is-tall .aero-card span { font-size: 13px; margin-top: 4px; }
  .is-tall .is-following .aero-card { top: auto; bottom: clamp(10px, 5vh - 22px, 34px);
    background: #fff8e6; border-color: #74451f; padding: 5px 9px; box-shadow: 0 4px 0 #74451f; }
  .is-tall .is-following .aero-card span { color: #58311b; line-height: 1.18; }
  .is-tall .is-following .aero-card b { color: #165d50; }
}
/* A returning dragon is briefly above the ceiling. Leave his headroom clear. */
.is-tall .is-short .aero-left { top: 55px; }
.is-tall .is-short .aero-sign { padding-block: 1px; }
.is-tall .is-short .aero-right { top: 94px; }
.is-tall .is-short .aero-goal { line-height: 1; padding-block: 2px; }
.is-tall .is-short .aero-boss { top: 120px; padding-block: 2px; }
@media (max-width: 374px) and (orientation: portrait) {
  .aero .r5-touch-deck { padding-inline: 8px; }
  .aero .r5-tbtn-lg { width: 18vw; }
  .aero .r5-tbtn-act { min-width: 20vw; padding-inline: 6px; }
  .aero .r5-touch-cluster { gap: 5px; }
}
@media (orientation: landscape) and (pointer: coarse), (orientation: landscape) and (max-width: 900px) {
  .aero { --rail: 150; }
  .aero:has(.r5-modal-backdrop:not(.is-hidden)) .r5-bar-group:last-child { visibility: hidden; }
  .aero .r5-modal { width: min(560px, calc(100% - 116px)); }
  .aero .r5-touch-deck { display: flex; }
  .aero .r5-controls-hint { display: none; }
  .aero .r5-touch-deck { position: absolute; left: 0; right: 0; bottom: 0; background: none; border: 0; pointer-events: none; padding: 0 10px 12px; align-items: flex-end; }
  .aero .r5-touch-cluster { pointer-events: auto; }
  .aero .r5-tbtn-lg { width: 62px; height: 60px; }
  .aero .r5-touch-actions { flex-direction: column-reverse; gap: 10px; }
  .aero .r5-tbtn-act { min-width: 82px; height: 60px; }
  .aero .r5-bar-group:last-child { width: 136px; gap: 6px; }
  .aero .r5-bar-group:last-child button:first-child { padding: 0 2px; }
  .aero-left, .aero-right { top: 57px; gap: 6px; }
  .aero-left { left: 8px; width: 136px; }
  .aero-sign { padding: 2px 8px 3px; border-width: 2px; display: flex; align-items: center; justify-content: space-between; min-height: 34px; }
  .aero-sign b { font-size: 16px; }
  .aero-lives { min-height: 26px; } .aero-lives i { width: 26px; height: 26px; }
  .aero-extend { grid-template-columns: repeat(6, 20px); gap: 1px; } .aero-extend img { width: 20px; height: 20px; }
  .aero:not(.is-tall) .aero-right { top: 107px; right: 8px; }
  .aero-boss { right: 8px; width: 136px; top: 166px; padding: 4px 6px 6px; font-size: 13px; }
  .aero-goal { font-size: 13px; padding: 1px 8px 1px 5px; }
  .aero-card { top: 167px; width: 136px; left: 8px; padding: 6px; }
  .aero-card b { font-size: 15px; }
  .aero-card span { font-size: 12px; line-height: 1.16; margin-top: 4px; }
}
@media (max-height: 520px) and (orientation: landscape) {

  .aero .r5-modal { padding: 10px 16px 14px; border-width: 3px; max-height: calc(100% - 10px); }
  .aero .r5-modal p { margin: 5px 0 8px; font-size: 13px; line-height: 1.22; }
  .aero .r5-modal:has(h1) .r5-eyebrow { display: none; }
  .aero .r5-modal h1 { margin: 0; font-size: 27px; }
  .aero .r5-stat-grid { margin: 7px 0; }

  .aero .r5-stage-grid { margin: 7px 0; gap: 7px; }
  .aero .r5-btn-row { margin-top: 9px; }
  .aero .r5-stat-box { padding: 2px; }
  .aero .r5-stage-pill { padding: 4px 2px; font-size: 16px; }
}
@media (orientation: portrait) and (min-width: 600px) {
  .is-tall .aero-card { top: calc(var(--floor) + 62px); }
  .is-tall .aero-left { left: 14px; right: 14px; }
  .is-tall .aero-sign { min-width: 132px; }
  .is-tall .aero-right { top: 118px; }
  .is-tall .aero-boss { top: 150px; }
  .is-tall .aero-card b { font-size: 22px; }
  .is-tall .aero-card span { font-size: 15px; }
}
`,vo=globalThis.matchMedia?.("(pointer: coarse), (max-width: 900px)").matches,St=vo?5:14,Xs=new Intl.NumberFormat("en-US");class wo{constructor(t,e){this.shell=t,this.view=e;const s=document.createElement("style");s.textContent=yo,document.head.appendChild(s),t.appEl.classList.add("aero"),this.root.className="aero-hud",this.root.innerHTML=`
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
      <div class="aero-floats"></div>`,t.stageWrap.insertBefore(this.root,t.stageWrap.querySelector(".r5-modal-backdrop"));const i=n=>this.root.querySelector(n);this.lives=i(".aero-lives"),this.score=i(".aero-score"),this.room=i(".aero-room"),this.goalChain=i("[data-goal=chain]"),this.goalSafe=i("[data-goal=safe]"),this.boss=i(".aero-boss"),this.bossFill=i(".aero-boss i"),this.card=i(".aero-card"),this.badge=i(".aero-badge");const a=i(".aero-extend");for(let n=0;n<6;n++){const l=document.createElement("img");l.alt="EXTEND"[n],a.append(l),this.letters.push(l)}const r=i(".aero-floats");for(let n=0;n<St;n++){const l=document.createElement("div");r.append(l),this.floats.push(l)}}root=document.createElement("div");markers;pixels=[];lives;score;room;letters=[];goalChain;goalSafe;boss;bossFill;card;badge;cluster={count:0,x:0,top:0};badgeX=0;badgeY=0;sampleIn=0;bossX=0;bossY=0;point={x:0,y:0};active=Array.from({length:St},()=>({wx:0,wy:0,dx:0,dy:0,x:0,y:0,w:0,h:0,until:0,key:"",sum:0,animation:null}));floats=[];intro;shown=0;seen={};portraits(t){this.shell.appEl.classList.add("has-portrait"),this.shell.appEl.style.setProperty("--face",`url(${t[0]})`);for(let e=0;e<this.letters.length;e++)this.letters[e].src=t[e+1]}update(t,e){const s=this.seen,i=this.view.cam.rect;s.knows!==t.time>9&&this.shell.appEl.classList.toggle("aero-knows",s.knows=t.time>9);const a=this.view.cam;if(s.width!==i.width||s.height!==i.height||s.following!==a.following){if(s.following=a.following,this.root.classList.toggle("is-following",a.following),this.root.classList.toggle("is-short",a.following&&!a.rail&&i.height<700),a.following){this.markers||(this.markers=new bo(this.root,this.view));for(let p=this.pixels.length;p<=Math.max(i.width,i.height);p++)this.pixels.push(p+"px")}const d=a.following?a.rail:Math.max(0,i.left);s.width=i.width,s.height=i.height,this.root.style.setProperty("--left",d+"px"),this.root.style.setProperty("--floor",i.bottom+"px"),this.shell.appEl.classList.toggle("is-tall",d<110)}s.room!==t.stage.id&&(s.room=t.stage.id,this.room.textContent="Room "+t.stage.id),this.shown>t.score&&(this.shown=t.score),this.shown+=Math.ceil((t.score-this.shown)*Math.min(1,e*9)),this.shown!==s.score&&(s.score=this.shown,this.score.textContent=Xs.format(this.shown));const r=t.player.lives;s.lives!==r&&(s.lives=r,this.lives.innerHTML=r>4?"<i></i> × "+r:"<i></i>".repeat(Math.max(0,r)));for(let d=0;d<6;d++)s[d]!==t.extendMask[d]&&this.letters[d].classList.toggle("is-on",s[d]=t.extendMask[d]);const n=ds(t.stage),l=Math.min(n,t.bestChain);s.chain!==l*10+n&&(s.chain=l*10+n,this.goalChain.querySelector("span").textContent=`Chain ${l}/${n}`,this.goalChain.classList.toggle("is-on",l>=n)),this.showBadge(t,e,n),a.following&&(this.markers?.draw(t),this.trackWords()),s.safe!==(t.livesLost===0)&&this.goalSafe.classList.toggle("is-on",s.safe=t.livesLost===0);const c=t.boss;c&&(this.bossX=c.x,this.bossY=c.y);const h=c?.alive?c.hp:-1;h!==s.hp&&(s.hp=h,this.boss.classList.toggle("is-on",h>=0),c&&(this.bossFill.style.transform=`scaleX(${Math.max(0,h/c.maxHp)})`)),c&&s.phase!==c.phase&&(s.phase=c.phase,this.boss.querySelector("span").textContent="Baron · Phase "+c.phase,this.boss.animate([{scale:1.07,background:"#ffe180"},{scale:1}],{duration:480}))}showBadge(t,e,s){const i=this.view.cam,a=i.following?i.bunch:this.cluster;this.sampleIn-=e,!i.following&&this.sampleIn<=0&&(uo(t.bubbles,a),this.sampleIn=.06);const r=a.count>=2&&t.gameState==="playing"?a.count:0,n=!this.seen.badge;if(r!==this.seen.badge&&(this.seen.badge=r,this.badge.classList.toggle("is-on",!!r),r&&(this.badge.textContent="×"+r,this.badge.classList.toggle("is-gold",r>=s),this.badge.animate([{scale:1.14},{scale:1}],{duration:200}))),!r)return;const l=Math.hypot(a.x-this.badgeX,a.top-this.badgeY)>.8,c=n||l?1:1-Math.exp(-e*12);this.badgeX+=(a.x-this.badgeX)*c,this.badgeY+=(a.top-this.badgeY)*c;const h=this.view.project(this.badgeX,this.badgeY,this.point),d=i.following?i.rail:0,p=d+24,f=i.following?h.x-(a.x-i.bunch.left)*i.rect.unit<d?-1:h.x+(i.bunch.right-a.x)*i.rect.unit>i.rect.width-d?1:0:0;f!==this.seen.side&&(this.seen.side=f,this.badge.classList.toggle("to-left",f<0),this.badge.classList.toggle("to-right",f>0));const m=Math.round(f<0?p:f>0?i.rect.width-p:Math.max(p,Math.min(i.rect.width-p,h.x))),u=i.following&&!d?t.boss?149:121:3,x=Math.round(Math.max(u,h.y-(i.rect.unit<40?25:34)));(m!==this.seen.x||x!==this.seen.y)&&(this.seen.x=m,this.seen.y=x,i.following?(this.badge.style.left=this.pixels[m],this.badge.style.top=this.pixels[x],this.badge.style.translate="-50% 0"):(this.badge.style.left=this.badge.style.top="",this.badge.style.translate=`calc(${m}px - 50%) ${x}px`))}stageCard(t){this.sampleIn=0,this.seen.badge=void 0,this.shown=t.score;for(let s=0;s<St;s++)this.active[s].until=0,this.active[s].animation?.cancel();this.card.querySelector("b").textContent=t.stage.name,this.card.querySelector("span").textContent=t.stage.subtitle,this.intro?.cancel();const e=this.view.cam.following&&!this.view.cam.rail;this.intro=e?this.card.animate([{opacity:1},{opacity:1,offset:.93},{opacity:0}],{duration:4e3}):this.card.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none",offset:.08},{opacity:1,transform:"none",offset:.87},{opacity:0,transform:"translateY(-8px)"}],{duration:3100,easing:"ease-out"})}trackWords(){const{rect:t,rail:e}=this.view.cam,s=performance.now();for(let i=0;i<St;i++){const a=this.active[i];if(s>=a.until)continue;const r=this.view.project(a.wx,a.wy,this.point),n=Math.min(t.width/2,e+a.w);let l=Math.round(Math.max(n,Math.min(t.width-n,r.x+a.dx)));const c=Math.round(Math.max(Math.max(0,t.top-22)+a.h*2.4,Math.min(t.bottom-a.h,r.y+a.dy))),h=this.seen.x,d=this.seen.y;if(this.seen.badge&&Math.abs(l-h)<a.w+25&&Math.abs(c-d-10)<a.h*2+12){const p=h+(h<t.width/2?1:-1)*(a.w+26);p>=n&&p<=t.width-n&&(l=Math.round(p))}l!==a.x&&(this.floats[i].style.left=this.pixels[a.x=l]),c!==a.y&&(this.floats[i].style.top=this.pixels[a.y=c])}}float(t,e,s,i,a){const r=s.startsWith("CHAIN"),n=r||/^[0-9]/.test(s),l=this.view.cam.rect,c=this.view.project(t,e,this.point),h=c.x,d=performance.now(),p=s.startsWith("+")?Number(s.slice(1).replaceAll(",","")):0;let f=0,m=p;if(!n){let C=1/0;for(let F=1;F<St;F++){const _=this.active[F];if(p&&_.key===s&&d<_.until-420&&(this.view.cam.following?Math.abs(_.wx-t)<4&&Math.abs(_.wy-e)<4:Math.abs(_.x-c.x)<4*l.unit&&Math.abs(_.y-c.y)<4*l.unit)){f=F,m+=_.sum,c.x=_.x;break}p&&!_.sum&&_.until>d||_.until<C&&(C=_.until,f=F)}if(C===1/0&&p===m)return}const u=this.active[f];u.key=s,u.sum=m,m!==p&&(s="+"+Xs.format(m));const x=this.floats[f],b=this.view.cam,v=b.following?l.width-2*b.rail-14:1/0,k=Math.min(Math.floor(v/(s.length*.68)),Math.max(15,Math.round(a*Math.min(1,l.unit/48))));x.textContent=s,x.style.fontSize=k+"px",x.style.color=r?"#ffe367":i;const y=p||n?k*s.length*.36+5:x.offsetWidth*.56+5,M=k*.75,w=b.following?b.rail:Math.max(0,Math.min(l.left,l.width/2-y));let L=Math.max(w+y,Math.min(l.width-w-y,c.x));const B=Math.max(w+y,Math.min(l.width-w-y,h)),O=Math.max(0,l.top-22)+M+k,G=Math.max(O,Math.min(l.bottom-M,c.y-k*.85));if(typeof this.seen.hp=="number"&&this.seen.hp>=0){const C=this.view.project(this.bossX,this.bossY,this.point),F=2.45*l.unit+y;Math.abs(L-C.x)<F&&Math.abs(G-C.y)<3*l.unit+M&&(L=C.x<l.width/2?Math.min(l.width-w-y,C.x+F):Math.max(w+y,C.x-F))}let H=G;for(let C=0;C<7;C++){let F=!1;for(let j=0;j<St;j++){const dt=this.active[j];if(f!==j&&d<dt.until&&Math.abs(dt.x-L)<dt.w+y&&Math.abs(dt.y-H)<dt.h+M){F=!0;break}}if(!F)break;const _=(1+(C>>1))*(M*2+3);H=C%2===0?G-_:G+_,(H<O||H>l.bottom-M)&&(H=G)}const T=r?1100:820;if(Object.assign(u,{wx:t,wy:e,dx:L-B,dy:H-G-k*.85,x:L,y:H,w:y,h:M,until:d+T}),x.style.left=L+"px",x.style.top=H+"px",u.animation){u.animation.effect?.updateTiming({duration:T}),u.animation.currentTime=0,u.animation.play();return}u.animation=x.animate([{opacity:.75,transform:"translate(-50%,-50%) scale(.84)"},{opacity:1,transform:"translate(-50%,-62%) scale(1.1)",offset:.14},{opacity:1,transform:"translate(-50%,-100%)",offset:.7},{opacity:0,transform:"translate(-50%,-126%)"}],{duration:T,easing:"ease-out"})}}const Ys=[1.75,1.5,1.25,1],ko=900;class Mo{step=0;elapsed=0;frames=0;slow=0;fast=0;smoothMs=0;recovery=12;stalled=!1;get ratio(){return Ys[this.step]}resetWindow(){this.elapsed=this.frames=this.slow=this.fast=this.smoothMs=0,this.stalled=!1}sample(t,e=!0){if(!e)return this.resetWindow(),!1;if(!(t>0&&t<=100))return!1;const s=t>=90&&!this.stalled;if(this.stalled=t>=90,s||(this.smoothMs=t<18?this.smoothMs+t:0,this.elapsed+=t,this.frames++,this.elapsed<ko))return!1;const i=this.elapsed/this.frames;if(this.elapsed=this.frames=0,this.slow=i>18.5&&this.smoothMs<250?this.slow+1:0,this.fast=i<17.1?this.fast+1:0,this.slow>=2&&this.step<Ys.length-1)this.step++;else if(this.fast>=this.recovery&&this.step>0)this.step--,this.recovery=Math.min(120,this.recovery*2);else return!1;return this.resetWindow(),!0}}const Ks=.05;function ae(o,t,e,s,i,a=!1){if(t.vy>0)return!1;const r=i-s,n=t.y-s;if(!a){const c=o.stage.shelves;let h=-1/0;for(let d=0;d<c.length;d++){const p=c[d];r>=p.y-Ks&&n<=p.y&&Math.abs(t.x-p.x)<=p.w*.5+e*.6&&p.y>h&&(h=p.y)}if(h>-1/0)return t.y=h+s,t.vy=0,!0}return(!o.stage.wrapVertical||Math.abs(t.x)>=Ie)&&n<=P&&(!o.stage.wrapVertical||r>=P-Ks)?(t.y=P+s,t.vy=0,!0):!1}function Ls(o,t,e){return o.stage.wrapVertical&&t.y<P-1?(t.y=ht+.6,t.px=t.x,t.py=t.y,t.vy<-6&&(t.vy=-6),!0):!1}const pe=rt*.5-.45,So=8;function Re(o){if(o.boss!==null&&o.boss.alive)return!1;for(let t=0;t<o.enemies.length;t++)if(o.enemies[t].alive)return!1;return!0}function Qs(o){const t=P+g.playerHalfH;return{x:-4.2,y:t,px:-4.2,py:t,vx:0,vy:0,facing:1,onGround:!0,coyote:g.coyote,jumpBuffer:0,jumping:!1,dropTimer:0,lives:o,invuln:0,hurt:0,blowCooldown:0,blowAnim:0,bounceGrace:0,sneakers:!1,candy:!1,runDist:0}}function Zs(o,t,e){const s=t-o;return Math.abs(s)<=e?t:o+Math.sign(s)*e}function To(o,t,e){const s=o.player;s.invuln>0&&(s.invuln=Math.max(0,s.invuln-t)),s.blowCooldown>0&&(s.blowCooldown=Math.max(0,s.blowCooldown-t)),s.blowAnim>0&&(s.blowAnim=Math.max(0,s.blowAnim-t)),s.bounceGrace>0&&(s.bounceGrace=Math.max(0,s.bounceGrace-t)),s.dropTimer>0&&(s.dropTimer=Math.max(0,s.dropTimer-t));const i=s.hurt>0;s.hurt>0&&(s.hurt=Math.max(0,s.hurt-t)),s.onGround?s.coyote=g.coyote:s.coyote>0&&(s.coyote=Math.max(0,s.coyote-t)),s.jumpBuffer>0&&(s.jumpBuffer=Math.max(0,s.jumpBuffer-t));let a=!1;if(i)s.vx=Zs(s.vx,0,So*t);else{const d=Math.abs(e.moveX)>.01?Math.max(-1,Math.min(1,e.moveX)):(e.right?1:0)-(e.left?1:0);d>.05?s.facing=1:d<-.05&&(s.facing=-1);const p=s.sneakers?g.bootsSpeed:g.runSpeed,f=d*p,m=s.onGround?Math.abs(d)<=.01||f*s.vx<0?g.groundBrake:g.groundAccel:g.airAccel;s.vx=Zs(s.vx,f,m*t),e.jumpPressed&&(e.down&&s.onGround&&s.y-g.playerHalfH>P+.05?(s.dropTimer=.2,s.onGround=!1,s.coyote=0,s.jumpBuffer=0,s.jumping=!1,a=!0):s.jumpBuffer=g.jumpBuffer),s.jumping&&(s.vy<=0?s.jumping=!1:!e.jumpHeld&&s.vy<=g.jumpCutFrom&&(s.vy*=g.jumpCut,s.jumping=!1)),!a&&s.jumpBuffer>0&&s.coyote>0&&(s.vy=g.jumpSpeed,s.onGround=!1,s.coyote=0,s.jumpBuffer=0,s.jumping=!0,o.emit("jump",s.x,s.y-g.playerHalfH))}let r=s.vy>0?g.gravity:g.fallGravity;!s.onGround&&!i&&e.jumpHeld&&Math.abs(s.vy)<2.2&&(r*=.5),s.vy=Math.max(-15,s.vy-r*t);const n=s.y;s.x+=s.vx*t,s.y+=s.vy*t,s.x<-pe?(s.x=-pe,s.vx=0):s.x>pe&&(s.x=pe,s.vx=0);const l=ht-g.playerHalfH;s.y>l&&(s.vy>0||!o.stage.wrapVertical)&&(s.y=l,s.vy>0&&(s.vy=0));const c=-s.vy,h=ae(o,s,g.playerHalfW,g.playerHalfH,n,s.dropTimer>0);s.onGround=h,h&&(s.jumping=!1,c>4&&o.emit("land",s.x,s.y-g.playerHalfH,{value:c}),!i&&s.jumpBuffer>0&&(s.vy=g.jumpSpeed,s.onGround=!1,s.coyote=0,s.jumpBuffer=0,s.jumping=!0,o.emit("jump",s.x,s.y-g.playerHalfH))),Ls(o,s),s.onGround&&(s.runDist+=Math.abs(s.vx)*t)}function oe(o,t,e){const s=o.player;s.invuln>0||o.gameState!=="playing"||Re(o)||(s.lives=Math.max(0,s.lives-1),o.livesLost+=1,s.hurt=g.hurtTime,s.invuln=g.invulnTime,s.vx=(s.x>=t?1:-1)*6,s.vy=7,s.onGround=!1,s.jumping=!1,s.coyote=0,s.jumpBuffer=0,s.sneakers=!1,s.candy=!1,o.emit("player_hurt",s.x,s.y),s.lives<=0&&(o.gameState="lose",o.loseReason=e,o.emit("game_over",s.x,s.y)))}const ne=8,qt=.3,fs=6.5,ee=.25,Js=.55,Ne=9,ra=3.2;function la(o,t){for(let e=0;e<o.enemies.length;e++){const s=o.enemies[e];if(s.id===t)return s}return null}function ti(o,t,e){if(Math.abs(t)>ne-ee)return!1;const s=e-ee;if(Math.abs(s-P)<=.15)return!(o.stage.wrapVertical&&Math.abs(t)<Ie);for(let i=0;i<o.stage.shelves.length;i++){const a=o.stage.shelves[i];if(Math.abs(s-a.y)<=.15&&Math.abs(t-a.x)<=a.w*.5)return!0}return!1}function ei(o,t,e){const s={id:o.newId(),kind:"fire",x:t,y:e,px:t,py:e,vx:0,vy:0,dir:1,age:0,life:ra,grounded:!0,carryId:0,alive:!0};o.hazards.push(s)}function We(o,t){if(t.carryId>0){const e=la(o,t.carryId);e&&e.alive&&re(o,e,2e3),t.carryId=0}t.alive=!1}function Eo(o,t){if(t.elem==="lightning"){o.emit("lightning",t.x,t.y,{id:t.id});const e=o.newId();for(let s=0;s<2;s++){const i=s===0?-1:1,a={id:o.newId(),kind:"bolt",x:t.x,y:t.y,px:t.x,py:t.y,vx:24*i,vy:0,dir:i,age:0,life:2,grounded:!1,carryId:0,alive:!0,pairId:e,hitBoss:!1};o.hazards.push(a)}}else if(t.elem==="water"){o.emit("water",t.x,t.y,{id:t.id});const e=t.x>=o.player.x?1:-1;for(let s=0;s<9;s++){const i={id:o.newId(),kind:"water",x:t.x,y:t.y,px:t.x,py:t.y,vx:e*fs,vy:0,dir:e,age:-s*.05,life:5,grounded:!1,carryId:0,alive:!0,wallHits:0,endTimer:-1,carryTime:0,hitBoss:!1};o.hazards.push(i)}}else if(t.elem==="fire"){o.emit("fire",t.x,t.y,{id:t.id});const e={id:o.newId(),kind:"fire",x:t.x,y:t.y,px:t.x,py:t.y,vx:0,vy:-9,dir:1,age:0,life:4,grounded:!1,carryId:0,alive:!0,spreadTimer:0,spreadLeft:0,spreadRight:0,spreadCount:0,spreadLeftDone:!1,spreadRightDone:!1};o.hazards.push(e)}}function Ao(o,t){const e=t.x+t.facing*.6,s=t.y+.1,i={id:o.newId(),kind:"orb",x:e,y:s,px:e,py:s,vx:t.facing*6.4,vy:0,dir:t.facing,age:0,life:2.6,grounded:!1,carryId:0,alive:!0};return o.hazards.push(i),o.emit("shoot",e,s,{id:i.id,dir:t.facing}),i}function fe(o,t,e,s,i,a){const r=Math.hypot(s,i)||1,n=s/r,l=i/r,c={id:o.newId(),kind:"flask",x:t,y:e,px:t,py:e,vx:n*a,vy:l*a,dir:n>=0?1:-1,age:0,life:4,grounded:!1,carryId:0,alive:!0};return o.hazards.push(c),c}function Lo(o,t,e){t.age+=e,t.life-=e,t.x+=t.vx*e;const s=ne-.15;t.x<=-s?(t.x=-s,t.alive=!1):t.x>=s&&(t.x=s,t.alive=!1);const i=t.px<t.x?t.px:t.x,a=t.px>t.x?t.px:t.x,r=i-g.enemyHalfW,n=a+g.enemyHalfW;for(let l=0;l<o.enemies.length;l++){const c=o.enemies[l];!c.alive||c.state==="trapped"||Math.abs(c.y-t.y)<.95&&c.x>=r&&c.x<=n&&re(o,c,1500)}if(o.boss&&o.boss.alive&&!t.hitBoss){const l=o.boss.x<i?i:o.boss.x>a?a:o.boss.x;if(Math.hypot(o.boss.x-l,o.boss.y-t.y)<g.bossRadius){if(t.hitBoss=!0,t.pairId)for(let c=0;c<o.hazards.length;c++){const h=o.hazards[c];h.pairId===t.pairId&&(h.hitBoss=!0)}Oe(o,2,l,t.y)}}t.life<=0&&(t.alive=!1)}function Po(o,t,e){if(t.age+=e,t.age<0){t.px=t.x,t.py=t.y;return}if(t.life-=e,t.endTimer!==void 0&&t.endTimer>=0&&(t.endTimer-=e,t.endTimer<=0)){We(o,t);return}const s=t.y;if(t.vy=Math.max(-15,t.vy-g.gravity*e),t.vx=t.dir*fs,t.x+=t.vx*e,t.y+=t.vy*e,t.grounded=ae(o,t,qt,qt,s),t.y<P-.35){We(o,t);return}const i=ne-qt-.05;if(t.x<=-i||t.x>=i){t.x=t.x<0?-i:i;const a=t.wallHits??0,r=t.grounded&&t.y<=P+qt+.15;t.dir=t.dir===1?-1:1,t.vx=t.dir*fs,t.wallHits=a+1,a>=1&&r&&(t.endTimer===void 0||t.endTimer<0)&&(t.endTimer=.5)}if(t.carryId===0)for(let a=0;a<o.enemies.length;a++){const r=o.enemies[a];if(!(!r.alive||r.state!=="active")&&Math.hypot(t.x-r.x,t.y-r.y)<.85){r.state="swept",r.windup=0,t.carryId=r.id,t.carryTime=0;break}}if(t.carryId>0){const a=la(o,t.carryId);!a||!a.alive?t.carryId=0:(a.x=t.x,a.y=t.y,a.vx=t.vx,a.vy=t.vy,t.carryTime=(t.carryTime??0)+e,t.carryTime>=1.6&&(re(o,a,2e3),t.carryId=0))}o.boss&&o.boss.alive&&!t.hitBoss&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<g.bossRadius+qt&&(t.hitBoss=!0,Oe(o,1,t.x,t.y)),t.life<=0&&We(o,t)}function Co(o,t,e){if(t.age+=e,t.life-=e,t.grounded){if(t.life<=0){t.alive=!1;return}if(t.spreadCount!==void 0&&t.spreadCount>0&&t.spreadCount<Ne&&(!t.spreadLeftDone||!t.spreadRightDone)&&(t.spreadTimer=(t.spreadTimer??0)-e,t.spreadTimer<=0)){if(t.spreadTimer+=.06,!t.spreadLeftDone&&t.spreadCount<Ne){const s=t.spreadLeft??1,i=t.x-s*Js;ti(o,i,t.y)?(ei(o,i,t.y),t.spreadLeft=s+1,t.spreadCount++):t.spreadLeftDone=!0}if(!t.spreadRightDone&&t.spreadCount<Ne){const s=t.spreadRight??1,i=t.x+s*Js;ti(o,i,t.y)?(ei(o,i,t.y),t.spreadRight=s+1,t.spreadCount++):t.spreadRightDone=!0}}for(let s=0;s<o.enemies.length;s++){const i=o.enemies[s];!i.alive||i.state==="trapped"||Math.hypot(t.x-i.x,t.y-i.y)<.75&&re(o,i,1500)}}else{const s=t.y;if(t.y+=t.vy*e,ae(o,t,ee,ee,s))t.grounded=!0,t.vx=0,t.vy=0,t.life=ra,t.spreadTimer=.06,t.spreadLeft=1,t.spreadRight=1,t.spreadCount=1,t.spreadLeftDone=!1,t.spreadRightDone=!1;else if(t.y<P-.5||t.life<=0){t.alive=!1;return}}o.boss&&o.boss.alive&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<g.bossRadius+ee&&Oe(o,1,t.x,t.y)}function zo(o,t,e){if(t.age+=e,t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,Math.abs(t.x)>=ne-.15||t.life<=0){t.alive=!1;return}const s=o.player;s.invuln<=0&&s.hurt<=0&&Math.hypot(t.x-s.x,t.y-s.y)<.62&&(t.alive=!1,oe(o,t.x,"A slinger pebble hit you!"))}function Bo(o,t,e){if(t.age+=e,t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,Math.abs(t.x)>=ne-.15||t.y<=P+.2||t.y>=ht+1||t.life<=0){t.alive=!1;return}const s=o.player;s.invuln<=0&&s.hurt<=0&&Math.hypot(t.x-s.x,t.y-s.y)<.7&&(t.alive=!1,oe(o,t.x,"The Baron got you with a flask!"))}function Io(o,t){const e=o.hazards.length;for(let i=0;i<e;i++){const a=o.hazards[i];a.alive&&(a.kind==="bolt"?Lo(o,a,t):a.kind==="water"?Po(o,a,t):a.kind==="fire"?Co(o,a,t):a.kind==="orb"?zo(o,a,t):a.kind==="flask"&&Bo(o,a,t))}let s=0;for(let i=0;i<o.hazards.length;i++){const a=o.hazards[i];a.alive&&(o.hazards[s++]=a)}o.hazards.length=s}const si=.36,ue=rt*.5-.45,Ro=1.7,ii=.75;function us(o,t,e=-1){for(let s=0;s<o.loot.length;s++){const i=o.loot[s];if(!(!i.alive||i.kind!==t)&&(e<0||i.variant===e))return!0}return!1}function _o(o){for(let t=0;t<6;t++)if(!o.extendMask[t]&&!us(o,"letter",t))return t;return-1}function Nt(o,t,e,s,i,a,r,n){const l={id:o.newId(),kind:t,variant:e,points:s,x:i,y:a,px:i,py:a,vx:r,vy:n,age:0,life:12,grounded:!1,alive:!0};o.loot.push(l),o.emit("drop",i,a,{id:l.id,loot:t,variant:e,value:s})}function ca(o,t,e,s){const i=(o.rand()*2-1)*2.2,a=_o(o);if(a>=0&&(s===3||o.rand()<.12))Nt(o,"letter",a,2e3,t,e,i,5);else{const r=o.rand(),n=!o.player.sneakers&&!us(o,"sneaker"),l=!o.player.candy&&!us(o,"candy");if(r<.07&&n)Nt(o,"sneaker",0,800,t,e,i,5);else if(r<.14&&l)Nt(o,"candy",0,800,t,e,i,5);else{const c=Math.max(0,Math.min(5,s)),h=c===0?o.rand()<.5?0:1:c,d=500*(1<<c);Nt(o,"gem",h,d,t,e,i,5)}}if(s>=3)for(let r=0;r<2;r++){const n=Math.floor(o.rand()*3),l=(r===0?-1:1)*(1.8+o.rand()*1.4);Nt(o,"gem",n,300,t,e,l,5)}}function jo(o,t){const e=o.player,s=Re(o),i=o.gameState==="playing"&&e.lives>0&&e.hurt<=0;for(let r=0;r<o.loot.length;r++){const n=o.loot[r];if(!n.alive)continue;if(n.age+=t,n.life-=t,!s&&n.life<=0){n.alive=!1;continue}const l=e.x-n.x,c=e.y-n.y,h=Math.hypot(l,c);if(s){if(h>.001){const f=Math.min(18,Math.max(8,h*9));n.vx=l/h*f,n.vy=c/h*f,n.x+=n.vx*t,n.y+=n.vy*t}}else if(i&&n.age>.35&&h<Ro&&h>.001){const f=36*t;n.vx+=l/h*f,n.vy+=c/h*f;const m=Math.hypot(n.vx,n.vy);if(m>12){const u=12/m;n.vx*=u,n.vy*=u}n.x+=n.vx*t,n.y+=n.vy*t}else{const f=n.y;n.vy=Math.max(-15,n.vy-g.gravity*t),n.x+=n.vx*t,n.y+=n.vy*t,n.x<-ue?(n.x=-ue,n.vx=Math.abs(n.vx)*.4):n.x>ue&&(n.x=ue,n.vx=-Math.abs(n.vx)*.4);const m=-n.vy;ae(o,n,si,si,f,!1)&&(!n.grounded&&m>1.2?(n.grounded=!0,n.vy=m*.35,n.vx*=.6):(n.grounded=!0,n.vy=0,n.vx=0)),Ls(o,n)}const d=e.x-n.x,p=e.y-n.y;if(e.lives>0&&d*d+p*p<=ii*ii){if(n.alive=!1,o.score+=n.points,o.emit("loot",n.x,n.y,{loot:n.kind,variant:n.variant,value:n.points,id:n.id}),n.kind==="sneaker")e.sneakers=!0;else if(n.kind==="candy")e.candy=!0;else if(n.kind==="letter"){n.variant>=0&&n.variant<6&&(o.extendMask[n.variant]=!0);let f=!0;for(let m=0;m<6;m++)if(!o.extendMask[m]){f=!1;break}if(f){for(let m=0;m<6;m++)o.extendMask[m]=!1;e.lives+=1,o.emit("extend",n.x,n.y,{value:e.lives})}}}}let a=0;for(let r=0;r<o.loot.length;r++)o.loot[r].alive&&(a!==r&&(o.loot[a]=o.loot[r]),a++);o.loot.length=a}const J=rt*.5-.45,Ho=1.45,Oo=.15,ai=.12,Go=1.05,_e=new WeakMap;function Uo(o,t){const e=_e.get(o);e!==void 0&&_e.set(t,e)}function ha(o,t,e,s){return{id:o.newId(),kind:t,x:e,y:s,px:e,py:s,vx:0,vy:0,facing:e>0?-1:1,onGround:!1,state:"active",angry:!1,timer:1.2+o.rand()*1.4,windup:0,walkDist:0,alive:!0}}function Fo(o,t,e){const s=o.stage.shelves;for(let i=0;i<s.length;i++){const a=s[i],r=a.y-e;if(r>.3&&r<=3.1&&Math.abs(t-a.x)<=a.w*.5+g.enemyHalfW*.5)return!0}return!1}function oi(o,t){t.facing=o.player.x>=t.x?1:-1,t.onGround&&o.player.y-t.y>1.2&&Fo(o,t.x,t.y-g.enemyHalfH)&&(t.vy=13,t.onGround=!1)}function Do(o,t,e,s,i){const a=s-g.enemyHalfH;if(a<=P+.05)return;const r=o.stage.shelves;for(let n=0;n<r.length;n++){const l=r[n];if(Math.abs(a-l.y)>.08||Math.abs(e-l.x)>l.w*.5+g.enemyHalfW*.6)continue;const c=Math.max(0,l.w*.5-Oo),h=t.facing>0?e-l.x<c:l.x-e<c,d=t.facing>0?t.x-l.x>=c:l.x-t.x>=c;h&&d&&o.rand()<.5&&(t.facing=t.facing===1?-1:1,t.x=l.x-t.facing*c,t.vx=t.facing*i);return}}function Wt(o,t,e,s,i){const a=t.x,r=t.y,n=t.onGround,l=t.vy>0?g.gravity:g.fallGravity;t.vy=Math.max(-15,t.vy-l*e),t.x+=t.vx*e,t.y+=t.vy*e,i&&n&&Do(o,t,a,r,s),t.x<-J?(t.x=-J,t.facing=1,t.vx<0&&(t.vx=-t.vx)):t.x>J&&(t.x=J,t.facing=-1,t.vx>0&&(t.vx=-t.vx));const c=ht-g.enemyHalfH;t.y>c&&t.vy>0&&(t.y=c,t.vy=0),t.onGround=ae(o,t,g.enemyHalfW,g.enemyHalfH,r,!1),Ls(o,t),t.onGround&&(t.walkDist+=Math.abs(t.x-a))}function qo(o,t){const e=o.enemies;for(let s=0;s<e.length;s++){const i=e[s];if(!(!i.alive||i.state!=="active"||!i.onGround))for(let a=s+1;a<e.length;a++){const r=e[a];if(!r.alive||r.state!=="active"||!r.onGround||Math.abs(i.y-r.y)>.3)continue;const n=r.x-i.x;if(Math.abs(n)>=Go)continue;const l=(n>=0?1:-1)*.9*t;i.x=Math.max(-J,i.x-l),r.x=Math.min(J,Math.max(-J,r.x+l)),i.x=Math.min(J,i.x)}}}function No(o,t){const e=o.stageTime>=g.readyTime,s=o.player,i=g.playerHalfW+g.enemyHalfW-ai,a=g.playerHalfH+g.enemyHalfH-ai;for(let n=0;n<o.enemies.length;n++){const l=o.enemies[n];if(!l.alive||l.state==="trapped"||l.state==="swept")continue;if(!e){l.kind!=="glider"&&(l.vx=0,Wt(o,l,t,0,!1));continue}const c=l.angry?Ho:1;if(l.kind==="glider"){const h=2.7*c;l.vx===0?l.vx=l.facing*h:l.vx=(l.vx>0?1:-1)*h,l.vy===0?l.vy=h:l.vy=(l.vy>0?1:-1)*h,l.x+=l.vx*t,l.y+=l.vy*t,l.x<=-J?(l.x=-J,l.vx=Math.abs(l.vx)):l.x>=J&&(l.x=J,l.vx=-Math.abs(l.vx)),l.y>=ht-.5?(l.y=ht-.5,l.vy=-Math.abs(l.vy)):l.y<=P+.55&&(l.y=P+.55,l.vy=Math.abs(l.vy)),l.facing=l.vx>=0?1:-1}else if(l.kind==="bopper"){const h=2.2*c;l.vx=l.facing*h,l.timer-=t,l.timer<=0&&(l.timer=(1.6+o.rand()*.4)/c,oi(o,l),l.vx=l.facing*h),Wt(o,l,t,h,!0)}else if(l.kind==="slinger"){const h=1.7*c;l.windup>0?(l.vx=0,l.windup+=t/.45*c,l.windup>=1&&(l.windup=0,Ao(o,l),l.timer=2.4/c),Wt(o,l,t,0,!1)):(l.vx=l.facing*h,l.timer-=t,l.timer<=0&&(Math.abs(s.y-l.y)<=1.3?(l.facing=s.x>=l.x?1:-1,l.vx=0,l.windup=.001,o.emit("windup",l.x,l.y,{id:l.id,enemy:l.kind,dir:l.facing})):(oi(o,l),l.vx=l.facing*h,l.timer=.8/c)),Wt(o,l,t,h,l.windup===0))}else{if(l.onGround)if(l.vx=0,l.windup>0){if(l.windup+=t/.28*c,l.windup>=1){l.windup=0;const h=(_e.get(l)??0)+1;_e.set(l,h),h%3===0&&(l.facing=s.x>=l.x?1:-1),l.vy=11.5,l.vx=3.2*c*l.facing,l.onGround=!1,l.timer=(.5+o.rand()*.4)/c}}else l.timer-=t,l.timer<=0&&(l.windup=.001);Wt(o,l,t,0,!1),l.onGround&&(l.vx=0)}Math.abs(s.x-l.x)<i&&Math.abs(s.y-l.y)<a&&oe(o,l.x,"A wind-up critter bumped you!")}let r=0;for(let n=0;n<o.enemies.length;n++)o.enemies[n].alive&&(r!==n&&(o.enemies[r]=o.enemies[n]),r++);o.enemies.length=r,qo(o,t)}function re(o,t,e){t.alive&&(t.alive=!1,o.score+=e,o.emit("kill",t.x,t.y,{id:t.id,value:e,enemy:t.kind}),ca(o,t.x,t.y,0))}const ni=1.6,je=8,ri=2.9,li=9,me=6.2,ci=.24,Wo=.7,hi=13,$o=.75,Vo=8;function ms(o){return o===1?2.6:o===2?2.2:1.9}function xs(o,t,e,s){const i=ha(o,t,e,s);o.enemies.indexOf(i)<0&&o.enemies.push(i)}function di(o,t,e,s){const i=t-o.x,a=e-o.y,r=Math.hypot(i,a);r<=s||r<1e-6?(o.x=t,o.y=e):(o.x+=i/r*s,o.y+=a/r*s)}function Xo(o){if(!o.boss)return null;const t=o.boss.x;return{x:t,y:je,px:t,py:je,vx:0,vy:0,hp:o.boss.hp,maxHp:o.boss.hp,phase:1,time:0,mode:"fly",modeTime:0,fireTimer:ms(1),aimX:-1,aimY:0,facing:-1,hitCooldown:0,alive:!0,facingTimer:0,attackCount:0,noCritterTimer:0,dropSide:-1}}function Oe(o,t,e,s){const i=o.boss;if(!i||!i.alive||o.stageTime<1.2||i.hitCooldown>0)return;if(i.hitCooldown=.3,i.hp=Math.max(0,i.hp-t),o.score+=2e3,o.emit("boss_hit",e,s,{value:i.hp}),i.hp<=0){i.mode="dead",i.modeTime=0,i.alive=!1,i.vx=i.facing*.8,i.vy=-1,o.score+=2e4;for(let n=0;n<o.enemies.length;n++){const l=o.enemies[n];l.alive&&re(o,l,1e3)}for(let n=0;n<o.hazards.length;n++){const l=o.hazards[n];l.alive&&(l.kind==="orb"||l.kind==="flask")&&(l.alive=!1)}o.emit("boss_defeat",i.x,i.y,{value:2e4});return}const a=i.hp/i.maxHp,r=a>2/3?1:a>1/3?2:3;for(;i.phase<r;){const n=i.phase+1;i.phase=n,o.emit("boss_phase",i.x,i.y,{value:n});let l=0;for(let c=0;c<o.enemies.length;c++)o.enemies[c].alive&&l++;l<4&&(xs(o,"bopper",-3,5),xs(o,"hopper",3,5))}}function Yo(o,t){const e=o.boss;if(!e)return;if(!e.alive||e.mode==="dead"){e.vy=Math.max(-5,e.vy-9*t),e.vx*=Math.pow(.4,t),e.x+=e.vx*t,e.y+=e.vy*t,e.y<-10&&(e.y=-10,e.vx=0,e.vy=0);return}e.hitCooldown>0&&(e.hitCooldown=Math.max(0,e.hitCooldown-t)),(e.facingTimer??0)>0&&(e.facingTimer=Math.max(0,(e.facingTimer??0)-t));const s=e.x,i=e.y,a=o.player;if(o.stageTime<ni){const n=Math.max(0,Math.min(1,o.stageTime/ni)),l=n*n*(3-2*n),h=(o.stage.boss?o.stage.boss.x:0)*(1-l),d=je+(ri-je)*l;di(e,h,d,li*t),e.vx=t>0?(e.x-s)/t:0,e.vy=t>0?(e.y-i)/t:0;return}if(e.mode==="fly"&&(e.facingTimer??0)<=0){const n=a.x>=e.x?1:-1;n!==e.facing&&(e.facing=n,e.facingTimer=.4)}if(e.modeTime+=t,e.mode!=="dash"){let n=e.phase===1?1:e.phase===2?1.15:1.3;(e.mode==="aim"||e.mode==="dash_warn")&&(n=.25),e.time+=t*n;const l=4.9*Math.sin(.62*e.time),c=ri+.75*Math.sin(1.24*e.time);di(e,l,c,li*t)}if(e.mode==="fly"){if(e.fireTimer-=t,e.fireTimer<=0)if(e.attackCount=(e.attackCount??0)+1,e.phase===3&&e.attackCount%3===0){e.mode="dash_warn",e.modeTime=0;const n=a.x-e.x,l=a.y-e.y,c=Math.hypot(n,l)||1;e.aimX=n/c,e.aimY=l/c,o.emit("boss_dash",e.x,e.y)}else{e.mode="aim",e.modeTime=0;const n=e.x+e.facing*1.7,l=e.y-.1,c=a.x-n,h=a.y-l,d=Math.hypot(c,h)||1;e.aimX=c/d,e.aimY=h/d,o.emit("boss_aim",n,l)}}else if(e.mode==="aim"){if(e.modeTime>=g.bossAimTime){const n=e.x+e.facing*1.7,l=e.y-.1;if(e.phase===1)fe(o,n,l,e.aimX,e.aimY,me);else{const c=Math.cos(ci),h=Math.sin(ci);fe(o,n,l,e.aimX*c+e.aimY*h,-e.aimX*h+e.aimY*c,me),fe(o,n,l,e.aimX,e.aimY,me),fe(o,n,l,e.aimX*c-e.aimY*h,e.aimX*h+e.aimY*c,me)}o.emit("boss_shot",n,l),e.mode="fly",e.modeTime=0,e.fireTimer=ms(e.phase)}}else if(e.mode==="dash_warn")e.modeTime>=Wo&&(e.mode="dash",e.modeTime=0);else if(e.mode==="dash"){e.x+=e.aimX*hi*t,e.y+=e.aimY*hi*t;const n=Vo-g.bossRadius,l=P+1.7,c=ht-.5;let h=!1;e.x<-n?e.x=-n:e.x>n&&(e.x=n),e.y<=l?(e.y=l,h=!0):e.y>c&&(e.y=c),(h||e.modeTime>=$o)&&(e.mode="fly",e.modeTime=0,e.fireTimer=ms(e.phase))}e.vx=t>0?(e.x-s)/t:0,e.vy=t>0?(e.y-i)/t:0,a.invuln<=0&&a.hurt<=0&&Math.hypot(a.x-e.x,a.y-e.y)<1.35&&oe(o,e.x,"The Baron bumped into you!");let r=0;for(let n=0;n<o.enemies.length;n++)o.enemies[n].alive&&r++;if(r>0)e.noCritterTimer=0;else if(e.noCritterTimer=(e.noCritterTimer??0)+t,e.noCritterTimer>=6){e.noCritterTimer=0;const n=e.dropSide===1?-1:1;e.dropSide=n,xs(o,"bopper",n*3,5)}}const it=16,Bt=12,da=16,pa=12,gs=(o,t,e)=>Math.max(t,Math.min(e,o)),$e=(o,t,e)=>{const s=gs((o-t)/(e-t),0,1);return s*s*(3-2*s)};function pi(o){const t=new Float32Array(it*Bt),e=new Float32Array(it*Bt);for(let s=0;s<Bt;s++){const i=(s/(Bt-1)-.5)*pa;for(let a=0;a<it;a++){const r=(a/(it-1)-.5)*da,n=o.gather.reduce((x,b)=>Math.abs(b.x-r)<Math.abs(x.x-r)?b:x),l=n.x-r,c=n.y-i,h=Math.max(.001,Math.hypot(l,c)),d=1.55*Math.min(1,h/1.5);let p=l/h*d,f=c/h*d;const m=$e(h,1.2,3.4),u=$e(c,.8,2.6);if(o.preset==="updraft")p=p*(1-u)+Math.sign(l)*.22*u,f=f*(1-u)+1.5*u;else if(o.preset==="swirl"){const x=r<n.x?1:-1;p+=-c/h*.95*m*x,f+=l/h*.95*m*x,f+=.5*u}else if(o.preset==="sweep"){const x=$e(c,2.6,4.6),b=5.2,v=(r<0?-1:1)*(Math.abs(r)<b?1:0);p=p*(1-x)+v*1.8*x,f=f*(1-x)+(Math.abs(r)<b?.7+1.3*Math.max(0,1-Math.abs(r)/1.6):2.1)*x}t[s*it+a]=p,e[s*it+a]=f}}return{vx:t,vy:e}}function Ps(o,t,e,s){const i=gs((t/da+.5)*(it-1),0,it-1.001),a=gs((e/pa+.5)*(Bt-1),0,Bt-1.001),r=Math.floor(i),n=Math.floor(a),l=i-r,c=a-n,h=n*it+r,d=p=>(p[h]*(1-l)+p[h+1]*l)*(1-c)+(p[h+it]*(1-l)+p[h+it+1]*l)*c;return s.x=d(o.vx),s.y=d(o.vy),s}const Ge=8,Ko=.02,Qo=4,Zo=.96,Jo=.35,Ve=.12,tn=.35,Xe=.25,Ye={x:0,y:0},pt=[],fi=[],ui=[],xe=[],ge=[],be=[],ye=[],ve=[],we=[],Tt=[],Et=[],ke=[],mi=[];function se(o,t,e){return o<t?t:o>e?e:o}function fa(o,t){for(let e=0;e<o.enemies.length;e++)if(o.enemies[e].id===t)return o.enemies[e];return null}function bs(o){const t=Ge-o.r-.05,e=P+o.r,s=ht+.35-o.r;o.x=se(o.x,-t,t),o.y=se(o.y,e,s)}function ys(o,t){o.x=t.x,o.y=t.y-.02,o.px=o.x,o.py=o.y,o.vx=0,o.vy=0}function ua(o,t,e,s,i,a,r,n,l,c,h){return{id:o.newId(),x:t,y:e,px:t,py:e,vx:s,vy:i,r:a,elem:r,phase:n,age:0,blowTimer:l,popTimer:0,popOrder:0,popTotal:0,popGroup:0,enemyId:0,escapeTimer:0,life:c,alive:!0,popCombo:0,floatTime:h}}function en(o){const t=o.player,e=.22,s=Ge-e-.05,i=se(t.x+t.facing*.55,-s,s),a=se(t.y+.12,P+e,ht+.35-e),r=t.candy?g.candyBlowSpeed:g.blowSpeed,n=ua(o,i,a,t.facing*r,0,e,"normal","blow",t.candy?.44:g.blowTime,g.bubbleLife,0);o.bubbles.push(n),t.blowCooldown=t.candy?g.candyCooldown:g.blowCooldown,t.blowAnim=.26,o.emit("blow",i,a,{id:n.id,dir:t.facing});let l=0;for(let c=0;c<o.bubbles.length;c++){const h=o.bubbles[c];h.alive&&h.elem==="normal"&&h.enemyId===0&&h.phase!=="popping"&&l++}for(;l>g.maxEmpty;){let c=null;for(let h=0;h<o.bubbles.length;h++){const d=o.bubbles[h];!d.alive||d.elem!=="normal"||d.enemyId!==0||d.phase==="popping"||d===n||(!c||d.age>c.age||d.age===c.age&&d.id<c.id)&&(c=d)}if(!c)break;c.phase="popping",c.popOrder=0,c.popTotal=1,c.popGroup=o.newId(),c.popTimer=0,c.popCombo=0,c.vx=0,c.vy=0,l--}return n}function sn(o,t,e){const s=g.bubbleR,i=Ge-s-.05,a=ua(o,se(e,-i,i),P+.8,0,1.4,s,t,"float",0,18,1);return o.bubbles.push(a),a}function an(o,t){if(!t.alive||t.phase!=="float")return;let e=0,s=-1;for(let r=0;r<o.bubbles.length;r++){const n=o.bubbles[r];!n.alive||n.phase!=="float"||(n===t&&(s=e),Tt[e]=n,Et[e]=1/0,ke[e]=0,e++)}if(s<0)return;Et[s]=0;let i=0;for(let r=0;r<e;r++){let n=-1,l=1/0;for(let h=0;h<e;h++){if(ke[h]||Et[h]===1/0)continue;const d=Et[h];(n<0||(Math.abs(d-l)<=1e-9?Tt[h].id<Tt[n].id:d<l))&&(n=h,l=d)}if(n<0)break;ke[n]=1,mi[i++]=n;const c=Tt[n];for(let h=0;h<e;h++){if(ke[h])continue;const d=Tt[h],p=Math.hypot(d.x-c.x,d.y-c.y);if(p-c.r-d.r<=g.chainReach){const f=l+p;f<Et[h]&&(Et[h]=f)}}}const a=o.newId();for(let r=0;r<i;r++){const n=Tt[mi[r]];n.phase="popping",n.popOrder=r,n.popTotal=i,n.popGroup=a,n.popTimer=r*g.chainGap,n.popCombo=0,n.vx=0,n.vy=0}}function on(o,t){t.alive=!1;const e=t.enemyId>0?fa(o,t.enemyId):null,s=e&&e.alive?e:null;if(s){const i=(t.popCombo??0)+1;for(let r=0;r<o.bubbles.length;r++){const n=o.bubbles[r];n.alive&&n.phase==="popping"&&n.popGroup===t.popGroup&&(n.popCombo=i)}const a=Math.min(64e3,1e3*(1<<(i-1<10?i-1:10)));o.score+=a,i>o.bestChain&&(o.bestChain=i),s.alive=!1,ca(o,t.x,t.y,i-1),o.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,enemy:s.kind,combo:i,value:a}),o.boss&&o.boss.alive&&Math.hypot(t.x-o.boss.x,t.y-o.boss.y)<=2.4&&Oe(o,1,t.x,t.y)}else o.score+=10,o.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,combo:0,value:10});t.elem!=="normal"&&Eo(o,t)}function nn(o,t,e){t.vx*=Math.pow(Ko,e),t.x+=t.vx*e,t.blowTimer-=e;const s=Ge-t.r-.05;(t.x<=-s||t.x>=s)&&(t.x=t.x<0?-s:s,t.vx=0,t.blowTimer=0),bs(t);for(let i=0;i<o.hazards.length;i++){const a=o.hazards[i];if(!(!a.alive||a.kind!=="orb"&&a.kind!=="flask")&&Math.hypot(t.x-a.x,t.y-a.y)<t.r+.4){a.alive=!1,t.alive=!1,o.emit("block",t.x,t.y,{id:t.id});return}}for(let i=0;i<o.enemies.length;i++){const a=o.enemies[i];if(!(!a.alive||a.state!=="active")&&Math.hypot(t.x-a.x,t.y-a.y)<t.r+.42){a.state="trapped",a.windup=0,ys(a,t),t.enemyId=a.id,t.escapeTimer=g.escapeTime,t.phase="float",t.floatTime=0,t.vx*=.25,o.emit("trap",t.x,t.y,{id:t.id,enemy:a.kind});return}}t.blowTimer<=0&&(t.phase="float",t.floatTime=0)}function rn(o,t){let e=0;for(let s=0;s<o.bubbles.length;s++){const i=o.bubbles[s];i.alive&&i.phase==="float"&&(pt[e]=s,be[e]=0,ye[e]=0,e++)}if(e!==0){for(let s=0;s<e;s++){const i=o.bubbles[pt[s]];for(let a=s+1;a<e;a++){const r=o.bubbles[pt[a]],n=r.x-i.x,l=r.y-i.y,c=n*n+l*l,h=i.r+r.r+tn,d=(i.r+r.r)*.99;if(c>=h*h||c<=d*d)continue;const p=Math.sqrt(c),f=(p-d)/(h-d),m=Xe*(f<.15?f/.15:1)*(1-.5*f),u=n/p,x=l/p;be[s]+=u*m,ye[s]+=x*m,be[a]-=u*m,ye[a]-=x*m}}for(let s=0;s<e;s++){const i=o.bubbles[pt[s]];Ps(o.wind,i.x,i.y,Ye);let a=be[s],r=ye[s];const n=Math.hypot(a,r);if(n>Xe){const d=Xe/n;a*=d,r*=d}const l=i.floatTime!==void 0?i.floatTime:1,c=l<.25?1.8:5;i.floatTime!==void 0&&(i.floatTime=l+t);const h=1-Math.exp(-c*t);i.vx+=(Ye.x+a-i.vx)*h,i.vy+=(Ye.y+r-i.vy)*h,fi[s]=i.x,ui[s]=i.y,i.x+=i.vx*t,i.y+=i.vy*t,bs(i),xe[s]=i.x,ge[s]=i.y}for(let s=0;s<Qo;s++){for(let i=0;i<e;i++)ve[i]=0,we[i]=0;for(let i=0;i<e;i++){const a=o.bubbles[pt[i]];for(let r=i+1;r<e;r++){const n=o.bubbles[pt[r]],l=n.x-a.x,c=n.y-a.y,h=(a.r+n.r)*Zo,d=l*l+c*c;if(d>=h*h)continue;let p,f,m;if(d<1e-10){p=a.id<n.id?1:-1,f=(a.id%3-1)*.2;const x=Math.hypot(p,f);p/=x,f/=x,m=0}else m=Math.sqrt(d),p=l/m,f=c/m;const u=(h-m)*Jo*.5;ve[i]-=p*u,we[i]-=f*u,ve[r]+=p*u,we[r]+=f*u}}for(let i=0;i<e;i++){const a=o.bubbles[pt[i]];let r=a.x+ve[i],n=a.y+we[i];const l=r-xe[i],c=n-ge[i],h=l*l+c*c;if(h>Ve*Ve){const d=Ve/Math.sqrt(h);r=xe[i]+l*d,n=ge[i]+c*d}a.x=r,a.y=n,bs(a)}}if(t>0){const s=1/t;for(let i=0;i<e;i++){const a=o.bubbles[pt[i]],r=a.x-xe[i],n=a.y-ge[i];r*r+n*n>1e-10&&(a.vx=(a.x-fi[i])*s*.65,a.vy=(a.y-ui[i])*s*.65)}}}}function ln(o,t){const e=o.player;if(!(e.hurt>0)){if((t.jumpHeld||e.jumpBuffer>0)&&e.vy<=.5){let s=null,i=1/0;const a=e.y-g.playerHalfH;for(let r=0;r<o.bubbles.length;r++){const n=o.bubbles[r];if(!n.alive||n.phase!=="float"||n.age<=.3)continue;const l=Math.hypot(e.x-n.x,e.y-n.y);l<n.r+.5&&a>=n.y-.05&&l<i&&(i=l,s=n)}if(s){e.vy=g.bounceSpeed,e.jumping=!1,e.jumpBuffer=0,e.bounceGrace=.22,e.onGround=!1,s.vy-=3,o.emit("bounce",s.x,s.y,{id:s.id});return}}if(!(e.bounceGrace>0))for(let s=0;s<o.bubbles.length;s++){const i=o.bubbles[s];if(!(!i.alive||i.phase!=="float"||i.age<=.3)&&!(Math.hypot(e.x-i.x,e.y-i.y)>=i.r+.5)&&!(e.y>i.y&&e.vy>0)){if(i.elem==="normal"&&i.enemyId===0&&t.jumpHeld&&e.vy>0){let a=i.x-e.x,r=i.y-e.y;const n=Math.hypot(a,r);n<1e-4?(a=i.x>=e.x?1:-1,r=0):(a/=n,r/=n);const l=i.vx*a+i.vy*r;if(l<3){const c=Math.min(3,3-l);i.vx+=a*c,i.vy+=r*c}continue}an(o,i)}}}}function cn(o,t,e){for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];if(!a.alive)continue;a.age+=t;const r=a.enemyId>0?g.trapR:g.bubbleR;a.r=a.r<r?Math.min(r,a.r+3*t):Math.max(r,a.r-3*t),a.phase==="popping"&&(a.vx=0,a.vy=0,a.popTimer-=t)}for(;;){let i=null;for(let a=0;a<o.bubbles.length;a++){const r=o.bubbles[a];!r.alive||r.phase!=="popping"||r.popTimer>0||(!i||r.popOrder<i.popOrder||r.popOrder===i.popOrder&&r.id<i.id)&&(i=r)}if(!i)break;on(o,i)}for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];a.alive&&a.phase==="blow"&&nn(o,a,t)}rn(o,t);for(let i=0;i<o.bubbles.length;i++){const a=o.bubbles[i];if(a.alive)if(a.enemyId>0){const r=fa(o,a.enemyId);!r||!r.alive?a.enemyId=0:a.phase==="float"?(a.escapeTimer-=t,a.escapeTimer<=0?(r.state="active",r.angry=!0,r.vy=4,r.vx=0,r.x=a.x,r.y=a.y,r.px=r.x,r.py=r.y,a.alive=!1,o.emit("escape",a.x,a.y,{id:r.id,enemy:r.kind})):ys(r,a)):a.phase==="popping"&&ys(r,a)}else a.phase!=="popping"&&(a.life-=t,a.life<=0&&(a.alive=!1,o.emit("pop",a.x,a.y,{id:a.id,order:0,total:1,elem:a.elem,combo:0,value:0})))}ln(o,e);let s=0;for(let i=0;i<o.bubbles.length;i++)o.bubbles[i].alive&&(o.bubbles[s++]=o.bubbles[i]);o.bubbles.length=s}class Ke{state;constructor(t){this.state=t>>>0}next(){const t=this.state+1831565813>>>0;this.state=t;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}class Ue{stageIndex=0;seed=1;stage=gt[0];wind=pi(gt[0].wind);time=0;stageTime=0;score=0;autoBubble=!0;gameState="playing";loseReason="";bestChain=0;livesLost=0;extendMask=[!1,!1,!1,!1,!1,!1];player=Qs(3);bubbles=[];enemies=[];hazards=[];loot=[];boss=null;cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};events=[];rng=new Ke(1);nextEntityId=1;elemTimer=3;elemIdx=0;elemSide=-1;clearTimer=0;hadBoss=!1;startScore=0;startSeed=1;startExtendMask=[!1,!1,!1,!1,!1,!1];constructor(t=0,e=1){this.seed=e,this.loadStage(t,{score:0,lives:3,seed:e})}rand(){return this.rng.next()}newId(){return this.nextEntityId++}emit(t,e,s,i){const a={type:t,x:e,y:s};i&&(i.id!==void 0&&(a.id=i.id),i.value!==void 0&&(a.value=i.value),i.order!==void 0&&(a.order=i.order),i.total!==void 0&&(a.total=i.total),i.combo!==void 0&&(a.combo=i.combo),i.elem!==void 0&&(a.elem=i.elem),i.enemy!==void 0&&(a.enemy=i.enemy),i.loot!==void 0&&(a.loot=i.loot),i.variant!==void 0&&(a.variant=i.variant),i.dir!==void 0&&(a.dir=i.dir)),this.events.push(a)}drainEvents(){if(this.events.length===0)return[];const t=this.events;return this.events=[],t}loadStage(t,e={}){const s=e.score??0,i=e.lives??3,a=e.seed??this.seed,r=e.extendMask;this.stageIndex=Math.max(0,Math.min(gt.length-1,t)),this.stage=gt[this.stageIndex],this.wind=pi(this.stage.wind),this.seed=a,this.rng=new Ke(a),this.stageTime=0,this.score=s,this.gameState="playing",this.loseReason="",this.bestChain=0,this.livesLost=0,this.nextEntityId=1,this.elemTimer=3,this.elemIdx=0,this.elemSide=-1,this.clearTimer=0,this.extendMask=[!!r?.[0],!!r?.[1],!!r?.[2],!!r?.[3],!!r?.[4],!!r?.[5]],this.startScore=s,this.startSeed=a,this.startExtendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],this.player=Qs(i),this.bubbles=[],this.enemies=[],this.hazards=[],this.loot=[],this.events=[],this.cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};const n=this.stage.spawns;for(let l=0;l<n.length;l++){const c=n[l];this.enemies.push(ha(this,c.kind,c.x,c.y))}this.boss=Xo(this.stage),this.hadBoss=this.boss!==null}retry(){this.loadStage(this.stageIndex,{score:this.startScore,lives:3,extendMask:this.startExtendMask,seed:this.startSeed})}nextStage(){const t=this.player.sneakers,e=this.player.candy,s=(this.stageIndex+1)%gt.length;this.loadStage(s,{score:this.score,lives:Math.max(3,this.player.lives),extendMask:this.extendMask,seed:this.seed}),this.player.sneakers=t,this.player.candy=e}stars(){return 1+(this.livesLost===0?1:0)+(this.bestChain>=ds(this.stage)?1:0)}get objectives(){return{clear:this.gameState==="clear",noLoss:this.livesLost===0,chain:this.bestChain,goal:ds(this.stage)}}step(t,e){if(this.gameState!=="playing")return;this.time+=t,this.stageTime+=t;const s=this.player;s.px=s.x,s.py=s.y;for(let l=0;l<this.bubbles.length;l++){const c=this.bubbles[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.enemies.length;l++){const c=this.enemies[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.hazards.length;l++){const c=this.hazards[l];c.px=c.x,c.py=c.y}for(let l=0;l<this.loot.length;l++){const c=this.loot[l];c.px=c.x,c.py=c.y}if(this.boss!==null&&(this.boss.px=this.boss.x,this.boss.py=this.boss.y),this.cloud.px=this.cloud.x,this.cloud.py=this.cloud.y,To(this,t,e),s.blowCooldown<=0&&s.hurt<=0){let l=e.actionAPressed||e.actionAHeld;if(!l&&this.autoBubble)for(let c=0;c<this.enemies.length;c++){const h=this.enemies[c];if(!h.alive||h.state!=="active")continue;const d=(h.x-s.x)*s.facing;if(d>-.2&&d<=4.4&&Math.abs(h.y-s.y)<=1.2){l=!0;break}}l&&en(this)}const i=this.stage.elementalDrops;if(i.length>0&&!Re(this)&&(this.elemTimer-=t,this.elemTimer<=0)){this.elemTimer=this.boss!==null&&this.boss.alive?3.2:5.5;const l=i[this.elemIdx%i.length];if(this.elemIdx++,l!=="normal"){let c=0;for(let h=0;h<this.bubbles.length;h++){const d=this.bubbles[h];d.alive&&d.elem!=="normal"&&c++}if(c<3){const h=this.elemSide*6.4;this.elemSide=this.elemSide===-1?1:-1,sn(this,l,h)}}}cn(this,t,e),No(this,t),Io(this,t),jo(this,t),Yo(this,t);const a=this.boss!==null&&this.boss.alive,r=Re(this);if(!a&&!r){if(!this.cloud.active&&this.stageTime>=g.hurryTime&&(this.cloud.active=!0,this.cloud.age=0,this.cloud.x=0,this.cloud.y=6.4,this.cloud.px=0,this.cloud.py=6.4,this.cloud.vx=0,this.cloud.vy=0,this.emit("hurry",0,6.4)),this.cloud.active){this.cloud.age+=t;const l=1.9+.03*this.cloud.age,c=s.x-this.cloud.x,h=s.y-this.cloud.y,d=Math.hypot(c,h);d>.001&&(this.cloud.vx=c/d*l,this.cloud.vy=h/d*l,this.cloud.x+=this.cloud.vx*t,this.cloud.y+=this.cloud.vy*t);const p=s.x-this.cloud.x,f=s.y-this.cloud.y;p*p+f*f<.85*.85&&oe(this,this.cloud.x,"Caught by the storm cloud!")}}else r&&this.cloud.active&&(this.cloud.active=!1);if(this.gameState!=="playing")return;if(r){let l=0;for(let h=0;h<this.hazards.length;h++){const d=this.hazards[h];if(!d.alive||d.kind==="orb"||d.kind==="flask"){d.alive=!1;continue}l!==h&&(this.hazards[l]=d),l++}this.hazards.length=l,this.clearTimer+=t;const c=this.hadBoss?3.2:2;this.clearTimer>=c&&(this.gameState="clear",this.emit("stage_clear",s.x,s.y,{value:this.score}))}else this.clearTimer=0;let n=0;for(let l=0;l<this.enemies.length;l++)this.enemies[l].alive&&(n!==l&&(this.enemies[n]=this.enemies[l]),n++);this.enemies.length=n}clone(){const t=Object.create(Ue.prototype);t.stageIndex=this.stageIndex,t.seed=this.seed,t.stage=this.stage,t.wind=this.wind,t.time=this.time,t.stageTime=this.stageTime,t.score=this.score,t.autoBubble=this.autoBubble,t.gameState=this.gameState,t.loseReason=this.loseReason,t.bestChain=this.bestChain,t.livesLost=this.livesLost,t.extendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],t.player={...this.player},t.cloud={...this.cloud},t.boss=this.boss!==null?{...this.boss}:null,t.bubbles=new Array(this.bubbles.length);for(let s=0;s<this.bubbles.length;s++)t.bubbles[s]={...this.bubbles[s]};t.enemies=new Array(this.enemies.length);for(let s=0;s<this.enemies.length;s++){const i={...this.enemies[s]};Uo(this.enemies[s],i),t.enemies[s]=i}t.hazards=new Array(this.hazards.length);for(let s=0;s<this.hazards.length;s++)t.hazards[s]={...this.hazards[s]};t.loot=new Array(this.loot.length);for(let s=0;s<this.loot.length;s++)t.loot[s]={...this.loot[s]};t.events=new Array(this.events.length);for(let s=0;s<this.events.length;s++)t.events[s]={...this.events[s]};const e=new Ke(0);return e.state=this.rng.state,t.rng=e,t.nextEntityId=this.nextEntityId,t.elemTimer=this.elemTimer,t.elemIdx=this.elemIdx,t.elemSide=this.elemSide,t.clearTimer=this.clearTimer,t.hadBoss=this.hadBoss,t.startScore=this.startScore,t.startSeed=this.startSeed,t.startExtendMask=[this.startExtendMask[0],this.startExtendMask[1],this.startExtendMask[2],this.startExtendMask[3],this.startExtendMask[4],this.startExtendMask[5]],t}}const I=(o,t=0,e=1)=>Math.max(t,Math.min(e,o)),D=(o,t,e,s)=>t+(o-t)*Math.exp(-e*s);function q(o){const t=I(o);return t*t*(3-2*t)}class vs{x=0;v=0;step(t,e=21,s=11){const i=Math.exp(-s*t),a=Math.cos(e*t),r=Math.sin(e*t)/e,n=this.x;this.x=i*(n*a+(this.v+s*n)*r),this.v=i*(this.v*a-(s*this.v+(e*e+s*s)*n)*r)}}const ws="animatePart(p, n, uTime, PLACE);",hn=`
  float joint = floor(aMat.x * 255.0 + 0.5);
  bool paw = joint == ${Ot.LEG_L}.0 || joint == ${Ot.LEG_R}.0;
  float travel = iMore.y - 2.0;
  vec2 pivot = aPivot.xy / 64.0;
  if (paw && travel >= 0.0) {
    // Phase pi is left midstance. During stance d(local x)/d(distance)
    // is -1 after projection. Ease the return stroke only while airborne.
    float u = fract(iAnim.x / 6.2831853 + (joint == ${Ot.LEG_L}.0 ? 0.5 : 0.0));
    float swing = clamp((u - 0.12) / 0.76, 0.0, 1.0);
    float lift = sin(3.14159265 * swing);
    float bend = 1.0 - smoothstep(pivot.y * 0.18, pivot.y * 1.24, p.y);
    p.x += (smoothstep(0.12, 0.88, u) - u) * travel * bend;
    p.y += lift * lift * min(3.65, travel * 0.11) * (0.45 + 0.55 * bend);
  } else {
    // Wing parts share ARM tags, with much smaller rates than the hands.
    bool arm = joint == ${Ot.ARM_L}.0 || joint == ${Ot.ARM_R}.0;
    if (paw || (arm && abs(aPivot.w) > 128.0)) {
      float angle = paw ? iMore.y : iMore.w;
      p.xy = pivot + turn(p.xy - pivot, angle);
      n.xy = turn(n.xy, angle);
    }
    ${ws}
  }`;class dn{materials=new Map;variant(t){const e=this.materials.get(t);if(e)return e;const s=t;if(!s.vertexShader.includes(ws))throw new Error("Missing kit3d part animation");const i=s.clone();return i.uniforms=s.uniforms,i.vertexShader=s.vertexShader.replace(ws,hn),this.materials.set(t,i),i}install(t){for(const e of t.meshes)e.material=this.variant(e.material),e.customDepthMaterial&&(e.customDepthMaterial=this.variant(e.customDepthMaterial))}}const V=.035,ma=.48,xi={bopper:.74,slinger:.56,glider:.62,hopper:.86},pn={bopper:.91,glider:.94,hopper:.88,slinger:.89},fn=["bopper","slinger","glider","hopper"];class gi{id=-1;yaw=0;lift=0;lean=0;squash=new vs;grounded=!1;wasTrapped=!1;roll=0;spin=0;stride=0;windup=0;release=0;escaping=0;air=0;reset(t,e){this.id=t,this.yaw=e>0?0:1,this.spin=t,this.grounded=this.wasTrapped=!1,this.squash.x=this.squash.v=this.lift=this.lean=this.air=0,this.stride=this.windup=this.roll=this.release=this.escaping=0}}const tt=(o,t,e)=>t==="x"?o.px+(o.x-o.px)*e:o.py+(o.y-o.py)*e,bi=(o,t=ma)=>t+(Math.PI-2*t)*(o*o*(3-2*o));class un{constructor(t,e,s,i,a){this.cam=a;const r=new dn,n=(l,c,h=!0)=>{const d=new It(t,e.get(l),s,{cap:c,outline:i,shadow:h});return this.batches.set(l,d),this.drawn.push(d),(l.startsWith("hero.")||l.includes("bopper")||l.includes("slinger")||l.includes("hopper"))&&r.install(d),d};for(const l of["show","run","blow","bounce","hurt"])n(`hero.${l}`,1);for(const l of fn)this.normal[l]=n(`critters.${l}`,10),this.angry[l]=n(`critters.${l}_angry`,10);n("critters.cloud",1);for(let l=0;l<6;l++)this.gems[l]=n(`loot.gem_${l}`,16),this.letters[l]=n(`loot.letter_${l}`,2);n("loot.boots",3),n("loot.candy",3),n("loot.pebble",12,!1)}batches=new Map;drawn=[];used=0;states=Array.from({length:80},()=>new gi);hero=new gi;normal={};angry={};gems=[];letters=[];cloudLook=0;drive=0;push=0;pose={scale:V,sx:V,sy:V,tilt:0,roll:0,phase:0,stride:0,recoil:0,flash:0,spin:0,steer:0,open:0,char:0,tint:null};at=new Y;cheer=0;mouth=new Y;clear(){this.used=0;for(const t of this.states)t.id=-1;this.hero.reset(0,1),this.cheer=this.drive=this.cloudLook=this.push=0}heroSquash(t){t>0?(this.hero.squash.x=t>5?-.15:-.1,this.push=1):this.push=0,this.hero.squash.v=t}squash(t,e){for(const s of this.states)if(s.id===t){s.squash.v+=e;break}}update(t,e,s,i){for(let a=this.used-1;a>=0;a--){const r=this.states[a];let n=!1;for(const l of t.enemies)if(l.alive&&l.id===r.id){n=!0;break}n||(r.id=-1,this.states[a]=this.states[--this.used],this.states[this.used]=r)}for(const a of this.drawn)a.begin();this.drawHero(t,e,s,i);for(const a of t.enemies)a.alive&&this.drawEnemy(t,a,e,s,i);for(const a of t.loot)a.alive&&this.drawLoot(a,e,i);for(const a of t.hazards)!a.alive||a.kind!=="orb"||(this.reset(1),this.pose.tilt=-i*14*a.dir,this.cam.lift(tt(a,"x",e),tt(a,"y",e),.8,this.at),this.batches.get("loot.pebble").add(this.at.x,this.at.y,this.at.z,a.dir>0?0:Math.PI,this.pose));if(t.cloud.active){const a=Math.sin(i*3.2)*.05;this.reset(1.15),this.pose.sx*=1+a,this.pose.sy*=1-a,this.pose.roll=Math.sin(i*2.1)*.08,this.pose.open=.5+.5*Math.sin(i*11);const r=tt(t.cloud,"x",e);this.cloudLook=D(this.cloudLook,I(tt(t.player,"x",e)-r,-1,1),9,s),this.cam.lift(r,tt(t.cloud,"y",e)-.55,1.3,this.at),this.batches.get("critters.cloud").add(this.at.x,this.at.y,this.at.z,Math.PI/2-this.cloudLook*.35,this.pose)}for(const a of this.drawn)a.end()}reset(t){const e=this.pose;e.scale=e.sx=e.sy=V*t,e.tilt=e.roll=e.phase=e.stride=e.recoil=e.flash=e.spin=e.steer=e.open=e.char=0,e.tint=null}drawHero(t,e,s,i){const a=t.player,r=this.hero,n=tt(a,"x",e),l=tt(a,"y",e),c=a.onGround,h=Math.abs(a.vx),d=I(h/g.runSpeed),p=!t.enemies.length&&!t.boss?.alive&&t.gameState!=="lose",f=t.gameState==="lose"||a.hurt>0,m=a.blowAnim>0&&!f,u=!c&&!f;this.cheer=p&&c&&d<.1&&!f?this.cheer+s:0;const x=this.cheer>.24&&!m,b=Math.max(0,this.cheer-.24)%.68,v=Math.sin(b*9.24),k=x?Math.sin(Math.PI*I((b-.1)/.32)):0,y=f?"hero.hurt":m?"hero.blow":u?"hero.bounce":x?"hero.show":"hero.run",M=a.facing>0?0:1;r.yaw=D(r.yaw,x?.25+M*.5:M,x?9:20,s),r.lift=D(r.lift,c?.12:.9,c?16:30,s),r.squash.step(s),this.push*=Math.exp(-s*20);const w=c&&!f?d:0;this.drive=D(this.drive,w,10,s);const L=w-this.drive;r.stride=D(r.stride,w,28,s);const B=x?0:4*r.yaw*(1-r.yaw),O=a.runDist-(c?h/60*(1-e):0),G=Math.sin(i*3.4)*(1-r.stride),H=m?I((.26-a.blowAnim-(1-e)/60)/.26):1,T=Math.sin(Math.PI*Math.sqrt(H)),C=q((a.vy+10)/16),F=u?I(Math.abs(a.vy)*.007)*(1-this.push):0;let _=r.squash.x+F-T*.065;c&&(_+=G*.021-Math.abs(L)*.09-B*.07),x&&(_+=k*.06-Math.max(0,Math.cos(b*9.24))*.065),_=I(_,-.18,.16),this.reset(1.04);const j=this.pose;if(j.sy*=1+_,j.scale*=1-_*.52,j.sx=j.scale,f)j.tilt=.39+.06*Math.sin(I(a.hurt/g.hurtTime)*Math.PI),j.open=.12*Math.sin(a.hurt*20),j.flash=I((a.hurt-.39)*3.1),r.lean=0;else if(x)j.open=.23*Math.sin(b*18.48),j.tilt=.055*v,j.roll=.055*Math.sin(b*9.24-.7);else if(u){const $=.16+.96*C-.44*this.push;j.steer=$-(m?0:1.31),j.open=(m?.45:-.22)-(1-C)*.72-this.push*.32+.07*Math.sin(i*13),r.lean=D(r.lean,-.12*d+.11*(C-.5),15,s),j.tilt=r.lean+(m?.03:-.13)+T*.07}else r.lean=D(r.lean,-.02*d-L*.15,24,s),j.tilt=r.lean+G*.016+T*.045,this.walk(O,.61,ma,r.stride,B,(n-(this.cam.following?this.cam.camera.position.x:0))*a.facing,h),m&&(j.open=.14*T);if(!f&&!p&&a.invuln>0){const $=a.invuln+(1-e)/60;j.flash=(.17+.14*Math.cos($*14))*q($*5)}this.cam.lift(n,l-g.playerHalfH+k*.085,r.lift,this.at);const dt=this.batches.get(y);if(dt.add(this.at.x,this.at.y,this.at.z,bi(r.yaw),j),m){const $=dt.mesh.instanceMatrix.array,le=this.mouth;le.set($[12]+16.5*$[0]+26.45*$[4],$[13]+16.5*$[1]+26.45*$[5],$[14]+16.5*$[2]+26.45*$[6]);const Bs=this.cam.camera.position;le.lerp(Bs,-le.z/(Bs.z-le.z))}}walk(t,e,s,i,a,r,n){const l=this.pose;l.phase=Math.PI*(1+t/e),l.stride=i*.67;const c=Math.cos(s)+r/this.cam.camera.position.z*Math.sin(s),h=(n>0?1:q(i*2))*(1-.78*a);l.steer=2+2*e*h/(Math.max(.032,l.sx)*c)}drawEnemy(t,e,s,i,a){let r=0;for(;r<this.used&&this.states[r].id!==e.id;)r++;r===this.used&&this.used<this.states.length&&this.used++;const n=this.states[r]??this.states[0];n.id!==e.id&&n.reset(e.id,e.facing),n.yaw=D(n.yaw,e.facing>0?0:1,14,i);const l=tt(e,"x",s),c=tt(e,"y",s),h=(e.angry?this.angry:this.normal)[e.kind],d=bi(n.yaw,xi[e.kind]),p=e.kind==="glider",f=e.kind==="hopper",m=e.state!=="active";this.reset(1);const u=this.pose;if(n.spin+=i*(p?e.angry?26:17:e.angry?9:3.6),u.spin=p?Math.sin(n.spin)*.59:n.spin,m){let w=9;if(e.state==="trapped"){for(const C of t.bubbles)if(C.enemyId===e.id){w=C.escapeTimer;break}}n.wasTrapped||(n.squash.v=4,n.roll=n.windup=n.release=0,n.grounded=!1),n.wasTrapped=!0,n.squash.step(i);const L=I((3-w)/3),B=e.state==="swept";n.roll+=i*(B?9:7+11*L),u.phase=n.roll+e.id;const O=B?n.roll*(e.id%2?1:-1):Math.sin(a*1.7+e.id)*.36+Math.sin(u.phase)*(.055+L*.13);u.stride=p?0:.44+.32*L,u.flash=.18*L*(.5+.5*Math.sin(u.phase));const G=t.boss&&!B?4.55:.75,H=this.cam.camera.position.z,T=B?1:pn[e.kind]*(H-G)/(H-.75);u.scale*=T,u.sx*=T,u.sy*=T*(1+n.squash.x*.55),p&&!B&&(u.scale=u.sx*=.89),this.centred(h,l,c,G,d,O,(p&&!B?.68:.56)*T);return}n.wasTrapped?(n.wasTrapped=!1,n.escaping=1,n.squash.v=4,n.stride=0):e.windup===0&&n.windup>0&&(n.squash.x=f?-.16:0,n.squash.v=f?4:3.5,n.release=1),n.windup=e.windup,n.release*=Math.exp(-i*12),n.escaping*=Math.exp(-i*17),e.onGround&&!n.grounded&&n.air>.08&&(n.squash.v=-5),n.grounded=e.onGround,n.air=e.onGround?0:n.air+i,n.squash.step(i),n.lift=D(n.lift,e.onGround?.05:.7,20,i);const x=!p&&!f&&e.onGround&&e.vx!==0;n.stride=D(n.stride,x?1:0,26,i);const b=q(e.windup),v=!e.onGround&&!p,k=v?Math.abs(e.vy)*.007:0,y=(1-Math.pow(1-I(t.stageTime/.45),3))*(1-.22*n.escaping),M=I(n.squash.x+k-b*(f?.21:.055)+(p?0:Math.sin(a*5+e.id)*.019),-.21,.17);if(u.sy*=(1+M)*y,u.sx*=(1-M*.56)*y,u.scale=u.sx,p){n.lean=D(n.lean,I(e.vy*.072,-.2,.2),9,i),this.centred(h,l,c,.7,d,n.lean+.032*Math.cos(n.spin)+.12*n.escaping,g.enemyHalfH);return}if(v){const w=I(e.vy*.017,-.18,.18);n.lean=D(n.lean,w,20,i),u.tilt=n.lean,u.phase=n.air*9+e.id,u.stride=f?.17:.36,u.steer=f?-.42*q((e.vy+9)/16):.28*Math.sin(n.air*6)}else if(!f){const w=Math.max(0,e.walkDist-Math.abs(e.x-e.px)*(1-s));this.walk(w,e.kind==="bopper"?.345:.36,xi[e.kind],n.stride,4*n.yaw*(1-n.yaw),(l-(this.cam.following?this.cam.camera.position.x:0))*e.facing,Math.abs(e.vx)),n.lean=D(n.lean,0,18,i),u.tilt=n.lean}e.kind==="slinger"&&(u.tilt+=b*.135+n.release*.165,u.recoil=b,u.flash=b*.21),this.cam.lift(l,c-g.enemyHalfH,n.lift,this.at),h.add(this.at.x,this.at.y,this.at.z,d,u)}drawLoot(t,e,s){const i=t.kind==="gem"?this.gems[t.variant]:t.kind==="letter"?this.letters[t.variant]:this.batches.get(t.kind==="sneaker"?"loot.boots":"loot.candy"),a=Math.max(0,t.age-(1-e)/60),r=1-.5*Math.exp(-a*14)*Math.cos(a*19),n=t.grounded&&t.vy===0&&t.vx===0;this.reset(r);const l=t.grounded&&t.vy>0?I(t.vy/3):0;this.pose.sy*=1-l*.135,this.pose.sx*=1+l*.09,this.pose.tilt=n?0:I(t.vx,-1,1)*Math.sin(a*7)*.12,this.cam.lift(tt(t,"x",e),tt(t,"y",e)-.36,.15,this.at);const c=t.kind==="gem"?s*1.9+t.id:t.kind==="letter"?Math.PI/2+Math.sin(s*2.2+t.id)*.32:t.kind==="candy"?1.36+Math.sin(s*2+t.id)*.22+Math.atan2(this.at.x-(this.cam.following?this.cam.camera.position.x:0),this.cam.camera.position.z):.6+Math.sin(s*2+t.id)*.44;this.pose.flash=t.life<2.5?.22+.19*Math.sin(t.life*13+t.id):.12*Math.max(0,Math.sin(s*4+t.id*1.7)),i.add(this.at.x,this.at.y,this.at.z,c,this.pose)}centred(t,e,s,i,a,r,n){this.cam.lift(e,s,i,this.at),this.pose.tilt=r;const l=Math.sin(r);t.add(this.at.x+Math.cos(a)*l*n,this.at.y-Math.cos(r)*n,this.at.z+Math.sin(a)*l*n,a,this.pose)}}const mn={body:[-6,40,0],head:[-3,74,0],arm_l:[-3,66,17],arm_r:[-3,66,-17]},xn=46,Qe=new Y(0,0,1),gn=new Y(0,1,0),bn=new Y(18.35,-5.4,-15.6).multiplyScalar(V),yn=-.43,vn=-.2,wn=new Kt().setFromEuler(new Ea(vn,0,yn,"ZXY")),yi=11*V,vi=.1,Me=.4,Ze=4.2;class kn{constructor(t){this.cam=t}parts={};frame=new Kt;local=new Kt;turn=new Kt;at=new Y;offset=new Y;releaseCenter=new Y;releaseTurn=new Kt;pose={scale:V,flash:0,spin:0,char:0,open:0,tint:null};soot=[1,1,1];yaw=0;bank=0;hit=0;sinceShot=1/0;releasing=!1;spin=0;deadTime=0;phaseBeat=0;bankArm=0;draws=[];install(t,e,s,i){for(const a of["machine","body","head","arm_l","arm_r"])this.parts[a]=new It(t,e.get(`baron.${a}`),s,{cap:1,outline:i});this.parts.flask=new It(t,e.get("baron.flask"),s,{cap:13,outline:i}),this.draws=Object.values(this.parts)}warm(){for(const t of this.draws)t.begin(),t.add(1e4,0,0,0,this.pose),t.end()}clear(){this.yaw=1,this.bank=this.hit=this.spin=this.deadTime=this.phaseBeat=this.bankArm=0,this.sinceShot=1/0,this.releasing=!1}struck(){this.hit=1}phaseChanged(){this.phaseBeat=1}threw(){this.sinceShot=0,this.releasing=!0}update(t,e,s,i){if(!this.draws.length)return;for(const n of this.draws)n.begin();const a=t.boss;if(a&&(a.alive||a.y>-12)){const n=a.mode==="dead",l=a.mode==="aim",c=a.mode==="dash_warn",h=a.mode==="dash",d=Math.max(0,a.modeTime-(1-e)/60),p=l?q(d/.32)*(1-q((d-.36)/.145)):0,f=c?q(d/.25):h?1:0;this.yaw=D(this.yaw,a.facing>0?0:1,9,s),this.hit=Math.max(0,this.hit-s*3.2),!this.releasing&&(!n||this.sinceShot>Me)&&(this.sinceShot+=s),l&&(this.sinceShot=Math.max(this.sinceShot,Me+d)),this.phaseBeat=Math.max(0,this.phaseBeat-s*1.5);const m=Math.sin(this.phaseBeat*Math.PI)**2;this.deadTime=n?this.deadTime+s:0;const u=q(this.deadTime/.24);this.spin+=s*(n?5:h?46:21+a.phase*3);const x=I(a.aimY*.68,-.62,.36),b=n?-.68-u*.38:h?x:c?.27+(x-.27)*q((d-.46)/.2):I(a.vy*.065,-.35,.33)+m*.17;this.bank=D(this.bank,b,c||h?17:7,s),this.bankArm=D(this.bankArm,f,14,s);const v=this.yaw*this.yaw*(3-2*this.yaw),k=Math.sin((1-this.hit)*12)*this.hit*.1,y=.46+.32*p+.22*m;this.turn.setFromAxisAngle(gn,-(y+(Math.PI-2*y)*v)),this.local.setFromAxisAngle(Qe,this.bank+k+Math.sin(i*2.3)*.025),this.frame.copy(this.turn).multiply(this.local);const M=a.px+(a.x-a.px)*e,w=a.py+(a.y-a.py)*e;this.cam.lift(M,w,1.9,this.at);const L=this.pose;L.flash=this.hit*this.hit*.9,L.spin=this.spin;const B=q(this.deadTime/1.15);this.soot[0]=1-.39*B,this.soot[1]=1-.55*B,this.soot[2]=1-.51*B,L.tint=n?this.soot:null,L.open=I(.28+.12*a.phase+.17*Math.sin(this.spin*.25)+m*.5);const O=Math.sin(i*6)*.05,G=n?1:I(this.sinceShot*3),H=Math.sin(G*Math.PI*1.45)*(1-G),T=.82*p-.66*H+.05*Math.sin(i*2.2+1);this.place("machine",0,0,0,0),this.mounted("body",Math.sin(i*2.6)*.02-this.bankArm*.09),this.mounted("head",O+this.hit*.27-p*.15-this.bankArm*.19+m*.16),this.mounted("arm_l",.1+Math.sin(i*2.9)*.1+m*1.12+p*.45-this.bankArm*.26+u*(1.25+Math.sin(i*18)*.24)),this.mounted("arm_r",T+m*.76-this.bankArm*.19+u*(1.28+Math.cos(i*17)*.26)),this.grip()}const r=this.pose;r.flash=0,r.tint=null;for(const n of t.hazards)n.alive&&n.kind==="flask"&&this.drawFlask(n,e);for(const n of this.draws)n.end()}grip(){const t=this.sinceShot-Me;if(!(!this.releasing&&t<=0)){if(this.at.add(this.offset),this.offset.copy(bn).applyQuaternion(this.turn),this.at.add(this.offset),this.turn.multiply(wn),this.releasing){this.releaseTurn.copy(this.turn),this.releaseCenter.set(0,yi,0).applyQuaternion(this.turn).add(this.at),this.releasing=!1;return}this.pose.scale=V*(1.12*q(t/.1)-.12*q((t-.1)/.09)),this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=V}}drawFlask(t,e){const s=Math.max(0,t.age-(1-e)/60);this.turn.setFromAxisAngle(Qe,-(.55+s*9)*(t.vx>=0?1:-1)),this.cam.lift(t.px+(t.x-t.px)*e,t.py+(t.y-t.py)*e,Ze,this.at);const i=this.cam.camera.position.z;let a=1.15*(i-Ze)/(i-1.1);if(s<vi&&this.sinceShot<Me){const r=q(s/vi);this.at.lerp(this.releaseCenter,1-r);const n=4*r*(1-r)*I(Ze-this.releaseCenter.z-.8);this.at.z+=1.2*n,this.at.y+=.15*n,this.turn.slerp(this.releaseTurn,1-r),a=1+(a-1)*r}this.offset.set(0,-yi*a,0).applyQuaternion(this.turn),this.at.add(this.offset),this.pose.scale=V*a,this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=V}mounted(t,e){const s=mn[t];this.place(t,s[0],s[1],s[2],e)}place(t,e,s,i,a){this.offset.set(e*V,(s-xn)*V,i*V).applyQuaternion(this.frame),this.local.setFromAxisAngle(Qe,a),this.turn.copy(this.frame).multiply(this.local),this.parts[t].addTurned(this.at.x+this.offset.x,this.at.y+this.offset.y,this.at.z+this.offset.z,this.turn,this.pose)}}const $t=48,Mn={normal:0,water:1,lightning:2,fire:3};class Sn extends vs{id=-1;seed=0;ax=0;ay=0;squash=new vs}const Tn=`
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
  }`,En=`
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
  }`;class An{constructor(t,e){this.cam=e;const s=new Be(2,2);this.geometry.index=s.index,this.geometry.setAttribute("position",s.getAttribute("position"));const i=(a,r)=>this.geometry.setAttribute(a,new Ts(r,4).setUsage(ze));i("iPlace",this.place),i("iShape",this.shape),i("iKind",this.kind),this.mesh=new vt(this.geometry,new ie({vertexShader:Tn,fragmentShader:En,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Vi,blendSrc:$i,blendDst:Wi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}mesh;geometry=new te;place=new Float32Array($t*4);shape=new Float32Array($t*4);kind=new Float32Array($t*4);uniforms={uTime:{value:0},uPx:{value:.03}};used=0;state=Array.from({length:$t},()=>new Sn);at=new Y;clear(){this.used=0;for(const t of this.state)t.id=-1}poke(t,e){for(const s of this.state)if(s.id===t){e<0?(s.squash.x=.19,s.squash.v=1.8):s.v+=e;break}}update(t,e,s,i,a){this.uniforms.uTime.value=i,this.uniforms.uPx.value=1.1/(this.cam.rect.unit*g.bubbleR);for(let n=this.used-1;n>=0;n--){const l=this.state[n];let c=!1;for(const h of t)if(h.alive&&h.id===l.id){c=!0;break}c||(l.id=-1,this.state[n]=this.state[--this.used],this.state[this.used]=l)}let r=0;for(const n of t){if(!n.alive||r>=$t)continue;let l=0;for(;l<this.used&&this.state[l].id!==n.id;)l++;l===this.used&&this.used<this.state.length&&this.used++;const c=this.state[l]??this.state[0];c.id!==n.id&&(c.id=n.id,c.x=c.squash.x=c.squash.v=0,c.v=n.phase==="blow"?5:2,c.seed=n.id*2.399%6.283,c.ax=n.vx,c.ay=n.vy);const h=n.vx-c.ax,d=n.vy-c.ay;c.v+=Math.min(6,Math.sqrt(h*h+d*d)*.5),c.ax=n.vx,c.ay=n.vy,c.step(s,13.3,3.5),c.squash.step(s,19,9);const p=n.px+(n.x-n.px)*e,f=n.py+(n.y-n.py)*e,m=n.vx*n.vx+n.vy*n.vy,u=(1-e)/60,x=n.phase==="popping"?q(1-(n.popTimer+u)/.076):0,b=n.enemyId?I(3-n.escapeTimer-u,0,3):0,v=q(b*2)*(.35+.2*b)*(.64+.36*Math.sin(b*(8+b*1.7))),k=n.enemyId?g.trapR:g.bubbleR,y=n.r<k?Math.max(.22,n.r-3*u):n.r,M=a?4.8:.95;this.cam.lift(p,f,M,this.at);const w=r*4;this.place[w]=this.at.x,this.place[w+1]=this.at.y,this.place[w+2]=this.at.z,this.place[w+3]=y*(1+x*.095)*(1-M/this.cam.camera.position.z);const L=I(Math.sqrt(m)*.018+c.x*.11,-.12,.23)/(m+.24),B=L*(n.vx*n.vx-n.vy*n.vy)+c.squash.x,O=L*2*n.vx*n.vy;this.shape[w]=Math.min(.25,Math.sqrt(B*B+O*O)),this.shape[w+1]=Math.atan2(O,B)*.5,this.shape[w+2]=Math.min(1.6,Math.abs(c.x)*1.5+Math.abs(c.v)*.05+v),this.shape[w+3]=c.seed,this.kind[w]=Mn[n.elem],this.kind[w+1]=Math.min(1,v),this.kind[w+2]=x*.58,this.kind[w+3]=n.phase!=="popping"&&n.life<1.2&&!n.enemyId?.45+.55*Math.abs(Math.sin(n.life*9)):1,r++}this.geometry.instanceCount=r,this.mesh.visible=r>0,r&&(this.geometry.attributes.iPlace.needsUpdate=!0,this.geometry.attributes.iShape.needsUpdate=!0,this.geometry.attributes.iKind.needsUpdate=!0)}}const wi=20,Se=5*Math.PI/180,Vt=12.8,ki=rt+.9;function xa(o,t,e,s){return s?o<600:!!e&&t<520}class Ln{camera=new Xi(wi,1,5,90);rect={width:0,height:0,left:0,top:0,right:0,bottom:0,unit:1};viewW=ki;viewH=Vt;centerY=0;bunch=new mo;follow=new xo;following=!1;rail=0;alpha=0;canvasW=0;canvasH=0;normal=0;scale=0;point={x:0,y:0};offsetX=0;offsetY=0;distance=40;trauma=0;clock=0;punch=0;calm=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;probe=new Y;resize(t,e,s=0,i=!1,a=xa(t,e,s,i)){const r=this.rect;r.width=this.canvasW=t,r.height=this.canvasH=e;const n=Math.max(1,t-2*s),l=i?Math.max(e*.42,e-262):e,c=Math.min(l/Vt,n/(s?17.5:ki)),h=i?Math.min(t/10.7,(e-192)/12.65):e/Vt;if(this.following=a&&(i||c<27)&&h>c&&n/h<2*_t,this.rail=s,this.normal=n/(this.following?h:c),this.offsetX=this.offsetY=0,this.camera.clearViewOffset(),this.camera.aspect=t/Math.max(1,e),this.reset(),!this.following){const d=e/c-Vt,p=i?Math.max(.1*d,Math.min(d/2,168/c-d/2)):0;this.centerY=P+Vt/2-1+(s?0:i?p:d*.1)}this.lens(this.following?h:c),this.place(0,0,0),this.measure()}reset(){this.follow.reset(),this.following&&(this.punch=this.trauma=0)}lens(t){this.scale=t,this.viewH=this.rect.height/t,this.viewW=this.canvasW/t,this.following&&(this.centerY=this.rail?0:41/t),this.distance=this.viewH/2/Math.tan(wi*Math.PI/360),this.camera.near=Math.max(1,this.distance-14),this.camera.far=this.distance+14,this.camera.updateProjectionMatrix(),Xa(this.rect.width<700?1:1.5,1/t)}measure(){const t=this.rect,e=this.project(-rt/2,6,this.canvasW,this.canvasH,this.point);t.left=e.x,t.top=e.y;const s=this.project(rt/2,P,this.canvasW,this.canvasH,this.point);t.right=s.x,t.bottom=s.y,t.unit=(t.right-t.left)/rt}bleed(t,e,s,i){const a=this.rect;t===a.width&&e===a.height||(this.canvasW=t,this.canvasH=e,this.offsetX=s,this.offsetY=i,this.camera.setViewOffset(a.width,a.height,s,i,t,e),this.viewW=t/this.scale)}shake(t){this.calm||(this.trauma=Math.min(1,Math.max(this.trauma,t)))}kick(t){this.calm||(this.punch=Math.max(this.punch,t))}update(t,e,s){if(this.clock+=t,this.alpha=s,this.following){const n=this.follow.x,l=this.follow.span;if(this.bunch.sample(e.bubbles),this.follow.step(e,this.bunch,this.normal,s,t,this.calm),l===this.follow.span&&n===this.follow.x&&!this.trauma&&!this.punch)return;const c=(this.rect.width-2*this.rail)/this.follow.span;c!==this.scale&&this.lens(c)}else if(!this.trauma&&!this.punch)return;this.trauma=Math.max(0,this.trauma-t*2.4),this.punch*=Math.exp(-t*9),this.punch<1e-6&&(this.punch=0);const i=this.trauma*this.trauma*.34,a=this.clock*34;let r=i*Math.sin(a)*Math.cos(a*.37);if(this.following){const n=_t-this.follow.span/2,l=zt(e.player,s),c=this.follow.span/2-oa(l);r=Math.max(-n,l-c,Math.min(n,l+c,this.follow.x+r))}this.place(r,i*Math.sin(a*1.31+1.7),this.punch),this.following&&this.measure()}place(t,e,s){const i=this.distance-s;this.camera.position.set(t,this.centerY+e+Math.sin(Se)*i,Math.cos(Se)*i),this.camera.rotation.x!==-Se&&(this.camera.rotation.x=-Se),this.camera.updateMatrixWorld()}project(t,e,s,i,a={x:0,y:0}){return this.probe.set(t,e,0).project(this.camera),a.x=(this.probe.x*.5+.5)*s+this.offsetX,a.y=(.5-this.probe.y*.5)*i+this.offsetY,a}lift(t,e,s,i){const a=this.camera.position,r=s/a.z;return i.set(t+(a.x-t)*r,e+(a.y-e)*r,s)}}const S={glow:0,drop:1,ring:2,shred:3,star:4,paper:5,puff:6,streak:7,flame:8,waterEdge:9,water:10,bolt:11,tear:12,neck:13},Pn=`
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
  }`,Cn=`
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
  }`,Mi=new Map;function Si(o){let t=Mi.get(o);return t||Mi.set(o,t=[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255]),t}const Ct=17,[Je,ts,Ti,es,Te,Ei,Ai,Xt,ss,Li,is,as,Pi,Ci,os,zi,Bi]=Array.from({length:Ct},(o,t)=>t),Yt=240;class Ii{constructor(t,e,s=900,i=12){this.cam=e,this.cap=s,this.data=new Float32Array(s*Ct),this.tone=new Float32Array(s*4),this.place=new Float32Array((s+Yt)*4),this.look=new Float32Array((s+Yt)*4),this.color=new Float32Array((s+Yt)*4),this.times=new Float32Array((s+Yt)*2);const a=new Be(2,2);this.geometry.index=a.index,this.geometry.setAttribute("position",a.getAttribute("position"));const r=(n,l,c)=>{const h=new Ts(l,c).setUsage(ze);this.geometry.setAttribute(n,h),this.uploads.push({attr:h,range:{start:0,count:0}})};r("iPlace",this.place,4),r("iLook",this.look,4),r("iColor",this.color,4),r("iTime",this.times,2),this.mesh=new vt(this.geometry,new ie({vertexShader:Pn,fragmentShader:Cn,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Vi,blendSrc:$i,blendDst:Wi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i,t.add(this.mesh)}cap;data;tone;count=0;drawn=0;place;look;color;times;mesh;geometry=new te;uploads=[];uniforms={uTime:{value:0}};at=new Y;seed=.37;rand(t=0,e=1){return this.seed=(this.seed*16807.13+.137)%1,t+(e-t)*this.seed}clear(){this.count=0}add(t){if(this.count>=this.cap)return;const e=this.count++*Ct,s=this.data;s[e+Je]=t.x,s[e+ts]=t.y,s[e+Ti]=t.z??1.05,s[e+es]=t.vx??0,s[e+Te]=t.vy??0,s[e+Ei]=t.size,s[e+Ai]=t.grow??1,s[e+Xt]=-(t.delay??0),s[e+ss]=t.life,s[e+Li]=t.gravity??0,s[e+is]=t.drag??0,s[e+as]=t.turn??0,s[e+Pi]=t.spin??0,s[e+Ci]=t.stretch??1,s[e+os]=t.shape,s[e+zi]=this.rand(),s[e+Bi]=t.alpha??1;const i=Si(t.color),a=(this.count-1)*4;this.tone[a]=i[0],this.tone[a+1]=i[1],this.tone[a+2]=i[2],this.tone[a+3]=t.light??0}begin(t,e){this.uniforms.uTime.value=e,this.drawn=0;const s=this.data;for(let i=0;i<this.count;i++){const a=i*Ct;if(s[a+Xt]+=t,s[a+Xt]>=s[a+ss]){this.count--;const h=this.count*Ct;for(let d=0;d<Ct;d++)s[a+d]=s[h+d];for(let d=0;d<4;d++)this.tone[i*4+d]=this.tone[this.count*4+d];i--;continue}if(s[a+Xt]<0)continue;if(s[a+Te]-=s[a+Li]*t,s[a+is]>0){const h=Math.exp(-s[a+is]*t);s[a+es]*=h,s[a+Te]*=h}s[a+Je]+=s[a+es]*t,s[a+ts]+=s[a+Te]*t,s[a+as]+=s[a+Pi]*t;const r=s[a+Xt]/s[a+ss],n=1-(1-r)*(1-r),l=s[a+os]===S.streak?1:Math.min(1,(1-r)*3.2),c=i*4;this.put(s[a+Je],s[a+ts],s[a+Ti],s[a+Ei]*(1+(s[a+Ai]-1)*n),s[a+as],s[a+Ci],s[a+os],s[a+zi],this.tone[c],this.tone[c+1],this.tone[c+2],s[a+Bi]*l,r,this.tone[c+3])}}draw(t,e,s,i,a,r,n,l=0,c=1,h=0,d=0,p=0){const f=Si(r);this.put(e,s,i,a,l,c,t,h,f[0],f[1],f[2],n,d,p)}end(){if(this.geometry.instanceCount=this.drawn,this.mesh.visible=this.drawn>0,!!this.drawn)for(const{attr:t,range:e}of this.uploads)e.count=this.drawn*t.itemSize,t.clearUpdateRanges(),t.updateRanges.push(e),t.needsUpdate=!0}put(t,e,s,i,a,r,n,l,c,h,d,p,f,m){if(this.drawn>=this.cap+Yt)return;this.cam.lift(t,e,s,this.at);const u=this.drawn*4;this.place[u]=this.at.x,this.place[u+1]=this.at.y,this.place[u+2]=this.at.z,this.place[u+3]=i,this.look[u]=a,this.look[u+1]=r,this.look[u+2]=n,this.look[u+3]=l,this.color[u]=c,this.color[u+1]=h,this.color[u+2]=d,this.color[u+3]=p,this.times[this.drawn*2]=f,this.times[this.drawn*2+1]=m,this.drawn++}}const Ri=[16757724,12054783,16773800,13220095,11993048],Ee=[16743790,16764762,6277106,8378010,16095940],ns={normal:16777215,water:5093119,lightning:16769098,fire:16742958},zn=[1,.5,.18],Bn=46,et=Math.PI*2;class In{constructor(t,e,s,i,a,r,n,l){this.sparks=t,this.back=e,this.lights=s,this.cam=i,this.actors=a,this.baron=r,this.bubbles=n,this.room=l;for(let c=0;c<Bn;c++)this.motes.push({x:0,y:0,vx:0,vy:0,age:9,life:0,paper:c<9?Ee[c%Ee.length]:0,seed:c*.618%1})}motes=[];wind={x:0,y:0};windLine={x:0,y:0,z:.2,size:.34,stretch:2.2,life:.75,shape:S.streak,color:16777215,alpha:.5};step={x:0,y:0,size:0,grow:1.8,life:0,drag:5,shape:S.puff,color:16774886,alpha:.85,z:.75};spray={x:0,y:0,size:0,life:.4,gravity:14,shape:S.drop,color:11068159};trail={x:0,y:0,size:0,grow:.3,life:.45,shape:S.drop,color:8844684,alpha:.85};rain={x:0,y:0,vy:-5,size:.06,stretch:.5,life:.4,shape:S.drop,color:8369384};smoke={x:0,y:0,size:0,grow:1.7,life:0,drag:4,shape:S.puff,color:0};coal={x:0,y:0,size:0,grow:.3,life:0,shape:S.star,color:0,light:.4};flasks=new Array(13);flaskCount=0;splash={x:0,y:0,size:.24,grow:2.2,life:.28,shape:S.ring,color:4771400};spill={x:0,y:0,size:0,grow:.15,life:.36,gravity:16,shape:S.drop,color:0};fanTick=0;stepTick=0;fireTick=0;clear(){this.flaskCount=0,this.stepTick=this.fanTick=this.fireTick=0,this.sparks.clear(),this.back.clear(),this.lights.clear()}on(t,e){const s=this.sparks,{x:i,y:a}=t;switch(t.type){case"jump":this.actors.heroSquash(4.6),this.dust(i,a,5,1.6);break;case"land":this.actors.heroSquash(-Math.min(6.5,(t.value??8)*.45)),this.dust(i,a,6,2.6);break;case"blow":for(let r=0;r<4;r++)s.add({x:i-e.player.facing*.08,y:a+.24,vx:e.player.facing*s.rand(3,7),vy:s.rand(-2.4,-.4),size:s.rand(.04,.09),life:s.rand(.2,.4),drag:4,shape:S.drop,color:15137791,alpha:.9});break;case"trap":this.bubbles.poke(t.id,9),s.add({x:i,y:a,size:.6,grow:1.9,life:.3,shape:S.ring,color:16777215,alpha:.9}),this.starBurst(i,a,6,16774848,4.5,.15),this.lights.flash(i,a,1.6,[.7,.95,1],{power:1.2,radius:2.6,life:.25});break;case"bounce":this.bubbles.poke(t.id,-12),this.actors.heroSquash(6),s.add({x:i,y:a+.45,size:.45,grow:2.2,life:.26,stretch:1.8,shape:S.ring,color:16777215,alpha:.75});break;case"pop":this.pop(t);break;case"escape":for(let r=0;r<8;r++)this.puff(i,a,s.rand(0,et),s.rand(2,4),16763325,.2);s.add({x:i,y:a,size:.7,grow:1.6,life:.25,shape:S.tear,color:16777215}),this.cam.shake(.3);break;case"block":this.starBurst(i,a,8,16777215,5,.16),s.add({x:i,y:a,size:.5,grow:1.8,life:.22,shape:S.tear,color:16777215});break;case"water":this.element(i,a,"water");for(let r=0;r<18;r++){const n=s.rand(0,et);s.add({x:i,y:a,vx:Math.cos(n)*s.rand(2,7),vy:Math.sin(n)*s.rand(2,6)+2,size:s.rand(.07,.17),life:s.rand(.4,.8),gravity:18,shape:S.drop,color:5815798})}break;case"lightning":this.element(i,a,"lightning");for(let r=0;r<2;r++)s.add({x:0,y:a,size:.72,stretch:rt/2/.72,life:.42+r*.08,delay:r*.05,shape:S.bolt,color:16765471,light:.35,z:1.5});for(let r=0;r<16;r++)s.add({x:s.rand(-7.6,7.6),y:a+s.rand(-.3,.3),vx:s.rand(-2,2),vy:s.rand(-4,5),size:s.rand(.1,.2),grow:.2,life:s.rand(.25,.55),delay:s.rand(0,.15),gravity:9,spin:6,shape:S.star,color:16768845});for(const r of[-6,-2,2,6])this.lights.flash(r,a,1.8,[1,.9,.45],{power:1.3,radius:4.5,life:.4,delay:Math.abs(r-i)*.012});this.cam.shake(.6),this.cam.kick(.5);break;case"fire":this.element(i,a,"fire");for(let r=0;r<12;r++)this.ember(i+s.rand(-.4,.4),a+s.rand(-.4,.4),4);break;case"kill":this.starBurst(i,a,9,16773280,6,.2);for(let r=0;r<6;r++)this.puff(i,a,s.rand(0,et),s.rand(1.5,3.5),16777215,.24);this.lights.flash(i,a,1.6,[1,.9,.7],{power:1.8,radius:3,life:.25});break;case"windup":this.actors.squash(t.id,-3);break;case"shoot":s.add({x:i,y:a,size:.22,grow:2,life:.18,shape:S.ring,color:16773584});break;case"loot":{const r=t.loot==="gem"?[16736122,5618175,6283402,16763197,12614655,16751932][t.variant??0]:16769658;this.starBurst(i,a,7,r,4,.16),s.add({x:i,y:a,size:.35,grow:2.2,life:.28,shape:S.ring,color:r,alpha:.9});break}case"extend":this.confetti(i,a,46,11),this.lights.flash(i,a,2,[1,.85,.4],{power:3,radius:7,life:.7}),this.cam.kick(.8);break;case"hurry":this.cam.shake(.5);break;case"boss_aim":case"boss_dash":s.add({x:i,y:a,size:1.1,grow:.25,life:.42,shape:S.ring,color:t.type==="boss_dash"?16734794:8257418,z:2.6});break;case"boss_shot":this.baron.threw();for(let r=0;r<7;r++)this.puff(i,a,s.rand(0,et),s.rand(1,3),13238210,.2);break;case"boss_hit":this.baron.struck(),this.starBurst(i,a,16,16770666,9,.26);for(let r=0;r<10;r++)this.puff(i,a,s.rand(0,et),s.rand(2,5),16052458,.34);this.lights.flash(i,a,3,[1,.9,.5],{power:4,radius:5,life:.35}),this.cam.shake(.65),this.cam.kick(.6);break;case"boss_phase":this.baron.phaseChanged();for(let r=0;r<16;r++)this.puff(i,a,s.rand(0,et),s.rand(3,7),16777215,.4);this.cam.shake(.7);break;case"boss_defeat":for(let r=0;r<6;r++){const n=s.rand(-1.6,1.6),l=s.rand(-1.4,1.4);s.add({x:i+n,y:a+l,size:.9,grow:2.4,life:.4,delay:r*.16,shape:S.ring,color:16774084,z:2.6});for(let c=0;c<6;c++)s.add({x:i+n,y:a+l,vx:s.rand(-5,5),vy:s.rand(-3,6),size:s.rand(.3,.55),grow:1.5,life:s.rand(.5,.9),delay:r*.16,drag:3,shape:S.puff,color:c%2?16777215:16767392,z:2.5});this.lights.flash(i+n,a+l,3,[1,.8,.45],{power:4,radius:6,life:.4,delay:r*.16})}this.confetti(i,a,80,13),this.cam.shake(1),this.cam.kick(1.2);break;case"player_hurt":this.actors.heroSquash(-7),this.starBurst(i,a+.4,9,16773242,6,.24),s.add({x:i,y:a,size:.6,grow:2.4,life:.3,shape:S.ring,color:16747386}),this.cam.shake(.75);break;case"stage_clear":this.confetti(-5,5,30,6),this.confetti(5,5,30,6);break}}pop(t){const e=this.sparks,{x:s,y:i}=t,a=t.order??0,r=Math.min(1,a/7),n=(t.combo??0)>0,l=n?g.trapR:g.bubbleR;e.add({x:s,y:i,size:l*1.02,grow:1.5+r*.35,life:.22,shape:S.tear,color:16777215}),((t.total??1)>1||n)&&e.add({x:s,y:i,size:l*.8,grow:2.1+r,life:.3,shape:S.ring,color:r>.4?16773288:16777215,alpha:.8});const c=n?9:5;for(let h=0;h<c;h++){const d=(h+e.rand())/c*et,p=e.rand(2.4,4.6)*(1+r*.5);e.add({x:s+Math.cos(d)*l*.9,y:i+Math.sin(d)*l*.9,vx:Math.cos(d)*p,vy:Math.sin(d)*p,size:e.rand(.12,.26),life:e.rand(.26,.5),drag:3.5,gravity:4,turn:d+Math.PI/2,spin:e.rand(-5,5),shape:S.shred,color:Ri[h%Ri.length],alpha:.95})}for(let h=0;h<(n?12:6);h++){const d=e.rand(0,et),p=e.rand(3,8);e.add({x:s+Math.cos(d)*l*.8,y:i+Math.sin(d)*l*.8,vx:Math.cos(d)*p,vy:Math.sin(d)*p+1,size:e.rand(.035,.085),life:e.rand(.3,.6),gravity:15,drag:1.2,shape:S.drop,color:ns[t.elem??"normal"]===16777215?14087423:ns[t.elem??"normal"]})}n&&(this.starBurst(s,i,6+Math.round(r*6),[16777215,16773792,16765527,16754237,16743818][Math.min(4,(t.combo??1)-1)],6+r*4,.18+r*.1),this.lights.flash(s,i,1.8,[1,.92-r*.15,.8-r*.4],{power:1.8+r*1.6,radius:3.4,life:.28}),(t.combo??0)>=3&&this.confetti(s,i,7,8),this.cam.shake(.22+Math.min(.5,(t.combo??0)*.1)),this.cam.kick(.12+(t.combo??0)*.1))}element(t,e,s){const i=ns[s];this.sparks.add({x:t,y:e,size:.7,grow:2.8,life:.32,shape:S.ring,color:i}),this.sparks.add({x:t,y:e,size:1.5,grow:1.4,life:.24,shape:S.glow,color:i,alpha:.45,light:.4}),this.lights.flash(t,e,1.8,[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],{power:1.3,radius:4.5,life:.4}),this.cam.shake(.4)}dust(t,e,s,i){const a=this.sparks;for(let r=0;r<s;r++){const n=r%2?1:-1,l=this.step;l.x=t+n*.15,l.y=e+.08,l.vx=n*a.rand(.5,1)*i,l.vy=a.rand(.3,1.1),l.size=a.rand(.09,.16),l.life=a.rand(.25,.42),a.add(l)}}puff(t,e,s,i,a,r){const n=this.sparks,l=this.smoke;l.x=t,l.y=e,l.vx=Math.cos(s)*i,l.vy=Math.sin(s)*i,l.size=r*n.rand(.7,1.2),l.life=n.rand(.35,.6),l.color=a,n.add(l)}starBurst(t,e,s,i,a,r){const n=this.sparks,l=n.rand(0,et);for(let c=0;c<s;c++){const h=l+c/s*et,d=a*n.rand(.6,1.1);n.add({x:t,y:e,vx:Math.cos(h)*d,vy:Math.sin(h)*d,size:r*n.rand(.7,1.25),grow:.2,life:n.rand(.3,.55),drag:4,spin:n.rand(-7,7),shape:S.star,color:i,light:.25})}}ember(t,e,s){const i=this.sparks,a=this.coal;a.x=t,a.y=e,a.vx=i.rand(-1,1)*s*.4,a.vy=i.rand(.4,1)*s,a.size=i.rand(.05,.11),a.life=i.rand(.35,.7),a.color=i.rand()<.5?16757053:16742958,i.add(a)}confetti(t,e,s,i){const a=this.sparks;for(let r=0;r<s;r++){const n=a.rand(.15,.85)*Math.PI,l=i*a.rand(.3,1);a.add({x:t,y:e,vx:Math.cos(n)*l,vy:Math.sin(n)*l,size:a.rand(.07,.13),stretch:1.6,life:a.rand(1,1.9),gravity:9,drag:2,turn:a.rand(0,et),spin:a.rand(-6,6),shape:S.paper,color:Ee[r%Ee.length]})}}flaskImpacts(t){const e=this.sparks;for(let s=0;s<this.flaskCount;s++){const i=this.flasks[s];if(i.alive||!t.boss?.alive)continue;const a=i.y<=P+.25,r=Math.abs(i.x)>rt/2-.2,n=i.x,l=a?P+.04:i.y,c=this.splash;c.x=n,c.y=l,c.turn=r?Math.PI/2:0,c.stretch=a||r?2.1:1,e.add(c);for(let h=0;h<8;h++){const d=this.spill;d.x=n+(r?0:e.rand(-.17,.17)),d.y=l+(a?0:e.rand(-.17,.17)),d.vx=r?-Math.sign(n)*e.rand(1,4):e.rand(-3.5,3.5),d.vy=a?e.rand(1.8,5.5):e.rand(-2.5,4),d.color=h%3?7396421:15400856,d.size=e.rand(.075,.16),e.add(d)}}this.flaskCount=0}breath(t,e){const s=this.actors.mouth;for(const i of t.bubbles){if(!i.alive||i.phase!=="blow")continue;const a=(1-e)/60,r=Math.max(0,i.age-a);if(r>=.064)continue;const n=i.px+(i.x-i.px)*e-s.x,l=i.py+(i.y-i.py)*e-s.y,c=Math.hypot(n,l),h=Math.max(.22,i.r-3*a),d=c-h*.78;if(d<=0||c>1.45)continue;const p=Math.max(0,(r-.03)/.034),f=d*.5,m=.14*(1-.42*p);this.sparks.draw(S.neck,s.x+n*f/c,s.y+l*f/c,1.8,m,12840447,1-p,Math.atan2(l,n),f/m)}}frame(t,e,s,i,a){const r=this.sparks;this.flaskCount&&this.flaskImpacts(t),t.player.blowAnim>0&&!t.player.hurt&&this.breath(t,s);const n=1-Math.exp(-i*2.5);for(const p of this.motes)this.mote(p,e,i,n);for(const p of t.stage.wind.gather){this.back.draw(S.glow,p.x,p.y,-.9,1.5+.12*Math.sin(a*1.7),16774863,.34,0,1,0,0,.35);for(let f=0;f<12;f++){const m=(a*.22+f/12)%1,u=.3+2.1*(1-m)*(1-m*.4),x=f*2.399+a*.5+m*3.2;this.back.draw(S.star,p.x+Math.cos(x)*u,p.y+Math.sin(x)*u*.72,-.9,.055+.055*Math.sin(m*Math.PI),16776688,Math.sin(m*Math.PI)*.9,x,1,0,0,.4)}}if(this.fanTick-=i,this.fanTick<=0){this.fanTick+=.16;for(const p of this.room.fanList){const f=this.windLine;f.x=p.x+r.rand(-.35,.35)+p.dx*.6,f.y=p.y+r.rand(-.3,.3)+p.dy*.5,f.vx=p.dx*(2+p.power*1.6),f.vy=p.dy*(2+p.power*1.6),f.turn=Math.atan2(p.dy,p.dx),this.back.add(f)}}const l=t.player;l.onGround&&Math.abs(l.vx)>4&&(this.stepTick-=i*Math.abs(l.vx)),l.onGround&&Math.abs(l.vx)>4&&this.stepTick<=0&&(this.stepTick+=1.83,this.dust(l.px+(l.x-l.px)*s-l.facing*.2,l.py+(l.y-l.py)*s-g.playerHalfH,2,.8));for(const p of t.hazards)p.kind!=="water"||!p.alive||p.age<0||r.draw(S.waterEdge,p.px+(p.x-p.px)*s,p.py+(p.y-p.py)*s+.14,1,this.waterSize(p.age,p.life),2056094,.9,0,1.12,p.id*.37);for(const p of t.hazards){if(!p.alive||p.age<0)continue;const f=p.px+(p.x-p.px)*s,m=p.py+(p.y-p.py)*s;if(p.kind==="water"){if(r.draw(S.water,f,m+.14,1.01,this.waterSize(p.age,p.life),4172272,.95,0,1.12,p.id*.37),r.rand()<i*14){const u=this.spray;u.x=f,u.y=m+.3,u.vx=p.vx*.3+r.rand(-1,1),u.vy=r.rand(1,3.4),u.size=r.rand(.05,.1),r.add(u)}}else if(p.kind==="fire"){const u=p.grounded?Math.min(1,p.age*6)*Math.min(1,p.life*2.2):.8,x=(.52+.1*Math.sin(a*13+p.id*2.1))*u;r.draw(S.flame,f,m-.22+x,.7+p.id%3*.08,x,16742958,1,0,.92,p.id*.31%1)}else if(p.kind==="flask"&&(this.flaskCount<this.flasks.length&&(this.flasks[this.flaskCount++]=p),r.draw(S.glow,f,m,1,.85,7208826,.5,0,1,0,0,.5),r.rand()<i*24)){const u=this.trail;u.x=f,u.y=m,u.vx=r.rand(-.5,.5),u.vy=r.rand(-.5,.5),u.size=r.rand(.07,.14),r.add(u)}}if(this.fireTick-=i,this.fireTick<=0){this.fireTick+=.07;let p=0;for(const f of t.hazards)f.kind==="fire"&&f.alive&&(r.rand()<.35&&this.ember(f.x,f.y,2.4),p++);p>24&&(this.fireTick+=.05)}let c=0;for(const p of t.hazards)p.kind==="fire"&&p.alive&&c++%3===0&&this.lights.hold(p.x,p.y+.3,1.2,zn,.9+.2*Math.sin(a*17+p.id),2.4);const h=t.boss;if(h?.alive&&(h.mode==="aim"||h.mode==="dash_warn")){const p=h.mode==="dash_warn",f=h.px+(h.x-h.px)*s+(p?0:h.facing*1.7),m=h.py+(h.y-h.py)*s-(p?0:.1),u=Math.max(0,h.modeTime-(1-s)/60),x=h.mode==="aim"?5232996:16734794;for(let b=0;b<9;b++){const v=(p?1.55:.6)+b*.75+u*3%.75;r.draw(S.drop,f+h.aimX*v,m+h.aimY*v,1.6,.13*(1-b*.07),x,Math.min(1,u*6)*(1-b*.08))}}h&&!h.alive&&h.y>-7&&r.rand()<i*22&&this.puff(h.x+r.rand(-.8,.8),h.y+.8,Math.PI/2,2,7169392,.4);const d=t.cloud;d.active&&r.rand()<i*10&&(this.rain.x=d.px+(d.x-d.px)*s+r.rand(-.6,.6),this.rain.y=d.py+(d.y-d.py)*s-.4,r.add(this.rain))}waterSize(t,e){return .4*Math.min(1,t*7)*Math.min(1,e*4)}mote(t,e,s,i){const a=this.sparks;if(t.age+=s,t.age>=t.life){const l=t.life===0;t.x=a.rand(-7.8,7.8),t.y=a.rand(P,fo/2-1),t.life=a.rand(3.5,7),t.age=l?a.rand(0,t.life):0,t.vx=t.vy=0}Ps(e,t.x,t.y,this.wind),t.vx+=(this.wind.x*1.15-t.vx)*i,t.vy+=(this.wind.y*1.15+Math.sin(t.age*2.3+t.seed*9)*.25-t.vy)*i,t.x+=t.vx*s,t.y+=t.vy*s;const r=t.age/t.life,n=Math.min(1,Math.min(r*6,(1-r)*6));t.paper?this.back.draw(S.paper,t.x,t.y,-.9,.085,t.paper,.85*n,t.age*1.4+t.seed*6,1.9,t.seed):this.back.draw(S.glow,t.x,t.y,-.9,.06+t.seed*.05,16776166,.85*n,0,1,0,0,.3)}}const nt=1/40,At=-.42,_i=-2.6,rs=-1.1,ks=.5,ji=P+ks,Ms=P+.75,Rn=.185,_n=`${Zi}${He}
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    projectShadow(world, vec3(0.0, 0.0, 1.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,jn=`${Ji}${He}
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
      for (int i = 0; i < ${N.lite?8:16}; i++) {
        float k = (float(i) + 0.5) / ${N.lite?"8.0":"16.0"};
        float a = float(i) * 2.39996 + turn;
        sum += step(c.z, unpackRGBAToDepth(textureLod(directionalShadowMap[0], c.xy + vec2(cos(a), sin(a)) * sqrt(k) * 0.021, 0.0)));
      }
      return sum / ${N.lite?"8.0":"16.0"};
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
    // The painted floor keeps its own light. Skip all eight shadow reads there.
    float blend = smoothstep(${(Ms-.9).toFixed(2)}, ${(Ms+.6).toFixed(2)}, vWorld.y);
    float shade = blend > 0.0 ? mix(1.0, farShadow(), blend) : 1.0;
    c *= mix(vec3(0.80, 0.82, 0.90), vec3(1.0), shade);
    c += c * vPoolLight() * 0.35;
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`.replace("vPoolLight()","poolLight(vWorld, vec3(0.0, 0.0, 1.0))"),Hn={wood:{top:10275306,bottom:14723176,haze:15266554},mint:{top:12180678,bottom:14922362,haze:15661040},candy:{top:15909060,bottom:15118974,haze:16642286},boss:{top:11117270,bottom:14260842,haze:15788278}};class On{wall;wallUniforms;pieces=new Map;fanHead;fanBase;fans=[];front=[];pose={};constructor(t,e,s,i,a,r){this.wallUniforms={uPicture:{value:a},uFrame:{value:new Ss},uTop:{value:new Zt},uBottom:{value:new Zt},uHaze:{value:new Zt}},this.wall=new vt(new Be(90,90),ta({uniforms:this.wallUniforms,vertexShader:_n,fragmentShader:jn})),this.wall.position.z=_i,this.wall.receiveShadow=!0,this.wall.renderOrder=-10,t.add(this.wall);for(const l of["wood","mint","candy"])for(const[c,h]of[["l",10],["m",80],["r",10],["bracket",24],["floor_l",3],["floor_m",40],["floor_r",3],["post",2]]){const d=`${l}_${c}`;this.pieces.set(d,new It(t,e.get(`stage.${d}`),s,{cap:h,outline:i,shadow:c!=="post"}))}this.fanHead=new It(t,e.get("stage.fan"),s,{cap:6,outline:i}),this.fanBase=new It(t,e.get("stage.fan_base"),s,{cap:6,outline:i});const n=(l,c,h)=>{const d=l.image,p=new vt(new Be(c,c*d.height/d.width),new La({map:l,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return p.renderOrder=h,t.add(p),this.front.push(p),p};n(r[0],3.5,30).scale.x=-1,n(r[0],3.5,30),n(r[1],3.5,31),n(r[2],3.5,31),this.front[0].material.side=Aa,this.front[0].material.forceSinglePass=!0}build(t,e,s){const i=t.boss?"boss":t.theme,a=Hn[i];this.wallUniforms.uPicture.value=s,this.wallUniforms.uTop.value.set(a.top),this.wallUniforms.uBottom.value.set(a.bottom),this.wallUniforms.uHaze.value.set(a.haze);for(const n of this.pieces.values())n.begin();const r=(n,l,c,h,d,p,f,m,u)=>{const x=nt,b=w=>this.pieces.get(`${t.theme}_${n}${w}`),v=l+(p?m:0),k=c-(f?m:0);p&&b("l").add(v,h-u,d,0,{scale:x}),f&&b("r").add(k,h-u,d,0,{scale:x});const y=Math.max(1,Math.round(k-v)),M=(k-v)/y;for(let w=0;w<y;w++)b("m").add(v+M*(w+.5),h-u,d,0,{scale:x,sx:x*M*1.002,sy:x})};for(const n of t.shelves){r("",n.x-n.w/2,n.x+n.w/2,n.y,At,!0,!0,.4,.5);const l=Math.min(n.w*.3,n.w/2-.75);for(const c of[-1,1])this.pieces.get(`${t.theme}_bracket`).add(n.x+c*l,n.y-.5,At,0,{scale:nt})}t.wrapVertical?(r("floor_",-8.4,-Ie,P,At,!1,!0,.5,1),r("floor_",Ie,8.4,P,At,!0,!1,.5,1)):r("floor_",-8.4,8.4,P,At,!1,!1,0,1);for(const n of[-1,1])this.pieces.get(`${t.theme}_post`).add(n*8.32,P-.2,At-.1,0,{scale:nt,sx:nt*.72,sy:nt});this.placeFans(t,e);for(const n of this.pieces.values())n.end()}placeFans(t,e){this.fans.length=0;const s={x:0,y:0},i=(a,r)=>t.shelves.some(n=>Math.abs(n.x-a)<n.w/2+.7&&n.y>r-.9&&n.y<r+1.5);this.fanBase.begin();for(const a of[-1,1]){let r=0;for(const n of[1.3,.4,2.2,-1.2,3.2])!r&&!i(a*7.1,n)&&(r=n);for(const n of r?[ji,r]:[ji]){const l=a*(n===r?7.55:7.3);Ps(e,l,n,s);const c=Math.hypot(s.x,s.y);if(c<.35)continue;const h=s.x/c,d=s.y/c,f=h>0||h===0&&a<0?.42:Math.PI-.42;this.fans.push({x:l,y:n,dx:h,dy:d,power:c,angle:f,tilt:Math.max(-.6,Math.min(1.1,Math.atan2(d,Math.abs(h))))}),this.fanBase.add(l,n-ks,rs,f,{scale:nt}),n===r&&this.pieces.get(`${t.theme}_bracket`).add(l+a*.12,n-ks,rs,0,{scale:nt,sx:nt*2.2,sy:nt*.8})}}this.fanBase.end()}update(t,e){const s=this.fanHead;s.begin();for(const y of this.fans){const M=this.pose;M.scale=nt,M.tilt=y.tilt,M.spin=t*(5+y.power*6),s.add(y.x,y.y,rs,y.angle,M)}s.end(),this.wall.renderOrder=e.following?1:-10;const i=1-_i/e.camera.position.z,a=e.following?e.rail?Math.max(32,19*e.rect.width/(e.rect.width-2*e.rail)):25.4:Math.max(25.4,e.viewW*i*1.03),r=a/1.5;this.wallUniforms.uFrame.value.set(-a/2,Ms-r*Rn,a,r);const n=e.viewW/2,l=e.centerY-e.viewH/2,c=e.centerY+e.viewH/2,h=e.following?e.camera.position.x:0,d=n-8.5,p=Math.sin(t*.8)*.05,[f,m,u,x]=this.front,b=f.geometry.parameters.height;if(f.visible=m.visible=d>1.6&&!e.following,f.scale.y=m.scale.y=1.02,f.position.set(-n+.62+p,c-b*.5+.2,.9),m.position.set(n-.62+p,c-b*.5+.2,.9),e.following){u.visible=x.visible=!e.rail;const y=Math.max(.6,Math.min(1.45,(P-l-1.05)/2.4)),M=Math.min(l+.85*y,P-1.7*y-1.05);u.scale.setScalar(y),x.scale.setScalar(y),u.position.set(h-n+y,M,.9),x.position.set(h+n-y,M-.2,.9);return}const v=e.viewH>17;u.visible=x.visible=d>1.6||v;const k=v?1.6:1;if(u.scale.setScalar(k),x.scale.setScalar(k),v){const y=Math.min(l+5.7,P-3.9);u.position.set(-n+2,y,.9),x.position.set(n-1.9,y-.3,.9)}else u.position.set(-n+1.05,l+1.15,.9),x.position.set(n-1,l+.95,.9)}get fanList(){return this.fans}}async function Hi(o,t,e,s){const i=new Set;for(const c of s){const h=c.material;if(!i.has(h)){if(i.add(h),await st(),o.getContext().isContextLost())return;o.compile(c,e,t)}}const a=s.map(c=>c.visible),r=s.map(c=>c instanceof Jt?c.count:c.geometry instanceof te?c.geometry.instanceCount:0);for(const c of s)c.visible=!1;const n=o.getViewport(new Ss),l=s.length;for(let c=0;c<l&&(await st(),!o.getContext().isContextLost());c+=10){const h=s.slice(c,c+10);for(const d of h)d.visible=!0,d instanceof Jt&&(d.count=1),d.geometry instanceof te&&(d.geometry.instanceCount=1);o.setViewport(0,0,4,4),o.render(t,e),o.setViewport(n);for(const d of h)d.visible=!1}s.forEach((c,h)=>{c.visible=a[h],c instanceof Jt&&(c.count=r[h]),c.geometry instanceof te&&(c.geometry.instanceCount=r[h])})}async function Gn(o,t,e,s){const i=new Yi,a=new Xi(14,1,1,5e3),r=new vt(t.get("hero.show"),e),n=new vt(r.geometry,s);i.add(r,n);const l=o.shadowMap.enabled,c=s.uniforms.uInkWidth.value;o.shadowMap.enabled=!1,o.compile(i,a),o.shadowMap.enabled=l,await st();const h=document.createElement("canvas");h.width=784,h.height=112,o.setDrawingBufferSize(h.width,h.height,1),o.shadowMap.enabled=!1,o.autoClear=!1,o.setClearColor(0,0),o.clear();for(let f=0;f<7;f++){const m=t.get(f?`loot.letter_${f-1}`:"hero.show"),u=f?Math.PI/2-.3:.75,x=f?112:96;m.computeBoundingBox();const b=m.boundingBox,v=b.getCenter(new Y),k=Math.max(b.max.y-b.min.y,(b.max.z-b.min.z)*.95,(b.max.x-b.min.x)*.75)*1.12;r.geometry=n.geometry=m,r.rotation.y=n.rotation.y=-u,r.position.set(-v.x*Math.cos(u)+v.z*Math.sin(u),-v.y,0),n.position.copy(r.position),a.position.set(0,k*.35,k/2/Math.tan(7*Math.PI/180)),a.lookAt(0,0,0),s.uniforms.uInkWidth.value=k*.018,o.setViewport(f*112,0,x,x),o.render(i,a)}o.autoClear=!0,o.shadowMap.enabled=l,s.uniforms.uInkWidth.value=c,h.getContext("2d").drawImage(o.domElement,0,0);const d=document.createElement("canvas"),p=[];for(let f=0;f<7;f++){const m=f?112:96;d.width=d.height=m,d.getContext("2d").drawImage(h,-f*112,m-112),p.push(d.toDataURL())}return p}const Oi=[-.42,.95,.95];class Un{constructor(t){this.mount=t,this.gl=new Pa({antialias:!0,alpha:!0,powerPreference:"high-performance"}),Fs(this.gl),this.gl.domElement.style.cssText="display:block;width:100%;height:100%",t.appendChild(this.gl.domElement),Va({sun:16773330,sunPower:1.18,sky:13952255,skyPower:.62,bounce:14728084,bouncePower:.46,dir:Oi,mirror:[11898218,16774372,10274542]});const e=this.sun;e.castShadow=!0,e.position.set(...Oi).normalize().multiplyScalar(26),e.shadow.mapSize.setScalar(N.lite?1024:2048),e.shadow.bias=-.0012,e.shadow.normalBias=.02,Object.assign(e.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:8,far:44}),this.scene.matrixAutoUpdate=!1,this.scene.add(e,e.target),this.baron=new kn(this.cam),this.back=new Ii(this.scene,this.cam,160,-5),this.bubbles=new An(this.scene,this.cam),this.sparks=new Ii(this.scene,this.cam,N.lite?420:900),this.gl.domElement.hidden=!0,this.gl.domElement.style.visibility="hidden";const s=new ResizeObserver(()=>this.resize());s.observe(t),s.observe(t.parentElement)}cam=new Ln;gl;models=Pt;plates=new Map;sun=new Ca(16777215,1);fronts=[];ready=!1;hasPilot=!1;contextVersion=0;scene=new Yi;lights=new Ya(12);actors;baron;bubbles;room;sparks;back;effects;lit=Ja();ink=to();middle={x:0,z:0};width=1;height=1;time=0;alpha=0;quality=new Mo;sample(t,e){if(!N.lite||!this.quality.sample(t,e))return;const s=Math.min(this.quality.ratio,devicePixelRatio||1);this.gl.getPixelRatio()!==s&&this.gl.setDrawingBufferSize(this.width,this.height,s)}resize(){this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight),this.ready&&this.allocateCanvas(),this.quality.resetWindow();const t=getComputedStyle(this.mount),e=Number(t.getPropertyValue("--rail")),s=this.mount.parentElement,i=!!t.getPropertyValue("--upright"),a=(N.touch||N.lite)&&xa(this.width,this.height,e,i);this.cam.resize(s.clientWidth,s.clientHeight,e,i,a),this.cam.bleed(this.width,this.height,this.mount.offsetLeft,this.mount.offsetTop)}allocateCanvas(){const t=Math.min(N.lite?this.quality.ratio:2,devicePixelRatio||1);this.gl.setDrawingBufferSize(this.width,this.height,t)}loadWall=Object.fromEntries(Object.entries(ia).map(([t,e])=>[t,ct(async()=>{const s=await e();await st(),this.gl.initTexture(s),this.plates.set(t,s)})]));prepare=ct(async()=>{const[,,t,e]=await Promise.all([As(),this.loadWall.wood(),aa(),po()]);this.fronts=e,X.uNoise.value=t;for(const a of e)await st(),this.gl.initTexture(a);await st(),this.room=new On(this.scene,Pt,this.lit,this.ink,this.plates.get("wood"),e),await st(),this.actors=new un(this.scene,Pt,this.lit,this.ink,this.cam),this.effects=new In(this.sparks,this.back,this.lights,this.cam,this.actors,this.baron,this.bubbles,this.room);let s,i;do await st(),this.gl.getContext().isContextLost()&&await new Promise(a=>{this.gl.domElement.addEventListener("webglcontextrestored",()=>a(),{once:!0})}),i=this.contextVersion,s=await Gn(this.gl,Pt,this.lit,this.ink),await Hi(this.gl,this.scene,this.cam.camera,this.meshes());while(i!==this.contextVersion||this.gl.getContext().isContextLost());mt(),this.resize(),this.allocateCanvas();for(const a of[9,6,5,0]){const r=new Ue(a);if(this.hasAssets(r.stage)){await st(),this.populate(r),r.step(1/60,{moveX:0,left:!1,right:!1,down:!1,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!0});for(const n of r.drainEvents())n.type==="blow"&&this.effects.on(n,r);r.stageTime=1,this.draw(r,1,0)}}return mt(),s});meshes(){return this.scene.children.filter(t=>t instanceof vt)}preparePilot=ct(async()=>{await ro(),await st(),this.baron.install(this.scene,Pt,this.lit,this.ink),this.ready&&(this.baron.warm(),this.gl.render(this.scene,this.cam.camera)),this.hasPilot=!0});canPlay(t){return this.ready&&this.hasAssets(t)}hasAssets(t){return(!t.boss||this.hasPilot)&&this.plates.has(t.boss?"boss":t.theme)}async restore(){this.contextVersion++,Fs(this.gl),this.sun.shadow.map=null,this.gl.shadowMap.needsUpdate=!0,this.resize();for(const t of[...this.fronts,...this.plates.values(),X.uNoise.value])t&&(t.needsUpdate=!0,this.gl.initTexture(t));this.ready&&(await Hi(this.gl,this.scene,this.cam.camera,this.meshes()),this.gl.render(this.scene,this.cam.camera))}show(){this.ready=!0,this.gl.domElement.hidden=!1,this.gl.domElement.style.visibility=""}build(t){this.ready&&this.populate(t)}populate(t){this.cam.reset(),this.actors.clear(),this.baron.clear(),this.bubbles.clear(),this.effects.clear(),this.room.build(t.stage,t.wind,this.plates.get(t.stage.boss?"boss":t.stage.theme))}on(t,e){this.effects?.on(t,e)}frame(t,e,s){this.ready&&this.draw(t,e,s)}draw(t,e,s){e!==null&&(this.alpha=e);const i=this.alpha;this.time+=s;const a=this.time;X.uTime.value=a,this.cam.update(s,t,i),this.room.update(a,this.cam),this.actors.update(t,i,s,a),this.hasPilot&&(!this.ready&&!t.boss?this.baron.warm():this.baron.update(t,i,s,a)),this.bubbles.update(t.bubbles,i,s,a,!!t.boss),this.back.begin(s,a),this.sparks.begin(s,a),this.effects.frame(t,t.wind,i,s,a),this.back.end(),this.sparks.end(),this.lights.frame(a,this.middle),this.gl.info.reset(),this.gl.render(this.scene,this.cam.camera)}project(t,e,s){return this.cam.project(t,e,this.width,this.height,s)}stats(){const t=this.gl.info;return{calls:t.render.calls,triangles:t.render.triangles,programs:t.programs?.length??0}}}function Fn(){const o=z.sfxGain;if(!o||o.context.state!=="running"||document.hidden||z.isMuted()){xt?.silence();return}(!xt||xt.input!==o)&&(xt?.dispose(),xt=new Nn(o));const t=Math.min(1,z.sfxVol)*.38;return xt.trim=t>0?t/Math.max(t,o.gain.value):0,xt}let xt;const Dn=1.9;function qn(){const o=new Float32Array(1025);for(let t=0;t<o.length;t++){const e=t/512-1,s=Math.max(0,Math.abs(e)-.45);o[t]=s?Math.sign(e)*(.45+.3*Math.tanh(s/.3)):e}return o}class Nn{constructor(t){this.input=t;const e=this.ctx=t.context;this.out=e.createWaveShaper(),this.out.curve=qn(),this.out.connect(t),this.air=e.createBuffer(1,e.sampleRate,e.sampleRate);const s=this.air.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;const i={signal:this.listeners.signal,capture:!0};window.addEventListener("pagehide",this.silence,i),window.addEventListener("blur",this.silence,i),document.addEventListener("visibilitychange",this.silence,i),window.addEventListener("keydown",a=>{!a.repeat&&["KeyP","Escape","Backspace","KeyR","KeyU"].includes(a.code)&&this.silence()},i),window.addEventListener("click",a=>{a.target instanceof Element&&a.target.closest('.r5-modal button, [aria-label="Pause"], [aria-label="Toggle audio"], a[href]')&&this.silence()},i)}ctx;out;air;trim=1;voices=new Set;last=new Map;listeners=new AbortController;frame=0;previousPop;watch=()=>{if(this.frame=0,!!this.voices.size){if(document.hidden||z.isMuted()||this.ctx.state!=="running"||document.querySelector(".r5-modal-backdrop:not(.is-hidden) #r5-resume-btn")){this.silence();return}this.frame=requestAnimationFrame(this.watch)}};release(t){const e=this.ctx.currentTime;t.gate.gain.setTargetAtTime(0,e,7e-4),t.source.stop(e+.004),this.voices.delete(t)}silence=()=>{for(const t of this.voices)this.release(t);this.last.clear(),this.previousPop=void 0,cancelAnimationFrame(this.frame),this.frame=0};dispose(){this.silence(),this.listeners.abort(),this.out.disconnect()}begin(t,e,s,i,a){const r=this.ctx.currentTime;if(r-(this.last.get(t)??-1)<s/1e3)return;if(this.last.set(t,r),t==="boss_defeat")for(const c of this.voices)(c.key==="boss_aim"||c.key==="boss_dash")&&this.release(c);let n=r+.006;const l=this.previousPop;return l&&l.order+1<l.total&&(t==="drop"||l.total===a&&l.order+1===i)&&(n=Math.min(n+.016,Math.max(n,l.time+.045))),i!==void 0&&a!==void 0&&a>1&&(this.previousPop={order:i,total:a,time:n}),new Wn(this,n,e,t)}allocate(t){if(this.trim===0)return!1;if(this.voices.size>=30){let e;for(const s of this.voices)s.priority<(e?.priority??t.priority)&&(e=s);if(!e)return!1;this.release(e)}return this.voices.add(t),t.source.onended=()=>{this.voices.delete(t)},this.frame||(this.frame=requestAnimationFrame(this.watch)),!0}}class Wn{constructor(t,e,s,i){this.room=t,this.time=e,this.priority=s,this.key=i}shape(t,e,s,i,a,r,n,l,c,h){const d=this.room.ctx,p=d.createGain();if(!this.room.allocate({priority:this.priority,key:this.key,source:t,gate:p}))return;const f=d.createGain(),m=Math.max(d.currentTime+.003,this.time+a/1e3),u=m+i/1e3;n.setValueAtTime(l,m),l!==c&&n.exponentialRampToValueAtTime(c,m+h/1e3),f.gain.setValueAtTime(0,m),f.gain.linearRampToValueAtTime(s,m+r/1e3),f.gain.exponentialRampToValueAtTime(s*.005,u-.003),f.gain.linearRampToValueAtTime(0,u),p.gain.value=this.room.trim*Dn,e.connect(f).connect(p).connect(this.room.out),t instanceof AudioBufferSourceNode?t.start(m,Math.random()*(1-i/1e3)):t.start(m),t.stop(u+.001)}tone(t,e,s,i=0,a=3,r=t,n=e*.45,l="sine"){const c=this.room.ctx.createOscillator();c.type=l,this.shape(c,c,s,e,i,a,c.frequency,t,r,n)}air(t,e,s,i=0,a=4,r=t){const n=this.room.ctx.createBufferSource();n.buffer=this.room.air;const l=this.room.ctx.createBiquadFilter();l.type="bandpass",n.connect(l),this.shape(n,l,s,e,i,a,l.frequency,t,r,e)}wood(t,e,s,i=0){this.tone(t,e,s,i,2),this.tone(t*2.76,e*.45,s*.45,i,1.5)}}const E=o=>440*2**((o-69)/12),$n=[0,2,4,7,9],Ce=o=>E(72+$n[o%5]+12*Math.floor(o/5)),Vn=[0,2,4,5,7,9,11];function Xn(o,t){if(t<=10)return Ce(o);const e=t<=14?60:48;return E(Math.min(96,e+12*Math.floor(o/7)+Vn[o%7]))}const Yn={drop:0,land:0,blow:0,pop:2,trap:2,windup:2,hurry:2,boss_aim:2,boss_dash:2,boss_shot:2,boss_hit:2,player_hurt:3,extend:3,boss_defeat:3,game_over:4,stage_clear:4};function Kn(o,t){const e=t.order??0,s=Xn(e,t.total??e+1),i=(t.combo??0)>0,a=e===(t.total??1)-1;if(o.air(2500+s,23,i?.14:.095,0,1.5,1700),!i&&(t.total??1)===1){o.tone(s*.68,62,t.value===0?.095:.19,0,2,s,12);return}o.tone(s*.72,a?142:65,i?.28:.2,0,2,s,4),o.tone(s*2,40,.06,1,2),a&&(t.combo??0)>=3&&(o.tone(s*2,205,.088,12,15),o.tone(s/2,205,.12,6,9))}let Qn=0;function Zn(o){const t=E([64,67,64,62,64,67,69,67][Qn++%8]),e=112+Math.random()*25;o.air(950+Math.random()*350,e,.23,0,13,2150),o.tone(t*.7,e,.125,4,11,t,34)}function Jn(o,t){const e=t.variant??0;switch(t.loot){case"gem":o.tone(Ce(5+e%4),105,.16),o.tone(Ce(5+e%4)*2,48,.045);break;case"letter":o.wood(Ce(e),165,.225);break;case"sneaker":o.wood(E(67),105,.21),o.wood(E(74),125,.225,64),o.air(1450,145,.14,30,22,3100);break;case"candy":[76,81,84].forEach((s,i)=>o.tone(E(s-3),116,.2,i*54,4,E(s),10));break}}function tr(o){const t=Fn();if(!t)return;const e=o.type==="loot"?"loot-"+o.loot:o.type==="pop"?"pop-"+(o.order??0):o.type,s=t.begin(e,Yn[o.type]??1,o.type==="pop"?12:28,o.order,o.total);if(s)switch(o.type){case"jump":s.tone(E(64),146,.21,0,5,E(74),68,"triangle");break;case"land":{const i=Math.min(1,(o.value??9)/15);s.wood(238-i*55,96,.075+.115*i),s.air(720,57,.16*i);break}case"blow":Zn(s);break;case"trap":s.tone(E(72),102,.195,0,4,E(79),26),s.tone(E(79),150,.205,57,4,E(84),17),s.wood(370,52,.085,58);break;case"pop":Kn(s,o),z.vibrate(o.combo?14:6);break;case"bounce":s.tone(205,182,.26,0,4,E(79),72),s.tone(410,85,.07,0,3,E(84),57),z.vibrate(8);break;case"escape":s.air(2200,80,.175),s.wood(420,86,.175),s.wood(355,86,.16,34),s.tone(240,197,.21,46,6,E(69),49,"triangle");break;case"block":s.tone(935,81,.205,0,2,E(72),30),s.wood(615,55,.115);break;case"water":s.air(900,645,.38,0,26,390),[79,74,67].forEach((i,a)=>s.tone(E(i-5),158,.15,a*91,5,E(i),21));break;case"lightning":s.air(3750,182,.335,0,3,1100),s.tone(1820,165,.19,0,3,188,64,"triangle"),s.air(4200,84,.23,51,2),z.vibrate(30);break;case"fire":s.air(310,566,.55,0,38,1100),s.tone(115,290,.13,0,15,260,120),[0,62,185,244].forEach((i,a)=>s.air(2150-310*a,57,.16,i,2));break;case"kill":s.wood(E(67),110,.18),s.tone(E(79),140,.18,35);break;case"shoot":s.air(1950,69,.195),s.tone(745,118,.185,0,3,E(60),34);break;case"windup":[0,111,199,268].forEach((i,a)=>s.wood(E([69,72,74,76][a]),82,.21,i));break;case"drop":s.wood(E(60),48,.132,1);break;case"loot":Jn(s,o);break;case"extend":[72,76,79,84,88,91].forEach((i,a)=>s.tone(E(i),213,.215,54+a*74,4)),s.tone(E(72),264,.16,424);break;case"hurry":[74,69,74,67].forEach((i,a)=>s.tone(E(i),139,.26,a*122,5,E(i),0,"triangle")),s.air(390,480,.36,0,75,1300);break;case"boss_aim":[0,190,341,433].forEach((i,a)=>{const r=E([62,67,71,74][a]);s.tone(r,a===3?65:126,.25,i,4,r,0,"triangle")});break;case"boss_shot":s.wood(272,129,.22),s.tone(455,187,.24,0,4,145,67),s.tone(E(84),124,.115,21);break;case"boss_dash":s.tone(125,744,.17,0,594,E(67),655,"triangle"),s.air(380,815,.285,0,673,2110),s.wood(245,105,.2);break;case"boss_hit":s.wood(312,139,.215),s.tone(216,245,.26,0,4,86,70),s.air(1140,137,.25),z.vibrate(35);break;case"boss_phase":(o.value===3?[55,62,67]:[55,62]).forEach((i,a)=>s.wood(E(i),216,.23,80+122*a));break;case"boss_defeat":s.tone(355,825,.22,0,55,68,573,"triangle"),[0,123,272,481,740].forEach((i,a)=>s.wood(410-a*64,183,.184,i)),s.air(530,435,.45,730,17,230),z.vibrate([20,40,30]);break;case"player_hurt":s.tone(E(67),263,.315,0,4,109,93,"triangle"),s.air(680,163,.29),s.tone(225,145,.155,75,5,146,45),z.vibrate([25,30,40]);break;case"stage_clear":[72,76,79,84].forEach((i,a)=>s.wood(E(i),224,.24,a*93)),s.tone(E(79),332,.138,279),z.vibrate([20,40,30]);break;case"game_over":[67,65,64,60].forEach((i,a)=>s.wood(E(i),201,.232,136+a*116));break;default:o.type}}const A=new Ue(0);A.autoBubble=Q.getSettings().autoAction["aero-pop"];let at=!1,U=null,ot=null,ft=!1,jt=!1,Ae=0,Le=0;function ut(){if(!U)return;const o=++Le;if(at=!1,jt){ft=!0;return}if(!U.canPlay(A.stage)){ft=!0,lt(`Preparing room ${A.stage.id}…`);const t=[ba(),U.loadWall[A.stage.boss?"boss":A.stage.theme]()];return A.stage.boss&&t.push(U.preparePilot()),Promise.all(t).then(()=>{if(o===Le)return ut()},()=>{o===Le&&!jt&&lt("Room download failed. Check your connection.",ut)})}ft&&lt(),ft=!1,W.isPaused()?zs():W.setPaused(!0),U.build(A),A.drainEvents(),at=!0,W.setPaused(document.hidden),document.hidden&&R.showPauseModal(),z.startBgm("aero-pop"),N.lite?requestAnimationFrame(()=>{o===Le&&at&&ot?.stageCard(A)}):ot?.stageCard(A)}const R=new Oa({gameId:"aero-pop",title:"Aero Pop",eyebrow:"The windy toy room",subtitle:"Blow bubbles around the wind‑up critters. The wind gathers them. Touch one and the whole bunch pops!",accentColor:"#36b39a",stageCount:gt.length,bossStages:[9],controlsHint:"← → move · ↑ or Space jump, hold it to bounce on bubbles · J blow · P pause",autoActionLabel:"AUTO-BUBBLE",onStartStage:o=>{A.loadStage(o,{seed:(Date.now()&65535)+1}),ut()},onRetry:()=>{A.retry(),ut()},onNext:()=>{A.nextStage(),ut()},onPauseToggle:o=>{!at||o&&R.isModalOpen()||(o||hs(),!jt&&W.setPaused(o))},onAutoActionToggle:o=>{A.autoBubble=o}}),Cs=new Ra,zs=ao(Cs,R.appEl);window.addEventListener("pagehide",()=>W.setPaused(!0));Cs.mountTouchControls(R.appEl,{actionALabel:"BLOW",jumpLabel:"JUMP",accentColor:"#36b39a",layout:"platform"});function er(){const o=A.stars(),t=A.objectives;Q.recordStageClear("aero-pop",A.stageIndex,A.score,o),at=!1,R.showWinModal({title:`${A.stage.name} cleared!`,subtitle:`★ Room cleared${t.noLoss?" &nbsp; ★ No bumps":" &nbsp; ☆ Get through without a bump"}${t.chain>=t.goal?` &nbsp; ★ Chain of ${t.goal}`:` &nbsp; ☆ Pop ${t.goal} critters in one chain`}`,score:A.score,stars:o,stats:[["SCORE",A.score.toLocaleString("en-US")],["BEST CHAIN",`x${t.chain}`],["STARS","★".repeat(o)+"☆".repeat(3-o)]],hasNext:A.stageIndex<gt.length-1})}const Gi=new Map;function ga(o){tr(o),U?.on(o,A);const t=(e,s,i)=>ot?.float(o.x,o.y,e,s,i);switch(o.type){case"pop":o.combo&&t((o.value??0).toLocaleString("en-US"),["#ffffff","#fff3a6","#ffd95c","#ffb443","#ff8f7a"][Math.min(4,o.combo-1)],20+Math.min(5,o.combo)*4);{const e=o.total??1,s=o.combo||(o.order?Gi.get(e)??0:0);Gi.set(e,s),s>=3&&o.order===e-1&&(ot?.float(o.x,o.y+1.1,`CHAIN x${s}!`,"#fff",38),W.hitStop(60))}break;case"kill":t(`+${(o.value??0).toLocaleString("en-US")}`,"#ffe07a",22);break;case"loot":t(o.loot==="sneaker"?"Speed boots!":o.loot==="candy"?"Rapid bubbles!":`+${(o.value??0).toLocaleString("en-US")}`,"#b9f5c9",19);break;case"escape":t("Grr!","#ff9d8e",24);break;case"extend":ot?.float(0,1,"EXTEND! +1 life","#ffe07a",44);break;case"hurry":ot?.float(0,1,"Hurry up! A storm is coming","#ffb1a6",34);break;case"boss_hit":t("+2,000","#ffe07a",28),W.hitStop(70);break;case"boss_defeat":W.hitStop(90);break;case"player_hurt":W.hitStop(75),R.flashScreen("rgba(228,87,74,0.55)",.5);break;case"stage_clear":er();break;case"game_over":at=!1,Q.updateHighScore("aero-pop",A.score),window.setTimeout(()=>R.showLoseModal({reason:A.loseReason,score:A.score}),700);break}}const sr=_a();let Pe=0;const W=new ja({fixedUpdate:o=>{if(!at||ft||R.isModalOpen())return;const t=Cs.sample(o);if(t.pausePressed){W.setPaused(!0);return}if(t.rewindPressed){A.retry(),ut();return}if(A.step(o,sr(t)),A.events.length)for(const e of A.drainEvents())ga(e)},render:(o,t)=>{if(jt||ft||!U?.ready)return;const e=W.isPaused(),s=at&&!e&&!document.hidden&&!R.isModalOpen();if(W.isInHitStop()||U.sample(t*1e3,s),N.lite&&!s&&R.isModalOpen()){if(Pe+=t,Pe<1/30-.001)return;t=Pe}Pe=0,U.frame(A,e||!at?null:o,e?0:t),ot?.update(A,t)},onPauseChange:o=>{o&&zs(),o&&at&&!R.isModalOpen()&&R.showPauseModal()}}),ba=ct(async()=>{const o=await U.prepare();ot.portraits(o),U.show(),R.canvasMount.querySelector("img")?.remove(),ft||U.build(A)});function ir(o){const t=o.gl.domElement;t.addEventListener("webglcontextlost",s=>{s.preventDefault(),Ae++,jt=!0,W.setPaused(!0),zs(),R.appEl.inert=!0,lt("Restoring the toy room…")});async function e(){const s=Ae;try{if(await o.restore(),s!==Ae)return;jt=!1,R.appEl.inert=!1,lt(),ft?ut():at&&!R.isModalOpen()&&R.showPauseModal()}catch{s===Ae&&lt("Could not restore the picture.",e)}}t.addEventListener("webglcontextrestored",e)}async function ya(){lt("Opening the toy room…");try{const t=(await ia.wood()).image;t.alt="",t.style.cssText="position:absolute;width:100%;height:100%;object-fit:cover",R.canvasMount.append(t),U=new Un(R.canvasMount),ir(U),ot=new wo(R,U),U.resize(),ot.update(A,0),new URLSearchParams(location.search).has("debug")&&Object.assign(globalThis,{aero:{sim:A,view:U,loop:W,shell:R,hud:ot,enterStage:ut,present:ga}}),R.showTitleScreen(),lt(),W.start(),requestAnimationFrame(()=>requestAnimationFrame(()=>void ba().catch(()=>{}))),As().then(()=>{U.preparePilot().catch(()=>{});for(const e of["boss","mint","candy"])U.loadWall[e]().catch(()=>{})}).catch(()=>{})}catch{lt("Could not open the toy room.",()=>void ya())}}R.hideModal();mt();aa().catch(()=>{});As().catch(()=>{});ya();
