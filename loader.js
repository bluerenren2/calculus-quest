'use strict';
/* Load in dependency order. Retry only failed downloads, never executed scripts. */
(async function boot(){
  const release='20261202-realm1';
  const message=document.getElementById('boot-message');
  const scripts=['questions.js','engine.js','realm.js','progress.js','app.js'];
  function loadScript(file,attempt){return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=file+'?v='+release+(attempt?'&retry='+attempt:'');
    script.async=false;
    script.onload=resolve;
    script.onerror=()=>{script.remove();reject(new Error(file));};
    document.head.appendChild(script);
  });}
  try{
    for(let i=0;i<scripts.length;i++){
      let loaded=false;
      for(let attempt=0;attempt<3&&!loaded;attempt++){
        message.textContent=attempt?'连接暂时中断，正在自动重试（'+attempt+'/2）…':'正在准备游戏资源（'+(i+1)+'/'+scripts.length+'）…';
        try{await loadScript(scripts[i],attempt);loaded=true;}
        catch(error){if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,500*2**attempt));}
      }
    }
    if(!document.getElementById('content').children.length)throw new Error('游戏初始化');
    document.getElementById('boot-status').hidden=true;
    if('serviceWorker' in navigator&&location.protocol!=='file:'){
      navigator.serviceWorker.register('service-worker.js?v='+release).catch(()=>{/* Offline cache is optional; the running game is independent. */});
    }
  }catch(error){
    message.textContent='游戏资源尚未完整加载（'+error.message+'）。请检查网络后点击「重新加载」。已保存的关卡进度不会被清除。';
  }
})();
