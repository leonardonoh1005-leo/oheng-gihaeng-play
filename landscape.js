// A small pixel-art stage. The terrain is cached so only fighters and motes move.
(() => {
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d');
  const terrain = document.getElementById('terrain');
  const bg = document.createElement('canvas');
  const art = bg.getContext('2d');
  let width = 640, stage = 0, vines = false, motion = null, frame = 0;
  let vineHit=null, elementTrace=null, elementLink=null, tripleImpact=null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ground = 116;
  function random(seed) {
    return () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  }
  function rect(c,x,y,w,h,color) { c.fillStyle=color; c.fillRect(Math.round(x),Math.round(y),w,h); }
  function poly(c,points,color) {
    c.fillStyle=color; c.beginPath();
    points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.closePath(); c.fill();
  }
  function line(c,x,y,ex,ey,color,thick=1) {
    c.strokeStyle=color; c.lineWidth=thick; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke();
  }
  function bamboo(x,base,h,color,flip) {
    const top=x+flip*h*.13;
    line(art,x,base,top,base-h,color,2);
    for(let j=1;j<=6;j++){
      const y=base-j*h/7, bx=x+flip*j*h*.13/7, dir=j%2?1:-1;
      rect(art,bx-1,y,3,1,'#98aa83');
      const tip=bx+dir*(6+j);
      line(art,bx,y,tip,y-7,color);
      for(let k=0;k<3;k++)poly(art,[[tip-dir*k*3,y-7+k],[tip+dir*(6-k*2),y-14+k*3],[tip+dir*(2-k*2),y-7+k]],color);
    }
  }
  function stiltHouse(c,x,y,market){
    rect(c,x-12,y-14,25,12,'#71695b');
    rect(c,x-11,y-2,3,7,'#484c47');rect(c,x+8,y-2,3,7,'#484c47');
    poly(c,[[x-18,y-14],[x-10,y-17],[x-2,y-24],[x+4,y-22],[x+10,y-17],[x+18,y-14]],market?'#79584d':'#415a5e');
    rect(c,x-8,y-10,5,5,'#e8bd79');rect(c,x+2,y-11,6,9,'#484f4a');
    if(market){rect(c,x+12,y-13,2,4,'#756246');rect(c,x+10,y-10,6,6,'#e69654');}
  }
  function timberPier(c,x,y,width,depth){
    rect(c,x,y,width,depth,'#786d5c');
    for(let i=0;i<width;i+=14){
      line(c,x+i,y+1,x+i-3,y+depth-1,'#514f47');
      rect(c,x+i+3,y+3,2,1,'#bca483');
    }
    rect(c,x,y+depth-2,width,3,'#4b4b41');
  }
  function background(){
    const width = terrain.width;
    bg.width=width; bg.height=160;
    const rng=random(532+stage);
    const skies=['#b6d1ba','#dec3a0','#b2ca94','#96b4c4','#c78066','#a1b9b5','#a6bdb9','#d3b293','#8da7ac','#6e929e'];
    rect(art,0,0,width,160,skies[stage]);
    art.fillStyle=['#f9dfa1','#f8d19b','#eff2bb','#e3f2e6','#ffc26f','#dce9cd','#e9dfc1','#ffe1b1','#e0e8d9','#c0d9d7'][stage];art.beginPath();art.arc(width*.65,27,12,0,Math.PI*2);art.fill();
    for(let j=0;j<25;j++) rect(art,rng()*width,rng()*72,12+rng()*40,1,stage?'#ead4ae':'#cbd9be');
    const pal=stage?['#b3ae9b','#929b90','#677e73']:['#9bb8a8','#7ea399','#5b8780'];
    for(let layer=0;layer<3;layer++){
      const points=[[-8,114]];
      for(let x=-8;x<width+8;x+=2){
        const y=34+layer*17+Math.sin(x/(32+layer*5)+layer*3)*13+Math.sin(x/15+layer)*7+Math.sin(x/6)*2;
        points.push([x,Math.round(y+rng()*2)]);
      }
      points.push([width+8,114]);poly(art,points,pal[layer]);
      for(let j=0;j<11;j++)rect(art,rng()*width,45+layer*18+rng()*12,10+rng()*43,1,stage?'#bcbda4':'#adc6ae');
    }
    // Roof and timber posts above the far bank.
    const gate=Math.round(width*.59);
    rect(art,gate-10,72,3,17,'#556e61');rect(art,gate+8,71,3,18,'#556e61');
    poly(art,[[gate-18,70],[gate-12,70],[gate-4,66],[gate,61],[gate+4,66],[gate+12,70],[gate+18,69],[gate+14,73],[gate-14,73]],'#3e655e');
    rect(art,gate-12,73,24,2,'#9e946c');
    if(stage===4){
      rect(art,gate-19,80,39,10,'#615b50');
      for(const x of [gate-16,gate+16]){
        rect(art,x-2,70,4,10,'#51473c');
        rect(art,x-4,68,8,3,'#493f39');
      }
    }
    rect(art,0,91,width,18,stage?'#81978b':'#83aca1');
    for(let j=0;j<width*.4;j++)rect(art,rng()*width,92+rng()*16,2+rng()*9,1,'#b4c6aa');
    poly(art,[[0,103],[width*.22,96],[width*.41,109],[width*.68,102],[width,98],[width,160],[0,160]],stage?'#78846d':'#718d70');
    for(let i=0;i<width/10;i++){const x=rng()*width; if(x<width*.21||x>width*.81)bamboo(x,105+rng()*10,25+rng()*54,'#547968',rng()<.5?-1:1);}
    poly(art,[[0,125],[width*.21,114],[width*.38,112],[width*.67,112],[width,119],[width,139],[width*.61,127],[width*.31,130],[0,143]],stage?'#c0a785':'#baa984');
    for(let j=0;j<width*.85;j++)rect(art,rng()*width,121+rng()*38,1+rng()*5,1,rng()<.5?'#83906e':'#9ca185');
    for(const edge of [0,width]){
      for(let i=0;i<8;i++)bamboo(edge+(edge?-1:1)*rng()*width*.075,138+rng()*24,70+rng()*90,'#2f584f',edge?-1:1);
    }
    for(let i=0;i<width/5;i++){const x=rng()*width,y=145+rng()*16;line(art,x,y,x-2,y-3-rng()*4,'#496b55');}
    if(stage>=5){
      // Houses stand on piles along the flooded bank; the fighters stand on the pier.
      for(let x=28;x<width;x+=64)stiltHouse(art,x,85,stage===7);
      for(let i=0;i<16;i++)rect(art,rng()*width,87+rng()*14,15+rng()*40,1,'#c4d1c4');
      timberPier(art,0,106,width,25);
    }
    paintTerrain();
  }

  // The path meets the fighters' feet even as the command deck changes shape.
  function paintTerrain(){
    const c=terrain.getContext('2d');
    const stageBox=terrain.getBoundingClientRect(), sceneBox=canvas.getBoundingClientRect();
    if(!sceneBox.height || !stageBox.height)return;
    const horizon=Math.round((sceneBox.top-stageBox.top)*160/sceneBox.height)+91;
    c.imageSmoothingEnabled=false;
    // Extend the sky above the horizon without stretching the sun and peaks.
    c.drawImage(bg,0,0,bg.width,1,0,0,terrain.width,Math.max(0,horizon-91));
    c.drawImage(bg,0,0,bg.width,91,0,horizon-91,terrain.width,91);
    c.drawImage(bg,0,91,bg.width,69,0,horizon,terrain.width,69);
    const start=horizon+69, depth=terrain.height-start;
    if(depth<=0)return;
    const shade=c.createLinearGradient(0,start,0,terrain.height);
    shade.addColorStop(0,stage?'#78846d':'#718d70');
    shade.addColorStop(1,'#254c40');
    rect(c,0,start,terrain.width,depth,shade);
    const rng=random(840+stage);
    for(let i=0;i<terrain.width*depth/70;i++){
      const x=rng()*terrain.width,y=start+rng()*depth;
      line(c,x,y,x+2,y-2-rng()*3,rng()<.5?'#52765a':'#688467');
    }

  }
  let equipment={}, partyHp={};
  let arrivalFrame=0;
  let markedTarget=null, selectedActor=null, combatPopup=null, enemyPopup=null;
  let partyJobs={};
  const outfits={
    warrior:{coat:'#b93e32',shade:'#672e35',height:38},
    mystic:{coat:'#68539a',shade:'#3f345f',height:40},
    archer:{coat:'#247789',shade:'#224959',height:40},
    warden:{coat:'#fff0ce',shade:'#639b87',height:34},
    sorin:{coat:'#619ab4',shade:'#284f69',height:36},
    dam:{coat:'#d0a364',shade:'#755238',height:36},
    jin:{coat:'#92a3aa',shade:'#465863',height:36},
    tideMedic:{coat:'#dbf4e8',shade:'#4da59f',height:37},
    waveGuard:{coat:'#277188',shade:'#1c445d',height:37},
    stoneGuard:{coat:'#cf9243',shade:'#825531',height:41},
    earthWarden:{coat:'#8e9270',shade:'#4e5a45',height:37},
    ironDuelist:{coat:'#a5bac4',shade:'#4f6176',height:38},
    moonBlade:{coat:'#7563a4',shade:'#443854',height:38}
  };
  function fighter(ctx,x,y,id,job,weapon,pose,time=0){
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle='#516c5bbb';ctx.beginPath();ctx.ellipse(0,1,11,2,0,0,Math.PI*2);ctx.fill();
    const yeon=id==='yeon', outfit=outfits[job] ?? outfits[id];
    const coat=outfit?.coat ?? (yeon?'#587653':'#a94936'), shade=outfit?.shade ?? (yeon?'#365447':'#633d34');
    const stride=pose?.stride ?? 0, reach=pose?.reach ?? 0;
    ctx.translate(0,-Math.abs(stride)*.6-(pose?.jump ?? 0)+(pose?.brace ?? 0)*2);
    rect(ctx,-6-stride,-7,4,8,'#263c36');rect(ctx,2+stride,-7,4,8,'#263c36');
    ctx.rotate(reach*.12+(pose?.lean ?? 0));
    if(job==='archer'){
      for(const dx of [-3,0,3]){
        line(ctx,-5+dx,-14,-11+dx,-31,'#ddbd86');
        rect(ctx,-12+dx,-32,2,4,'#c1eee6');
      }
      poly(ctx,[[-12,-24],[-5,-26],[0,-10],[-6,-7]],'#6c4737');
      line(ctx,-12,-23,-5,-25,'#e4b769',2);
    }
    poly(ctx,[[-5,-22],[3,-22],[8,-6],[2,-4],[-1,-10],[-5,-5],[-9,-6]],shade);
    poly(ctx,[[-4,-22],[2,-22],[5,-15],[3,-11],[-7,-7]],coat);
    line(ctx,-3,-21,2,-15,'#e6d6a6',2);rect(ctx,-5,-14,10,2,'#cfaf78');
    switch(job){
      case 'warrior':
        poly(ctx,[[-6,-23],[4,-23],[8,-17],[4,-11],[-6,-12]],'#763d38');
        for(const row of [-20,-17,-14])rect(ctx,-4,row,8,1,'#e5ad64');
        poly(ctx,[[-11,-19],[-8,-24],[-4,-24],[-2,-20],[-5,-17]],'#efb85d');
        poly(ctx,[[3,-23],[7,-23],[10,-19],[5,-18]],'#cd8b4f');
        rect(ctx,-5,-10,10,3,coat);
        break;
      case 'mystic':
        poly(ctx,[[-5,-19],[3,-18],[11,-3],[2,-2],[-2,-5],[-12,-3]],shade);
        poly(ctx,[[-3,-22],[1,-22],[5,-14],[8,-4],[-5,-5]],coat);
        line(ctx,-3,-21,2,-16,'#ffc36a',2);
        line(ctx,2,-16,-3,-5,'#ffc36a',2);
        break;
      case 'archer':
        line(ctx,-6,-22,3,-12,'#deb975',2);
        rect(ctx,-6,-13,11,2,'#403a31');
        break;
      case 'tideMedic':
        // Long white sleeves and the twin streamers of a river physician.
        poly(ctx,[[-7,-24],[3,-23],[4,-13],[10,-3],[2,-4],[-2,-2],[-13,-3],[-8,-14]],coat);
        line(ctx,-4,-21,2,-16,'#359693',2);line(ctx,2,-16,-5,-4,'#359693',2);
        poly(ctx,[[-8,-23],[-5,-20],[-12,-8],[-16,-6],[-12,-15]],'#81d9cb');
        break;
      case 'waveGuard':
        poly(ctx,[[-13,-24],[-6,-28],[3,-25],[6,-20],[-3,-18],[-11,-15]],'#255476');
        for(let row=0;row<3;row++)line(ctx,-10+row,-22+row*3,-3+row,-20+row*3,'#7fcddd',2);
        poly(ctx,[[-7,-15],[-3,-14],[-6,-4],[-14,-7]],shade);
        break;
      case 'stoneGuard':
        for(const side of [-1,1]){
          ctx.save();ctx.scale(side,1);
          poly(ctx,[[4,-26],[12,-26],[15,-20],[13,-15],[5,-17]],'#724634');
          rect(ctx,5,-25,7,3,'#e9ae5c');rect(ctx,8,-19,6,2,'#aa7041');
          poly(ctx,[[4,-13],[9,-14],[12,-4],[5,-3]],coat);
          ctx.restore();
        }
        break;
      case 'earthWarden':
        // Unfurl a rectangular talisman banner above the travel cloak.
        line(ctx,-9,-5,-13,-37,'#5a442d',2);
        poly(ctx,[[-13,-36],[-4,-36],[-4,-25],[-7,-27],[-10,-24]],'#ece1a1');
        line(ctx,-11,-33,-7,-29,'#506749',2);
        poly(ctx,[[-7,-23],[2,-23],[4,-13],[-9,-4],[-13,-7]],'#617955');
        line(ctx,-8,-15,-10,-7,'#c9bb71',2);
        break;
      case 'ironDuelist':
        poly(ctx,[[-11,-23],[-7,-27],[3,-25],[7,-19],[3,-12],[-6,-12]],'#415367');
        for(const row of [-22,-18,-14])line(ctx,-8,row,3,row+2,'#c1d5dc',2);
        rect(ctx,-7,-11,12,3,'#b75e42');rect(ctx,-9,-10,4,7,'#8198a2');
        break;
      case 'moonBlade':
        poly(ctx,[[-6,-24],[2,-22],[-1,-14],[-11,-4],[-16,-3],[-12,-12]],'#392f52');
        poly(ctx,[[-8,-22],[-2,-21],[-6,-13],[-15,-7],[-11,-17]],coat);
        line(ctx,-13,-8,-7,-13,'#cba6e5',2);
        rect(ctx,-5,-14,10,2,'#d6b7f2');
        break;
      case 'warden':
        poly(ctx,[[-6,-21],[4,-21],[9,-5],[3,-3],[-9,-5]],coat);
        line(ctx,2,-21,-4,-6,shade,3);
        line(ctx,-5,-21,3,-11,'#a97a46',1);
        rect(ctx,0,-13,8,7,'#976136');rect(ctx,0,-13,8,2,'#d9a764');
        rect(ctx,3,-11,2,2,'#f8dd9c');
        break;
    }
    rect(ctx,-3,-30,7,8,'#dfb189');rect(ctx,3,-26,2,2,'#d2a27a');
    rect(ctx,-4,-32,9,4,'#263d37');rect(ctx,-5,-30,3,9,'#273c36');
    if(job==='warrior'){
      poly(ctx,[[-6,-28],[-5,-33],[1,-35],[6,-32],[7,-29]],'#613e42');
      rect(ctx,-6,-30,13,2,'#edb255');
      poly(ctx,[[-2,-34],[-5,-38],[-10,-38],[-7,-35],[-8,-32]],coat);
    }else if(job==='mystic'){
      rect(ctx,-3,-38,5,6,'#322f41');rect(ctx,-4,-35,8,2,'#ffc36a');
      poly(ctx,[[0,-34],[2,-40],[4,-37],[3,-34]],'#ffa958');
      poly(ctx,[[-5,-31],[-6,-23],[-10,-19],[-7,-30]],coat);
    }else if(job==='archer'){
      poly(ctx,[[-10,-29],[-5,-35],[2,-34],[8,-30],[4,-28]],shade);
      poly(ctx,[[-4,-32],[-13,-40],[-11,-33],[-7,-31]],'#c1eee6');
      line(ctx,-8,-29,8,-30,coat,2);
    }else if(job==='warden'){
      poly(ctx,[[-6,-28],[-6,-32],[-2,-34],[4,-33],[6,-30],[2,-29],[-3,-30]],coat);
      rect(ctx,-6,-30,3,10,shade);rect(ctx,-7,-22,3,4,coat);
    }else if(job==='tideMedic'){
      poly(ctx,[[-7,-28],[-5,-36],[2,-37],[6,-32],[3,-30],[-4,-31],[-5,-21],[-9,-18]],coat);
      rect(ctx,-6,-33,11,2,'#54b5a7');
    }else if(job==='earthWarden'){
      poly(ctx,[[-10,-29],[-5,-35],[2,-36],[9,-30],[5,-28]],'#918859');
      rect(ctx,-9,-30,17,2,'#dcc784');
    }else if(job==='waveGuard'){
      poly(ctx,[[-7,-27],[-7,-33],[-2,-36],[4,-34],[6,-29]],shade);
      poly(ctx,[[-5,-30],[-12,-38],[-10,-30],[-6,-26]],'#7fd6df');
      line(ctx,-2,-34,5,-31,'#b3e7e3',2);
    }else if(job==='stoneGuard'){
      poly(ctx,[[-8,-28],[-7,-36],[0,-38],[7,-34],[8,-28]],'#785133');
      for(const dx of [-7,5])poly(ctx,[[dx,-33],[dx-2,-41],[dx+2,-40],[dx+4,-34]],'#f9cc81');
      rect(ctx,-8,-31,16,3,'#c68b45');
    }else if(job==='ironDuelist'){
      poly(ctx,[[-6,-28],[-5,-35],[0,-38],[5,-34],[7,-29]],'#627b90');
      rect(ctx,-6,-32,12,2,'#dfeced');rect(ctx,-8,-30,4,6,'#455668');
    }else if(job==='moonBlade'){
      poly(ctx,[[-10,-29],[-4,-36],[2,-38],[8,-32],[10,-30]],shade);
      line(ctx,-9,-29,9,-30,'#dec7ff',2);
      poly(ctx,[[-5,-24],[-8,-17],[-13,-12],[-10,-22]],coat);
    }else if(id==='sorin'){
      poly(ctx,[[-8,-29],[-5,-35],[1,-36],[6,-31],[5,-29]],'#568ba2');
      line(ctx,-7,-30,5,-31,'#d1eded',2);line(ctx,-6,-29,-10,-21,'#79b5cb',2);
    }else if(id==='dam'){
      poly(ctx,[[-7,-28],[-7,-32],[-3,-36],[3,-35],[7,-30],[6,-28]],'#8d704d');
      rect(ctx,-7,-30,14,2,'#d7b579');
    }else if(yeon){
      poly(ctx,[[-10,-29],[-2,-36],[2,-35],[10,-29],[8,-28],[-8,-28]],'#ad905f');
    }else{
      rect(ctx,-2,-35,4,4,'#233b32');rect(ctx,-4,-30,8,2,'#b7513d');
    }
    const armor=weapon.wornArmor || (weapon.kind==='armor'?weapon:null);
    if(armor){
      const ornate=armor.grade!=='일반';
      poly(ctx,[[-8,-22],[5,-22],[8,-18],[4,-12],[5,-7],[-6,-8],[-6,-16],[-10,-18]],ornate?'#b17c38':'#846444');
      for(const row of [-19,-16,-12])rect(ctx,-5,row,10,2,ornate?'#f6d78c':'#c09a64');
    }
    const rare=weapon.grade==='희귀' || weapon.grade==='영웅', bow=weapon.kind==='bow';
    ctx.save();
    if(rare){
      const glow={bow:'#8ffad4',spear:'#ffd08b',sword:'#d3e7ff',shield:'#90ecff',armor:'#ffe28c'};
      ctx.shadowColor=weapon.grade==='영웅'?'#ffa9fc':glow[weapon.kind];
      ctx.shadowBlur=2.5+Math.sin(time)*.9;
    }
    if(bow){
      const pull=pose?.pull ?? 0, hand=8-11*pull;
      const limb=rare?'#19806d':'#634c36', string=rare?'#c9ffed':'#e9d8ae';
      line(ctx,9,-25,13,-18,limb,2);line(ctx,13,-18,11,-11,limb,2);line(ctx,11,-11,7,-5,limb,2);
      line(ctx,9,-25,hand,-16,string);line(ctx,hand,-16,7,-5,string);
      if(rare){
        // Jade leaf tips and a gold grip read even when the glow is still.
        poly(ctx,[[9,-24],[5,-28],[5,-31],[10,-29],[11,-25]],'#64dfac');
        poly(ctx,[[8,-7],[9,-3],[5,0],[5,-4]],'#64dfac');
        rect(ctx,11,-19,3,4,'#efd18b');
      }
      ctx.restore();
      if(pull>0){
        line(ctx,hand,-16,hand+16,-16,'#e9d8ae',2);
        line(ctx,-3,-20,hand,-16,shade,3);rect(ctx,hand-1,-17,3,3,'#edbd8e');
      }
    }else if(weapon.kind==='spear'){
      ctx.translate(6+4*reach,-17);ctx.rotate(reach*.7);ctx.translate(-6,17);
      line(ctx,-8,-4,19,-32,rare?'#934a30':'#70543d',2);
      poly(ctx,[[16,-31],[24,-37],[20,-28],[17,-26]],rare?'#ffe39c':'#e6e5c7');
      poly(ctx,[[16,-29],[11,-29],[9,-23],[15,-26]],rare?'#fb893e':'#c04d31');
      if(rare){
        poly(ctx,[[16,-28],[15,-35],[18,-33],[20,-36],[19,-30]],'#ffc05b');
        rect(ctx,13,-28,3,3,'#ffe39c');
      }
      ctx.restore();
    }else{
      if(weapon.kind==='shield'){
        ctx.translate(3*reach+(pose?.extend ?? 0),-(pose?.raise ?? 0));
        poly(ctx,[[5,-23],[13,-25],[20,-22],[18,-12],[12,-7],[6,-12]],rare?'#357f97':'#3f6477');
        poly(ctx,[[8,-21],[13,-23],[17,-21],[15,-13],[12,-10],[9,-14]],rare?'#90ecff':'#83b8c3');
        line(ctx,12,-20,12,-12,'#e4f3dc',1);
      }else if(weapon.kind==='sword'){
        ctx.translate(7+3*reach+(pose?.extend ?? 0),-15-(pose?.raise ?? 0));ctx.rotate(pose?.bladeAngle ?? reach*.85);
        line(ctx,-2,4,2,-2,'#5e4a39',2);
        poly(ctx,[[0,-3],[13,-21],[14,-15],[4,-1]],rare?'#d0f3ff':'#b1bfc6');
        line(ctx,-2,-4,5,0,rare?'#ffdf83':'#a8895e',2);
      }
      ctx.restore();
    }
    const fist=7+(pose?.counter?14*reach:0)+(pose?.extend ?? 0);
    const handY=-15-(pose?.raise ?? 0);
    if(job==='mystic'){
      poly(ctx,[[0,-21],[fist,-2+handY],[fist+1,handY+5],[1,-14]],coat);
      line(ctx,fist,handY-1,fist+1,handY+4,'#ffc36a',2);
    }else if(job==='tideMedic'){
      poly(ctx,[[-3,-21],[fist+1,handY-3],[fist-1,handY+4],[fist-6,handY+7],[-4,-16]],coat);
      line(ctx,fist-5,handY+5,fist,handY+1,'#54b5a7',2);
    }else{
      line(ctx,1,-20,fist,handY,coat,3);
    }
    rect(ctx,fist-1,handY-2,3,3,'#edbd8e');
    if(pose?.brace>0){
      ctx.save();ctx.globalAlpha=pose.brace;ctx.strokeStyle='#e6ecbb';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(0,-16,15,-1.05,1.05);ctx.stroke();ctx.restore();
    }
    if(pose?.counter && reach>.1)rect(ctx,fist+1,-18,5,5,'#f6d77d');
    ctx.restore();
  }
  // Both effects travel outward from the weapon contact along the same stems.
  const vineBranches=[
    [[-15,-16],[-10,-19],[0,-19],[10,-16],[13,-12],[9,-9],[2,-8],[-9,-10],[-13,-8],[-14,-4],[-9,-3]],
    [[-15,-16],[-8,-12],[1,-13],[10,-19],[11,-22],[7,-25],[2,-24]],
    [[-12,-14],[-10,-9],[-4,-5],[6,-4],[13,-6],[16,-9],[15,-12]]
  ];
  const vineLeaves=[[0,-19,1,-1],[9,-9,1,1],[-14,-4,-1,-1],[7,-25,1,-1],[6,-4,1,1]];
  function traceStem(points,fraction,color,thickness){
    const end=fraction*(points.length-1);
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for(let i=1;i<points.length && i-1<end;i++){
      const part=Math.min(1,end-i+1);
      const [x,y]=points[i-1], [nextX,nextY]=points[i];
      ctx.lineTo(x+(nextX-x)*part,y+(nextY-y)*part);
    }
    ctx.strokeStyle=color;
    ctx.lineWidth=thickness;
    ctx.stroke();
  }
  function drawVines(now){
    const age=vineHit?now-vineHit.start:0;
    const burning=vineHit?.kind==='ignite';
    const spread=burning?(reduced.matches?1:ease(progress(age,0,430))):0;
    const growth=vineHit?.kind==='bind' && !reduced.matches?ease(progress(age,0,340)):1;
    ctx.save();
    const girth=[.85,1.17,.95,1,1.3,.85,1,.8,1,1][stage];
    ctx.scale(girth,stage===0?.83:1);
    ctx.lineJoin='round';
    ctx.lineCap='round';
    if(burning && !reduced.matches)ctx.globalAlpha=1-progress(age,490,740);
    for(const branch of vineBranches){
      traceStem(branch,growth,'#25492f',4.6);
      traceStem(branch,growth,'#95d06a',2);
    }
    if(growth>.55){
      for(const [x,y,dx,dy] of vineLeaves){
        poly(ctx,[[x,y],[x+dx,y+dy*4],[x+dx*6,y+dy*5],[x+dx*5,y+dy]],'#497642');
        line(ctx,x,y,x+dx*5,y+dy*4,'#c2ec83',1.5);
      }
    }
    if(burning){
      for(const branch of vineBranches){
        traceStem(branch,spread,'#c94623',5);
        traceStem(branch,spread,'#ffca51',2);
        for(let i=0;i<branch.length;i+=2){
          const local=spread-i/(branch.length-1);
          if(local<=0)continue;
          const [x,y]=branch[i];
          const height=Math.min(1,local*5)*(7+3*Math.sin(i+(reduced.matches?0:age/72)));
          poly(ctx,[[x-3,y],[x-4,y-height*.54],[x-1,y-height*.4],[x+1,y-height],[x+3,y-height*.34],[x+2,y+1]],'#ff872d');
          line(ctx,x,y,x+1,y-height*.48,'#fff0a0',2);
        }
      }
    }
    ctx.restore();
  }
  function beast(x,y,t,pose,now){
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle='#526456aa';ctx.beginPath();ctx.ellipse(0,2,[13,19,16,20,25,13,19,12,19,26][stage],3,0,0,Math.PI*2);ctx.fill();
    ctx.translate(0,-(pose?.lift ?? 0));ctx.rotate(-(pose?.reach ?? 0)*.18);
    if(stage===5){
      for(const x of [-5,4])line(ctx,x,-13,x-2,1,'#705f4a',2);
      poly(ctx,[[-9,-22],[10,-24],[17,-29],[9,-16],[-4,-12],[-12,-16]],'#9ea694');
      line(ctx,-9,-17,-13,-30,'#d5d8be',4);
      poly(ctx,[[-15,-33],[-9,-32],[-9,-28],[-24,-29]],'#dcc395');
      rect(ctx,-15,-32,2,1,'#293b39');
    }else if(stage===6){
      for(const dir of [-1,1]){
        for(const y of [-9,-6,-3])line(ctx,dir*9,y,dir*(21+y/3),y+4,'#745647',2);
        line(ctx,dir*9,-10,dir*20,-18,'#9d7155',3);
        poly(ctx,[[dir*16,-18],[dir*18,-26],[dir*20,-21],[dir*25,-25],[dir*23,-17]],'#c38c65');
      }
      poly(ctx,[[-15,-10],[-10,-20],[6,-22],[15,-13],[11,-6],[-8,-5]],'#ae8968');
      rect(ctx,-10,-20,3,2,'#f4d897');
    }else if(stage===7){
      const y=Math.round(Math.sin(t)*2);
      ctx.translate(0,y);line(ctx,0,-27,2,-33,'#b29865',2);
      poly(ctx,[[-7,-28],[6,-28],[13,-21],[11,-12],[5,-7],[-7,-8],[-12,-15],[-13,-21]],'#ce754d');
      rect(ctx,-7,-25,13,15,'#f4ba66');rect(ctx,-6,-20,3,3,'#624237');rect(ctx,2,-20,3,3,'#624237');
      for(const x of [-4,3])line(ctx,x,-8,x+2,-2,'#d79156',2);
    }else if(stage===8){
      poly(ctx,[[12,-15],[24,-24],[22,-14],[25,-9],[13,-11]],'#9b826c');
      poly(ctx,[[-19,-14],[-9,-23],[7,-23],[16,-15],[10,-8],[-5,-7]],'#b78c67');
      poly(ctx,[[-6,-22],[-1,-29],[8,-24],[11,-21]],'#796d61');
      for(const x of [-5,1,7])line(ctx,x,-19,x+2,-15,'#f2cf96',2);
      rect(ctx,-13,-17,3,2,'#2c4244');
    }else if(stage===1){
      const rock=(x,y,s)=>{poly(ctx,[[x-s,y-3],[x-s+3,y-s],[x+3,y-s-2],[x+s,y-3],[x+s-2,y+3],[x-3,y+5]],'#635f50');poly(ctx,[[x-s+2,y-4],[x-s+4,y-s+1],[x+2,y-s],[x+4,y-5],[x-3,y]],'#9e9879');};
      rock(-8,-3,5);rock(8,-2,6);rock(0,-15,14);rock(-13-8*(pose?.reach ?? 0),-13,8);rock(14,-14,8);rock(-2,-29,8);rect(ctx,-8,-33,3,2,'#ffe29b');rect(ctx,-3,-33,2,2,'#ffe29b');
    }else if(stage===2){
      for(const x of [-7,6])line(ctx,x,-14,x-2,0,'#514933',3);
      poly(ctx,[[-16,-23],[-10,-29],[-5,-19],[9,-20],[15,-16],[10,-10],[-7,-11],[-11,-20]],'#777d48');
      poly(ctx,[[-20,-23],[-17,-28],[-10,-29],[-8,-24],[-16,-21]],'#aa9964');
      for(const x of [-15,-9]){
        line(ctx,x,-27,x-3,-37,'#674f32',2);line(ctx,x-2,-33,x-7,-35,'#674f32',2);
        poly(ctx,[[x-4,-34],[x-8,-41],[x-3,-39]],'#54834b');
      }
      rect(ctx,-16,-26,2,2,'#ffdb83');
    }else if(stage===3 || stage===9){
      if(stage===9){
        ctx.scale(1.24,1.14);
        poly(ctx,[[-17,-32],[-21,-41],[-14,-38],[-11,-43],[-8,-37],[-4,-40],[-5,-31]],'#e6c480');
        line(ctx,-16,-27,-26,-23,'#e7d3a1',2);
        for(const [x,y] of [[2,-7],[9,-5],[17,-8]])poly(ctx,[[x-2,y],[x+2,y-10],[x+5,y-1]],'#b4d4be');
      }
      const sway=2*Math.sin(t);
      ctx.lineJoin='round';
      for(const [color,thick] of [['#305b63',10],['#6ca5a2',6]]){
        ctx.beginPath();ctx.moveTo(23,-12+sway);ctx.bezierCurveTo(16,0,6,-1,0,-6);
        ctx.bezierCurveTo(-14,-15,4,-24,-10,-30);ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke();
      }
      poly(ctx,[[-19,-29],[-13,-33],[-4,-33],[0,-38],[-1,-26],[-16,-25]],'#498c92');
      rect(ctx,-15,-30,3,2,'#ffdd8a');
    }else if(stage===4){
      for(const x of [-12,12]){rect(ctx,x,-14,6,15,'#733f34');rect(ctx,x-2,-3,8,4,'#553c35');}
      poly(ctx,[[-19,-23],[-12,-30],[7,-29],[21,-23],[18,-12],[5,-10],[-14,-13]],'#b85b38');
      for(const x of [-6,1,8])poly(ctx,[[x,-27],[x+4,-27],[x+1,-19]],'#533a34');
      poly(ctx,[[-27,-22],[-21,-32],[-21,-38],[-15,-34],[-9,-39],[-9,-32],[-5,-29],[-12,-17],[-23,-17]],'#e18a47');
      poly(ctx,[[-26,-20],[-21,-20],[-23,-14]],'#ffe6b1');
      rect(ctx,-22,-26,4,2,'#fff095');
      line(ctx,17,-20,26,-27,'#9b4d34',4);
      poly(ctx,[[23,-25],[24,-33],[27,-31],[31,-40+Math.sin(t)*2],[30,-29],[27,-24]],'#ffc057');
    }else{
      poly(ctx,[[-10,-15],[-5,-21],[8,-20],[13,-15],[11,-6],[6,-5],[-3,-7],[-9,-6]],'#58483f');
      poly(ctx,[[-7,-17],[-1,-22],[9,-21],[11,-17],[3,-15]],'#947556');
      rect(ctx,-7,-8,3,9,'#463e37');rect(ctx,6,-7,3,8,'#463e37');
      poly(ctx,[[-15,-19],[-16,-27],[-10,-23],[-5,-25],[-4,-16],[-11,-12],[-19,-14]],'#715947');
      rect(ctx,-15,-20,2,2,'#f6d09c');line(ctx,10,-15,16,-23+Math.sin(t)*2,'#614e40',3);
    }
    if(vines || vineHit?.kind==='ignite')drawVines(now);
    ctx.restore();
  }
  function progress(time,start,end){
    return Math.max(0,Math.min(1,(time-start)/(end-start)));
  }
  function ease(p){return p*p*(3-2*p);}
  function memberX(id){
    if(Object.keys(partyHp).length===1)return width*.38;
    if('sorin' in partyHp){
      const positions={hero:.46,yeon:.21,sorin:.12,dam:.35,jin:.52};
      return width*(positions[id] ?? .46);
    }
    const heroX=width*.38;
    return id==='yeon'?Math.max(16,heroX-Math.max(29,width*.1)):heroX;
  }
  function memberDepth(id){
    if(!('sorin' in partyHp))return id==='yeon'?0:2;
    return id==='sorin' || id==='dam' || id==='jin'?-12:8;
  }
  function interceptionX(protectedActor,foeX){
    const home=memberX(protectedActor);
    return home+Math.min(34,(foeX-home)*.35);
  }
  function selectionRing(x,y){
    ctx.save();
    ctx.beginPath();ctx.ellipse(x,y+1,14,4,0,0,Math.PI*2);
    ctx.strokeStyle='#493921';ctx.lineWidth=3.5;ctx.stroke();
    ctx.strokeStyle='#ffdb73';ctx.lineWidth=1.8;ctx.stroke();
    poly(ctx,[[x,y+5],[x+4,y+10],[x-4,y+10]],'#493921');
    poly(ctx,[[x,y+6],[x+2,y+9],[x-2,y+9]],'#ffdb73');
    ctx.restore();
  }
  function targetMarker(headX,headY,offset=0){
    const x=headX+offset, y=headY-5;
    ctx.save();
    const half=window.gameLocale.isEnglish?17:12;
    rect(ctx,x-half,y-14,half*2,12,'#7d3028');
    poly(ctx,[[x-4,y-2],[x+4,y-2],[headX,y+2]],'#7d3028');
    ctx.font='bold 9px system-ui';ctx.textAlign='center';
    ctx.fillStyle='#fff2cb';ctx.fillText(window.gameLocale.t('표적'),x,y-5);
    ctx.restore();
  }
  const popupFont='bold 15px system-ui';
  function drawCombatPopup(x,headY,popup,now){
    const age=now-popup.start;
    const rise=reduced.matches?0:Math.round(5*ease(progress(age,0,450)));
    const y=headY-4-rise;
    ctx.save();
    ctx.font=popupFont;ctx.textAlign='center';ctx.lineJoin='round';
    ctx.lineWidth=3;ctx.strokeStyle='#48231f';
    for(const part of popup.parts){
      const center=x-popup.halfWidth+part.center;
      ctx.fillStyle=part.color;
      ctx.strokeText(part.text,center,y);ctx.fillText(part.text,center,y);
    }
    ctx.restore();
  }
  function interceptPose(time,home,contact,recoil,fallen){
    const leap=progress(time,.15,.88);
    const back=fallen?0:progress(time,1.58,2.45);
    return {
      x:home+(contact-home)*ease(leap)*(1-ease(back))-recoil,
      jump:12*Math.sin(Math.PI*leap)+4*Math.sin(Math.PI*back),
      stride:3*Math.sin(Math.PI*leap),
      brace:ease(progress(time,.55,.88))*(1-ease(progress(time,1.38,1.64)))
    };
  }
  // Time 1 is contact. The attacker recovers and returns before the next action.
  function attackPose(time,origin,foeX,kind){
    const ready=ease(progress(time,0,.42)), release=ease(progress(time,.47,1));
    const settle=1-ease(progress(time,1.35,2.15));
    switch(kind){
      case 'spring': {
        const rise=ready*settle;
        return {x:origin,jump:3*rise,raise:11*rise-6*release*settle,extend:7*release*settle,lean:-.09*rise};
      }
      case 'waterWall':
        return {x:origin+5*release*settle,stride:3*ready*settle,brace:ready*settle,
          raise:4*release*settle,extend:4*release*settle,lean:.17*release*settle};
      case 'stoneWall': {
        const stamp=ease(progress(time,.67,.98));
        return {x:origin,jump:6*ready*(1-stamp),brace:2*stamp*settle,stride:4*stamp*settle,
          raise:8*ready*(1-stamp)-3*stamp*settle,lean:-.12*stamp*settle};
      }
      case 'earthRing':
        return {x:origin-4*ready*settle,jump:-3*ready*settle,lean:.28*release*settle,
          raise:-8*release*settle,extend:6*release*settle};
      case 'silverArc': {
        const thrust=ease(progress(time,.66,.98)), withdraw=ease(progress(time,1.18,1.65));
        const forward=thrust*(1-ease(progress(time,1.6,2.3)));
        return {x:origin+Math.max(0,foeX-origin-27)*forward-4*ready*(1-thrust),depthBlend:forward,
          stride:4*forward,extend:9*thrust*(1-withdraw),raise:4*withdraw*settle,
          bladeAngle:(.86*thrust-1.8*withdraw)*settle,lean:.18*forward};
      }
      case 'moonCut': {
        const leap=progress(time,.18,1), back=ease(progress(time,1.28,2.25));
        const forward=ease(leap)*(1-back);
        return {x:origin+Math.max(0,foeX-origin-22)*forward,depthBlend:forward,
          jump:20*Math.sin(Math.PI*leap),stride:3*forward,lean:-.28*Math.sin(Math.PI*leap),
          raise:8*Math.sin(Math.PI*leap),bladeAngle:(-1.4*ready+3.25*release)*settle};
      }
    }
    if(kind==='healingFlow' || kind==='gatherQi'){
      const cast=ease(progress(time,0,.62))*(1-ease(progress(time,1.12,1.8)));
      return kind==='healingFlow'
        ?{x:origin,reach:.55*cast,raise:6*cast,extend:5*cast}
        :{x:origin,jump:3*cast,raise:11*cast,extend:-5*cast};
    }
    const rush=kind==='flameRush', piercing=kind==='pierce';
    const advance=rush?ease(progress(time,.36,.97)):ease(progress(time,0,.73));
    const retreat=ease(progress(time,1.22,2.45));
    const reach=ease(progress(time,.72,1))*(1-ease(progress(time,1.08,1.5)));
    const distance=foeX-origin;
    const enemy=kind==='enemy', bow=kind==='bow' || piercing;
    const standOff=enemy?(stage?32:23):kind==='counter'?37:42;
    const travel=bow?Math.min(18,distance*.15):Math.max(0,distance-standOff);
    const shift=travel*advance*(1-retreat)+(bow?0:5)*reach;
    const drawStrength=bow?ease(progress(time,.12,.70))*(1-progress(time,.70,.73)):0;
    const windup=rush?5*Math.sin(Math.PI*progress(time,0,.48)):0;
    const stride=3*(Math.sin(advance*Math.PI*2)-Math.sin(retreat*Math.PI*2));
    return {
      x:enemy?foeX-shift:origin+shift-windup, reach:rush?reach*1.35:reach, stride, counter:kind==='counter',
      jump:rush?5*Math.sin(advance*Math.PI):0,
      lift:(stage?4:10)*Math.sin(advance*Math.PI)+Math.abs(stride),
      pull:drawStrength*(piercing?1.55:1)
    };
  }
  function piercingArrow(ctx,time,x,target,y){
    if(time<.7){
      const charge=progress(time,.08,.7);
      for(const side of [-1,1]){
        line(ctx,x+15,y+side*(11-7*charge),x+6,y+side*2,'#86cdff',2);
      }
      return;
    }
    if(time>1.5)return;
    const start=x+12;
    const tip=start+(target-start)*progress(time,.7,1)+Math.min(55,ctx.canvas.width-target-2)*ease(progress(time,1,1.35));
    const tail=Math.max(start-8,tip-48);
    ctx.globalAlpha=1-progress(time,1.26,1.5);
    poly(ctx,[[tail,y],[tip-9,y-4],[tip+2,y],[tip-9,y+4]],'#3782bd');
    line(ctx,tail+2,y,tip-2,y,'#dcfaff',2);
    for(const side of [-1,1])line(ctx,tip-10,y+side*5,tip+2,y,'#9deaff',2);
    if(time>=1){
      const spread=progress(time,1,1.4);
      for(const side of [-1,1])line(ctx,target+3,y+side*3,target+12+spread*8,y+side*(5+spread*9),'#e5fbff',2);
    }
  }
  function healingFlow(ctx,time,x,target,y){
    const flight=progress(time,.18,1);
    if(time<=1.14){
      // Trailing leaves follow the same arc, ending at the actual recipient.
      for(let i=4;i>=0;i--){
        const p=Math.max(0,flight-i*.066);
        const leafX=x+11+(target-x-11)*p;
        const leafY=y-6+6*p-13*Math.sin(p*Math.PI);
        poly(ctx,[[leafX-4,leafY+2],[leafX-1,leafY-2],[leafX+4,leafY-3],[leafX+1,leafY+1]],i?'#68cf89':'#daffad');
      }
    }
    if(time<1 || time>1.9)return;
    const bloom=progress(time,1,1.9);
    ctx.globalAlpha=1-bloom;
    ctx.strokeStyle='#9dffa8';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(target,y,9+8*bloom,13+7*bloom,0,0,Math.PI*2);ctx.stroke();
    for(const side of [-1,1]){
      const px=target+side*12, py=y-10*bloom;
      rect(ctx,px-3,py,7,2,'#c9ffab');rect(ctx,px,py-3,2,7,'#c9ffab');
    }
  }
  function healingStream(ctx,time,x,foot,target,targetFoot){
    const flight=ease(progress(time,.35,1));
    ctx.globalAlpha=1-progress(time,1.25,1.8);
    // Offset the origin even on self-heal so the stream loops back to its recipient.
    for(let i=8;i>=0;i--){
      const p=Math.max(0,flight-i*.045);
      const px=(x+8)*(1-p)+target*p, py=(foot-21)*(1-p)+(targetFoot-16)*p-19*Math.sin(Math.PI*p);
      rect(ctx,px-2,py-2,i===0?5:3,3,i%2?'#6ccdc5':'#defff7');
    }
    if(time>=1){
      const bloom=progress(time,1,1.65);
      for(const side of [-1,1]){
        const px=target+side*(7+5*bloom), py=targetFoot-12-8*bloom;
        rect(ctx,px-3,py,7,2,'#a8ffd6');rect(ctx,px,py-3,2,7,'#a8ffd6');
      }
    }
  }
  function waveBarrier(ctx,time,x,foot){
    const swell=ease(progress(time,.25,1)), r=6+17*swell;
    ctx.globalAlpha=swell*(1-progress(time,1.4,2));
    for(let i=0;i<3;i++){
      ctx.strokeStyle=['#187590','#57d5ec','#dbffff'][i];ctx.lineWidth=4-i;
      ctx.beginPath();ctx.ellipse(x+4,foot-15,r-i*2,r+1-i*2,0,-1.75,1.42);ctx.stroke();
    }
    for(let i=0;i<4;i++)rect(ctx,x+12+i*3,foot-30-6*Math.sin(i+time*3),2,3,'#b9f6fc');
  }
  function stoneRampart(ctx,time,x,foot){
    ctx.globalAlpha=1-progress(time,1.45,2);
    for(let i=0;i<3;i++){
      const rise=ease(progress(time,.58+i*.09,1+i*.06)), bx=x+8+i*6, h=(26-i*5)*rise;
      if(!rise)continue;
      poly(ctx,[[bx-4,foot],[bx-4,foot-h+3],[bx,foot-h-2],[bx+4,foot-h],[bx+4,foot]],'#895938');
      line(ctx,bx-3,foot-h+3,bx,foot-h,'#f9c57a',3);
      line(ctx,bx+1,foot-h+4,bx-1,foot-h+9,'#654736');
    }
    const dust=progress(time,.94,1.7);
    if(dust)for(let i=0;i<6;i++)rect(ctx,x-8+i*5+(i-2)*dust,foot-2-8*Math.sin(Math.PI*dust),3,2,'#ddbd8b');
  }
  function wardSeal(ctx,time,x,foot,target,targetFoot){
    const trace=ease(progress(time,.25,1)), end=x+(target-x)*trace;
    ctx.globalAlpha=1-progress(time,1.36,1.95);
    line(ctx,x,foot-2,end,foot+(targetFoot-foot)*trace-2,'#b8cd75',2);
    for(const [cx,cy] of [[x,foot],[end,foot+(targetFoot-foot)*trace]]){
      const r=13*trace;
      ctx.strokeStyle='#f6e39d';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(cx-r,cy);ctx.lineTo(cx,cy-r*.45);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r*.45);ctx.closePath();ctx.stroke();
      if(time>=.8)rect(ctx,cx-2,cy-6,4,6,'#d8e89b');
    }
  }
  function steelThrust(ctx,time,x,y,target){
    const thrust=ease(progress(time,.66,1)), fade=1-progress(time,1.02,1.34);
    if(thrust && fade){
      ctx.globalAlpha=fade;
      const tip=x+9+(target-x-9)*thrust;
      poly(ctx,[[x+5,y+2],[tip-5,y-4],[tip+5,y-1],[tip-5,y+2]],'#b0d9eb');
      line(ctx,x+8,y,tip+3,y-2,'#ffffff',2);
    }
    if(time>=1.12){
      ctx.globalAlpha=Math.sin(Math.PI*progress(time,1.12,1.94));
      line(ctx,x+5,y-9,x+17,y+4,'#def4ff',3);line(ctx,x+17,y-9,x+5,y+4,'#85c8e8',3);
    }
  }
  function fallingMoon(ctx,time,x,y,target){
    const sweep=progress(time,.58,1.08), fade=1-progress(time,1.12,1.68);
    if(!sweep || !fade)return;
    ctx.globalAlpha=fade;
    const cx=x+(target-x)*sweep, start=-2.8, end=start+3.6*sweep;
    ctx.beginPath();ctx.arc(cx,y-4,21,start,end);ctx.quadraticCurveTo(cx+4,y+1,cx+21*Math.cos(start),y-4+21*Math.sin(start));
    ctx.fillStyle='#bd9efb';ctx.fill();
    ctx.strokeStyle='#f3e6ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,y-4,21,start,end);ctx.stroke();
  }
  function gatherQi(ctx,time,x,y){
    if(time>1.85)return;
    const gather=ease(progress(time,0,1)), release=progress(time,1,1.85);
    ctx.globalAlpha=1-release;
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4+gather*2+release, radius=24-20*gather+7*release;
      const px=x+Math.cos(angle)*radius,py=y-2+Math.sin(angle)*radius*.7;
      line(ctx,px,py,px+Math.sin(angle)*4,py-Math.cos(angle)*4,i%2?'#90d389':'#ffc05e',2);
    }
    if(time>=1)rect(ctx,x-2,y-5,5,5,'#ffe6a3');
  }
  function flameRush(ctx,time,x,target,y){
    if(time<.35 || time>1.7)return;
    const flare=progress(time,.35,.9), fade=progress(time,1.08,1.7);
    ctx.globalAlpha=1-fade;
    for(let i=0;i<3;i++){
      const baseY=y+i*3-3;
      poly(ctx,[[x+8,baseY-3],[x-(12+i*5)*flare,baseY-6+i],[x-3,baseY+2],[x+17,baseY]],i===1?'#ffcc67':'#eb6232');
    }
    if(time>=1){
      for(let i=0;i<6;i++){
        const a=i*.63-1.75,dx=Math.cos(a),dy=Math.sin(a);
        line(ctx,target+dx*5,y+dy*5,target+dx*(13+12*fade),y+dy*(13+12*fade),'#ffbb55',3);
      }
    }
  }
  function drawEffect(ctx,kind,time,x,foot,y,target,allyX,allyFoot){
    ctx.save();
    switch(kind){
      case 'spring': healingStream(ctx,time,x,foot,allyX,allyFoot);break;
      case 'waterWall': waveBarrier(ctx,time,x,foot);break;
      case 'stoneWall': stoneRampart(ctx,time,x,foot);break;
      case 'earthRing': wardSeal(ctx,time,x,foot,allyX,allyFoot);break;
      case 'silverArc': steelThrust(ctx,time,x,y,target);break;
      case 'moonCut': fallingMoon(ctx,time,x,y,target);break;
      case 'pierce': piercingArrow(ctx,time,x,target,y);break;
      case 'healingFlow': healingFlow(ctx,time,x,allyX,y);break;
      case 'gatherQi': gatherQi(ctx,time,x,y);break;
      case 'flameRush': flameRush(ctx,time,x,target,y);break;
      default: drawSkill(ctx,kind,time,x,target,y);
    }
    ctx.restore();
  }
  function drawSkill(ctx,kind,time,attackerX,targetX,y){
    if(kind==='guard'){
      ctx.strokeStyle='#dbd9aa';ctx.lineWidth=2;ctx.beginPath();
      ctx.arc(attackerX,y,20,-1.3,1.3);ctx.stroke();return;
    }
    if(kind==='bow' && time>=.70 && time<1){
      const flight=progress(time,.70,1), start=attackerX+12;
      const tip=start+(targetX-start)*flight;
      line(ctx,tip-16,y,tip,y,'#f8e7bc',2);
      poly(ctx,[[tip-4,y-3],[tip+1,y],[tip-4,y+3]],'#ecf5b5');
      return;
    }
    const burst=progress(time,1,1.6);
    if(time<1 || burst===1)return;
    const colors={bow:'#a6da75',spear:'#ffad5d',sword:'#d3e7ff',shield:'#9ad9e6',armor:'#ddbd80',enemy:'#ffc393',counter:'#f6d77d'};
    ctx.save();ctx.globalAlpha=1-burst;
    for(let i=0;i<7;i++){
      const angle=i*2*Math.PI/7, dx=Math.cos(angle), dy=Math.sin(angle);
      const r=3+burst*12;
      line(ctx,targetX+dx*r,y+dy*r,targetX+dx*(r+5),y+dy*(r+5),colors[kind],2);
    }
    ctx.restore();
  }
  function tracePoint(element,actor,beastX,beastY){
    if(element==='earth' || element==='water')return [memberX(actor)+7,ground+memberDepth(actor)];
    return [beastX-10,beastY-14];
  }
  function facet(x,y,size,body,edge){
    poly(ctx,[[x,y-size],[x+size*.65,y],[x,y+size],[x-size*.8,y+1]],body);
    line(ctx,x-size*.8,y+1,x,y-size,edge,1.6);
  }
  function ripple(x,y,r,color){
    ctx.strokeStyle=color;ctx.lineWidth=1.5;
    ctx.beginPath();ctx.ellipse(x,y,r,r*.27,0,0,Math.PI*2);ctx.stroke();
  }
  function drawElementTrace(mark,beastX,beastY,t){
    const [x,y]=tracePoint(mark.element,mark.actor,beastX,beastY);
    switch(mark.element){
      case 'fire':
        for(const [dx,dy] of [[-3,3],[3,-3],[9,1]]){
          rect(ctx,x+dx-2,y+dy,5,3,'#883e2a');
          rect(ctx,x+dx,y+dy-1,2,3,'#ffc366');
          rect(ctx,x+dx,y+dy-3-(t+dx+6)%4,1.5,2,'#ff9a3d');
        }
        break;
      case 'earth':
        poly(ctx,[[x-12,y+1],[x-6,y-5],[x-1,y-3],[x+4,y-9],[x+10,y-5],[x+13,y+1]],'#715542');
        line(ctx,x-7,y,x-1,y-3,'#f4d783',2);
        line(ctx,x-1,y-3,x+4,y-2,'#f4d783',2);
        line(ctx,x+4,y-2,x+7,y-6,'#f4d783',2);
        break;
      case 'metal':
        for(const [dx,dy] of [[-4,2],[2,-2],[7,4]])facet(x+dx,y+dy,3.3,'#617786','#e7f5ff');
        break;
      case 'water':
        ripple(x,y,10,'#35758b');
        ripple(x,y,6+Math.sin(t)*.8,'#9dedf4');
        break;
    }
  }
  function drawElementLink(now,beastX,beastY){
    const {from,element,actor,start}=elementLink;
    const elapsed=now-start;
    if(elapsed>=800){elementLink=null;return;}
    const time=reduced.matches ? .63 : elapsed/800;
    const [sx,sy]=tracePoint(from.element,from.actor,beastX,beastY);
    const [x,y]=tracePoint(element,actor,beastX,beastY);
    ctx.save();
    ctx.globalAlpha=1-progress(time,.81,1);
    // Stagger the fragments so the mark reads from its source to its receiver.
    for(let i=0;i<7;i++){
      const p=progress(time,i*.035,.50+i*.035);
      const px=sx+(x-sx)*p, py=sy+(y-sy)*p-Math.sin(Math.PI*p)*(8+i%3*4);
      if(p<=0 || p>=1)continue;
      if(element==='earth'){
        rect(ctx,px,py,4,3,'#c55432');rect(ctx,px,py-1,2,2,'#ffd581');
      }else if(element==='metal'){
        facet(px,py,3,'#a2824c','#ffe3a1');
      }else{
        facet(px,py,3,element==='water'?'#7ec5d8':'#4699aa','#cefbfc');
      }
    }
    const rise=ease(progress(time,.27,.72));
    if(rise>0)switch(element){
      case 'earth':
        for(let i=0;i<3;i++){
          const bx=x+3+i*5, top=y-rise*(13+i%2*9);
          poly(ctx,[[bx,y],[bx-2,top+3],[bx+1,top],[bx+5,top+1],[bx+6,y]],'#896646');
          line(ctx,bx,top+3,bx+1,y-2,'#ffb85e',1.8);
        }
        break;
      case 'metal':
        for(let i=0;i<3;i++){
          const bx=x-8+i*7, by=y+8-i*3;
          poly(ctx,[[bx-4,by],[bx+12*rise,by-23*rise],[bx+4,by]],'#85a5b1');
          line(ctx,bx-4,by,bx+12*rise,by-23*rise,'#f6f2d1',2);
        }
        break;
      case 'water':
        ripple(x,y,9+12*rise,'#a4efff');
        for(const dir of [-1,0,1]){
          const tip=x+dir*12*rise, top=y-(20-6*Math.abs(dir))*rise;
          ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dir*4,top-6,tip,top);
          ctx.strokeStyle='#79dcf0';ctx.lineWidth=2.5;ctx.stroke();
          facet(tip,top-3,2.3,'#c1faff','#edfaff');
        }
        break;
      case 'wood':
        for(const dir of [-1,1]){
          const stem=x+dir*9, top=y-15*rise;
          line(ctx,stem,y,stem+dir*3,top,'#76ad55',2);
          poly(ctx,[[stem+dir*3,top],[stem+dir*9,top-5],[stem+dir*8,top+1]],'#c3e985');
          for(const dx of [-2,2])rect(ctx,stem+dir*3+dx-1,top-3,3,3,'#ffdbb5');
          rect(ctx,stem+dir*3,top-3,2,2,'#fff095');
        }
        break;
    }
    ctx.restore();
  }
  // All five silhouettes are drawn relative to the receiver's feet.
  function drawTriple(element,x,y,time){
    ctx.save();
    ctx.translate(Math.round(x),Math.round(y));
    ctx.globalAlpha=1-ease(progress(time,.70,1));
    const rise=ease(progress(time,0,.33));
    switch(element){
      case 'wood':
        for(const side of [-1,1]){
          ctx.save();ctx.scale(side,1);
          const top=-33*rise, tip=21-9*rise;
          ctx.beginPath();ctx.moveTo(10,1);ctx.bezierCurveTo(30,-6,25,top+10,tip,top);
          ctx.strokeStyle='#29472e';ctx.lineWidth=5;ctx.stroke();
          ctx.strokeStyle='#92ca58';ctx.lineWidth=2.5;ctx.stroke();
          for(let i=0;i<3;i++){
            const lx=tip+Math.sin(i*1.1)*7, ly=top+(2+i*8)*rise;
            poly(ctx,[[lx,ly],[lx+3,ly-5*rise],[lx+11,ly-7*rise],[lx+8,ly],[lx,ly+2]],'#b8eb72');
            line(ctx,lx,ly+1,lx+8,ly-5*rise,'#578b47');
          }
          ctx.restore();
        }
        break;
      case 'fire':
        ctx.translate(-3,-16);
        for(let i=0;i<9;i++){
          ctx.save();ctx.rotate(i*Math.PI*2/9);
          const r=3+15*rise+7*time, tip=r+6+(i%3)*3;
          poly(ctx,[[-5,r-9],[-7,r+2],[-2,r],[1,tip],[4,r+4],[6,r-6]],'#eb5329');
          poly(ctx,[[-3,r-8],[-3,r],[0,r-2],[1,tip-4],[3,r-4]],'#ffbe46');
          rect(ctx,1,tip+2+6*time,2,3,'#ffdc76');
          ctx.restore();
        }
        facet(0,0,11*(1-time),'#fff4c2','#ffb63d');
        break;
      case 'earth':
        ripple(1,1,11+13*rise,'#e9bd71');
        for(let i=0;i<3;i++){
          const bx=6+i*6, top=1-(16+i*7)*ease(progress(time,.05*i,.28+.05*i));
          poly(ctx,[[bx-3,1],[bx-5,top+4],[bx,top],[bx+5,top+3],[bx+5,1]],'#886747');
          poly(ctx,[[bx,top],[bx+5,top+3],[bx+5,1],[bx+1,1]],'#b68b56');
          line(ctx,bx-4,top+4,bx,top,'#ffe4a0',2);
          line(ctx,bx,top+6,bx+1,top+11,'#e0b66c');
        }
        break;
      case 'metal':
        ctx.translate(-8,-17);
        for(const side of [-1,1]){
          ctx.save();ctx.rotate(side*(.28+.50*rise));
          poly(ctx,[[-3,9],[-2,-13],[0,-22],[3,-13],[3,9]],'#7f9eae');
          poly(ctx,[[0,-22],[3,-13],[2,8],[0,9]],'#e1f8ff');
          rect(ctx,-6,8,12,3,'#d9b870');rect(ctx,-1,11,3,6,'#5a5454');
          ctx.restore();
        }
        for(const side of [-1,1]){
          const r=10+13*rise;
          line(ctx,side*r,-1,side*(r+6),-4,'#d7f7ff',2);
        }
        break;
      case 'water':
        ripple(0,1,10+8*rise,'#7bdded');
        for(let i=0;i<3;i++){
          const angle=time*Math.PI*2+i*2*Math.PI/3;
          ctx.beginPath();
          for(let j=0;j<=16;j++){
            const p=j/16, a=angle+p*2.2;
            const px=Math.cos(a)*14, py=-4-22*p+3*Math.sin(a);
            if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
          }
          ctx.strokeStyle=i===1?'#53bad2':'#a4eef6';ctx.lineWidth=2;ctx.stroke();
          facet(Math.cos(angle+2.2)*14,-29+3*Math.sin(angle+2.2),3,'#61d1ea','#e4fcff');
        }
        break;
    }
    ctx.restore();
  }
  function draw(now){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const t=reduced.matches?0:now/700, foeX=width*.73;
    for(let j=0;j<9;j++)rect(ctx,(width*(j*.173)+t*(j%3+2))%width,45+(j*13)%55+Math.sin(t+j)*2,2,1,'#e6dca6');

    const time=motion?(now-motion.start)/motion.impactDelay:0;
    if(time>=2.45 || reduced.matches)motion=null;
    const kind=motion?.kind, actor=motion?.actor;
    const origin=memberX(actor), protectedActor=motion?.protectedActor;
    const contact=protectedActor?interceptionX(protectedActor,foeX):origin;
    const pose=motion && kind!=='guard'?attackPose(time,contact,foeX,kind):null;
    const enemy=kind==='enemy';
    const casting=['healingFlow','gatherQi','spring','waterWall','stoneWall','earthRing'].includes(kind);
    const recoil=pose && !casting?5*Math.sin(Math.PI*progress(time,1,1.5)):0;
    if(combatPopup && now-combatPopup.start>=760)combatPopup=null;
    if(enemyPopup && now-enemyPopup.start>=760)enemyPopup=null;
    const tripleAge=tripleImpact?now-tripleImpact.start:0;
    if(tripleAge>=780)tripleImpact=null;
    let markerHead,popupHead,tripleFeet;
    function drawMember(id){
      const yeon=id==='yeon', active=id===actor;
      const covering=active && protectedActor, fallen=partyHp[id]<=0;
      if(fallen && !(covering && time<1.5))return;
      const home=memberX(id);
      const moving=covering?interceptPose(time,home,contact,recoil,fallen):active && !enemy && pose;
      const x=moving?moving.x:home-(active && enemy?recoil:0);
      const y=ground+memberDepth(covering?protectedActor:id)*(1-(moving?.depthBlend ?? 0))+Math.round(Math.sin(t+(yeon?0:2))*.7);
      if(id===selectedActor && !fallen)selectionRing(Math.round(x),y);
      fighter(ctx,Math.round(x),y,id,partyJobs[id],equipment[id],moving,t);
      const headY=y-(outfits[partyJobs[id]]?.height ?? 36)-Math.round((moving?.jump ?? 0)+Math.abs(moving?.stride ?? 0)*.6);
      if(id===tripleImpact?.receiver)tripleFeet=[x,y-(moving?.jump ?? 0)];
      if(id===markedTarget)markerHead=[Math.round(x),headY];
      if(id===combatPopup?.receiver)popupHead=[Math.round(x),headY];
    }
    for(const id of ['sorin','dam','jin','yeon','hero']){
      if(id in partyHp && !(protectedActor && id===actor))drawMember(id);
    }
    if(protectedActor)drawMember(actor);
    const beastX=Math.round(enemy?pose.x:foeX+recoil), beastY=ground+Math.round(Math.sin(t+1)*.7);
    if(vineHit && now-vineHit.start>=740)vineHit=null;
    beast(beastX,beastY,t,enemy?pose:null,now);
    if(motion){
      const ally=kind==='earthRing'?(motion.wardTarget ?? actor):motion.healTarget;
      drawEffect(ctx,kind,time,pose?.x ?? origin,ground+memberDepth(actor),ground-16,
        enemy?contact:foeX-(stage?17:14),memberX(ally),ground+memberDepth(ally));
    }
    if(elementTrace)drawElementTrace(elementTrace,beastX,beastY,t);
    if(elementLink)drawElementLink(now,beastX,beastY);
    if(tripleImpact){
      if(tripleImpact.receiver==='enemy')tripleFeet=[beastX,beastY];
      if(tripleFeet)drawTriple(tripleImpact.element,...tripleFeet,reduced.matches ? .48 : Math.max(0,tripleAge/780));
    }
    if(combatPopup && !popupHead){
      // Keep the number at the point of impact after a defeated fighter disappears.
      const x=combatPopup.protectedActor && !reduced.matches?
        interceptionX(combatPopup.protectedActor,foeX):memberX(combatPopup.receiver);
      popupHead=[Math.round(x),ground+memberDepth(combatPopup.protectedActor || combatPopup.receiver)-(outfits[partyJobs[combatPopup.receiver]]?.height ?? 36)];
    }
    if(popupHead){
      const margin=combatPopup.halfWidth+2;
      popupHead[0]=Math.max(margin,Math.min(width-margin,popupHead[0]));
    }
    if(markerHead){
      const half=window.gameLocale.isEnglish?17:12;
      const gap=popupHead?combatPopup.halfWidth+half+2:0;
      const distance=popupHead?markerHead[0]-popupHead[0]:0;
      let offset=Math.max(0,gap-Math.abs(distance))*(distance>0?1:-1);
      if(popupHead && (markerHead[0]+offset<half || markerHead[0]+offset>width-half)){
        offset=(distance>0?-gap:gap)-distance;
      }
      targetMarker(...markerHead,offset);
    }
    if(enemyPopup){
      const margin=enemyPopup.halfWidth+2;
      const x=Math.max(margin,Math.min(width-margin,beastX-8));
      drawCombatPopup(x,beastY-[27,39,42,39,41,38,28,34,30,49][stage],enemyPopup,now);
    }
    if(popupHead)drawCombatPopup(...popupHead,combatPopup,now);
    frame=requestAnimationFrame(draw);
  }
  function resize(){
    const {clientWidth,clientHeight}=canvas;
    if(!clientWidth || !clientHeight)return;
    width=Math.max(120,Math.round(clientWidth*160/clientHeight));
    canvas.width=width;canvas.height=160;
    terrain.width=Math.max(1,Math.round(terrain.clientWidth*160/clientHeight));
    terrain.height=Math.max(1,Math.round(terrain.clientHeight*160/clientHeight));
    background();
  }
  function layoutPopup(popup){
    ctx.save();ctx.font=popupFont;
    const space=ctx.measureText(' ').width;
    let width=0;
    for(const part of popup.parts){
      if(part.label)part.text=window.gameLocale.t(part.label);
      const partWidth=ctx.measureText(part.text).width;
      part.center=width+partWidth/2;
      width+=partWidth+space;
    }
    ctx.restore();
    popup.halfWidth=(width-space)/2;
  }
  document.addEventListener('game-language-change',()=>{
    if(combatPopup)layoutPopup(combatPopup);
    if(enemyPopup)layoutPopup(enemyPopup);
  });
  function ferrymother(c,x,y){
    // Silver bun, plum jacket and a tied fish basket.
    rect(c,x-5,y-9,4,10,'#384a4c');rect(c,x+1,y-9,4,10,'#384a4c');
    poly(c,[[x-5,y-25],[x+4,y-25],[x+10,y-5],[x-9,y-5]],'#8a626f');
    rect(c,x-5,y-19,10,2,'#cab390');rect(c,x-6,y-34,11,10,'#ceac91');
    rect(c,x-6,y-35,12,4,'#c1c5b3');rect(c,x+4,y-38,5,6,'#929c96');
    line(c,x-4,y-21,x-11,y-16,'#c9a991',3);
    poly(c,[[x-21,y-12],[x-6,y-12],[x-8,y-4],[x-18,y-4]],'#ae8760');
    line(c,x-18,y-12,x-14,y-17,'#d3b489');line(c,x-14,y-17,x-8,y-12,'#d3b489');
  }
  function drawFerryStory(c,beat,t){
    const market=['reunion','repeat'].includes(beat), boarding=beat==='freed';
    for(const x of [42,94,152,211,270,318])stiltHouse(c,x,97,market);
    for(let i=0;i<9;i++)rect(c,(i*49+t*4)%336-16,88+(i%4)*4,48,2,'#bbc9bc');
    timberPier(c,0,111,boarding?188:336,22);
    const step=beat==='descent'?Math.min(t,2)*9:0;
    if(boarding){
      poly(c,[[168,118],[197,123],[267,123],[284,114],[274,132],[188,133]],'#594c41');
      line(c,174,120,278,120,'#c4a376',2);
    }
    fighter(c,market?49:70+step,119,'hero',partyJobs.hero,equipment.hero || {kind:'unarmed'},null);
    fighter(c,boarding?195:market?145:118+step,boarding?121:118,'sorin',partyJobs.sorin,equipment.sorin || {kind:'unarmed'},null);
    if(market || boarding)ferrymother(c,boarding?171:beat==='repeat'?246:171,118);
    if(beat==='village'){
      rect(c,147,88,8,39,'#635849');
      for(const y of [96,101,107])line(c,147,y,154,y-2,'#dcc19b');
    }
    if(market){
      rect(c,219,101,60,4,'#8e745b');rect(c,221,105,3,12,'#5c5547');
      for(const x of [228,249,263])poly(c,[[x-6,100],[x-8,93],[x+6,93],[x+4,100]],'#b49668');
      if(beat==='repeat')line(c,151,103,158,109,'#e4c48d',2);
    }
  }
  let storyFrame=0;
  function chapterScene(canvas,beat){
    cancelAnimationFrame(storyFrame);
    const c=canvas.getContext('2d'), w=canvas.width, h=canvas.height;
    const opening=beat==='opening', valley=beat==='bell';
    const start=performance.now();
    function drawStory(now){
      const t=reduced.matches?4:Math.min(4,(now-start)/1000);
      const rng=random(317);
      const sky=c.createLinearGradient(0,0,0,105);
      sky.addColorStop(0,'#13253a');sky.addColorStop(.64,'#476173');sky.addColorStop(1,'#a49b83');
      rect(c,0,0,w,h,sky);
      for(let i=0;i<56;i++)rect(c,rng()*w,rng()*58,1,1,'#c5cdc1');
      c.fillStyle='#f1ddb1';c.beginPath();c.arc(78,29,8,0,Math.PI*2);c.fill();
      for(let layer=0;layer<3;layer++){
        const ridge=[[0,110]];
        for(let x=0;x<=w;x+=4){
          const y=51+layer*14+12*Math.cos(x/(29+5*layer)+layer)+8*Math.sin(x/17+layer*3);
          ridge.push([x,Math.round(y)]);
        }
        ridge.push([w,112]);poly(c,ridge,['#657b83','#465f69','#324e56'][layer]);
      }
      rect(c,0,96,w,48,'#476b73');
      for(let i=0;i<100;i++)rect(c,rng()*w,96+rng()*48,2+rng()*12,1,'#68868a');
      if(!opening && !valley && beat!=='beacon'){
        drawFerryStory(c,beat,t);
        return schedule();
      }
      if(valley){
        // The flooded belfry is barely visible above the water.
        rect(c,159,93,3,11,'#364c51');rect(c,175,93,3,11,'#364c51');
        poly(c,[[151,94],[161,90],[168,82],[174,89],[184,94],[179,96],[155,96]],'#293e46');
        for(let i=0;i<20;i++)rect(c,rng()*w,94+rng()*18,14+rng()*35,1,'#96abaa');
        for(let i=0;i<3;i++){
          const radius=8+t*12+i*13;
          c.strokeStyle='rgba(199,218,204,'+(.42-i*.09)+')';
          c.beginPath();c.ellipse(168,105,radius,radius*.16,0,0,Math.PI*2);c.stroke();
        }
        poly(c,[[0,102],[38,113],[75,116],[115,h],[0,h]],'#213b41');
        return schedule();
      }
      const base=opening?74:100, bx=opening?254:222;
      poly(c,[[129,h],[bx-62,base+14],[bx-18,base+9],[bx+17,base+9],[w,base+24],[w,h]],'#314953');
      rect(c,bx-15,base,30,9,'#697572');
      rect(c,bx-17,base-3,34,4,'#b5a483');
      rect(c,bx-10,base-7,20,4,'#514640');
      const rise=Math.min(1,t*1.5);
      if(!opening && rise>0){
        const glow=c.createRadialGradient(bx,base-14,1,bx,base-14,52);
        glow.addColorStop(0,'rgba(255,187,87,'+(.65*rise)+')');glow.addColorStop(1,'rgba(255,173,74,0)');
        rect(c,bx-52,base-66,104,104,glow);
        c.save();c.translate(bx,base-6);c.scale(1,rise);
        const tip=Math.sin(t*11)*3;
        poly(c,[[-10,0],[-12,-14],[-6,-10],[-4,-29],[0,-21],[5+tip,-36],[10,-19],[8,-11],[13,-15],[10,0]],'#ea8348');
        poly(c,[[-6,0],[-5,-12],[0,-8],[4,-23],[7,-9],[5,0]],'#ffe09a');c.restore();
        for(let i=0;i<4;i++)if(t>1.1+i*.35){
          const x=70+i*9;rect(c,x,97-i*2,2,2,'#ffe3a2');
        }
      }
      poly(c,[[0,108],[34,113],[63,120],[86,119],[119,125],[160,h],[0,h]],'#223c41');
      if(opening){
        fighter(c,54,117,'hero',null,{kind:'unarmed'},null);
        line(c,62,102,67,105,'#aa8b5f');
        rect(c,64,105,7,8,'#e3a45f');rect(c,66,106,3,5,'#fff1b0');
      }
      schedule();
      function schedule(){if(t<4)storyFrame=requestAnimationFrame(drawStory);}
    }
    drawStory(start);
  }
  function showPopup(receiver,parts,protectedActor=null){
    const popup={receiver,parts,protectedActor,start:performance.now()};
    layoutPopup(popup);
    if(receiver==='enemy')enemyPopup=popup;
    else combatPopup=popup;
  }
  window.battleArt={
    chapterScene,
    endChapterScene(){cancelAnimationFrame(storyFrame);},
    set(s,v,equipped,hp,target,jobs,selected,trace){
      partyHp={...hp};equipment=equipped;markedTarget=target;partyJobs=jobs;
      selectedActor=selected;
      if(stage!==s){stage=s;vineHit=null;elementLink=null;tripleImpact=null;background();}
      elementTrace=trace;
      vines=v;
    },
    arrival(canvas,traveler,job,weapon,newcomer,newWeapon){
      cancelAnimationFrame(arrivalFrame);
      const c=canvas.getContext('2d'), w=canvas.width, h=canvas.height;
      const start=performance.now();
      function drawArrival(now){
        const p=reduced.matches?1:progress(now-start,0,1350);
        c.imageSmoothingEnabled=false;
        c.drawImage(bg,0,0,bg.width,143,0,0,w,h);
        const foot=h-13, x=w+22-(w*.40+22)*ease(p);
        fighter(c,Math.round(w*.30),foot,traveler,job,weapon,null);
        c.save();
        c.translate(Math.round(x),foot);
        c.scale(-1,1);
        fighter(c,0,0,newcomer,null,newWeapon,{stride:2*Math.sin(p*Math.PI*8)});
        c.restore();
        if(p<1)arrivalFrame=requestAnimationFrame(drawArrival);
      }
      drawArrival(start);
    },
    endArrival(){cancelAnimationFrame(arrivalFrame);},
    previewLoadout(canvas,id,job,weapon){
      const c=canvas.getContext('2d'), w=canvas.width, h=canvas.height;
      c.imageSmoothingEnabled=false;
      c.drawImage(bg,0,28,Math.min(bg.width,160),120,0,0,w,h);
      fighter(c,Math.round(w*.47),h-5,id,job,weapon,null);
    },
    previewOutfit(canvas,id,job,weapon=equipment[id]){
      const preview=canvas.getContext('2d');
      preview.clearRect(0,0,canvas.width,canvas.height);
      fighter(preview,18,43,id,job,weapon,null);
    },
    previewSkill(canvas,id,key,job,weapon,time=null,receiver=id){
      const c=canvas.getContext('2d'), w=canvas.width, h=canvas.height, foot=h-10;
      const kind=job.motion, playing=time!==null;
      const ally=['spring','healingFlow','earthRing'].includes(kind);
      const hasTarget=(ally && receiver!==id) || job.action==='attack';
      const origin=hasTarget?Math.round(w*.22):Math.round(w*.47);
      const target=Math.round(w*.78);
      rect(c,0,0,w,h,'#bacfc1');
      poly(c,[[0,h*.55],[w*.28,h*.31],[w*.56,h*.52],[w*.81,h*.35],[w,h*.48],[w,foot],[0,foot]],'#99b5a7');
      rect(c,0,foot-3,w,h-foot+3,'#aeaa8c');
      line(c,0,foot+3,w,foot+3,'#c9bf9f');
      if(ally && receiver!==id){
        fighter(c,target,foot,receiver,partyJobs[receiver],equipment[receiver],null);
      }else if(hasTarget){
        rect(c,target-2,foot-28,5,28,'#735942');
        rect(c,target-9,foot-20,19,5,'#99754c');
        rect(c,target-5,foot-29,11,17,'#c89c64');
        for(const dy of [16,23])rect(c,target-5,foot-dy,11,2,'#765b41');
        rect(c,target-7,foot-2,15,3,'#735942');
      }
      const pose=playing?attackPose(time,origin,target+13,kind):null;
      const x=pose?.x ?? origin;
      fighter(c,Math.round(x),foot,id,key,weapon,pose,time ?? 0);
      if(playing)drawEffect(c,kind,time,x,foot,foot-16,target,receiver===id?x:target,foot);
    },
    strike(kind,actor,impactDelay,protectedActor,healTarget,wardTarget){
      motion=reduced.matches?null:{kind,actor,impactDelay,protectedActor,healTarget,wardTarget,start:performance.now()};
    },
    showElementLink(from,element,actor){elementLink={from,element,actor,start:performance.now()};},
    showTriple(element,receiver){tripleImpact={element,receiver,start:performance.now()};},
    showVineHit(kind){vineHit={kind,start:performance.now()};},
    showDamage(receiver,amount,{blocked=0,match=null,protectedActor=null}={}){
      const damage=amount?'−'+amount:'0';
      const parts=[];
      const damageColor='#ffe2a3';
      if(blocked>0)parts.push({label:'방어',color:damageColor});
      if(amount>0 && match && match.factor!==1){
        parts.push({label:match.kind==='checks'?'상극':'상생',color:match.factor>1?'#ff6464':'#67b5ff'});
      }
      if(amount>0 || blocked===0)parts.push({text:damage,color:damageColor});
      showPopup(receiver,parts,protectedActor);
    },
    showHeal(receiver,amount){
      if(amount>0)showPopup(receiver,[{text:'+'+amount,color:'#84ef9a'}]);
    }
  };
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);observer.observe(terrain);resize();
  function animate(){cancelAnimationFrame(frame);if(!document.hidden)frame=requestAnimationFrame(draw);}
  document.addEventListener('visibilitychange',animate);animate();
})();
