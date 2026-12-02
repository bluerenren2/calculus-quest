const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const Engine=require('../engine.js');
const context={Engine,module:{exports:{}}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../progress.js'),'utf8'),context);
const P=context.module.exports;
test('old stage progress migrates to earned achievements without altering XP or ratings',()=>{
  const s={completed:{0:2,1:3,2:3},xp:340,days:[]};const before=JSON.stringify(s),result=P.sync(s,123456);
  assert.equal(JSON.stringify(s),before);assert.equal(result.unlocked.first,123456);assert.equal(result.unlocked.forest,123456);assert.equal(result.unlocked.perfect,123456);assert.equal(result.unlocked.ridge,undefined);assert.equal(result.unlocked.level3,undefined);
});
test('achievements unlock once, retain timestamps, and reject unknown or invalid records',()=>{
  let s={completed:{0:3},xp:120,days:[]};let r=P.sync(s,100);s.achievements={...r.unlocked,unknown:123,daily1:'invalid'};r=P.sync(s,200);assert.equal(r.newly.length,0);assert.equal(r.unlocked.first,100);assert.equal(r.unlocked.perfect,100);assert.equal(r.unlocked.unknown,undefined);assert.equal(r.unlocked.daily1,undefined);
});
test('daily goal counts unique dates; level and full-world goals have exact boundaries',()=>{
  const s={completed:{},xp:479,days:['2026-12-01','2026-12-01','2026-12-02']};let r=P.sync(s,100);assert.ok(r.unlocked.daily1);assert.ok(!r.unlocked.daily3);assert.ok(!r.unlocked.level3);s.xp=480;s.days.push('2026-12-03');r=P.sync(s,200);assert.ok(r.unlocked.level3);assert.ok(r.unlocked.daily3);for(let i=0;i<12;i++)s.completed[i]=3;s.xp=1440;r=P.sync(s,300);assert.equal(Object.keys(r.unlocked).length,P.definitions.length);
});
test('the island provides twelve distinct in-bounds castle positions',()=>{
  const A=require('../realm.js');assert.equal(A.nodes.length,12);assert.equal(new Set(A.nodes.map(n=>n.join(','))).size,12);for(const [x,y] of A.nodes){assert.ok(x>70&&x<1050);assert.ok(y>90&&y<650);}const map=A.island();assert.ok(map.includes('viewBox="0 0 1120 720"'));assert.ok(!map.includes('NaN'));
});
