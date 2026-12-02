'use strict';
/* Small shared pure engine, used by the browser and the regression checks. */
const Engine = {
  value(task,x){const c=task.config;if(task.kind==='limit')return c.fn==='sinc'?(x===0?1:Math.sin(x)/x):x+2;if(task.kind==='infinity')return 1+1/x;if(task.kind==='tangent')return c.power*c.a**(c.power-1);if(task.kind==='extrema')return c.sign*(x-c.a)**2+4;return this.area(task,x);},
  area(task,n){const c=task.config,dx=c.b/n;let sum=0;for(let i=1;i<=n;i++){const x=i*dx;sum+=(c.fn==='linear'?x:c.fn==='square'?x*x:Math.sin(x))*dx;}return sum;},
  exactArea(task){return task.config.fn==='linear'?task.config.b**2/2:task.config.fn==='square'?task.config.b**3/3:2;},
  passes(task,x){if(!Number.isFinite(x))return false;const c=task.config;if(x<c.min||x>c.max)return false;if(task.kind==='limit'){const target=c.fn==='sinc'?1:4;return Math.abs(x-c.a)>1e-9&&Math.abs(this.value(task,x)-target)<c.epsilon;}if(task.kind==='infinity')return Math.abs(this.value(task,x)-1)<.02-1e-12;if(task.kind==='tangent')return Math.abs(x-this.value(task,x))<.1-1e-12;if(task.kind==='extrema')return Math.abs(x-c.a)<.06-1e-12;if(task.kind==='area')return Number.isInteger(x)&&Math.abs(this.area(task,x)-this.exactArea(task))<c.tolerance;return false;},
  stars(mistakes,hints){return mistakes===0&&hints===0?3:mistakes<=2?2:1;},
  levelInfo(xp){const total=Math.max(0,Number.isFinite(xp)?xp:0),level=1+Math.floor(total/240);return {level,current:total%240,needed:240,progress:(total%240)/240};},
  isBoss(level){return Number.isInteger(level)&&level>=0&&level<12&&level%3===2;},
  applyResult(state,level,stars){const old=state.completed[level]||0;const next={...state,completed:{...state.completed,[level]:Math.max(old,stars)}};next.xp=Object.values(next.completed).reduce((a,s)=>a+60+s*20,0);return next;},
  unlocked(state,level){return level===0||Boolean(state.completed[level-1]);}
};
if(typeof module!=='undefined')module.exports=Engine;
