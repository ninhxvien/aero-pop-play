import{B as Li,a as la,S as ns,V as Z,b as Xa,C as de,c as Mo,d as So,e as xe,U as To,f as Eo,g as $a,I as pe,D as Ye,h as Ka,i as Ci,R as Pi,L as zi,j as $i,T as Ao,k as Lo,Q as ce,E as Co,P as Xe,M as At,O as Bi,l as Ii,m as Ri,n as fe,o as _i,p as Po,q as zo,r as Hi,W as $o,s as Bo}from"./three-core-BsN8y3Ce.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const ji="retro5_2026_v1";function Ht(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function ca(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":Ht(),"aero-pop":Ht(),"pogo-relic":Ht(),"turbo-ridge":Ht(),"crypt-digger":Ht()},ghosts:{},customLevels:{}}}function tt(){try{const i=localStorage.getItem(ji);if(!i)return ca();const t=JSON.parse(i),e=ca();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const a of Object.keys(e.games))t.games[a]&&(e.games[a]={...Ht(),...t.games[a]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return ca()}}function Ct(i){try{localStorage.setItem(ji,JSON.stringify(i))}catch{}}const O={load(){return tt()},getSettings(){return tt().settings},updateSettings(i){const t=tt();return t.settings={...t.settings,...i,autoAction:i.autoAction?{...t.settings.autoAction,...i.autoAction}:t.settings.autoAction},Ct(t),t.settings},setAutoAction(i,t){const e=tt();e.settings.autoAction[i]=t,Ct(e)},getProgress(i){return tt().games[i]},recordStageClear(i,t,e,a=3,s){const o=tt(),r=o.games[i];r.lastPlayedAt=Date.now(),e>r.highScore&&(r.highScore=e),t+1>r.unlockedStage&&(r.unlockedStage=t+1);const n=r.starsByStage[t]??0;if(a>n&&(r.starsByStage[t]=Math.min(3,Math.max(1,a))),s!==void 0&&s>0){const l=r.bestTimesMs[t];(!l||s<l)&&(r.bestTimesMs[t]=Math.round(s))}return Ct(o),r},updateHighScore(i,t){const e=tt(),a=e.games[i];a.lastPlayedAt=Date.now(),t>a.highScore&&(a.highScore=t,Ct(e))},saveGhost(i,t){const e=tt();e.ghosts[i]=t,Ct(e)},loadGhost(i){return tt().ghosts[i]??null},saveCustomLevels(i,t){const e=tt();e.customLevels[i]=t,e.games[i].customCount=t.length,Ct(e)},loadCustomLevels(i){return tt().customLevels[i]??[]},getTotalStars(){const i=tt();let t=0;for(const e of Object.keys(i.games))for(const a of Object.values(i.games[e].starsByStage))t+=a;return t},getTotalCleared(){const i=tt();let t=0;for(const e of Object.keys(i.games))t+=Object.keys(i.games[e].starsByStage).length;return t}},Io={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function rs(i){return 440*Math.pow(2,(i-69)/12)}class Ro{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=O.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,O.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const a=performance.now(),s=this.lastSfxTime[t]??0;return a-s<e?!1:(this.lastSfxTime[t]=a,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=Io[t],a=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const s=this.ctx.currentTime,o=e.bass[this.bgmStep%e.bass.length],r=e.lead[this.bgmStep%e.lead.length];if(o>0){const n=this.ctx.createOscillator(),l=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(rs(o),s),l.gain.setValueAtTime(.45,s),l.gain.exponentialRampToValueAtTime(.001,s+a/1e3*.92),n.connect(l).connect(this.bgmGain),n.start(s),n.stop(s+a/1e3)}if(r>0){const n=this.ctx.createOscillator(),l=this.ctx.createGain();n.type=e.wave,n.frequency.setValueAtTime(rs(r),s);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,s),l.gain.setValueAtTime(.22,s),l.gain.exponentialRampToValueAtTime(.001,s+a/1e3*.85),n.connect(c).connect(l).connect(this.bgmGain),n.start(s),n.stop(s+a/1e3)}this.bgmStep+=1},a)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,a,s="sine",o=.5,r){if(r&&!this.throttle(r,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const n=this.ctx.currentTime,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(Math.max(40,t),n),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e),n+a),c.gain.setValueAtTime(o,n),c.gain.exponentialRampToValueAtTime(.001,n+a),l.connect(c).connect(this.sfxGain),l.start(n),l.stop(n+a+.02)}noise(t,e=1200,a=.35,s){if(s&&!this.throttle(s,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const o=this.ctx.currentTime,r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=n.getChannelData(0);for(let p=0;p<r;p++)l[p]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=n;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(e,o);const d=this.ctx.createGain();d.gain.setValueAtTime(a,o),d.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(d).connect(this.sfxGain),c.start(o)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,a)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),a*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,a)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),a*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,a,s){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(r).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const o=55+e*105+(a?42:0)+s*24;this.engineOsc.frequency.setTargetAtTime(o,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(a?.22:.12,this.ctx.currentTime,.05)}}const T=new Ro;function _o(i){return i==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const Pt=.115,ls=200;class Ho{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const a=t.target;(!a||a.tagName!=="INPUT"&&a.tagName!=="TEXTAREA"&&a.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=Pt),t==="actionA"&&(this.state.actionABufferTimer=Pt),t==="actionB"&&(this.state.actionBBufferTimer=Pt)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const a=performance.now(),s=A=>A.some(z=>this.taps.has(z)&&(this.keys.has(z)||a-this.taps.get(z)<ls)),o=A=>A.some(z=>this.keys.has(z))||s(A),r=A=>this.touchFlags[A]||n(A),n=A=>a-(this.taps.get(`touch:${A}`)??-1/0)<ls;let l=0,c=0,h=!1,d=!1,p=!1,f=!1;const u=navigator.getGamepads?.()??[];for(const A of u){if(!A||!A.connected)continue;const z=A.axes[0]??0,G=A.axes[1]??0;Math.abs(z)>.22&&(l=z),Math.abs(G)>.22&&(c=-G),A.buttons[14]?.pressed&&(l=-1),A.buttons[15]?.pressed&&(l=1),A.buttons[12]?.pressed&&(c=1),A.buttons[13]?.pressed&&(c=-1),A.buttons[0]?.pressed&&(h=!0),(A.buttons[2]?.pressed||A.buttons[1]?.pressed)&&(d=!0),(A.buttons[3]?.pressed||A.buttons[5]?.pressed)&&(p=!0),A.buttons[9]?.pressed&&(f=!0);break}const m=o(["ArrowLeft","KeyA"]),x=o(["ArrowRight","KeyD"]),b=o(["ArrowUp","KeyW"]),v=o(["ArrowDown","KeyS"]);e.left=m||r("left")||this.touchStickX<-.24||l<-.3,e.right=x||r("right")||this.touchStickX>.24||l>.3,e.up=b||r("up")||this.touchStickY>.32||c>.32,e.down=v||r("down")||this.touchStickY<-.32||c<-.32;let k=(x?1:0)-(m?1:0);Math.abs(this.touchStickX)>.15?k=this.touchStickX:r("right")?k=1:r("left")?k=-1:Math.abs(l)>.2&&(k=l),e.moveX=Math.max(-1,Math.min(1,k));let y=(b?1:0)-(v?1:0);Math.abs(this.touchStickY)>.15?y=this.touchStickY:r("up")?y=1:r("down")?y=-1:Math.abs(c)>.2&&(y=c),e.moveY=Math.max(-1,Math.min(1,y));const M=_o(this.keymapMode),w=o(M.jump)||r("jump")||h,C=s(M.jump)||n("jump")||h&&!this.prevPad.jump,$=o(M.actionA)||r("actionA")||d,N=s(M.actionA)||n("actionA")||d&&!this.prevPad.a,q=o(M.actionB)||r("actionB")||p,j=s(M.actionB)||n("actionB")||p&&!this.prevPad.b;return e.jumpHeld=w,e.jumpPressed=C,e.actionAHeld=$,e.actionAPressed=N,e.actionBHeld=q,e.actionBPressed=j,e.pausePressed=s(["Escape","KeyP"])||f&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=s(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,C?e.jumpBufferTimer=Pt:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),N?e.actionABufferTimer=Pt:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),j?e.actionBBufferTimer=Pt:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:h,a:d,b:p,start:f},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const a=document.createElement("div");a.className="r5-touch-deck",a.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const s=document.createElement("div");s.className="r5-touch-cluster r5-touch-dpad";const o=(n,l,c,h)=>{const d=document.createElement("button");d.type="button",d.className=`r5-tbtn ${l}`,d.textContent=n,d.setAttribute("aria-label",h);const p=()=>{this.touchFlags[c]=!1,d.classList.remove("is-active")};return d.addEventListener("pointerdown",f=>{f.preventDefault(),d.setPointerCapture?.(f.pointerId),this.touchFlags[c]=!0,this.taps.set(`touch:${c}`,performance.now()),d.classList.add("is-active")}),d.addEventListener("pointerup",p),d.addEventListener("pointercancel",p),d.addEventListener("lostpointercapture",p),d};if(e.layout==="race")s.classList.add("r5-dpad-race"),s.append(o("▲","r5-tbtn-sm","up","Lane Up"),o("▼","r5-tbtn-sm","down","Lane Down"),o("↺","r5-tbtn-sm","left","Pitch Back"),o("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){s.classList.add("r5-dpad-cross");const n=document.createElement("span"),l=document.createElement("span");s.append(n,o("▲","r5-tbtn-sm","up","Up"),l,o("◀","r5-tbtn-sm","left","Left"),o("▼","r5-tbtn-sm","down","Down"),o("▶","r5-tbtn-sm","right","Right"))}else s.classList.add("r5-dpad-lr"),s.append(o("◀","r5-tbtn-lg","left","Left"),o("▶","r5-tbtn-lg","right","Right"));const r=document.createElement("div");return r.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&r.append(o(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),r.append(o(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&r.append(o(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),a.append(s,r),t.appendChild(a),this.touchRoot=a,a}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}function jo(){let i=!1;const t={};return e=>(Object.assign(t,e),t.jumpHeld=e.jumpHeld||e.up,t.jumpPressed=e.jumpPressed||e.up&&!i,i=e.up,t)}const Yt=1/60,cs=4;class Oo{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let a=(e-this.lastTime)/1e3;if(this.lastTime=e,a<0&&(a=0),a>.1&&(a=.1),this.frameMs=this.frameMs*.9+a*1e3*.1,this.fpsAccum+=a,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,a);return}if(this.hitStopTimer>0){this.hitStopTimer-=a,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/Yt,a);return}this.accumulator+=a;let s=0;for(;this.accumulator>=Yt&&s<cs;)this.callbacks.fixedUpdate(Yt),this.accumulator-=Yt,s+=1;s>=cs&&(this.accumulator=0);const o=Math.max(0,Math.min(1,this.accumulator/Yt));this.callbacks.render(o,a)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let hs=!1;function Uo(){if(hs)return;hs=!0;const i=document.createElement("style");i.textContent=`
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
  `,document.head.appendChild(i)}class No{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){Uo(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const a=document.createElement("div");a.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",a.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const s=document.createElement("div");if(s.className="r5-bar-group",t.autoActionLabel){const l=O.getSettings().autoAction[t.gameId],c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${l?"is-on":""}`,c.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,c.onclick=()=>{T.unlock();const h=!O.getSettings().autoAction[t.gameId];O.setAutoAction(t.gameId,h),c.classList.toggle("is-on",h),c.textContent=`${t.autoActionLabel}: ${h?"ON":"OFF"}`,t.onAutoActionToggle?.(h)},this.autoBtn=c,s.append(c)}if(t.extraTopButton){const n=document.createElement("button");n.type="button",n.className="r5-icon-btn",n.textContent=t.extraTopButton.label,n.onclick=()=>{T.unlock(),t.extraTopButton?.onClick()},s.append(n)}if(t.onVisualTierToggle){const n=O.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${n==="ultra"?"is-on":""}`,l.textContent=n==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{T.unlock();const c=(O.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";O.updateSettings({visualTier:c}),l.classList.toggle("is-on",c==="ultra"),l.textContent=c==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(c)},this.tierBtn=l,s.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=T.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{T.unlock();const n=T.toggleMute();this.muteBtn.textContent=n?"🔇":"🔊"};const o=document.createElement("button");o.type="button",o.className="r5-icon-btn",o.textContent="⏸",o.setAttribute("aria-label","Pause"),o.onclick=()=>{T.unlock(),t.onPauseToggle(!0)},s.append(this.muteBtn,o),e.append(a,s),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const r=document.createElement("div");r.className="r5-controls-hint",r.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,r,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const a=document.createElement("div");return a.className="r5-chip",a.innerHTML=`<span>${t}</span> <b>${e}</b>`,a}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=O.getProgress(this.cfg.gameId),a=new Set(this.cfg.bossStages??[]);let s="";for(let r=0;r<this.cfg.stageCount;r++){const n=this.cfg.stageLabels?.[r]??`${r+1}`,l=e.starsByStage[r]??0,c=l>0?"★".repeat(l)+"☆".repeat(3-l):a.has(r)?"BOSS":"PLAY";s+=`<button type="button" class="r5-stage-pill ${a.has(r)?"is-boss":""}" data-stage="${r}"><span>${n}</span><small>${c}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${e.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(e.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(e.starsByStage).reduce((r,n)=>r+n,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${s}</div>
      <div class="r5-btn-row" id="r5-title-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-play-btn">▶ PLAY STAGE 1</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{T.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(r=>{r.addEventListener("click",()=>{T.unlock();const n=Number(r.dataset.stage);this.hideModal(),this.cfg.onStartStage(n)})});const o=this.modalEl.querySelector("#r5-title-actions");if(o&&t)for(const r of t){const n=document.createElement("button");n.type="button",n.className="r5-btn r5-btn-ghost",n.textContent=r.label,n.onclick=()=>{T.unlock(),this.hideModal(),r.onClick()},o.appendChild(n)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const a=this.modalEl.querySelector("#r5-resume-btn");!a||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),a.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),a=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([s,o])=>`<div class="r5-stat-box"><b>${o}</b><span>${s}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${a}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{T.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{T.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${O.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{T.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{T.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}const Dt=i=>Math.min(5,Math.ceil(i.spawns.length/i.wind.gather.length)),Q=[{id:1,name:"Sunbeam Toyroom",subtitle:"Trap the critters, let the wind gather them, then pop them all at once!",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-2.8,w:9.8},{x:-4.8,y:-.2,w:4.4},{x:4.8,y:-.2,w:4.4},{x:0,y:2.3,w:8.4}],spawns:[{kind:"bopper",x:-2.6,y:2.9},{kind:"bopper",x:2.6,y:2.9},{kind:"bopper",x:-4.4,y:.4},{kind:"bopper",x:4.4,y:.4}],elementalDrops:["normal"],theme:"wood"},{id:2,name:"Breeze Carousel",subtitle:"Hold JUMP while landing on a bubble to bounce up.",wind:{preset:"updraft",gather:[{x:0,y:3.7}]},wrapVertical:!1,shelves:[{x:-4.2,y:-2.7,w:5.2},{x:4.2,y:-2.7,w:5.2},{x:0,y:-.1,w:6.2},{x:-5,y:2.4,w:3.8},{x:5,y:2.4,w:3.8}],spawns:[{kind:"bopper",x:-4.8,y:3},{kind:"bopper",x:4.8,y:3},{kind:"hopper",x:0,y:.5},{kind:"bopper",x:-3.5,y:-2.1},{kind:"bopper",x:3.5,y:-2.1}],elementalDrops:["lightning"],theme:"mint"},{id:3,name:"Cascade Loft",subtitle:"A water bubble floods the shelves and sweeps critters away.",wind:{preset:"updraft",gather:[{x:0,y:4.1}]},wrapVertical:!0,shelves:[{x:0,y:-3,w:6.8},{x:-4.6,y:-.6,w:4.8},{x:4.6,y:-.6,w:4.8},{x:0,y:1.9,w:10.6}],spawns:[{kind:"slinger",x:-3.4,y:2.5},{kind:"slinger",x:3.4,y:2.5},{kind:"bopper",x:-4.6,y:0},{kind:"bopper",x:4.6,y:0},{kind:"bopper",x:0,y:-2.4}],elementalDrops:["water","water"],theme:"mint"},{id:4,name:"Zap Corridor",subtitle:"A lightning bubble zaps the whole row it is in.",wind:{preset:"sweep",gather:[{x:0,y:4}]},wrapVertical:!0,shelves:[{x:-4,y:-2.8,w:4.8},{x:4,y:-2.8,w:4.8},{x:0,y:0,w:9},{x:-3.8,y:2.7,w:4.8},{x:3.8,y:2.7,w:4.8}],spawns:[{kind:"glider",x:-3.8,y:3.3},{kind:"glider",x:3.8,y:3.3},{kind:"slinger",x:0,y:.6},{kind:"hopper",x:-3.8,y:-2.2},{kind:"hopper",x:3.8,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","lightning"],theme:"wood"},{id:5,name:"Ember Nursery",subtitle:"A fire bubble drops a burning carpet on the shelf below.",wind:{preset:"funnel",gather:[{x:0,y:4.2}]},wrapVertical:!1,shelves:[{x:0,y:-3.1,w:11.4},{x:-4.6,y:-.4,w:4.6},{x:4.6,y:-.4,w:4.6},{x:0,y:2.2,w:6.8}],spawns:[{kind:"slinger",x:-2.2,y:2.8},{kind:"slinger",x:2.2,y:2.8},{kind:"glider",x:-4.6,y:.2},{kind:"glider",x:4.6,y:.2},{kind:"bopper",x:-3,y:-2.5},{kind:"bopper",x:3,y:-2.5}],elementalDrops:["fire","fire"],theme:"candy"},{id:6,name:"Pinwheel Attic",subtitle:"Two winds, two clusters. Choose your side.",wind:{preset:"swirl",gather:[{x:-3.4,y:4.5},{x:3.4,y:4.5}]},wrapVertical:!0,shelves:[{x:-5,y:-2.5,w:3.8},{x:0,y:-2.5,w:3.6},{x:5,y:-2.5,w:3.8},{x:-3,y:.3,w:4.4},{x:3,y:.3,w:4.4},{x:0,y:2.9,w:8.6}],spawns:[{kind:"hopper",x:-3.2,y:3.5},{kind:"hopper",x:3.2,y:3.5},{kind:"glider",x:-3,y:.9},{kind:"glider",x:3,y:.9},{kind:"bopper",x:-5,y:-1.9},{kind:"bopper",x:5,y:-1.9},{kind:"slinger",x:0,y:-1.9}],elementalDrops:["water","lightning"],theme:"candy"},{id:7,name:"Sky Well",subtitle:"Fall into the gap and come back from the top.",wind:{preset:"sweep",gather:[{x:3.7,y:4.2}]},wrapVertical:!0,shelves:[{x:-5.4,y:-2.6,w:3.6},{x:5.4,y:-2.6,w:3.6},{x:0,y:-.6,w:5.6},{x:-4.8,y:1.6,w:4.2},{x:4.8,y:1.6,w:4.2},{x:0,y:3.3,w:4.8}],spawns:[{kind:"glider",x:0,y:3.9},{kind:"slinger",x:-4.8,y:2.2},{kind:"slinger",x:4.8,y:2.2},{kind:"hopper",x:0,y:0},{kind:"bopper",x:-5.2,y:-2},{kind:"bopper",x:5.2,y:-2},{kind:"glider",x:0,y:-4.6}],elementalDrops:["water","fire"],theme:"mint"},{id:8,name:"Prism Parlor",subtitle:"All three elements. Chain them!",wind:{preset:"swirl",gather:[{x:0,y:3.4}]},wrapVertical:!0,shelves:[{x:0,y:-3.2,w:10},{x:-5,y:-.9,w:4.2},{x:5,y:-.9,w:4.2},{x:0,y:1.1,w:6},{x:-4.8,y:3,w:4},{x:4.8,y:3,w:4}],spawns:[{kind:"slinger",x:-4.8,y:3.6},{kind:"slinger",x:4.8,y:3.6},{kind:"glider",x:0,y:1.7},{kind:"hopper",x:-5,y:-.3},{kind:"hopper",x:5,y:-.3},{kind:"bopper",x:-2.8,y:-2.6},{kind:"bopper",x:2.8,y:-2.6}],elementalDrops:["lightning","water","fire"],theme:"wood"},{id:9,name:"Grand Windbox",subtitle:"Grumpy escapees run fast. Pop them in time.",wind:{preset:"swirl",gather:[{x:0,y:4.2}]},wrapVertical:!0,shelves:[{x:-3.6,y:-2.8,w:5.4},{x:3.6,y:-2.8,w:5.4},{x:-5.2,y:-.3,w:3.8},{x:0,y:.1,w:3.6},{x:5.2,y:-.3,w:3.8},{x:-3.6,y:2.6,w:5},{x:3.6,y:2.6,w:5}],spawns:[{kind:"glider",x:-3.6,y:3.2},{kind:"glider",x:3.6,y:3.2},{kind:"hopper",x:-5.2,y:.3},{kind:"hopper",x:5.2,y:.3},{kind:"slinger",x:0,y:.7},{kind:"slinger",x:-3.6,y:-2.2},{kind:"slinger",x:3.6,y:-2.2},{kind:"bopper",x:0,y:-4.8}],elementalDrops:["lightning","water","lightning"],theme:"candy"},{id:10,name:"Baron Alchemist Dome",subtitle:"Zap the Baron out of the sky with element bubbles!",wind:{preset:"updraft",gather:[{x:-5.7,y:2.7},{x:5.7,y:2.7}]},wrapVertical:!1,shelves:[{x:-5.2,y:-2.9,w:4.8},{x:5.2,y:-2.9,w:4.8},{x:0,y:-1.3,w:5},{x:-6.4,y:.6,w:3},{x:6.4,y:.6,w:3}],spawns:[{kind:"bopper",x:-4.8,y:-2.3},{kind:"bopper",x:4.8,y:-2.3},{kind:"hopper",x:0,y:-.7}],elementalDrops:["lightning","fire","lightning","water"],boss:{hp:12,x:0,y:3},theme:"candy"}];function Qa(i,t){let e=-1;for(let a=0;a<t;a++)(i[a]??0)>0&&(e=a);return Math.min(t,e+2)}function ds(i,t){const e=Qa(i,t);for(let a=0;a<e;a++)if(!i[a])return a;for(let a=0;a<t;a++)if((i[a]??0)<3)return a;return 0}function Oi(i,t){let e=0;for(let a=0;a<t;a++)e+=i[a]??0;return e}const Ui={title:"How to play",practice:"Practice",back:"Back",skip:"Skip tutorial",autoOff:"AUTO-BUBBLE: OFF",move:["Move left and right with ← and → or A and D.","Tap ◀ and ▶ to move left and right."],left:["Now move left with ← or A.","Now tap ◀ to move left."],right:["Now move right with → or D.","Now tap ▶ to move right."],jump:["Jump onto a shelf with ↑, W or Space.","Tap JUMP to land on a shelf."],blow:["Press J to blow a bubble. Hold J to keep blowing.","Tap BLOW to make a bubble. Hold to keep blowing."],trap:["Get close, face a critter at your height and press J. Only a flying bubble catches.","Face a nearby critter at your height. Tap BLOW. Only a flying bubble catches."],pop:"Now touch a bubble with a critter inside. The whole bunch pops!",tips:["AUTO-BUBBLE can blow for you. Hold ↑, W or Space as you land on a bubble to bounce.","AUTO-BUBBLE can blow for you. Hold JUMP to bounce on bubbles."],controls:["Move with ← and → or A and D. Jump with ↑, W or Space.","Move with ◀ and ▶. Tap JUMP to reach the shelves."],when:"When does a bubble come out?",trigger:["Press J, X, Enter or Shift to blow.","Tap BLOW to blow a bubble."],timing:["Hold it down for a stream: one bubble every quarter of a second, faster with candy.","You can blow standing, running or jumping.","Just after a critter bumps you, wait half a second."],auto:"AUTO-BUBBLE (on by default, switch it in Pause or Settings) blows for you when a free critter is in front of you, about level, up to 5 dragon widths away. From farther than 3 the bubble may fall short.",catchHeading:"Only a flying bubble catches",catching:["A bubble flies about 3 dragon widths, then stops. Get close and face the critter.","A stopped empty bubble catches nothing. You can bounce on it.","At most 14 empty bubbles: one more and the oldest pops."],chainHeading:"Pop a chain or bounce",chain:"The wind gathers bubbles. Touch one with a critter inside to pop the whole connected bunch.",bounce:["Hold ↑, W or Space as you land on a bubble to bounce.","Hold JUMP as you land on a bubble to bounce."]},qo=globalThis.location?.pathname.includes("/games/")?"../":"./",lt=i=>`${qo}art/aero-pop/ui/${i}.webp`,I=(i,t="")=>`<img class="${t}" src="${lt(i)}" alt="" draggable="false" decoding="sync">`,Go={A:[66,"M0 100L33 0L66 100M13 68H53"],B:[56,"M0 100V0H28C60 0 60 48 28 48H0M28 48C66 48 66 100 28 100H0"],C:[60,"M58 17C42-8 0-4 0 50C0 104 42 108 58 83"],D:[60,"M0 0V100H20C74 100 74 0 20 0Z"],E:[48,"M48 0H0V100H48M0 50H38"],F:[48,"M48 0H0V100M0 50H38"],G:[64,"M58 17C42-8 0-4 0 50C0 108 64 112 62 60H38"],H:[56,"M0 0V100M56 0V100M0 50H56"],I:[0,"M0 0V100"],J:[42,"M42 0V72C42 108 0 110 0 78"],K:[54,"M0 0V100M52 0L0 62M20 44L54 100"],L:[46,"M0 0V100H46"],M:[74,"M0 100V0L37 58L74 0V100"],N:[58,"M0 100V0L58 100V0"],O:[66,"M33 0C-11 0-11 100 33 100S77 0 33 0Z"],P:[54,"M0 100V0H28C62 0 62 58 28 58H0"],Q:[68,"M33 0C-11 0-11 100 33 100S77 0 33 0ZM42 70L66 102"],R:[56,"M0 100V0H28C62 0 62 56 28 56H0M28 56L56 100"],S:[54,"M50 14C36-8 3-3 3 24C3 52 54 44 54 74C54 105 14 110 0 86"],T:[56,"M0 0H56M28 0V100"],U:[56,"M0 0V68C0 111 56 111 56 68V0"],V:[62,"M0 0L31 100L62 0"],W:[86,"M0 0L21 100L43 34L65 100L86 0"],X:[56,"M0 0L56 100M56 0L0 100"],Y:[60,"M0 0L30 48L60 0M30 48V100"],Z:[54,"M0 0H54L0 100H54"],0:[56,"M28 0C-9 0-9 100 28 100S65 0 28 0Z"],1:[28,"M0 22L28 0V100"],2:[54,"M2 24C6-8 54-8 54 26C54 50 28 62 0 100H54"],3:[54,"M2 14C20-10 52-4 52 24C52 44 36 48 22 48C40 48 54 56 54 74C54 106 16 110 0 86"],4:[58,"M42 100V0L0 68H58"],5:[54,"M48 0H8L4 46C24 32 54 40 54 70C54 104 18 110 0 88"],6:[54,"M46 4C20 4 0 34 0 66C0 112 54 112 54 70C54 36 14 36 2 60"],7:[54,"M0 0H54L20 100"],8:[54,"M27 0C-5 0-5 48 27 48S59 0 27 0ZM27 48C-10 48-10 100 27 100S64 48 27 48Z"],9:[54,"M52 40C40 64 0 62 0 30C0-12 54-12 54 34C54 66 34 96 8 96"],"!":[0,"M0 0V60M0 99V100"],"?":[52,"M2 20C8-8 52-8 52 24C52 46 26 46 26 66M26 99V100"],"-":[30,"M0 52H30"]," ":[42,""]},ps="#4a2710",Me=24,fs=34,zt=15;function ha(i,t){const e=parseInt(i.slice(1),16),a=s=>Math.round(t>0?s+(255-s)*t:s*(1+t));return`rgb(${a(e>>16)},${a(e>>8&255)},${a(e&255)})`}let Fo=0;function ct(i,{arc:t=0,color:e="#fff2d8",cls:a=""}={}){const s=typeof e=="string"?[e]:e,o=`aero-face-${++Fo}-`;let r=0,n=0;const l=[];for(const f of i.toUpperCase()){const u=Go[f];if(!u)continue;const[m,x]=u;x?l.push({x:r,w:m,d:x,word:n}):n++,r+=m+(x?fs:0)}const c=Math.max(1,r-fs),h=s.map((f,u)=>`<linearGradient id="${o}${u}" gradientUnits="userSpaceOnUse" x1="0" y1="-10" x2="0" y2="112"><stop offset="0" stop-color="${ha(f,.55)}"/><stop offset=".45" stop-color="${f}"/><stop offset="1" stop-color="${ha(f,-.14)}"/></linearGradient>`).join(""),d=l.map(f=>{const u=(f.x+f.w/2)/c*2-1,m=t?Math.atan(4*t*u/c)*180/Math.PI:0,x=t?`translate(${f.x} ${(t*u*u).toFixed(1)}) rotate(${m.toFixed(1)} ${f.w/2} 50)`:`translate(${f.x} 0)`,b=f.word%s.length,v=(y,M,w=0,C="")=>`<path d="${f.d}" stroke="${y}" stroke-width="${M}"${w?` transform="translate(0 ${w})"`:""}${C}/>`,k=ha(s[b],-.42);return`<g transform="${x}">`+v("#2a1606",46,zt+7,' opacity=".26"')+v(ps,46,zt)+[zt-2,zt-6,zt-10].map(y=>v(k,32,y)).join("")+v(ps,40)+v(`url(#${o}${b})`,27)+v("#fff",8,0,' opacity=".75" transform="translate(-4 -6)"')+"</g>"}).join(""),p=i.replace(/"/g,"");return`<svg class="aero-type ${a}" viewBox="${-Me} ${-Me} ${c+2*Me} ${100+t+2*Me+zt+6}" role="img" aria-label="${p}" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>${h}</defs>${d}</svg>`}const us=new Intl.NumberFormat("en-US"),dt=(i,t,e,a="")=>`<button type="button" class="am-round" data-go="${i}" aria-label="${e}" title="${e}"${a&&` id="${a}"`}>${I(t)}</button>`,aa=(i,t,e,a="")=>`<button type="button" class="am-big" data-go="${i}" id="${e}">${ct(t)}${a}</button>`,ge=i=>`<header class="am-ribbon">${I("ribbon")}${ct(i)}</header>`,Ni=(i,t)=>`<div class="am-chip" aria-label="Stars">${I("star")}<b>${Oi(i,t)}/${t*3}</b></div>`,qi=(i,t)=>`<div class="${t}" aria-label="${i} of 3 stars">${[0,1,2].map(e=>I(e<i?"star":"hole",`s${e}`)).join("")}</div>`;function Do(i,t,e){return`<div class="am am-full am-title">
    ${Ni(i,t)}
    <h1 class="am-logo" aria-label="Aero Pop">${I("sign")}<span>${ct("AERO POP",{arc:34,color:["#45cfa9","#f4604f"]})}</span></h1>
    <div class="am-stage">${I("hero-title","am-hero")}</div>
    <nav class="am-menu" id="r5-title-actions">
      ${aa("play","PLAY","r5-play-btn",`<small>Room ${e+1}</small>`)}
      <div class="am-row">${dt("map","map","Rooms")}${dt("help","help","How to play")}${dt("settings","gear","Settings")}</div>
    </nav>
  </div>`}const Xt=[[9,80],[23,82],[37,76],[51,80],[66,72],[56,53],[41,54],[27,40],[44,27],[68,30]],Kt=[[22,89],[52,86],[78,77],[52,70],[22,63],[34,51],[66,48],[76,36],[44,30],[52,13]];function ms(i,t){let e=`M${i[0][0]} ${i[0][1]}`;for(let a=0;a<i.length-1;a++){const[s,o,r,n]=[i[Math.max(0,a-1)],i[a],i[a+1],i[Math.min(i.length-1,a+2)]];e+=`C${o[0]+(r[0]-s[0])/6} ${o[1]+(r[1]-s[1])/6} ${r[0]-(n[0]-o[0])/6} ${r[1]-(n[1]-o[1])/6} ${r[0]} ${r[1]}`}return`<svg class="${t}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${e}" vector-effect="non-scaling-stroke"/></svg>`}function Wo(i,t,e){const a=t.length,s=Qa(i,a),o=t.map((r,n)=>{const l=i[n]??0,c=n===a-1,h=n>=s?"is-locked":n===e?"is-current":"is-done",d=`Room ${n+1}, ${r}, ${n>=s?"locked":l?`${l} of 3 stars`:"not cleared"}`,p=`--x:${Xt[n%Xt.length][0]};--y:${Xt[n%Xt.length][1]};--px:${Kt[n%Kt.length][0]};--py:${Kt[n%Kt.length][1]}`;return`<button type="button" class="am-node ${h}${c?" is-boss":""}" style="${p}" data-room="${n}" aria-label="${d}"${n>=s?' aria-disabled="true"':""}>
      ${c?I("airship","am-ship"):""}${n===e?'<i class="am-here"></i>':""}
      <b>${n+1}</b>${n>=s?I("lock","am-lock"):l?qi(l,"am-nstars"):""}
    </button>`}).join("");return`<div class="am am-full am-map">
    ${dt("title","back","Back")}
    ${ge("TOY ROOMS")}
    ${Ni(i,a)}
    <div class="am-path">${ms(Xt.slice(0,a),"am-wide")}${ms(Kt.slice(0,a),"am-tall")}${o}</div>
    <p class="am-note" role="status"></p>
  </div>`}function Gi(i){return`<div class="am-switches">${i.map(t=>`
    <button type="button" class="am-switch" role="switch" aria-checked="${t.on}" data-switch="${t.key}"${t.locked?" disabled":""}>
      ${I(t.icon)}<span>${t.label}</span><i></i></button>`).join("")}</div>`}function Vo(i){return`<div class="am am-sheet am-full"><section class="am-card">
    ${ge("SETTINGS")}
    ${Gi(i)}
    <button type="button" class="am-link" data-go="erase">Reset progress</button>
    <div class="am-row">${dt("back","back","Back")}</div>
  </section></div>`}function Yo(i,t,e){return`<div class="am am-sheet"><section class="am-card">
    ${ge("PAUSED")}
    <p class="am-sub">Room ${i} · ${t}</p>
    ${aa("resume","RESUME","r5-resume-btn")}
    ${Gi(e)}
    <div class="am-row">${dt("retry","replay","Restart room","r5-retry-btn")}${dt("map","map","Rooms","r5-stages-btn")}</div>
  </section></div>`}const Fi=Array.from({length:34},(i,t)=>`<i style="--l:${t*29%100};--d:${t%9*.13}s;--t:${2.2+t%5*.35}s;--h:${[8,44,162,196,342][t%5]}"></i>`).join("");function Xo(i){const t=(e,a)=>`<li class="${e?"is-done":""}">${I(e?"check":"hole")}<span>${a}</span></li>`;return`<div class="am am-sheet am-clear">
    <div class="am-confetti" aria-hidden="true">${Fi}</div>
    ${I("hero-cheer","am-friend")}
    <section class="am-card">
      ${ge("ROOM CLEAR!")}
      ${qi(i.stars,"am-stars3")}
      <p class="am-sub">${i.name}</p>
      <ul class="am-checks">
        ${t(!0,"All critters popped")}
        ${t(i.noBumps,"No bumps")}
        ${t(i.chain>=i.goal,`Chain ${i.goal} (best ${i.chain})`)}
      </ul>
      <div class="am-score"><b data-score="${i.score}">0</b>${i.best?"<small>New best!</small>":""}</div>
      <div class="am-row">
        ${dt("retry","replay","Replay","r5-retry-btn")}
        ${aa("next","NEXT","r5-next-btn")}
        ${dt("map","map","Rooms","r5-stages-btn")}
      </div>
    </section>
  </div>`}function Ko(i,t,e,a=""){const s=t>0&&t>=e?"New best!":`Best ${us.format(e)}`,o=a?`<p class="am-tip"><span class="am-tip-tag">TIP</span><span>${a}</span></p>`:"";return`<div class="am am-sheet am-lose">
    ${I("hero-sad","am-friend")}
    <section class="am-card">
      ${ge("OH NO!")}
      <p class="am-sub">${i}</p>
      <div class="am-score"><b>${us.format(t)}</b><small>${s}</small></div>
      ${o}
      <div class="am-row">
        ${aa("retry","TRY AGAIN","r5-retry-btn")}
        ${dt("map","map","Rooms","r5-stages-btn")}
      </div>
    </section>
  </div>`}function Qo(){for(const i of["room","hero-title","hero-cheer","hero-sad","sign","ribbon","star","hole","lock","btn-green","btn-cream","btn-teal","btn-coral","board","plate"]){const t=new Image;t.src=lt(i),t.decode().catch(()=>{})}}function Jo(i,t){return`<div class="am-end-grid" aria-label="Stars by room">${Array.from({length:t},(a,s)=>{const o=Math.max(0,Math.min(3,i[s]??0)),r=s+1;return o<3?`<button type="button" class="am-end-cell is-short" data-end-room="${s}" aria-label="Room ${r}, ${o} of 3 stars"><b>${r}</b><span>${o}/3</span></button>`:`<div class="am-end-cell is-full" aria-label="Room ${r}, 3 of 3 stars"><b>${r}</b><span>${o}/3</span></div>`}).join("")}</div>`}function Zo(i,t,e){const a=Oi(t,e),s=e*3,r=a>=s?'<p class="am-end-perfect">Every star is yours. Thank you for playing!</p>':Jo(t,e);return`<div class="am am-sheet am-end">
    <div class="am-end-sky" aria-hidden="true">${I("airship","am-end-ship")}</div>
    <div class="am-confetti" aria-hidden="true">${Fi}</div>
    ${I("hero-cheer","am-end-hero")}
    <section class="am-card am-end-card">
      <header class="am-ribbon">${I("ribbon")}${ct("ALL CLEAR!")}</header>
      <div class="am-end-summary">
        <div class="am-end-total" aria-label="Total stars">${I("star")}<b>${a}/${s}</b></div>
        <div class="am-score"><b data-score="${i.score}">0</b>${i.best?"<small>New best!</small>":""}</div>
      </div>
      ${r}
      <div class="am-row am-end-actions">
        <button type="button" class="am-round" data-go="retry" aria-label="Replay" title="Replay" id="r5-retry-btn">${I("replay")}</button>
        <button type="button" class="am-big" data-go="map" id="r5-stages-btn">${ct("ROOMS")}</button>
        <button type="button" class="am-round" data-go="title" aria-label="Title" title="Title" id="r5-home-btn">${I("home")}</button>
      </div>
    </section>
  </div>`}const tn=`
/* A1: Room preview card overlay over the map */
.aero .am-rcard-bg {
  position: fixed; inset: 0; z-index: 10; display: flex; align-items: center; justify-content: center;
  padding: calc(10px + var(--safe-t)) calc(12px + var(--safe-r)) calc(12px + var(--safe-b)) calc(12px + var(--safe-l));
  background: #3a230f8c; animation: am-rcard-fade-in 260ms ease-out both;
}
.aero .am-rcard-bg.is-closing { animation: am-rcard-fade-out 140ms ease-in forwards; pointer-events: none; }
.aero .am-rcard-bg .am-card.am-rcard {
  width: 400px; max-width: 100%; max-height: calc(100% - 42px); margin-top: 38px;
  gap: 8px; padding: 14px 0 0; animation: am-rcard-in 260ms cubic-bezier(.3, 1.4, .5, 1) both;
}
.aero .am-rcard-bg.is-closing .am-card.am-rcard { animation: am-rcard-out 140ms ease-in forwards; }
.aero .am-rcard-bg .am-card.am-rcard > .am-ribbon { top: -72px; width: min(320px, 98%); }
.aero .am-map[inert] .am-ribbon { visibility: hidden; }
.aero .am-rcard-shot {
  width: 100%; aspect-ratio: 400 / 284; flex: none; overflow: hidden;
  border-radius: 14px; border: 4px solid #8a5a30; background: #c98d4e;
  box-shadow: 0 4px 0 #4a271055;
}
.aero .am-rcard-shot img { display: block; width: 100%; height: 100%; object-fit: cover; }
.aero .am-rcard-name {
  margin: 0; font-size: 21px; font-weight: 900; line-height: 1.15;
  color: #4a2710; text-align: center; text-wrap: balance;
}
.aero .am-rcard .am-rcard-sub { font-size: 14px; line-height: 1.25; }
.aero .am-rcard-stars { display: flex; align-items: flex-end; justify-content: center; gap: 4px; }
.aero .am-rcard-stars img { width: 42px; height: 42px; object-fit: contain; }
.aero .am-rcard-stars .s0 { rotate: -10deg; }
.aero .am-rcard-stars .s1 { width: 52px; height: 52px; translate: 0 -4px; }
.aero .am-rcard-stars .s2 { rotate: 10deg; }
.aero .am-rcard-goals {
  list-style: none; width: 100%; margin: 0; padding: 5px 14px; border-radius: 16px;
  background: linear-gradient(#fffdf7, #fff4dd); box-shadow: inset 0 3px 6px #a8692f44, 0 2px 0 #fff;
}
.aero .am-rcard-goals li {
  display: flex; align-items: center; gap: 9px; padding: 4px 0;
  font-size: 15px; font-weight: 800; color: var(--ink); text-align: left;
}
.aero .am-rcard-goals li + li { border-top: 2px solid #f4dfb9; }
.aero .am-rcard-goals li::before {
  content: ""; flex: none; width: 10px; height: 10px; border-radius: 50%;
  background: #d39a58; border: 2px solid #8a5a30;
}
.aero .am-rcard-actions { width: 100%; gap: 14px; margin-top: 2px; }
.aero .am-rcard .am-rcard-actions .am-big { --h: 62px; min-width: 170px; }
.aero .am-rcard .am-rcard-actions .am-round { width: 62px; height: 62px; }

/* A2: Lose screen tip card */
.aero .am-tip {
  display: flex; align-items: baseline; gap: 8px; width: 100%; padding: 8px 12px;
  border-radius: 16px; background: linear-gradient(#fffdf7, #fff4dd);
  box-shadow: inset 0 3px 6px #a8692f44, 0 2px 0 #fff;
  font-size: 14px; font-weight: 800; line-height: 1.3; color: var(--ink); text-align: left;
}
.aero .am-tip-tag {
  flex: none; font-size: 13px; font-weight: 900; letter-spacing: .04em; color: #b4432f;
}

/* A3: Ending celebration screen */
.aero .am-end { flex-direction: row; gap: 14px; }
.aero .am-end-sky { position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: hidden; }
.aero .am-end-ship {
  position: absolute; left: 0; top: calc(8% + var(--safe-t)); width: min(176px, 22vw);
  will-change: translate; animation: am-end-fly 12s linear infinite;
}
.aero .am-end-hero {
  position: relative; z-index: 3; flex: none; width: min(290px, 26vw); max-height: 62vh;
  object-fit: contain; animation: am-float 2.6s ease-in-out infinite;
}
.aero .am-end .am-card.am-end-card {
  width: min(610px, calc(100% - 20px)); max-height: calc(100% - 48px);
  margin-top: 44px; gap: 12px; padding: 20px 0 0;
}
.aero .am-end .am-card.am-end-card > .am-ribbon { top: -82px; width: min(410px, 102%); }
.aero .am-end-summary {
  display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 12px; width: 100%;
}
.aero .am-end-total {
  display: flex; align-items: center; gap: 6px; padding: 6px 18px 6px 10px;
  border: 3px solid var(--line); border-radius: 26px; background: #fff4da;
  box-shadow: 0 4px 0 #4a271066; font-size: 24px; font-weight: 900; font-variant-numeric: tabular-nums;
}
.aero .am-end-total img { width: 38px; height: 38px; object-fit: contain; }
.aero .am-end-summary .am-score { min-width: 190px; }
.aero .am-end-grid {
  display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 5px; width: 100%;
}
.aero .am-end-cell {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
  min-width: 44px; min-height: 46px; padding: 3px 2px; border-radius: 12px;
  border: 3px solid #d39a58; background: linear-gradient(#fffdf7, #fff1d6);
  font-variant-numeric: tabular-nums; line-height: 1.05;
}
.aero .am-end-cell b { font-size: 16px; font-weight: 900; color: var(--ink); }
.aero .am-end-cell span { font-size: 13px; font-weight: 800; color: #84502a; }
.aero .am-end-cell.is-full { opacity: .88; }
.aero .am-end-cell.is-short {
  border-color: #f4604f; background: linear-gradient(#fff9f7, #ffe7e2);
  box-shadow: 0 3px 0 #b4432f66; transition: scale .12s, translate .08s;
}
.aero .am-end-cell.is-short span { color: #b4432f; }
.aero .am-end-cell.is-short:hover { scale: 1.06; }
.aero .am-end-cell.is-short:active { translate: 0 2px; }
.aero .am-end-perfect {
  width: 100%; padding: 14px 16px; border-radius: 18px;
  background: linear-gradient(#fffdf7, #fff4dd); box-shadow: inset 0 3px 6px #a8692f44, 0 2px 0 #fff;
  font-size: 18px; font-weight: 900; color: #126e5e; text-align: center; text-wrap: balance;
}
.aero .am-end-actions { width: 100%; gap: 14px; }
.aero .am-end .am-end-actions .am-big { --h: 64px; min-width: 176px; }
.aero .am-end .am-end-actions .am-round { width: 64px; height: 64px; }

@keyframes am-rcard-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes am-rcard-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes am-rcard-in { from { opacity: 0; scale: .9; translate: 0 24px; } to { opacity: 1; scale: 1; translate: 0 0; } }
@keyframes am-rcard-out { from { opacity: 1; scale: 1; translate: 0 0; } to { opacity: 0; scale: .9; translate: 0 24px; } }
@keyframes am-end-fly { from { translate: 105vw 0; } to { translate: -120% 0; } }

@media (orientation: portrait) {
  .aero .am-rcard-bg .am-card.am-rcard { width: min(340px, 100%); margin-top: 34px; }
  .aero .am-rcard-bg .am-card.am-rcard > .am-ribbon { top: -68px; width: min(300px, 102%); }
  .aero .am-rcard-name { font-size: 19px; }
  .aero .am-rcard .am-rcard-actions .am-big { --h: 58px; min-width: 150px; }
  .aero .am-rcard .am-rcard-actions .am-round { width: 58px; height: 58px; }

  .aero .am-end { flex-direction: column; gap: 0; }
  .aero .am-end-hero {
    position: absolute; left: 50%; top: calc(6px + var(--safe-t)); translate: -50% 0;
    width: min(195px, 42vw); height: 17vh; z-index: 1;
  }
  .aero .am-end .am-card.am-end-card {
    width: min(356px, 100%); margin-top: 15vh; max-height: calc(100% - 15vh - 10px);
    gap: 10px; padding: 16px 0 0;
  }
  .aero .am-end .am-card.am-end-card > .am-ribbon { top: -72px; width: min(310px, 104%); }
  .aero .am-end-total { font-size: 20px; padding: 4px 12px 4px 8px; }
  .aero .am-end-total img { width: 32px; height: 32px; }
  .aero .am-end-summary { gap: 8px; flex-wrap: nowrap; }
  .aero .am-end-summary .am-score { min-width: 146px; padding: 4px 12px 5px; }
  .aero .am-end-summary .am-score b { font-size: 26px; }
  .aero .am-end-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
  .aero .am-end-cell { min-height: 46px; }
  .aero .am-end-perfect { font-size: 16px; padding: 12px 10px; }
  .aero .am-end-actions { gap: 8px; }
  .aero .am-end .am-end-actions .am-big { --h: 56px; min-width: 142px; }
  .aero .am-end .am-end-actions .am-round { width: 54px; height: 54px; }
}

@media (max-height: 520px) and (orientation: landscape) {
  .aero .am-rcard-bg { padding: calc(6px + var(--safe-t)) calc(10px + var(--safe-r)) calc(6px + var(--safe-b)) calc(10px + var(--safe-l)); }
  .aero .am-rcard-bg .am-card.am-rcard {
    display: grid; grid-template-columns: 1fr 1.15fr; column-gap: 12px; row-gap: 5px; align-items: center;
    width: min(610px, 100%); max-height: min(351px, calc(100% - 16px)); margin-top: 16px;
    padding: 16px 0 0;
  }
  .aero .am-rcard-bg .am-card.am-rcard > .am-ribbon { top: -44px; width: 224px; }
  .aero .am-rcard-shot { grid-column: 1; grid-row: 1 / span 3; align-self: center; }
  .aero .am-rcard-stars { grid-column: 1; grid-row: 4; }
  .aero .am-rcard-stars img { width: 34px; height: 34px; }
  .aero .am-rcard-stars .s1 { width: 42px; height: 42px; }
  .aero .am-rcard-name { grid-column: 2; grid-row: 1; font-size: 17px; }
  .aero .am-rcard .am-rcard-sub { grid-column: 2; grid-row: 2; font-size: 13px; line-height: 1.2; }
  .aero .am-rcard-goals { grid-column: 2; grid-row: 3; padding: 3px 10px; border-radius: 12px; }
  .aero .am-rcard-goals li { font-size: 13px; padding: 2px 0; gap: 7px; }
  .aero .am-rcard-actions { grid-column: 2; grid-row: 4; gap: 10px; margin-top: 0; }
  .aero .am-rcard .am-rcard-actions .am-big { --h: 48px; min-width: 132px; }
  .aero .am-rcard .am-rcard-actions .am-round { width: 48px; height: 48px; }

  .aero .am-lose .am-card { padding-top: 32px; gap: 5px; }
  .aero .am-lose .am-score { padding: 3px 16px 4px; }
  .aero .am-lose .am-score b { font-size: 24px; }
  .aero .am-tip { padding: 5px 10px; font-size: 13px; line-height: 1.22; border-radius: 12px; }

  .aero .am-end { gap: 10px; padding: calc(6px + var(--safe-t)) calc(10px + var(--safe-r)) calc(6px + var(--safe-b)) calc(10px + var(--safe-l)); }
  .aero .am-end-ship { width: 112px; top: calc(4% + var(--safe-t)); }
  .aero .am-end-hero { width: min(124px, 20vw); max-height: 76vh; }
  .aero .am-end .am-card.am-end-card {
    width: min(504px, calc(100% - 134px)); max-height: calc(100% - 20px);
    margin-top: 20px; gap: 6px; padding: 16px 0 0;
  }
  .aero .am-end .am-card.am-end-card > .am-ribbon { top: -46px; width: 244px; }
  .aero .am-end-summary { gap: 8px; flex-wrap: nowrap; }
  .aero .am-end-total { font-size: 17px; padding: 3px 12px 3px 6px; }
  .aero .am-end-total img { width: 26px; height: 26px; }
  .aero .am-end-summary .am-score { min-width: 140px; padding: 2px 14px 3px; }
  .aero .am-end-summary .am-score b { font-size: 22px; }
  .aero .am-end-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; }
  .aero .am-end-cell { min-height: 44px; padding: 2px; border-width: 2px; border-radius: 10px; }
  .aero .am-end-cell b { font-size: 14px; }
  .aero .am-end-cell span { font-size: 13px; }
  .aero .am-end-perfect { font-size: 15px; padding: 10px 12px; }
  .aero .am-end-actions { gap: 10px; }
  .aero .am-end .am-end-actions .am-big { --h: 48px; min-width: 140px; }
  .aero .am-end .am-end-actions .am-round { width: 48px; height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .aero .am-rcard-bg { animation: am-rcard-fade-in 10ms linear both; }
  .aero .am-rcard-bg.is-closing { animation: am-rcard-fade-out 10ms linear forwards; }
  .aero .am-rcard-bg .am-card.am-rcard { animation: am-rcard-fade-in 10ms linear both; }
  .aero .am-rcard-bg.is-closing .am-card.am-rcard { animation: am-rcard-fade-out 10ms linear forwards; }
  .aero .am-end-ship, .aero .am-end-hero { animation: none !important; }
  .aero .am-end-ship { translate: 12vw 0; }
  .aero .am-end-cell.is-short { transition: none; }
}
`,en=`
.aero[data-screen] .r5-modal-backdrop { position: fixed; inset: 0; z-index: 40; padding: 0; background: none; backdrop-filter: none; }
.aero[data-screen] .r5-modal { width: 100%; height: 100%; max-height: none; margin: 0; padding: 0; overflow: hidden; border: 0;
  border-radius: 0; background: none; box-shadow: none; color: var(--ink); touch-action: manipulation; }
.am { position: relative; width: 100%; height: 100%; overflow: hidden; --line: #4a2710;
  --safe-t: env(safe-area-inset-top); --safe-b: env(safe-area-inset-bottom); --safe-l: env(safe-area-inset-left); --safe-r: env(safe-area-inset-right); }
/* The room stays put behind the full screens while their contents change over it. */
.aero:is([data-screen=title], [data-screen=map], [data-screen=help], [data-screen=settings]) .r5-modal,
.am-veil { background: #a9d5ef url(${lt("room")}) center bottom / cover; }
.am { animation: am-in .24s ease-out both; }
.am-sheet:not(.am-full) { animation-name: am-fade; }
.am-veil { position: fixed; inset: 0; z-index: 39; pointer-events: none; animation: am-veil .42s ease-in both; }
.am img { -webkit-user-drag: none; pointer-events: none; }
.am button { font: inherit; color: inherit; cursor: pointer; touch-action: manipulation; }
.aero-type { display: block; overflow: visible; }
/* The shared dialog styles its own text light on dark. */
.am p, .am h1, .am h3 { margin: 0; color: inherit; font-size: inherit; line-height: inherit; letter-spacing: 0; }

/* buttons */
.am-big { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-height: 58px;
  padding: 9px 30px 10px; border: 4px solid var(--line); border-radius: 34px;
  background: linear-gradient(#a4ec8e, #49c374 46%, #279e5b); transition: translate .08s, scale .15s;
  box-shadow: inset 0 3px 0 #ffffff8c, inset 0 -6px 0 #0000001f, 0 7px 0 var(--line), 0 14px 18px #4a271050; }
.am-big .aero-type { height: 40px; width: auto; max-width: 100%; }
.am-big small { font-size: 14px; font-weight: 900; color: #0d4d2b; line-height: 1; }
.am-round { flex: none; display: grid; place-items: center; width: 62px; height: 62px; padding: 0; border: 4px solid var(--line);
  border-radius: 50%; background: radial-gradient(circle at 36% 28%, #fffefa, #ffe6b6 75%); transition: translate .08s, scale .15s;
  box-shadow: inset 0 -5px 0 #b9762f47, 0 6px 0 var(--line), 0 11px 14px #4a271045; }
.am-round img { width: 68%; height: 68%; object-fit: contain; }
.am-big:hover, .am-round:hover { scale: 1.05; }
.am-big:active, .am-round:active { translate: 0 4px; box-shadow: inset 0 -3px 0 #0000001f, 0 2px 0 var(--line); }
.am button:focus-visible, .am a:focus-visible { outline: 4px solid #fff; outline-offset: 3px; }
.am-chip { position: absolute; top: calc(14px + var(--safe-t)); right: calc(14px + var(--safe-r)); z-index: 3; display: flex;
  align-items: center; gap: 6px; height: 40px; padding: 0 16px 0 0; border: 3px solid var(--line); border-radius: 30px;
  background: #fff4da; box-shadow: 0 5px 0 #4a271066; font-weight: 900; font-size: 20px; font-variant-numeric: tabular-nums; }
.am-chip img { width: 48px; height: 48px; margin-left: -10px; }
.am-row { display: flex; align-items: center; justify-content: center; gap: 18px; }
.am-ribbon { position: relative; margin: 0; }
.am-ribbon img { display: block; width: 100%; }
.am-ribbon .aero-type { position: absolute; left: 19%; width: 62%; top: 15%; height: 50%; }

/* title */
.am-title { display: flex; flex-direction: column; align-items: center;
  padding: calc(10px + var(--safe-t)) calc(14px + var(--safe-r)) calc(22px + var(--safe-b)) calc(14px + var(--safe-l)); }
.am-home { position: absolute; top: calc(12px + var(--safe-t)); left: calc(14px + var(--safe-l)); z-index: 3; width: 48px; height: 48px; }
.am .am-logo { position: relative; z-index: 2; flex: none; width: min(600px, 62vw, 82vh); margin: 0; animation: am-drop .6s cubic-bezier(.3,1.5,.5,1) both, am-sway 7s ease-in-out .6s infinite; }
.am-logo img { display: block; width: 100%; }
.am-logo span { position: absolute; left: 11%; width: 78%; top: 17%; }
.am-logo .aero-type { width: 100%; height: auto; }
.am-stage { position: relative; flex: 1 1 0; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; }
.am-stage::before { content: ""; position: absolute; bottom: 0; left: 50%; width: min(340px, 56%); height: 30px; translate: -70% 30%;
  border-radius: 50%; background: radial-gradient(closest-side, #5a2c0a80, transparent); animation: am-shade 3.4s ease-in-out infinite; }
.am-hero { position: relative; max-width: min(760px, 96%); max-height: 100%; min-height: 0; object-fit: contain; animation: am-float 3.4s ease-in-out infinite; }
.am-menu { flex: none; display: flex; align-items: center; justify-content: center; gap: 30px; }
.am-menu .am-big { min-width: min(280px, 60vw); min-height: 84px; }
.am-menu .am-big .aero-type { height: 52px; }

/* room map */
.am-map .am-back, .am-map > .am-round { position: absolute; top: calc(12px + var(--safe-t)); left: calc(14px + var(--safe-l)); z-index: 3; width: 54px; height: 54px; }
.am-map .am-ribbon { position: absolute; top: calc(6px + var(--safe-t)); left: 50%; translate: -50% 0; width: min(440px, 52vw, 90vh); z-index: 2; }
.am-path { --node: clamp(46px, min(7.6vw, 13vh), 96px); position: absolute; inset: calc(72px + var(--safe-t)) calc(8px + var(--safe-r)) calc(14px + var(--safe-b)) calc(8px + var(--safe-l)); }
.am-path svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: #fffaea;
  stroke-width: 9px; stroke-linecap: round; stroke-dasharray: 0 20; filter: drop-shadow(0 3px 0 #4a271080); }
.am-path svg.am-tall { display: none; }
.am-node { position: absolute; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); translate: -50% -50%; width: var(--node); height: var(--node);
  padding: 0; border: 4px solid var(--line); border-radius: 50%; background: radial-gradient(circle at 36% 28%, #fffefa, #ffdf9f 80%);
  box-shadow: 0 0 0 5px #c98d4e, 0 0 0 8px var(--line), 0 12px 0 5px #4a271055; transition: scale .15s; }
.am-node:hover { scale: 1.07; }
.am-node b { display: block; font-size: calc(var(--node) * .46); font-weight: 900; line-height: 1; }
.am-node.is-locked { background: radial-gradient(circle at 36% 28%, #f4ece0, #c9b394 80%); box-shadow: 0 0 0 5px #a98762, 0 0 0 8px var(--line), 0 12px 0 5px #4a271055; }
.am-node.is-locked b { opacity: .55; translate: 0 -8%; }
.am-node.is-current { background: radial-gradient(circle at 36% 28%, #fff, #ffd34d 80%); }
.am-node.is-current::after { content: ""; position: absolute; inset: -18px; border: 6px solid #ffd23f; border-radius: 50%;
  box-shadow: 0 0 20px 6px #fff0a0; pointer-events: none; animation: am-ring 1.4s ease-out infinite; }
.am-node.is-boss { --node: clamp(64px, min(10.5vw, 18vh), 132px); background: radial-gradient(circle at 36% 28%, #fff3ee, #f59a80 85%); }
.am-node.is-boss.is-locked { filter: saturate(.55); }
.am-lock { position: absolute; left: 50%; bottom: -10%; translate: -50% 0; width: 42%; }
.am-nstars { position: absolute; left: 50%; top: 76%; translate: -50% 0; display: flex; }
.am-nstars img { width: calc(var(--node) * .4); }
.am-nstars .s1 { translate: 0 18%; }
.am-here { position: absolute; left: 50%; bottom: 88%; translate: -50% 0; width: calc(var(--node) * .92); aspect-ratio: 1;
  background: var(--face) center / contain no-repeat; animation: am-hop 1s ease-in-out infinite; }
.am-ship { position: absolute; left: 50%; bottom: 84%; translate: -50% 0; width: 96%; animation: am-float 3s ease-in-out infinite; }
.is-boss .am-here { left: -6%; bottom: 44%; }
.am .am-note { position: absolute; left: 50%; bottom: calc(14px + var(--safe-b)); translate: -50% 0; padding: 8px 18px; border-radius: 20px;
  border: 3px solid var(--line); background: #fff4da; font-weight: 900; white-space: nowrap; opacity: 0; pointer-events: none; }
.am .am-note.is-on { animation: am-note 1.9s both; }

/* sheets and cards */
.am-sheet { display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: calc(8px + var(--safe-t)) calc(12px + var(--safe-r)) calc(14px + var(--safe-b)) calc(12px + var(--safe-l)); }
.am-sheet:not(.am-full) { background: #3a230f8c; }
.am-card { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 12px;
  width: min(430px, 100%); max-height: calc(100% - 46px); margin-top: 40px; padding: 52px 20px 22px; border: 5px solid #d39a58;
  outline: 3px solid var(--line); border-radius: 30px; background: linear-gradient(#fffaef, #ffe8c2);
  box-shadow: 0 10px 0 3px #8a5a30, 0 26px 46px #2a160670; animation: am-pop .35s cubic-bezier(.3,1.5,.5,1) both; }
.am-card > .am-ribbon { position: absolute; top: -56px; left: 50%; translate: -50% 0; width: min(390px, 104%); }
.am .am-sub { font-size: 16px; font-weight: 800; color: #84502a; text-wrap: balance; text-align: center; }
.am-link { padding: 6px 10px; border: 0; background: none; font-size: 14px; font-weight: 800; color: #9a6436 !important; text-decoration: underline; }
.am-link.is-sure { color: #c0392b !important; }
.am-switches { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.am-switch { display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 4px 10px; border: 2px solid #e3b879;
  border-radius: 16px; background: #fff; text-align: left; font-weight: 800 !important; font-size: 17px !important; }
.am-switch img { width: 34px; height: 34px; object-fit: contain; }
.am-switch span { flex: 1; }
.am-switch i { position: relative; flex: none; width: 58px; height: 32px; border: 3px solid var(--line); border-radius: 20px; background: #d9c3a3; transition: background .15s; }
.am-switch i::after { content: ""; position: absolute; top: 1px; left: 1px; width: 24px; height: 24px; border-radius: 50%; background: #fff8ea;
  box-shadow: 0 2px 0 #4a271066; transition: translate .15s; }
.am-switch[aria-checked=true] i { background: #43bd74; }
.am-switch[aria-checked=true] i::after { translate: 26px 0; }
.am-switch:disabled { opacity: .5; cursor: default; }
.am-card .am-big[data-go=resume] { width: 100%; }

/* results */
.am-stars3, .am-card > [class=am-stars3] { display: flex; align-items: flex-end; justify-content: center; gap: 4px; }
.am-stars3 img { width: 86px; animation: am-star .5s cubic-bezier(.3,2,.5,1) both; }
.am-stars3 .s0 { animation-delay: .38s; rotate: -10deg; }
.am-stars3 .s1 { width: 108px; margin-bottom: 8px; animation-delay: .71s; }
.am-stars3 .s2 { animation-delay: 1.04s; rotate: 10deg; }
.am-checks { list-style: none; width: 100%; margin: 0; padding: 4px 14px; border: 2px solid #e3b879; border-radius: 18px; background: #fff; }
.am-checks li { display: flex; align-items: center; gap: 10px; padding: 5px 0; font-weight: 900; font-size: 16px; color: #a58a6d; }
.am-checks li + li { border-top: 2px solid #f4dfb9; }
.am-checks li.is-done { color: var(--ink); }
.am-checks img { width: 28px; height: 28px; object-fit: contain; }
.am-score { display: flex; flex-direction: column; align-items: center; min-width: 210px; padding: 5px 22px 7px; border: 3px solid var(--line);
  border-radius: 18px; background: linear-gradient(#a8692f, #8a5122); color: #fff6dd; }
.am-score b { will-change: transform; } /* the count-up repaints only itself */
.am-score b { font-size: 34px; font-weight: 900; line-height: 1.1; font-variant-numeric: tabular-nums; text-shadow: 0 3px 0 var(--line); }
.am-score small { font-size: 13px; font-weight: 900; color: #ffd95c; }
.am-friend { position: absolute; z-index: 3; left: max(1%, calc(50% - 430px)); bottom: 6%; width: min(250px, calc(50% - 215px));
  animation: am-float 2.6s ease-in-out infinite; }
.am-confetti { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.am-confetti i { position: absolute; top: -20px; left: calc(var(--l) * 1%); width: 10px; height: 16px; border-radius: 3px;
  background: hsl(var(--h) 82% 62%); animation: am-fall var(--t) var(--d) linear 2 both; }

/* how to play */
.am-card.aero-help { width: min(580px, 100%); height: 100%; gap: 10px; padding-inline: 16px; }
.aero-help .aero-rules { flex: 1 1 0; min-height: 0; width: 100%; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y;
  padding: 0 8px; text-align: left; font-size: 15px; font-weight: 600; line-height: 1.42; scrollbar-color: #c98d4e transparent; }
.am .aero-rules h3 { margin: 12px 0 4px; color: #126e5e; font-size: 17px; line-height: 1.25; }
.am .aero-rules p { margin: 4px 0 9px; text-wrap: pretty; }
.aero-rules ul { margin: 2px 0 9px; padding-left: 20px; }
.aero-rules li { margin: 3px 0; text-wrap: pretty; }
.aero-help .am-big { min-width: 200px; }

/* in-game pause button */
.aero-pause { position: absolute; z-index: 14; top: calc(12px + env(safe-area-inset-top)); right: calc(12px + env(safe-area-inset-right));
  width: 54px; height: 54px; border: 4px solid #4a2710; border-radius: 50%; cursor: pointer; touch-action: manipulation;
  background: linear-gradient(90deg, transparent 31%, #6b3a17 31% 43%, transparent 43% 57%, #6b3a17 57% 69%, transparent 69%) center / 100% 44% no-repeat,
    radial-gradient(circle at 36% 28%, #fffefa, #ffd996 80%);
  box-shadow: 0 5px 0 #4a2710, 0 9px 12px #4a271040; }
.aero-pause:active { translate: 0 3px; box-shadow: 0 2px 0 #4a2710; }

@keyframes am-pop { from { opacity: 0; transform: perspective(900px) translateY(40px) rotateX(-34deg) scale(.86); } }
@keyframes am-sway { 0%, 100% { transform: perspective(900px) rotateY(0); } 30% { transform: perspective(900px) rotateY(7deg); } 70% { transform: perspective(900px) rotateY(-7deg); } }
@keyframes am-drop { from { opacity: 0; translate: 0 -34px; } }
@keyframes am-shade { 50% { scale: .84; opacity: .7; } }
@keyframes am-float { 50% { transform: translateY(-9px); } }
@keyframes am-hop { 50% { transform: translateY(-12%); } }
@keyframes am-ring { from { opacity: 1; scale: .92; } to { opacity: 0; scale: 1.2; } }
@keyframes am-in { from { opacity: 0; translate: 0 12px; } }
@keyframes am-fade { from { opacity: 0; } }
@keyframes am-veil { to { opacity: 0; scale: 1.08; } }
@keyframes am-star { from { opacity: 0; scale: 2.2; rotate: -60deg; } }
@keyframes am-note { 0%, 100% { opacity: 0; } 8%, 78% { opacity: 1; } }
@keyframes am-fall { to { translate: 0 110vh; rotate: 620deg; } }

@media (orientation: portrait) {
  .am .am-logo { width: min(94vw, 560px, 68vh); margin-top: 56px; }
  .am-menu { flex-direction: column; gap: 24px; }
  .am-menu .am-big { min-width: min(300px, 74vw); }
  .am-hero { max-width: 100%; }
  .am-map .am-ribbon { top: calc(64px + var(--safe-t)); width: min(380px, 82vw); }
  .am-path { --node: clamp(48px, 15vw, 92px); inset: calc(150px + var(--safe-t)) calc(8px + var(--safe-r)) calc(16px + var(--safe-b)) calc(8px + var(--safe-l)); }
  .am-path svg.am-wide { display: none; }
  .am-path svg.am-tall { display: block; }
  .am-node { left: calc(var(--px) * 1%); top: calc(var(--py) * 1%); }
  .am-node.is-boss { --node: clamp(70px, 21vw, 126px); }
  .am-friend { left: 50%; bottom: auto; top: calc(6px + var(--safe-t)); translate: -50% 0; width: min(190px, 38vw); height: 17vh; object-fit: contain; z-index: 1; }
  .am-clear .am-card, .am-lose .am-card { margin-top: 15vh; max-height: calc(100% - 15vh - 12px); }
}
@media (max-height: 520px) and (orientation: landscape) {
  .am .am-logo { width: min(330px, 44vw); }
  .am-title { padding-bottom: calc(14px + var(--safe-b)); }
  .am-menu { gap: 18px; }
  .am-menu .am-big { min-width: 210px; min-height: 62px; }
  .am-menu .am-big .aero-type { height: 32px; }
  .am-menu .am-round { width: 52px; height: 52px; }
  .am-map .am-ribbon { width: min(270px, 40vw); }
  .am-path { --node: clamp(40px, 12vh, 60px); inset: 62px 6px 8px; }
  .am-node { border-width: 3px; box-shadow: 0 0 0 3px #c98d4e, 0 0 0 5px var(--line), 0 7px 0 3px #4a271055; }
  .am-node.is-boss { --node: clamp(52px, 16vh, 80px); }
  .am-card { gap: 6px; margin-top: 24px; width: min(490px, 100%); max-height: calc(100% - 26px); padding: 34px 16px 12px; }
  .am-card > .am-ribbon { top: -36px; width: 270px; }
  .am-switches { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .am-switch { min-height: 44px; font-size: 14px !important; gap: 6px; white-space: nowrap; }
  .am-switch:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .am-switch img { width: 26px; height: 26px; }
  .am-card .am-big { min-height: 46px; padding-block: 5px; }
  .am-card .am-big .aero-type { height: 26px; }
  .am-card .am-round { width: 48px; height: 48px; }
  .am-clear .am-card { display: grid; grid-template-columns: 1fr 1fr; align-items: center; width: min(560px, 100%); column-gap: 12px; }
  .am-clear .am-sub { grid-column: 1; }
  .am-clear .am-stars3 { grid-column: 1; }
  .am-clear .am-checks { grid-column: 2; grid-row: 1 / span 2; }
  .am-clear .am-score { grid-column: 2; grid-row: 3; min-width: 0; }
  .am-clear .am-score b { font-size: 24px; }
  .am-clear .am-card > .am-row { grid-column: 1 / -1; margin-top: 4px; }
  .am-clear .am-sub { grid-row: 2; }
  .am-clear .am-stars3 { grid-row: 1; }
  .am-clear .am-sub + .am-checks { grid-row: 1 / span 2; }
  .am-stars3 img { width: 56px; }
  .am-stars3 .s1 { width: 70px; }
  .am-checks li { padding: 3px 0; font-size: 14px; }
  .am-checks img { width: 22px; height: 22px; }
  .am-friend { display: none; }
  .am-card.aero-help { height: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .am *, .am, .am *::after { animation-duration: .01s !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; }
  .am-confetti, .am-veil { display: none; }
}
`,an=.42,sn=.72,We=()=>T;function on(i){const t=O.getSettings();return i==="vibration"?t.haptics:!T.isMuted()&&(i==="music"?t.musicVolume:t.sfxVolume)>0}function nn(i,t){if(i==="vibration"){We().haptics=t,O.updateSettings({haptics:t});return}t&&T.isMuted()&&(xs(i==="music"?"effects":"music",!1),T.toggleMute()),xs(i,t)}function xs(i,t){i==="music"?O.updateSettings({musicVolume:We().musicVol=t?an:0}):O.updateSettings({sfxVolume:We().sfxVol=t?sn:0}),We().applyVolumes()}const gs="retro5_2026_v1";function rn(){try{const i=JSON.parse(localStorage.getItem(gs)??"{}");i.games&&delete i.games["aero-pop"],localStorage.setItem(gs,JSON.stringify(i)),localStorage.removeItem("retro5_aero_tutorial")}catch{}}function ln(i){const t=Math.max(0,Math.min(3,Math.trunc(i))),e=[0,1,2].map(a=>I(a<t?"star":"hole",`s${a}`)).join("");return`<div class="am-rcard-stars" aria-label="${t} of 3 stars">${e}</div>`}function cn(i,t,e,a,s,o){const r=o?"Beat the Baron":"Pop every critter";return`<div class="am am-rcard-bg" data-rcard-bg>
    <section class="am-card am-rcard" role="dialog" aria-modal="true" aria-label="Room ${i}: ${t}">
      <header class="am-ribbon">${I("ribbon")}${ct(`ROOM ${i}`)}</header>
      <div class="am-rcard-shot">${I(`room-${i}`)}</div>
      <h2 class="am-rcard-name">${t}</h2>
      <p class="am-sub am-rcard-sub">${e}</p>
      ${ln(a)}
      <ul class="am-rcard-goals">
        <li>${r}</li>
        <li>No bumps</li>
        <li>Chain ${s}</li>
      </ul>
      <div class="am-row am-rcard-actions">
        <button type="button" class="am-round" data-rcard="close" aria-label="Close" title="Close">${I("back")}</button>
        <button type="button" class="am-big" data-rcard="play" id="r5-room-play-btn">${ct("PLAY")}</button>
      </div>
    </section>
  </div>`}function ft(){T.unlock(),T.tone(430,760,.07,"triangle",.5,"ui-tap")}function hn(i){const t=740*[1,1.26,1.5][i%3];T.tone(t,t*1.5,.2,"sine",.55)}function dn(){T.unlock(),T.tone(220,150,.12,"triangle",.6,"ui-deny")}const Se=[["Get close and face a critter. Only a flying bubble catches it.","Let the wind gather trapped critters, then pop them together."],["Hold JUMP as you land on an empty bubble to bounce higher.","Bounce off floating bubbles to reach the top shelves safely."],["Pop a water bubble up high so the wave sweeps the shelves.","Watch the open center floor: falling through wraps to the top."],["Pop a lightning bubble when critters line up on the same row.","Stay moving past the center shelf so the slinger misses you."],["Pop a fire bubble above a busy shelf to coat it in flames.","Trap the top slingers first before the funnel gets crowded."],["Two winds pull bubbles left and right: clear one side first.","Use water and lightning bubbles to clear across both sides."],["Drop through the floor gap to reappear cleanly at the top.","Bubbles sweep to the right: wait there for a clean group pop."],["Pop lightning, water, and fire bubbles as they float upward.","Keep under 14 empty bubbles or the oldest ones start popping."],["Pop trapped critters early: escaped ones turn grumpy and fast.","Use rising lightning bubbles to zap slingers across the rows."],["Pop element bubbles when the Baron flies into their path.","Keep moving when the Baron aims flasks or prepares to dash."]];function pn(i,t){const e=Math.abs(Math.trunc(t.tries))%2;if(t.boss)return Se[Se.length-1][e];const a=Math.max(0,Math.min(Se.length-1,Math.trunc(i)));return Se[a][e]}const Di=matchMedia("(pointer: coarse), (max-width: 900px)"),da=i=>i[Di.matches?1:0],bs=i=>`<ul>${i.map(t=>`<li>${t}</li>`).join("")}</ul>`;class fn extends No{constructor(t,e,a,s){super(t),this.conf=t,this.quit=e,this.practice=a,this.play=s;const o=document.createElement("style");o.textContent=en+tn,document.head.append(o),Qo();const r=document.createElement("button");r.type="button",r.className="aero-pause",r.setAttribute("aria-label","Pause"),r.onclick=()=>{ft(),t.onPauseToggle(!0)},this.stageWrap.append(r),Di.addEventListener("change",()=>{this.screen==="help"&&this.showHelp()})}screen=null;listeners=new AbortController;cardListeners=null;timers=[];rafId=0;tries=new Map;get covered(){return this.screen==="title"||this.screen==="map"}get modal(){return this.stageWrap.querySelector(".r5-modal")}cleanup(){this.listeners.abort(),this.cardListeners?.abort(),this.cardListeners=null;for(const t of this.timers.splice(0))clearTimeout(t);this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0)}present(t,e,a){this.cleanup(),this.listeners=new AbortController,this.screen=t,this.appEl.dataset.screen=t,this.stageWrap.querySelector(".r5-modal-backdrop").classList.remove("is-hidden");const s=this.modal;s.innerHTML=e,s.scrollTop=0;for(const o of s.querySelectorAll("[data-go]")){const r=a[o.dataset.go];r&&(o.onclick=()=>{ft(),r()})}return s}hideModal(){super.hideModal(),this.listeners&&(this.screen&&this.modal.querySelector(".am-full")&&this.lift(),this.cleanup(),this.screen=null,delete this.appEl.dataset.screen)}lift(){const t=document.createElement("div");t.className="am-veil",t.onanimationend=()=>t.remove(),window.setTimeout(()=>t.remove(),700),this.appEl.append(t)}stars(){return O.getProgress("aero-pop").starsByStage}enter(t){this.hideModal(),this.conf.onStartStage(t)}showTitleScreen(){this.quit();const t=ds(this.stars(),Q.length);this.present("title",Do(this.stars(),Q.length,t),{play:()=>this.enter(t),map:()=>this.showMap(),help:()=>this.showHelp(),settings:()=>this.showSettings()}).querySelector("#r5-play-btn").focus({preventScroll:!0})}showMap(t){this.quit();const e=this.stars(),a=Q.map(l=>l.name),s=ds(e,a.length),o=Qa(e,a.length),r=this.present("map",Wo(e,a,s),{title:()=>this.showTitleScreen()}),n=r.querySelector(".am-note");for(const l of r.querySelectorAll(".am-node")){const c=Number(l.dataset.room);l.onclick=()=>{if(c>=o){dn(),n.textContent=`Clear room ${o} first`,n.classList.remove("is-on"),n.offsetWidth,n.classList.add("is-on"),l.animate([{translate:"-6px"},{translate:"6px"},{translate:"-3px"},{translate:"0"}],260);return}ft(),this.openRoomCard(r,c,l)}}if(t!==void 0&&t>=0&&t<o){const l=r.querySelector(`.am-node[data-room="${t}"]`)??void 0;this.openRoomCard(r,t,l)}else r.querySelector(".is-current")?.focus({preventScroll:!0})}openRoomCard(t,e,a){if(this.cardListeners)return;const s=Q[e];if(!s)return;const o=this.stars()[e]??0,r=document.createElement("template");r.innerHTML=cn(s.id,s.name,s.subtitle,o,Dt(s),!!s.boss);const n=r.content.firstElementChild,l=t.querySelector(".am-map");l&&(l.inert=!0),t.append(n);const c=new AbortController;this.cardListeners=c;const h=c.signal;let d=!1;const p=()=>{if(d)return;d=!0,c.abort(),this.cardListeners===c&&(this.cardListeners=null),n.classList.add("is-closing");const u=()=>{n.remove(),l&&(l.inert=!1),a?.focus({preventScroll:!0})};this.timers.push(window.setTimeout(u,140))};n.querySelector('[data-rcard="close"]').addEventListener("click",()=>{ft(),p()},{signal:h}),n.addEventListener("click",u=>{u.target===n&&(ft(),p())},{signal:h}),window.addEventListener("keydown",u=>{u.repeat||u.key!=="Escape"||(u.preventDefault(),u.stopImmediatePropagation(),ft(),p())},{capture:!0,signal:h});const f=n.querySelector('[data-rcard="play"]');f.addEventListener("click",()=>{ft(),this.enter(e)},{signal:h}),f.focus({preventScroll:!0})}showHelp(){const t=Ui,e=`<div class="am am-sheet am-full"><section class="am-card aero-help" aria-label="${t.title}">
      <header class="am-ribbon">${I("ribbon")}${ct(t.title)}</header>
      <div class="aero-rules" tabindex="0">
        <p>${da(t.controls)}</p>
        <h3>${t.when}</h3>
        <p><strong>${da(t.trigger)}</strong></p>
        ${bs(t.timing)}
        <p>${t.auto}</p>
        <h3>${t.catchHeading}</h3>
        ${bs(t.catching)}
        <h3>${t.chainHeading}</h3>
        <p>${t.chain} ${da(t.bounce)}</p>
      </div>
      <div class="am-row">
        <button type="button" class="am-round" data-go="back" aria-label="${t.back}" title="${t.back}">${I("back")}</button>
        <button type="button" class="am-big r5-btn-primary" data-go="practice">${ct(t.practice)}</button>
      </div>
    </section></div>`;this.present("help",e,{back:()=>this.showTitleScreen(),practice:()=>{this.hideModal(),this.practice()}}).querySelector(".aero-rules").focus({preventScroll:!0})}soundSwitches(t){const e={music:["music","Music"],effects:["sound","Sound effects"],vibration:["vibrate","Vibration"]};return t.map(a=>({key:a,icon:e[a][0],label:e[a][1],on:on(a)}))}autoSwitch(){return{key:"auto",icon:"wind",label:"Auto-bubble",on:O.getSettings().autoAction["aero-pop"],locked:this.play.practicing()}}wireSwitches(t){for(const e of t.querySelectorAll("[data-switch]"))e.onclick=()=>{const a=e.dataset.switch,s=e.getAttribute("aria-checked")!=="true";a==="auto"?this.appEl.querySelector(".r5-bar-group:last-child button:first-child").click():nn(a,s),e.setAttribute("aria-checked",String(s)),ft()}}showSettings(){const t="vibrate"in navigator?["music","effects","vibration"]:["music","effects"];let e=!1;const a=this.present("settings",Vo([...this.soundSwitches(t),this.autoSwitch()]),{back:()=>this.showTitleScreen(),erase:()=>{const s=a.querySelector(".am-link");if(!e){e=!0,s.textContent="Tap again to erase stars and scores",s.classList.add("is-sure");return}rn(),s.textContent="Progress erased",s.disabled=!0}});this.wireSwitches(a)}showPauseModal(){const t=this.play.room(),e=()=>{this.hideModal(),this.conf.onPauseToggle(!1)},a=this.present("pause",Yo(t+1,Q[t].name,[...this.soundSwitches(["music","effects"]),this.autoSwitch()]),{resume:e,retry:()=>{e(),this.conf.onRetry()},map:()=>{e(),this.showMap()}});this.wireSwitches(a);const s=r=>{r.repeat||r.code!=="KeyP"&&r.code!=="Escape"||(r.stopImmediatePropagation(),e())},o=this.listeners.signal;this.timers.push(window.setTimeout(()=>window.addEventListener("keydown",s,{capture:!0,signal:o})))}showClear(t){const e=Q.length,a=t.last?Zo(t,this.stars(),e):Xo(t),s=this.present("clear",a,{retry:()=>{this.hideModal(),this.conf.onRetry()},next:()=>{this.hideModal(),this.conf.onNext()},map:()=>this.showMap(),title:()=>this.showTitleScreen()});if(t.last)for(const c of s.querySelectorAll("[data-end-room]")){const h=Number(c.dataset.endRoom);c.onclick=()=>{ft(),this.showMap(h)}}for(let c=0;c<t.stars;c++)this.timers.push(window.setTimeout(()=>hn(c),380+c*330));const o=s.querySelector("[data-score]"),r=performance.now(),n=this.listeners.signal,l=c=>{const h=Math.min(1,Math.max(0,(c-r-350)/900));o.textContent=Math.round(t.score*(1-(1-h)**3)).toLocaleString("en-US"),h<1&&!n.aborted?this.rafId=requestAnimationFrame(l):this.rafId=0};this.rafId=requestAnimationFrame(l)}showLoseModal(t){T.stopBgm();const e=this.play.room(),a=this.tries.get(e)??0;this.tries.set(e,a+1);const s=pn(e,{boss:!!Q[e]?.boss,tries:a});this.present("lose",Ko(t.reason,t.score,O.getProgress("aero-pop").highScore,s),{retry:()=>{this.hideModal(),T.startBgm("aero-pop"),this.conf.onRetry()},map:()=>this.showMap()})}}const Ke=2100,ys=450,ut={curtain:"open",board:"hidden",word:null,holding:!1},Wi={...ut,curtain:"closed",holding:!0},Vi={...Wi,curtain:"opening"},Yi={...Vi,board:"shown"},un={...Yi,curtain:"open"},Xi={...ut,word:"READY",holding:!0},mn={...Xi,board:"leaving"},vs={...ut,word:"POP!"};function Ba(i,t){return t==="none"?ut:t==="retry"?i<ys?vs:ut:i<120?Wi:i<200?Vi:i<640?Yi:i<1500?un:i<1680?mn:i<Ke?Xi:i<Ke+ys?vs:ut}function xn(i,t){return i>=250&&Ba(i,t).holding?Ke:i}function gn(i){const t=I("star");return`<section class="aero-intro-board">
    ${ct("ROOM "+i.id,{color:"#ffca4c"})}
    <b>${i.name}</b>
    <ul>
      <li>${t}${i.boss?"Beat the Baron":"Pop every critter"}</li>
      <li>${t}No bumps</li>
      <li>${t}Chain ${Dt(i)}</li>
    </ul>
  </section>`}class bn{constructor(t,e){this.app=t,this.wrap=e,this.layer.className="aero-intro"}layer=document.createElement("div");reduced=matchMedia("(prefers-reduced-motion: reduce)");kind="none";state=ut;elapsed=0;directions=0;tapped=!1;paused=!1;animations=[];start(t,e){this.stop(),!(e==="none"||document.hidden)&&(this.kind=e,this.elapsed=this.directions=0,this.paused=this.tapped=!1,e==="full"&&(this.layer.innerHTML=`<div class="aero-curtains"><i></i><i></i></div>${gn(t)}`,this.app.addEventListener("pointerdown",this.tap,!0)),document.addEventListener("visibilitychange",this.visibility),this.wrap.append(this.layer),this.show(Ba(0,e)))}visibility=()=>{document.hidden&&this.stop()};tap=t=>{this.paused||t.target.closest(".aero-pause, .r5-modal-backdrop")||(this.tapped=!0)};step(t,e,a){if(this.kind==="none")return!1;if(this.paused)return this.state.holding;const s=Math.round(this.elapsed);let o=s;if(this.state.holding){const c=(e.left?1:0)|(e.right?2:0)|(e.up?4:0)|(e.down?8:0),h=this.tapped||e.jumpPressed||e.actionAPressed||e.actionBPressed||(c&~this.directions)!==0;this.directions=c,this.tapped=!1,h&&(o=xn(s,this.kind))}this.elapsed=o===s?this.elapsed+t*1e3:o;const r=Math.round(this.elapsed),n=Ba(r,this.kind);this.state.holding&&!n.holding&&(this.app.removeEventListener("pointerdown",this.tap,!0),a()),n!==this.state&&this.show(n);const l=(this.kind==="full"?Ke:0)+100;return s<l&&r>=l&&T.tone(1175,1397,.17,"sine",.4),n.holding}show(t){if(t===ut)return this.stop();const e=this.state;this.state=t;const a=this.reduced.matches;if(t.curtain!==e.curtain){const s=this.layer.querySelector(".aero-curtains");t.curtain==="open"&&s.remove(),t.curtain==="opening"&&(T.tone(138,185,.38,"triangle",.38),s.querySelectorAll("i").forEach((o,r)=>{this.animations.push(o.animate(a?{opacity:[1,0]}:{translate:["0",r?"100%":"-100%"]},{duration:520,easing:"ease-in-out",fill:"forwards"}))}))}if(t.board!==e.board){const s=this.layer.querySelector(".aero-intro-board");if(t.board==="hidden")s.remove();else{const o=t.board==="shown",r={opacity:o?[0,1]:[1,0]};a||(r.translate=o?["0 -60vh","0 0"]:["0 0","0 -60vh"]),this.animations.push(s.animate(r,{duration:o?340:180,easing:o?"cubic-bezier(.2,.8,.4,1.08)":"ease-in",fill:"forwards"}))}}if(t.word&&t.word!==e.word){const s=t.word==="POP!";this.layer.querySelector(".aero-intro-word")?.remove(),this.layer.insertAdjacentHTML("beforeend",ct(t.word,{cls:"aero-intro-word",color:s?"#ffcd48":"#fff2d8"})),s?(T.tone(880,1047,.13,"triangle",.44),a||this.animations.push(this.layer.lastElementChild.animate({scale:[.6,1.12,1]},{duration:260,easing:"ease-out"}))):T.tone(587,587,.2,"sine",.4)}}setPaused(t){this.paused=t,this.tapped=!1;for(const e of this.animations)t&&e.playState==="running"&&e.pause(),!t&&e.playState==="paused"&&e.play()}stop(){if(this.kind!=="none"){this.kind="none",this.state=ut,this.app.removeEventListener("pointerdown",this.tap,!0),document.removeEventListener("visibilitychange",this.visibility);for(const t of this.animations)t.cancel();this.animations.length=0,this.layer.remove(),this.layer.replaceChildren()}}}const yn=`
.aero-lesson, .aero-practice :is(.r5-controls-hint, .aero-card),
.aero:has(.r5-modal-backdrop:not(.is-hidden)) .aero-lesson { display: none; }
.aero-practice { --lesson-space: 64; }
.aero-practice .r5-icon-btn:disabled { cursor: default; background: #f5dfc2; color: #6e4527; }
.aero-practice .aero-lesson {
  position: absolute; z-index: 16; left: 50%; transform: translateX(-50%); top: 10px;
  display: flex; align-items: center; gap: 12px; width: min(540px, 100% - 360px);
  padding: 8px 9px 8px 14px; border: 3px solid var(--wood-dark); border-radius: 19px;
  background: linear-gradient(#fffaf0, var(--cream)); box-shadow: 0 4px 0 #8a5a30;
  color: var(--ink); font-size: 16px; line-height: 1.25; font-weight: 700;
  pointer-events: none;
}
.aero-lesson b {
  flex: none; display: grid; place-items: center; width: 32px; height: 32px;
  color: white; background: #117969; border-radius: 50%; font-size: 19px;
}
.aero-lesson span { flex: 1; text-wrap: pretty; }
.aero-lesson button {
  pointer-events: auto; cursor: pointer; min-width: 44px; min-height: 44px;
  background: #f8dfb8; color: var(--ink); border: 1px solid #ce945a; border-radius: 12px;
  font: inherit; font-weight: 800; font-size: 14px; line-height: 1.1; padding: 4px 10px;
}
.aero-lesson button:hover { background: #ffedcc; }
.aero-lesson button:active { background: #f0c480; }
.aero[data-cue=move] .r5-tbtn-lg,
.aero[data-cue=left] [aria-label=Left], .aero[data-cue=right] [aria-label=Right],
.aero[data-cue=jump] .r5-tbtn-j,
.aero:is([data-cue=blow], [data-cue=trap]) .r5-tbtn-a,
.aero[data-cue=pop] .r5-tbtn-lg, .aero[data-cue=tips] .r5-tbtn-j {
  outline: 4px solid #ffb914; outline-offset: 2px; animation: aero-ring .62s ease-in-out infinite alternate;
}
@keyframes aero-ring {
  to { scale: 1.1; }
}
@media (prefers-reduced-motion: reduce) {
  .aero[data-cue] .r5-tbtn { animation: none; }
}
@media (orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 900px) {
  .aero-practice { --lesson-space: 0; }
  .aero-practice .aero-lesson {
    top: auto; bottom: clamp(7px, 5vh - 23px, 30px); width: min(540px, 100% - 18px);
    gap: 7px; padding: 5px 6px 5px 10px; font-size: 14px; line-height: 1.18;
    border-width: 2px; border-radius: 15px; box-shadow: 0 3px var(--wood-dark);
  }
  .aero-lesson button { flex: 0 0 80px; padding: 2px; font-size: 13px; }
  .aero-lesson b { display: none; }
}
@media (orientation: landscape) and (pointer: coarse), (orientation: landscape) and (max-width: 900px),
       (orientation: landscape) and (max-height: 520px) {
  .aero-practice { --lesson-space: 56; }
  .aero-practice .aero-lesson {
    width: min(300px, 100% - 300px); top: 3px; border-width: 2px; border-radius: 14px;
    padding: 3px 4px 3px 8px; gap: 5px; box-shadow: 0 2px var(--wood-dark);
    font-size: 13px; line-height: 15px;
  }
  .aero-lesson b { display: none; }
  .aero-lesson button { flex: 0 0 72px; padding: 2px; font-size: 13px; }
}
`,Te=Ui,Ki=matchMedia("(pointer: coarse), (max-width: 900px)"),vn=i=>i[Ki.matches?1:0],wn={move:1,jump:2,blow:3,trap:4,pop:5,tips:"✓"};class kn{constructor(t,e){this.shell=t;const a=document.createElement("style");a.textContent=yn,document.head.append(a),this.auto=t.appEl.querySelector(".r5-bar-group:last-child button:first-child"),this.banner.className="aero-lesson",this.number.setAttribute("aria-hidden","true"),this.prompt.setAttribute("role","status");const s=document.createElement("button");s.type="button",s.textContent=Te.skip,s.onclick=e,this.banner.append(this.number,this.prompt,s),t.stageWrap.append(this.banner)}banner=document.createElement("div");number=document.createElement("b");prompt=document.createElement("span");auto;autoLabel="";last="";update(t,e){const a=t?.step,s=t?.step==="move"?t.left?"right":t.right?"left":"move":a,o=s?s+Ki.matches:"";if(this.last===o)return!1;const r=!!this.last!=!!t;this.last=o;const n=this.shell.appEl;return r&&(n.classList.toggle("aero-practice",!!t),t&&(this.autoLabel=this.auto.textContent),this.auto.disabled=!!t,this.auto.textContent=t?Te.autoOff:this.autoLabel,this.auto.classList.toggle("is-on",e)),a&&s?(this.number.textContent=String(wn[a]),this.prompt.textContent=s==="pop"?Te.pop:vn(Te[s]),n.dataset.cue=s):(delete n.dataset.cue,this.prompt.textContent=""),r}}const ws="retro5_aero_tutorial";function Mn(i=()=>localStorage){let t=!1;return(e,a=!1)=>{if(e!==0)return!1;if(t)return a;t=!0;try{const s=i();if(s.getItem(ws)!==null)return a;s.setItem(ws,"1")}catch{}return!0}}const ks=new URLSearchParams(globalThis.location?.search??""),Ms=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,Ss=(i,t)=>ks.has(i)?ks.get(i)!=="0":t,Sn=[-.45,1,.75],et={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},Tn=1511695,W={touch:Ms,lite:Ss("lite",Ms),shadows:Ss("shadow",!0)},En={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},An={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Ln={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function Cn(i){const t=new DataView(i);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),s=20+e+8,o=n=>{const l=a.accessors[n],c=a.bufferViews[l.bufferView],h=En[l.componentType],d=c.byteStride?c.byteStride/h.BYTES_PER_ELEMENT:An[l.type];return{array:new h(i,s+(c.byteOffset??0)+(l.byteOffset??0),l.count*d),size:d,normalized:!!l.normalized}},r={};for(const n of a.nodes){const l=a.meshes[n.mesh],{attributes:c,indices:h}=l.primitives[0],d=new Li,p=o(c.POSITION),f=n.scale?.[0]??1,u=new Float32Array(p.array.length/p.size*3);for(let m=0,x=0;m<p.array.length;m+=p.size,x+=3)u[x]=p.array[m]*f,u[x+1]=p.array[m+1]*f,u[x+2]=p.array[m+2]*f;d.setAttribute("position",new la(u,3));for(const[m,x]of Object.entries(Ln)){const b=o(c[m]);d.setAttribute(x,new la(b.array,b.size,b.normalized))}d.setIndex(new la(o(h).array,1)),d.userData=l.extras??{},d.computeBoundingSphere(),r[l.name]=d}return r}const Pn=()=>location.pathname.includes("/games/")?"../models/":"./models/";class Qi extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}async function zn(i,t){const e=new Qi;return await Promise.all(t.map(async a=>{const s=async r=>{const n=await fetch(`${Pn()}${i}/${a}${r}.glb`),l=n.headers.get("content-type")??"";return n.ok&&!l.includes("text/html")?n.arrayBuffer():null},o=W.lite&&await s(".lite")||await s("");if(!o)throw new Error(`models/${i}/${a}.glb is missing: run node art/build.mjs ${i} ${a}`);for(const[r,n]of Object.entries(Cn(o))){if(e.has(r))throw new Error(`two models are called ${r}`);e.set(r,n)}})),e}ns.tonemapping_pars_fragment=ns.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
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
  }`);const Et=W.touch?4:8,$t=i=>new de(i),J={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Z(...Sn).normalize()},uSunColor:{value:$t(et.sun).multiplyScalar(et.sunPower)},uSky:{value:$t(et.sky).multiplyScalar(et.skyPower)},uBounce:{value:$t(et.bounce).multiplyScalar(et.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:$t(3818070)},uMirrorMid:{value:$t(15986922)},uMirrorHigh:{value:$t(6262736)},uPoolPos:{value:Array.from({length:Et},()=>new Xa(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:Et},()=>new Z)}};function $n({sun:i=et.sun,sunPower:t=et.sunPower,sky:e=et.sky,skyPower:a=et.skyPower,bounce:s=et.bounce,bouncePower:o=et.bouncePower,dir:r,mirror:n}={}){r&&J.uSunDir.value.set(...r).normalize(),n&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,c)=>J[l].value.set(n[c])),J.uSunColor.value.set(i).multiplyScalar(t),J.uSky.value.set(e).multiplyScalar(a),J.uBounce.value.set(s).multiplyScalar(o)}function Bn(i,t){J.uInkWidth.value=i*t}function Ts(i){i.toneMapping=Mo,i.toneMappingExposure=1,i.shadowMap.enabled=W.shadows,i.shadowMap.type=So,i.info.autoReset=!1}const sa=`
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
  uniform vec4 uPoolPos[${Et}];
  uniform vec3 uPoolCol[${Et}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${Et}; i++) {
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
`,Ji=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,Zi=`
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
      ${W.touch?`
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
`;function to({uniforms:i={},...t}){return new xe({lights:!0,uniforms:{...To.clone(Eo.lights),...J,...i},...t})}class In{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,e,a,s,{power:o=2,radius:r=4,life:n=.25,delay:l=0,rise:c=.02,flicker:h=0}={}){this.flashes.push({x:t,y:e,z:a,color:s,power:o,radius:r,life:n,born:this.now+l,rise:c,flicker:h}),this.flashes.length>64&&this.flashes.shift()}hold(t,e,a,s,o,r){this.held.push({x:t,y:e,z:a,color:s,level:o,radius:r})}frame(t,e){this.now=t,this.flashes=this.flashes.filter(o=>t-o.born<o.life);const a=this.held;for(const o of this.flashes){const r=t-o.born;if(r<0)continue;const n=r/o.life,l=o.flicker?1-o.flicker*(.5+.5*Math.sin(r*71+o.x)):1;a.push({x:o.x,y:o.y,z:o.z,color:o.color,radius:o.radius,level:o.power*Math.min(1,r/o.rise+.35)*(1-n)*(1-n)*l})}const s=o=>o.level*o.radius/(this.nearby+Math.hypot(o.x-e.x,o.z-e.z));a.length>Et&&a.sort((o,r)=>s(r)-s(o));for(let o=0;o<Et;o++){const r=a[o],n=J.uPoolPos.value[o],l=J.uPoolCol.value[o];r?(n.set(r.x,r.y,r.z,1/(r.radius*r.radius)),l.set(r.color[0]*r.level,r.color[1]*r.level,r.color[2]*r.level)):l.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const Qt={LEG_L:1,LEG_R:2,ARM_L:3,ARM_R:4},Rn=6.5,Ja=`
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
`,_n=`
  ${Ji}
  ${sa}
  ${Ja}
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
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${Rn.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Hn=`
  ${Zi}
  ${sa}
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
  }`;function jn(i={}){return to({vertexShader:_n,fragmentShader:Hn,...i})}function On({color:i=Tn,width:t=1,...e}={}){return new xe({...e,side:$a,shadowSide:$a,uniforms:{...J,uInk:{value:new de(i)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${Ja}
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
      }`})}let Es=null;function Un(){return Es??=new xe({side:$a,uniforms:{uTime:J.uTime},vertexShader:`
      uniform float uTime;
      ${Ja}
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
      }`}),Es}function eo(i,t=0,e=1/0){const a=new Li;for(const[s,o]of Object.entries(i.attributes))a.setAttribute(s,o);return a.setIndex(i.index),a.boundingSphere=i.boundingSphere,a.userData=i.userData,a.setDrawRange(t,e),a}const Nn=i=>eo(i,i.userData.skip??0),qn=i=>eo(i,0,i.userData.inkCount??1/0),As=Object.freeze({});class qt{constructor(t,e,a,{cap:s=48,outline:o=null,shadow:r=!0,order:n=0}={}){const l=Nn(e);this.cap=s,this.count=0;const c=d=>new Ka(new Float32Array(s*d),d).setUsage(Ye);this.anim=c(4),this.more=c(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new pe(l,a,s),this.mesh.instanceMatrix.setUsage(Ye),this.mesh.instanceColor=c(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let h=this.mesh;o&&(h=new pe(qn(l),o,s),h.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(h)),h.customDepthMaterial=Un(),h.castShadow=r;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=n,t.add(d)}begin(){this.count=0}add(t,e,a,s,o=As){if(this.count>=this.cap)return;const{tilt:r=0,roll:n=0}=o,l=o.scale??1,c=o.sx??l,h=o.sy??l,d=this.mesh.instanceMatrix.array,p=this.count*16,f=Math.cos(s),u=Math.sin(s),m=Math.cos(r),x=Math.sin(r),b=Math.cos(n),v=Math.sin(n),k=-f*x,y=-u*x;d[p]=f*m*c,d[p+1]=x*c,d[p+2]=u*m*c,d[p+3]=0,d[p+4]=(k*b-u*v)*h,d[p+5]=m*b*h,d[p+6]=(y*b+f*v)*h,d[p+7]=0,d[p+8]=(-u*b-k*v)*l,d[p+9]=-m*v*l,d[p+10]=(f*b-y*v)*l,d[p+11]=0,d[p+12]=t,d[p+13]=e,d[p+14]=a,d[p+15]=1,this.fill(o)}addTurned(t,e,a,s,o=As){if(this.count>=this.cap)return;const{scale:r=1}=o,n=this.mesh.instanceMatrix.array,l=this.count*16,{x:c,y:h,z:d,w:p}=s;n[l]=(1-2*(h*h+d*d))*r,n[l+1]=2*(c*h+d*p)*r,n[l+2]=2*(c*d-h*p)*r,n[l+3]=0,n[l+4]=2*(c*h-d*p)*r,n[l+5]=(1-2*(c*c+d*d))*r,n[l+6]=2*(h*d+c*p)*r,n[l+7]=0,n[l+8]=2*(c*d+h*p)*r,n[l+9]=2*(h*d-c*p)*r,n[l+10]=(1-2*(c*c+h*h))*r,n[l+11]=0,n[l+12]=t,n[l+13]=e,n[l+14]=a,n[l+15]=1,this.fill(o)}fill({phase:t=0,stride:e=0,recoil:a=0,flash:s=0,spin:o=0,steer:r=0,char:n=0,open:l=0,tint:c=null}){const h=this.count++,d=this.anim.array;d[h*4]=t,d[h*4+1]=e,d[h*4+2]=a,d[h*4+3]=s;const p=this.more.array;p[h*4]=o,p[h*4+1]=r,p[h*4+2]=n,p[h*4+3]=l;const f=this.mesh.instanceColor.array;f[h*3]=c?c[0]:1,f[h*3+1]=c?c[1]:1,f[h*3+2]=c?c[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(Ee(this.mesh.instanceMatrix,t),Ee(this.mesh.instanceColor,t),Ee(this.anim,t),Ee(this.more,t))}}function Ee(i,t){const e=i.live??={start:0,count:0};e.count=t*i.itemSize,i.clearUpdateRanges(),i.updateRanges.push(e),i.needsUpdate=!0}function Ia(i,t,e){let a=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}function Ae(i,t,e,a,s){const o=i/t,r=new Float32Array(t*t),n=new Float32Array(t*t);for(let l=0;l<r.length;l++){const c=Ia(l%t,Math.floor(l/t),e)*Math.PI*2;r[l]=Math.cos(c),n[l]=Math.sin(c)}for(let l=0;l<i;l++){const c=l/o,h=Math.floor(c),d=c-h,p=d*d*d*(d*(d*6-15)+10),f=h%t*t,u=(h+1)%t*t;for(let m=0;m<i;m++){const x=m/o,b=Math.floor(x),v=x-b,k=v*v*v*(v*(v*6-15)+10),y=b%t,M=(b+1)%t,w=r[f+y]*v+n[f+y]*d,C=r[f+M]*(v-1)+n[f+M]*d,$=r[u+y]*v+n[u+y]*(d-1),N=r[u+M]*(v-1)+n[u+M]*(d-1);a[l*i+m]+=s*(w+(C-w)*k+($+(N-$)*k-w-(C-w)*k)*p)}}}function Ls(i,t,e,a,s){const o=i/t;for(let r=0;r<i;r++){const n=r/o,l=Math.floor(n);for(let c=0;c<i;c++){const h=c/o,d=Math.floor(h);let p=9,f=9;for(let u=-1;u<=1;u++)for(let m=-1;m<=1;m++){const x=(d+m+t)%t,b=(l+u+t)%t,v=d+m+Ia(x,b,e)-h,k=l+u+Ia(x,b,e+1)-n,y=v*v+k*k;y<p?(f=p,p=y):y<f&&(f=y)}a[r*i+c]=s?Math.sqrt(f)-Math.sqrt(p):-Math.sqrt(p)}}}function Le(i,t,e){let a=1/0,s=-1/0;for(const o of i)o<a&&(a=o),o>s&&(s=o);for(let o=0;o<i.length;o++)t[o*4+e]=Math.round((i[o]-a)/(s-a)*255)}function Cs(i=256,t=7){const e=new Uint8Array(i*i*4),a=()=>new Float32Array(i*i),s=a();[4,8,16,32,64].forEach((c,h)=>Ae(i,c,t+h,s,.55**h)),Le(s,e,0);const o=a();Ae(i,32,t+11,o,.7),Ae(i,64,t+12,o,.8),Ae(i,128,t+13,o,1),Le(o,e,1);const r=a();Ls(i,8,t+21,r,!1),Le(r,e,2);const n=a();Ls(i,7,t+31,n,!0),Le(n,e,3);const l=new Ci(e,i,i);return l.wrapS=l.wrapT=Pi,l.magFilter=zi,l.minFilter=$i,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Ra(){if(document.hidden)return;T.unlock();const i=T.ctx;i&&String(i.state)==="interrupted"&&i.resume().catch(()=>{})}function Gn(i,t){function e(){i.clear();for(const a of t.querySelectorAll(".r5-tbtn.is-active"))a.classList.remove("is-active")}return window.addEventListener("pointerdown",Ra,!0),window.addEventListener("touchend",Ra,{capture:!0,passive:!0}),window.addEventListener("pointercancel",e),window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("orientationchange",e),matchMedia("(orientation: landscape)").addEventListener("change",e),document.addEventListener("visibilitychange",e),e}const Gt=document.querySelector("#winding"),Fn=Gt.querySelector("span"),he=Gt.querySelector("progress"),Ps=Gt.querySelector("button");function mt(i="",t){Gt.isConnected||document.body.append(Gt),Gt.hidden=!i,Fn.textContent=i,Ps.hidden=!t,Ps.onclick=t??null,he.hidden=!!t,i&&he.value===he.max&&he.removeAttribute("value")}function kt(){he.value++}function nt(){return new Promise(i=>{window.requestIdleCallback?window.requestIdleCallback(()=>i(),{timeout:32}):setTimeout(i,0)})}function xt(i){let t;return()=>t??=i().catch(e=>{throw t=void 0,e})}function ao(i){return xt(async()=>{const t=await zn("aero-pop",[i]);for(const[e,a]of t)jt.set(e,a);i!=="baron"&&kt()})}const jt=new Qi,Dn=["hero","loot","stage","critters"].map(ao),Za=xt(async()=>{await Promise.all(Dn.map(i=>i()))}),Wn=ao("baron");function Tt(i){return xt(async()=>{const t=location.pathname.includes("/games/")?"../":"./",e=new Image;e.crossOrigin="anonymous",e.src=t+"art/aero-pop/"+i+".webp",await e.decode();const a=new Ao(e);return a.colorSpace=Lo,a.needsUpdate=!0,i==="room-wood"&&kt(),a})}const so={wood:Tt("room-wood"),mint:Tt("room-mint"),candy:Tt("room-candy"),boss:Tt("room-boss")},Vn=Tt("front-curtain"),Yn=Tt("front-blocks"),Xn=Tt("front-ball"),Kn=xt(async()=>{const i=await Promise.all([Vn(),Yn(),Xn()]);return kt(),i}),io=xt(async()=>{if(!W.lite){await nt();const t=Cs();return kt(),t}const i=await new Promise((t,e)=>{const a=new Worker(new URL(""+new URL("noise.worker-D-R-MgTK.js",import.meta.url).href,import.meta.url),{type:"module"});a.onmessage=({data:{data:s,width:o}})=>{a.terminate();const r=new Ci(s,o,o);r.wrapS=r.wrapT=Pi,r.magFilter=zi,r.minFilter=$i,r.generateMipmaps=r.needsUpdate=!0,t(r)},a.onerror=()=>{a.terminate(),e()}}).catch(()=>Cs());return kt(),i}),pt=16,Qn=12,P=-5.4,gt=5.4,Qe=2.4,g={gravity:29,fallGravity:34,runSpeed:5.6,bootsSpeed:7.2,groundAccel:62,groundBrake:80,airAccel:42,jumpSpeed:14.2,jumpCut:.75,jumpCutFrom:7,jumpBuffer:.14,coyote:.12,bounceSpeed:13.6,playerHalfW:.42,playerHalfH:.58,enemyHalfW:.42,enemyHalfH:.52,bubbleR:.6,trapR:.74,blowTime:.34,blowSpeed:11,candyBlowSpeed:14.5,blowCooldown:.24,candyCooldown:.15,blowBuffer:.2,bubbleLife:14,escapeTime:12.5,maxEmpty:14,chainGap:.052,chainReach:.2,hurtTime:.55,invulnTime:2.4,readyTime:1.2,hurryTime:50,bossRadius:1.6,bossAimTime:.5},Jt=[],Zt=new Set;function Jn(i,t){t.count=0,Zt.clear();for(const e of i){if(!e.alive||e.phase!=="float"||e.enemyId===0||Zt.has(e.id))continue;let a=0,s=0,o=-1/0;for(Jt.length=0,Jt.push(e),Zt.add(e.id);Jt.length;){const r=Jt.pop();r.enemyId>0&&(a++,s+=r.x),o=Math.max(o,r.y+r.r);for(const n of i)!n.alive||n.phase!=="float"||Zt.has(n.id)||Math.hypot(r.x-n.x,r.y-n.y)-r.r-n.r>g.chainReach||(Zt.add(n.id),Jt.push(n))}a>t.count&&(t.count=a,t.x=s/a,t.top=o)}return t}const te=(i,t,e)=>Math.max(t,Math.min(e,i)),Ft=pt/2+.4,Ut=(i,t)=>i.px+(i.x-i.px)*t,_a=(i,t)=>i.py+(i.y-i.py)*t;class Zn{count=0;x=0;top=0;left=0;right=0;stack=new Uint16Array(128);seen=new Uint8Array(128);sample(t){this.count=0;const e=Math.min(this.stack.length,t.length);this.seen.fill(0,0,e);for(let a=0;a<e;a++){const s=t[a];if(!s.alive||!s.enemyId||s.phase!=="float"||this.seen[a])continue;let o=1,r=0,n=0,l=-1/0,c=1/0,h=-1/0;for(this.stack[0]=a,this.seen[a]=1;o;){const d=t[this.stack[--o]];d.enemyId&&(r++,n+=d.x),l=Math.max(l,d.y+d.r),c=Math.min(c,d.x-d.r),h=Math.max(h,d.x+d.r);for(let p=0;p<e;p++){const f=t[p];if(this.seen[p]||!f.alive||f.phase!=="float")continue;const u=d.x-f.x,m=d.y-f.y,x=d.r+f.r+g.chainReach;Math.abs(u)>x||Math.abs(m)>x||Math.hypot(u,m)-d.r-f.r>g.chainReach||(this.stack[o++]=p,this.seen[p]=1)}}r>this.count&&(this.count=r,this.x=n/r,this.top=l,this.left=c,this.right=h)}}}function zs(i,t,e){return Math.abs(i)<=(e?6:4.3)&&Math.abs(t)<=(e?3.8:3)}const oo=i=>Math.min(2.15,Ft-Math.abs(i));class tr{x=0;span=0;velocity=0;lead=0;anchor=0;last=0;held=0;delay=0;scaleSpeed=0;grace=0;clusterL=0;clusterR=0;left=0;right=0;reset(){this.span=this.velocity=this.lead=this.delay=this.scaleSpeed=this.grace=0}include(t,e){this.left=Math.min(this.left,t-e),this.right=Math.max(this.right,t+e)}threat(t,e,a,s,o=!1){const r=Ut(t,s),n=_a(t,s),l=o?.35:.18;(zs(r-e,n-a,o)||zs(r+t.vx*l-e,n+t.vy*l-a,o))&&this.include(r,o?.65:.95)}step(t,e,a,s,o,r){const n=t.player,l=Ut(n,s),c=_a(n,s),h=!this.span;h&&(this.last=this.anchor=l,this.lead=r?0:n.facing*1.05),this.left=1/0,this.right=-1/0,e.count>=2?(this.clusterL=e.left-.35,this.clusterR=e.right+.35,this.grace=.52):this.grace-=o,this.grace>0&&(this.left=this.clusterL,this.right=this.clusterR);for(const u of t.enemies)u.alive&&u.state==="active"&&this.threat(u,l,c,s);for(const u of t.bubbles)u.alive&&u.enemyId&&u.phase==="float"&&u.escapeTimer<=3&&this.threat(u,l,c,s);for(const u of t.hazards)u.alive&&(u.kind==="flask"?this.include(Ut(u,s),.85):u.kind==="orb"&&this.threat(u,l,c,s,!0));t.cloud.active&&this.threat(t.cloud,l,c,s,!0);const d=t.boss;if(d?.alive){const u=Ut(d,s);this.include(u,2.35),this.include(u+te(d.vx*.55,-2,2),2.15)}const p=Math.max(a,d?11.95:0),f=Math.max(1,Math.ceil(o*120));for(let u=1;u<=f;u++){const m=this.last+(l-this.last)*(u/f);this.advance(m,n.facing,p,o/f,r,h&&u===1)}this.last=l}advance(t,e,a,s,o,r){const n=oo(t),l=Math.max(-Ft,Math.min(this.left,t-n)),c=Math.min(Ft,Math.max(this.right,t+n)),h=Math.max(a,c-l);r&&(this.span=this.held=h),h>=this.held?(this.delay=o?2:.95,this.held=h):(this.delay-=s)<=0&&(this.held=h);const d=this.held>this.span?7:2.5,p=Math.exp(-d*s),f=this.span-this.held,u=this.scaleSpeed+d*f;this.span=this.held+(f+u*s)*p,this.scaleSpeed=(this.scaleSpeed-d*u*s)*p,((this.span-this.held)*f<=0||Math.abs(this.span-this.held)<.001)&&(this.span=this.held,this.scaleSpeed=0);const m=this.span/2,x=Ft-m,b=m-n,v=Math.max(-x,t-b),k=Math.min(x,t+b),y=o?1.7:.85;this.anchor=te(this.anchor,t-y,t+y),this.lead+=((o?0:e*1.05)-this.lead)*(1-Math.exp(-s*5));const M=this.anchor+this.lead,w=te(c-l>this.span?(l+c)/2:te(M,c-m,l+m),v,k);r&&(this.x=w);const C=11,$=Math.exp(-C*s),N=this.x-w,q=this.velocity+C*N,j=w+(N+q*s)*$;this.x=te(j,v,k),this.velocity=j===this.x?(this.velocity-C*q*s)*$:0,Math.abs(w-this.x)<1e-4&&Math.abs(this.velocity)<.001&&(this.x=w,this.velocity=0)}}const no=['<circle r="7" fill="#ff9375"/><path d="M-3 -2v2m6-2v2M-2 3h4"/>','<circle r="8" fill="#c9edff" stroke="#8054ad"/><path stroke="#b12d27" d="M0 -4v5M0 4v.2"/>','<circle r="8" fill="#e94936"/><path stroke="white" d="M-5 -3l3 2m7-2L2-1M-3 4Q0 0 3 4"/>','<path fill="#8371ac" d="M-7 1Q-10-4-5-4Q-2-10 3-5Q10-5 7 1Z"/><path fill="#ffe254" d="M0 0l-4 5h4l-1 4 6-6H1l2-3"/>','<path fill="#a168c3" d="M-7 -6l4 4 3-5 3 5 4-4-2 11H-5Z"/><path d="M-5 2H5"/>','<path d="M-8 3h4M-7-2h4"/><circle cx="2" r="5" fill="#fc6242"/><circle cx="1" cy="-2" r="1" stroke="white"/>','<path fill="#92df50" d="M-3 -7h6v6l4 6-1 2H-6l-1-2 4-6Z"/><path d="M-4-7h8M-3 1h6"/>'],er=no.map((i,t)=>"#aero-pin-"+t),ee=4,pa="http://www.w3.org/2000/svg";class ar{constructor(t,e){this.view=e,this.svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",this.svg.setAttribute("aria-hidden","true"),this.svg.setAttribute("stroke","#552d1c"),this.svg.setAttribute("stroke-width","2"),this.svg.setAttribute("stroke-linecap","round"),this.svg.setAttribute("stroke-linejoin","round");const a=document.createElementNS(pa,"defs");a.innerHTML=no.map((s,o)=>`<g id="aero-pin-${o}">${s}</g>`).join(""),this.svg.append(a),t.append(this.svg)}svg=document.createElementNS(pa,"svg");point={x:0,y:0};slots=Array.from({length:2*ee},(t,e)=>{const a=document.createElementNS(pa,"g"),s=this.svg.createSVGTransform();return a.transform.baseVal.appendItem(s),a.innerHTML=`<path transform="scale(${e<ee?-1:1} 1)" fill="#fff6df" stroke="#784527"
      d="M9 -6L16 0 9 6A11 11 0 1 1 9 -6Z"/>
      <use/><circle cx="7" cy="-8" r="3" fill="#ffcc36" stroke="#76411f"/>`,a.style.display="none",this.svg.append(a),{pin:a,move:s,type:-1,y:0,group:!1,drawn:-1,lastY:-1,lastX:-1,multiple:!0}});add(t,e){const{rect:a,rail:s,alpha:o}=this.view.cam,r=this.view.project(Ut(t,o),_a(t,o),this.point);if(r.x>=s+4&&r.x<=a.width-s-4)return;const n=r.x<a.width/2?0:ee,l=Math.round(Math.max(s?13:149,Math.min(a.height-14,r.y)));let c=this.slots[n];for(let h=n;h<n+ee;h++){const d=this.slots[h];if(d.type>=0&&Math.abs(d.y-l)<25){d.type=Math.max(d.type,e),d.group=!0;return}d.type<c.type&&(c=d)}c.type>=e||(c.type=e,c.y=l,c.group=!1)}draw(t){const{rail:e,rect:a}=this.view.cam;for(const s of this.slots)s.type=-1;t.boss?.alive&&this.add(t.boss,4);for(const s of t.hazards)s.alive&&(s.kind==="flask"||s.kind==="orb")&&this.add(s,s.kind==="flask"?6:5);t.cloud.active&&this.add(t.cloud,3);for(const s of t.enemies)s.alive&&s.state==="active"&&this.add(s,s.angry?2:0);for(const s of t.bubbles)s.alive&&s.enemyId&&s.phase==="float"&&s.escapeTimer<=3&&this.add(s,1);for(let s=0;s<this.slots.length;s++){const o=this.slots[s];if(o.type!==o.drawn&&(o.drawn=o.type,o.pin.style.display=o.type<0?"none":"",o.type>=0&&o.pin.children[1].setAttribute("href",er[o.type])),o.type<0)continue;o.multiple!==o.group&&(o.multiple=o.group,o.pin.lastElementChild.setAttribute("visibility",o.group?"visible":"hidden"));const r=s<ee?e+18:a.width-e-18;(o.lastX!==r||o.lastY!==o.y)&&o.move.setTranslate(o.lastX=r,o.lastY=o.y)}}}const sr=`
body { background: linear-gradient(#9cc9ea, #f3d9ae); }
.aero { inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  -webkit-touch-callout: none; overscroll-behavior: none; touch-action: none;
  --wood: #c98d4e; --wood-dark: #8a5a30; --cream: #fff6e2; --ink: #4a2710; --red: #e4574a; --teal: #36b39a;
  font-family: ui-rounded, 'Baloo 2', 'Arial Rounded MT Bold', 'Trebuchet MS', 'Segoe UI', sans-serif; background: #cfe3f2; }
.aero, .aero .r5-stage-wrap { overflow: visible; }
.aero .r5-canvas-mount {
  width: auto; height: auto;
  inset: calc(-1 * env(safe-area-inset-top)) calc(-1 * env(safe-area-inset-right)) calc(-1 * env(safe-area-inset-bottom)) calc(-1 * env(safe-area-inset-left));
}
/* The shared top bar stays in the page for its handlers; the game draws its own pause button and switches. */
.aero .r5-topbar { display: none; }
.aero .r5-controls-hint { font-size: 13px; background: rgba(255,246,226,.9); color: var(--ink); border: 0; backdrop-filter: none; font-weight: 800; bottom: 6px; transition: opacity 1.2s; }
.aero.aero-knows .r5-controls-hint { opacity: 0; }
.aero .r5-banner-toast { background: var(--cream); color: var(--ink); border: 2px solid var(--wood-dark); box-shadow: 0 4px 0 rgba(90,55,25,.4); top: 60px; }
.aero .r5-extra-hud { display: none; }
.aero:has(.r5-modal-backdrop:not(.is-hidden)) :is(.aero-hud, .r5-controls-hint, .r5-touch-cluster, .aero-pause) { visibility: hidden; }

.aero-hud { position: absolute; inset: 0; pointer-events: none; z-index: 13; color: var(--ink); }
.aero-left, .aero-right { position: absolute; display: flex; flex-direction: column; gap: 10px; }
.aero-left { top: 20px; left: 14px; width: clamp(128px, calc(var(--left) - 28px), 190px); }
.aero-right { top: 82px; right: 12px; align-items: flex-end; gap: 7px; }

/* score plate with the room on a tab */
.aero-sign { position: relative; width: fit-content; min-width: 132px; margin-top: 4px; padding: 12px 14px 5px; text-align: center;
  background: linear-gradient(#fffaee, #ffe9c2); border: 3px solid var(--ink); border-radius: 16px;
  box-shadow: inset 0 0 0 4px #d39a58, 0 6px 0 var(--wood-dark); }
.aero-sign small { position: absolute; left: 50%; top: -11px; translate: -50% 0; padding: 1px 12px; white-space: nowrap; font-size: 13px; font-weight: 900;
  color: #fff6dd; background: #a8622a; border: 3px solid var(--ink); border-radius: 12px; line-height: 1.2; }
.aero-sign b { display: block; font-size: 27px; line-height: 1.1; font-weight: 900; font-variant-numeric: tabular-nums; }

/* lives as stickers */
.aero-lives { display: flex; align-items: center; gap: 4px; width: fit-content; min-height: 40px; font-size: 18px; font-weight: 900; }
.aero-lives i { width: 40px; height: 40px; background: var(--face) center / 136% no-repeat, #fff4da; border: 3px solid var(--ink); border-radius: 50%;
  box-shadow: 0 3px 0 #4a271055; }

/* EXTEND letters on a wooden rack */
.aero-extend { display: grid; grid-template-columns: repeat(3, 42px); gap: 3px; width: fit-content; padding: 5px;
  background: linear-gradient(#a8692f, #7d481f); border: 3px solid var(--ink); border-radius: 14px; box-shadow: inset 0 2px 0 #ffffff30, 0 5px 0 #4a271055; }
.aero-extend img { width: 42px; height: 42px; filter: grayscale(1) sepia(.35) brightness(1.04); opacity: .72; transition: filter .25s, opacity .25s; }
.aero-extend img.is-on { filter: drop-shadow(0 0 5px #ffe58a); opacity: 1; animation: aero-hop .5s cubic-bezier(.3,1.7,.5,1); }
@keyframes aero-hop { 0% { transform: scale(.3) rotate(-30deg); } 60% { transform: scale(1.11) rotate(5deg); } 100% { transform: none; } }

/* star goals */
.aero-goal { display: flex; align-items: center; gap: 6px; padding: 3px 13px 3px 6px; white-space: nowrap; font-size: 14px; font-weight: 900;
  background: #fff4dbf2; border: 3px solid var(--ink); border-radius: 999px; box-shadow: 0 4px 0 #4a271055; }
.aero-goal i { width: 22px; height: 22px; font-size: 0; background: url(${lt("hole")}) center / contain no-repeat; }
.aero-goal.is-on i { background-image: url(${lt("star")}); animation: aero-hop .5s cubic-bezier(.3,1.7,.5,1); }

.aero-boss { position: absolute; top: 176px; right: 12px; width: clamp(132px, calc(var(--left) - 24px), 180px);
  opacity: 0; transition: opacity .25s; background: #fff4db; border: 3px solid var(--ink); border-radius: 16px;
  box-shadow: 0 4px 0 #4a271055; padding: 5px 9px 8px; text-align: center; font-weight: 900; font-size: 14px; color: #6b3f7a; }
.aero-boss.is-on { opacity: 1; }
.aero-boss div { height: 14px; margin-top: 5px; border: 2px solid var(--ink); border-radius: 9px; background: #dfcfe6; overflow: hidden; }
.aero-boss i { display: block; height: 100%; background: linear-gradient(#ff8b7c, #d9463c); transform-origin: left; transition: transform .25s; }
.aero-card { position: absolute; left: 14px; top: 270px; width: clamp(128px, calc(var(--left) - 28px), 190px);
  opacity: 0; background: linear-gradient(#fffaee, #ffe6bb); border: 3px solid var(--ink); border-radius: 18px;
  box-shadow: inset 0 0 0 3px #d39a58, 0 6px 0 var(--wood-dark); padding: 12px; text-align: center; text-wrap: balance; }
.aero-card b { display: block; font-size: 20px; line-height: 1.1; font-weight: 900; color: #b4432f; }
.aero-card span { display: block; margin-top: 6px; font-size: 14px; line-height: 1.24; font-weight: 800; color: #794d2b; }
.aero-badge { position: absolute; left: 0; top: 0; opacity: 0; transition: opacity .1s; padding: 0 8px;
  border-radius: 999px; background: var(--cream); border: 2px solid #8a5a33; font-weight: 900; font-size: 17px; line-height: 1.25; }
.aero-badge.is-on { opacity: 1; }
.aero-badge.is-gold { background: #ffd34d; border-color: #b26a12; box-shadow: 0 0 0 2px rgba(255,226,122,.55); }
.aero-floats div { position: absolute; opacity: 0; font-weight: 900; white-space: nowrap; line-height: 1.15; -webkit-text-stroke: .16em #3b2416; paint-order: stroke fill; }

/* Narrow margins leave space above and below the room. */
.is-tall .aero-left { top: 14px; left: 10px; right: 74px; width: auto; flex-flow: row wrap; align-items: center; gap: 8px; }
.is-tall .aero-sign { min-width: 112px; }
.is-tall .aero-extend { grid-template-columns: repeat(6, 32px); gap: 2px; }
.is-tall .aero-extend img { width: 32px; height: 32px; }
.is-tall .aero-right { top: 74px; right: 10px; gap: 6px; }
.is-tall .aero-boss { top: 148px; right: 10%; width: 80%; display: flex; align-items: center; gap: 8px; padding: 6px 9px; }
.is-tall .aero-boss div { margin: 0; flex: 1; }
.is-tall .aero-card { top: calc(var(--floor) + 40px); left: 6%; width: 88%; }
.is-tall .aero-card b { font-size: 22px; }
@media (max-width: 900px), (max-height: 520px) {
  .aero-badge { font-size: 13px; padding: 0 6px; }
}

.aero-hud:not(.is-following) > svg { display: none; }
.aero-badge.to-left::before { content: "◀"; margin-right: 2px; }
.aero-badge.to-right::after { content: "▶"; margin-left: 2px; }

/* touch: a wooden tray in portrait and two corner clusters beside the room in landscape */
.aero .r5-touch-deck { background: linear-gradient(#e2ae6c, #bd8045); border-top: 4px solid var(--ink); box-shadow: inset 0 4px 0 #ffffff45; }
.aero .r5-tbtn { flex-direction: column; gap: 0; color: #fff; border: 4px solid var(--ink); border-radius: 50%;
  background: radial-gradient(circle at 36% 28%, #fffefa, #ffe0a8 78%); box-shadow: inset 0 -5px 0 #0000001f, 0 6px 0 var(--ink); }
.aero .r5-tbtn.is-active { translate: 0 4px; transform: none; color: #fff; border-color: var(--ink); filter: brightness(1.1); box-shadow: 0 2px 0 var(--ink); }
.aero .r5-tbtn-lg { width: 76px; height: 76px; font-size: 0; }
.aero .r5-tbtn-lg::after { content: ""; width: 58%; height: 58%; background: url(${lt("back")}) center / contain no-repeat; }
.aero .r5-tbtn-lg[aria-label=Right]::after { transform: scaleX(-1); }
.aero .r5-tbtn-act { width: 82px; min-width: 82px; height: 82px; padding: 0; border-radius: 50%; font-size: 15px; font-weight: 900;
  text-shadow: 0 2px 0 var(--ink), 0 0 3px var(--ink); }
.aero .r5-tbtn-act::before { content: ""; width: 44px; height: 40px; background: center / contain no-repeat; }
.aero .r5-tbtn-a { background: radial-gradient(circle at 36% 28%, #9ff0e4, #1ba89d 78%); }
.aero .r5-tbtn-a::before { background-image: url(${lt("wind")}); }
.aero .r5-tbtn-j { background: radial-gradient(circle at 36% 28%, #ffb09a, #e4503f 78%); }
.aero .r5-tbtn-j::before { background-image: url(${lt("up")}); }
.aero .r5-touch-cluster { gap: 14px; }
@media (pointer: coarse), (max-width: 900px) {
  .aero .r5-touch-deck { padding: 12px 14px 16px; }
}
@media (orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 900px) {
  .aero { --upright: 1; }
  .aero .r5-canvas-mount { bottom: 0; }
  .aero .r5-touch-deck { box-shadow: inset 0 4px 0 #ffffff45, 0 60px #bd8045; border-radius: 26px 26px 0 0; }
  .is-tall .aero-left { top: 12px; left: 8px; right: 68px; gap: 6px; }
  .is-tall .aero-sign { min-width: 92px; padding: 9px 8px 3px; margin-top: 2px; }
  .is-tall .aero-sign b { font-size: clamp(17px, 5vw, 24px); }
  .is-tall .aero-sign small { font-size: 11px; top: -10px; padding: 0 8px; }
  .is-tall .aero-lives { gap: 1px; min-height: 0; font-size: 15px; }
  .is-tall .aero-lives i { width: clamp(28px, 8.4vw, 40px); height: auto; aspect-ratio: 1; border-width: 2px; }
  .is-tall .aero-extend { grid-template-columns: repeat(6, auto); gap: 1px; padding: 3px; border-width: 2px; border-radius: 10px; }
  .is-tall .aero-extend img { width: clamp(22px, 6.8vw, 34px); height: auto; aspect-ratio: 1; }
  .is-tall .aero-right { top: 74px; right: 8px; gap: 5px; }
  .is-tall .aero-goal { font-size: 12px; padding: 1px 9px 1px 3px; border-width: 2px; }
  .is-tall .aero-goal i { width: 18px; height: 18px; }
  .is-tall .aero-boss { top: 140px; width: 84%; left: 8%; font-size: 13px; padding: 4px 10px; }
  .is-tall .aero-card { top: calc(var(--floor) + 30px); left: 4%; width: 92%; padding: 8px; }
  .is-tall .aero-card b { font-size: 18px; }
  .is-tall .aero-card span { font-size: 13px; margin-top: 4px; }
  .is-tall .is-following .aero-card { top: auto; bottom: clamp(10px, 5vh - 22px, 34px); padding: 5px 9px; }
  .is-tall .is-following .aero-card span { color: #58311b; line-height: 1.18; }
}
/* A returning dragon is briefly above the ceiling. Leave his headroom clear. */
.is-tall .is-short .aero-left { top: 8px; }
.is-tall .is-short .aero-right { top: 66px; }
.is-tall .is-short .aero-goal { line-height: 1; padding-block: 2px; }
.is-tall .is-short .aero-boss { top: 116px; padding-block: 2px; }
@media (max-width: 374px) and (orientation: portrait) {
  .aero .r5-touch-deck { padding-inline: 8px; }
  .aero .r5-tbtn-lg { width: 19vw; height: 19vw; }
  .aero .r5-tbtn-act { width: 21vw; min-width: 21vw; height: 21vw; }
  .aero .r5-touch-cluster { gap: 6px; }
}
@media (orientation: landscape) and (pointer: coarse), (orientation: landscape) and (max-width: 900px) {
  .aero { --rail: 150; }
  .aero .r5-touch-deck { display: flex; }
  .aero .r5-controls-hint { display: none; }
  .aero .r5-touch-deck { position: absolute; left: 0; right: 0; bottom: 0; background: none; border: 0; box-shadow: none; pointer-events: none; padding: 0 12px 14px; align-items: flex-end; }
  .aero .r5-touch-cluster { pointer-events: auto; gap: 12px; }
  .aero .r5-tbtn-lg { width: 62px; height: 62px; }
  .aero .r5-touch-actions { flex-direction: column-reverse; gap: 12px; }
  .aero .r5-tbtn-act { width: 72px; min-width: 72px; height: 72px; font-size: 13px; }
  .aero .r5-tbtn-act::before { width: 36px; height: 32px; }
  .aero-left { top: 14px; left: 8px; width: 138px; gap: 7px; }
  .aero-sign { min-width: 120px; padding: 9px 8px 2px; margin-top: 0; }
  .aero-sign b { font-size: 20px; }
  .aero-sign small { font-size: 11px; top: -10px; }
  .aero-lives { min-height: 30px; } .aero-lives i { width: 30px; height: 30px; border-width: 2px; }
  .aero-extend { grid-template-columns: repeat(6, 20px); gap: 1px; padding: 3px; border-width: 2px; border-radius: 9px; } .aero-extend img { width: 20px; height: 20px; }
  .aero-right { top: 76px; right: 8px; gap: 5px; }
  .aero-goal { font-size: 12px; padding: 1px 8px 1px 3px; border-width: 2px; }
  .aero-goal i { width: 18px; height: 18px; }
  .aero-boss { right: 8px; width: 138px; top: 134px; padding: 3px 6px 5px; font-size: 12px; }
  .aero-card { top: 150px; width: 138px; left: 8px; padding: 6px; }
  .aero-card b { font-size: 15px; }
  .aero-card span { font-size: 12px; line-height: 1.16; margin-top: 4px; }
}
@media (orientation: portrait) and (min-width: 600px) {
  .is-tall .aero-card { top: calc(var(--floor) + 62px); }
  .is-tall .aero-left { left: 14px; right: 84px; }
  .is-tall .aero-sign { min-width: 132px; }
  .is-tall .aero-right { top: 90px; }
  .is-tall .aero-boss { top: 160px; }
  .is-tall .aero-card b { font-size: 22px; }
  .is-tall .aero-card span { font-size: 15px; }
}
`,X=i=>`url(${lt(i)})`,ir=`
/* green pill buttons */
.aero .am-big { --h: 68px; box-sizing: border-box; flex: none; height: var(--h); min-height: var(--h); padding: 0 0 calc(var(--h) * .1);
  border: solid transparent; border-width: 0 calc(var(--h) * .56); border-radius: var(--h); background: none;
  border-image: ${X("btn-green")} 0 110 fill / 0 calc(var(--h) * .56) stretch; box-shadow: 0 12px 16px -5px #3a1c0680; }
.aero .am-big > .aero-type { flex: none; height: calc(var(--h) * .62); width: auto; max-width: none; margin-inline: calc(var(--h) * -.28); }
.aero .am-big small { margin-top: -4px; }
.aero .am-menu .am-big { --h: 104px; min-width: min(320px, 68vw); gap: 0; padding-bottom: calc(var(--h) * .13); }
.aero .am-menu .am-big > .aero-type { height: calc(var(--h) * .55); margin-top: calc(var(--h) * -.04); }
.aero .am-menu .am-big small { margin-top: 0; line-height: 1; }
.aero .am-card .am-big[data-go=resume] { align-self: stretch; }
.aero .aero-help .am-big { min-width: 230px; }

/* round buttons: the face sits a little above the middle, over its side edge */
.aero .am-round, .aero .aero-pause, .aero .r5-tbtn { border: 0; border-radius: 50%; background: ${X("btn-cream")} center / 100% 100% no-repeat;
  box-shadow: 0 10px 12px -4px #3a1c0685; }
.aero .am-round img { translate: 0 -5%; width: 60%; height: 60%; }
.aero .am-round { width: 70px; height: 70px; }
.aero .am-home { width: 56px; height: 56px; }
.aero .am-map > .am-round { width: 62px; height: 62px; }
.aero .am-big:active, .aero .am-round:active { translate: 0 5px; filter: brightness(1.04); box-shadow: 0 4px 6px -3px #3a1c0685; }

.aero .aero-pause { width: 62px; height: 62px; background:
  linear-gradient(90deg, transparent 32%, #6b3a17 32% 44%, transparent 44% 56%, #6b3a17 56% 68%, transparent 68%) 50% 42% / 62% 36% no-repeat,
  ${X("btn-cream")} center / 100% 100% no-repeat; }
.aero .aero-pause:active { translate: 0 4px; box-shadow: 0 3px 5px -2px #3a1c0685; }

/* touch buttons */
.aero .r5-tbtn.is-active { translate: 0 5px; filter: brightness(1.09); box-shadow: 0 4px 6px -3px #3a1c0685; }
.aero .r5-tbtn-a { background-image: ${X("btn-teal")}; }
.aero .r5-tbtn-j { background-image: ${X("btn-coral")}; }
.aero .r5-tbtn-lg::after { translate: 0 -6%; width: 52%; height: 52%; }
.aero .r5-tbtn-act { justify-content: center; padding-bottom: 8%; }
.aero .r5-tbtn-act::before { width: 46%; height: 40%; }

/* boards */
.aero .am-card { box-sizing: border-box; border: solid transparent; border-width: 30px 28px 36px; border-radius: 42px; outline: 0;
  background: none; border-image: ${X("board")} 78 76 94 76 fill / 30px 28px 36px stretch; box-shadow: 0 28px 44px -10px #2a1204a8;
  padding: 26px 0 0; }
.aero .am-card > .am-ribbon { top: -80px; width: min(400px, 112%); filter: drop-shadow(0 8px 6px #3a1c0660); }
.aero .am-card.aero-help { padding-inline: 0; }
.aero .am-switch { border: 0; background: linear-gradient(#fffdf7, #fff1d6); box-shadow: inset 0 2px 0 #fff, 0 4px 0 #d39a58, 0 7px 10px -4px #5a2c0a66; }
.aero .am-switch i { box-shadow: inset 0 4px 6px #3a1c0666; }
.aero .am-switch i::after { background: radial-gradient(circle at 35% 30%, #fff, #f3d6a2); box-shadow: 0 3px 0 #9a6432, 0 4px 5px #3a1c0666; }
.aero .am-checks { border: 0; background: linear-gradient(#fffdf7, #fff4dd); box-shadow: inset 0 4px 8px #a8692f4d, 0 2px 0 #fff; }
.aero .am-score { box-shadow: inset 0 4px 8px #00000055, 0 4px 0 #d39a58; }

/* plates */
.aero .am-chip, .aero .aero-goal, .aero .aero-sign, .aero .am-note { box-sizing: border-box; border: solid transparent; background: none; }
.aero .am-chip { height: 50px; padding: 0 0 4px; border-width: 0 21px; border-radius: 26px;
  border-image: ${X("plate")} 0 50 fill / 0 21px stretch; box-shadow: 0 9px 12px -5px #3a1c0680; }
.aero .am-chip img { margin-left: -26px; }
.aero .am-note { padding: 8px 4px 12px; border-width: 0 20px; border-radius: 24px; border-image: ${X("plate")} 0 50 fill / 0 20px stretch; }
.aero .aero-goal { height: 36px; padding: 0 0 3px; gap: 5px; border-width: 0 15px; border-radius: 20px;
  border-image: ${X("plate")} 0 50 fill / 0 15px stretch; box-shadow: 0 7px 9px -4px #3a1c0680; }
.aero .aero-goal i { margin-left: -6px; }
.aero .aero-sign { padding: 10px 2px 7px; border-width: 0 23px; border-radius: 26px; min-width: 134px;
  border-image: ${X("plate")} 0 50 fill / 0 23px stretch; box-shadow: 0 9px 12px -5px #3a1c0680; }
.aero .aero-sign small { box-shadow: inset 0 2px 0 #ffffff55, 0 4px 6px -2px #3a1c0680; background: linear-gradient(#c97a38, #95521f); }
.aero .aero-boss, .aero .aero-card { border: solid transparent; border-width: 14px; border-radius: 24px; background: none;
  border-image: ${X("board")} 78 76 94 76 fill / 16px 15px 19px stretch; box-shadow: 0 10px 14px -6px #3a1c0680; }
.aero .aero-boss { padding: 0 2px; }
.aero .aero-card { padding: 2px; }
.aero .aero-lives i { box-shadow: inset 0 2px 0 #fff, 0 4px 0 #8a5122, 0 7px 8px -3px #3a1c0680; }
.aero .aero-extend { box-shadow: inset 0 3px 0 #ffffff40, inset 0 -5px 0 #00000040, 0 8px 10px -4px #3a1c0680; }

/* rooms as medallions */
.aero .am-node { border: 0; background: ${X("btn-cream")} center / 100% 100% no-repeat; box-shadow: 0 14px 16px -6px #3a1c0699; }
.aero .am-node b { translate: 0 -8%; color: #5a3010; text-shadow: 0 2px 0 #fff8; }
.aero .am-node.is-current { background-image: ${X("btn-teal")}; }
.aero .am-node.is-current b { color: #fff; text-shadow: 0 3px 0 #0d5a55; }
.aero .am-node.is-boss { background-image: ${X("btn-coral")}; }
.aero .am-node.is-boss b { color: #fff; text-shadow: 0 3px 0 #8c2018; }
.aero .am-node.is-locked { filter: grayscale(.82) brightness(.93); }
.aero .am-node.is-boss.is-locked { filter: saturate(.55) brightness(.95); }
.aero .am-node.is-locked b { opacity: .7; translate: 0 -18%; }
.aero .am-lock { bottom: 4%; width: 40%; }

/* the wooden tray under the touch buttons */
.aero .r5-touch-deck { box-shadow: inset 0 5px 0 #ffe0ae, inset 0 12px 14px -8px #5a2c0a80; }
@media (orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 900px) {
  .aero .r5-touch-deck { box-shadow: inset 0 5px 0 #ffe0ae, inset 0 12px 14px -8px #5a2c0a80, 0 60px #bd8045; }
  .aero .am-round { width: 76px; height: 76px; }
  .aero .am-home { width: 54px; height: 54px; }
  .aero .am-map > .am-round { width: 60px; height: 60px; }
  .aero .is-tall .aero-sign, .aero.is-tall .aero-sign { min-width: 96px; border-width: 0 18px; border-image-width: 0 18px; padding: 9px 0 5px; }
  .aero.is-tall .aero-goal { height: 28px; border-width: 0 12px; border-image-width: 0 12px; }
  .aero.is-tall .aero-pause { width: 56px; height: 56px; }
  /* beside the two goals, under the letters */
  .aero.is-tall .aero-hud .aero-boss { top: 92px; left: 8px; right: auto; width: calc(100% - 122px); padding: 0 4px; border-width: 9px 12px 11px; border-image-width: 10px 11px 13px; }
}
@media (orientation: landscape) and (pointer: coarse), (orientation: landscape) and (max-width: 900px) {
  .aero .r5-touch-deck { box-shadow: none; }
  .aero .aero-sign { min-width: 122px; padding: 9px 0 4px; }
  .aero .aero-goal { height: 30px; border-width: 0 13px; border-image-width: 0 13px; }
  .aero .aero-boss, .aero .aero-card { border-width: 10px; border-image-width: 11px 10px 13px; }
}
@media (max-width: 420px) {
  .aero .am-card .am-round { width: 62px; height: 62px; }
  .aero .am-card > .am-row { gap: 8px; }
}
@media (max-height: 520px) and (orientation: landscape) {
  .aero .am-big { --h: 50px; }
  .aero .am-menu .am-big { --h: 80px; min-width: 230px; }
  .aero .am-menu .am-big small { font-size: 12px; }
  .aero .am-round { width: 58px; height: 58px; }
  .aero .am-card .am-round { width: 54px; height: 54px; }
  .aero .am-home, .aero .am-map > .am-round { width: 48px; height: 48px; }
  .aero .am-card { border-width: 20px 20px 26px; border-image-width: 20px 20px 26px; padding: 30px 0 0; }
  .aero .am-card > .am-ribbon { top: -52px; width: 280px; }
  .aero .am-chip { height: 42px; border-width: 0 18px; border-image-width: 0 18px; }
}
`,or=`
/* The intro follows the HUD at the same stacking level, below pause. */
.aero-intro { position: absolute; inset: 0; z-index: 13; display: grid; grid-template: 100% / 100%; place-items: center;
  overflow: hidden; pointer-events: none; color: var(--ink); }
.aero:has(.aero-intro) > .am-veil { display: none; }
.aero:has(.aero-curtains) .r5-controls-hint { visibility: hidden; }
.aero-intro > * { grid-area: 1 / 1; }
.aero-curtains { position: relative; width: 100%; height: 100%; }
.aero-curtains i { position: absolute; top: 0; bottom: 0; width: 52%;
  background:
    linear-gradient(#6c130844, transparent 16%, transparent 81%, #6c13084d),
    repeating-linear-gradient(90deg, #74180855, #fff4da33 22px, transparent 36px, #73150d52 60px),
    repeating-linear-gradient(90deg, #e84b41 0 40px, #ffe6ba 40px 60px);
  box-shadow: 0 0 18px #4a140b80; }
.aero-curtains i:first-child { left: 0; border-right: 5px solid #b23426; }
.aero-curtains i:last-child { right: 0; border-left: 5px solid #b23426; }
.aero-curtains i::after { content: ""; position: absolute; inset: auto 0 6% 0; height: 8px;
  border-block: 3px solid #a94526; background: #ffcc66; }
.aero-intro-board { position: relative; opacity: 0; width: min(380px, 88%); padding: 0 0 8px;
  border: solid transparent; border-width: 30px 28px 36px; border-radius: 42px;
  border-image: url(${lt("board")}) 78 76 94 76 fill / 30px 28px 36px stretch;
  box-shadow: 0 24px 38px -10px #2a120498; text-align: center; font-weight: 900; }
.aero-intro-board .aero-type { height: 44px; max-width: 100%; margin: 0 auto 5px; }
.aero-intro-board b { display: block; font-size: 24px; line-height: 1.12; color: #a33722; text-wrap: balance; }
.aero-intro-board ul { list-style: none; width: fit-content; margin: 10px auto 0; padding: 6px 22px;
  background: linear-gradient(#fffdf7, #fff4dd); box-shadow: inset 0 3px 7px #a8692f40, 0 2px 0 white; border-radius: 16px; }
.aero-intro-board li { display: flex; align-items: center; gap: 9px; font-size: 17px; line-height: 1.2; }
.aero-intro-board li + li { border-top: 2px solid #f4dfb9; }
.aero-intro-board img { width: 31px; height: 31px; object-fit: contain; }
.aero-intro-word { position: relative; height: 90px; width: auto; max-width: 86%; }
@media (pointer: coarse), (max-width: 900px), (max-height: 520px) {
  .aero-intro-word { height: 64px; }
}
@media (orientation: portrait) {
  .aero-intro-board { width: min(320px, 88%); }
  .aero-intro-board b { font-size: 21px; }
  .aero-intro-board ul { padding-inline: 12px; }
}
@media (orientation: landscape) and (max-width: 900px), (orientation: landscape) and (max-height: 520px) {
  .aero-intro-board { width: min(360px, 88%); max-height: 230px; padding-bottom: 4px; border-width: 21px 20px 26px; border-image-width: 21px 20px 26px; }
  .aero-intro-board .aero-type { height: 32px; margin-bottom: 2px; }
  .aero-intro-board b { font-size: 21px; }
  .aero-intro-board ul { margin-top: 6px; padding-block: 4px; }
  .aero-intro-board li { font-size: 15px; }
  .aero-intro-board img { width: 25px; height: 25px; }
}
`,nr={chain:"Chain star!",bump:"No-bump star lost",last:"Last dragon!"};function rr(i,t){const e=[];return!i||i.room!==t.room||t.practicing||i.practicing||(i.bestChain<t.goal&&t.bestChain>=t.goal&&e.push("chain"),i.livesLost===0&&t.livesLost>0&&e.push("bump"),i.lives>1&&t.lives===1&&e.push("last")),e}function $s(i){return{room:i.stage.id,bestChain:i.bestChain,goal:Dt(i.stage),livesLost:i.livesLost,lives:i.player.lives,practicing:i.practicing}}const ro=1300,Bs=180/ro;class lr{constructor(t,e,a,s){this.chain=e,this.safe=a,this.lives=s,this.notice.className="aero-moment",this.notice.setAttribute("role","status"),t.append(this.notice)}previous=null;reduced=matchMedia("(prefers-reduced-motion: reduce)");queue=[];active=new Set;notice=document.createElement("div");pulse;paused=!1;reset(t){this.previous=t?$s(t):null,this.queue.length=0,this.notice.textContent="";for(const e of this.active)e.onfinish=null,e.cancel();this.active.clear(),this.pulse=void 0}setPaused(t){this.paused=t;for(const e of this.active)t&&e.playState==="running"&&e.pause(),!t&&e.playState==="paused"&&e.play()}track(t,e){return this.active.add(t),this.paused&&t.pause(),t.onfinish=()=>{this.active.delete(t),e?.()},t}update(t){if(!this.previous)return;const e=$s(t),a=rr(this.previous,e);this.previous=e,this.pulse&&(e.lives!==1||e.practicing)&&(this.active.delete(this.pulse),this.pulse.cancel(),this.pulse=void 0);for(const s of a)this.reduced.matches||(s==="chain"&&this.track(this.chain.animate({scale:[1,1.18,1]},320)),s==="bump"&&this.track(this.safe.animate({translate:["0","-4px","4px","-4px","0"]},240)),s==="last"&&(this.pulse=this.track(this.lives.firstElementChild.animate({scale:[1,1.12,1]},{duration:900,easing:"ease-in-out",iterations:1/0})))),this.notice.textContent?this.queue.length<2&&this.queue.push(s):this.show(s)}show(t){this.notice.textContent=nr[t];const e=[{opacity:0},{opacity:1,offset:Bs},{opacity:1,offset:1-Bs},{opacity:0}];this.reduced.matches||(e[0].transform="translateY(-8px)",e[1].transform=e[2].transform="none",e[3].transform="translateY(-8px)"),this.track(this.notice.animate(e,ro),()=>{const a=this.queue.shift();a?this.show(a):this.notice.textContent=""})}}const cr=`
.aero-moment { position: absolute; top: 24%; left: 50%; translate: -50% 0; opacity: 0;
  pointer-events: none; height: 44px; padding: 0 3px 4px; display: grid; place-items: center;
  border: solid transparent; border-width: 0 19px; border-radius: 22px;
  border-image: url(${lt("plate")}) 0 50 fill / 0 19px stretch;
  box-shadow: 0 8px 12px -5px #3a1c0680; font-size: clamp(15px, 2vw, 19px);
  font-weight: 900; line-height: 1.1; white-space: nowrap; }
.aero-boss div { display: grid; }
.aero-boss i, .aero-boss em { grid-area: 1 / 1; transform-origin: left; transition: none; }
.aero-boss em { background: var(--cream); }
.aero-boss.is-damaged i { transition: transform 250ms; }
.aero-boss.is-damaged em { transition: transform 420ms ease-out 260ms; }
@media (prefers-reduced-motion: reduce) {
  .aero-boss.is-damaged :is(em, i) { transition: none; }
  .aero-goal.is-on i { animation: none; }
}
`,hr=globalThis.matchMedia?.("(pointer: coarse), (max-width: 900px)").matches,Bt=hr?5:14,Is=new Intl.NumberFormat("en-US");class dr{constructor(t,e){this.shell=t,this.view=e;const a=document.createElement("style");a.textContent=sr+ir+or+cr,document.head.appendChild(a),t.appEl.classList.add("aero"),this.root.className="aero-hud",this.root.innerHTML=`
      <div class="aero-left">
        <div class="aero-sign"><small class="aero-room"></small><b class="aero-score">0</b></div>
        <div class="aero-lives" aria-label="Lives"></div>
        <div class="aero-extend" aria-label="Letters"></div>
      </div>
      <div class="aero-right">
        <div class="aero-goal" data-goal="chain"><i>★</i><span></span></div>
        <div class="aero-goal" data-goal="safe"><i>★</i><span>No bumps</span></div>
      </div>
      <div class="aero-boss"><span>BARON</span><div><em></em><i></i></div></div>
      <div class="aero-badge"></div>
      <div class="aero-card"><b></b><span></span></div>
      <div class="aero-floats"></div>`,t.stageWrap.insertBefore(this.root,t.stageWrap.querySelector(".r5-modal-backdrop"));const s=n=>this.root.querySelector(n);this.lives=s(".aero-lives"),this.score=s(".aero-score"),this.room=s(".aero-room"),this.goalChain=s("[data-goal=chain]"),this.goalSafe=s("[data-goal=safe]"),this.moments=new lr(this.root,this.goalChain,this.goalSafe,this.lives),this.boss=s(".aero-boss"),this.bossFill=s(".aero-boss i"),this.bossTrail=s(".aero-boss em"),this.card=s(".aero-card"),this.badge=s(".aero-badge");const o=s(".aero-extend");for(let n=0;n<6;n++){const l=document.createElement("img");l.alt="EXTEND"[n],o.append(l),this.letters.push(l)}const r=s(".aero-floats");for(let n=0;n<Bt;n++){const l=document.createElement("div");r.append(l),this.floats.push(l)}}root=document.createElement("div");markers;pixels=[];lives;score;room;letters=[];goalChain;goalSafe;moments;boss;bossFill;bossTrail;card;badge;cluster={count:0,x:0,top:0};badgeX=0;badgeY=0;sampleIn=0;bossX=0;bossY=0;point={x:0,y:0};active=Array.from({length:Bt},()=>({wx:0,wy:0,dx:0,dy:0,x:0,y:0,w:0,h:0,until:0,key:"",sum:0,animation:null}));floats=[];intro;shown=0;seen={};portraits(t){this.shell.appEl.classList.add("has-portrait"),this.shell.appEl.style.setProperty("--face",`url(${t[0]})`);for(let e=0;e<this.letters.length;e++)this.letters[e].src=t[e+1]}update(t,e){const a=this.seen,s=this.view.cam.rect;a.knows!==t.time>9&&this.shell.appEl.classList.toggle("aero-knows",a.knows=t.time>9);const o=this.view.cam;if(a.width!==s.width||a.height!==s.height||a.following!==o.following){if(a.following=o.following,this.root.classList.toggle("is-following",o.following),this.root.classList.toggle("is-short",o.following&&!o.rail&&s.height<700),o.following){this.markers||(this.markers=new ar(this.root,this.view));for(let m=this.pixels.length;m<=Math.max(s.width,s.height);m++)this.pixels.push(m+"px")}const u=o.following?o.rail:Math.max(0,s.left);a.width=s.width,a.height=s.height,this.root.style.setProperty("--left",u+"px"),this.root.style.setProperty("--floor",s.bottom+"px"),this.shell.appEl.classList.toggle("is-tall",u<110)}a.room!==t.stage.id&&(a.room=t.stage.id,this.room.textContent="Room "+t.stage.id),this.shown>t.score&&(this.shown=t.score),this.shown+=Math.ceil((t.score-this.shown)*Math.min(1,e*9)),this.shown!==a.score&&(a.score=this.shown,this.score.textContent=Is.format(this.shown));const r=t.player.lives,n=a.lives!==r;n&&(a.lives=r,this.lives.innerHTML=r>4?"<i></i> × "+r:"<i></i>".repeat(Math.max(0,r)));for(let u=0;u<6;u++)a[u]!==t.extendMask[u]&&this.letters[u].classList.toggle("is-on",a[u]=t.extendMask[u]);const l=Dt(t.stage),c=Math.min(l,t.bestChain),h=a.chain!==c*10+l;h&&(a.chain=c*10+l,this.goalChain.querySelector("span").textContent=`Chain ${c}/${l}`,this.goalChain.classList.toggle("is-on",c>=l)),this.showBadge(t,e,l),o.following&&(this.markers?.draw(t),this.trackWords());const d=a.safe!==(t.livesLost===0);d&&this.goalSafe.classList.toggle("is-on",a.safe=t.livesLost===0),(n||h||d||a.practicing!==t.practicing)&&(a.practicing=t.practicing,this.moments.update(t));const p=t.boss;p&&(this.bossX=p.x,this.bossY=p.y);const f=p?.alive?p.hp:-1;f!==a.hp&&(a.hp=f,this.boss.classList.toggle("is-on",f>=0),this.boss.classList.toggle("is-damaged",!!p&&f>=0&&f<p.maxHp),p&&(this.bossTrail.style.transform=this.bossFill.style.transform=`scaleX(${Math.max(0,f/p.maxHp)})`)),p&&a.phase!==p.phase&&(a.phase=p.phase,this.boss.querySelector("span").textContent="Baron · Phase "+p.phase,matchMedia("(prefers-reduced-motion: reduce)").matches||this.boss.animate([{scale:1.07},{scale:1}],{duration:480}))}showBadge(t,e,a){const s=this.view.cam,o=s.following?s.bunch:this.cluster;this.sampleIn-=e,!s.following&&this.sampleIn<=0&&(Jn(t.bubbles,o),this.sampleIn=.06);const r=o.count>=2&&t.gameState==="playing"?o.count:0,n=!this.seen.badge;if(r!==this.seen.badge&&(this.seen.badge=r,this.badge.classList.toggle("is-on",!!r),r&&(this.badge.textContent="×"+r,this.badge.classList.toggle("is-gold",r>=a),this.badge.animate([{scale:1.14},{scale:1}],{duration:200}))),!r)return;const l=Math.hypot(o.x-this.badgeX,o.top-this.badgeY)>.8,c=n||l?1:1-Math.exp(-e*12);this.badgeX+=(o.x-this.badgeX)*c,this.badgeY+=(o.top-this.badgeY)*c;const h=this.view.project(this.badgeX,this.badgeY,this.point),d=s.following?s.rail:0,p=d+24,f=s.following?h.x-(o.x-s.bunch.left)*s.rect.unit<d?-1:h.x+(s.bunch.right-o.x)*s.rect.unit>s.rect.width-d?1:0:0;f!==this.seen.side&&(this.seen.side=f,this.badge.classList.toggle("to-left",f<0),this.badge.classList.toggle("to-right",f>0));const u=Math.round(f<0?p:f>0?s.rect.width-p:Math.max(p,Math.min(s.rect.width-p,h.x))),m=s.following&&!d?t.boss?149:121:3,x=Math.round(Math.max(m,h.y-(s.rect.unit<40?25:34)));(u!==this.seen.x||x!==this.seen.y)&&(this.seen.x=u,this.seen.y=x,s.following?(this.badge.style.left=this.pixels[u],this.badge.style.top=this.pixels[x],this.badge.style.translate="-50% 0"):(this.badge.style.left=this.badge.style.top="",this.badge.style.translate=`calc(${u}px - 50%) ${x}px`))}setPaused(t){this.moments.setPaused(t)}endRoom(){this.moments.reset(),this.intro?.cancel(),this.boss.classList.remove("is-damaged")}stageCard(t,e="none"){this.moments.reset(t),this.sampleIn=0,this.seen.badge=void 0,this.shown=t.score;for(let s=0;s<Bt;s++)this.active[s].until=0,this.active[s].animation?.cancel();if(this.intro?.cancel(),e!=="none"||t.practicing)return;this.card.querySelector("b").textContent=t.stage.name,this.card.querySelector("span").textContent=t.stage.subtitle;const a=this.view.cam.following&&!this.view.cam.rail||matchMedia("(prefers-reduced-motion: reduce)").matches;this.intro=a?this.card.animate([{opacity:1},{opacity:1,offset:.93},{opacity:0}],{duration:4e3}):this.card.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none",offset:.08},{opacity:1,transform:"none",offset:.87},{opacity:0,transform:"translateY(-8px)"}],{duration:3100,easing:"ease-out"})}trackWords(){const{rect:t,rail:e}=this.view.cam,a=performance.now();for(let s=0;s<Bt;s++){const o=this.active[s];if(a>=o.until)continue;const r=this.view.project(o.wx,o.wy,this.point),n=Math.min(t.width/2,e+o.w);let l=Math.round(Math.max(n,Math.min(t.width-n,r.x+o.dx)));const c=Math.round(Math.max(Math.max(0,t.top-22)+o.h*2.4,Math.min(t.bottom-o.h,r.y+o.dy))),h=this.seen.x,d=this.seen.y;if(this.seen.badge&&Math.abs(l-h)<o.w+25&&Math.abs(c-d-10)<o.h*2+12){const p=h+(h<t.width/2?1:-1)*(o.w+26);p>=n&&p<=t.width-n&&(l=Math.round(p))}l!==o.x&&(this.floats[s].style.left=this.pixels[o.x=l]),c!==o.y&&(this.floats[s].style.top=this.pixels[o.y=c])}}float(t,e,a,s,o){const r=a.startsWith("CHAIN"),n=r||/^[0-9]/.test(a),l=this.view.cam.rect,c=this.view.project(t,e,this.point),h=c.x,d=performance.now(),p=a.startsWith("+")?Number(a.slice(1).replaceAll(",","")):0;let f=0,u=p;if(!n){let z=1/0;for(let G=1;G<Bt;G++){const _=this.active[G];if(p&&_.key===a&&d<_.until-420&&(this.view.cam.following?Math.abs(_.wx-t)<4&&Math.abs(_.wy-e)<4:Math.abs(_.x-c.x)<4*l.unit&&Math.abs(_.y-c.y)<4*l.unit)){f=G,u+=_.sum,c.x=_.x;break}p&&!_.sum&&_.until>d||_.until<z&&(z=_.until,f=G)}if(z===1/0&&p===u)return}const m=this.active[f];m.key=a,m.sum=u,u!==p&&(a="+"+Is.format(u));const x=this.floats[f],b=this.view.cam,v=b.following?l.width-2*b.rail-14:1/0,k=Math.min(Math.floor(v/(a.length*.68)),Math.max(15,Math.round(o*Math.min(1,l.unit/48))));x.textContent=a,x.style.fontSize=k+"px",x.style.color=r?"#ffe367":s;const y=p||n?k*a.length*.36+5:x.offsetWidth*.56+5,M=k*.75,w=b.following?b.rail:Math.max(0,Math.min(l.left,l.width/2-y));let C=Math.max(w+y,Math.min(l.width-w-y,c.x));const $=Math.max(w+y,Math.min(l.width-w-y,h)),N=Math.max(0,l.top-22)+M+k,q=Math.max(N,Math.min(l.bottom-M,c.y-k*.85));if(typeof this.seen.hp=="number"&&this.seen.hp>=0){const z=this.view.project(this.bossX,this.bossY,this.point),G=2.45*l.unit+y;Math.abs(C-z.x)<G&&Math.abs(q-z.y)<3*l.unit+M&&(C=z.x<l.width/2?Math.min(l.width-w-y,z.x+G):Math.max(w+y,z.x-G))}let j=q;for(let z=0;z<7;z++){let G=!1;for(let H=0;H<Bt;H++){const bt=this.active[H];if(f!==H&&d<bt.until&&Math.abs(bt.x-C)<bt.w+y&&Math.abs(bt.y-j)<bt.h+M){G=!0;break}}if(!G)break;const _=(1+(z>>1))*(M*2+3);j=z%2===0?q-_:q+_,(j<N||j>l.bottom-M)&&(j=q)}const A=r?1100:820;if(Object.assign(m,{wx:t,wy:e,dx:C-$,dy:j-q-k*.85,x:C,y:j,w:y,h:M,until:d+A}),x.style.left=C+"px",x.style.top=j+"px",m.animation){m.animation.effect?.updateTiming({duration:A}),m.animation.currentTime=0,m.animation.play();return}m.animation=x.animate([{opacity:.75,transform:"translate(-50%,-50%) scale(.84)"},{opacity:1,transform:"translate(-50%,-62%) scale(1.1)",offset:.14},{opacity:1,transform:"translate(-50%,-100%)",offset:.7},{opacity:0,transform:"translate(-50%,-126%)"}],{duration:A,easing:"ease-out"})}}const Rs=[1.75,1.5,1.25,1],pr=900;class fr{step=0;elapsed=0;frames=0;slow=0;fast=0;smoothMs=0;recovery=12;stalled=!1;get ratio(){return Rs[this.step]}resetWindow(){this.elapsed=this.frames=this.slow=this.fast=this.smoothMs=0,this.stalled=!1}sample(t,e=!0){if(!e)return this.resetWindow(),!1;if(!(t>0&&t<=100))return!1;const a=t>=90&&!this.stalled;if(this.stalled=t>=90,a||(this.smoothMs=t<18?this.smoothMs+t:0,this.elapsed+=t,this.frames++,this.elapsed<pr))return!1;const s=this.elapsed/this.frames;if(this.elapsed=this.frames=0,this.slow=s>18.5&&this.smoothMs<250?this.slow+1:0,this.fast=s<17.1?this.fast+1:0,this.slow>=2&&this.step<Rs.length-1)this.step++;else if(this.fast>=this.recovery&&this.step>0)this.step--,this.recovery=Math.min(120,this.recovery*2);else return!1;return this.resetWindow(),!0}}const _s=.05;function be(i,t,e,a,s,o=!1){if(t.vy>0)return!1;const r=s-a,n=t.y-a;if(!o){const c=i.stage.shelves;let h=-1/0;for(let d=0;d<c.length;d++){const p=c[d];r>=p.y-_s&&n<=p.y&&Math.abs(t.x-p.x)<=p.w*.5+e*.6&&p.y>h&&(h=p.y)}if(h>-1/0)return t.y=h+a,t.vy=0,!0}return(!i.stage.wrapVertical||Math.abs(t.x)>=Qe)&&n<=P&&(!i.stage.wrapVertical||r>=P-_s)?(t.y=P+a,t.vy=0,!0):!1}function ts(i,t,e){return i.stage.wrapVertical&&t.y<P-1?(t.y=gt+.6,t.px=t.x,t.py=t.y,t.vy<-6&&(t.vy=-6),!0):!1}const Ce=pt*.5-.45,ur=8;function Je(i){if(i.boss!==null&&i.boss.alive)return!1;for(let t=0;t<i.enemies.length;t++)if(i.enemies[t].alive)return!1;return!0}function Hs(i){const t=P+g.playerHalfH;return{x:-4.2,y:t,px:-4.2,py:t,vx:0,vy:0,facing:1,onGround:!0,coyote:g.coyote,jumpBuffer:0,jumping:!1,dropTimer:0,lives:i,invuln:0,hurt:0,blowCooldown:0,blowQueued:0,blowAnim:0,bounceGrace:0,sneakers:!1,candy:!1,runDist:0}}function js(i,t,e){const a=t-i;return Math.abs(a)<=e?t:i+Math.sign(a)*e}function mr(i,t,e){const a=i.player;a.invuln>0&&(a.invuln=Math.max(0,a.invuln-t)),a.blowCooldown>0&&(a.blowCooldown=Math.max(0,a.blowCooldown-t)),a.blowAnim>0&&(a.blowAnim=Math.max(0,a.blowAnim-t)),a.bounceGrace>0&&(a.bounceGrace=Math.max(0,a.bounceGrace-t)),a.dropTimer>0&&(a.dropTimer=Math.max(0,a.dropTimer-t));const s=a.hurt>0;a.hurt>0&&(a.hurt=Math.max(0,a.hurt-t)),a.onGround?a.coyote=g.coyote:a.coyote>0&&(a.coyote=Math.max(0,a.coyote-t)),a.jumpBuffer>0&&(a.jumpBuffer=Math.max(0,a.jumpBuffer-t));let o=!1;if(s)a.vx=js(a.vx,0,ur*t);else{const d=Math.abs(e.moveX)>.01?Math.max(-1,Math.min(1,e.moveX)):(e.right?1:0)-(e.left?1:0);d>.05?a.facing=1:d<-.05&&(a.facing=-1);const p=a.sneakers?g.bootsSpeed:g.runSpeed,f=d*p,u=a.onGround?Math.abs(d)<=.01||f*a.vx<0?g.groundBrake:g.groundAccel:g.airAccel;a.vx=js(a.vx,f,u*t),e.jumpPressed&&(e.down&&a.onGround&&a.y-g.playerHalfH>P+.05?(a.dropTimer=.2,a.onGround=!1,a.coyote=0,a.jumpBuffer=0,a.jumping=!1,o=!0):a.jumpBuffer=g.jumpBuffer),a.jumping&&(a.vy<=0?a.jumping=!1:!e.jumpHeld&&a.vy<=g.jumpCutFrom&&(a.vy*=g.jumpCut,a.jumping=!1)),!o&&a.jumpBuffer>0&&a.coyote>0&&(a.vy=g.jumpSpeed,a.onGround=!1,a.coyote=0,a.jumpBuffer=0,a.jumping=!0,i.emit("jump",a.x,a.y-g.playerHalfH))}let r=a.vy>0?g.gravity:g.fallGravity;!a.onGround&&!s&&e.jumpHeld&&Math.abs(a.vy)<2.2&&(r*=.5),a.vy=Math.max(-15,a.vy-r*t);const n=a.y;a.x+=a.vx*t,a.y+=a.vy*t,a.x<-Ce?(a.x=-Ce,a.vx=0):a.x>Ce&&(a.x=Ce,a.vx=0);const l=gt-g.playerHalfH;a.y>l&&(a.vy>0||!i.stage.wrapVertical)&&(a.y=l,a.vy>0&&(a.vy=0));const c=-a.vy,h=be(i,a,g.playerHalfW,g.playerHalfH,n,a.dropTimer>0);a.onGround=h,h&&(a.jumping=!1,c>4&&i.emit("land",a.x,a.y-g.playerHalfH,{value:c}),!s&&a.jumpBuffer>0&&(a.vy=g.jumpSpeed,a.onGround=!1,a.coyote=0,a.jumpBuffer=0,a.jumping=!0,i.emit("jump",a.x,a.y-g.playerHalfH))),ts(i,a),a.onGround&&(a.runDist+=Math.abs(a.vx)*t)}function ye(i,t,e){const a=i.player;i.practicing||a.invuln>0||i.gameState!=="playing"||Je(i)||(a.lives=Math.max(0,a.lives-1),i.livesLost+=1,a.hurt=g.hurtTime,a.invuln=g.invulnTime,a.vx=(a.x>=t?1:-1)*6,a.vy=7,a.onGround=!1,a.jumping=!1,a.coyote=0,a.jumpBuffer=0,a.sneakers=!1,a.candy=!1,i.emit("player_hurt",a.x,a.y),a.lives<=0&&(i.gameState="lose",i.loseReason=e,i.emit("game_over",a.x,a.y)))}const ve=8,ae=.3,Ha=6.5,ue=.25,Os=.55,fa=9,lo=3.2;function co(i,t){for(let e=0;e<i.enemies.length;e++){const a=i.enemies[e];if(a.id===t)return a}return null}function Us(i,t,e){if(Math.abs(t)>ve-ue)return!1;const a=e-ue;if(Math.abs(a-P)<=.15)return!(i.stage.wrapVertical&&Math.abs(t)<Qe);for(let s=0;s<i.stage.shelves.length;s++){const o=i.stage.shelves[s];if(Math.abs(a-o.y)<=.15&&Math.abs(t-o.x)<=o.w*.5)return!0}return!1}function Ns(i,t,e){const a={id:i.newId(),kind:"fire",x:t,y:e,px:t,py:e,vx:0,vy:0,dir:1,age:0,life:lo,grounded:!0,carryId:0,alive:!0};i.hazards.push(a)}function ua(i,t){if(t.carryId>0){const e=co(i,t.carryId);e&&e.alive&&we(i,e,2e3),t.carryId=0}t.alive=!1}function xr(i,t){if(t.elem==="lightning"){i.emit("lightning",t.x,t.y,{id:t.id});const e=i.newId();for(let a=0;a<2;a++){const s=a===0?-1:1,o={id:i.newId(),kind:"bolt",x:t.x,y:t.y,px:t.x,py:t.y,vx:24*s,vy:0,dir:s,age:0,life:2,grounded:!1,carryId:0,alive:!0,pairId:e,hitBoss:!1};i.hazards.push(o)}}else if(t.elem==="water"){i.emit("water",t.x,t.y,{id:t.id});const e=t.x>=i.player.x?1:-1;for(let a=0;a<9;a++){const s={id:i.newId(),kind:"water",x:t.x,y:t.y,px:t.x,py:t.y,vx:e*Ha,vy:0,dir:e,age:-a*.05,life:5,grounded:!1,carryId:0,alive:!0,wallHits:0,endTimer:-1,carryTime:0,hitBoss:!1};i.hazards.push(s)}}else if(t.elem==="fire"){i.emit("fire",t.x,t.y,{id:t.id});const e={id:i.newId(),kind:"fire",x:t.x,y:t.y,px:t.x,py:t.y,vx:0,vy:-9,dir:1,age:0,life:4,grounded:!1,carryId:0,alive:!0,spreadTimer:0,spreadLeft:0,spreadRight:0,spreadCount:0,spreadLeftDone:!1,spreadRightDone:!1};i.hazards.push(e)}}function gr(i,t){const e=t.x+t.facing*.6,a=t.y+.1,s={id:i.newId(),kind:"orb",x:e,y:a,px:e,py:a,vx:t.facing*6.4,vy:0,dir:t.facing,age:0,life:2.6,grounded:!1,carryId:0,alive:!0};return i.hazards.push(s),i.emit("shoot",e,a,{id:s.id,dir:t.facing}),s}function Pe(i,t,e,a,s,o){const r=Math.hypot(a,s)||1,n=a/r,l=s/r,c={id:i.newId(),kind:"flask",x:t,y:e,px:t,py:e,vx:n*o,vy:l*o,dir:n>=0?1:-1,age:0,life:4,grounded:!1,carryId:0,alive:!0};return i.hazards.push(c),c}function br(i,t,e){t.age+=e,t.life-=e,t.x+=t.vx*e;const a=ve-.15;t.x<=-a?(t.x=-a,t.alive=!1):t.x>=a&&(t.x=a,t.alive=!1);const s=t.px<t.x?t.px:t.x,o=t.px>t.x?t.px:t.x,r=s-g.enemyHalfW,n=o+g.enemyHalfW;for(let l=0;l<i.enemies.length;l++){const c=i.enemies[l];!c.alive||c.state==="trapped"||Math.abs(c.y-t.y)<.95&&c.x>=r&&c.x<=n&&we(i,c,1500)}if(i.boss&&i.boss.alive&&!t.hitBoss){const l=i.boss.x<s?s:i.boss.x>o?o:i.boss.x;if(Math.hypot(i.boss.x-l,i.boss.y-t.y)<g.bossRadius){if(t.hitBoss=!0,t.pairId)for(let c=0;c<i.hazards.length;c++){const h=i.hazards[c];h.pairId===t.pairId&&(h.hitBoss=!0)}ia(i,2,l,t.y)}}t.life<=0&&(t.alive=!1)}function yr(i,t,e){if(t.age+=e,t.age<0){t.px=t.x,t.py=t.y;return}if(t.life-=e,t.endTimer!==void 0&&t.endTimer>=0&&(t.endTimer-=e,t.endTimer<=0)){ua(i,t);return}const a=t.y;if(t.vy=Math.max(-15,t.vy-g.gravity*e),t.vx=t.dir*Ha,t.x+=t.vx*e,t.y+=t.vy*e,t.grounded=be(i,t,ae,ae,a),t.y<P-.35){ua(i,t);return}const s=ve-ae-.05;if(t.x<=-s||t.x>=s){t.x=t.x<0?-s:s;const o=t.wallHits??0,r=t.grounded&&t.y<=P+ae+.15;t.dir=t.dir===1?-1:1,t.vx=t.dir*Ha,t.wallHits=o+1,o>=1&&r&&(t.endTimer===void 0||t.endTimer<0)&&(t.endTimer=.5)}if(t.carryId===0)for(let o=0;o<i.enemies.length;o++){const r=i.enemies[o];if(!(!r.alive||r.state!=="active")&&Math.hypot(t.x-r.x,t.y-r.y)<.85){r.state="swept",r.windup=0,t.carryId=r.id,t.carryTime=0;break}}if(t.carryId>0){const o=co(i,t.carryId);!o||!o.alive?t.carryId=0:(o.x=t.x,o.y=t.y,o.vx=t.vx,o.vy=t.vy,t.carryTime=(t.carryTime??0)+e,t.carryTime>=1.6&&(we(i,o,2e3),t.carryId=0))}i.boss&&i.boss.alive&&!t.hitBoss&&Math.hypot(t.x-i.boss.x,t.y-i.boss.y)<g.bossRadius+ae&&(t.hitBoss=!0,ia(i,1,t.x,t.y)),t.life<=0&&ua(i,t)}function vr(i,t,e){if(t.age+=e,t.life-=e,t.grounded){if(t.life<=0){t.alive=!1;return}if(t.spreadCount!==void 0&&t.spreadCount>0&&t.spreadCount<fa&&(!t.spreadLeftDone||!t.spreadRightDone)&&(t.spreadTimer=(t.spreadTimer??0)-e,t.spreadTimer<=0)){if(t.spreadTimer+=.06,!t.spreadLeftDone&&t.spreadCount<fa){const a=t.spreadLeft??1,s=t.x-a*Os;Us(i,s,t.y)?(Ns(i,s,t.y),t.spreadLeft=a+1,t.spreadCount++):t.spreadLeftDone=!0}if(!t.spreadRightDone&&t.spreadCount<fa){const a=t.spreadRight??1,s=t.x+a*Os;Us(i,s,t.y)?(Ns(i,s,t.y),t.spreadRight=a+1,t.spreadCount++):t.spreadRightDone=!0}}for(let a=0;a<i.enemies.length;a++){const s=i.enemies[a];!s.alive||s.state==="trapped"||Math.hypot(t.x-s.x,t.y-s.y)<.75&&we(i,s,1500)}}else{const a=t.y;if(t.y+=t.vy*e,be(i,t,ue,ue,a))t.grounded=!0,t.vx=0,t.vy=0,t.life=lo,t.spreadTimer=.06,t.spreadLeft=1,t.spreadRight=1,t.spreadCount=1,t.spreadLeftDone=!1,t.spreadRightDone=!1;else if(t.y<P-.5||t.life<=0){t.alive=!1;return}}i.boss&&i.boss.alive&&Math.hypot(t.x-i.boss.x,t.y-i.boss.y)<g.bossRadius+ue&&ia(i,1,t.x,t.y)}function wr(i,t,e){if(t.age+=e,t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,Math.abs(t.x)>=ve-.15||t.life<=0){t.alive=!1;return}const a=i.player;a.invuln<=0&&a.hurt<=0&&Math.hypot(t.x-a.x,t.y-a.y)<.62&&(t.alive=!1,ye(i,t.x,"A slinger pebble hit you!"))}function kr(i,t,e){if(t.age+=e,t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,Math.abs(t.x)>=ve-.15||t.y<=P+.2||t.y>=gt+1||t.life<=0){t.alive=!1;return}const a=i.player;a.invuln<=0&&a.hurt<=0&&Math.hypot(t.x-a.x,t.y-a.y)<.7&&(t.alive=!1,ye(i,t.x,"The Baron got you with a flask!"))}function Mr(i,t){const e=i.hazards.length;for(let s=0;s<e;s++){const o=i.hazards[s];o.alive&&(o.kind==="bolt"?br(i,o,t):o.kind==="water"?yr(i,o,t):o.kind==="fire"?vr(i,o,t):o.kind==="orb"?wr(i,o,t):o.kind==="flask"&&kr(i,o,t))}let a=0;for(let s=0;s<i.hazards.length;s++){const o=i.hazards[s];o.alive&&(i.hazards[a++]=o)}i.hazards.length=a}const qs=.36,ze=pt*.5-.45,Sr=1.7,Gs=.75;function ja(i,t,e=-1){for(let a=0;a<i.loot.length;a++){const s=i.loot[a];if(!(!s.alive||s.kind!==t)&&(e<0||s.variant===e))return!0}return!1}function Tr(i){for(let t=0;t<6;t++)if(!i.extendMask[t]&&!ja(i,"letter",t))return t;return-1}function se(i,t,e,a,s,o,r,n){const l={id:i.newId(),kind:t,variant:e,points:a,x:s,y:o,px:s,py:o,vx:r,vy:n,age:0,life:12,grounded:!1,alive:!0};i.loot.push(l),i.emit("drop",s,o,{id:l.id,loot:t,variant:e,value:a})}function ho(i,t,e,a){const s=(i.rand()*2-1)*2.2,o=Tr(i);if(o>=0&&(a===3||i.rand()<.12))se(i,"letter",o,2e3,t,e,s,5);else{const r=i.rand(),n=!i.player.sneakers&&!ja(i,"sneaker"),l=!i.player.candy&&!ja(i,"candy");if(r<.07&&n)se(i,"sneaker",0,800,t,e,s,5);else if(r<.14&&l)se(i,"candy",0,800,t,e,s,5);else{const c=Math.max(0,Math.min(5,a)),h=c===0?i.rand()<.5?0:1:c,d=500*(1<<c);se(i,"gem",h,d,t,e,s,5)}}if(a>=3)for(let r=0;r<2;r++){const n=Math.floor(i.rand()*3),l=(r===0?-1:1)*(1.8+i.rand()*1.4);se(i,"gem",n,300,t,e,l,5)}}function Er(i,t){const e=i.player,a=Je(i),s=i.gameState==="playing"&&e.lives>0&&e.hurt<=0;for(let r=0;r<i.loot.length;r++){const n=i.loot[r];if(!n.alive)continue;if(n.age+=t,n.life-=t,!a&&n.life<=0){n.alive=!1;continue}const l=e.x-n.x,c=e.y-n.y,h=Math.hypot(l,c);if(a){if(h>.001){const f=Math.min(18,Math.max(8,h*9));n.vx=l/h*f,n.vy=c/h*f,n.x+=n.vx*t,n.y+=n.vy*t}}else if(s&&n.age>.35&&h<Sr&&h>.001){const f=36*t;n.vx+=l/h*f,n.vy+=c/h*f;const u=Math.hypot(n.vx,n.vy);if(u>12){const m=12/u;n.vx*=m,n.vy*=m}n.x+=n.vx*t,n.y+=n.vy*t}else{const f=n.y;n.vy=Math.max(-15,n.vy-g.gravity*t),n.x+=n.vx*t,n.y+=n.vy*t,n.x<-ze?(n.x=-ze,n.vx=Math.abs(n.vx)*.4):n.x>ze&&(n.x=ze,n.vx=-Math.abs(n.vx)*.4);const u=-n.vy;be(i,n,qs,qs,f,!1)&&(!n.grounded&&u>1.2?(n.grounded=!0,n.vy=u*.35,n.vx*=.6):(n.grounded=!0,n.vy=0,n.vx=0)),ts(i,n)}const d=e.x-n.x,p=e.y-n.y;if(e.lives>0&&d*d+p*p<=Gs*Gs){if(n.alive=!1,i.score+=n.points,i.emit("loot",n.x,n.y,{loot:n.kind,variant:n.variant,value:n.points,id:n.id}),n.kind==="sneaker")e.sneakers=!0;else if(n.kind==="candy")e.candy=!0;else if(n.kind==="letter"){n.variant>=0&&n.variant<6&&(i.extendMask[n.variant]=!0);let f=!0;for(let u=0;u<6;u++)if(!i.extendMask[u]){f=!1;break}if(f){for(let u=0;u<6;u++)i.extendMask[u]=!1;e.lives+=1,i.emit("extend",n.x,n.y,{value:e.lives})}}}}let o=0;for(let r=0;r<i.loot.length;r++)i.loot[r].alive&&(o!==r&&(i.loot[o]=i.loot[r]),o++);i.loot.length=o}const at=pt*.5-.45,Ar=1.45,Lr=.15,Fs=.12,Cr=1.05,Ze=new WeakMap;function Pr(i,t){const e=Ze.get(i);e!==void 0&&Ze.set(t,e)}function po(i,t,e,a){return{id:i.newId(),kind:t,x:e,y:a,px:e,py:a,vx:0,vy:0,facing:e>0?-1:1,onGround:!1,state:"active",angry:!1,timer:1.2+i.rand()*1.4,windup:0,walkDist:0,alive:!0}}function zr(i,t,e){const a=i.stage.shelves;for(let s=0;s<a.length;s++){const o=a[s],r=o.y-e;if(r>.3&&r<=3.1&&Math.abs(t-o.x)<=o.w*.5+g.enemyHalfW*.5)return!0}return!1}function Ds(i,t){t.facing=i.player.x>=t.x?1:-1,t.onGround&&i.player.y-t.y>1.2&&zr(i,t.x,t.y-g.enemyHalfH)&&(t.vy=13,t.onGround=!1)}function $r(i,t,e,a,s){const o=a-g.enemyHalfH;if(o<=P+.05)return;const r=i.stage.shelves;for(let n=0;n<r.length;n++){const l=r[n];if(Math.abs(o-l.y)>.08||Math.abs(e-l.x)>l.w*.5+g.enemyHalfW*.6)continue;const c=Math.max(0,l.w*.5-Lr),h=t.facing>0?e-l.x<c:l.x-e<c,d=t.facing>0?t.x-l.x>=c:l.x-t.x>=c;h&&d&&i.rand()<.5&&(t.facing=t.facing===1?-1:1,t.x=l.x-t.facing*c,t.vx=t.facing*s);return}}function ie(i,t,e,a,s){const o=t.x,r=t.y,n=t.onGround,l=t.vy>0?g.gravity:g.fallGravity;t.vy=Math.max(-15,t.vy-l*e),t.x+=t.vx*e,t.y+=t.vy*e,s&&n&&$r(i,t,o,r,a),t.x<-at?(t.x=-at,t.facing=1,t.vx<0&&(t.vx=-t.vx)):t.x>at&&(t.x=at,t.facing=-1,t.vx>0&&(t.vx=-t.vx));const c=gt-g.enemyHalfH;t.y>c&&t.vy>0&&(t.y=c,t.vy=0),t.onGround=be(i,t,g.enemyHalfW,g.enemyHalfH,r,!1),ts(i,t),t.onGround&&(t.walkDist+=Math.abs(t.x-o))}function Br(i,t){const e=i.enemies;for(let a=0;a<e.length;a++){const s=e[a];if(!(!s.alive||s.state!=="active"||!s.onGround))for(let o=a+1;o<e.length;o++){const r=e[o];if(!r.alive||r.state!=="active"||!r.onGround||Math.abs(s.y-r.y)>.3)continue;const n=r.x-s.x;if(Math.abs(n)>=Cr)continue;const l=(n>=0?1:-1)*.9*t;s.x=Math.max(-at,s.x-l),r.x=Math.min(at,Math.max(-at,r.x+l)),s.x=Math.min(at,s.x)}}}function Ir(i,t){const e=i.stageTime>=g.readyTime,a=i.player,s=g.playerHalfW+g.enemyHalfW-Fs,o=g.playerHalfH+g.enemyHalfH-Fs;for(let n=0;n<i.enemies.length;n++){const l=i.enemies[n];if(!l.alive||l.state==="trapped"||l.state==="swept")continue;if(!e){l.kind!=="glider"&&(l.vx=0,ie(i,l,t,0,!1));continue}const c=l.angry?Ar:1;if(l.kind==="glider"){const h=2.7*c;l.vx===0?l.vx=l.facing*h:l.vx=(l.vx>0?1:-1)*h,l.vy===0?l.vy=h:l.vy=(l.vy>0?1:-1)*h,l.x+=l.vx*t,l.y+=l.vy*t,l.x<=-at?(l.x=-at,l.vx=Math.abs(l.vx)):l.x>=at&&(l.x=at,l.vx=-Math.abs(l.vx)),l.y>=gt-.5?(l.y=gt-.5,l.vy=-Math.abs(l.vy)):l.y<=P+.55&&(l.y=P+.55,l.vy=Math.abs(l.vy)),l.facing=l.vx>=0?1:-1}else if(l.kind==="bopper"){const h=2.2*c;l.vx=l.facing*h,l.timer-=t,l.timer<=0&&(l.timer=(1.6+i.rand()*.4)/c,Ds(i,l),l.vx=l.facing*h),ie(i,l,t,h,!0)}else if(l.kind==="slinger"){const h=1.7*c;l.windup>0?(l.vx=0,l.windup+=t/.45*c,l.windup>=1&&(l.windup=0,gr(i,l),l.timer=2.4/c),ie(i,l,t,0,!1)):(l.vx=l.facing*h,l.timer-=t,l.timer<=0&&(Math.abs(a.y-l.y)<=1.3?(l.facing=a.x>=l.x?1:-1,l.vx=0,l.windup=.001,i.emit("windup",l.x,l.y,{id:l.id,enemy:l.kind,dir:l.facing})):(Ds(i,l),l.vx=l.facing*h,l.timer=.8/c)),ie(i,l,t,h,l.windup===0))}else{if(l.onGround)if(l.vx=0,l.windup>0){if(l.windup+=t/.28*c,l.windup>=1){l.windup=0;const h=(Ze.get(l)??0)+1;Ze.set(l,h),h%3===0&&(l.facing=a.x>=l.x?1:-1),l.vy=11.5,l.vx=3.2*c*l.facing,l.onGround=!1,l.timer=(.5+i.rand()*.4)/c}}else l.timer-=t,l.timer<=0&&(l.windup=.001);ie(i,l,t,0,!1),l.onGround&&(l.vx=0)}Math.abs(a.x-l.x)<s&&Math.abs(a.y-l.y)<o&&ye(i,l.x,"A wind-up critter bumped you!")}let r=0;for(let n=0;n<i.enemies.length;n++)i.enemies[n].alive&&(r!==n&&(i.enemies[r]=i.enemies[n]),r++);i.enemies.length=r,Br(i,t)}function we(i,t,e){t.alive&&(t.alive=!1,i.score+=e,i.emit("kill",t.x,t.y,{id:t.id,value:e,enemy:t.kind}),ho(i,t.x,t.y,0))}const Ws=1.6,ta=8,Vs=2.9,Ys=9,$e=6.2,Xs=.24,Rr=.7,Ks=13,_r=.75,Hr=8;function Oa(i){return i===1?2.6:i===2?2.2:1.9}function Ua(i,t,e,a){const s=po(i,t,e,a);i.enemies.indexOf(s)<0&&i.enemies.push(s)}function Qs(i,t,e,a){const s=t-i.x,o=e-i.y,r=Math.hypot(s,o);r<=a||r<1e-6?(i.x=t,i.y=e):(i.x+=s/r*a,i.y+=o/r*a)}function jr(i){if(!i.boss)return null;const t=i.boss.x;return{x:t,y:ta,px:t,py:ta,vx:0,vy:0,hp:i.boss.hp,maxHp:i.boss.hp,phase:1,time:0,mode:"fly",modeTime:0,fireTimer:Oa(1),aimX:-1,aimY:0,facing:-1,hitCooldown:0,alive:!0,facingTimer:0,attackCount:0,noCritterTimer:0,dropSide:-1}}function ia(i,t,e,a){const s=i.boss;if(!s||!s.alive||i.stageTime<1.2||s.hitCooldown>0)return;if(s.hitCooldown=.3,s.hp=Math.max(0,s.hp-t),i.score+=2e3,i.emit("boss_hit",e,a,{value:s.hp}),s.hp<=0){s.mode="dead",s.modeTime=0,s.alive=!1,s.vx=s.facing*.8,s.vy=-1,i.score+=2e4;for(let n=0;n<i.enemies.length;n++){const l=i.enemies[n];l.alive&&we(i,l,1e3)}for(let n=0;n<i.hazards.length;n++){const l=i.hazards[n];l.alive&&(l.kind==="orb"||l.kind==="flask")&&(l.alive=!1)}i.emit("boss_defeat",s.x,s.y,{value:2e4});return}const o=s.hp/s.maxHp,r=o>2/3?1:o>1/3?2:3;for(;s.phase<r;){const n=s.phase+1;s.phase=n,i.emit("boss_phase",s.x,s.y,{value:n});let l=0;for(let c=0;c<i.enemies.length;c++)i.enemies[c].alive&&l++;l<4&&(Ua(i,"bopper",-3,5),Ua(i,"hopper",3,5))}}function Or(i,t){const e=i.boss;if(!e)return;if(!e.alive||e.mode==="dead"){e.vy=Math.max(-5,e.vy-9*t),e.vx*=Math.pow(.4,t),e.x+=e.vx*t,e.y+=e.vy*t,e.y<-10&&(e.y=-10,e.vx=0,e.vy=0);return}e.hitCooldown>0&&(e.hitCooldown=Math.max(0,e.hitCooldown-t)),(e.facingTimer??0)>0&&(e.facingTimer=Math.max(0,(e.facingTimer??0)-t));const a=e.x,s=e.y,o=i.player;if(i.stageTime<Ws){const n=Math.max(0,Math.min(1,i.stageTime/Ws)),l=n*n*(3-2*n),h=(i.stage.boss?i.stage.boss.x:0)*(1-l),d=ta+(Vs-ta)*l;Qs(e,h,d,Ys*t),e.vx=t>0?(e.x-a)/t:0,e.vy=t>0?(e.y-s)/t:0;return}if(e.mode==="fly"&&(e.facingTimer??0)<=0){const n=o.x>=e.x?1:-1;n!==e.facing&&(e.facing=n,e.facingTimer=.4)}if(e.modeTime+=t,e.mode!=="dash"){let n=e.phase===1?1:e.phase===2?1.15:1.3;(e.mode==="aim"||e.mode==="dash_warn")&&(n=.25),e.time+=t*n;const l=4.9*Math.sin(.62*e.time),c=Vs+.75*Math.sin(1.24*e.time);Qs(e,l,c,Ys*t)}if(e.mode==="fly"){if(e.fireTimer-=t,e.fireTimer<=0)if(e.attackCount=(e.attackCount??0)+1,e.phase===3&&e.attackCount%3===0){e.mode="dash_warn",e.modeTime=0;const n=o.x-e.x,l=o.y-e.y,c=Math.hypot(n,l)||1;e.aimX=n/c,e.aimY=l/c,i.emit("boss_dash",e.x,e.y)}else{e.mode="aim",e.modeTime=0;const n=e.x+e.facing*1.7,l=e.y-.1,c=o.x-n,h=o.y-l,d=Math.hypot(c,h)||1;e.aimX=c/d,e.aimY=h/d,i.emit("boss_aim",n,l)}}else if(e.mode==="aim"){if(e.modeTime>=g.bossAimTime){const n=e.x+e.facing*1.7,l=e.y-.1;if(e.phase===1)Pe(i,n,l,e.aimX,e.aimY,$e);else{const c=Math.cos(Xs),h=Math.sin(Xs);Pe(i,n,l,e.aimX*c+e.aimY*h,-e.aimX*h+e.aimY*c,$e),Pe(i,n,l,e.aimX,e.aimY,$e),Pe(i,n,l,e.aimX*c-e.aimY*h,e.aimX*h+e.aimY*c,$e)}i.emit("boss_shot",n,l),e.mode="fly",e.modeTime=0,e.fireTimer=Oa(e.phase)}}else if(e.mode==="dash_warn")e.modeTime>=Rr&&(e.mode="dash",e.modeTime=0);else if(e.mode==="dash"){e.x+=e.aimX*Ks*t,e.y+=e.aimY*Ks*t;const n=Hr-g.bossRadius,l=P+1.7,c=gt-.5;let h=!1;e.x<-n?e.x=-n:e.x>n&&(e.x=n),e.y<=l?(e.y=l,h=!0):e.y>c&&(e.y=c),(h||e.modeTime>=_r)&&(e.mode="fly",e.modeTime=0,e.fireTimer=Oa(e.phase))}e.vx=t>0?(e.x-a)/t:0,e.vy=t>0?(e.y-s)/t:0,o.invuln<=0&&o.hurt<=0&&Math.hypot(o.x-e.x,o.y-e.y)<1.35&&ye(i,e.x,"The Baron bumped into you!");let r=0;for(let n=0;n<i.enemies.length;n++)i.enemies[n].alive&&r++;if(r>0)e.noCritterTimer=0;else if(e.noCritterTimer=(e.noCritterTimer??0)+t,e.noCritterTimer>=6){e.noCritterTimer=0;const n=e.dropSide===1?-1:1;e.dropSide=n,Ua(i,"bopper",n*3,5)}}const rt=16,Nt=12,fo=16,uo=12,Na=(i,t,e)=>Math.max(t,Math.min(e,i)),ma=(i,t,e)=>{const a=Na((i-t)/(e-t),0,1);return a*a*(3-2*a)};function Js(i){const t=new Float32Array(rt*Nt),e=new Float32Array(rt*Nt);for(let a=0;a<Nt;a++){const s=(a/(Nt-1)-.5)*uo;for(let o=0;o<rt;o++){const r=(o/(rt-1)-.5)*fo,n=i.gather.reduce((x,b)=>Math.abs(b.x-r)<Math.abs(x.x-r)?b:x),l=n.x-r,c=n.y-s,h=Math.max(.001,Math.hypot(l,c)),d=1.55*Math.min(1,h/1.5);let p=l/h*d,f=c/h*d;const u=ma(h,1.2,3.4),m=ma(c,.8,2.6);if(i.preset==="updraft")p=p*(1-m)+Math.sign(l)*.22*m,f=f*(1-m)+1.5*m;else if(i.preset==="swirl"){const x=r<n.x?1:-1;p+=-c/h*.95*u*x,f+=l/h*.95*u*x,f+=.5*m}else if(i.preset==="sweep"){const x=ma(c,2.6,4.6),b=5.2,v=(r<0?-1:1)*(Math.abs(r)<b?1:0);p=p*(1-x)+v*1.8*x,f=f*(1-x)+(Math.abs(r)<b?.7+1.3*Math.max(0,1-Math.abs(r)/1.6):2.1)*x}t[a*rt+o]=p,e[a*rt+o]=f}}return{vx:t,vy:e}}function es(i,t,e,a){const s=Na((t/fo+.5)*(rt-1),0,rt-1.001),o=Na((e/uo+.5)*(Nt-1),0,Nt-1.001),r=Math.floor(s),n=Math.floor(o),l=s-r,c=o-n,h=n*rt+r,d=p=>(p[h]*(1-l)+p[h+1]*l)*(1-c)+(p[h+rt]*(1-l)+p[h+rt+1]*l)*c;return a.x=d(i.vx),a.y=d(i.vy),a}const oa=8,Ur=.02,Nr=4,qr=.96,Gr=.35,xa=.12,Fr=.35,ga=.25,ba={x:0,y:0},yt=[],Zs=[],ti=[],Be=[],Ie=[],Re=[],_e=[],He=[],je=[],It=[],Rt=[],Oe=[],ei=[];function me(i,t,e){return i<t?t:i>e?e:i}function mo(i,t){for(let e=0;e<i.enemies.length;e++)if(i.enemies[e].id===t)return i.enemies[e];return null}function qa(i){const t=oa-i.r-.05,e=P+i.r,a=gt+.35-i.r;i.x=me(i.x,-t,t),i.y=me(i.y,e,a)}function Ga(i,t){i.x=t.x,i.y=t.y-.02,i.px=i.x,i.py=i.y,i.vx=0,i.vy=0}function xo(i,t,e,a,s,o,r,n,l,c,h){return{id:i.newId(),x:t,y:e,px:t,py:e,vx:a,vy:s,r:o,elem:r,phase:n,age:0,blowTimer:l,popTimer:0,popOrder:0,popTotal:0,popGroup:0,enemyId:0,escapeTimer:0,life:c,alive:!0,popCombo:0,floatTime:h}}function Dr(i){const t=i.player,e=.22,a=oa-e-.05,s=me(t.x+t.facing*.55,-a,a),o=me(t.y+.12,P+e,gt+.35-e),r=t.candy?g.candyBlowSpeed:g.blowSpeed,n=xo(i,s,o,t.facing*r,0,e,"normal","blow",t.candy?.44:g.blowTime,g.bubbleLife,0);i.bubbles.push(n),t.blowCooldown=t.candy?g.candyCooldown:g.blowCooldown,t.blowAnim=.26,i.emit("blow",s,o,{id:n.id,dir:t.facing});let l=0;for(let c=0;c<i.bubbles.length;c++){const h=i.bubbles[c];h.alive&&h.elem==="normal"&&h.enemyId===0&&h.phase!=="popping"&&l++}for(;l>g.maxEmpty;){let c=null;for(let h=0;h<i.bubbles.length;h++){const d=i.bubbles[h];!d.alive||d.elem!=="normal"||d.enemyId!==0||d.phase==="popping"||d===n||(!c||d.age>c.age||d.age===c.age&&d.id<c.id)&&(c=d)}if(!c)break;c.phase="popping",c.popOrder=0,c.popTotal=1,c.popGroup=i.newId(),c.popTimer=0,c.popCombo=0,c.vx=0,c.vy=0,l--}return n}function Wr(i,t,e){const a=g.bubbleR,s=oa-a-.05,o=xo(i,me(e,-s,s),P+.8,0,1.4,a,t,"float",0,18,1);return i.bubbles.push(o),o}function Vr(i,t){if(!t.alive||t.phase!=="float")return;let e=0,a=-1;for(let r=0;r<i.bubbles.length;r++){const n=i.bubbles[r];!n.alive||n.phase!=="float"||(n===t&&(a=e),It[e]=n,Rt[e]=1/0,Oe[e]=0,e++)}if(a<0)return;Rt[a]=0;let s=0;for(let r=0;r<e;r++){let n=-1,l=1/0;for(let h=0;h<e;h++){if(Oe[h]||Rt[h]===1/0)continue;const d=Rt[h];(n<0||(Math.abs(d-l)<=1e-9?It[h].id<It[n].id:d<l))&&(n=h,l=d)}if(n<0)break;Oe[n]=1,ei[s++]=n;const c=It[n];for(let h=0;h<e;h++){if(Oe[h])continue;const d=It[h],p=Math.hypot(d.x-c.x,d.y-c.y);if(p-c.r-d.r<=g.chainReach){const f=l+p;f<Rt[h]&&(Rt[h]=f)}}}const o=i.newId();for(let r=0;r<s;r++){const n=It[ei[r]];n.phase="popping",n.popOrder=r,n.popTotal=s,n.popGroup=o,n.popTimer=r*g.chainGap,n.popCombo=0,n.vx=0,n.vy=0}}function Yr(i,t){t.alive=!1;const e=t.enemyId>0?mo(i,t.enemyId):null,a=e&&e.alive?e:null;if(a){const s=(t.popCombo??0)+1;for(let r=0;r<i.bubbles.length;r++){const n=i.bubbles[r];n.alive&&n.phase==="popping"&&n.popGroup===t.popGroup&&(n.popCombo=s)}const o=Math.min(64e3,1e3*(1<<(s-1<10?s-1:10)));i.score+=o,s>i.bestChain&&(i.bestChain=s),a.alive=!1,ho(i,t.x,t.y,s-1),i.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,enemy:a.kind,combo:s,value:o}),i.boss&&i.boss.alive&&Math.hypot(t.x-i.boss.x,t.y-i.boss.y)<=2.4&&ia(i,1,t.x,t.y)}else i.score+=10,i.emit("pop",t.x,t.y,{id:t.id,order:t.popOrder,total:t.popTotal,elem:t.elem,combo:0,value:10});t.elem!=="normal"&&xr(i,t)}function Xr(i,t,e){t.vx*=Math.pow(Ur,e),t.x+=t.vx*e,t.blowTimer-=e;const a=oa-t.r-.05;(t.x<=-a||t.x>=a)&&(t.x=t.x<0?-a:a,t.vx=0,t.blowTimer=0),qa(t);for(let s=0;s<i.hazards.length;s++){const o=i.hazards[s];if(!(!o.alive||o.kind!=="orb"&&o.kind!=="flask")&&Math.hypot(t.x-o.x,t.y-o.y)<t.r+.4){o.alive=!1,t.alive=!1,i.emit("block",t.x,t.y,{id:t.id});return}}for(let s=0;s<i.enemies.length;s++){const o=i.enemies[s];if(!(!o.alive||o.state!=="active")&&Math.hypot(t.x-o.x,t.y-o.y)<t.r+.42){o.state="trapped",o.windup=0,Ga(o,t),t.enemyId=o.id,t.escapeTimer=g.escapeTime,t.phase="float",t.floatTime=0,t.vx*=.25,i.emit("trap",t.x,t.y,{id:t.id,enemy:o.kind});return}}t.blowTimer<=0&&(t.phase="float",t.floatTime=0)}function Kr(i,t){let e=0;for(let a=0;a<i.bubbles.length;a++){const s=i.bubbles[a];s.alive&&s.phase==="float"&&(yt[e]=a,Re[e]=0,_e[e]=0,e++)}if(e!==0){for(let a=0;a<e;a++){const s=i.bubbles[yt[a]];for(let o=a+1;o<e;o++){const r=i.bubbles[yt[o]],n=r.x-s.x,l=r.y-s.y,c=n*n+l*l,h=s.r+r.r+Fr,d=(s.r+r.r)*.99;if(c>=h*h||c<=d*d)continue;const p=Math.sqrt(c),f=(p-d)/(h-d),u=ga*(f<.15?f/.15:1)*(1-.5*f),m=n/p,x=l/p;Re[a]+=m*u,_e[a]+=x*u,Re[o]-=m*u,_e[o]-=x*u}}for(let a=0;a<e;a++){const s=i.bubbles[yt[a]];es(i.wind,s.x,s.y,ba);let o=Re[a],r=_e[a];const n=Math.hypot(o,r);if(n>ga){const d=ga/n;o*=d,r*=d}const l=s.floatTime!==void 0?s.floatTime:1,c=l<.25?1.8:5;s.floatTime!==void 0&&(s.floatTime=l+t);const h=1-Math.exp(-c*t);s.vx+=(ba.x+o-s.vx)*h,s.vy+=(ba.y+r-s.vy)*h,Zs[a]=s.x,ti[a]=s.y,s.x+=s.vx*t,s.y+=s.vy*t,qa(s),Be[a]=s.x,Ie[a]=s.y}for(let a=0;a<Nr;a++){for(let s=0;s<e;s++)He[s]=0,je[s]=0;for(let s=0;s<e;s++){const o=i.bubbles[yt[s]];for(let r=s+1;r<e;r++){const n=i.bubbles[yt[r]],l=n.x-o.x,c=n.y-o.y,h=(o.r+n.r)*qr,d=l*l+c*c;if(d>=h*h)continue;let p,f,u;if(d<1e-10){p=o.id<n.id?1:-1,f=(o.id%3-1)*.2;const x=Math.hypot(p,f);p/=x,f/=x,u=0}else u=Math.sqrt(d),p=l/u,f=c/u;const m=(h-u)*Gr*.5;He[s]-=p*m,je[s]-=f*m,He[r]+=p*m,je[r]+=f*m}}for(let s=0;s<e;s++){const o=i.bubbles[yt[s]];let r=o.x+He[s],n=o.y+je[s];const l=r-Be[s],c=n-Ie[s],h=l*l+c*c;if(h>xa*xa){const d=xa/Math.sqrt(h);r=Be[s]+l*d,n=Ie[s]+c*d}o.x=r,o.y=n,qa(o)}}if(t>0){const a=1/t;for(let s=0;s<e;s++){const o=i.bubbles[yt[s]],r=o.x-Be[s],n=o.y-Ie[s];r*r+n*n>1e-10&&(o.vx=(o.x-Zs[s])*a*.65,o.vy=(o.y-ti[s])*a*.65)}}}}function Qr(i,t){const e=i.player;if(!(e.hurt>0)){if((t.jumpHeld||e.jumpBuffer>0)&&e.vy<=.5){let a=null,s=1/0;const o=e.y-g.playerHalfH;for(let r=0;r<i.bubbles.length;r++){const n=i.bubbles[r];if(!n.alive||n.phase!=="float"||n.age<=.3)continue;const l=Math.hypot(e.x-n.x,e.y-n.y);l<n.r+.5&&o>=n.y-.05&&l<s&&(s=l,a=n)}if(a){e.vy=g.bounceSpeed,e.jumping=!1,e.jumpBuffer=0,e.bounceGrace=.22,e.onGround=!1,a.vy-=3,i.emit("bounce",a.x,a.y,{id:a.id});return}}if(!(e.bounceGrace>0))for(let a=0;a<i.bubbles.length;a++){const s=i.bubbles[a];if(!(!s.alive||s.phase!=="float"||s.age<=.3)&&!(Math.hypot(e.x-s.x,e.y-s.y)>=s.r+.5)&&!(e.y>s.y&&e.vy>0)){if(s.elem==="normal"&&s.enemyId===0&&t.jumpHeld&&e.vy>0){let o=s.x-e.x,r=s.y-e.y;const n=Math.hypot(o,r);n<1e-4?(o=s.x>=e.x?1:-1,r=0):(o/=n,r/=n);const l=s.vx*o+s.vy*r;if(l<3){const c=Math.min(3,3-l);s.vx+=o*c,s.vy+=r*c}continue}Vr(i,s)}}}}function Jr(i,t,e){for(let s=0;s<i.bubbles.length;s++){const o=i.bubbles[s];if(!o.alive)continue;o.age+=t;const r=o.enemyId>0?g.trapR:g.bubbleR;o.r=o.r<r?Math.min(r,o.r+3*t):Math.max(r,o.r-3*t),o.phase==="popping"&&(o.vx=0,o.vy=0,o.popTimer-=t)}for(;;){let s=null;for(let o=0;o<i.bubbles.length;o++){const r=i.bubbles[o];!r.alive||r.phase!=="popping"||r.popTimer>0||(!s||r.popOrder<s.popOrder||r.popOrder===s.popOrder&&r.id<s.id)&&(s=r)}if(!s)break;Yr(i,s)}for(let s=0;s<i.bubbles.length;s++){const o=i.bubbles[s];o.alive&&o.phase==="blow"&&Xr(i,o,t)}Kr(i,t);for(let s=0;s<i.bubbles.length;s++){const o=i.bubbles[s];if(o.alive)if(o.enemyId>0){const r=mo(i,o.enemyId);!r||!r.alive?o.enemyId=0:o.phase==="float"?(o.escapeTimer-=t,o.escapeTimer<=0?(r.state="active",r.angry=!0,r.vy=4,r.vx=0,r.x=o.x,r.y=o.y,r.px=r.x,r.py=r.y,o.alive=!1,i.emit("escape",o.x,o.y,{id:r.id,enemy:r.kind})):Ga(r,o)):o.phase==="popping"&&Ga(r,o)}else o.phase!=="popping"&&(o.life-=t,o.life<=0&&(o.alive=!1,i.emit("pop",o.x,o.y,{id:o.id,order:0,total:1,elem:o.elem,combo:0,value:0})))}Qr(i,e);let a=0;for(let s=0;s<i.bubbles.length;s++)i.bubbles[s].alive&&(i.bubbles[a++]=i.bubbles[s]);i.bubbles.length=a}class ya{state;constructor(t){this.state=t>>>0}next(){const t=this.state+1831565813>>>0;this.state=t;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Zr=()=>({step:"move",left:!1,right:!1}),ai=()=>({step:"tips",remaining:5});function tl(i,t,e,a,s){if(t.gameState!=="playing"||t.stage.id!==1)return null;if(i.step==="tips"){const l=i.remaining-s;return l>1e-8?{step:"tips",remaining:l}:null}const o=t.enemies.some(l=>l.alive&&l.state==="active"),r=t.enemies.some(l=>l.alive&&l.state==="trapped");if(!o&&!r)return ai();const n=t.player;switch(i.step){case"move":{const l=e.moveX||Number(e.right)-Number(e.left),c=i.left||l<0&&n.x<n.px,h=i.right||l>0&&n.x>n.px;return c&&h?{step:"jump"}:c===i.left&&h===i.right?i:{step:"move",left:c,right:h}}case"jump":{let l=i.takeoff;const c=h=>l!==void 0&&h>P+.05&&(h>l+.05||!t.stage.shelves.some(d=>d.y>h+.05));for(const h of a){if(h.type==="land"&&c(h.y))return{step:"blow"};h.type==="jump"&&(l=h.y)}if(n.onGround&&l!==void 0){const h=n.y-g.playerHalfH;if(c(h))return{step:"blow"};l=void 0}return l===i.takeoff?i:{step:"jump",takeoff:l}}case"blow":return!(e.actionAPressed||e.actionAHeld)||!a.some(l=>l.type==="blow")?i:!o||a.some(l=>l.type==="trap")?{step:"pop"}:{step:"trap"};case"trap":return!o||a.some(l=>l.type==="trap")?{step:"pop"}:i;case"pop":return a.some(l=>l.type==="pop"&&(l.combo??0)>0)?ai():r?i:{step:"trap"}}}class na{stageIndex=0;seed=1;stage=Q[0];wind=Js(Q[0].wind);time=0;stageTime=0;score=0;autoBubble=!0;lesson=null;savedAutoBubble=!1;gameState="playing";loseReason="";bestChain=0;livesLost=0;extendMask=[!1,!1,!1,!1,!1,!1];player=Hs(3);bubbles=[];enemies=[];hazards=[];loot=[];boss=null;cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};events=[];rng=new ya(1);nextEntityId=1;elemTimer=3;elemIdx=0;elemSide=-1;clearTimer=0;hadBoss=!1;startScore=0;startSeed=1;startExtendMask=[!1,!1,!1,!1,!1,!1];constructor(t=0,e=1){this.seed=e,this.loadStage(t,{score:0,lives:3,seed:e})}rand(){return this.rng.next()}newId(){return this.nextEntityId++}emit(t,e,a,s){const o={type:t,x:e,y:a};s&&(s.id!==void 0&&(o.id=s.id),s.value!==void 0&&(o.value=s.value),s.order!==void 0&&(o.order=s.order),s.total!==void 0&&(o.total=s.total),s.combo!==void 0&&(o.combo=s.combo),s.elem!==void 0&&(o.elem=s.elem),s.enemy!==void 0&&(o.enemy=s.enemy),s.loot!==void 0&&(o.loot=s.loot),s.variant!==void 0&&(o.variant=s.variant),s.dir!==void 0&&(o.dir=s.dir)),this.events.push(o)}drainEvents(){if(this.events.length===0)return[];const t=this.events;return this.events=[],t}get practicing(){return this.lesson!==null}startPractice(){this.practicing||this.stageIndex!==0||this.gameState!=="playing"||(this.savedAutoBubble=this.autoBubble,this.autoBubble=!1,this.lesson=Zr())}endPractice(){this.practicing&&(this.autoBubble=this.savedAutoBubble,this.lesson=null,this.player.invuln=Math.max(this.player.invuln,g.invulnTime))}loadStage(t,e={}){this.endPractice();const a=e.score??0,s=e.lives??3,o=e.seed??this.seed,r=e.extendMask;this.stageIndex=Math.max(0,Math.min(Q.length-1,t)),this.stage=Q[this.stageIndex],this.wind=Js(this.stage.wind),this.seed=o,this.rng=new ya(o),this.stageTime=0,this.score=a,this.gameState="playing",this.loseReason="",this.bestChain=0,this.livesLost=0,this.nextEntityId=1,this.elemTimer=3,this.elemIdx=0,this.elemSide=-1,this.clearTimer=0,this.extendMask=[!!r?.[0],!!r?.[1],!!r?.[2],!!r?.[3],!!r?.[4],!!r?.[5]],this.startScore=a,this.startSeed=o,this.startExtendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],this.player=Hs(s),this.bubbles=[],this.enemies=[],this.hazards=[],this.loot=[],this.events=[],this.cloud={x:0,y:6.4,px:0,py:6.4,vx:0,vy:0,active:!1,age:0};const n=this.stage.spawns;for(let l=0;l<n.length;l++){const c=n[l];this.enemies.push(po(this,c.kind,c.x,c.y))}this.boss=jr(this.stage),this.hadBoss=this.boss!==null}retry(){this.loadStage(this.stageIndex,{score:this.startScore,lives:3,extendMask:this.startExtendMask,seed:this.startSeed})}nextStage(){const t=this.player.sneakers,e=this.player.candy,a=(this.stageIndex+1)%Q.length;this.loadStage(a,{score:this.score,lives:Math.max(3,this.player.lives),extendMask:this.extendMask,seed:this.seed}),this.player.sneakers=t,this.player.candy=e}stars(){return 1+(this.livesLost===0?1:0)+(this.bestChain>=Dt(this.stage)?1:0)}get objectives(){return{clear:this.gameState==="clear",noLoss:this.livesLost===0,chain:this.bestChain,goal:Dt(this.stage)}}step(t,e){if(this.gameState!=="playing")return;const a=this.events.length;this.time+=t,this.stageTime+=t;const s=this.player;s.px=s.x,s.py=s.y;for(let c=0;c<this.bubbles.length;c++){const h=this.bubbles[c];h.px=h.x,h.py=h.y}for(let c=0;c<this.enemies.length;c++){const h=this.enemies[c];h.px=h.x,h.py=h.y}for(let c=0;c<this.hazards.length;c++){const h=this.hazards[c];h.px=h.x,h.py=h.y}for(let c=0;c<this.loot.length;c++){const h=this.loot[c];h.px=h.x,h.py=h.y}if(this.boss!==null&&(this.boss.px=this.boss.x,this.boss.py=this.boss.y),this.cloud.px=this.cloud.x,this.cloud.py=this.cloud.y,mr(this,t,e),e.actionAPressed?s.blowQueued=g.blowBuffer:s.blowQueued>0&&(s.blowQueued=Math.max(0,s.blowQueued-t)),s.blowCooldown<=0&&s.hurt<=0){let c=s.blowQueued>0||e.actionAHeld;if(!c&&this.autoBubble)for(let h=0;h<this.enemies.length;h++){const d=this.enemies[h];if(!d.alive||d.state!=="active")continue;const p=(d.x-s.x)*s.facing;if(p>-.2&&p<=4.4&&Math.abs(d.y-s.y)<=1.2){c=!0;break}}c&&(Dr(this),s.blowQueued=0)}const o=this.stage.elementalDrops;if(o.length>0&&!Je(this)&&(this.elemTimer-=t,this.elemTimer<=0)){this.elemTimer=this.boss!==null&&this.boss.alive?3.2:5.5;const c=o[this.elemIdx%o.length];if(this.elemIdx++,c!=="normal"){let h=0;for(let d=0;d<this.bubbles.length;d++){const p=this.bubbles[d];p.alive&&p.elem!=="normal"&&h++}if(h<3){const d=this.elemSide*6.4;this.elemSide=this.elemSide===-1?1:-1,Wr(this,c,d)}}}Jr(this,t,e),Ir(this,t),Mr(this,t),Er(this,t),Or(this,t);const r=this.boss!==null&&this.boss.alive,n=Je(this);if(!r&&!n&&!this.practicing){if(!this.cloud.active&&this.stageTime>=g.hurryTime&&(this.cloud.active=!0,this.cloud.age=0,this.cloud.x=0,this.cloud.y=6.4,this.cloud.px=0,this.cloud.py=6.4,this.cloud.vx=0,this.cloud.vy=0,this.emit("hurry",0,6.4)),this.cloud.active){this.cloud.age+=t;const c=1.9+.03*this.cloud.age,h=s.x-this.cloud.x,d=s.y-this.cloud.y,p=Math.hypot(h,d);p>.001&&(this.cloud.vx=h/p*c,this.cloud.vy=d/p*c,this.cloud.x+=this.cloud.vx*t,this.cloud.y+=this.cloud.vy*t);const f=s.x-this.cloud.x,u=s.y-this.cloud.y;f*f+u*u<.85*.85&&ye(this,this.cloud.x,"Caught by the storm cloud!")}}else n&&this.cloud.active&&(this.cloud.active=!1);if(this.gameState!=="playing")return;if(n){let c=0;for(let d=0;d<this.hazards.length;d++){const p=this.hazards[d];if(!p.alive||p.kind==="orb"||p.kind==="flask"){p.alive=!1;continue}c!==d&&(this.hazards[c]=p),c++}this.hazards.length=c,this.clearTimer+=t;const h=this.hadBoss?3.2:2;this.clearTimer>=h&&(this.gameState="clear",this.emit("stage_clear",s.x,s.y,{value:this.score}))}else this.clearTimer=0;let l=0;for(let c=0;c<this.enemies.length;c++)this.enemies[c].alive&&(l!==c&&(this.enemies[l]=this.enemies[c]),l++);if(this.enemies.length=l,this.lesson){const c=a?this.events.slice(a):this.events,h=tl(this.lesson,this,e,c,t);h?this.lesson=h:this.endPractice()}}clone(){const t=Object.create(na.prototype);t.stageIndex=this.stageIndex,t.seed=this.seed,t.stage=this.stage,t.wind=this.wind,t.time=this.time,t.stageTime=this.stageTime,t.score=this.score,t.autoBubble=this.autoBubble,t.lesson=this.lesson&&{...this.lesson},t.savedAutoBubble=this.savedAutoBubble,t.gameState=this.gameState,t.loseReason=this.loseReason,t.bestChain=this.bestChain,t.livesLost=this.livesLost,t.extendMask=[this.extendMask[0],this.extendMask[1],this.extendMask[2],this.extendMask[3],this.extendMask[4],this.extendMask[5]],t.player={...this.player},t.cloud={...this.cloud},t.boss=this.boss!==null?{...this.boss}:null,t.bubbles=new Array(this.bubbles.length);for(let a=0;a<this.bubbles.length;a++)t.bubbles[a]={...this.bubbles[a]};t.enemies=new Array(this.enemies.length);for(let a=0;a<this.enemies.length;a++){const s={...this.enemies[a]};Pr(this.enemies[a],s),t.enemies[a]=s}t.hazards=new Array(this.hazards.length);for(let a=0;a<this.hazards.length;a++)t.hazards[a]={...this.hazards[a]};t.loot=new Array(this.loot.length);for(let a=0;a<this.loot.length;a++)t.loot[a]={...this.loot[a]};t.events=new Array(this.events.length);for(let a=0;a<this.events.length;a++)t.events[a]={...this.events[a]};const e=new ya(0);return e.state=this.rng.state,t.rng=e,t.nextEntityId=this.nextEntityId,t.elemTimer=this.elemTimer,t.elemIdx=this.elemIdx,t.elemSide=this.elemSide,t.clearTimer=this.clearTimer,t.hadBoss=this.hadBoss,t.startScore=this.startScore,t.startSeed=this.startSeed,t.startExtendMask=[this.startExtendMask[0],this.startExtendMask[1],this.startExtendMask[2],this.startExtendMask[3],this.startExtendMask[4],this.startExtendMask[5]],t}}const R=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),F=(i,t,e,a)=>t+(i-t)*Math.exp(-e*a);function D(i){const t=R(i);return t*t*(3-2*t)}class Fa{x=0;v=0;step(t,e=21,a=11){const s=Math.exp(-a*t),o=Math.cos(e*t),r=Math.sin(e*t)/e,n=this.x;this.x=s*(n*o+(this.v+a*n)*r),this.v=s*(this.v*o-(a*this.v+(e*e+a*a)*n)*r)}}const Da="animatePart(p, n, uTime, PLACE);",el=`
  float joint = floor(aMat.x * 255.0 + 0.5);
  bool paw = joint == ${Qt.LEG_L}.0 || joint == ${Qt.LEG_R}.0;
  float travel = iMore.y - 2.0;
  vec2 pivot = aPivot.xy / 64.0;
  if (paw && travel >= 0.0) {
    // Phase pi is left midstance. During stance d(local x)/d(distance)
    // is -1 after projection. Ease the return stroke only while airborne.
    float u = fract(iAnim.x / 6.2831853 + (joint == ${Qt.LEG_L}.0 ? 0.5 : 0.0));
    float swing = clamp((u - 0.12) / 0.76, 0.0, 1.0);
    float lift = sin(3.14159265 * swing);
    float bend = 1.0 - smoothstep(pivot.y * 0.18, pivot.y * 1.24, p.y);
    p.x += (smoothstep(0.12, 0.88, u) - u) * travel * bend;
    p.y += lift * lift * min(3.65, travel * 0.11) * (0.45 + 0.55 * bend);
  } else {
    // Wing parts share ARM tags, with much smaller rates than the hands.
    bool arm = joint == ${Qt.ARM_L}.0 || joint == ${Qt.ARM_R}.0;
    if (paw || (arm && abs(aPivot.w) > 128.0)) {
      float angle = paw ? iMore.y : iMore.w;
      p.xy = pivot + turn(p.xy - pivot, angle);
      n.xy = turn(n.xy, angle);
    }
    ${Da}
  }`;class al{materials=new Map;variant(t){const e=this.materials.get(t);if(e)return e;const a=t;if(!a.vertexShader.includes(Da))throw new Error("Missing kit3d part animation");const s=a.clone();return s.uniforms=a.uniforms,s.vertexShader=a.vertexShader.replace(Da,el),this.materials.set(t,s),s}install(t){for(const e of t.meshes)e.material=this.variant(e.material),e.customDepthMaterial&&(e.customDepthMaterial=this.variant(e.customDepthMaterial))}}const K=.035,go=.48,si={bopper:.74,slinger:.56,glider:.62,hopper:.86},sl={bopper:.91,glider:.94,hopper:.88,slinger:.89},il=["bopper","slinger","glider","hopper"];class ii{id=-1;yaw=0;lift=0;lean=0;squash=new Fa;grounded=!1;wasTrapped=!1;roll=0;spin=0;stride=0;windup=0;release=0;escaping=0;air=0;reset(t,e){this.id=t,this.yaw=e>0?0:1,this.spin=t,this.grounded=this.wasTrapped=!1,this.squash.x=this.squash.v=this.lift=this.lean=this.air=0,this.stride=this.windup=this.roll=this.release=this.escaping=0}}const it=(i,t,e)=>t==="x"?i.px+(i.x-i.px)*e:i.py+(i.y-i.py)*e,oi=(i,t=go)=>t+(Math.PI-2*t)*(i*i*(3-2*i));class ol{constructor(t,e,a,s,o){this.cam=o;const r=new al,n=(l,c,h=!0)=>{const d=new qt(t,e.get(l),a,{cap:c,outline:s,shadow:h});return this.batches.set(l,d),this.drawn.push(d),(l.startsWith("hero.")||l.includes("bopper")||l.includes("slinger")||l.includes("hopper"))&&r.install(d),d};for(const l of["show","run","blow","bounce","hurt"])n(`hero.${l}`,1);for(const l of il)this.normal[l]=n(`critters.${l}`,10),this.angry[l]=n(`critters.${l}_angry`,10);n("critters.cloud",1);for(let l=0;l<6;l++)this.gems[l]=n(`loot.gem_${l}`,16),this.letters[l]=n(`loot.letter_${l}`,2);n("loot.boots",3),n("loot.candy",3),n("loot.pebble",12,!1)}batches=new Map;drawn=[];used=0;states=Array.from({length:80},()=>new ii);hero=new ii;normal={};angry={};gems=[];letters=[];cloudLook=0;drive=0;push=0;pose={scale:K,sx:K,sy:K,tilt:0,roll:0,phase:0,stride:0,recoil:0,flash:0,spin:0,steer:0,open:0,char:0,tint:null};at=new Z;cheer=0;mouth=new Z;clear(){this.used=0;for(const t of this.states)t.id=-1;this.hero.reset(0,1),this.cheer=this.drive=this.cloudLook=this.push=0}heroSquash(t){t>0?(this.hero.squash.x=t>5?-.15:-.1,this.push=1):this.push=0,this.hero.squash.v=t}squash(t,e){for(const a of this.states)if(a.id===t){a.squash.v+=e;break}}update(t,e,a,s){for(let o=this.used-1;o>=0;o--){const r=this.states[o];let n=!1;for(const l of t.enemies)if(l.alive&&l.id===r.id){n=!0;break}n||(r.id=-1,this.states[o]=this.states[--this.used],this.states[this.used]=r)}for(const o of this.drawn)o.begin();this.drawHero(t,e,a,s);for(const o of t.enemies)o.alive&&this.drawEnemy(t,o,e,a,s);for(const o of t.loot)o.alive&&this.drawLoot(o,e,s);for(const o of t.hazards)!o.alive||o.kind!=="orb"||(this.reset(1),this.pose.tilt=-s*14*o.dir,this.cam.lift(it(o,"x",e),it(o,"y",e),.8,this.at),this.batches.get("loot.pebble").add(this.at.x,this.at.y,this.at.z,o.dir>0?0:Math.PI,this.pose));if(t.cloud.active){const o=Math.sin(s*3.2)*.05;this.reset(1.15),this.pose.sx*=1+o,this.pose.sy*=1-o,this.pose.roll=Math.sin(s*2.1)*.08,this.pose.open=.5+.5*Math.sin(s*11);const r=it(t.cloud,"x",e);this.cloudLook=F(this.cloudLook,R(it(t.player,"x",e)-r,-1,1),9,a),this.cam.lift(r,it(t.cloud,"y",e)-.55,1.3,this.at),this.batches.get("critters.cloud").add(this.at.x,this.at.y,this.at.z,Math.PI/2-this.cloudLook*.35,this.pose)}for(const o of this.drawn)o.end()}reset(t){const e=this.pose;e.scale=e.sx=e.sy=K*t,e.tilt=e.roll=e.phase=e.stride=e.recoil=e.flash=e.spin=e.steer=e.open=e.char=0,e.tint=null}drawHero(t,e,a,s){const o=t.player,r=this.hero,n=it(o,"x",e),l=it(o,"y",e),c=o.onGround,h=Math.abs(o.vx),d=R(h/g.runSpeed),p=!t.enemies.length&&!t.boss?.alive&&t.gameState!=="lose",f=t.gameState==="lose"||o.hurt>0,u=o.blowAnim>0&&!f,m=!c&&!f;this.cheer=p&&c&&d<.1&&!f?this.cheer+a:0;const x=this.cheer>.24&&!u,b=Math.max(0,this.cheer-.24)%.68,v=Math.sin(b*9.24),k=x?Math.sin(Math.PI*R((b-.1)/.32)):0,y=f?"hero.hurt":u?"hero.blow":m?"hero.bounce":x?"hero.show":"hero.run",M=o.facing>0?0:1;r.yaw=F(r.yaw,x?.25+M*.5:M,x?9:20,a),r.lift=F(r.lift,c?.12:.9,c?16:30,a),r.squash.step(a),this.push*=Math.exp(-a*20);const w=c&&!f?d:0;this.drive=F(this.drive,w,10,a);const C=w-this.drive;r.stride=F(r.stride,w,28,a);const $=x?0:4*r.yaw*(1-r.yaw),N=o.runDist-(c?h/60*(1-e):0),q=Math.sin(s*3.4)*(1-r.stride),j=u?R((.26-o.blowAnim-(1-e)/60)/.26):1,A=Math.sin(Math.PI*Math.sqrt(j)),z=D((o.vy+10)/16),G=m?R(Math.abs(o.vy)*.007)*(1-this.push):0;let _=r.squash.x+G-A*.065;c&&(_+=q*.021-Math.abs(C)*.09-$*.07),x&&(_+=k*.06-Math.max(0,Math.cos(b*9.24))*.065),_=R(_,-.18,.16),this.reset(1.04);const H=this.pose;if(H.sy*=1+_,H.scale*=1-_*.52,H.sx=H.scale,f)H.tilt=.39+.06*Math.sin(R(o.hurt/g.hurtTime)*Math.PI),H.open=.12*Math.sin(o.hurt*20),H.flash=R((o.hurt-.39)*3.1),r.lean=0;else if(x)H.open=.23*Math.sin(b*18.48),H.tilt=.055*v,H.roll=.055*Math.sin(b*9.24-.7);else if(m){const Y=.16+.96*z-.44*this.push;H.steer=Y-(u?0:1.31),H.open=(u?.45:-.22)-(1-z)*.72-this.push*.32+.07*Math.sin(s*13),r.lean=F(r.lean,-.12*d+.11*(z-.5),15,a),H.tilt=r.lean+(u?.03:-.13)+A*.07}else r.lean=F(r.lean,-.02*d-C*.15,24,a),H.tilt=r.lean+q*.016+A*.045,this.walk(N,.61,go,r.stride,$,(n-(this.cam.following?this.cam.camera.position.x:0))*o.facing,h),u&&(H.open=.14*A);if(!f&&!p&&o.invuln>0){const Y=o.invuln+(1-e)/60;H.flash=(.17+.14*Math.cos(Y*14))*D(Y*5)}this.cam.lift(n,l-g.playerHalfH+k*.085,r.lift,this.at);const bt=this.batches.get(y);if(bt.add(this.at.x,this.at.y,this.at.z,oi(r.yaw),H),u){const Y=bt.mesh.instanceMatrix.array,ke=this.mouth;ke.set(Y[12]+16.5*Y[0]+26.45*Y[4],Y[13]+16.5*Y[1]+26.45*Y[5],Y[14]+16.5*Y[2]+26.45*Y[6]);const os=this.cam.camera.position;ke.lerp(os,-ke.z/(os.z-ke.z))}}walk(t,e,a,s,o,r,n){const l=this.pose;l.phase=Math.PI*(1+t/e),l.stride=s*.67;const c=Math.cos(a)+r/this.cam.camera.position.z*Math.sin(a),h=(n>0?1:D(s*2))*(1-.78*o);l.steer=2+2*e*h/(Math.max(.032,l.sx)*c)}drawEnemy(t,e,a,s,o){let r=0;for(;r<this.used&&this.states[r].id!==e.id;)r++;r===this.used&&this.used<this.states.length&&this.used++;const n=this.states[r]??this.states[0];n.id!==e.id&&n.reset(e.id,e.facing),n.yaw=F(n.yaw,e.facing>0?0:1,14,s);const l=it(e,"x",a),c=it(e,"y",a),h=(e.angry?this.angry:this.normal)[e.kind],d=oi(n.yaw,si[e.kind]),p=e.kind==="glider",f=e.kind==="hopper",u=e.state!=="active";this.reset(1);const m=this.pose;if(n.spin+=s*(p?e.angry?26:17:e.angry?9:3.6),m.spin=p?Math.sin(n.spin)*.59:n.spin,u){let w=9;if(e.state==="trapped"){for(const z of t.bubbles)if(z.enemyId===e.id){w=z.escapeTimer;break}}n.wasTrapped||(n.squash.v=4,n.roll=n.windup=n.release=0,n.grounded=!1),n.wasTrapped=!0,n.squash.step(s);const C=R((3-w)/3),$=e.state==="swept";n.roll+=s*($?9:7+11*C),m.phase=n.roll+e.id;const N=$?n.roll*(e.id%2?1:-1):Math.sin(o*1.7+e.id)*.36+Math.sin(m.phase)*(.055+C*.13);m.stride=p?0:.44+.32*C,m.flash=.18*C*(.5+.5*Math.sin(m.phase));const q=t.boss&&!$?4.55:.75,j=this.cam.camera.position.z,A=$?1:sl[e.kind]*(j-q)/(j-.75);m.scale*=A,m.sx*=A,m.sy*=A*(1+n.squash.x*.55),p&&!$&&(m.scale=m.sx*=.89),this.centred(h,l,c,q,d,N,(p&&!$?.68:.56)*A);return}n.wasTrapped?(n.wasTrapped=!1,n.escaping=1,n.squash.v=4,n.stride=0):e.windup===0&&n.windup>0&&(n.squash.x=f?-.16:0,n.squash.v=f?4:3.5,n.release=1),n.windup=e.windup,n.release*=Math.exp(-s*12),n.escaping*=Math.exp(-s*17),e.onGround&&!n.grounded&&n.air>.08&&(n.squash.v=-5),n.grounded=e.onGround,n.air=e.onGround?0:n.air+s,n.squash.step(s),n.lift=F(n.lift,e.onGround?.05:.7,20,s);const x=!p&&!f&&e.onGround&&e.vx!==0;n.stride=F(n.stride,x?1:0,26,s);const b=D(e.windup),v=!e.onGround&&!p,k=v?Math.abs(e.vy)*.007:0,y=(1-Math.pow(1-R(t.stageTime/.45),3))*(1-.22*n.escaping),M=R(n.squash.x+k-b*(f?.21:.055)+(p?0:Math.sin(o*5+e.id)*.019),-.21,.17);if(m.sy*=(1+M)*y,m.sx*=(1-M*.56)*y,m.scale=m.sx,p){n.lean=F(n.lean,R(e.vy*.072,-.2,.2),9,s),this.centred(h,l,c,.7,d,n.lean+.032*Math.cos(n.spin)+.12*n.escaping,g.enemyHalfH);return}if(v){const w=R(e.vy*.017,-.18,.18);n.lean=F(n.lean,w,20,s),m.tilt=n.lean,m.phase=n.air*9+e.id,m.stride=f?.17:.36,m.steer=f?-.42*D((e.vy+9)/16):.28*Math.sin(n.air*6)}else if(!f){const w=Math.max(0,e.walkDist-Math.abs(e.x-e.px)*(1-a));this.walk(w,e.kind==="bopper"?.345:.36,si[e.kind],n.stride,4*n.yaw*(1-n.yaw),(l-(this.cam.following?this.cam.camera.position.x:0))*e.facing,Math.abs(e.vx)),n.lean=F(n.lean,0,18,s),m.tilt=n.lean}e.kind==="slinger"&&(m.tilt+=b*.135+n.release*.165,m.recoil=b,m.flash=b*.21),this.cam.lift(l,c-g.enemyHalfH,n.lift,this.at),h.add(this.at.x,this.at.y,this.at.z,d,m)}drawLoot(t,e,a){const s=t.kind==="gem"?this.gems[t.variant]:t.kind==="letter"?this.letters[t.variant]:this.batches.get(t.kind==="sneaker"?"loot.boots":"loot.candy"),o=Math.max(0,t.age-(1-e)/60),r=1-.5*Math.exp(-o*14)*Math.cos(o*19),n=t.grounded&&t.vy===0&&t.vx===0;this.reset(r);const l=t.grounded&&t.vy>0?R(t.vy/3):0;this.pose.sy*=1-l*.135,this.pose.sx*=1+l*.09,this.pose.tilt=n?0:R(t.vx,-1,1)*Math.sin(o*7)*.12,this.cam.lift(it(t,"x",e),it(t,"y",e)-.36,.15,this.at);const c=t.kind==="gem"?a*1.9+t.id:t.kind==="letter"?Math.PI/2+Math.sin(a*2.2+t.id)*.32:t.kind==="candy"?1.36+Math.sin(a*2+t.id)*.22+Math.atan2(this.at.x-(this.cam.following?this.cam.camera.position.x:0),this.cam.camera.position.z):.6+Math.sin(a*2+t.id)*.44;this.pose.flash=t.life<2.5?.22+.19*Math.sin(t.life*13+t.id):.12*Math.max(0,Math.sin(a*4+t.id*1.7)),s.add(this.at.x,this.at.y,this.at.z,c,this.pose)}centred(t,e,a,s,o,r,n){this.cam.lift(e,a,s,this.at),this.pose.tilt=r;const l=Math.sin(r);t.add(this.at.x+Math.cos(o)*l*n,this.at.y-Math.cos(r)*n,this.at.z+Math.sin(o)*l*n,o,this.pose)}}const nl={body:[-6,40,0],head:[-3,74,0],arm_l:[-3,66,17],arm_r:[-3,66,-17]},rl=46,va=new Z(0,0,1),ll=new Z(0,1,0),cl=new Z(18.35,-5.4,-15.6).multiplyScalar(K),hl=-.43,dl=-.2,pl=new ce().setFromEuler(new Co(dl,0,hl,"ZXY")),ni=11*K,ri=.1,Ue=.4,wa=4.2;class fl{constructor(t){this.cam=t}parts={};frame=new ce;local=new ce;turn=new ce;at=new Z;offset=new Z;releaseCenter=new Z;releaseTurn=new ce;pose={scale:K,flash:0,spin:0,char:0,open:0,tint:null};soot=[1,1,1];yaw=0;bank=0;hit=0;sinceShot=1/0;releasing=!1;spin=0;deadTime=0;phaseBeat=0;bankArm=0;draws=[];install(t,e,a,s){for(const o of["machine","body","head","arm_l","arm_r"])this.parts[o]=new qt(t,e.get(`baron.${o}`),a,{cap:1,outline:s});this.parts.flask=new qt(t,e.get("baron.flask"),a,{cap:13,outline:s}),this.draws=Object.values(this.parts)}warm(){for(const t of this.draws)t.begin(),t.add(1e4,0,0,0,this.pose),t.end()}clear(){this.yaw=1,this.bank=this.hit=this.spin=this.deadTime=this.phaseBeat=this.bankArm=0,this.sinceShot=1/0,this.releasing=!1}struck(){this.hit=1}phaseChanged(){this.phaseBeat=1}threw(){this.sinceShot=0,this.releasing=!0}update(t,e,a,s){if(!this.draws.length)return;for(const n of this.draws)n.begin();const o=t.boss;if(o&&(o.alive||o.y>-12)){const n=o.mode==="dead",l=o.mode==="aim",c=o.mode==="dash_warn",h=o.mode==="dash",d=Math.max(0,o.modeTime-(1-e)/60),p=l?D(d/.32)*(1-D((d-.36)/.145)):0,f=c?D(d/.25):h?1:0;this.yaw=F(this.yaw,o.facing>0?0:1,9,a),this.hit=Math.max(0,this.hit-a*3.2),!this.releasing&&(!n||this.sinceShot>Ue)&&(this.sinceShot+=a),l&&(this.sinceShot=Math.max(this.sinceShot,Ue+d)),this.phaseBeat=Math.max(0,this.phaseBeat-a*1.5);const u=Math.sin(this.phaseBeat*Math.PI)**2;this.deadTime=n?this.deadTime+a:0;const m=D(this.deadTime/.24);this.spin+=a*(n?5:h?46:21+o.phase*3);const x=R(o.aimY*.68,-.62,.36),b=n?-.68-m*.38:h?x:c?.27+(x-.27)*D((d-.46)/.2):R(o.vy*.065,-.35,.33)+u*.17;this.bank=F(this.bank,b,c||h?17:7,a),this.bankArm=F(this.bankArm,f,14,a);const v=this.yaw*this.yaw*(3-2*this.yaw),k=Math.sin((1-this.hit)*12)*this.hit*.1,y=.46+.32*p+.22*u;this.turn.setFromAxisAngle(ll,-(y+(Math.PI-2*y)*v)),this.local.setFromAxisAngle(va,this.bank+k+Math.sin(s*2.3)*.025),this.frame.copy(this.turn).multiply(this.local);const M=o.px+(o.x-o.px)*e,w=o.py+(o.y-o.py)*e;this.cam.lift(M,w,1.9,this.at);const C=this.pose;C.flash=this.hit*this.hit*.9,C.spin=this.spin;const $=D(this.deadTime/1.15);this.soot[0]=1-.39*$,this.soot[1]=1-.55*$,this.soot[2]=1-.51*$,C.tint=n?this.soot:null,C.open=R(.28+.12*o.phase+.17*Math.sin(this.spin*.25)+u*.5);const N=Math.sin(s*6)*.05,q=n?1:R(this.sinceShot*3),j=Math.sin(q*Math.PI*1.45)*(1-q),A=.82*p-.66*j+.05*Math.sin(s*2.2+1);this.place("machine",0,0,0,0),this.mounted("body",Math.sin(s*2.6)*.02-this.bankArm*.09),this.mounted("head",N+this.hit*.27-p*.15-this.bankArm*.19+u*.16),this.mounted("arm_l",.1+Math.sin(s*2.9)*.1+u*1.12+p*.45-this.bankArm*.26+m*(1.25+Math.sin(s*18)*.24)),this.mounted("arm_r",A+u*.76-this.bankArm*.19+m*(1.28+Math.cos(s*17)*.26)),this.grip()}const r=this.pose;r.flash=0,r.tint=null;for(const n of t.hazards)n.alive&&n.kind==="flask"&&this.drawFlask(n,e);for(const n of this.draws)n.end()}grip(){const t=this.sinceShot-Ue;if(!(!this.releasing&&t<=0)){if(this.at.add(this.offset),this.offset.copy(cl).applyQuaternion(this.turn),this.at.add(this.offset),this.turn.multiply(pl),this.releasing){this.releaseTurn.copy(this.turn),this.releaseCenter.set(0,ni,0).applyQuaternion(this.turn).add(this.at),this.releasing=!1;return}this.pose.scale=K*(1.12*D(t/.1)-.12*D((t-.1)/.09)),this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=K}}drawFlask(t,e){const a=Math.max(0,t.age-(1-e)/60);this.turn.setFromAxisAngle(va,-(.55+a*9)*(t.vx>=0?1:-1)),this.cam.lift(t.px+(t.x-t.px)*e,t.py+(t.y-t.py)*e,wa,this.at);const s=this.cam.camera.position.z;let o=1.15*(s-wa)/(s-1.1);if(a<ri&&this.sinceShot<Ue){const r=D(a/ri);this.at.lerp(this.releaseCenter,1-r);const n=4*r*(1-r)*R(wa-this.releaseCenter.z-.8);this.at.z+=1.2*n,this.at.y+=.15*n,this.turn.slerp(this.releaseTurn,1-r),o=1+(o-1)*r}this.offset.set(0,-ni*o,0).applyQuaternion(this.turn),this.at.add(this.offset),this.pose.scale=K*o,this.parts.flask.addTurned(this.at.x,this.at.y,this.at.z,this.turn,this.pose),this.pose.scale=K}mounted(t,e){const a=nl[t];this.place(t,a[0],a[1],a[2],e)}place(t,e,a,s,o){this.offset.set(e*K,(a-rl)*K,s*K).applyQuaternion(this.frame),this.local.setFromAxisAngle(va,o),this.turn.copy(this.frame).multiply(this.local),this.parts[t].addTurned(this.at.x+this.offset.x,this.at.y+this.offset.y,this.at.z+this.offset.z,this.turn,this.pose)}}const oe=48,ul={normal:0,water:1,lightning:2,fire:3};class ml extends Fa{id=-1;seed=0;ax=0;ay=0;squash=new Fa}const xl=`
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
  }`,gl=`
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
  }`;class bl{constructor(t,e){this.cam=e;const a=new Xe(2,2);this.geometry.index=a.index,this.geometry.setAttribute("position",a.getAttribute("position"));const s=(o,r)=>this.geometry.setAttribute(o,new Ka(r,4).setUsage(Ye));s("iPlace",this.place),s("iShape",this.shape),s("iKind",this.kind),this.mesh=new At(this.geometry,new xe({vertexShader:xl,fragmentShader:gl,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ri,blendSrc:Ii,blendDst:Bi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}mesh;geometry=new fe;place=new Float32Array(oe*4);shape=new Float32Array(oe*4);kind=new Float32Array(oe*4);uniforms={uTime:{value:0},uPx:{value:.03}};used=0;state=Array.from({length:oe},()=>new ml);at=new Z;clear(){this.used=0;for(const t of this.state)t.id=-1}poke(t,e){for(const a of this.state)if(a.id===t){e<0?(a.squash.x=.19,a.squash.v=1.8):a.v+=e;break}}update(t,e,a,s,o){this.uniforms.uTime.value=s,this.uniforms.uPx.value=1.1/(this.cam.rect.unit*g.bubbleR);for(let n=this.used-1;n>=0;n--){const l=this.state[n];let c=!1;for(const h of t)if(h.alive&&h.id===l.id){c=!0;break}c||(l.id=-1,this.state[n]=this.state[--this.used],this.state[this.used]=l)}let r=0;for(const n of t){if(!n.alive||r>=oe)continue;let l=0;for(;l<this.used&&this.state[l].id!==n.id;)l++;l===this.used&&this.used<this.state.length&&this.used++;const c=this.state[l]??this.state[0];c.id!==n.id&&(c.id=n.id,c.x=c.squash.x=c.squash.v=0,c.v=n.phase==="blow"?5:2,c.seed=n.id*2.399%6.283,c.ax=n.vx,c.ay=n.vy);const h=n.vx-c.ax,d=n.vy-c.ay;c.v+=Math.min(6,Math.sqrt(h*h+d*d)*.5),c.ax=n.vx,c.ay=n.vy,c.step(a,13.3,3.5),c.squash.step(a,19,9);const p=n.px+(n.x-n.px)*e,f=n.py+(n.y-n.py)*e,u=n.vx*n.vx+n.vy*n.vy,m=(1-e)/60,x=n.phase==="popping"?D(1-(n.popTimer+m)/.076):0,b=n.enemyId?R(3-n.escapeTimer-m,0,3):0,v=D(b*2)*(.35+.2*b)*(.64+.36*Math.sin(b*(8+b*1.7))),k=n.enemyId?g.trapR:g.bubbleR,y=n.r<k?Math.max(.22,n.r-3*m):n.r,M=o?4.8:.95;this.cam.lift(p,f,M,this.at);const w=r*4;this.place[w]=this.at.x,this.place[w+1]=this.at.y,this.place[w+2]=this.at.z,this.place[w+3]=y*(1+x*.095)*(1-M/this.cam.camera.position.z);const C=R(Math.sqrt(u)*.018+c.x*.11,-.12,.23)/(u+.24),$=C*(n.vx*n.vx-n.vy*n.vy)+c.squash.x,N=C*2*n.vx*n.vy;this.shape[w]=Math.min(.25,Math.sqrt($*$+N*N)),this.shape[w+1]=Math.atan2(N,$)*.5,this.shape[w+2]=Math.min(1.6,Math.abs(c.x)*1.5+Math.abs(c.v)*.05+v),this.shape[w+3]=c.seed,this.kind[w]=ul[n.elem],this.kind[w+1]=Math.min(1,v),this.kind[w+2]=x*.58,this.kind[w+3]=n.phase!=="popping"&&n.life<1.2&&!n.enemyId?.45+.55*Math.abs(Math.sin(n.life*9)):1,r++}this.geometry.instanceCount=r,this.mesh.visible=r>0,r&&(this.geometry.attributes.iPlace.needsUpdate=!0,this.geometry.attributes.iShape.needsUpdate=!0,this.geometry.attributes.iKind.needsUpdate=!0)}}const li=20,Ne=5*Math.PI/180,ne=12.8,ci=pt+.9;function bo(i,t,e,a){return a?i<600:!!e&&t<520}class yl{camera=new _i(li,1,5,90);rect={width:0,height:0,left:0,top:0,right:0,bottom:0,unit:1};viewW=ci;viewH=ne;centerY=0;bunch=new Zn;follow=new tr;following=!1;rail=0;alpha=0;canvasW=0;canvasH=0;normal=0;scale=0;headroom=0;point={x:0,y:0};offsetX=0;offsetY=0;distance=40;trauma=0;clock=0;punch=0;calm=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;probe=new Z;resize(t,e,a=0,s=!1,o=bo(t,e,a,s),r=0){const n=this.rect;n.width=this.canvasW=t,n.height=this.canvasH=e,this.headroom=r,e=Math.max(1,e-r);const l=Math.max(1,t-2*a),c=s?Math.max(e*.42,e-262):e,h=Math.min(c/ne,l/(a?17.5:ci)),d=s?Math.min(t/10.7,(e-192)/12.65):e/ne;if(this.following=o&&(s||h<27)&&d>h&&l/d<2*Ft,this.rail=a,this.normal=l/(this.following?d:h),this.offsetX=this.offsetY=0,this.camera.clearViewOffset(),this.camera.aspect=t/Math.max(1,e),this.reset(),!this.following){const p=e/h-ne,f=s?Math.max(.1*p,Math.min(p/2,168/h-p/2)):0;this.centerY=P+ne/2-1+(a?0:s?f:p*.1)+r/(2*h)}this.lens(this.following?d:h),this.place(0,0,0),this.measure()}reset(){this.follow.reset(),this.following&&(this.punch=this.trauma=0)}lens(t){this.scale=t,this.viewH=this.rect.height/t,this.viewW=this.canvasW/t,this.following&&(this.centerY=this.rail?this.headroom/(2*t):41/t),this.distance=this.viewH/2/Math.tan(li*Math.PI/360),this.camera.near=Math.max(1,this.distance-14),this.camera.far=this.distance+14,this.camera.updateProjectionMatrix(),Bn(this.rect.width<700?1:1.5,1/t)}measure(){const t=this.rect,e=this.project(-pt/2,6,this.canvasW,this.canvasH,this.point);t.left=e.x,t.top=e.y;const a=this.project(pt/2,P,this.canvasW,this.canvasH,this.point);t.right=a.x,t.bottom=a.y,t.unit=(t.right-t.left)/pt}bleed(t,e,a,s){const o=this.rect;t===o.width&&e===o.height||(this.canvasW=t,this.canvasH=e,this.offsetX=a,this.offsetY=s,this.camera.setViewOffset(o.width,o.height,a,s,t,e),this.viewW=t/this.scale)}shake(t){this.calm||(this.trauma=Math.min(1,Math.max(this.trauma,t)))}kick(t){this.calm||(this.punch=Math.max(this.punch,t))}update(t,e,a){if(this.clock+=t,this.alpha=a,this.following){const n=this.follow.x,l=this.follow.span;if(this.bunch.sample(e.bubbles),this.follow.step(e,this.bunch,this.normal,a,t,this.calm),l===this.follow.span&&n===this.follow.x&&!this.trauma&&!this.punch)return;const c=(this.rect.width-2*this.rail)/this.follow.span;c!==this.scale&&this.lens(c)}else if(!this.trauma&&!this.punch)return;this.trauma=Math.max(0,this.trauma-t*2.4),this.punch*=Math.exp(-t*9),this.punch<1e-6&&(this.punch=0);const s=this.trauma*this.trauma*.34,o=this.clock*34;let r=s*Math.sin(o)*Math.cos(o*.37);if(this.following){const n=Ft-this.follow.span/2,l=Ut(e.player,a),c=this.follow.span/2-oo(l);r=Math.max(-n,l-c,Math.min(n,l+c,this.follow.x+r))}this.place(r,s*Math.sin(o*1.31+1.7),this.punch),this.following&&this.measure()}place(t,e,a){const s=this.distance-a;this.camera.position.set(t,this.centerY+e+Math.sin(Ne)*s,Math.cos(Ne)*s),this.camera.rotation.x!==-Ne&&(this.camera.rotation.x=-Ne),this.camera.updateMatrixWorld()}project(t,e,a,s,o={x:0,y:0}){return this.probe.set(t,e,0).project(this.camera),o.x=(this.probe.x*.5+.5)*a+this.offsetX,o.y=(.5-this.probe.y*.5)*s+this.offsetY,o}lift(t,e,a,s){const o=this.camera.position,r=a/o.z;return s.set(t+(o.x-t)*r,e+(o.y-e)*r,a)}}const E={glow:0,drop:1,ring:2,shred:3,star:4,paper:5,puff:6,streak:7,flame:8,waterEdge:9,water:10,bolt:11,tear:12,neck:13},vl=`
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
  }`,wl=`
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
  }`,hi=new Map;function di(i){let t=hi.get(i);return t||hi.set(i,t=[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]),t}const Ot=17,[ka,Ma,pi,Sa,qe,fi,ui,re,Ta,mi,Ea,Aa,xi,gi,La,bi,yi]=Array.from({length:Ot},(i,t)=>t),le=240;class vi{constructor(t,e,a=900,s=12){this.cam=e,this.cap=a,this.data=new Float32Array(a*Ot),this.tone=new Float32Array(a*4),this.place=new Float32Array((a+le)*4),this.look=new Float32Array((a+le)*4),this.color=new Float32Array((a+le)*4),this.times=new Float32Array((a+le)*2);const o=new Xe(2,2);this.geometry.index=o.index,this.geometry.setAttribute("position",o.getAttribute("position"));const r=(n,l,c)=>{const h=new Ka(l,c).setUsage(Ye);this.geometry.setAttribute(n,h),this.uploads.push({attr:h,range:{start:0,count:0}})};r("iPlace",this.place,4),r("iLook",this.look,4),r("iColor",this.color,4),r("iTime",this.times,2),this.mesh=new At(this.geometry,new xe({vertexShader:vl,fragmentShader:wl,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ri,blendSrc:Ii,blendDst:Bi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=s,t.add(this.mesh)}cap;data;tone;count=0;drawn=0;place;look;color;times;mesh;geometry=new fe;uploads=[];uniforms={uTime:{value:0}};at=new Z;seed=.37;rand(t=0,e=1){return this.seed=(this.seed*16807.13+.137)%1,t+(e-t)*this.seed}clear(){this.count=0}add(t){if(this.count>=this.cap)return;const e=this.count++*Ot,a=this.data;a[e+ka]=t.x,a[e+Ma]=t.y,a[e+pi]=t.z??1.05,a[e+Sa]=t.vx??0,a[e+qe]=t.vy??0,a[e+fi]=t.size,a[e+ui]=t.grow??1,a[e+re]=-(t.delay??0),a[e+Ta]=t.life,a[e+mi]=t.gravity??0,a[e+Ea]=t.drag??0,a[e+Aa]=t.turn??0,a[e+xi]=t.spin??0,a[e+gi]=t.stretch??1,a[e+La]=t.shape,a[e+bi]=this.rand(),a[e+yi]=t.alpha??1;const s=di(t.color),o=(this.count-1)*4;this.tone[o]=s[0],this.tone[o+1]=s[1],this.tone[o+2]=s[2],this.tone[o+3]=t.light??0}begin(t,e){this.uniforms.uTime.value=e,this.drawn=0;const a=this.data;for(let s=0;s<this.count;s++){const o=s*Ot;if(a[o+re]+=t,a[o+re]>=a[o+Ta]){this.count--;const h=this.count*Ot;for(let d=0;d<Ot;d++)a[o+d]=a[h+d];for(let d=0;d<4;d++)this.tone[s*4+d]=this.tone[this.count*4+d];s--;continue}if(a[o+re]<0)continue;if(a[o+qe]-=a[o+mi]*t,a[o+Ea]>0){const h=Math.exp(-a[o+Ea]*t);a[o+Sa]*=h,a[o+qe]*=h}a[o+ka]+=a[o+Sa]*t,a[o+Ma]+=a[o+qe]*t,a[o+Aa]+=a[o+xi]*t;const r=a[o+re]/a[o+Ta],n=1-(1-r)*(1-r),l=a[o+La]===E.streak?1:Math.min(1,(1-r)*3.2),c=s*4;this.put(a[o+ka],a[o+Ma],a[o+pi],a[o+fi]*(1+(a[o+ui]-1)*n),a[o+Aa],a[o+gi],a[o+La],a[o+bi],this.tone[c],this.tone[c+1],this.tone[c+2],a[o+yi]*l,r,this.tone[c+3])}}draw(t,e,a,s,o,r,n,l=0,c=1,h=0,d=0,p=0){const f=di(r);this.put(e,a,s,o,l,c,t,h,f[0],f[1],f[2],n,d,p)}end(){if(this.geometry.instanceCount=this.drawn,this.mesh.visible=this.drawn>0,!!this.drawn)for(const{attr:t,range:e}of this.uploads)e.count=this.drawn*t.itemSize,t.clearUpdateRanges(),t.updateRanges.push(e),t.needsUpdate=!0}put(t,e,a,s,o,r,n,l,c,h,d,p,f,u){if(this.drawn>=this.cap+le)return;this.cam.lift(t,e,a,this.at);const m=this.drawn*4;this.place[m]=this.at.x,this.place[m+1]=this.at.y,this.place[m+2]=this.at.z,this.place[m+3]=s,this.look[m]=o,this.look[m+1]=r,this.look[m+2]=n,this.look[m+3]=l,this.color[m]=c,this.color[m+1]=h,this.color[m+2]=d,this.color[m+3]=p,this.times[this.drawn*2]=f,this.times[this.drawn*2+1]=u,this.drawn++}}const wi=[16757724,12054783,16773800,13220095,11993048],Ge=[16743790,16764762,6277106,8378010,16095940],Ca={normal:16777215,water:5093119,lightning:16769098,fire:16742958},kl=[1,.5,.18],Ml=46,ot=Math.PI*2;class Sl{constructor(t,e,a,s,o,r,n,l){this.sparks=t,this.back=e,this.lights=a,this.cam=s,this.actors=o,this.baron=r,this.bubbles=n,this.room=l;for(let c=0;c<Ml;c++)this.motes.push({x:0,y:0,vx:0,vy:0,age:9,life:0,paper:c<9?Ge[c%Ge.length]:0,seed:c*.618%1})}motes=[];wind={x:0,y:0};windLine={x:0,y:0,z:.2,size:.34,stretch:2.2,life:.75,shape:E.streak,color:16777215,alpha:.5};step={x:0,y:0,size:0,grow:1.8,life:0,drag:5,shape:E.puff,color:16774886,alpha:.85,z:.75};spray={x:0,y:0,size:0,life:.4,gravity:14,shape:E.drop,color:11068159};trail={x:0,y:0,size:0,grow:.3,life:.45,shape:E.drop,color:8844684,alpha:.85};rain={x:0,y:0,vy:-5,size:.06,stretch:.5,life:.4,shape:E.drop,color:8369384};smoke={x:0,y:0,size:0,grow:1.7,life:0,drag:4,shape:E.puff,color:0};coal={x:0,y:0,size:0,grow:.3,life:0,shape:E.star,color:0,light:.4};flasks=new Array(13);flaskCount=0;splash={x:0,y:0,size:.24,grow:2.2,life:.28,shape:E.ring,color:4771400};spill={x:0,y:0,size:0,grow:.15,life:.36,gravity:16,shape:E.drop,color:0};fanTick=0;stepTick=0;fireTick=0;clear(){this.flaskCount=0,this.stepTick=this.fanTick=this.fireTick=0,this.sparks.clear(),this.back.clear(),this.lights.clear()}on(t,e){const a=this.sparks,{x:s,y:o}=t;switch(t.type){case"jump":this.actors.heroSquash(4.6),this.dust(s,o,5,1.6);break;case"land":this.actors.heroSquash(-Math.min(6.5,(t.value??8)*.45)),this.dust(s,o,6,2.6);break;case"blow":for(let r=0;r<4;r++)a.add({x:s-e.player.facing*.08,y:o+.24,vx:e.player.facing*a.rand(3,7),vy:a.rand(-2.4,-.4),size:a.rand(.04,.09),life:a.rand(.2,.4),drag:4,shape:E.drop,color:15137791,alpha:.9});break;case"trap":this.bubbles.poke(t.id,9),a.add({x:s,y:o,size:.6,grow:1.9,life:.3,shape:E.ring,color:16777215,alpha:.9}),this.starBurst(s,o,6,16774848,4.5,.15),this.lights.flash(s,o,1.6,[.7,.95,1],{power:1.2,radius:2.6,life:.25});break;case"bounce":this.bubbles.poke(t.id,-12),this.actors.heroSquash(6),a.add({x:s,y:o+.45,size:.45,grow:2.2,life:.26,stretch:1.8,shape:E.ring,color:16777215,alpha:.75});break;case"pop":this.pop(t);break;case"escape":for(let r=0;r<8;r++)this.puff(s,o,a.rand(0,ot),a.rand(2,4),16763325,.2);a.add({x:s,y:o,size:.7,grow:1.6,life:.25,shape:E.tear,color:16777215}),this.cam.shake(.3);break;case"block":this.starBurst(s,o,8,16777215,5,.16),a.add({x:s,y:o,size:.5,grow:1.8,life:.22,shape:E.tear,color:16777215});break;case"water":this.element(s,o,"water");for(let r=0;r<18;r++){const n=a.rand(0,ot);a.add({x:s,y:o,vx:Math.cos(n)*a.rand(2,7),vy:Math.sin(n)*a.rand(2,6)+2,size:a.rand(.07,.17),life:a.rand(.4,.8),gravity:18,shape:E.drop,color:5815798})}break;case"lightning":this.element(s,o,"lightning");for(let r=0;r<2;r++)a.add({x:0,y:o,size:.72,stretch:pt/2/.72,life:.42+r*.08,delay:r*.05,shape:E.bolt,color:16765471,light:.35,z:1.5});for(let r=0;r<16;r++)a.add({x:a.rand(-7.6,7.6),y:o+a.rand(-.3,.3),vx:a.rand(-2,2),vy:a.rand(-4,5),size:a.rand(.1,.2),grow:.2,life:a.rand(.25,.55),delay:a.rand(0,.15),gravity:9,spin:6,shape:E.star,color:16768845});for(const r of[-6,-2,2,6])this.lights.flash(r,o,1.8,[1,.9,.45],{power:1.3,radius:4.5,life:.4,delay:Math.abs(r-s)*.012});this.cam.shake(.6),this.cam.kick(.5);break;case"fire":this.element(s,o,"fire");for(let r=0;r<12;r++)this.ember(s+a.rand(-.4,.4),o+a.rand(-.4,.4),4);break;case"kill":this.starBurst(s,o,9,16773280,6,.2);for(let r=0;r<6;r++)this.puff(s,o,a.rand(0,ot),a.rand(1.5,3.5),16777215,.24);this.lights.flash(s,o,1.6,[1,.9,.7],{power:1.8,radius:3,life:.25});break;case"windup":this.actors.squash(t.id,-3);break;case"shoot":a.add({x:s,y:o,size:.22,grow:2,life:.18,shape:E.ring,color:16773584});break;case"loot":{const r=t.loot==="gem"?[16736122,5618175,6283402,16763197,12614655,16751932][t.variant??0]:16769658;this.starBurst(s,o,7,r,4,.16),a.add({x:s,y:o,size:.35,grow:2.2,life:.28,shape:E.ring,color:r,alpha:.9});break}case"extend":this.confetti(s,o,46,11),this.lights.flash(s,o,2,[1,.85,.4],{power:3,radius:7,life:.7}),this.cam.kick(.8);break;case"hurry":this.cam.shake(.5);break;case"boss_aim":case"boss_dash":a.add({x:s,y:o,size:1.1,grow:.25,life:.42,shape:E.ring,color:t.type==="boss_dash"?16734794:8257418,z:2.6});break;case"boss_shot":this.baron.threw();for(let r=0;r<7;r++)this.puff(s,o,a.rand(0,ot),a.rand(1,3),13238210,.2);break;case"boss_hit":this.baron.struck(),this.starBurst(s,o,16,16770666,9,.26);for(let r=0;r<10;r++)this.puff(s,o,a.rand(0,ot),a.rand(2,5),16052458,.34);this.lights.flash(s,o,3,[1,.9,.5],{power:4,radius:5,life:.35}),this.cam.shake(.65),this.cam.kick(.6);break;case"boss_phase":this.baron.phaseChanged();for(let r=0;r<16;r++)this.puff(s,o,a.rand(0,ot),a.rand(3,7),16777215,.4);this.cam.shake(.7);break;case"boss_defeat":for(let r=0;r<6;r++){const n=a.rand(-1.6,1.6),l=a.rand(-1.4,1.4);a.add({x:s+n,y:o+l,size:.9,grow:2.4,life:.4,delay:r*.16,shape:E.ring,color:16774084,z:2.6});for(let c=0;c<6;c++)a.add({x:s+n,y:o+l,vx:a.rand(-5,5),vy:a.rand(-3,6),size:a.rand(.3,.55),grow:1.5,life:a.rand(.5,.9),delay:r*.16,drag:3,shape:E.puff,color:c%2?16777215:16767392,z:2.5});this.lights.flash(s+n,o+l,3,[1,.8,.45],{power:4,radius:6,life:.4,delay:r*.16})}this.confetti(s,o,80,13),this.cam.shake(1),this.cam.kick(1.2);break;case"player_hurt":this.actors.heroSquash(-7),this.starBurst(s,o+.4,9,16773242,6,.24),a.add({x:s,y:o,size:.6,grow:2.4,life:.3,shape:E.ring,color:16747386}),this.cam.shake(.75);break;case"stage_clear":this.confetti(-5,5,30,6),this.confetti(5,5,30,6);break}}pop(t){const e=this.sparks,{x:a,y:s}=t,o=t.order??0,r=Math.min(1,o/7),n=(t.combo??0)>0,l=n?g.trapR:g.bubbleR;e.add({x:a,y:s,size:l*1.02,grow:1.5+r*.35,life:.22,shape:E.tear,color:16777215}),((t.total??1)>1||n)&&e.add({x:a,y:s,size:l*.8,grow:2.1+r,life:.3,shape:E.ring,color:r>.4?16773288:16777215,alpha:.8});const c=n?9:5;for(let h=0;h<c;h++){const d=(h+e.rand())/c*ot,p=e.rand(2.4,4.6)*(1+r*.5);e.add({x:a+Math.cos(d)*l*.9,y:s+Math.sin(d)*l*.9,vx:Math.cos(d)*p,vy:Math.sin(d)*p,size:e.rand(.12,.26),life:e.rand(.26,.5),drag:3.5,gravity:4,turn:d+Math.PI/2,spin:e.rand(-5,5),shape:E.shred,color:wi[h%wi.length],alpha:.95})}for(let h=0;h<(n?12:6);h++){const d=e.rand(0,ot),p=e.rand(3,8);e.add({x:a+Math.cos(d)*l*.8,y:s+Math.sin(d)*l*.8,vx:Math.cos(d)*p,vy:Math.sin(d)*p+1,size:e.rand(.035,.085),life:e.rand(.3,.6),gravity:15,drag:1.2,shape:E.drop,color:Ca[t.elem??"normal"]===16777215?14087423:Ca[t.elem??"normal"]})}n&&(this.starBurst(a,s,6+Math.round(r*6),[16777215,16773792,16765527,16754237,16743818][Math.min(4,(t.combo??1)-1)],6+r*4,.18+r*.1),this.lights.flash(a,s,1.8,[1,.92-r*.15,.8-r*.4],{power:1.8+r*1.6,radius:3.4,life:.28}),(t.combo??0)>=3&&this.confetti(a,s,7,8),this.cam.shake(.22+Math.min(.5,(t.combo??0)*.1)),this.cam.kick(.12+(t.combo??0)*.1))}element(t,e,a){const s=Ca[a];this.sparks.add({x:t,y:e,size:.7,grow:2.8,life:.32,shape:E.ring,color:s}),this.sparks.add({x:t,y:e,size:1.5,grow:1.4,life:.24,shape:E.glow,color:s,alpha:.45,light:.4}),this.lights.flash(t,e,1.8,[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255],{power:1.3,radius:4.5,life:.4}),this.cam.shake(.4)}dust(t,e,a,s){const o=this.sparks;for(let r=0;r<a;r++){const n=r%2?1:-1,l=this.step;l.x=t+n*.15,l.y=e+.08,l.vx=n*o.rand(.5,1)*s,l.vy=o.rand(.3,1.1),l.size=o.rand(.09,.16),l.life=o.rand(.25,.42),o.add(l)}}puff(t,e,a,s,o,r){const n=this.sparks,l=this.smoke;l.x=t,l.y=e,l.vx=Math.cos(a)*s,l.vy=Math.sin(a)*s,l.size=r*n.rand(.7,1.2),l.life=n.rand(.35,.6),l.color=o,n.add(l)}starBurst(t,e,a,s,o,r){const n=this.sparks,l=n.rand(0,ot);for(let c=0;c<a;c++){const h=l+c/a*ot,d=o*n.rand(.6,1.1);n.add({x:t,y:e,vx:Math.cos(h)*d,vy:Math.sin(h)*d,size:r*n.rand(.7,1.25),grow:.2,life:n.rand(.3,.55),drag:4,spin:n.rand(-7,7),shape:E.star,color:s,light:.25})}}ember(t,e,a){const s=this.sparks,o=this.coal;o.x=t,o.y=e,o.vx=s.rand(-1,1)*a*.4,o.vy=s.rand(.4,1)*a,o.size=s.rand(.05,.11),o.life=s.rand(.35,.7),o.color=s.rand()<.5?16757053:16742958,s.add(o)}confetti(t,e,a,s){const o=this.sparks;for(let r=0;r<a;r++){const n=o.rand(.15,.85)*Math.PI,l=s*o.rand(.3,1);o.add({x:t,y:e,vx:Math.cos(n)*l,vy:Math.sin(n)*l,size:o.rand(.07,.13),stretch:1.6,life:o.rand(1,1.9),gravity:9,drag:2,turn:o.rand(0,ot),spin:o.rand(-6,6),shape:E.paper,color:Ge[r%Ge.length]})}}flaskImpacts(t){const e=this.sparks;for(let a=0;a<this.flaskCount;a++){const s=this.flasks[a];if(s.alive||!t.boss?.alive)continue;const o=s.y<=P+.25,r=Math.abs(s.x)>pt/2-.2,n=s.x,l=o?P+.04:s.y,c=this.splash;c.x=n,c.y=l,c.turn=r?Math.PI/2:0,c.stretch=o||r?2.1:1,e.add(c);for(let h=0;h<8;h++){const d=this.spill;d.x=n+(r?0:e.rand(-.17,.17)),d.y=l+(o?0:e.rand(-.17,.17)),d.vx=r?-Math.sign(n)*e.rand(1,4):e.rand(-3.5,3.5),d.vy=o?e.rand(1.8,5.5):e.rand(-2.5,4),d.color=h%3?7396421:15400856,d.size=e.rand(.075,.16),e.add(d)}}this.flaskCount=0}breath(t,e){const a=this.actors.mouth;for(const s of t.bubbles){if(!s.alive||s.phase!=="blow")continue;const o=(1-e)/60,r=Math.max(0,s.age-o);if(r>=.064)continue;const n=s.px+(s.x-s.px)*e-a.x,l=s.py+(s.y-s.py)*e-a.y,c=Math.hypot(n,l),h=Math.max(.22,s.r-3*o),d=c-h*.78;if(d<=0||c>1.45)continue;const p=Math.max(0,(r-.03)/.034),f=d*.5,u=.14*(1-.42*p);this.sparks.draw(E.neck,a.x+n*f/c,a.y+l*f/c,1.8,u,12840447,1-p,Math.atan2(l,n),f/u)}}frame(t,e,a,s,o){const r=this.sparks;this.flaskCount&&this.flaskImpacts(t),t.player.blowAnim>0&&!t.player.hurt&&this.breath(t,a);const n=1-Math.exp(-s*2.5);for(const p of this.motes)this.mote(p,e,s,n);for(const p of t.stage.wind.gather){this.back.draw(E.glow,p.x,p.y,-.9,1.5+.12*Math.sin(o*1.7),16774863,.34,0,1,0,0,.35);for(let f=0;f<12;f++){const u=(o*.22+f/12)%1,m=.3+2.1*(1-u)*(1-u*.4),x=f*2.399+o*.5+u*3.2;this.back.draw(E.star,p.x+Math.cos(x)*m,p.y+Math.sin(x)*m*.72,-.9,.055+.055*Math.sin(u*Math.PI),16776688,Math.sin(u*Math.PI)*.9,x,1,0,0,.4)}}if(this.fanTick-=s,this.fanTick<=0){this.fanTick+=.16;for(const p of this.room.fanList){const f=this.windLine;f.x=p.x+r.rand(-.35,.35)+p.dx*.6,f.y=p.y+r.rand(-.3,.3)+p.dy*.5,f.vx=p.dx*(2+p.power*1.6),f.vy=p.dy*(2+p.power*1.6),f.turn=Math.atan2(p.dy,p.dx),this.back.add(f)}}const l=t.player;l.onGround&&Math.abs(l.vx)>4&&(this.stepTick-=s*Math.abs(l.vx)),l.onGround&&Math.abs(l.vx)>4&&this.stepTick<=0&&(this.stepTick+=1.83,this.dust(l.px+(l.x-l.px)*a-l.facing*.2,l.py+(l.y-l.py)*a-g.playerHalfH,2,.8));for(const p of t.hazards)p.kind!=="water"||!p.alive||p.age<0||r.draw(E.waterEdge,p.px+(p.x-p.px)*a,p.py+(p.y-p.py)*a+.14,1,this.waterSize(p.age,p.life),2056094,.9,0,1.12,p.id*.37);for(const p of t.hazards){if(!p.alive||p.age<0)continue;const f=p.px+(p.x-p.px)*a,u=p.py+(p.y-p.py)*a;if(p.kind==="water"){if(r.draw(E.water,f,u+.14,1.01,this.waterSize(p.age,p.life),4172272,.95,0,1.12,p.id*.37),r.rand()<s*14){const m=this.spray;m.x=f,m.y=u+.3,m.vx=p.vx*.3+r.rand(-1,1),m.vy=r.rand(1,3.4),m.size=r.rand(.05,.1),r.add(m)}}else if(p.kind==="fire"){const m=p.grounded?Math.min(1,p.age*6)*Math.min(1,p.life*2.2):.8,x=(.52+.1*Math.sin(o*13+p.id*2.1))*m;r.draw(E.flame,f,u-.22+x,.7+p.id%3*.08,x,16742958,1,0,.92,p.id*.31%1)}else if(p.kind==="flask"&&(this.flaskCount<this.flasks.length&&(this.flasks[this.flaskCount++]=p),r.draw(E.glow,f,u,1,.85,7208826,.5,0,1,0,0,.5),r.rand()<s*24)){const m=this.trail;m.x=f,m.y=u,m.vx=r.rand(-.5,.5),m.vy=r.rand(-.5,.5),m.size=r.rand(.07,.14),r.add(m)}}if(this.fireTick-=s,this.fireTick<=0){this.fireTick+=.07;let p=0;for(const f of t.hazards)f.kind==="fire"&&f.alive&&(r.rand()<.35&&this.ember(f.x,f.y,2.4),p++);p>24&&(this.fireTick+=.05)}let c=0;for(const p of t.hazards)p.kind==="fire"&&p.alive&&c++%3===0&&this.lights.hold(p.x,p.y+.3,1.2,kl,.9+.2*Math.sin(o*17+p.id),2.4);const h=t.boss;if(h?.alive&&(h.mode==="aim"||h.mode==="dash_warn")){const p=h.mode==="dash_warn",f=h.px+(h.x-h.px)*a+(p?0:h.facing*1.7),u=h.py+(h.y-h.py)*a-(p?0:.1),m=Math.max(0,h.modeTime-(1-a)/60),x=h.mode==="aim"?5232996:16734794;for(let b=0;b<9;b++){const v=(p?1.55:.6)+b*.75+m*3%.75;r.draw(E.drop,f+h.aimX*v,u+h.aimY*v,1.6,.13*(1-b*.07),x,Math.min(1,m*6)*(1-b*.08))}}h&&!h.alive&&h.y>-7&&r.rand()<s*22&&this.puff(h.x+r.rand(-.8,.8),h.y+.8,Math.PI/2,2,7169392,.4);const d=t.cloud;d.active&&r.rand()<s*10&&(this.rain.x=d.px+(d.x-d.px)*a+r.rand(-.6,.6),this.rain.y=d.py+(d.y-d.py)*a-.4,r.add(this.rain))}waterSize(t,e){return .4*Math.min(1,t*7)*Math.min(1,e*4)}mote(t,e,a,s){const o=this.sparks;if(t.age+=a,t.age>=t.life){const l=t.life===0;t.x=o.rand(-7.8,7.8),t.y=o.rand(P,Qn/2-1),t.life=o.rand(3.5,7),t.age=l?o.rand(0,t.life):0,t.vx=t.vy=0}es(e,t.x,t.y,this.wind),t.vx+=(this.wind.x*1.15-t.vx)*s,t.vy+=(this.wind.y*1.15+Math.sin(t.age*2.3+t.seed*9)*.25-t.vy)*s,t.x+=t.vx*a,t.y+=t.vy*a;const r=t.age/t.life,n=Math.min(1,Math.min(r*6,(1-r)*6));t.paper?this.back.draw(E.paper,t.x,t.y,-.9,.085,t.paper,.85*n,t.age*1.4+t.seed*6,1.9,t.seed):this.back.draw(E.glow,t.x,t.y,-.9,.06+t.seed*.05,16776166,.85*n,0,1,0,0,.3)}}const ht=1/40,_t=-.42,ki=-2.6,Pa=-1.1,Wa=.5,Mi=P+Wa,Va=P+.75,Tl=.185,El=`${Ji}${sa}
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    projectShadow(world, vec3(0.0, 0.0, 1.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Al=`${Zi}${sa}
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
      for (int i = 0; i < ${W.lite?8:16}; i++) {
        float k = (float(i) + 0.5) / ${W.lite?"8.0":"16.0"};
        float a = float(i) * 2.39996 + turn;
        sum += step(c.z, unpackRGBAToDepth(textureLod(directionalShadowMap[0], c.xy + vec2(cos(a), sin(a)) * sqrt(k) * 0.021, 0.0)));
      }
      return sum / ${W.lite?"8.0":"16.0"};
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
    float blend = smoothstep(${(Va-.9).toFixed(2)}, ${(Va+.6).toFixed(2)}, vWorld.y);
    float shade = blend > 0.0 ? mix(1.0, farShadow(), blend) : 1.0;
    c *= mix(vec3(0.80, 0.82, 0.90), vec3(1.0), shade);
    c += c * vPoolLight() * 0.35;
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`.replace("vPoolLight()","poolLight(vWorld, vec3(0.0, 0.0, 1.0))"),Ll={wood:{top:10275306,bottom:14723176,haze:15266554},mint:{top:12180678,bottom:14922362,haze:15661040},candy:{top:15909060,bottom:15118974,haze:16642286},boss:{top:11117270,bottom:14260842,haze:15788278}};class Cl{wall;wallUniforms;pieces=new Map;fanHead;fanBase;fans=[];front=[];pose={};constructor(t,e,a,s,o,r){this.wallUniforms={uPicture:{value:o},uFrame:{value:new Xa},uTop:{value:new de},uBottom:{value:new de},uHaze:{value:new de}},this.wall=new At(new Xe(90,90),to({uniforms:this.wallUniforms,vertexShader:El,fragmentShader:Al})),this.wall.position.z=ki,this.wall.receiveShadow=!0,this.wall.renderOrder=-10,t.add(this.wall);for(const l of["wood","mint","candy"])for(const[c,h]of[["l",10],["m",80],["r",10],["bracket",24],["floor_l",3],["floor_m",40],["floor_r",3],["post",2]]){const d=`${l}_${c}`;this.pieces.set(d,new qt(t,e.get(`stage.${d}`),a,{cap:h,outline:s,shadow:c!=="post"}))}this.fanHead=new qt(t,e.get("stage.fan"),a,{cap:6,outline:s}),this.fanBase=new qt(t,e.get("stage.fan_base"),a,{cap:6,outline:s});const n=(l,c,h)=>{const d=l.image,p=new At(new Xe(c,c*d.height/d.width),new zo({map:l,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return p.renderOrder=h,t.add(p),this.front.push(p),p};n(r[0],3.5,30).scale.x=-1,n(r[0],3.5,30),n(r[1],3.5,31),n(r[2],3.5,31),this.front[0].material.side=Po,this.front[0].material.forceSinglePass=!0}build(t,e,a){const s=t.boss?"boss":t.theme,o=Ll[s];this.wallUniforms.uPicture.value=a,this.wallUniforms.uTop.value.set(o.top),this.wallUniforms.uBottom.value.set(o.bottom),this.wallUniforms.uHaze.value.set(o.haze);for(const n of this.pieces.values())n.begin();const r=(n,l,c,h,d,p,f,u,m)=>{const x=ht,b=w=>this.pieces.get(`${t.theme}_${n}${w}`),v=l+(p?u:0),k=c-(f?u:0);p&&b("l").add(v,h-m,d,0,{scale:x}),f&&b("r").add(k,h-m,d,0,{scale:x});const y=Math.max(1,Math.round(k-v)),M=(k-v)/y;for(let w=0;w<y;w++)b("m").add(v+M*(w+.5),h-m,d,0,{scale:x,sx:x*M*1.002,sy:x})};for(const n of t.shelves){r("",n.x-n.w/2,n.x+n.w/2,n.y,_t,!0,!0,.4,.5);const l=Math.min(n.w*.3,n.w/2-.75);for(const c of[-1,1])this.pieces.get(`${t.theme}_bracket`).add(n.x+c*l,n.y-.5,_t,0,{scale:ht})}t.wrapVertical?(r("floor_",-8.4,-Qe,P,_t,!1,!0,.5,1),r("floor_",Qe,8.4,P,_t,!0,!1,.5,1)):r("floor_",-8.4,8.4,P,_t,!1,!1,0,1);for(const n of[-1,1])this.pieces.get(`${t.theme}_post`).add(n*8.32,P-.2,_t-.1,0,{scale:ht,sx:ht*.72,sy:ht});this.placeFans(t,e);for(const n of this.pieces.values())n.end()}placeFans(t,e){this.fans.length=0;const a={x:0,y:0},s=(o,r)=>t.shelves.some(n=>Math.abs(n.x-o)<n.w/2+.7&&n.y>r-.9&&n.y<r+1.5);this.fanBase.begin();for(const o of[-1,1]){let r=0;for(const n of[1.3,.4,2.2,-1.2,3.2])!r&&!s(o*7.1,n)&&(r=n);for(const n of r?[Mi,r]:[Mi]){const l=o*(n===r?7.55:7.3);es(e,l,n,a);const c=Math.hypot(a.x,a.y);if(c<.35)continue;const h=a.x/c,d=a.y/c,f=h>0||h===0&&o<0?.42:Math.PI-.42;this.fans.push({x:l,y:n,dx:h,dy:d,power:c,angle:f,tilt:Math.max(-.6,Math.min(1.1,Math.atan2(d,Math.abs(h))))}),this.fanBase.add(l,n-Wa,Pa,f,{scale:ht}),n===r&&this.pieces.get(`${t.theme}_bracket`).add(l+o*.12,n-Wa,Pa,0,{scale:ht,sx:ht*2.2,sy:ht*.8})}}this.fanBase.end()}update(t,e){const a=this.fanHead;a.begin();for(const y of this.fans){const M=this.pose;M.scale=ht,M.tilt=y.tilt,M.spin=t*(5+y.power*6),a.add(y.x,y.y,Pa,y.angle,M)}a.end(),this.wall.renderOrder=e.following?1:-10;const s=1-ki/e.camera.position.z,o=e.following?e.rail?Math.max(32,19*e.rect.width/(e.rect.width-2*e.rail)):25.4:Math.max(25.4,e.viewW*s*1.03),r=o/1.5;this.wallUniforms.uFrame.value.set(-o/2,Va-r*Tl,o,r);const n=e.viewW/2,l=e.centerY-e.viewH/2,c=e.centerY+e.viewH/2,h=e.following?e.camera.position.x:0,d=n-8.5,p=Math.sin(t*.8)*.05,[f,u,m,x]=this.front,b=f.geometry.parameters.height;if(f.visible=u.visible=d>1.6&&!e.following,f.scale.y=u.scale.y=1.02,f.position.set(-n+.62+p,c-b*.5+.2,.9),u.position.set(n-.62+p,c-b*.5+.2,.9),e.following){m.visible=x.visible=!e.rail;const y=Math.max(.6,Math.min(1.45,(P-l-1.05)/2.4)),M=Math.min(l+.85*y,P-1.7*y-1.05);m.scale.setScalar(y),x.scale.setScalar(y),m.position.set(h-n+y,M,.9),x.position.set(h+n-y,M-.2,.9);return}const v=e.viewH>17;m.visible=x.visible=d>1.6||v;const k=v?1.6:1;if(m.scale.setScalar(k),x.scale.setScalar(k),v){const y=Math.min(l+5.7,P-3.9);m.position.set(-n+2,y,.9),x.position.set(n-1.9,y-.3,.9)}else m.position.set(-n+1.05,l+1.15,.9),x.position.set(n-1,l+.95,.9)}get fanList(){return this.fans}}async function Si(i,t,e,a){const s=new Set;for(const c of a){const h=c.material;if(!s.has(h)){if(s.add(h),await nt(),i.getContext().isContextLost())return;i.compile(c,e,t)}}const o=a.map(c=>c.visible),r=a.map(c=>c instanceof pe?c.count:c.geometry instanceof fe?c.geometry.instanceCount:0);for(const c of a)c.visible=!1;const n=i.getViewport(new Xa),l=a.length;for(let c=0;c<l&&(await nt(),!i.getContext().isContextLost());c+=10){const h=a.slice(c,c+10);for(const d of h)d.visible=!0,d instanceof pe&&(d.count=1),d.geometry instanceof fe&&(d.geometry.instanceCount=1);i.setViewport(0,0,4,4),i.render(t,e),i.setViewport(n);for(const d of h)d.visible=!1}a.forEach((c,h)=>{c.visible=o[h],c instanceof pe&&(c.count=r[h]),c.geometry instanceof fe&&(c.geometry.instanceCount=r[h])})}async function Pl(i,t,e,a){const s=new Hi,o=new _i(14,1,1,5e3),r=new At(t.get("hero.show"),e),n=new At(r.geometry,a);s.add(r,n);const l=i.shadowMap.enabled,c=a.uniforms.uInkWidth.value;i.shadowMap.enabled=!1,i.compile(s,o),i.shadowMap.enabled=l,await nt();const h=document.createElement("canvas");h.width=784,h.height=112,i.setDrawingBufferSize(h.width,h.height,1),i.shadowMap.enabled=!1,i.autoClear=!1,i.setClearColor(0,0),i.clear();for(let f=0;f<7;f++){const u=t.get(f?`loot.letter_${f-1}`:"hero.show"),m=f?Math.PI/2-.3:.75,x=f?112:96;u.computeBoundingBox();const b=u.boundingBox,v=b.getCenter(new Z),k=Math.max(b.max.y-b.min.y,(b.max.z-b.min.z)*.95,(b.max.x-b.min.x)*.75)*1.12;r.geometry=n.geometry=u,r.rotation.y=n.rotation.y=-m,r.position.set(-v.x*Math.cos(m)+v.z*Math.sin(m),-v.y,0),n.position.copy(r.position),o.position.set(0,k*.35,k/2/Math.tan(7*Math.PI/180)),o.lookAt(0,0,0),a.uniforms.uInkWidth.value=k*.018,i.setViewport(f*112,0,x,x),i.render(s,o)}i.autoClear=!0,i.shadowMap.enabled=l,a.uniforms.uInkWidth.value=c,h.getContext("2d").drawImage(i.domElement,0,0);const d=document.createElement("canvas"),p=[];for(let f=0;f<7;f++){const u=f?112:96;d.width=d.height=u,d.getContext("2d").drawImage(h,-f*112,u-112),p.push(d.toDataURL())}return p}const Ti=[-.42,.95,.95];class zl{constructor(t){this.mount=t,this.gl=new $o({antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ts(this.gl),this.gl.domElement.style.cssText="display:block;width:100%;height:100%",t.appendChild(this.gl.domElement),$n({sun:16773330,sunPower:1.18,sky:13952255,skyPower:.62,bounce:14728084,bouncePower:.46,dir:Ti,mirror:[11898218,16774372,10274542]});const e=this.sun;e.castShadow=!0,e.position.set(...Ti).normalize().multiplyScalar(26),e.shadow.mapSize.setScalar(W.lite?1024:2048),e.shadow.bias=-.0012,e.shadow.normalBias=.02,Object.assign(e.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:8,far:44}),this.scene.matrixAutoUpdate=!1,this.scene.add(e,e.target),this.baron=new fl(this.cam),this.back=new vi(this.scene,this.cam,160,-5),this.bubbles=new bl(this.scene,this.cam),this.sparks=new vi(this.scene,this.cam,W.lite?420:900),this.gl.domElement.hidden=!0,this.gl.domElement.style.visibility="hidden";const a=new ResizeObserver(()=>this.resize());a.observe(t),a.observe(t.parentElement)}cam=new yl;gl;models=jt;plates=new Map;sun=new Bo(16777215,1);fronts=[];ready=!1;hasPilot=!1;contextVersion=0;scene=new Hi;lights=new In(12);actors;baron;bubbles;room;sparks;back;effects;lit=jn();ink=On();middle={x:0,z:0};width=1;height=1;time=0;alpha=0;quality=new fr;sample(t,e){if(!W.lite||!this.quality.sample(t,e))return;const a=Math.min(this.quality.ratio,devicePixelRatio||1);this.gl.getPixelRatio()!==a&&this.gl.setDrawingBufferSize(this.width,this.height,a)}resize(){this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight),this.ready&&this.allocateCanvas(),this.quality.resetWindow();const t=getComputedStyle(this.mount),e=Number(t.getPropertyValue("--rail")),a=this.mount.parentElement,s=!!t.getPropertyValue("--upright"),o=(W.touch||W.lite)&&bo(this.width,this.height,e,s),r=Number(t.getPropertyValue("--lesson-space"));this.cam.resize(a.clientWidth,a.clientHeight,e,s,o,r),this.cam.bleed(this.width,this.height,this.mount.offsetLeft,this.mount.offsetTop)}allocateCanvas(){const t=Math.min(W.lite?this.quality.ratio:2,devicePixelRatio||1);this.gl.setDrawingBufferSize(this.width,this.height,t)}loadWall=Object.fromEntries(Object.entries(so).map(([t,e])=>[t,xt(async()=>{const a=await e();await nt(),this.gl.initTexture(a),this.plates.set(t,a)})]));prepare=xt(async()=>{const[,,t,e]=await Promise.all([Za(),this.loadWall.wood(),io(),Kn()]);this.fronts=e,J.uNoise.value=t;for(const o of e)await nt(),this.gl.initTexture(o);await nt(),this.room=new Cl(this.scene,jt,this.lit,this.ink,this.plates.get("wood"),e),await nt(),this.actors=new ol(this.scene,jt,this.lit,this.ink,this.cam),this.effects=new Sl(this.sparks,this.back,this.lights,this.cam,this.actors,this.baron,this.bubbles,this.room);let a,s;do await nt(),this.gl.getContext().isContextLost()&&await new Promise(o=>{this.gl.domElement.addEventListener("webglcontextrestored",()=>o(),{once:!0})}),s=this.contextVersion,a=await Pl(this.gl,jt,this.lit,this.ink),await Si(this.gl,this.scene,this.cam.camera,this.meshes());while(s!==this.contextVersion||this.gl.getContext().isContextLost());kt(),this.resize(),this.allocateCanvas();for(const o of[9,6,5,0]){const r=new na(o);if(this.hasAssets(r.stage)){await nt(),this.populate(r),r.step(1/60,{moveX:0,left:!1,right:!1,down:!1,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!0});for(const n of r.drainEvents())n.type==="blow"&&this.effects.on(n,r);r.stageTime=1,this.draw(r,1,0)}}return kt(),a});meshes(){return this.scene.children.filter(t=>t instanceof At)}preparePilot=xt(async()=>{await Wn(),await nt(),this.baron.install(this.scene,jt,this.lit,this.ink),this.ready&&(this.baron.warm(),this.gl.render(this.scene,this.cam.camera)),this.hasPilot=!0});canPlay(t){return this.ready&&this.hasAssets(t)}hasAssets(t){return(!t.boss||this.hasPilot)&&this.plates.has(t.boss?"boss":t.theme)}async restore(){this.contextVersion++,Ts(this.gl),this.sun.shadow.map=null,this.gl.shadowMap.needsUpdate=!0,this.resize();for(const t of[...this.fronts,...this.plates.values(),J.uNoise.value])t&&(t.needsUpdate=!0,this.gl.initTexture(t));this.ready&&(await Si(this.gl,this.scene,this.cam.camera,this.meshes()),this.gl.render(this.scene,this.cam.camera))}show(){this.ready=!0,this.gl.domElement.hidden=!1,this.gl.domElement.style.visibility=""}build(t){this.ready&&this.populate(t)}populate(t){this.cam.reset(),this.actors.clear(),this.baron.clear(),this.bubbles.clear(),this.effects.clear(),this.room.build(t.stage,t.wind,this.plates.get(t.stage.boss?"boss":t.stage.theme))}on(t,e){this.effects?.on(t,e)}frame(t,e,a){this.ready&&this.draw(t,e,a)}draw(t,e,a){e!==null&&(this.alpha=e);const s=this.alpha;this.time+=a;const o=this.time;J.uTime.value=o,this.cam.update(a,t,s),this.room.update(o,this.cam),this.actors.update(t,s,a,o),this.hasPilot&&(!this.ready&&!t.boss?this.baron.warm():this.baron.update(t,s,a,o)),this.bubbles.update(t.bubbles,s,a,o,!!t.boss),this.back.begin(a,o),this.sparks.begin(a,o),this.effects.frame(t,t.wind,s,a,o),this.back.end(),this.sparks.end(),this.lights.frame(o,this.middle),this.gl.info.reset(),this.gl.render(this.scene,this.cam.camera)}project(t,e,a){return this.cam.project(t,e,this.width,this.height,a)}stats(){const t=this.gl.info;return{calls:t.render.calls,triangles:t.render.triangles,programs:t.programs?.length??0}}}function $l(){const i=T.sfxGain;if(!i||i.context.state!=="running"||document.hidden||T.isMuted()){Mt?.silence();return}(!Mt||Mt.input!==i)&&(Mt?.dispose(),Mt=new Rl(i));const t=Math.min(1,T.sfxVol)*.38;return Mt.trim=t>0?t/Math.max(t,i.gain.value):0,Mt}let Mt;const Bl=1.9;function Il(){const i=new Float32Array(1025);for(let t=0;t<i.length;t++){const e=t/512-1,a=Math.max(0,Math.abs(e)-.45);i[t]=a?Math.sign(e)*(.45+.3*Math.tanh(a/.3)):e}return i}class Rl{constructor(t){this.input=t;const e=this.ctx=t.context;this.out=e.createWaveShaper(),this.out.curve=Il(),this.out.connect(t),this.air=e.createBuffer(1,e.sampleRate,e.sampleRate);const a=this.air.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1;const s={signal:this.listeners.signal,capture:!0};window.addEventListener("pagehide",this.silence,s),window.addEventListener("blur",this.silence,s),document.addEventListener("visibilitychange",this.silence,s),window.addEventListener("keydown",o=>{!o.repeat&&["KeyP","Escape","Backspace","KeyR","KeyU"].includes(o.code)&&this.silence()},s),window.addEventListener("click",o=>{o.target instanceof Element&&o.target.closest('.r5-modal button, [aria-label="Pause"], [aria-label="Toggle audio"], a[href]')&&this.silence()},s)}ctx;out;air;trim=1;voices=new Set;last=new Map;listeners=new AbortController;frame=0;previousPop;watch=()=>{if(this.frame=0,!!this.voices.size){if(document.hidden||T.isMuted()||this.ctx.state!=="running"||document.querySelector(".r5-modal-backdrop:not(.is-hidden) #r5-resume-btn")){this.silence();return}this.frame=requestAnimationFrame(this.watch)}};release(t){const e=this.ctx.currentTime;t.gate.gain.setTargetAtTime(0,e,7e-4),t.source.stop(e+.004),this.voices.delete(t)}silence=()=>{for(const t of this.voices)this.release(t);this.last.clear(),this.previousPop=void 0,cancelAnimationFrame(this.frame),this.frame=0};dispose(){this.silence(),this.listeners.abort(),this.out.disconnect()}begin(t,e,a,s,o){const r=this.ctx.currentTime;if(r-(this.last.get(t)??-1)<a/1e3)return;if(this.last.set(t,r),t==="boss_defeat")for(const c of this.voices)(c.key==="boss_aim"||c.key==="boss_dash")&&this.release(c);let n=r+.006;const l=this.previousPop;return l&&l.order+1<l.total&&(t==="drop"||l.total===o&&l.order+1===s)&&(n=Math.min(n+.016,Math.max(n,l.time+.045))),s!==void 0&&o!==void 0&&o>1&&(this.previousPop={order:s,total:o,time:n}),new _l(this,n,e,t)}allocate(t){if(this.trim===0)return!1;if(this.voices.size>=30){let e;for(const a of this.voices)a.priority<(e?.priority??t.priority)&&(e=a);if(!e)return!1;this.release(e)}return this.voices.add(t),t.source.onended=()=>{this.voices.delete(t)},this.frame||(this.frame=requestAnimationFrame(this.watch)),!0}}class _l{constructor(t,e,a,s){this.room=t,this.time=e,this.priority=a,this.key=s}shape(t,e,a,s,o,r,n,l,c,h){const d=this.room.ctx,p=d.createGain();if(!this.room.allocate({priority:this.priority,key:this.key,source:t,gate:p}))return;const f=d.createGain(),u=Math.max(d.currentTime+.003,this.time+o/1e3),m=u+s/1e3;n.setValueAtTime(l,u),l!==c&&n.exponentialRampToValueAtTime(c,u+h/1e3),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(a,u+r/1e3),f.gain.exponentialRampToValueAtTime(a*.005,m-.003),f.gain.linearRampToValueAtTime(0,m),p.gain.value=this.room.trim*Bl,e.connect(f).connect(p).connect(this.room.out),t instanceof AudioBufferSourceNode?t.start(u,Math.random()*(1-s/1e3)):t.start(u),t.stop(m+.001)}tone(t,e,a,s=0,o=3,r=t,n=e*.45,l="sine"){const c=this.room.ctx.createOscillator();c.type=l,this.shape(c,c,a,e,s,o,c.frequency,t,r,n)}air(t,e,a,s=0,o=4,r=t){const n=this.room.ctx.createBufferSource();n.buffer=this.room.air;const l=this.room.ctx.createBiquadFilter();l.type="bandpass",n.connect(l),this.shape(n,l,a,e,s,o,l.frequency,t,r,e)}wood(t,e,a,s=0){this.tone(t,e,a,s,2),this.tone(t*2.76,e*.45,a*.45,s,1.5)}}const L=i=>440*2**((i-69)/12),Hl=[0,2,4,7,9],Ve=i=>L(72+Hl[i%5]+12*Math.floor(i/5)),jl=[0,2,4,5,7,9,11];function Ol(i,t){if(t<=10)return Ve(i);const e=t<=14?60:48;return L(Math.min(96,e+12*Math.floor(i/7)+jl[i%7]))}const Ul={drop:0,land:0,blow:0,pop:2,trap:2,windup:2,hurry:2,boss_aim:2,boss_dash:2,boss_shot:2,boss_hit:2,player_hurt:3,extend:3,boss_defeat:3,game_over:4,stage_clear:4};function Nl(i,t){const e=t.order??0,a=Ol(e,t.total??e+1),s=(t.combo??0)>0,o=e===(t.total??1)-1;if(i.air(2500+a,23,s?.14:.095,0,1.5,1700),!s&&(t.total??1)===1){i.tone(a*.68,62,t.value===0?.095:.19,0,2,a,12);return}i.tone(a*.72,o?142:65,s?.28:.2,0,2,a,4),i.tone(a*2,40,.06,1,2),o&&(t.combo??0)>=3&&(i.tone(a*2,205,.088,12,15),i.tone(a/2,205,.12,6,9))}let ql=0;function Gl(i){const t=L([64,67,64,62,64,67,69,67][ql++%8]),e=112+Math.random()*25;i.air(950+Math.random()*350,e,.23,0,13,2150),i.tone(t*.7,e,.125,4,11,t,34)}function Fl(i,t){const e=t.variant??0;switch(t.loot){case"gem":i.tone(Ve(5+e%4),105,.16),i.tone(Ve(5+e%4)*2,48,.045);break;case"letter":i.wood(Ve(e),165,.225);break;case"sneaker":i.wood(L(67),105,.21),i.wood(L(74),125,.225,64),i.air(1450,145,.14,30,22,3100);break;case"candy":[76,81,84].forEach((a,s)=>i.tone(L(a-3),116,.2,s*54,4,L(a),10));break}}function Dl(i){const t=$l();if(!t)return;const e=i.type==="loot"?"loot-"+i.loot:i.type==="pop"?"pop-"+(i.order??0):i.type,a=t.begin(e,Ul[i.type]??1,i.type==="pop"?12:28,i.order,i.total);if(a)switch(i.type){case"jump":a.tone(L(64),146,.21,0,5,L(74),68,"triangle");break;case"land":{const s=Math.min(1,(i.value??9)/15);a.wood(238-s*55,96,.075+.115*s),a.air(720,57,.16*s);break}case"blow":Gl(a);break;case"trap":a.tone(L(72),102,.195,0,4,L(79),26),a.tone(L(79),150,.205,57,4,L(84),17),a.wood(370,52,.085,58);break;case"pop":Nl(a,i),T.vibrate(i.combo?14:6);break;case"bounce":a.tone(205,182,.26,0,4,L(79),72),a.tone(410,85,.07,0,3,L(84),57),T.vibrate(8);break;case"escape":a.air(2200,80,.175),a.wood(420,86,.175),a.wood(355,86,.16,34),a.tone(240,197,.21,46,6,L(69),49,"triangle");break;case"block":a.tone(935,81,.205,0,2,L(72),30),a.wood(615,55,.115);break;case"water":a.air(900,645,.38,0,26,390),[79,74,67].forEach((s,o)=>a.tone(L(s-5),158,.15,o*91,5,L(s),21));break;case"lightning":a.air(3750,182,.335,0,3,1100),a.tone(1820,165,.19,0,3,188,64,"triangle"),a.air(4200,84,.23,51,2),T.vibrate(30);break;case"fire":a.air(310,566,.55,0,38,1100),a.tone(115,290,.13,0,15,260,120),[0,62,185,244].forEach((s,o)=>a.air(2150-310*o,57,.16,s,2));break;case"kill":a.wood(L(67),110,.18),a.tone(L(79),140,.18,35);break;case"shoot":a.air(1950,69,.195),a.tone(745,118,.185,0,3,L(60),34);break;case"windup":[0,111,199,268].forEach((s,o)=>a.wood(L([69,72,74,76][o]),82,.21,s));break;case"drop":a.wood(L(60),48,.132,1);break;case"loot":Fl(a,i);break;case"extend":[72,76,79,84,88,91].forEach((s,o)=>a.tone(L(s),213,.215,54+o*74,4)),a.tone(L(72),264,.16,424);break;case"hurry":[74,69,74,67].forEach((s,o)=>a.tone(L(s),139,.26,o*122,5,L(s),0,"triangle")),a.air(390,480,.36,0,75,1300);break;case"boss_aim":[0,190,341,433].forEach((s,o)=>{const r=L([62,67,71,74][o]);a.tone(r,o===3?65:126,.25,s,4,r,0,"triangle")});break;case"boss_shot":a.wood(272,129,.22),a.tone(455,187,.24,0,4,145,67),a.tone(L(84),124,.115,21);break;case"boss_dash":a.tone(125,744,.17,0,594,L(67),655,"triangle"),a.air(380,815,.285,0,673,2110),a.wood(245,105,.2);break;case"boss_hit":a.wood(312,139,.215),a.tone(216,245,.26,0,4,86,70),a.air(1140,137,.25),T.vibrate(35);break;case"boss_phase":(i.value===3?[55,62,67]:[55,62]).forEach((s,o)=>a.wood(L(s),216,.23,80+122*o));break;case"boss_defeat":a.tone(355,825,.22,0,55,68,573,"triangle"),[0,123,272,481,740].forEach((s,o)=>a.wood(410-o*64,183,.184,s)),a.air(530,435,.45,730,17,230),T.vibrate([20,40,30]);break;case"player_hurt":a.tone(L(67),263,.315,0,4,109,93,"triangle"),a.air(680,163,.29),a.tone(225,145,.155,75,5,146,45),T.vibrate([25,30,40]);break;case"stage_clear":[72,76,79,84].forEach((s,o)=>a.wood(L(s),224,.24,o*93)),a.tone(L(79),332,.138,279),T.vibrate([20,40,30]);break;case"game_over":[67,65,64,60].forEach((s,o)=>a.wood(L(s),201,.232,136+o*116));break;default:i.type}}const S=new na(0);S.autoBubble=O.getSettings().autoAction["aero-pop"];let vt=!1,U=null,st=null;const Wl=Mn();let St=null,Ya=!1;function as(){!Vl.update(S.lesson,S.autoBubble)||!S.lesson||(Ya=!0,U?.resize())}function ss(){S.endPractice(),as()}function Ei(i,t=!1){S.loadStage(i,{seed:(Date.now()&65535)+1}),St=t?"practice":"play",Lt()}function yo(){S.retry(),St="retry",Lt()}function ra(){vt=!1,Vt.stop(),st?.endRoom()}let wt=!1,Wt=!1,Fe=0,za=0;function Lt(){if(!U)return;const i=++za;if(ra(),Wt){wt=!0;return}if(!U.canPlay(S.stage)){wt=!0,mt(`Preparing room ${S.stage.id}…`);const e=[wo(),U.loadWall[S.stage.boss?"boss":S.stage.theme]()];return S.stage.boss&&e.push(U.preparePilot()),Promise.all(e).then(()=>{if(i===za)return Lt()},()=>{i===za&&!Wt&&mt("Room download failed. Check your connection.",Lt)})}wt&&mt(),wt=!1,V.isPaused()?ea():V.setPaused(!0),St&&St!=="retry"&&Wl(S.stageIndex,St==="practice")&&S.startPractice();const t=S.practicing?"none":St==="retry"?"retry":"full";St=null,as(),Ya&&!S.lesson&&(Ya=!1,U.resize()),U.build(S),S.drainEvents(),st?.stageCard(S,t),vt=!0,V.setPaused(document.hidden),document.hidden&&B.showPauseModal(),T.startBgm("aero-pop"),Vt.start(S.stage,t)}const B=new fn({gameId:"aero-pop",title:"Aero Pop",eyebrow:"The windy toy room",subtitle:"Blow bubbles around the wind‑up critters.",accentColor:"#36b39a",stageCount:Q.length,bossStages:[9],controlsHint:"← → move · ↑ or Space jump, hold it to bounce on bubbles · J blow · P pause",autoActionLabel:"AUTO-BUBBLE",onStartStage:Ei,onRetry:yo,onNext:()=>{S.nextStage(),Lt()},onPauseToggle:i=>{!vt||i&&B.isModalOpen()||(i||Ra(),!Wt&&V.setPaused(i))},onAutoActionToggle:i=>{S.autoBubble=i}},()=>{ra(),ss()},()=>Ei(0,!0),{room:()=>S.stageIndex,practicing:()=>S.practicing}),Vt=new bn(B.appEl,B.stageWrap),is=new Ho,ea=Gn(is,B.appEl);window.addEventListener("pagehide",()=>{Vt.stop(),V.setPaused(!0),ss()});is.mountTouchControls(B.appEl,{actionALabel:"BLOW",jumpLabel:"JUMP",accentColor:"#36b39a",layout:"platform"});const Vl=new kn(B,ss);function Yl(){const i=S.stars(),t=S.objectives,e=S.score>O.getProgress("aero-pop").highScore;O.recordStageClear("aero-pop",S.stageIndex,S.score,i),ra(),B.showClear({name:S.stage.name,stars:i,noBumps:t.noLoss,chain:t.chain,goal:t.goal,score:S.score,best:e,last:S.stageIndex>=Q.length-1})}const Ai=new Map;function vo(i){Dl(i),U?.on(i,S);const t=(e,a,s)=>st?.float(i.x,i.y,e,a,s);switch(i.type){case"pop":i.combo&&t((i.value??0).toLocaleString("en-US"),["#ffffff","#fff3a6","#ffd95c","#ffb443","#ff8f7a"][Math.min(4,i.combo-1)],20+Math.min(5,i.combo)*4);{const e=i.total??1,a=i.combo||(i.order?Ai.get(e)??0:0);Ai.set(e,a),a>=3&&i.order===e-1&&(st?.float(i.x,i.y+1.1,`CHAIN x${a}!`,"#fff",38),V.hitStop(60))}break;case"kill":t(`+${(i.value??0).toLocaleString("en-US")}`,"#ffe07a",22);break;case"loot":t(i.loot==="sneaker"?"Speed boots!":i.loot==="candy"?"Rapid bubbles!":`+${(i.value??0).toLocaleString("en-US")}`,"#b9f5c9",19);break;case"escape":t("Grr!","#ff9d8e",24);break;case"extend":st?.float(0,1,"EXTEND! +1 life","#ffe07a",44);break;case"hurry":st?.float(0,1,"Hurry up! A storm is coming","#ffb1a6",34);break;case"boss_hit":t("+2,000","#ffe07a",28),V.hitStop(70);break;case"boss_defeat":V.hitStop(90);break;case"player_hurt":V.hitStop(75),B.flashScreen("rgba(228,87,74,0.55)",.5);break;case"stage_clear":Yl();break;case"game_over":ra(),O.updateHighScore("aero-pop",S.score),window.setTimeout(()=>B.showLoseModal({reason:S.loseReason,score:S.score}),700);break}}const Xl=jo();let De=0;const V=new Oo({fixedUpdate:i=>{if(!vt||wt||B.isModalOpen())return;const t=is.sample(i);if(t.pausePressed){V.setPaused(!0);return}if(t.rewindPressed){yo();return}if(!Vt.step(i,t,ea)&&(S.step(i,Xl(t)),as(),S.events.length))for(const e of S.drainEvents())vo(e)},render:(i,t)=>{if(Wt||wt||!U?.ready||B.covered)return;const e=V.isPaused(),a=vt&&!e&&!document.hidden&&!B.isModalOpen();if(V.isInHitStop()||U.sample(t*1e3,a),W.lite&&!a&&B.isModalOpen()){if(De+=t,De<1/30-.001)return;t=De}De=0,U.frame(S,e||!vt?null:i,e?0:t),st?.update(S,t)},onPauseChange:i=>{ea(),Vt.setPaused(i),st?.setPaused(i),i&&vt&&!B.isModalOpen()&&B.showPauseModal()}}),wo=xt(async()=>{const i=await U.prepare();st.portraits(i),U.show(),B.canvasMount.querySelector("img")?.remove(),wt||U.build(S)});function Kl(i){const t=i.gl.domElement;t.addEventListener("webglcontextlost",a=>{a.preventDefault(),Fe++,Wt=!0,Vt.stop(),V.setPaused(!0),ea(),B.appEl.inert=!0,mt("Restoring the toy room…")});async function e(){const a=Fe;try{if(await i.restore(),a!==Fe)return;Wt=!1,B.appEl.inert=!1,mt(),wt?Lt():vt&&!B.isModalOpen()&&B.showPauseModal()}catch{a===Fe&&mt("Could not restore the picture.",e)}}t.addEventListener("webglcontextrestored",e)}async function ko(){mt("Opening the toy room…");try{const t=(await so.wood()).image;t.alt="",t.style.cssText="position:absolute;width:100%;height:100%;object-fit:cover",B.canvasMount.append(t),U=new zl(B.canvasMount),Kl(U),st=new dr(B,U),U.resize(),st.update(S,0),new URLSearchParams(location.search).has("debug")&&Object.assign(globalThis,{aero:{sim:S,view:U,loop:V,shell:B,hud:st,enterStage:Lt,present:vo}}),B.showTitleScreen(),mt(),V.start(),requestAnimationFrame(()=>requestAnimationFrame(()=>void wo().catch(()=>{}))),Za().then(()=>{U.preparePilot().catch(()=>{});for(const e of["boss","mint","candy"])U.loadWall[e]().catch(()=>{})}).catch(()=>{})}catch{mt("Could not open the toy room.",()=>void ko())}}B.hideModal();kt();io().catch(()=>{});Za().catch(()=>{});ko();
