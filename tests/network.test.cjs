const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../loader.js'),'utf8');
async function simulate(fails){
  const seen=[],message={textContent:''},status={hidden:false},content={children:[]};
  const document={getElementById(id){return {'boot-message':message,'boot-status':status,content}[id];},createElement(){return {remove(){}};},head:{appendChild(script){seen.push(script.src);const file=script.src.split('?')[0];if(fails(file,seen)){queueMicrotask(()=>script.onerror());}else{if(file==='app.js')content.children.push({});queueMicrotask(()=>script.onload());}}}};
  await vm.runInNewContext(source,{document,navigator:{},location:{protocol:'https:'},setTimeout:cb=>queueMicrotask(cb),Error});
  return {seen,message,status};
}
test('transient download failure retries only the failed dependency, preserving execution order',async()=>{
  let attempts=0;
  const r=await simulate(file=>file==='realm.js'&&attempts++===0);
  assert.deepEqual(r.seen.map(url=>url.split('?')[0]),['questions.js','engine.js','realm.js','realm.js','progress.js','app.js']);
  assert.ok(r.seen[3].includes('&retry=1'));assert.equal(r.status.hidden,true);
});
test('persistent connection failure shows recovery instructions and never starts an incomplete game',async()=>{
  const r=await simulate(file=>file==='engine.js');
  assert.equal(r.seen.filter(url=>url.startsWith('engine.js')).length,3);
  assert.ok(!r.seen.some(url=>url.startsWith('app.js')));
  assert.equal(r.status.hidden,false);assert.match(r.message.textContent,/engine.js/);assert.match(r.message.textContent,/重新加载/);assert.match(r.message.textContent,/不会被清除/);
});
test('every release dependency and offline-cache file exists and is included in deployment',()=>{
  const root=path.join(__dirname,'..'),workflow=fs.readFileSync(path.join(root,'.github/workflows/pages.yml'),'utf8');
  for(const name of ['index.html','style.css','loader.js','questions.js','engine.js','realm.js','progress.js','app.js','service-worker.js','icon.svg']){assert.ok(fs.existsSync(path.join(root,name)),name);assert.ok(workflow.includes(name),name+' must deploy');}
  const sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
  const release=source.match(/const release='([^']+)'/)[1];assert.ok(sw.includes("const RELEASE='"+release+"'"));
  assert.ok(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('loader.js?v='+release));
});
