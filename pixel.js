'use strict';
/* Original grid sprites and tile scenery. All pixels are integer SVG rectangles. */
const Pixel = (() => {
  const palette={o:'#20283d',w:'#fff6dc',b:'#527db8',B:'#31518a',s:'#f0bf87',h:'#7e4d43',r:'#d96845',R:'#a54239',y:'#f5cb62',g:'#80ae64',G:'#456c52',p:'#a589bd',P:'#695482',a:'#a4d9d8'};
  const sprites={
    hero:['.....oooooo.....','....obbbbbbo....','...obwwbbwwbo...','...obwwbbwwbo...','...obbbbbbbbo...','....osssosso....','....osssosso....','.....osssso.....','...ooorrrrooo...','..obborrrroabo..','..obborrrroabo..','..ossoorrroabo..','...ooorrrrooo...','....obbbbbo.....','....obboobbo....','....obboobbo....','...ohhhoohhho...','...oooo.ooooo...'],
    slime:['................','.....oooooo.....','...ooggggggoo...','..oggggggggggo..','.oggggggggggggo.','.ogwwggggwwgggo.','ogowwogggwwogggo','ogoooggggoooggo.','oggggggggggggggo','ogggggoooogggggo','.oggggggggggggo.','..oooggoogggoo..','..ooo....oooo...'],
    beetle:['.....oooooo.....','...ooyyyyyyoo...','..oyyyrrryyyyo..','.oyyrrrrrrrryyo.','.oyrwwrrrrwwryo.','oyrrwowrrrworryyo','oyrrwowrrrworryyo','.oyrrrrrrrrrryo.','..oyyrrrrrryyo..','..ooyyyyyyyyoo..','.ohhoo....oohho.','.oooo......oooo.'],
    boss:['....oo............oo....','...oyyo..........oyyo...','...oyyoo........ooyyo...','..ooryyooooooooooyyrro..','..orrryyyyyyyyyyyyrrro..','.orrrrrrrrrrrrrrrrrrrro.','.orrrrrrrrrrrrrrrrrrrro.','orrrrwwwwrrrrrrwwwwrrrro','orrrrwwowrrrrrrwowwrrrro','orrrrwooowrrrrwooowrrrro','orrrrrrrrrrrrrrrrrrrrrro','.orrrryyrrrrrryyrrrrro..','..orrryyyyyyyyyyyyrrro..','..oorrroooooooorrrroo...','...orrrowwwwwworrrro....','...orrrroooooorrrrro....','..ooyrrrrrrrrrrrryyoo...','.oyyyrrrrrrrrrrrryyyyo..','.oyyyoorrrrrrrrooyyyyo..','..oooooyyyyyyyyoooooo...','.....oyyyooyyyo.........','....ohhhhooohhhho.......','....oooooo.oooooo.......'],
    coin:['..oooo..','.oyyyyo.','oyywwyyo','oyywwyyo','oyywwyyo','oyywwyyo','.oyyyyo.','..oooo..'],
    star:['....oo....','...oyyo...','...oyyo...','oooyyyyooo','oyyyyyyyyo','.oyyyyyyo.','..oyyyyo..','.oyyooyyo.','.ooo..ooo.'],
    chest:['.oooooooooooooo.','oyyyyyyyyyyyyyyo','oyyrrrrrrrrrryyo','oyyrrrrrrrrrryyo','oyyyyyyyyyyyyyyo','oyyyyyywwyyyyyyo','oyyrrrrwwrrrryyo','oyyrrrrrrrrrryyo','oyyrrrrrrrrrryyo','.oooooooooooooo.'],
    flag:['.oo.............','.owoyyyyyyyyoo..','.owoyyyyyyoo....','.owoyyyyoo......','.owoyyoo........','.owooo..........','.owo............','.owo............','.owo............','.owo............','.owo............','oooooo..........'],
    heart:['.ooo.ooo.','orryorryo','orrrrrrro','.orrrrro.','..orrro..','...oro...','....o....']
  };
  function sprite(name,x=0,y=0,scale=1,theme=0,extra='') {
    let pixels='';const rows=sprites[name]||sprites.slime;
    const colors={...palette};if(name==='boss'){const hues=[['#d96845','#a54239'],['#8e9fc8','#596a9d'],['#a589bd','#695482'],['#8dbbbb','#537c92']][theme%4];colors.r=hues[0];colors.R=hues[1];}if(name==='slime'&&theme===1)colors.g='#b2d4db';if(name==='slime'&&theme===2)colors.g='#b596cc';if(name==='slime'&&theme===3)colors.g='#82c9c0';
    rows.forEach((row,yy)=>[...row].forEach((c,xx)=>{if(colors[c])pixels+=`<rect x="${xx}" y="${yy}" width="1" height="1" fill="${colors[c]}"/>`;}));
    return `<g transform="translate(${x} ${y}) scale(${scale})" ${extra}>${pixels}</g>`;
  }
  function icon(name,cls='',theme=0){return `<svg class="pixel-icon ${cls}" viewBox="0 0 ${name==='boss'?24:16} ${name==='boss'?24:20}" shape-rendering="crispEdges" aria-hidden="true">${sprite(name,0,0,1,theme)}</svg>`;}
  function cloud(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff6df"><path d="M0 8h8V0h20v4h12v8h8v8H0Z"/><path d="M0 16h48v4H0Z" fill="#d4e7df"/></g>`;}
  function tile(x,y,type='brick',size=16){const grass=type==='grass';return `<g transform="translate(${x} ${y})"><rect width="${size}" height="${size}" fill="${grass?'#a96c46':'#ba6e45'}"/><path d="M0 0h${size}v2H2v${size-2}H0Z" fill="${grass?'#719551':'#e4a36a'}"/><path d="M${size-2} 2v${size-2}H2v-2h${size-4}V2Z" fill="#744535"/>${grass?`<path d="M0 0h${size}v4H0Z" fill="#8fb75d"/><path d="M0 4h4v3h3V4h5v2h4" stroke="#557d48" fill="none"/>`:`<path d="M0 8h${size}M8 0v8M4 8v8" stroke="#80462e" stroke-width="1"/>`}</g>`;}
  function castle(x,y,theme=0){return `<g transform="translate(${x} ${y})"><path d="M0 14h8V6h8v8h8V6h8v8h8V6h8v8h8V6h8v8h8V6h8v8h8v66H0Z" fill="${theme===2?'#776788':'#ddd0ad'}" stroke="#42445a" stroke-width="2"/><path d="M0 20h88M0 35h88M0 50h88M0 65h88M16 20v15m16 0v15m16-30v15m16 0v15M16 50v15m16 0v15m16-30v15m16 0v15" stroke="#b1a28b"/><path d="M32 80V52h8v-8h16v8h8v28Z" fill="#283145"/><path d="M12 29h8v12h-8zm56 0h8v12h-8z" fill="#425065"/><path d="M40 6V-16h2" stroke="#343c51" stroke-width="2"/><path d="M42-16h25v6H42Z" fill="#d8694a"/></g>`;}
  function landscape(theme=0,mode='map',cleared=0,feedback=''){
    const colors=[{sky:'#8ac7e8',far:'#85b8a0',hill:'#5f9a7b',bush:'#4b805c'},{sky:'#a7cadc',far:'#a0b7cb',hill:'#718ba9',bush:'#557c84'},{sky:'#383950',far:'#55526b',hill:'#73617b',bush:'#8a6b8d'},{sky:'#303d62',far:'#53638a',hill:'#647da3',bush:'#668f92'}][theme];
    let out=`<svg class="pixel-scene" viewBox="0 0 480 196" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="480" height="196" fill="${colors.sky}"/>`;
    if(theme<2)out+=cloud(28,25,.8)+cloud(185,13,.6)+cloud(345,29,1);else{for(let i=0;i<32;i++){const sx=(i*73+21)%480,sy=(i*31+12)%105;out+=`<rect x="${sx}" y="${sy}" width="${i%3?1:2}" height="2" fill="#d7d8cc"/>`;}out+=`<path d="M366 13h13v6h6v13h-6v6h-13v-6h-6V19h6Z" fill="#f0d99a"/><path d="M372 13h7v6h6v13h-6v6h-7v-6h-6V19h6Z" fill="${colors.sky}"/>`;}
    out+=`<path d="M0 126h16v-16h16V94h16V78h32v16h16v16h16v16h32v-16h16V94h16V78h16V62h32v16h16v16h16v16h16v16h48v-16h16V94h16V78h32v16h16v16h16v16h64v40H0Z" fill="${colors.far}"/><path d="M0 152h32v-16h16v-16h16v-16h32v16h16v16h16v16h48v-16h16v-16h32v16h16v16h80v-16h16v-16h16v-16h32v16h16v16h16v16h48v16H0Z" fill="${colors.hill}"/>`;
    if(theme===1)out+=`<path d="M192 62h32v16h16v16h-16V83h-16v11h-16V78h-16V78h16Z" fill="#eef3e4"/>`;
    for(let i=0;i<30;i++){out+=tile(i*16,164,'grass');out+=tile(i*16,180);}
    if(mode==='map'){
      out+=`<path d="M18 157h70v-6h90v-7h100v-6h126" fill="none" stroke="#4a6657" stroke-width="6"/><path d="M18 156h70v-6h90v-7h100v-6h126" fill="none" stroke="#e4d4a2" stroke-width="4" stroke-dasharray="4 3"/>`;
      [[90,112],[106,112],[122,112],[226,84],[242,84],[258,84]].forEach(([x,y])=>out+=tile(x,y));
      [[106,90],[242,62],[180,112]].forEach(([x,y])=>out+=sprite('coin',x,y,1));
      out+=sprite('hero',39,128,2,theme,'class="scene-hero"');out+=sprite('slime',138,137,2,theme,'class="scene-minion"');out+=sprite('beetle',273,135,2,theme,'class="scene-beetle"');out+=castle(374,84,theme);out+=sprite('boss',389,118,2,theme);
      out+=`<g fill="${colors.bush}"><path d="M5 164v-8h8v-8h16v8h16v8zm181 0v-8h8v-8h16v8h16v8zm141 0v-8h8v-8h16v8h16v8z"/></g>`;
    }else{
      const hit=feedback==='correct',hurt=feedback==='wrong',boss=mode==='boss';
      [[25,76],[41,76],[406,76],[422,76]].forEach(([x,y])=>out+=tile(x,y));
      out+=sprite('hero',65,110,3,theme,`class="battle-hero ${hit?'attacking':''} ${hurt?'hurt':''}"`);
      if(boss){out+=castle(322,84,theme);out+=sprite('boss',333,72,4,theme,`class="battle-enemy ${cleared>=3?'defeated':''} ${hit?'enemy-hit':''}"`);}else{for(let i=0;i<3;i++)out+=sprite(i===1?'beetle':'slime',240+i*60,132,2,theme,`class="battle-enemy ${i<cleared?'defeated':''} ${hit&&i===cleared-1?'enemy-hit':''}"`);}
      if(hit)out+=`<g class="spell"><path d="M140 126h16v-5h12v5h7v8h-7v5h-12v-5h-16Z" fill="#fff1a1"/><path d="M143 130h20" stroke="#e9a148" stroke-width="3"/></g><text x="${boss?330:225+(cleared-1)*60}" y="90" class="damage-text" fill="#fff6c9" font-size="13">${boss?'−1 HP':'KO!'}</text>`;
      if(hurt)out+=`<text x="69" y="93" class="damage-text" fill="#fff6c9" font-size="12">再试一次</text>`;
    }
    return out+'</svg>';
  }
  return {sprite,icon,landscape};
})();
if(typeof module!=='undefined')module.exports=Pixel;
