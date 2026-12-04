'use strict';
/* This art study reads existing ratings. Practice never changes the game save. */
const forestStages=[
  {title:'沿海哨塔',subtitle:'无限接近',topic:'极限的直观意义',story:'海风带来一封没有终点的信。从哨塔出发，学会观察函数无限接近时的方向。',prompt:'当 x 趋近 2 时，x + 1 的极限是多少？',options:['1','2','3','不存在'],answer:2,explanation:'x + 1 在 x = 2 连续，直接代入可得 3。极限描述的是趋近时的趋势。',crop:[-144,-219],mobileCrop:[-163,-191]},
  {title:'溪桥石堡',subtitle:'穿过迷雾',topic:'函数极限与连续',story:'溪流在石桥下奔涌，路在迷雾中延伸。有些点虽然缺失，附近的方向依然清晰。',prompt:'lim(x→2) (x² − 4) / (x − 2) 等于多少？',options:['0','2','4','不存在'],answer:2,explanation:'x ≠ 2 时，约去 x − 2 后得到 x + 2，所以极限为 4。原函数在 x = 2 没有定义，仍然可以有极限。',crop:[-354,-155],mobileCrop:[-360,-133]},
  {title:'古树遗迹',subtitle:'森林守门人',topic:'极限综合',story:'古树守门人沉睡在瀑布之上。沿着数列留下的足迹，找到无限远处依然稳定的信号。',prompt:'lim(n→∞) (1 + 1/n)ⁿ 等于多少？',options:['1','2','e','∞'],answer:2,explanation:'这是自然常数 e 的经典极限，约为 2.71828。n 不断增大时，整个表达式趋向 e。',crop:[-398,-44],mobileCrop:[-383,-27]}
];
const forestFind=s=>document.querySelector(s);
let forestSelected=0,forestAnswered=false,forestZoom=false;
function forestSelect(index){
  forestSelected=index;const stage=forestStages[index];
  document.querySelectorAll('[data-node],[data-trail]').forEach(b=>{const active=Number(b.dataset.node??b.dataset.trail)===index;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
  forestFind('#quest-code').textContent='第一幕 · 1–'+(index+1);
  forestFind('#quest-title').textContent=stage.title;
  forestFind('#quest-story').textContent=stage.story;
  forestFind('#quest-topic').textContent=stage.topic;
  forestFind('#quest-type').textContent=index===2?'首领挑战':'探索关卡';
  forestFind('#quest-enemy').textContent=index===2?'古树守门人':'小兵挑战';
  const crop=forestFind('#quest-crop');crop.alt=stage.title+'局部';const positions=matchMedia('(max-width:540px)').matches?stage.mobileCrop:stage.crop;crop.style.left=positions[0]+'px';crop.style.top=positions[1]+'px';
}
function forestShowQuestion(){
  const stage=forestStages[forestSelected];forestAnswered=false;
  forestFind('#challenge-title').textContent=stage.title+' · 知识试炼';forestFind('#challenge-mode').textContent=forestSelected===2?'首领试炼':'小兵遭遇';
  forestFind('#question-prompt').textContent=stage.prompt;forestFind('#question-feedback').textContent='';forestFind('#question-again').hidden=true;
  const options=forestFind('#question-options');options.replaceChildren();
  stage.options.forEach((answer,index)=>{const button=document.createElement('button'),label=document.createElement('span');label.textContent='ABCD'[index];button.append(label,document.createTextNode(answer));button.onclick=()=>forestAnswer(index,button);options.append(button);});
  if(!forestFind('#study-dialog').open)forestFind('#study-dialog').showModal();
}
function forestAnswer(index,button){
  if(forestAnswered)return;forestAnswered=true;const stage=forestStages[forestSelected],correct=index===stage.answer;
  forestFind('#question-options').querySelectorAll('button').forEach(b=>b.disabled=true);button.classList.add(correct?'correct':'wrong');
  forestFind('#question-feedback').textContent=correct?'答对了！'+stage.explanation:'再想一想。'+(forestSelected===0?'把接近 2 的数代入，观察结果接近哪里。':forestSelected===1?'先将分子分解为 (x − 2)(x + 2)。':'这是一个定义自然常数的经典极限。');forestFind('#question-again').hidden=correct;
}
function forestReadStars(){
  let ratings={};try{const save=JSON.parse(localStorage.getItem('calculus-quest-v1'));if(save?.version===1)ratings=save.completed||{};}catch{}
  let total=0;for(let index=0;index<3;index++){const raw=ratings[index],stars=Number.isInteger(raw)&&raw>=1&&raw<=3?raw:0;total+=stars;const row=document.querySelector('[data-node="'+index+'"] .node-stars');row.setAttribute('aria-label',stars?stars+' 星，最高三星':'尚未通关');row.querySelectorAll('i').forEach((star,n)=>star.classList.toggle('earned',n<stars));}
  forestFind('#star-total').textContent=String(total);
}
document.querySelectorAll('[data-node],[data-trail]').forEach(button=>button.onclick=()=>forestSelect(Number(button.dataset.node??button.dataset.trail)));
forestFind('#try-question').onclick=forestShowQuestion;forestFind('#question-again').onclick=forestShowQuestion;
forestFind('#close-challenge').onclick=()=>forestFind('#study-dialog').close();
forestFind('#study-dialog').addEventListener('close',()=>forestFind('#try-question').focus({preventScroll:true}));
forestFind('#zoom-map').onclick=()=>{forestZoom=!forestZoom;const viewport=forestFind('#map-viewport');viewport.classList.toggle('zoomed',forestZoom);forestFind('#zoom-map').textContent=forestZoom?'⊖ 查看全图':'⊕ 放大地图';forestFind('#zoom-map').setAttribute('aria-pressed',String(forestZoom));const node=document.querySelector('[data-node="'+forestSelected+'"]');viewport.scrollLeft=node.offsetLeft-viewport.clientWidth/2;};
addEventListener('resize',()=>forestSelect(forestSelected));forestReadStars();forestSelect(0);
