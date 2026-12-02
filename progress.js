'use strict';
/* Achievement rules observe progress; they never change scores, XP, or unlocks. */
const Progress = (()=>{
  const definitions=[
    {id:'first',title:'冒险的第一步',description:'完成任意 1 个关卡',kind:'flag',target:1,metric:'cleared'},
    {id:'forest',title:'密林守护者',description:'通关极限之森的 3 个关卡',kind:'shield',target:3,world:0},
    {id:'ridge',title:'雪山征服者',description:'通关导数山脊的 3 个关卡',kind:'crown',target:3,world:1},
    {id:'canyon',title:'峡谷先知',description:'通关微分峡谷的 3 个关卡',kind:'book',target:3,world:2},
    {id:'starlight',title:'星原领航员',description:'通关积分星原的 3 个关卡',kind:'star',target:3,world:3},
    {id:'perfect',title:'完美一击',description:'任意关卡获得三星评价',kind:'star',target:1,metric:'perfect'},
    {id:'star12',title:'星光收集者',description:'累计获得 12 颗关卡星星',kind:'star',target:12,metric:'stars'},
    {id:'star36',title:'群星的祝福',description:'收集全部 36 颗关卡星星',kind:'crown',target:36,metric:'stars'},
    {id:'boss4',title:'四境的传说',description:'击败全部 4 位区域首领',kind:'shield',target:4,metric:'bosses'},
    {id:'level3',title:'进阶的力量',description:'冒险家等级提升到 Lv.3',kind:'coin',target:3,metric:'level'},
    {id:'daily1',title:'晨光的馈赠',description:'完成一次每日补给挑战',kind:'chest',target:1,metric:'days'},
    {id:'daily3',title:'坚持的印记',description:'在 3 个不同日期完成每日挑战',kind:'book',target:3,metric:'days'}
  ];
  function metrics(state){const scores=Object.values(state.completed||{});return {cleared:scores.length,stars:scores.reduce((a,b)=>a+b,0),perfect:scores.filter(s=>s===3).length,bosses:[2,5,8,11].filter(i=>state.completed?.[i]).length,level:Engine.levelInfo(state.xp).level,days:new Set(state.days||[]).size};}
  function list(state){const m=metrics(state);return definitions.map(d=>{const value=d.world===undefined?m[d.metric]:[0,1,2].filter(n=>state.completed?.[d.world*3+n]).length;return {...d,current:Math.min(value,d.target),unlocked:Boolean(state.achievements?.[d.id])||value>=d.target};});}
  function sync(state,now=Date.now()){const known=new Set(definitions.map(d=>d.id)),unlocked={};for(const [id,date] of Object.entries(state.achievements||{}))if(known.has(id)&&Number.isFinite(date)&&date>0)unlocked[id]=date;const newly=[];for(const d of list({...state,achievements:unlocked})){if(d.unlocked&&!unlocked[d.id]){unlocked[d.id]=now;newly.push(d);}}return {unlocked,newly};}
  return {definitions,metrics,list,sync};
})();
if(typeof module!=='undefined')module.exports=Progress;
