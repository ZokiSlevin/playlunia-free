'use strict';
/* Web launch: decoded artwork and ready-menu crossfade without native handoff. */
(()=>{
  const root=document.documentElement,screen=document.getElementById('kw-launch-screen');
  if(!screen)return;
  const ENTER_MS=770,EXIT_MS=440,MAX_MS=3600,HANDOFF_FALLBACK_MS=720;
  const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let active=true,artReady=false,homeReady=false,entered=false,exiting=false,nativeStarted=true,nativeReduced=false;
  let enteredAt=0,observer=null,app=null,addedInert=false,heroReady=false,heroWaitStarted=0;
  const timers=new Set(),frames=new Set();
  function later(fn,ms){const id=setTimeout(()=>{timers.delete(id);if(active)fn();},ms);timers.add(id);return id;}
  function frame(fn){const id=requestAnimationFrame(()=>{frames.delete(id);if(active)fn();});frames.add(id);return id;}
  function reduced(){return nativeReduced||!!motion?.matches||root.classList.contains('kw-boot-reduced')||document.body.classList.contains('kw-reduced');}
  function signal(){window.__kwLaunchReady=true;window.__kwLaunchReduce=reduced();}
  function remove(){
    if(!active)return;active=false;signal();
    timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);timers.clear();frames.clear();observer?.disconnect();
    document.removeEventListener('DOMContentLoaded',watch);document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('pageshow',onPageShow);
    motion?.removeEventListener?.('change',onMotion);screen.removeEventListener('transitionend',onTransition);
    if(addedInert&&app)app.removeAttribute('inert');
    root.classList.remove('kw-boot-active','kw-boot-reduced','kw-boot-reveal');screen.remove();
    window.__kwLaunchHandoff=()=>{};
  }
  function onTransition(e){if(exiting&&e.target===screen&&e.propertyName==='opacity')remove();}
  function onVisibility(){if(document.hidden)remove();}
  function onPageShow(e){if(e.persisted)remove();}
  function onMotion(){if(reduced()){root.classList.add('kw-boot-reduced');window.__kwLaunchReduce=true;if(exiting)remove();else maybeExit();}}
  function beginExit(){
    if(!active||exiting)return;
    if(reduced()||document.hidden||document.querySelector('dialog[open]')){remove();return;}
    exiting=true;root.classList.add('kw-boot-reveal');screen.classList.add('kw-boot-exit');
    later(remove,EXIT_MS+120);
  }
  let exitScheduled=false;
  function maybeExit(){
    if(!active||!homeReady||exiting)return;
    if(reduced()||document.hidden||document.querySelector('dialog[open]')){remove();return;}
    if(!entered||!artReady||exitScheduled)return;
    // The local hero is preloaded in parallel; never let its decode delay the
    // ready menu by more than 180 ms beyond the normal intro.
    const remaining=Math.max(0,ENTER_MS-(performance.now()-enteredAt));
    exitScheduled=true;
    later(()=>{exitScheduled=false;if(!heroReady){if(!heroWaitStarted)heroWaitStarted=performance.now();const wait=180-(performance.now()-heroWaitStarted);if(wait>0){later(maybeExit,wait);return;}}beginExit();},remaining);
  }
  function enter(){
    if(!active||entered||!artReady)return;
    if(reduced()){screen.classList.add('kw-boot-entered');maybeExit();return;}
    entered=true;enteredAt=performance.now();screen.classList.add('kw-boot-entered');maybeExit();
  }
  function handoff(disableMotion){
    nativeStarted=true;
    if(disableMotion===true){nativeReduced=true;root.classList.add('kw-boot-reduced');window.__kwLaunchReduce=true;if(exiting){remove();return;}maybeExit();}
    if(active&&artReady)enter();
  }
  window.__kwLaunchReady=false;window.__kwLaunchReduce=false;window.__kwLaunchHandoff=handoff;
  function artworkReady(ok){
    if(!active)return;
    if(ok){image.classList.add('kw-boot-image-ready');screen.classList.remove('kw-boot-no-art');}
    if(artReady)return;
    artReady=true;
    if(!ok)screen.classList.add('kw-boot-no-art');
    // Allow the first logo frame to be committed before Android fades its splash.
    frame(()=>frame(()=>{signal();if(nativeStarted||reduced())enter();else later(enter,HANDOFF_FALLBACK_MS);}));
  }
  function finish(){if(!active||homeReady)return;observer?.disconnect();frame(()=>frame(()=>{homeReady=true;maybeExit();}));}
  function watch(){
    if(!active)return;
    app=document.getElementById('app');if(app&&!app.hasAttribute('inert')){app.setAttribute('inert','');addedInert=true;}
    const view=document.getElementById('view');if(!view)return;
    if(view.childElementCount>0){finish();return;}
    observer=new MutationObserver(()=>{if(view.childElementCount>0)finish();});observer.observe(view,{childList:true});
  }
  try{
    const en=localStorage.getItem('kids-world-interface-language')==='en';
    if(en){screen.querySelector('[data-boot-count]').textContent='48 games';screen.querySelector('[data-boot-tagline]').textContent='Learn · Explore · Create · Play';screen.querySelector('[data-boot-loading]').textContent='Getting your world ready';}
    if(JSON.parse(localStorage.getItem('kids-world-v01')||'null')?.settings?.reducedMotion===true)root.classList.add('kw-boot-reduced');
  }catch(_){}
  if(document.hidden){remove();return;}
  root.classList.add('kw-boot-active');window.__kwLaunchReduce=reduced();
  const image=screen.querySelector('img');
  if(image){
    const loaded=()=>{if(typeof image.decode==='function')image.decode().then(()=>artworkReady(true),()=>artworkReady(!!image.naturalWidth));else artworkReady(true);};
    image.addEventListener('load',loaded,{once:true});image.addEventListener('error',()=>artworkReady(false),{once:true});
    image.src=image.dataset.src;if(image.complete&&image.naturalWidth)loaded();
    later(()=>{if(!artReady)artworkReady(false);},310);
  }else artworkReady(false);
  const hero=new Image();hero.onload=()=>{heroReady=true;};hero.onerror=()=>{heroReady=true;};hero.src='art/kw-launch-art.webp';
  screen.addEventListener('transitionend',onTransition);motion?.addEventListener?.('change',onMotion);
  document.addEventListener('visibilitychange',onVisibility);window.addEventListener('pageshow',onPageShow);
  later(remove,MAX_MS);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch,{once:true});else watch();
})();
