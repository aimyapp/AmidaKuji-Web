'use strict';
const ROWS=12;
function generateBridges(n,previous=[]){
 const key=b=>JSON.stringify(b); let b;
 do { b=[]; for(let r=0;r<ROWS;r++){if(Math.random()>=.65)continue; const candidates=Array.from({length:n-1},(_,i)=>i); for(let i=candidates.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];} const used=[]; for(const c of candidates){if(used.some(x=>Math.abs(x-c)<=1))continue;used.push(c);b.push({row:r,column:c});if(used.length>=Math.max(1,Math.floor((n-1)/3)))break;}} b.sort((a,z)=>a.row-z.row||a.column-z.column); }while(!b.length||key(b)===key(previous)); return b;
}
function calculateRoute(start,bridges){let c=start;const points=[[c,0]];for(let r=0;r<ROWS;r++){const y=r*2+1;points.push([c,y]);if(bridges.some(b=>b.row===r&&b.column===c))c++;else if(bridges.some(b=>b.row===r&&b.column===c-1))c--;points.push([c,y]);}points.push([c,ROWS*2+2]);return {points,result:c};}
