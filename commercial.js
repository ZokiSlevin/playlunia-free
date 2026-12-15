'use strict';
(() => {
 const free=Object.freeze(['balloons','memory','english','paint','fruit','dino','trace','sudoku','tangram','brick','snake','pong']);
 const publicFull=window.KWCommercialBuild?.mode==='web-full';
 const full=publicFull||window.KWCommercialBuild?.mode==='qa-full';
 const isFree=id=>free.includes(id);
 const canPlay=id=>typeof id==='string'&&(isFree(id)||full);
 // No real purchase/restore provider in this build. Never use localStorage, saved profiles or URL parameters as proof of purchase.
 const edition=Object.freeze({mode:publicFull?'web-full':full?'qa-full':'free-preview',free,full,publicFull,isFree,canPlay,productId:'playlunia_full_unlock',purchaseAvailable:false,restoreAvailable:false});
 Object.defineProperty(window,'KWCommercial',{value:edition,writable:false,configurable:false});
})();
