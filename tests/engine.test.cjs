const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('../engine.js');
const {LEVELS}=require('../questions.js');
test('every mission has a unique ID, valid answer and reachable experiment target',()=>{
  const ids=new Set();assert.equal(LEVELS.length,12);
  for(const level of LEVELS){assert.equal(level.tasks.length,3);for(const t of level.tasks){assert.ok(!ids.has(t.id));ids.add(t.id);if(t.type==='quiz'){assert.equal(t.options.length,4);assert.ok(Number.isInteger(t.answer)&&t.answer>=0&&t.answer<4);}else{const c=t.config;let reachable=false;for(let n=0;n<=Math.round((c.max-c.min)/c.step);n++){const value=Number((c.min+n*c.step).toFixed(8));if(E.passes(t,value))reachable=true;}assert.ok(reachable,`${t.id} must be solvable`);assert.ok(!E.passes(t,c.initial),`${t.id} must need player input`);}}}
  assert.equal(ids.size,36);
});
test('removable holes do not accept the undefined point; both sides approach correctly',()=>{const t=LEVELS[0].tasks[2];assert.ok(!E.passes(t,2));assert.ok(E.passes(t,1.95));assert.ok(E.passes(t,2.05));assert.ok(!E.passes(t,1.8));const s=LEVELS[1].tasks[2];assert.ok(!E.passes(s,0));assert.ok(E.passes(s,-.2));assert.ok(E.passes(s,.2));});
test('strict boundaries for infinity and tangent are respected despite float rounding',()=>{const t=LEVELS[2].tasks[2];assert.ok(!E.passes(t,50));assert.ok(E.passes(t,51));const s=LEVELS[3].tasks[2];assert.ok(!E.passes(s,1.9));assert.ok(E.passes(s,2));assert.ok(!E.passes(s,2.1));});
test('Riemann sums converge to independently calculated integrals',()=>{const linear=LEVELS[9].tasks[2],square=LEVELS[10].tasks[2],sin=LEVELS[11].tasks[2];assert.equal(E.area(linear,2),3);assert.ok(Math.abs(E.area(square,10)-.385)<1e-12);for(const t of [linear,square,sin]){const exact=E.exactArea(t);assert.ok(Math.abs(E.area(t,60)-exact)<Math.abs(E.area(t,2)-exact));assert.ok(E.passes(t,60));assert.ok(!E.passes(t,2.5));assert.ok(!E.passes(t,NaN));}});
test('replay retains highest stars and cannot farm XP; progression is sequential',()=>{let state={completed:{},xp:0,wrong:[],days:[]};assert.ok(E.unlocked(state,0));assert.ok(!E.unlocked(state,1));state=E.applyResult(state,0,2);assert.equal(state.xp,100);assert.ok(E.unlocked(state,1));state=E.applyResult(state,0,1);assert.equal(state.xp,100);assert.equal(state.completed[0],2);state=E.applyResult(state,0,3);assert.equal(state.xp,120);state=E.applyResult(state,1,1);assert.equal(state.xp,200);assert.ok(E.unlocked(state,2));assert.ok(!E.unlocked(state,3));});
test('star scoring rewards independent first-attempt success',()=>{assert.equal(E.stars(0,0),3);assert.equal(E.stars(0,1),2);assert.equal(E.stars(2,0),2);assert.equal(E.stars(3,0),1);});
