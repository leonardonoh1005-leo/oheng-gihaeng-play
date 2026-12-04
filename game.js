(() => {
  'use strict';
  const {translate,initialElement}=window.gameLocale;
  function labelsFor(lang){
    const t=source=>translate(source,lang);
    const elements = {
      wood: ['木',t('목'),'#386448','#ebefe0'], fire: ['火',t('화'),'#a34532','#f7e8d9'],
      earth: ['土',t('토'),'#816125','#f3ebce'], metal: ['金',t('금'),'#566172','#e8eaed'],
      water: ['水',t('수'),'#356879','#e3edef']
    };
    const encounters = [
      {stop:t('길목'),area:t('청죽림의 길목'),foe:t('산길 늑대'),element:'metal',hp:16,xp:12,attacks:[[t('발톱 할퀴기'),2],[t('도약 물기'),3]]},
      {stop:t('돌문'),area:t('돌문 고갯길'),foe:t('석갑수'),element:'earth',hp:36,xp:20,attacks:[[t('돌주먹'),4],[t('내려찍기'),7],[t('몸통 박치기'),5]]},
      {stop:t('녹음'),area:t('녹음 숲길'),foe:t('가시뿔 사슴'),element:'wood',hp:60,xp:24,attacks:[[t('앞발 차기'),7],[t('가시뿔 돌진'),11],[t('가지 휘두르기'),8]]},
      {stop:t('월담'),area:t('월담 여울'),foe:t('월담 이무기'),element:'water',hp:76,xp:28,attacks:[[t('물결 치기'),8],[t('꼬리 후려치기'),10],[t('급류 물어뜯기'),12]]},
      {stop:t('봉화'),area:t('봉화대 정상'),foe:t('적염호'),element:'fire',boss:true,hp:106,xp:36,attacks:[[t('잿불 발톱'),9],[t('화염 송곳니'),12],[t('불길 도약'),14]],solo:[t('홍련 포효'),13],afterStory:'beacon'},
      {stop:t('갈대길'),area:t('산 아래 갈대길'),foe:t('갈대 왜가리'),element:'wood',hp:68,xp:32,attacks:[[t('부리 쪼기'),7],[t('날개치기'),9]],afterStory:'village'},
      {stop:t('옛 선착장'),area:t('안개 선착장'),foe:t('뻘갑게'),element:'earth',hp:82,xp:36,attacks:[[t('집게 물기'),8],[t('갯벌 밀기'),11]],afterStory:'reunion'},
      {stop:t('장터'),area:t('저녁 장터'),foe:t('등불 도깨비'),element:'fire',hp:94,xp:40,attacks:[[t('등불 흔들기'),9],[t('불똥 튀기기'),12]]},
      {stop:t('물골목'),area:t('물잠긴 골목'),foe:t('비늘잉어'),element:'metal',hp:108,xp:44,attacks:[[t('비늘 쓸기'),10],[t('꼬리 내려치기'),13]]},
      {stop:t('뱃고리'),area:t('침수된 나루'),foe:t('침수된 나루의 용왕'),element:'water',hp:145,xp:48,attacks:[[t('물살 할퀴기'),11],[t('소용돌이'),14],[t('용꼬리 후리기'),16]],afterStory:'freed',boss:true,solo:[t('침수 해일'),17]}
    ];
    const moveLabels = {bow:t('목 활'),spear:t('화 창'),sword:t('금 검'),shield:t('수 방패'),armor:t('토 갑옷'),guard:t('방어'),cover:t('엄호')};
    const jobs={
      warrior:{action:'attack',weapon:'spear',name:t('화창무사'),skill:t('염화돌진'),motion:'flameRush',effect:t('화 창 전용. 화 패 없이도 불꽃 찌르기를 쓰며 기본 위력 +4. 덩굴이 있으면 점화합니다.')},
      mystic:{name:t('화령술사'),skill:t('목화축기'),motion:'gatherQi',effect:t('무기 제한 없음. 주인공의 내공을 최대 10 회복하고 다음 공방의 첫 패에 목 기운을 남깁니다.')},
      archer:{action:'attack',weapon:'bow',name:t('신궁'),skill:t('관통시'),motion:'pierce',effect:t('목 활 전용. 기본 위력에 6을 더해 전투 위력으로 강화한 화살을 쏩니다. 목 패가 있으면 덩굴도 겁니다.')},
      warden:{name:t('수호의선'),skill:t('호생술'),motion:'healingFlow',effect:t('회복력만큼 주인공을 치료합니다. 자신이 주인공이거나 주인공이 쓰러졌다면 자신을 치료합니다. 주인공이 단독 공격 표적이면 엄호합니다.')},
      tideMedic:{name:t('청류의선'),skill:t('청류치유'),action:'guard',aid:true,motion:'spring',effect:t('방어하며 생존 일행 중 체력 비율이 가장 낮은 한 명에게 자신의 방어 회복량과 회복력을 합쳐 전합니다.')},
      waveGuard:{name:t('현파위사'),skill:t('수막방진'),action:'guard',weapon:'shield',extraBlock:5,extraHeal:3,motion:'waterWall',effect:t('수 방패 전용. 방어량 +5, 자신의 회복량 +3. 이번 턴의 단독 공격에도 방어량이 유지됩니다.')},
      stoneGuard:{name:t('반석장군'),skill:t('반석진'),action:'guard',weapon:'armor',extraBlock:9,motion:'stoneWall',effect:t('토 갑옷 전용. 방어량 +9. 이번 턴의 단독 공격에도 방어량이 유지됩니다.')},
      earthWarden:{name:t('지맥수호자'),skill:t('지맥엄호'),action:'guard',extraBlock:3,intercept:true,motion:'earthRing',effect:t('방어량 +3. 동료가 단독 공격의 표적이고 엄호자가 없으면 이번 턴에 대신 맞습니다.')},
      ironDuelist:{name:t('철위검사'),skill:t('철위검격'),action:'attack',weapon:'sword',slash:5,parry:4,motion:'silverArc',effect:t('금 검 전용. 금 패 없이도 강철 베기. 기본 위력 +5, 이번 공방에 받는 피해를 최대 4 막습니다.')},
      moonBlade:{name:t('월영검객'),skill:t('낙월참'),action:'attack',weapon:'sword',slash:3,finishBonus:7,motion:'moonCut',effect:t('금 검 전용. 금 패 없이도 강철 베기. 기본 위력 +3, 적 체력이 절반 이하면 추가로 +7.')}
    };
    const characters={
      hero:{name:t('미르'),cover:t('호위패'),perLevel:{maxHp:4,attack:2,defense:1,healing:1}},
      yeon:{name:t('연'),cover:t('호위술'),perLevel:{maxHp:3,attack:1,defense:2,healing:2}},
      sorin:{name:t('소린'),wound:8,perLevel:{maxHp:3,attack:1,defense:1,healing:2}},
      dam:{name:t('담'),wound:8,perLevel:{maxHp:4,attack:1,defense:2,healing:1}},
      jin:{name:t('진'),perLevel:{maxHp:3,attack:2,defense:1,healing:1}}
    };
    const statLabels={maxHp:t('최대 체력'),attack:t('공격력'),defense:t('방어력'),healing:t('회복력')};
    return {elements,encounters,moveLabels,jobs,characters,statLabels};
  }
  const catalogs={ko:labelsFor('ko'),en:labelsFor('en')};
  let language,isEnglish,elements,encounters,moveLabels,jobs,characters,statLabels;
  function useCatalog(lang){
    language=lang;
    isEnglish=lang==='en';
    ({elements,encounters,moveLabels,jobs,characters,statLabels}=catalogs[lang]);
  }
  useCatalog(document.documentElement.lang);
  const t=source=>translate(source,language);
  // Capture read-only descriptions before a hit changes HP, targets or inventory.
  function inBothLanguages(describe){
    const active=language;
    try{
      useCatalog('ko');
      const ko=describe();
      useCatalog('en');
      return {ko,en:describe()};
    }finally{useCatalog(active);}
  }
  function elementIcon(key){
    return '<svg class="element-icon '+key+'" aria-hidden="true" focusable="false"><use href="#icon-'+key+'"></use></svg>';
  }
  const $ = id => document.getElementById(id);
  const mobilePath=$('mobileAffinity'), pathHint=$('pathHint');
  function closePathHint(){
    pathHint.hidden=true;
    const openArrow=mobilePath.querySelector('[aria-expanded="true"]');
    if(openArrow){
      openArrow.setAttribute('aria-expanded','false');
      openArrow.removeAttribute('aria-describedby');
    }
  }
  mobilePath.addEventListener('click',event=>{
    const arrow=event.target.closest('button.path-arrow');
    const wasOpen=arrow?.getAttribute('aria-expanded')==='true';
    closePathHint();
    if(!arrow || wasOpen)return;
    arrow.setAttribute('aria-expanded','true');
    pathHint.textContent=arrow.dataset.hint;
    pathHint.hidden=false;
    arrow.setAttribute('aria-describedby',pathHint.id);
    const center=arrow.offsetLeft+arrow.offsetWidth/2-pathHint.offsetLeft;
    pathHint.style.setProperty('--pointer',center+'px');
  });
  document.addEventListener('pointerdown',event=>{
    if(!pathHint.hidden && !mobilePath.contains(event.target))closePathHint();
  });
  mobilePath.addEventListener('focusout',event=>{
    if(!mobilePath.contains(event.relatedTarget))closePathHint();
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !pathHint.hidden)closePathHint();
  });
  // On phones the full breakdown is available alongside the compact battle readout.
  const affinityPanel=document.querySelector('.battle-affinity');
  const commandDesk=document.querySelector('.desk');
  const compactBoard=matchMedia('(max-width: 700px), (orientation: landscape) and (max-height: 520px)');
  function placeAffinityPanel(){
    closePathHint();
    if(compactBoard.matches)$('route').after(affinityPanel);
    else commandDesk.before(affinityPanel);
  }
  compactBoard.addEventListener('change',placeAffinityPanel);
  placeAffinityPanel();
  const keys = Object.keys(elements);
  const feeds = {wood:'fire', fire:'earth', earth:'metal', metal:'water', water:'wood'};
  const linkEffects={
    earth:{name:'잿불 성벽',stat:'방어량',bonus:4},
    metal:{name:'광맥 베기',stat:'기본 위력',bonus:4},
    water:{name:'은빛 샘',stat:'회복량',bonus:4},
    wood:{name:'새싹 덩굴',stat:'덩굴 지속',bonus:1}
  };
  const traceNames={fire:'잿불',earth:'광맥',metal:'은 조각',water:'물웅덩이'};
  const checks = {wood:'earth', earth:'water', water:'fire', fire:'metal', metal:'wood'};
  const slotButtons = [...$('reels').querySelectorAll('button')];
  const links = [...$('reels').querySelectorAll('.link-mark')];
  function elementRelation(left,right){
    const feeding = feeds[left]===right;
    const actor = elements[left][1], receiver = elements[right][1];
    if(!feeding && checks[left]!==right){
      return {kind:'none',label:t('영향 없음'),arrow:'—',change:0,description:actor+' → '+receiver+t(' 방향으로는 영향 없음')};
    }
    const description=isEnglish
      ?actor+(feeding?' feeds ':' weakens ')+receiver
      :actor+(['목','금'].includes(actor)?'이 ':'가 ')+receiver+(['목','금'].includes(receiver)?'을':'를')+(feeding?' 키움':' 누름');
    return {kind:feeding?'feeds':'checks',label:feeding?t('상생'):t('상극'),arrow:'→',change:feeding?50:-50,description};
  }
  function damageMatch(attacker,defender){
    const relation=elementRelation(attacker,defender);
    return {...relation,factor:(100-relation.change)/100};
  }
  const triplePower=300;
  const tripleEffects={
    wood:{label:'덩굴 최소 2공방',duration:2},
    fire:{label:'추가 피해 +6',damage:6},
    earth:{label:'방어량 +6',block:6},
    metal:{label:'반격 차단',cancelCounter:true},
    water:{label:'최대 6 추가 회복',heal:6}
  };
  function tripleElement(hand){
    return hand.every(element=>element===hand[0])?hand[0]:null;
  }
  function evaluateHand(hand){
    const relations = hand.slice(1).map((right,i)=>elementRelation(hand[i],right));
    const powers = [100];
    for(const relation of relations){
      powers.push(powers[powers.length-1]+relation.change);
    }
    const triple=tripleElement(hand);
    const finalPower=triple?triplePower:powers[powers.length-1];
    return {relations,powers,finalPower,triple};
  }
  function renderHandMatch(hand){
    const held=s.hand.filter((_,i)=>s.locks[i]);
    const heldPair=held.length===2 && held[0]===held[1];
    const pair=!s.phase && !s.outcome && (rolling?heldPair:heroCanReroll())
      ?s.hand.find((element,i)=>s.hand.indexOf(element)<i):null;
    const triple=rolling?null:hand.triple;
    const reels=$('reels'), badge=$('handMatch');
    reels.toggleAttribute('data-pair-spin',rolling && heldPair);
    if(triple)reels.dataset.triple=triple;
    else delete reels.dataset.triple;
    badge.hidden=!(triple || pair);
    $('tileHeading').hidden=!badge.hidden;
    if(badge.hidden)return;
    badge.dataset.kind=triple?'triple':'pair';
    const label=elements[triple || pair][1];
    const message=triple
      ?label+t(' 삼연')+' '+triplePower+'%'
      :label+t(heldPair?' 삼연 확률 20%':' 두 장');
    if(badge.textContent!==message)badge.textContent=message;
  }
  function renderRelations(relations){
    links.forEach((mark,i)=>{
      const relation=relations[i];
      mark.dataset.kind=relation.kind;
      mark.innerHTML='<b>'+(isEnglish && relation.kind!=='none'?relation.description:relation.label)+'</b><span aria-hidden="true">'+relation.arrow+'</span>';
      mark.title=relation.description;
      mark.setAttribute('aria-label',isEnglish?'Tile '+(i+1)+' to tile '+(i+2)+', '+relation.description:(i+1)+'번에서 '+(i+2)+'번 칸으로, '+relation.description);
    });
  }
  const promotionLevel=10;
  const paths={
    wood:{gear:'bow',jobs:['archer','warden']},fire:{gear:'spear',jobs:['warrior','mystic']},
    earth:{gear:'armor',jobs:['stoneGuard','earthWarden']},metal:{gear:'sword',jobs:['ironDuelist','moonBlade']},
    water:{gear:'shield',jobs:['tideMedic','waveGuard']}
  };
  const levelRecruits = [['sorin',5],['dam',8],['jin',11]];
  let party={};
  function createMember(id,element){
    return {...paths[element],element,perLevel:characters[id].perLevel,wound:characters[id].wound,
      get name(){return characters[id].name;},get cover(){return characters[id].cover;}};
  }
  const weaponElements = {bow:'wood',spear:'fire',sword:'metal',shield:'water',armor:'earth'};
  const elementRoles = {wood:'공격',fire:'공격',metal:'공격',water:'수비',earth:'수비'};
  const traitBonus=2;
  function characterTrait(element,move,hand){
    if(!hand.includes(element))return null;
    if(move==='attack' && elementRoles[element]==='공격')return 'attack';
    if(move==='guard' && element==='water')return 'healing';
    if(move==='guard' && element==='earth')return 'defense';
    return null;
  }
  const items={
    bow:{kind:'bow',grade:'일반',bonus:0,vineDuration:1},
    rareBow:{kind:'bow',grade:'희귀',bonus:2,vineDuration:2},
    spear:{kind:'spear',grade:'일반',bonus:0,igniteBonus:0},
    rareSpear:{kind:'spear',grade:'희귀',bonus:2,igniteBonus:4},
    sword:{kind:'sword',grade:'일반',bonus:0,slashBonus:4},
    rareSword:{kind:'sword',grade:'희귀',bonus:2,slashBonus:6},
    shield:{kind:'shield',grade:'일반',bonus:0,guardHeal:2},
    rareShield:{kind:'shield',grade:'희귀',bonus:0,guardHeal:4},
    armor:{kind:'armor',grade:'일반',bonus:0,guardBlock:3},
    rareArmor:{kind:'armor',grade:'희귀',bonus:0,guardBlock:5},
    token:{get name(){return t('호위패');},get description(){return t('소모품 · 미르가 엄호할 때 1개 소모합니다.');}}
  };
  const dropKeys=Object.keys(items).filter(key=>items[key].kind);
  const absorptionCost=2;
  const rareLevel=3, epicLevel=5;
  function nextWeaponKey(item){
    const level=item.level+1;
    let grade=item.grade;
    if(level>=epicLevel)grade='영웅';
    else if(level>=rareLevel)grade='희귀';
    return item.kind+'-'+grade+'-'+level;
  }
  // Inventory keys identify a stack of interchangeable copies at one grade and level.
  for(const key of dropKeys){
    const base=items[key];
    base.level=1;
    const lastLevel=base.grade==='일반'?rareLevel-1:epicLevel;
    const stat=base.kind==='armor'?'guardBlock':base.kind==='shield'?'guardHeal':'bonus';
    for(let level=2;level<=lastLevel;level++){
      const grade=level===epicLevel?'영웅':base.grade;
      items[base.kind+'-'+grade+'-'+level]={...base,level,grade,
        [stat]:base[stat]+level-1+(level===epicLevel?2:0)};
    }
  }
  function itemName(item){
    if(!item.kind)return item.name;
    return t(item.grade)+' '+moveLabels[item.kind]+(item.level>1?' Lv.'+item.level:'');
  }
  function exchanges(n){return n+' exchange'+(n===1?'':'s');}
  function itemEffect(item){
    if(item.kind==='bow')return isEnglish?'Wood hits entangle for '+exchanges(item.vineDuration):'목 패 적중 시 덩굴 '+item.vineDuration+'공방 유지';
    if(item.kind==='spear')return t('화 패로 덩굴 점화')+(item.igniteBonus?t(' · 점화 기본 위력 +')+item.igniteBonus:'');
    if(item.kind==='sword')return t('금 패로 강철 베기 · 기본 위력 +')+item.slashBonus;
    if(item.kind==='shield')return t('방어할 때 체력 ')+item.guardHeal+t(' 회복 · 수 패 회복과 합산');
    if(item.kind==='armor')return t('방어할 때 방어량 +')+item.guardBlock+t(' · 토 패 방어량과 합산');
    return item.description;
  }
  const inventory=$('inventory');
  function handEffects(weapon,action){
    const guarding=action.guarding;
    const vineDuration=action.vineHit==='bind'?action.vinesAfter:weapon.vineDuration;
    return {
      wood:[t('목 활 공격'),weapon.kind==='bow'?(isEnglish?'Vines · '+exchanges(vineDuration):'적 덩굴 '+vineDuration+'공방'):t('적에게 덩굴')],
      fire:[t('화 창 공격'),s.vines?t('덩굴 점화'):t('불꽃 찌르기')],
      water:[t('방어 시'),guarding?t('총 회복 +')+action.heal:t('자기 체력 회복')],
      earth:[t('방어 시'),guarding?t('총 방어 ')+action.block:t('방어량 증가')],
      metal:[t('금 검 공격'),t('강철 베기')]
    };
  }
  const actors=document.querySelector('.actors');
  const buttons = [...document.querySelectorAll('[data-move]')];
  const book=$('book'), result=$('result'), levelUp=$('levelUp');
  let s;
  let pendingSupport=null;
  // The canvas uses the same contact time as the damage update.
  const impactDelay=320, skillImpactDelay=540, afterImpactDelay=850;
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let rolling=false;
  function inputLocked(){return Boolean(rolling || s.preparing || s.phase || s.outcome);}
  function canAct(id){return s.hp[id]>0 && !s.acted.has(id);}
  function coverUses(id){return id==='hero'?s.bag.token:s.yeonCoverUses;}
  function canCover(id){
    return canAct(id) && party[id].cover && coverUses(id)>0 && s.markedTarget &&
      id!==s.markedTarget && s.hp[s.markedTarget]>0 && !s.coverer;
  }
  function canPromote(id){
    return party[id].jobs && s.hp[id]>0 && s.growth[id].level>=promotionLevel && !s.job[id];
  }
  function canUseSkill(){
    const job=jobs[s.job[s.actor]];
    return canAct(s.actor) && job && !s.skillUsed[s.actor] &&
      meetsGearRequirement(s.actor,job.weapon);
  }
  function turnLabel(){
    if(isEnglish)return 'Round '+s.round+' · '+(s.soloTarget?'Enemy extra strike':'Exchange '+(s.acted.size+1));
    return s.round+t('턴 · ')+(s.soloTarget?t('적 단독 공격'):(s.acted.size+1)+t('공방'));}
  function pick(){return keys[Math.floor(Math.random()*keys.length)];}
  function maxHeroQi(level=s.growth[s.protagonist].level){
    return 30+10*Math.floor(level/5);
  }
  function qiRecovery(amount){
    return Math.min(amount,Math.max(0,maxHeroQi()-s.heroQi));
  }
  function heroCanReroll(){return s.hp[s.protagonist]>0 && s.heroQi>=10;}
  function describeHand(){return s.hand.map(k=>elements[k][1]).join(' · ');}
  function log(describe){
    const entry=inBothLanguages(describe);
    s.history.unshift(entry);
    s.history.length=Math.min(s.history.length,25);
    return entry[language];
  }
  function openingHand(element){
    const source=keys.find(key=>feeds[key]===element);
    return [source,element,element];
  }
  function deal(){
    if(s.stage===0 && s.exchange===1)s.hand=openingHand(party[s.protagonist].element);
    else if(s.stage===1 && s.round===1){
      const first=party[s.actor].element, second=feeds[first];
      s.hand=[first,second,feeds[second]];
    }else if(s.exchange===1){
      const element=party[s.actor].element;
      s.hand=[feeds[element],element,element];
    }
    else s.hand=[pick(),pick(),pick()];
    s.locks=[false,false,false];
  }
  const stagesPerChapter=5;
  const chapterTitles=['제1장 · 청죽림','제2장 · 물 위에 돌아온 마을'];
  function chapterNumber(){return Math.floor(s.stage/stagesPerChapter)+1;}
  function chapterStep(){return s.stage%stagesPerChapter+1;}
  const pointsPerLevel=2;
  const pointValue={maxHp:3,attack:1,defense:1,healing:1};
  const baseStats={maxHp:24,attack:4,defense:4,healing:4};
  function nextLevelXP(level){return level*10;}
  function memberLabel(id){return 'Lv.'+s.growth[id].level+' '+party[id].name+' ('+elements[party[id].element][1]+')';}
  function growthStats(id){
    const level=s.growth[id].level, stats={level};
    for(const [key,base] of Object.entries(baseStats)){
      stats[key]=base+(level-1)*party[id].perLevel[key]+s.growth[id].spent[key]*pointValue[key];
    }
    return stats;
  }
  function awardVictoryXP(){
    const earned=encounters[s.stage].xp;
    const rewards=[],levelUps=[];
    for(const id of Object.keys(s.hp)){
      if(s.hp[id]===0)continue;
      const growth=s.growth[id], before=growthStats(id);
      growth.xp+=earned;
      while(growth.xp>=nextLevelXP(growth.level)){
        growth.xp-=nextLevelXP(growth.level);
        growth.level++;
      }
      const after=growthStats(id);
      if(after.level>before.level){
        growth.points+=(after.level-before.level)*pointsPerLevel;
        s.hp[id]+=after.maxHp-before.maxHp;
        levelUps.push({id,before,after});
      }
      rewards.push(log(()=>memberLabel(id)+t(' · 경험치 +')+earned+
        (after.level>before.level?t(' · 레벨 ')+before.level+' → '+after.level:'')));
    }
    return {rewards,levelUps};
  }
  function newGrowth(level){
    return {level,xp:0,points:(level-1)*pointsPerLevel,spent:{maxHp:0,attack:0,defense:0,healing:0}};
  }
  function refreshRoster(){
    const ids=Object.keys(s.hp);
    $('partyHud').innerHTML=ids.map(id=>`
      <section class="member-hud">
        <div class="member-status"><strong id="${id}Name"></strong><small id="${id}State"></small><span id="${id}Hp"></span></div>
        <meter id="${id}Bar" min="0" aria-label="${party[id].name}${t(' 체력')}"></meter>
        <div class="member-xp"><span aria-hidden="true">EXP</span><progress id="${id}XP" aria-label="${party[id].name}${t(' 다음 레벨까지의 경험치')}"></progress><span id="${id}XPText" aria-hidden="true"></span></div>
      </section>`).join('');
    actors.querySelectorAll('button').forEach(button=>button.remove());
    for(const id of ids){
      const button=document.createElement('button');
      button.dataset.actor=id;
      actors.append(button);
    }
    actors.classList.toggle('expanded',ids.length>2);
    actors.style.setProperty('--members',ids.length);
  }
  const saveKey='five-phases.journey.v1';
  const journeyMenu=$('journeyMenu');
  let saveRevision=null, savedJourney=null, saveMessage='';
  function readCheckpoint(){
    savedJourney=null;
    saveMessage='';
    try{
      saveRevision=localStorage.getItem(saveKey);
    }catch{
      saveMessage='저장 공간을 사용할 수 없습니다.';
      return;
    }
    if(saveRevision===null)return;
    try{
      const record=JSON.parse(saveRevision);
      if(!validCheckpoint(record))throw Error('Invalid checkpoint');
      savedJourney=record;
    }catch{saveMessage='저장 기록을 읽을 수 없습니다.';}
  }
  function validCheckpoint({version,state,members,screen,detail}){
    if(version!==1 || !Number.isInteger(state.stage) || !encounters[state.stage] ||
       state.protagonist!=='hero' || !members.hero || !Object.hasOwn(members,state.actor) ||
       state.hand?.length!==3 || !state.hand.every(key=>keys.includes(key)) ||
       !Array.isArray(state.acted) || !Array.isArray(state.history) ||
       !state.job || !state.skillUsed || !state.roundGuard || state.locks?.length!==3)return false;
    const ids=Object.keys(members);
    if(Object.keys(state.hp).length!==ids.length || !ids.every(id=>{
      const growth=state.growth[id], gear=state.equipped[id];
      return Object.hasOwn(characters,id) && keys.includes(members[id]) && Number.isInteger(state.hp[id]) &&
        growth?.level>=1 && Number.isInteger(growth.xp) && Number.isInteger(growth.points) &&
        Object.keys(baseStats).every(stat=>Number.isInteger(growth.spent?.[stat])) &&
        gear && Object.values(gear).every(key=>Object.hasOwn(items,key));
    }))return false;
    if(!Object.entries(state.bag).every(([key,count])=>Object.hasOwn(items,key) && Number.isInteger(count) && count>=0))return false;
    if(state.outcome!==(state.enemy===0?(state.stage===encounters.length-1?'win':'advance'):'') ||
       (!state.outcome && state.stage===0))return false;
    switch(screen){
      case 'prepare':return !state.outcome && state.preparing;
      case 'arrival':return ids.includes(detail) && detail!=='hero';
      case 'levelUp':return !!state.outcome && Array.isArray(detail) && detail.length>0 &&
        detail.every(entry=>ids.includes(entry.id) && entry.before && entry.after);
      case 'promotion':return !!state.outcome && Array.isArray(detail) && detail.length>0 && detail.every(id=>ids.includes(id));
      case 'cleared':return !!state.outcome;
      case 'story':return !!state.outcome && detail!=='opening' && Object.hasOwn(storyBeats,detail);
      default:return false;
    }
  }
  function saveCheckpoint(screen,detail=null){
    const members=Object.fromEntries(Object.entries(party).map(([id,member])=>[id,member.element]));
    writeCheckpoint({version:1,screen,detail,members,state:{...s,acted:[...s.acted]}});
  }
  function writeCheckpoint(record){
    try{
      if(localStorage.getItem(saveKey)!==saveRevision){
        saveMessage='다른 탭에서 저장 기록이 변경되었습니다.';
        return;
      }
      const value=JSON.stringify(record);
      localStorage.setItem(saveKey,value);
      saveRevision=value;
      saveMessage='이 브라우저에 자동 저장됨';
    }catch{saveMessage='저장 공간을 사용할 수 없습니다.';}
  }
  function renderJourneyMenu(){
    const resume=$('resumeJourney');
    resume.disabled=!savedJourney;
    if(!savedJourney){
      $('savedJourneyInfo').textContent=t(saveMessage || '스테이지를 클리어하면 이 브라우저에 자동 저장됩니다.');
      return;
    }
    const {state,members}=savedJourney;
    const cleared=state.outcome?state.stage:state.stage-1;
    const chapter=Math.floor(cleared/stagesPerChapter)+1, step=cleared%stagesPerChapter+1;
    const progress=isEnglish?'Chapter '+chapter+' · Stage '+step+' cleared':chapter+'장 '+step+'스테이지 클리어';
    $('savedJourneyInfo').textContent=progress+' · '+encounters[cleared].area+'\nLv.'+
      state.growth.hero.level+' '+characters.hero.name+' ('+elements[members.hero][1]+')';
  }
  function showJourneyMenu(){
    readCheckpoint();
    renderJourneyMenu();
    journeyMenu.showModal();
    $(savedJourney?'resumeJourney':'newJourney').focus();
  }
  function resumeJourney(){
    // Re-read in case another tab advanced the journey while this menu was open.
    readCheckpoint();
    if(!savedJourney){renderJourneyMenu();return;}
    const {state,members,screen,detail}=savedJourney;
    s={...state,acted:new Set(state.acted)};
    party=Object.fromEntries(Object.entries(members).map(([id,element])=>[id,createMember(id,element)]));
    restoreEquipment();
    pendingSupport=null;
    // A legacy formation change did not spend an attack assist.
    delete s.supportId;
    delete s.supportUsed;
    s.attackSupportSpent=s.attackSupportSpent===true;
    journeyMenu.close();
    refreshRoster();
    render();
    if(s.outcome)renderResult();
    // Older checkpoints may have passed a milestone while Mir was down.
    if(['prepare','cleared','story'].includes(screen) && nextLevelRecruit()){
      s.afterRecruit={screen,detail};
      continueAfterVictory();
      return;
    }
    openCheckpoint(screen,detail);
  }
  function openCheckpoint(screen,detail){
    switch(screen){
      case 'levelUp':openAllocation(detail);break;
      case 'promotion':promotionQueue=detail;showNextPromotion();break;
      case 'arrival':showArrival(detail);break;
      case 'prepare':openInventory();break;
      case 'story':showStory(detail);break;
      case 'cleared':advanceFromResult();break;
    }
  }
  function showHeroSelect(element){
    const form=$('heroForm');
    form.elements.affinity.value=keys.includes(element)?element:'fire';
    renderStarter();
    $('heroSelect').showModal();
  }
  function renderFeedCycle(selected){
    const ctx=$('cycleArrows').getContext('2d');
    const center=130, radius=91, step=2*Math.PI/keys.length;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.clearRect(0,0,260,260);
    let source='wood';
    for(let i=0;i<keys.length;i++){
      const angle=-Math.PI/2+i*step;
      const node=$('heroForm').querySelector('input[value="'+source+'"]').closest('label');
      const [,,tone,tile]=elements[source];
      node.querySelector('b').innerHTML=elementIcon(source);
      node.style.left=(center+radius*Math.cos(angle))/260*100+'%';
      node.style.top=(center+radius*Math.sin(angle))/260*100+'%';
      node.style.setProperty('--tone',tone);
      node.style.setProperty('--tile',tile);
      node.classList.toggle('next',source===feeds[selected]);

      // Leave space around both nodes. The arrowhead follows the clockwise tangent.
      const end=angle+step-.38;
      const x=center+radius*Math.cos(end), y=center+radius*Math.sin(end);
      ctx.strokeStyle=ctx.fillStyle=source===selected?tone:'#788474';
      ctx.lineWidth=source===selected?4:1.8;
      ctx.beginPath();ctx.arc(center,center,radius,angle+.38,end);ctx.stroke();
      ctx.save();ctx.translate(x,y);ctx.rotate(end+Math.PI/2);
      ctx.beginPath();ctx.moveTo(1,0);ctx.lineTo(-8,-4.5);ctx.lineTo(-8,4.5);ctx.closePath();ctx.fill();
      ctx.restore();
      source=feeds[source];
    }
    $('cyclePair').textContent=elements[selected][1]+' → '+elements[feeds[selected]][1];
  }
  function renderStarter(){
    const element=$('heroForm').elements.affinity.value;
    const [glyph,label,tone,tile]=elements[element], path=paths[element];
    const weapon=items[path.gear];
    renderFeedCycle(element);
    window.battleArt.previewOutfit($('starterPortrait'),'hero',null,weapon);
    $('starterArt').style.setProperty('--accent',tone);
    $('starterArt').style.setProperty('--sky',tile);
    $('starterGlyph').textContent=glyph;
    $('starterGear').innerHTML=elementIcon(element)+moveLabels[path.gear]+' · '+t(elementRoles[element])+t(' 특성');
    $('starterStyle').textContent={
      wood:t('목 패로 활을 쏘면 다음 공방까지 적을 덩굴로 감쌉니다. 이어서 화 창으로 덩굴을 점화할 수 있습니다.'),
      fire:t('화 패로 창을 찌르면 불꽃이 일어납니다. 덩굴에 묶인 적을 찌르면 덩굴이 타면서 추가 피해를 줍니다.'),
      earth:t('토 패로 방어하면 들어오는 피해를 더 많이 막습니다. 시작 갑옷은 방어할 때마다 방어량을 ')+weapon.guardBlock+t(' 더합니다.'),
      metal:t('금 패로 검을 휘두르면 강철 베기가 발동합니다. 기본 위력에 ')+weapon.slashBonus+t('을 더한 뒤 전투 위력을 적용합니다.'),
      water:t('수 패로 방어하면 미르의 체력을 회복합니다. 시작 방패는 방어할 때마다 체력을 ')+weapon.guardHeal+t(' 더 회복시킵니다.')
    }[element];
    $('starterTrait').textContent=t('미르 특성 · ')+label+t(' 패가 있을 때 ')+({water:t('방어하면 회복량'),earth:t('방어하면 방어량')}[element] ?? t('공격하면 공격력'))+' +'+traitBonus;
    $('openingHand').innerHTML=openingHand(element).map(key=>elementIcon(key)+elements[key][1]).join(' → ');
    $('starterFeeds').textContent=isEnglish?label+' feeds '+elements[feeds[element]][1]+' (+50 pp)':label+' → '+elements[feeds[element]][1]+' 상생 (+50%p)';
    $('starterChecks').textContent=isEnglish?label+' weakens '+elements[checks[element]][1]+' (−50 pp)':label+' → '+elements[checks[element]][1]+' 상극 (−50%p)';
    $('beginJourney').textContent=t('미르 · ')+label+t(' 기운으로 시작');
  }
  function start(element){
    const protagonist='hero';
    party={[protagonist]:createMember(protagonist,element)};
    $('effect').textContent='';
    pendingSupport=null;
    s={protagonist,job:{},stage:0,round:1,exchange:1,markedTarget:null,coverer:null,attackSupportSpent:false,bag:{[party[protagonist].gear]:1,token:1},equipped:{[protagonist]:{weapon:party[protagonist].gear}},yeonCoverUses:1,roundGuard:{},acted:new Set(),hp:{[protagonist]:baseStats.maxHp},heroQi:maxHeroQi(1),enemy:encounters[0].hp,elementTrace:null,vines:0,move:'attack',actor:protagonist,phase:null,outcome:'',history:[]};
    s.growth={[protagonist]:newGrowth(1)};
    refreshRoster();
    log(()=>t('홀로 청죽림에 들어섰다. ')+party[protagonist].name+' · '+elements[element][1]+t(' 기운'));
    prepareBattle();
  }
  function nextStage(){
    s.stage++;
    const recoveredQi=qiRecovery(10);
    s.heroQi+=recoveredQi;
    s.attackSupportSpent=false;
    pendingSupport=null;
    const enc=encounters[s.stage];
    s.round=1;s.exchange=1;s.markedTarget=null;s.coverer=null;s.roundGuard={};s.acted.clear();s.enemy=enc.hp;s.elementTrace=null;s.vines=0;s.move='attack';s.actor=Object.keys(s.hp).find(id=>s.hp[id]>0);s.outcome='';
    for(const id of Object.keys(s.hp)){
      if(s.hp[id]>0)s.hp[id]=Math.min(growthStats(id).maxHp,s.hp[id]+8);
    }
    log(()=>encounters[s.stage].area+t(' 도착 · ')+encounters[s.stage].foe+t(' 출현. 살아 있는 일행은 각자 체력을 최대 8 회복했다.')+' · '+party[s.protagonist].name+' '+t('내공 +')+recoveredQi);
    if(s.stage===1 && !party.yeon)recruitMember('yeon');
    else prepareBattle();
  }
  function recruitmentLevel(){
    if(s.hp[s.protagonist]>0)return s.growth[s.protagonist].level;
    return Math.max(...Object.keys(s.hp).filter(id=>s.hp[id]>0).map(id=>s.growth[id].level));
  }
  function nextLevelRecruit(){
    const level=recruitmentLevel();
    return party.yeon && levelRecruits.find(([id,required])=>!party[id] && level>=required);
  }
  function continueAfterVictory(){
    const next=nextLevelRecruit();
    if(next){
      recruitMember(next[0]);
    }else if(s.afterRecruit){
      const {screen,detail}=s.afterRecruit;
      delete s.afterRecruit;
      saveCheckpoint(screen,detail);
      openCheckpoint(screen,detail);
    }else if(s.outcome){
      saveCheckpoint('cleared');
      $('saveStatus').textContent=t(saveMessage);
      result.showModal();
    }else{
      prepareBattle();
    }
  }
  function recruitMember(recruit){
    const ally=createMember(recruit,pick());
    party[recruit]=ally;
    s.growth[recruit]=newGrowth(Math.max(1,recruitmentLevel()-2));
    s.hp[recruit]=growthStats(recruit).maxHp-(ally.wound ?? 0);
    s.equipped[recruit]={weapon:ally.gear};
    s.bag[ally.gear]=(s.bag[ally.gear] ?? 0)+1;
    if(!s.outcome && !s.afterRecruit)s.actor=recruit;
    refreshRoster();
    log(()=>ally.name+t(' 합류 · ')+elements[ally.element][1]+t(' 기운 · ')+moveLabels[ally.gear]);
    saveCheckpoint('arrival',recruit);
    showArrival(recruit);
  }
  function showArrival(id){
    const ally=party[id], [,label,tone,tile]=elements[ally.element];
    $('arrivalTitle').textContent=ally.name+t(' 합류');
    $('arrivalStory').textContent={
      yeon:t('늑대가 물러가자 죽림 너머에서 발소리가 들린다. “돌문까지, 같이 가도 될까?”'),
      sorin:t('부상당한 나루지기 소린이 손을 내민다. “나도 길을 알아. 이젠 함께 가자.”'),
      dam:t('길을 지키던 무인 담이 미르 곁에 선다. “이제부터 내게 등을 맡겨라.”'),
      jin:t('미르의 소식을 들은 검객 진이 찾아온다. “다음 싸움은 함께하지.”')
    }[id];
    $('arrivalAffinity').innerHTML=elementIcon(ally.element)+label+t(' 기운');
    $('arrivalAffinity').style.color=tone;
    $('arrivalAffinity').style.background=tile;
    $('arrivalGear').textContent=moveLabels[ally.gear]+' · Lv.'+s.growth[id].level;
    $('travelTogether').textContent=t('일행에 맞이하기');
    $('arrival').showModal();
    const traveler=Object.keys(s.hp).find(member=>member!==id && s.hp[member]>0);
    window.battleArt.arrival($('arrivalScene'),traveler,s.job[traveler],combatGear(traveler),id,items[ally.gear]);
  }
  function prepareBattle(){
    s.skillUsed={};
    s.preparing=true;
    deal();render();
    if(s.stage>0)saveCheckpoint('prepare');
    openInventory();
  }
  function sprite(kind){
    return '<span aria-hidden="true" class="game-sprite sprite-'+kind+'"></span>';
  }
  let inventoryOwner, inspectedItem, comparing=null, absorptionResult=null;
  function restoreEquipment(){
    // The bag includes worn copies. Reserve legal loadouts before reassigning legacy gear.
    const spare={...s.bag};
    const loadouts={};
    for(const [id,old] of Object.entries(s.equipped)){
      const key=Object.values(old).find(key=>items[key]?.kind===party[id].gear && spare[key]>0);
      if(key){loadouts[id]={weapon:key};spare[key]--;}
    }
    for(const [id,member] of Object.entries(party)){
      if(loadouts[id])continue;
      const candidates=Object.keys(spare).filter(key=>spare[key]>0 && items[key].kind===member.gear);
      const ranks={'일반':0,'희귀':1,'영웅':2};
      candidates.sort((a,b)=>ranks[items[b].grade]-ranks[items[a].grade] || items[b].level-items[a].level);
      const key=candidates[0] || member.gear;
      if(candidates.length)spare[key]--;
      else s.bag[key]=(s.bag[key] || 0)+1;
      loadouts[id]={weapon:key};
    }
    s.equipped=loadouts;
  }
  function activeKey(id){return s.equipped[id].weapon;}
  function compatible(id,item){return item?.kind===party[id].gear;}
  function combatGear(id){return items[activeKey(id)];}
  function meetsGearRequirement(id,kind){return !kind || combatGear(id).kind===kind;}
  function renderProfile(){
    const id=inventoryOwner, growth=s.growth[id], person=party[id];
    const roster=$('profileRoster');
    for(const member of Object.keys(s.hp)){
      let button=roster.querySelector('[data-owner="'+member+'"]');
      if(!button){
        button=document.createElement('button');
        button.type='button';
        button.dataset.owner=member;
        roster.append(button);
      }
      button.innerHTML=elementIcon(party[member].element)+party[member].name;
      button.setAttribute('aria-pressed',member===id);
    }
    $('profileName').innerHTML=elementIcon(person.element)+memberLabel(id);
    $('profileClass').textContent=s.job[id]?jobs[s.job[id]].name:t('전직 전');
    $('profileXP').max=nextLevelXP(growth.level);
    $('profileXP').value=growth.xp;
    $('profileXPText').textContent=growth.xp+' / '+nextLevelXP(growth.level);
    window.battleArt.previewOutfit($('profilePortrait'),id,s.job[id],combatGear(id));
    const key=activeKey(id), gear=items[key];
    $('profileSlots').innerHTML='<button type="button" data-item="'+key+'" class="profile-slot" data-slot="weapon" data-filled="true" data-grade="'+gear.grade+'"><small>'+t('전용 무기')+'</small>'+
      sprite(gear.kind)+'<b>'+itemName(gear)+(gear.level===1?' · Lv.1':'')+'</b></button>';
    const stats=growthStats(id);
    const armorBlock=gear.guardBlock ?? 0;
    $('profileStats').innerHTML=Object.entries(statLabels).map(([key,label])=>{
      const bonus=key==='defense' && armorBlock?' <small class="gear-delta gain" title="'+t('방어구')+'">+'+armorBlock+'</small>':'';
      return '<div><dt>'+label+'</dt><dd>'+stats[key]+bonus+'</dd></div>';
    }).join('');
    $('profilePoints').textContent=t('미배분 포인트')+' · '+growth.points+'P';
  }
  $('profileRoster').onclick=event=>{
    const member=event.target.closest('button[data-owner]');
    if(!member)return;
    inventoryOwner=member.dataset.owner;
    inspectedItem=activeKey(inventoryOwner);
    comparing=null;
    absorptionResult=null;
    renderInventory(inventoryOwner);
  };
  $('profileSlots').onclick=event=>{
    const slot=event.target.closest('button[data-item]');
    if(slot){
      inspectItem(slot.dataset.item);
      $('itemInspection').scrollIntoView({block:'nearest'});
    }
  };
  function basicGearAttack(id,item){
    return growthStats(id).attack+item.bonus+(item.kind==='spear'?1:0);
  }
  function gearProfile(id,item){
    const element=weaponElements[item.kind];
    return elementIcon(element)+elements[element][1]+' · '+t(elementRoles[element])+' · Lv.'+item.level+
      (compatible(id,item)?'<br>'+party[id].name+' · '+t('기본 공격력')+' '+basicGearAttack(id,item):'')+
      ' ('+(isEnglish?'Gear bonus':'장비 보너스')+' +'+item.bonus+')';
  }
  function gearStatRows(id,current,candidate){
    const stats=candidate.kind==='armor'?[]:[
      [t('기본 공격력'),basicGearAttack(id,current || combatGear(id)),basicGearAttack(id,candidate)]
    ];
    for(const [key,label] of [
      ['bonus',t('공격 보너스')],
      ['guardBlock',isEnglish?'Block on guard':'방어 시 추가 방어량'],
      ['guardHeal',isEnglish?'Healing on guard':'방어 시 장비 회복량'],
      ['vineDuration',isEnglish?'Entangle (exchanges)':'덩굴 지속 (공방)'],
      ['slashBonus',isEnglish?'Steel Slash bonus':'강철 베기 보너스'],
      ['igniteBonus',isEnglish?'Ignition bonus':'점화 보너스']
    ]){
      const from=current?.[key] ?? 0, to=candidate[key] ?? 0;
      if(from || to)stats.push([label,from,to]);
    }
    return stats;
  }
  function statDelta(from,to){
    const delta=to-from;
    if(!delta)return '';
    return '<b class="gear-delta '+(delta>0?'gain':'loss')+'">'+
      (delta>0?'+':'−')+Math.abs(delta)+'</b>';
  }
  function gearChangeSummary(id,candidate){
    if(!compatible(id,candidate))return '<div class="gear-comparison">'+elements[weaponElements[candidate.kind]][1]+' · '+t('해당 오행 전용')+'</div>';
    const current=combatGear(id);
    if(current===candidate)return '<div class="gear-comparison">'+t('현재 장착')+' · '+party[id].name+'</div>';
    const changes=gearStatRows(id,current,candidate).filter(([,from,to])=>from!==to);
    const rows=changes.map(([label,from,to])=>
      '<div class="gear-change"><span>'+label+'</span><span>'+from+' → '+to+'</span>'+statDelta(from,to)+'</div>');
    return '<div class="gear-comparison"><small>'+party[id].name+' · '+t('현재 장착')+' · '+(current?itemName(current):t('빈 슬롯'))+'</small>'+
      (rows.join('') || (isEnglish?'No stat changes':'능력치 변화 없음'))+'</div>';
  }
  const itemTip=$('itemTooltip');
  let tipAnchor=null;
  function hideItemTip(){
    if(tipAnchor)tipAnchor.removeAttribute('aria-describedby');
    tipAnchor=null;
    itemTip.hidden=true;
  }
  function showItemTip(card){
    if(!inventory.open || gearDrag?.active || tipAnchor===card)return;
    hideItemTip();
    const id=inventoryOwner;
    const item=items[card.dataset.item || activeKey(card.dataset.owner)];
    if(!item)return;
    itemTip.dataset.grade=item.grade || '';
    const profile=item.kind?gearProfile(id,item):(isEnglish?'Consumable':'소모품');
    itemTip.innerHTML='<strong>'+itemName(item)+'</strong><div>'+profile+'</div><p>'+itemEffect(item)+'</p>'+
      (item.kind?gearChangeSummary(id,item):'');
    itemTip.hidden=false;
    const r=card.getBoundingClientRect(), box=itemTip.getBoundingClientRect(), gap=6;
    const x=Math.max(gap,Math.min(r.left+(r.width-box.width)/2,innerWidth-box.width-gap));
    const above=r.top-box.height-gap;
    const y=above>=gap?above:Math.max(gap,Math.min(r.bottom+gap,innerHeight-box.height-gap));
    itemTip.style.left=x+'px';
    itemTip.style.top=y+'px';
    tipAnchor=card;
    card.setAttribute('aria-describedby',itemTip.id);
  }
  const inventoryCard='button[data-item],button[data-owner]';
  inventory.addEventListener('pointerover',e=>{
    const card=e.target.closest(inventoryCard);
    if(card && e.pointerType!=='touch')showItemTip(card);
  });
  inventory.addEventListener('pointerout',e=>{
    if(tipAnchor?.contains(e.target) && !tipAnchor.contains(e.relatedTarget))hideItemTip();
  });
  inventory.addEventListener('focusin',e=>{
    if(e.target.matches(inventoryCard) && e.target.matches(':focus-visible'))showItemTip(e.target);
  });
  inventory.addEventListener('focusout',e=>{if(e.target===tipAnchor)hideItemTip();});
  inventory.addEventListener('keydown',e=>{
    if(e.key==='Escape' && tipAnchor){e.preventDefault();hideItemTip();}
  });
  inventory.addEventListener('scroll',hideItemTip);
  inventory.addEventListener('close',hideItemTip);
  window.addEventListener('resize',hideItemTip);
  function openInventory(id=s.actor){
    inventoryOwner=id;
    inspectedItem=activeKey(inventoryOwner);
    comparing=null;
    absorptionResult=null;
    $('profileRoster').replaceChildren();
    renderInventory(id);
    inventory.showModal();
    inventory.scrollTop=0;
  }
  function isAttackMove(){
    return s.move==='attack' || (s.move==='skill' && jobs[s.job[s.actor]]?.action==='attack');
  }
  function eligibleSupport(id){
    return id!==s.protagonist && id!==s.actor && s.hp[id]>0;
  }
  function canPickSupport(){
    return !inputLocked() && canAct(s.actor) && isAttackMove() && !evaluateHand(s.hand).triple && !s.attackSupportSpent && Boolean(party.yeon);
  }
  function renderSupportPicker(){
    const hand=evaluateHand(s.hand);
    const options=[null,...Object.keys(party).filter(id=>id!==s.protagonist)];
    $('supportChoices').replaceChildren(...options.map(id=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='outline';
      button.dataset.support=id || '';
      button.setAttribute('aria-pressed',id===pendingSupport);
      const member=party[id];
      button.innerHTML=id?elementIcon(member.element)+member.name+' · '+elements[member.element][1]:t('지원 없음');
      const damage=document.createElement('small');
      button.disabled=Boolean(id && !eligibleSupport(id));
      damage.textContent=button.disabled?t(s.hp[id]>0?'이번 공격 담당':'전투 불능'):
        t('예상 피해')+' '+forecast(hand,id).damage;
      button.append(damage);
      return button;
    }));
  }
  $('supportChoices').onclick=event=>{
    const button=event.target.closest('button[data-support]');
    if(!button || !$('supportPicker').open || !canPickSupport())return;
    const id=button.dataset.support || null;
    if(id && !eligibleSupport(id))return;
    pendingSupport=id;
    $('supportPicker').close();
    render();
    $('act').focus({preventScroll:true});
  };
  $('closeSupport').onclick=()=>$('supportPicker').close();
  function spendAttackSupport(){
    s.attackSupportSpent=true;
    if(!saveRevision)return;
    const checkpoint=JSON.parse(saveRevision);
    if(checkpoint.screen==='prepare' && checkpoint.state.stage===s.stage){
      checkpoint.state.attackSupportSpent=true;
      writeCheckpoint(checkpoint);
    }
  }
  function renderInventory(absorbOwner=$('absorbMember').value){
    clearGearDrag();
    hideItemTip();
    $('inventoryContext').textContent=s.preparing
      ?encounters[s.stage].area+' · '+encounters[s.stage].foe+' ('+elements[encounters[s.stage].element][1]+') · '+(isEnglish?'Drag a matching weapon onto the slot or tap to compare.':'같은 오행의 무기를 슬롯에 끌어 놓거나 눌러서 비교하세요.')
      :t('전투 중에는 장착한 장비가 고정됩니다.');
    if(s.stage===1 && s.preparing){
      $('inventoryContext').textContent+=' '+t('첫 턴의 무료 패는 두 번 모두 상생해 슬롯 위력 200%로 시작합니다. 목 활은 토 속성 석갑수에게 피해 1.5배를 줍니다.');
    }
    $('inventoryDone').textContent=s.preparing?t('장착 확정 · 전투 시작'):t('전장으로 돌아가기');
    const target=$('absorbMember');
    target.replaceChildren(...Object.keys(s.hp).map(id=>new Option(memberLabel(id),id)));
    target.value=absorbOwner;
    $('comparison').hidden=!comparing;
    $('inventoryDone').disabled=Boolean(comparing);
    const roster=Object.keys(s.hp);
    renderProfile();
    $('bagItems').replaceChildren(...Object.entries(items).filter(([key])=>s.bag[key]>0).map(([key,item])=>{
      const row=document.createElement('li'),card=document.createElement('button');
      card.type='button';card.dataset.item=key;
      if(s.preparing && s.hp[inventoryOwner]>0 && compatible(inventoryOwner,item) && activeKey(inventoryOwner)!==key)card.dataset.movable='true';
      card.dataset.grade=item.grade || '';
      if(item.kind && !compatible(inventoryOwner,item))card.classList.add('other-element');
      card.setAttribute('aria-pressed',key===inspectedItem);
      const owners=roster.filter(id=>activeKey(id)===key).map(id=>party[id].name);
      const ownership=owners.length?t(' 장착 · ')+owners.join(', '):'';
      card.setAttribute('aria-label',itemName(item)+' × '+s.bag[key]+ownership);
      card.innerHTML='<span class="item-art">'+sprite(item.kind || 'token')+'<b class="stack">×'+s.bag[key]+'</b></span><span class="item-caption">'+
        (item.kind?elementIcon(weaponElements[item.kind])+moveLabels[item.kind]:item.name)+'</span><small>'+
        (item.kind?t(item.grade)+' · Lv.'+item.level:(isEnglish?'Consumable':'소모품'))+'</small>';
      if(owners.length){
        const worn=document.createElement('span');worn.className='worn';worn.textContent='✓';
        card.querySelector('.item-art').append(worn);
      }
      row.append(card);return row;
    }));
    const inspection=$('itemInspection');
    inspection.hidden=Boolean(comparing);
    if(comparing)renderComparison(comparing.id,comparing.key);
    else{
      const item=items[inspectedItem], owners=roster.filter(id=>activeKey(id)===inspectedItem);
      inspection.dataset.grade=item.grade || '';
      inspection.innerHTML=sprite(item.kind || 'token')+'<div><strong>'+itemName(item)+'</strong><p>'+itemEffect(item)+'</p><small>'+
        (item.kind?gearProfile(inventoryOwner,item):'')+(owners.length?'<br>'+t('현재 장착')+' · '+owners.map(id=>party[id].name).join(', '):'')+'</small>'+
        (item.kind && inspectedItem!==activeKey(inventoryOwner)?gearChangeSummary(inventoryOwner,item):'')+'</div>';
    }
    renderAbsorption();
  }
  // Only the item artwork captures touch drags; card captions remain scrollable.
  let gearDrag=null, dragFrame=0, skipGearClick=false;
  const ghost=$('dragGear');
  function clearGearDrag(){
    if(!gearDrag)return;
    const {card,pointer,slot}=gearDrag;
    gearDrag=null;
    cancelAnimationFrame(dragFrame);
    if(card.hasPointerCapture(pointer))card.releasePointerCapture(pointer);
    card.classList.remove('drag-source');
    slot.classList.remove('drop-ready','drop-over');
    ghost.hidden=true;
  }
  function slotUnderPointer(drag){
    return drag.slot.contains(document.elementFromPoint(drag.x,drag.y));
  }
  function paintGearDrag(){
    const drag=gearDrag;
    if(!drag || !drag.active)return;
    const bounds=inventory.getBoundingClientRect();
    const top=inventory.querySelector('.language-header').getBoundingClientRect().bottom;
    if(drag.x>=bounds.left && drag.x<=bounds.right){
      if(drag.y<top+20)inventory.scrollTop-=8;
      else if(drag.y>bounds.bottom-32)inventory.scrollTop+=8;
    }
    drag.slot.classList.toggle('drop-over',slotUnderPointer(drag));
    ghost.style.transform='translate('+Math.round(drag.x-20)+'px,'+Math.round(drag.y-34)+'px)';
    dragFrame=requestAnimationFrame(paintGearDrag);
  }
  inventory.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0)return;
    skipGearClick=false;
    const card=event.target.closest('#bagItems [data-movable]');
    if(!card || (event.pointerType==='touch' && !event.target.closest('.item-art')))return;
    const key=card.dataset.item;
    gearDrag={card,key,pointer:event.pointerId,x:event.clientX,y:event.clientY,active:false,
      slot:$('profileSlots').querySelector('[data-slot="weapon"]')};
  });
  window.addEventListener('pointermove',event=>{
    const drag=gearDrag;
    if(!drag || event.pointerId!==drag.pointer)return;
    if(!drag.active && Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<6)return;
    drag.x=event.clientX;drag.y=event.clientY;
    if(!drag.active){
      drag.active=true;skipGearClick=true;
      hideItemTip();
      drag.card.setPointerCapture(drag.pointer);
      drag.card.classList.add('drag-source');
      drag.slot.classList.add('drop-ready');
      ghost.innerHTML=sprite(items[drag.key].kind);
      ghost.hidden=false;
      paintGearDrag();
    }
  });
  window.addEventListener('pointerup',event=>{
    const drag=gearDrag;
    if(!drag || event.pointerId!==drag.pointer)return;
    drag.x=event.clientX;drag.y=event.clientY;
    const landed=drag.active && slotUnderPointer(drag);
    clearGearDrag();
    if(landed)equip(inventoryOwner,drag.key);
  });
  window.addEventListener('pointercancel',event=>{
    if(event.pointerId===gearDrag?.pointer)clearGearDrag();
  });
  window.addEventListener('blur',clearGearDrag);
  inventory.addEventListener('close',clearGearDrag);
  inventory.addEventListener('keydown',event=>{
    if(event.key==='Escape' && gearDrag){event.preventDefault();clearGearDrag();}
  });
  inventory.addEventListener('click',event=>{
    if(skipGearClick && event.detail){
      event.stopImmediatePropagation();event.preventDefault();skipGearClick=false;
    }
  },true);
  function absorptionPlan(id){
    const key=activeKey(id), weapon=items[key];
    const next=items[nextWeaponKey(weapon)];
    const owners=Object.values(s.equipped).flatMap(loadout=>Object.values(loadout));
    const materials=Object.keys(s.bag)
      .filter(k=>items[k].kind===weapon.kind && items[k].grade===weapon.grade)
      .sort((a,b)=>items[a].level-items[b].level);
    let available=0;
    const consume=[];
    for(const k of materials){
      const spare=s.bag[k]-owners.filter(equipped=>equipped===k).length;
      available+=spare;
      for(let n=0;n<spare && consume.length<absorptionCost;n++)consume.push(k);
    }
    return {key,weapon,next,available,consume};
  }
  function renderAbsorption(){
    const id=$('absorbMember').value;
    const {weapon,next,available,consume}=absorptionPlan(id);
    $('absorbResult').textContent=absorptionResult?absorptionResult():'';
    const name=item=>t(item.grade)+' '+moveLabels[item.kind]+' Lv.'+item.level;
    $('absorbPreview').textContent=next?name(weapon)+' → '+name(next):name(weapon)+t(' · 최고 레벨');
    const stat=weapon.kind==='armor'?[t('방어량'),'guardBlock']:weapon.kind==='shield'?[t('회복량'),'guardHeal']:[t('공격 보너스'),'bonus'];
    $('absorbEffect').textContent=next?stat[0]+' +'+weapon[stat[1]]+' → +'+next[stat[1]]+' · '+itemEffect(next):'';
    const spent=consume.map(k=>'Lv.'+items[k].level).join(', ');
    $('absorbMaterials').textContent=next?t('미장착 ')+t(weapon.grade)+' '+moveLabels[weapon.kind]+' '+available+t('개 / 필요 ')+absorptionCost+t('개')+(consume.length===absorptionCost?t(' · 소모할 장비 ')+spent:''):'';
    $('absorbWeapon').disabled=!s.preparing || !s.hp[id] || Boolean(comparing) || !next || consume.length<absorptionCost;
  }
  function absorbWeapon(){
    const id=$('absorbMember').value;
    if(!inventory.open || !s.preparing || comparing || !s.hp[id])return;
    const {key,weapon,next,consume}=absorptionPlan(id);
    if(!next || consume.length!==absorptionCost)return;
    const nextKey=nextWeaponKey(weapon);
    for(const material of consume)s.bag[material]--;
    s.bag[key]--;
    s.bag[nextKey]=(s.bag[nextKey] ?? 0)+1;
    s.equipped[id].weapon=nextKey;
    if(inspectedItem===key && (id===inventoryOwner || !s.bag[key]))inspectedItem=nextKey;
    if(!s.bag[inspectedItem])inspectedItem=activeKey(inventoryOwner);
    absorptionResult=()=>party[id].name+' · '+itemName(next)+(weapon.grade!==next.grade?t(' 승급'):t(' 성장'));
    log(absorptionResult);
    renderInventory();render();
  }
  function inspectItem(key){
    const id=inventoryOwner;
    inspectedItem=key;
    const canCompare=s.preparing && s.hp[id]>0 && compatible(id,items[key]) && s.bag[key]>0 && key!==activeKey(id);
    comparing=canCompare?{id,key}:null;
    renderInventory();
  }
  function renderComparison(id,key){
    const current=items[activeKey(id)], candidate=items[key];
    $('compareTitle').textContent=party[id].name+t('의 장비 비교');
    const rows=[
      [t('장비'),current?itemName(current):t('빈 슬롯'),itemName(candidate)],
      [isEnglish?'Element':'오행',current?elements[weaponElements[current.kind]][1]:'—',elements[weaponElements[candidate.kind]][1]],
      [t('역할'),current?t(elementRoles[weaponElements[current.kind]]):'—',t(elementRoles[weaponElements[candidate.kind]])],
      ...gearStatRows(id,current,candidate).map(([label,from,to])=>[label,from,to+' '+statDelta(from,to)]),
      [t('효과'),current?itemEffect(current):'—',itemEffect(candidate)]
    ];
    $('compareRows').replaceChildren(...rows.map(([label,left,right])=>{
      const row=document.createElement('tr');
      row.innerHTML='<th scope="row">'+label+'</th><td>'+left+'</td><td>'+right+'</td>';
      if(label===t('장비')){
        if(current)row.cells[1].insertAdjacentHTML('afterbegin',sprite(current.kind));
        row.cells[2].insertAdjacentHTML('afterbegin',sprite(candidate.kind));
      }
      return row;
    }));
    const other=swapOwner(key);
    $('equipCandidate').textContent=other
      ?(current?party[other].name+t('과 장비 교환'):isEnglish?'Equip from '+party[other].name:party[other].name+'에게서 가져와 장착'):t('후보 장비 장착');
  }
  function swapOwner(key){
    const owners=Object.keys(s.hp).filter(id=>activeKey(id)===key);
    return owners.length>=s.bag[key]?owners[0]:null;
  }
  function equip(id,weapon){
    if(!s.preparing || !s.hp[id] || !compatible(id,items[weapon]) || !(s.bag[weapon]>0))return;
    const other=swapOwner(weapon);
    if(other)s.equipped[other].weapon=activeKey(id);
    s.equipped[id].weapon=weapon;
    inspectedItem=weapon;
    comparing=null;
    renderInventory();render();
  }
  function attack(){
    const options=encounters[s.stage].attacks;return options[(s.exchange-1)%options.length];
  }
  function soloStrike(target,guard=s.roundGuard[target] ?? 0){
    const foe=encounters[s.stage];
    const [technique,base]=foe.solo ?? foe.attacks[0];
    const match=damageMatch(foe.element,party[target].element);
    const incoming=Math.round(base*match.factor);
    const blocked=Math.min(incoming,guard);
    return {technique,incoming,blocked,damage:incoming-blocked,match};
  }
  function forecast({finalPower,triple},supportId=pendingSupport){
    const effect=tripleEffects[triple];
    const bypass=triple && {kind:'none',label:t('상성 무시'),description:t('삼연으로 전투 위력 300% 고정'),change:0,factor:1};
    const actor=party[s.actor];
    const weapon=combatGear(s.actor);
    const support=!triple && !s.attackSupportSpent && isAttackMove() && eligibleSupport(supportId)?party[supportId]:null;
    const path=[{name:t('셋째 패'),shortName:t('셋째 패'),element:s.hand[2]}];
    if(support)path.push({support:true,name:t('지원 ')+support.name,shortName:support.name,element:support.element});
    path.push(
      {name:t('행동 ')+actor.name,shortName:actor.name,element:actor.element},
      {name:itemName(weapon),shortName:t('장비'),element:(weaponElements[weapon.kind] || party[s.actor].element)}
    );
    const relations=path.slice(1).map((node,i)=>bypass || elementRelation(path[i].element,node.element));
    const pathPowers=[finalPower];
    for(const relation of relations)pathPowers.push(pathPowers[pathPowers.length-1]+relation.change);
    const combatPower=Math.max(0,pathPowers[pathPowers.length-1]);
    const stats=growthStats(s.actor);
    const skill=s.move==='skill'?jobs[s.job[s.actor]]:null;
    const trait=characterTrait(actor.element,skill?.action ?? s.move,s.hand);
    const attackPower=stats.attack+weapon.bonus+(trait==='attack'?traitBonus:0);
    const has=key=>s.hand.includes(key);
    const scaled=(key,base)=>has(key)?Math.round(base*combatPower/100):0;
    const foe=encounters[s.stage];
    const incomingMatch=damageMatch(foe.element,actor.element);
    const [,baseAttack]=attack();
    const incoming=Math.round(baseAttack*incomingMatch.factor);
    let vineHit=null;
    let baseDamage=0, heal=0, block=0, vinesAfter=Math.max(0,s.vines-1), title='', note='';
    const guarding=(skill?.action ?? s.move)==='guard';
    const element=weaponElements[weapon.kind];
    const elementalAction=has(element) && (elementRoles[element]==='공격'?isAttackMove():guarding);
    const linkFrom=elementalAction && linkEffects[element] && feeds[s.elementTrace?.element]===element?s.elementTrace:null;
    const nextTrace=elementalAction && traceNames[element]?{element,actor:s.actor}:null;
    const linkEffect=linkFrom?linkEffects[element]:null;
    const linkBonus=linkEffect?.bonus ?? 0;
    let healTarget=skill && s.job[s.actor]==='warden' && s.hp[s.protagonist]>0?s.protagonist:s.actor;
    if(skill?.aid){
      const living=Object.keys(s.hp).filter(id=>s.hp[id]>0);
      const fraction=id=>s.hp[id]/growthStats(id).maxHp;
      healTarget=living.reduce((lowest,id)=>fraction(id)<fraction(lowest)?id:lowest,s.actor);
    }
    const canIntercept=s.markedTarget && s.markedTarget!==s.actor && s.hp[s.markedTarget]>0 && !s.coverer;
    const skillCover=Boolean(skill && canIntercept && (skill.intercept || (s.job[s.actor]==='warden' && s.markedTarget===s.protagonist)));
    const missingHp=growthStats(healTarget).maxHp-s.hp[healTarget];
    heal=Math.min(effect?.heal ?? 0,missingHp);
    if(skill && s.job[s.actor]==='warden'){
      heal=Math.min(heal+stats.healing,missingHp);
      title=actor.name+' · '+skill.skill;
      note=party[healTarget].name+t(' 회복 +')+heal+(skillCover?' · '+party[s.protagonist].name+t('의 단독 공격을 대신 받는다.'):'');
    }else if(skill && s.job[s.actor]==='mystic'){
      title=actor.name+' · '+skill.skill;
      note=t('내공 +')+qiRecovery(10)+t(' · 다음 공방 첫 패에 목 기운을 남긴다.');
    }else if(s.move==='cover'){
      title=actor.name+' · '+actor.cover;
      note=t('이번 공방의 적 공격을 견디면 동료의 턴 종료 단독 공격을 대신 맞는다.');
    }else if(guarding){
      block=(skill?.extraBlock ?? 0)+stats.defense+(weapon.guardBlock ?? 0)+scaled('earth',4)+(trait==='defense'?traitBonus:0)+(element==='earth'?linkBonus:0);
      const recovery=(weapon.guardHeal ?? 0)+scaled('water',stats.healing)+(trait==='healing'?traitBonus:0)+(element==='water'?linkBonus:0);
      heal=Math.min(heal+recovery+(skill?.aid?stats.healing:skill?.extraHeal ?? 0),missingHp);
      title=actor.name+' · '+(skill?.skill ?? t('기운 갈무리'));note=t('방어량 ')+(block+(effect?.block ?? 0))+(skillCover?' · '+party[s.markedTarget].name+t(' 엄호'):'');
      if(heal || has('water') || weapon.guardHeal)note+=' · '+party[healTarget].name+t(' 회복 +')+heal;
    }else if(weapon.kind==='bow'){
      const root=has('wood');
      if(root){
        vineHit='bind';
        vinesAfter=Math.max(vinesAfter,weapon.vineDuration+linkBonus,effect?.duration ?? 0);
      }
      const base=attackPower+(root?2:0);
      baseDamage=base+(skill?6:0);
      title=actor.name+(skill?' · '+skill.skill:root?t(' · 덩굴 화살'):t(' · 기본 사격'));
      note=skill?skill.effect:root?(isEnglish?'Vines · '+exchanges(vinesAfter):'적 덩굴 '+vinesAfter+'공방'):t('목 패가 없어 보통 화살을 쏜다.');
    }else if(weapon.kind==='spear'){
      const fire=Boolean(skill) || has('fire'); const combo=s.vines&&fire;
      if(combo){
        vineHit='ignite';
        vinesAfter=0;
      }
      const base=attackPower+(combo?14+weapon.igniteBonus:4)+(skill?4:0);
      baseDamage=fire?base:attackPower+1;
      title=actor.name+' · '+(skill?skill.skill+(combo?t(' · 덩굴 점화'):''):combo?t('목생화 · 덩굴 점화'):fire?t('불꽃 찌르기'):t('기본 찌르기'));
      note=skill?skill.effect:combo?t('화 창의 불이 목 활의 덩굴을 타고 번진다.'):fire?t('화 기운을 창끝에 싣는다.'):t('화 패가 없어 보통 창격을 쓴다.');
    }else if(weapon.kind==='sword'){
      const finisher=s.enemy<=foe.hp/2?(skill?.finishBonus ?? 0):0;
      const base=attackPower+weapon.slashBonus+(skill?.slash ?? 0)+finisher+linkBonus;
      baseDamage=skill || has('metal')?base:attackPower;
      block=skill?.parry ?? 0;
      title=actor.name+' · '+(skill?.skill ?? (has('metal')?t('강철 베기'):t('기본 베기')));
      note=skill?.effect ?? (has('metal')?itemEffect(weapon):t('금 패가 없어 기본 베기를 쓴다.'));
    }else{
      baseDamage=attackPower;
      title=actor.name+(weapon.kind==='shield'?t(' · 방패 밀치기'):t(' · 몸통 밀치기'));
      note=itemEffect(weapon);
    }
    if(effect?.duration){
      vineHit='bind';
      vinesAfter=Math.max(vinesAfter,effect.duration);
    }
    block+=effect?.block ?? 0;
    let linkLabel='';
    if(linkFrom){
      const unit=element==='wood'?(isEnglish?' exchange':'공방'):'';
      linkLabel=t(linkEffect.name)+' ('+t(linkEffect.stat)+' +'+linkBonus+unit+')';
      title+=' · '+linkLabel;
    }
    const targetRelation=bypass || damageMatch((weaponElements[weapon.kind] || party[s.actor].element),foe.element);
    const damageFactor=targetRelation.factor;
    const beforeAffinity=Math.round(baseDamage*combatPower/100)+(effect?.damage ?? 0);
    const damage=Math.round(beforeAffinity*damageFactor);
    const interrupted=damage>0 && damage>=s.enemy;
    const blocked=Math.min(incoming,block);
    const counterCancelled=Boolean(effect?.cancelCounter);
    const received=interrupted || counterCancelled?0:incoming-blocked;
    const traitLabel=trait?elements[actor.element][1]+t(' 특성 · ')+(trait==='attack'?t('공격력'):trait==='defense'?t('방어량'):t('회복량'))+' +'+traitBonus:'';
    return {triple,counterCancelled,supportId:support?supportId:null,guarding,traitLabel,damage,heal,healTarget,skillCover,block,vineHit,vinesAfter,linkFrom,linkLabel,nextTrace,title,note,received,path,relations,pathPowers,combatPower,targetRelation,damageFactor,beforeAffinity,incomingMatch,incoming,blocked,interrupted};
  }
  function powerDelta(points){
    const sign=points>0?'+':points<0?'−':'±';
    return sign+Math.abs(points)+(isEnglish?' pp':'%p');
  }
  function renderAffinity(action){
    const chain=[], compact=[];
    const foe=encounters[s.stage];
    const path=[...action.path,{name:foe.foe,shortName:isEnglish?'Foe':'적',element:foe.element}];
    path.forEach((node,i)=>{
      if(i>0){
        const atTarget=i===path.length-1;
        const r=atTarget?action.targetRelation:action.relations[i-1];
        const mark=document.createElement('span');
        mark.className='affinity-mark';
        mark.dataset.kind=r.kind;
        if(atTarget)mark.classList.add('damage-factor');
        const amount=document.createElement('b');
        amount.textContent=atTarget?'×'+action.damageFactor:powerDelta(r.change);
        mark.append(r.label,amount);
        mark.title=r.description;
        chain.push(mark);
        const arrow=document.createElement('button');
        arrow.type='button';
        arrow.setAttribute('aria-controls','pathHint');
        arrow.setAttribute('aria-expanded','false');
        arrow.className='path-arrow';
        arrow.dataset.kind=r.kind;
        if(atTarget)arrow.classList.add('to-foe');
        if(r.kind!=='none'){
          const word=document.createElement('span');
          word.className='path-word';
          word.textContent=r.label;
          arrow.append(word);
        }
        const direction=document.createElement('span');
        direction.className='path-direction';
        direction.textContent=r.kind==='none'?'⇢':'→';
        arrow.append(direction);
        const value=document.createElement('b');
        value.className='path-value';
        value.textContent=amount.textContent;
        arrow.append(value);
        const {pathPowers}=action;
        const change=atTarget
          ?t('피해 ')+action.beforeAffinity+' → '+action.damage+' (×'+action.damageFactor+')'
          :(isEnglish?'Power ':'위력 ')+pathPowers[i-1]+'% → '+pathPowers[i]+'% ('+amount.textContent+')';
        const floorNote=!atTarget && i===action.path.length-1 && pathPowers[i]<0
          ?(isEnglish?' · Final power 0%':' · 최종 위력 0%'):'';
        arrow.dataset.hint=r.description+' · '+change+floorNote;
        arrow.setAttribute('aria-label',path[i-1].name+' → '+node.name+' · '+arrow.dataset.hint);
        compact.push(arrow);
      }
      const card=document.createElement('span');
      card.className='affinity-node';
      card.innerHTML='<small>'+node.name+'</small><b>'+elementIcon(node.element)+elements[node.element][1]+'</b>';
      if(i<action.path.length){
        const power=document.createElement('span');
        power.className='node-power';
        power.textContent=action.pathPowers[i]+'%';
        card.append(power);
      }
      chain.push(card);
      const badge=document.createElement('span');
      badge.className='path-badge';
      badge.innerHTML=elementIcon(node.element);
      badge.append(node.shortName);
      badge.title=node.name+' · '+elements[node.element][1];
      compact.push(badge);
    });
    $('affinityPath').replaceChildren(...chain);
    closePathHint();
    $('mobilePathTrack').replaceChildren(...compact);
    const support=action.path[1].support?action.path[1]:null;
    // The support segment covers tile → supporter → actor. The gear link follows separately.
    const supportChange=support?action.pathPowers[2]-action.pathPowers[0]:0;
    const gearChange=action.pathPowers[action.pathPowers.length-1]-action.pathPowers[support?2:0];
    const supportLabel=support?t('지원 ')+support.shortName:s.attackSupportSpent?t('지원 사용 완료'):party.yeon?t('＋ 지원'):t('지원 없음');
    for(const summary of [$('combatPower'),$('mobilePower')]){
      const start=document.createElement('span'), end=document.createElement('span');
      if(action.triple){
        start.textContent=(isEnglish?'Combat ':'전투 ')+action.combatPower+'%';
        end.textContent=t(tripleEffects[action.triple].label);
        summary.replaceChildren(start,document.createTextNode(t('상성 무시')),end);
        continue;
      }
      start.textContent=t('슬롯 ')+action.pathPowers[0]+'%';
      const middle=document.createElement(party.yeon?'button':'span');
      middle.textContent=supportLabel+(support?' '+powerDelta(supportChange):party.yeon?' '+(s.attackSupportSpent?'0/1':'1/1'):'');
      if(support){
        middle.title=action.path.slice(0,3).map(node=>node.name).join(' → ')+' · '+
          action.relations.slice(0,2).map(relation=>powerDelta(relation.change)).join(' / ');
      }
      if(party.yeon){
        middle.type='button';
        middle.className='support-link';
        middle.disabled=!canPickSupport();
        middle.classList.toggle('empty',!support && !s.attackSupportSpent);
        middle.setAttribute('aria-haspopup','dialog');
        middle.setAttribute('aria-label',t('동료 지원')+' · '+middle.textContent);
        middle.onclick=()=>{
          if(!canPickSupport())return;
          renderSupportPicker();
          $('supportPicker').showModal();
        };
      }
      middle.dataset.kind=supportChange>0?'feeds':supportChange<0?'checks':'none';
      const gear=document.createElement('span');
      gear.textContent=(support?t('장비'):isEnglish?'Actor/gear':'행동·장비')+' '+powerDelta(gearChange);
      gear.dataset.kind=gearChange>0?'feeds':gearChange<0?'checks':'none';
      end.textContent=(isEnglish?'Combat ':'전투 ')+action.combatPower+'%';
      summary.replaceChildren(start,middle,gear,end);
    }
    const weapon=combatGear(s.actor);
    $('targetWeapon').innerHTML=elementIcon((weaponElements[weapon.kind] || party[s.actor].element))+itemName(weapon);
    $('targetFoe').textContent=foe.foe+'('+elements[foe.element][1]+')';
    const mark=$('targetRelation');
    mark.dataset.kind=action.targetRelation.kind;
    mark.textContent=action.targetRelation.label+' ×'+action.damageFactor;
    mark.title=action.targetRelation.description;
    $('damageResult').textContent=t('피해 ')+action.beforeAffinity+' → '+action.damage;
  }
  function render(){
    const hand=evaluateHand(s.hand);
    const enc=encounters[s.stage],step=s.phase;
    const f=step?step.forecasts[language]:forecast(hand);
    const phaseText=step?step.label[language]:'';
    if(step){
      $('effect').textContent=(step.detail ?? step.label)[language];
      $('live').textContent=phaseText+(step.detail?' · '+step.detail[language]:'');
    }
    $('chapter').textContent=t(chapterTitles[chapterNumber()-1])+'　'+chapterStep()+' / '+stagesPerChapter+t('단계')+(enc.boss?t(' · 최종 보스전'):'');
    $('chapter').dataset.short=(isEnglish?'Ch. '+chapterNumber():chapterNumber()+'장')+' · '+chapterStep()+' / '+stagesPerChapter+(enc.boss?' · '+(isEnglish?'Boss':'보스'):'');
    $('location').textContent=enc.area;
    $('route').innerHTML=encounters.slice(s.stage-chapterStep()+1,chapterNumber()*stagesPerChapter).map((step,i)=>i===chapterStep()-1?'<strong aria-current="step">'+step.stop+'</strong>':'<span>'+step.stop+(i<chapterStep()-1?' ✓':'')+'</span>').join('<i></i>');
    $('affinity').innerHTML=elementIcon(enc.element)+(enc.boss?t('최종 보스 · '):'')+elements[enc.element][1]+t(' 속성');$('foe').textContent=enc.foe;
    for(const id of Object.keys(s.hp)){
      const hp=s.hp[id], maxHp=growthStats(id).maxHp, meter=$(id+'Bar');
      const element=party[id].element;
      $(id+'Name').innerHTML='Lv.'+s.growth[id].level+' '+party[id].name+' <span class="affinity-word">('+elements[element][1]+')</span> '+elementIcon(element);
      $(id+'Name').setAttribute('aria-label',memberLabel(id));
      $(id+'Name').title=memberLabel(id);
      $(id+'Hp').textContent=hp+' / '+maxHp;
      $(id+'Hp').dataset.hp=hp;
      $(id+'State').textContent=hp===0?t('전투 불능'):s.acted.has(id)?t('행동 완료'):id===s.actor?t('행동'):t('대기');
      meter.max=maxHp;meter.value=hp;
      const growth=s.growth[id], xpBar=$(id+'XP'), needed=nextLevelXP(growth.level);
      xpBar.max=needed;xpBar.value=growth.xp;
      $(id+'XPText').textContent=growth.xp+'/'+needed;
      xpBar.setAttribute('aria-valuetext',growth.xp+' / '+needed+t(' 경험치'));
    }
    $('foehp').textContent=s.enemy+' / '+enc.hp;$('enemybar').max=enc.hp;$('enemybar').value=s.enemy;$('enemybar').setAttribute('aria-label',t('적 체력 ')+s.enemy);
    $('energy').textContent=party[s.protagonist].name+t(' 내공 ')+s.heroQi+' / '+maxHeroQi();
    $('turn').textContent=turnLabel();
    const fieldStatus=[];
    if(s.vines)fieldStatus.push(isEnglish?'Entangled · '+exchanges(s.vines)+' left':'덩굴 · '+s.vines+'공방 남음');
    if(s.elementTrace){
      const from=s.elementTrace.element;
      fieldStatus.push(t(traceNames[from])+' → '+elements[feeds[from]][1]);
    }
    $('status').textContent=fieldStatus.join(' · ');
    const [name,power]=attack();
    $('intentLabel').textContent=s.phase?t('현재 행동'):t('적의 기척');
    $('intent').textContent=phaseText || (s.outcome?t('전투 종료'):enc.foe+' · '+name+t(' 준비 (기본 피해 ')+power+')');
    $('intent').dataset.short=phaseText || (s.outcome?t('전투 종료'):name+' · '+t('피해 ')+power);
    const defender=party[s.actor];
    $('incomingPreview').textContent=inputLocked()?'':enc.foe+'('+elements[enc.element][1]+') → '+defender.name+'('+elements[defender.element][1]+') · '+f.incomingMatch.label+' ×'+f.incomingMatch.factor+' · '+(f.interrupted?t('선제 처치로 받을 피해 0'):f.counterCancelled?t('반격 차단'):t('상성 적용 ')+f.incoming+(f.block?t(' − 방어 ')+f.blocked:'')+t(' → 받을 피해 ')+f.received);
    const marked=s.markedTarget;
    let soloNotice='', shortNotice='';
    if(marked && !s.outcome && s.enemy>0 && s.hp[marked]>0){
      const previewCover=!inputLocked() && ((s.move==='cover' && canCover(s.actor)) || f.skillCover);
      const receiver=s.soloTarget || s.coverer || (previewCover && s.hp[s.actor]+(f.healTarget===s.actor?f.heal:0)>f.received?s.actor:marked);
      const previewGuard=!inputLocked() && receiver===s.actor && f.guarding;
      const strike=soloStrike(receiver,previewGuard?f.block:s.roundGuard[receiver]);
      soloNotice=(enc.solo?strike.technique+' · ':'')+t('턴 종료 단독 공격 표적 · ')+party[marked].name;
      if(receiver!==marked)soloNotice+=' → '+party[receiver].name+(previewCover?t(' (엄호 확정 시)'):t(' (엄호 중)'));
      soloNotice+=t(' · 예상 피해 ')+strike.incoming;
      if(previewCover && s.hp[s.actor]+(f.healTarget===s.actor?f.heal:0)<=f.received)soloNotice+=t(' · 엄호자가 이번 공방에 쓰러질 예정');
      shortNotice=(enc.solo?strike.technique:t('표적'))+' → '+party[marked].name+(receiver!==marked?' → '+party[receiver].name:'')+' · '+t('피해 ')+strike.damage;
      if(strike.blocked){
        soloNotice+=' → '+strike.damage+' ('+(previewGuard?t('방어 확정 시'):t('방어 유지 중'))+')';
      }
    }
    $('soloNotice').textContent=soloNotice;
    $('soloNotice').dataset.short=shortNotice;
    $('intentDetail').textContent=[$('intent').textContent,soloNotice].filter(Boolean).join(' · ');
    $('slotHint').textContent=s.vines&&s.move==='attack'&&combatGear(s.actor).kind==='spear'&&!s.hand.includes('fire')&&heroCanReroll()
      ?t('덩굴이 남았다. 화를 노려 다시 돌릴까, 지금 패로 버틸까?')
      :t('남길 기운을 눌러 고정하세요. 다음 공방의 첫 스핀은 무료입니다.');
    const weapon=combatGear(s.actor), stats=growthStats(s.actor);
    const effects=handEffects(weapon,f);
    renderHandMatch(hand);
    const tileNotes=[];
    s.hand.forEach((key,i)=>{
      const btn=slotButtons[i];
      const [,label,tone,tile]=elements[key];
      btn.style.setProperty('--tile',tile);btn.style.setProperty('--tone',tone);
      const power=(i===2?t('최종 '):t('누적 '))+(i===2?hand.finalPower:hand.powers[i])+'%';
      const [condition,effect]=effects[key];
      const note=document.createElement('li');
      note.textContent=(i+1)+' · '+label+' · '+condition+' · '+effect;
      tileNotes.push(note);
      const spinningWindow=rolling && btn.querySelector('.reel-window:has(.reel-strip)');
      btn.innerHTML='<span class="slot-number" aria-hidden="true">'+(i+1)+'</span><strong class="reel-window">'+sprite(key)+'</strong><b class="slot-power">'+power+'</b><span class="slot-effect"><small>'+condition+'</small><b>'+effect+'</b></span><small>'+label+'·'+t(elementRoles[key])+' · '+(s.locks[i]?t('고정됨'):t('고정'))+'</small>';
      if(spinningWindow)btn.querySelector('.reel-window').replaceWith(spinningWindow);
      btn.lastElementChild.dataset.short=label+(s.locks[i]?' ✓':'');
      btn.setAttribute('aria-label',(i+1)+t('번째 칸 ')+label+' '+t(elementRoles[key])+t(' 패, ')+power+', '+condition+' · '+effect+t(', 고정'));btn.setAttribute('aria-pressed',s.locks[i]);btn.disabled=inputLocked();
    });
    $('tileNotes').replaceChildren(...tileNotes);
    $('reels').setAttribute('aria-busy',String(rolling));
    renderRelations(hand.relations);
    const locked=s.locks.every(Boolean);
    $('spin').disabled=inputLocked()||locked||!heroCanReroll();
    $('spin').textContent=s.hp[s.protagonist]===0?party[s.protagonist].name+t(' 전투 불능 · 현재 패로 행동'):locked?t('모든 칸 고정됨'):s.heroQi<10?t('내공 부족 · 현재 패로 행동'):t('다시 돌리기 · ')+party[s.protagonist].name+t(' 내공 10');
    $('attackMove').innerHTML=sprite(weapon.kind)+'<span class="move-gear">'+itemName(weapon)+'</span>'+t(' 공격');
    $('attackMove').setAttribute('aria-label',itemName(weapon)+t(' 공격'));
    for(const btn of buttons){btn.setAttribute('aria-pressed',btn.dataset.move===s.move);btn.disabled=inputLocked();}
    const job=jobs[s.job[s.actor]];
    $('jobSkill').hidden=!job;
    $('jobSkill').disabled=inputLocked() || !canUseSkill();
    if(job){
      $('jobSkill').querySelector('.game-sprite').className='game-sprite sprite-'+party[s.actor].element;
      $('jobSkillName').textContent=job.skill;
      $('skillCost').textContent=s.skillUsed[s.actor]?t('사용 완료'):!meetsGearRequirement(s.actor,job.weapon)?moveLabels[job.weapon]+t(' 필요'):t('전투당 1회');
      $('jobSkill').title=job.effect;
    }
    if(job)$('skillCost').dataset.short=s.skillUsed[s.actor]?'0/1':!meetsGearRequirement(s.actor,job.weapon)?moveLabels[job.weapon]+t(' 필요'):'1/1';
    $('coverCost').dataset.short=party[s.actor].cover?'×'+coverUses(s.actor):'—';
    $('cover').disabled=inputLocked()||!canCover(s.actor);
    $('coverCost').textContent=party[s.actor].cover?party[s.actor].cover+' '+coverUses(s.actor)+(s.actor==='hero'?t('개'):t('회')):t('엄호 기술 없음');
    if(f.linkFrom){
      $('chain').textContent=elements[f.linkFrom.element][1]+' → '+elements[party[s.actor].element][1]+' · '+f.linkLabel;
    }else{
      $('chain').textContent=s.vines && weapon.kind==='spear'?(s.hand.includes('fire') || s.move==='skill' && s.job[s.actor]==='warrior'?t('목생화 · 점화 가능'):t('덩굴 · 화 패 필요')):itemEffect(weapon);
    }
    for(const btn of actors.querySelectorAll('button')){
      btn.setAttribute('aria-pressed',btn.dataset.actor===s.actor);btn.disabled=inputLocked()||!canAct(btn.dataset.actor);
      const id=btn.dataset.actor;
      const state=s.hp[id]===0?t(' · 전투 불능'):s.acted.has(id)?t(' · 완료'):'';
      btn.innerHTML='<canvas class="actor-face" width="46" height="48" aria-hidden="true"></canvas><span class="actor-full">'+memberLabel(id)+state+'</span><span class="actor-short">'+elementIcon(party[id].element)+party[id].name+(s.hp[id]===0?' ×':s.acted.has(id)?' ✓':'')+'</span>';
      window.battleArt.previewOutfit(btn.querySelector('.actor-face'),id,s.job[id],combatGear(id));
      btn.setAttribute('aria-label',memberLabel(id)+state);
    }
    const growth=s.growth[s.actor];
    $('growthName').textContent=(s.actor===s.protagonist?t('주인공 · '):'')+memberLabel(s.actor)+(job?' · '+job.name:'');
    $('promote').hidden=!canPromote(s.actor);
    $('promote').disabled=inputLocked();
    $('growthXP').textContent=t('경험치 ')+growth.xp+' / '+nextLevelXP(growth.level)+(growth.level<promotionLevel?t(' · 전직 Lv.')+promotionLevel:'');
    $('invest').hidden=growth.points===0;
    $('invest').disabled=inputLocked();
    $('invest').textContent=t('능력치 투자 · ')+growth.points+'P';
    $('growthStats').textContent=Object.entries(statLabels).map(([key,label])=>label+' '+stats[key]).join(' · ');
    const assistLanded=f.supportId && step && (step.detail || step.kind==='enemy');
    renderAffinity(assistLanded?forecast(hand):f);
    $('actorTrait').textContent=f.traitLabel || t('행동할 인물');
    $('actorTrait').classList.toggle('active',Boolean(f.traitLabel));
    $('moveName').textContent=f.title;$('preview').textContent=[f.traitLabel,f.note].filter(Boolean).join(' · ');
    $('act').disabled=inputLocked();
    $('guide').disabled=Boolean(s.phase);
    $('battleDetails').disabled=inputLocked();
    $('battleDetails').dataset.growth=Boolean(growth.points || canPromote(s.actor));
    $('battleDetails').setAttribute('aria-label',growth.points || canPromote(s.actor)?t('전투 정보 · 성장 가능'):t('전투 정보'));
    $('bagButton').disabled=inputLocked();
    $('battleRestart').disabled=Boolean(rolling || s.phase);
    const actionLabel=phaseText || f.title+t(' 사용 · 가할 피해 ')+f.damage+t(' / 받을 피해 ')+f.received+(f.heal?' · '+(f.healTarget===s.actor?'':party[f.healTarget].name+' ')+t('회복 +')+f.heal:'');
    const confirm=$('act');
    confirm.setAttribute('aria-label',actionLabel);
    confirm.title=actionLabel;
    confirm.textContent=phaseText || f.title;
    if(!phaseText){
      const impact=document.createElement('span');
      impact.className='impact-preview';
      const stats=[[isEnglish?'Deal':'가할 피해',f.damage],[isEnglish?'Take':'받을 피해',f.received]];
      if(f.heal)stats.push([(f.healTarget===s.actor?'':party[f.healTarget].name+' ')+(isEnglish?'Heal':'회복'),'+'+f.heal]);
      for(const [label,value] of stats){
        const badge=document.createElement('b');
        badge.textContent=label+' '+value;
        impact.append(badge);
      }
      confirm.append(impact);
    }
    $('log').replaceChildren(...s.history.map(msg=>{const li=document.createElement('li');li.textContent=msg[language];return li;}));
    const selected=s.preparing || s.outcome || s.soloTarget?null:s.actor;
    window.battleArt.set(s.stage,s.vines,Object.fromEntries(Object.keys(s.equipped).map(id=>[id,combatGear(id)])),s.hp,soloNotice?marked:null,s.job,selected,s.elementTrace);
  }
  function toggle(i){if(inputLocked())return;s.locks[i]=!s.locks[i];render();}
  // Unlock audio on a spin or action gesture before its delayed effects.
  let reelAudio=null;
  function prepareReelAudio(){
    const Audio=window.AudioContext || window.webkitAudioContext;
    if(!Audio)return null;
    try{
      if(!reelAudio || reelAudio.state==='closed')reelAudio=new Audio();
      const audio=reelAudio;
      return audio.resume().then(()=>audio,()=>null);
    }catch{return null;}
  }
  async function tickMovingReel(animation,steps,ready){
    const audio=await ready;
    if(!audio)return;
    let lastFace=0;
    function follow(){
      if(animation.playState==='finished' || animation.playState==='idle')return;
      // The next face takes over as the border between tiles crosses the window's center.
      const progress=animation.effect.getComputedTiming().progress ?? 0;
      const face=Math.round(progress*steps);
      if(face>lastFace && !document.hidden && audio.state==='running'){
        const at=audio.currentTime, end=at+.024;
        const click=audio.createOscillator(), gain=audio.createGain();
        click.type='triangle';
        click.frequency.setValueAtTime(1500,at);
        click.frequency.exponentialRampToValueAtTime(450,end);
        gain.gain.setValueAtTime(.0001,at);
        gain.gain.exponentialRampToValueAtTime(.095,at+.002);
        gain.gain.exponentialRampToValueAtTime(.0001,end);
        click.connect(gain).connect(audio.destination);
        click.onended=()=>{click.disconnect();gain.disconnect();};
        click.start(at);click.stop(end);
      }
      lastFace=face;
      requestAnimationFrame(follow);
    }
    requestAnimationFrame(follow);
  }
  function combatSounds(audio){
    const start=audio.currentTime;
    function strike(source,offset,duration,volume,filter=null){
      const at=start+offset, end=at+duration;
      const gain=audio.createGain();
      gain.gain.setValueAtTime(.0001,at);
      gain.gain.exponentialRampToValueAtTime(volume,at+.004);
      gain.gain.exponentialRampToValueAtTime(.0001,end);
      if(filter)source.connect(filter);
      (filter || source).connect(gain).connect(audio.destination);
      source.onended=()=>{source.disconnect();filter?.disconnect();gain.disconnect();};
      source.start(at);source.stop(end);
    }
    function tone(offset,duration,from,to,volume,type='sine'){
      const oscillator=audio.createOscillator();
      oscillator.type=type;
      oscillator.frequency.setValueAtTime(from,start+offset);
      oscillator.frequency.exponentialRampToValueAtTime(to,start+offset+duration*.55);
      strike(oscillator,offset,duration,volume);
    }
    function noise(offset,duration,from,to,volume){
      const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate);
      const samples=buffer.getChannelData(0);
      // Local noise generator keeps sound synthesis independent of tile draws and loot.
      let seed=317+Math.round(offset*1000);
      for(let i=0;i<samples.length;i++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        samples[i]=seed/2147483648-1;
      }
      const source=audio.createBufferSource(), filter=audio.createBiquadFilter();
      source.buffer=buffer;
      filter.type='lowpass';
      filter.frequency.setValueAtTime(from,start+offset);
      filter.frequency.exponentialRampToValueAtTime(to,start+offset+duration);
      strike(source,offset,duration,volume,filter);
    }
    return {tone,noise};
  }
  function playWeaponCue(audio,kind){
    const {tone,noise}=combatSounds(audio);
    switch(kind){
      case 'spear':
        noise(0,.085,6200,1400,.25);
        tone(.012,.085,1100,360,.10,'triangle');
        break;
      case 'bow':
        noise(0,.032,2800,650,.24);
        tone(0,.10,290,135,.19,'triangle');
        tone(.022,.075,620,465,.047);
        break;
      case 'sword':
        noise(0,.13,7400,1900,.19);
        tone(.014,.16,1450,970,.077);
        break;
      case 'shield':
        tone(0,.15,275,120,.18,'triangle');
        noise(0,.07,2300,480,.18);
        break;
      case 'armor':
        tone(0,.17,180,85,.21);
        noise(0,.10,1350,310,.22);
        break;
    }
  }
  function playIncomingCue(audio,damage,blocked){
    const {tone,noise}=combatSounds(audio);
    if(blocked>0){
      noise(0,.035,5300,1400,.19);
      tone(0,.20,740,690,.14,'triangle');
      tone(0,.14,1680,1600,.07);
    }
    if(damage>0){
      const at=blocked>0 ? .045 : 0;
      const volume=blocked>0 ? .12 : .23;
      tone(at,.15,200,75,volume);
      noise(at,.09,1950,360,volume);
    }
  }
  function playTripleCue(audio,element,phase){
    const {tone,noise}=combatSounds(audio);
    if(phase==='impact'){
      switch(element){
        case 'wood':
          // The stems catch, then leaves rustle as the vines close.
          tone(0,.10,380,230,.20,'triangle');
          noise(0,.29,2600,880,.23);
          noise(.12,.15,3700,1050,.16);
          break;
        case 'fire':
          tone(0,.24,205,58,.28);
          noise(0,.32,6900,490,.50);
          for(const at of [.056,.14,.23])noise(at,.045,7200,1300,.23);
          break;
        case 'earth':
          for(const at of [0,.052,.106]){
            tone(at,.28,165,64,.19);
            noise(at,.17,1580,210,.20);
          }
          break;
        case 'metal':
          // Two blade edges meet, leaving a short metallic ring.
          tone(0,.32,980,950,.15);
          tone(.032,.42,1520,1460,.095);
          tone(.032,.24,3020,2970,.055);
          noise(.032,.054,6900,1900,.20);
          break;
        case 'water':
          tone(0,.13,560,1210,.16);
          noise(0,.40,1900,650,.09);
          tone(.09,.36,780,1140,.085);
          tone(.23,.30,1160,1560,.06);
          break;
      }
      return;
    }
    switch(element){
      case 'wood':
        // Three hollow taps, each with a short, higher wooden resonance.
        for(const [at,pitch] of [[0,530],[.085,670],[.24,450]]){
          tone(at,.12,pitch,pitch*.88,.21,'triangle');
          tone(at,.049,pitch*2.65,pitch*2.4,.064);
        }
        break;
      case 'fire':
        tone(0,.19,190,58,.24);
        noise(0,.30,5900,540,.48);
        for(const at of [.042,.117,.206,.31])noise(at,.041,7800,1400,.26);
        break;
      case 'earth':
        for(const [at,pitch] of [[0,140],[.24,105]]){
          tone(at,.38,pitch,pitch*.55,.29);
          tone(at,.17,pitch*2.7,pitch*1.65,.11,'triangle');
          noise(at,.16,1400,210,.22);
        }
        break;
      case 'metal':
        // Inharmonic partials from one strike decay into a bright ring.
        for(const [pitch,tail,volume] of [[810,.83,.16],[1875,.64,.088],[2970,.42,.06],[4080,.19,.036]]){
          tone(0,tail,pitch,pitch*.997,volume);
        }
        break;
      case 'water':
        for(const [at,pitch] of [[0,730],[.22,980]]){
          tone(at,.14,pitch*.65,pitch*1.65,.19);
          tone(at+.034,.30,pitch*1.65,pitch*1.65,.075);
        }
        break;
    }
  }
  async function playWhenReady(ready,cue,...args){
    if(!ready)return;
    const landed=performance.now();
    const audio=await ready;
    if(!audio || audio.state!=='running' || document.hidden || performance.now()-landed>180)return;
    cue(audio,...args);
  }
  async function reroll(){
    if(inputLocked()||!heroCanReroll()||s.locks.every(Boolean))return;
    const previous=s.hand.slice();
    const nextHand=previous.map((key,i)=>s.locks[i]?key:pick());
    const held=previous.filter((_,i)=>s.locks[i]);
    const pairSpin=held.length===2 && held[0]===held[1];
    const triple=tripleElement(nextHand);
    s.heroQi-=10;
    rolling=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const audioReady=(rolling && pairSpin) || triple?prepareReelAudio():null;
    try{
      if(rolling){
        render();
        const spins=slotButtons.map((btn,i)=>{
          if(s.locks[i])return;
          const strip=document.createElement('span');
          strip.className='reel-strip';
          const start=keys.indexOf(previous[i]);
          const distance=(keys.indexOf(nextHand[i])-start+keys.length)%keys.length;
          const frames=pairSpin
            ?Array.from({length:2*keys.length+distance+1},(_,n)=>keys[(start+n)%keys.length])
            :[...Array.from({length:5+i},(_,n)=>keys[(start+n)%keys.length]),nextHand[i]];
          strip.innerHTML=frames.map(sprite).join('');
          btn.querySelector('.reel-window').append(strip);
          const animation=strip.animate([{transform:'translateY(0)'},{transform:'translateY(-'+(frames.length-1)*100+'%)'}],
            {duration:pairSpin?1320:420+i*125,easing:pairSpin?'cubic-bezier(.16,.58,.27,1)':'cubic-bezier(.24,.52,.27,1)',fill:'forwards'});
          if(pairSpin && audioReady)tickMovingReel(animation,frames.length-1,audioReady);
          return animation.finished;
        });
        await Promise.allSettled(spins);
      }
    }finally{
      rolling=false;
      s.hand=nextHand;
      $('live').textContent=log(()=>party[s.protagonist].name+t(' 내공 10 소모 · ')+describeHand());
      render();
      if(triple)playWhenReady(audioReady,playTripleCue,triple);
    }
  }
  let allocations=[];
  function openAllocation(entries){
    allocations=entries.map(entry=>({...entry,draft:{maxHp:0,attack:0,defense:0,healing:0}}));
    $('levelUpTitle').textContent=s.outcome?t('레벨업 · 능력치 투자'):t('능력치 투자');
    $('statChanges').replaceChildren(...allocations.map(allocationTable));
    if(s.outcome)saveCheckpoint('levelUp',entries);
    levelUp.showModal();
  }
  function allocationTable({id,before,after,draft}){
    const table=document.createElement('table');
    const caption=table.createCaption();
    caption.append(memberLabel(id)+' ');
    if(id===s.protagonist && maxHeroQi(after.level)>maxHeroQi(before.level)){
      caption.append(t('최대 내공')+' '+maxHeroQi(before.level)+' → '+maxHeroQi(after.level)+' · ');
    }
    const balance=document.createElement('small');
    balance.setAttribute('aria-live','polite');
    caption.append(balance);
    table.insertAdjacentHTML('beforeend',t('<thead><tr><th scope="col">능력치</th><th scope="col">이전</th><th scope="col">예상</th><th scope="col">투자 포인트</th></tr></thead>'));
    const body=table.createTBody();
    const available=s.growth[id].points;
    function refresh(){
      const remaining=available-Object.values(draft).reduce((sum,n)=>sum+n,0);
      balance.textContent=t('남은 ')+remaining+'P';
      for(const row of body.rows){
        const key=row.dataset.stat, invested=draft[key];
        const value=after[key]+invested*pointValue[key], gain=value-before[key];
        row.cells[2].textContent=value+(gain?' (+'+gain+')':'');
        row.querySelector('output').textContent=invested;
        row.querySelector('[data-step="-1"]').disabled=invested===0;
        row.querySelector('[data-step="1"]').disabled=remaining===0;
      }
    }
    for(const [key,label] of Object.entries(statLabels)){
      const row=body.insertRow();
      row.dataset.stat=key;
      row.innerHTML='<th scope="row">'+label+'</th><td>'+before[key]+'</td><td></td><td><div class="point-stepper"><button type="button" data-step="-1">−</button><output></output><button type="button" data-step="1">+</button></div></td>';
      for(const button of row.querySelectorAll('button')){
        const step=Number(button.dataset.step);
        button.setAttribute('aria-label',party[id].name+' '+label+t(' 1포인트 ')+(step>0?t('투자'):t('되돌리기')));
        button.onclick=()=>{draft[key]+=step;refresh();};
      }
    }
    refresh();
    return table;
  }
  function confirmAllocation(){
    if(!levelUp.open)return;
    for(const {id,draft} of allocations){
      const growth=s.growth[id];
      for(const [key,count] of Object.entries(draft)){
        growth.spent[key]+=count;
        growth.points-=count;
      }
      s.hp[id]+=draft.maxHp*pointValue.maxHp;
    }
    closeAllocation();
  }
  function closeAllocation(){
    allocations=[];
    levelUp.close();
    render();
    if(s.outcome){
      promotionQueue=Object.keys(s.hp).filter(canPromote);
      showNextPromotion();
    }
  }
  let promotionQueue=[];
  let previewFrame=0;
  const jobOptions=[...$('promotion').querySelectorAll('.job-option')];
  function drawJobPreview(option,time=null){
    const id=promotionQueue[0], key=option.querySelector('input').value, job=jobs[key];
    const weapon=combatGear(id);
    const ally=job.motion==='healingFlow' && s.hp[s.protagonist]>0?s.protagonist:
      Object.keys(s.hp).find(member=>member!==id && s.hp[member]>0) ?? id;
    window.battleArt.previewSkill(option.querySelector('canvas'),id,key,job,weapon,time,ally);
  }
  function playJobPreview(option){
    cancelAnimationFrame(previewFrame);
    for(const other of jobOptions)if(other!==option)drawJobPreview(other);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      drawJobPreview(option,1);
      return;
    }
    const start=performance.now();
    function animate(now){
      const time=(now-start)/skillImpactDelay;
      if(time>=2.45){
        drawJobPreview(option);
        return;
      }
      drawJobPreview(option,Math.max(0,time));
      previewFrame=requestAnimationFrame(animate);
    }
    animate(start);
  }
  function showNextPromotion(){
    const id=promotionQueue[0];
    if(!id){
      if(s.outcome)continueAfterVictory();
      return;
    }
    if(s.outcome)saveCheckpoint('promotion',promotionQueue);
    const dialog=$('promotion');
    $('promotionTitle').textContent=party[id].name+' · '+elements[party[id].element][1]+t(' 속성 전직');
    party[id].jobs.forEach((key,i)=>{
      const option=jobOptions[i], choice=option.querySelector('input'), job=jobs[key];
      const play=option.querySelector('.preview-skill');
      choice.checked=false;
      choice.value=key;
      choice.nextElementSibling.textContent=job.name;
      choice.parentElement.querySelector('small').textContent=job.skill+' · '+job.effect;
      play.textContent='▶ '+job.skill+t(' 시연');
      play.setAttribute('aria-label',job.name+' '+job.skill+t(' 미리보기'));
      drawJobPreview(option);
    });
    $('confirmJob').textContent=t('전직 확정');
    $('confirmJob').disabled=true;
    dialog.showModal();
  }
  function closePromotion(){
    cancelAnimationFrame(previewFrame);
    $('promotion').close();
    promotionQueue.shift();
    render();
    showNextPromotion();
  }
  const weaponDropRates={common:65,rare:15};
  function awardWeaponDrop(){
    const roll=Math.floor(Math.random()*100);
    if(roll>=weaponDropRates.common+weaponDropRates.rare)return log(()=>t('장비 전리품 없음'));
    const grade=roll<weaponDropRates.common?'일반':'희귀';
    const pool=dropKeys.filter(key=>items[key].grade===grade);
    const key=pool[Math.floor(Math.random()*pool.length)];
    s.bag[key]=(s.bag[key] ?? 0)+1;
    return log(()=>t('전리품 · ')+itemName(items[key])+t(' 1개 획득 (보유 ')+s.bag[key]+t('개)'));
  }
  function renderResult(){
    const outcome=s.outcome;
    const enc=encounters[s.stage], next=encounters[s.stage+1];
    const record=isEnglish?'Ch. '+chapterNumber()+' · Stage '+chapterStep()+' · '+enc.foe+' · '+exchanges(s.exchange)+' in '+s.round+' round'+(s.round===1?'':'s'):chapterNumber()+'장 '+chapterStep()+'단계 · '+enc.foe+' · '+s.round+'턴 (총 '+s.exchange+'공방)';
    let info;
    if(outcome==='advance' && enc.afterStory!=='beacon'){
      info=[record,enc.area+t(' 돌파'),t('다음 상대는 ')+next.foe+' ('+elements[next.element][1]+t(')입니다. 이동하면 생존한 일행은 체력을 최대 8, 미르는 내공을 최대 10 회복합니다.'),s.stage===0?t('첫 동료 만나기'):t('다음 스테이지로')];
    }else if(outcome==='advance'){
      info=[record,t('제1장 완료 · 봉화대 탈환'),t('적염호가 물러난 자리, 봉화대의 마른 장작이 등잔불을 기다린다.'),t('봉화에 불을 붙인다')];
    }else if(outcome==='win'){
      info=[record,t('제2장 완료 · 풀려난 나룻배'),t('용왕이 물러나고 뱃줄이 느슨해진다. 소린이 어머니에게 손을 내민다.'),t('배를 물에 띄운다')];
    }else{
      info=[record,t('전투 패배'),t('일행이 쓰러졌습니다.'),t('첫 화면으로')];
    }
    ['resultStep','resultName','resultText','next'].forEach((k,i)=>$(k).textContent=info[i]);
    $('rewards').replaceChildren(...(s.rewards || []).map(entry=>{
      const row=document.createElement('li');row.textContent=entry[language];return row;
    }));
    $('saveStatus').textContent=outcome==='lose'?'':t(saveMessage);
  }
  function finish(outcome){
    if(s.outcome)return;
    s.outcome=outcome;
    let levelUps=[];
    s.rewards=[];
    if(outcome!=='lose'){
      const award=awardVictoryXP();
      levelUps=award.levelUps;
      awardWeaponDrop();
      s.rewards=s.history.slice(0,award.rewards.length+1).reverse();
    }
    renderResult();
    render();
    if(levelUps.length){
      openAllocation(levelUps);
    }else if(outcome!=='lose'){
      continueAfterVictory();
    }else{
      result.showModal();
    }
  }
  async function showStep(forecasts,describeLabel,kind,impact,protectedActor=null){
    const f=forecasts[language];
    const step={kind,forecasts,label:inBothLanguages(describeLabel),detail:null};
    s.phase=step;
    $('effect').dataset.side=kind==='enemy'?'enemy':'ally';
    render();
    const skill=s.move==='skill' && jobs[s.job[s.actor]];
    const delay=skill && kind===skill.motion?skillImpactDelay:impactDelay;
    window.battleArt.strike(kind,s.soloTarget || s.actor,delay,protectedActor,f.healTarget,f.skillCover?s.markedTarget:null);
    await wait(delay);
    if(kind!=='enemy'){
      s.elementTrace=f.nextTrace;
      if(f.linkFrom)window.battleArt.showElementLink(f.linkFrom,party[s.actor].element,s.actor);
    }
    step.detail=impact();
    log(()=>turnLabel()+' · '+step.label[language]+' — '+step.detail[language]);
    render();
    await wait(afterImpactDelay);
  }
  async function act(){
    if(inputLocked()||!canAct(s.actor))return;
    if(s.move==='cover' && !canCover(s.actor))return;
    if(s.move==='skill' && !canUseSkill())return;
    const actionAudio=prepareReelAudio();
    const hand=evaluateHand(s.hand);
    const forecasts=inBothLanguages(()=>forecast(hand));
    const f=forecasts[language];
    const title=()=>forecasts[language].title;
    const actor=party[s.actor];
    const guarded=f.guarding;
    if(f.supportId)spendAttackSupport();
    pendingSupport=null;
    if(f.traitLabel)log(()=>turnLabel()+' · '+actor.name+' · '+forecasts[language].traitLabel);
    const applyAllyImpact=()=>{
      if(f.triple){
        const receiver=f.triple==='water'?f.healTarget:f.triple==='earth'?s.actor:'enemy';
        window.battleArt.showTriple(f.triple,receiver);
        playWhenReady(actionAudio,playTripleCue,f.triple,'impact');
      }else if(isAttackMove()){
        playWhenReady(actionAudio,playWeaponCue,combatGear(s.actor).kind);
      }
      s.enemy=Math.max(0,s.enemy-f.damage);
      if(f.vineHit){
        s.vines=f.vinesAfter;
        window.battleArt.showVineHit(f.vineHit);
      }
      const match=f.damage!==f.beforeAffinity?f.targetRelation:null;
      if(f.damage || isAttackMove())window.battleArt.showDamage('enemy',f.damage,{match});
      if(f.heal){
        s.hp[f.healTarget]+=f.heal;
        window.battleArt.showHeal(f.healTarget,f.heal);
      }
    };
    const usingSkill=s.move==='skill';
    const skillMotion=usingSkill && jobs[s.job[s.actor]].motion;
    const channeling=usingSkill && s.job[s.actor]==='mystic';
    const allyStep=(label,kind,describe)=>showStep(forecasts,label,kind,()=>{
      applyAllyImpact();
      const detail=describe();
      if(f.triple){
        const effectDetail=inBothLanguages(()=>f.triple==='water'
          ?party[f.healTarget].name+t(' 회복 +')+f.heal
          :t(tripleEffects[f.triple].label));
        for(const lang of ['ko','en']){
          detail[lang]+=' · '+catalogs[lang].elements[f.triple][1]+translate(' 삼연',lang)+' ('+effectDetail[lang]+')';
        }
      }
      return detail;
    });
    if(usingSkill)s.skillUsed[s.actor]=true;
    if(usingSkill && s.job[s.actor]==='warden'){
      if(f.skillCover)s.coverer=s.actor;
      await allyStep(title,skillMotion,()=>{
        return inBothLanguages(()=>party[f.healTarget].name+t(' 회복 +')+f.heal+(f.skillCover?t(' · 엄호 준비'):''));
      });
    }else if(channeling){
      await allyStep(title,skillMotion,()=>{
        const gain=qiRecovery(10);
        s.heroQi+=gain;
        return inBothLanguages(()=>t('내공 +')+gain+t(' · 다음 공방 첫 패 목'));
      });
    }else if(s.move==='cover'){
      if(s.actor==='hero')s.bag.token--;else s.yeonCoverUses--;
      s.coverer=s.actor;
      await allyStep(title,'guard',()=>inBothLanguages(()=>party[s.markedTarget].name+t(' 엄호 준비')));
    }else if(guarded){
      s.roundGuard[s.actor]=f.block;
      if(f.skillCover)s.coverer=s.actor;
      await allyStep(()=>usingSkill || f.linkFrom?title():actor.name+t(' · 방어'),skillMotion || 'guard',()=>{
        return inBothLanguages(()=>(f.heal?party[f.healTarget].name+t(' 회복 +')+f.heal+' · ':'')+actor.name+t(' 방어량 ')+f.block+(f.skillCover?t(' · 엄호 준비'):''));
      });
    }else{
      await allyStep(title,skillMotion || combatGear(s.actor).kind,()=>inBothLanguages(()=>encounters[s.stage].foe+t(' 피해 ')+f.damage));
    }
    const hitPartyMember=(target,damage,options)=>{
      s.hp[target]=Math.max(0,s.hp[target]-damage);
      window.battleArt.showDamage(target,damage,options);
      playWhenReady(actionAudio,playIncomingCue,damage,options.blocked);
    };
    if(!f.interrupted && !f.counterCancelled){
      await showStep(forecasts,()=>encounters[s.stage].foe+' · '+attack()[0],'enemy',()=>{
        hitPartyMember(s.actor,f.received,{blocked:f.blocked,match:f.incomingMatch});
        if(s.hp[s.actor]===0 && s.coverer===s.actor){s.coverer=null;log(()=>actor.name+t(' 전투 불능으로 엄호 해제'));}
        if(s.markedTarget===s.actor && s.hp[s.actor]===0){
          s.coverer=null;
          s.markedTarget=Object.keys(s.hp).find(id=>s.hp[id]>0) ?? null;
          if(s.markedTarget)log(()=>t('단독 공격 표적 변경 · ')+party[s.markedTarget].name);
        }
        return inBothLanguages(()=>f.received?actor.name+t(' 피해 ')+f.received:t('피해 0 · 방어 성공'));
      });
    }
    s.phase=null;
    $('effect').textContent='';
    if(s.hp[s.actor]===0)log(()=>party[s.actor].name+t(' 전투 불능.'));
    let living=Object.keys(s.hp).filter(id=>s.hp[id]>0);
    if(!living.length){finish('lose');return;}
    if(!s.enemy){finish(s.stage===encounters.length-1?'win':'advance');return;}

    s.acted.add(s.actor);
    const nextActor=living.find(canAct);
    if(nextActor){
      s.actor=nextActor;
    }else{
      if(s.markedTarget){
        const target=s.coverer || s.markedTarget;
        const strike=soloStrike(target);
        s.soloTarget=target;
        await showStep(forecasts,()=>encounters[s.stage].foe+t(' 단독 공격 · ')+(encounters[s.stage].solo ?? encounters[s.stage].attacks[0])[0],'enemy',()=>{
          hitPartyMember(target,strike.damage,{
            blocked:strike.blocked,match:strike.match,protectedActor:s.coverer?s.markedTarget:null
          });
          return inBothLanguages(()=>party[target].name+(s.coverer?t(' 엄호 피해 '):t(' 피해 '))+strike.damage+(strike.blocked?' ('+strike.blocked+t(' 방어)'):''));
        },s.coverer?s.markedTarget:null);
        s.soloTarget=null;
        s.phase=null;
        $('effect').textContent='';
        if(s.hp[target]===0)log(()=>party[target].name+t(' 전투 불능.'));
        living=living.filter(id=>s.hp[id]>0);
        if(!living.length){finish('lose');return;}
      }
      s.round++;
      s.coverer=null;
      s.roundGuard={};
      s.markedTarget=s.round%2===0 ? living[Math.floor(Math.random()*living.length)] : null;
      s.acted.clear();
      s.actor=living.find(id=>id!==s.actor) ?? living[0];
    }
    s.vines=f.vinesAfter;
    if(s.move==='cover' || usingSkill)s.move='attack';
    s.exchange++;
    deal();
    if(channeling)s.hand[0]='wood';
    if(!s.stage && s.exchange===2 && s.vines && combatGear(s.actor).kind==='spear'){
      log(()=>t('덩굴이 감겼다. ')+party[s.actor].name+t('의 화 창으로 불을 붙일 수 있다.'));
    }
    render();
    const dealtTriple=tripleElement(s.hand);
    if(dealtTriple)playWhenReady(actionAudio,playTripleCue,dealtTriple);
  }
  slotButtons.forEach((btn,i)=>btn.onclick=()=>toggle(i));
  actors.onclick=event=>{
    const btn=event.target.closest('[data-actor]');
    if(!btn)return;
    if(inputLocked()||!canAct(btn.dataset.actor))return;
    if(s.actor!==btn.dataset.actor)pendingSupport=null;
    s.actor=btn.dataset.actor;
    if(s.move==='skill' || (s.move==='cover' && !canCover(s.actor)))s.move='attack';
    render();
  };
  buttons.forEach(btn=>btn.onclick=()=>{
    if(inputLocked() || (btn.dataset.move==='cover' && !canCover(s.actor)))return;
    if(btn.dataset.move==='skill' && !canUseSkill())return;
    s.move=btn.dataset.move;
    if(!isAttackMove())pendingSupport=null;
    render();
  });
  for(const option of jobOptions){
    option.querySelector('.preview-skill').onclick=()=>playJobPreview(option);
    option.querySelector('input').onchange=e=>{
      $('confirmJob').disabled=false;
      $('confirmJob').textContent=jobs[e.target.value].name+t(' 전직 확정');
      playJobPreview(option);
    };
  }
  $('promote').onclick=()=>{
    if(!inputLocked() && canPromote(s.actor)){
      promotionQueue=[s.actor];
      showNextPromotion();
    }
  };
  $('confirmJob').onclick=()=>{
    const id=promotionQueue[0], selected=$('promotion').querySelector('[name="job"]:checked');
    if(!id || !canPromote(id) || !selected || !party[id].jobs.includes(selected.value) || !$('promotion').open)return;
    s.job[id]=selected.value;
    log(()=>party[id].name+t(' 전직 · ')+jobs[s.job[id]].name+' · '+jobs[s.job[id]].skill+t(' 습득.'));
    closePromotion();
  };
  $('postponeJob').onclick=closePromotion;
  $('promotion').addEventListener('cancel',e=>{e.preventDefault();closePromotion();});
  $('spin').onclick=reroll;$('act').onclick=act;
  $('absorbMember').onchange=()=>{absorptionResult=null;renderAbsorption();};
  $('absorbWeapon').onclick=absorbWeapon;
  $('bagItems').onclick=e=>{
    const card=e.target.closest('button[data-item]');
    if(!card)return;
    inspectItem(card.dataset.item);
    $('bagItems').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    (comparing?$('comparison'):$('itemInspection')).scrollIntoView({block:'nearest'});
  };
  $('equipCandidate').onclick=()=>{if(comparing)equip(comparing.id,comparing.key);};
  $('cancelCompare').onclick=()=>inspectItem(activeKey(inventoryOwner));
  $('bagButton').onclick=()=>{if(!inputLocked())openInventory();};
  inventory.addEventListener('cancel',e=>{if(s.preparing)e.preventDefault();});
  $('inventoryDone').onclick=()=>{
    inventory.close();
    if(s.preparing){
      if(s.stage>0)saveCheckpoint('prepare');
      s.preparing=false;render();$('act').focus({preventScroll:true});
    }
  };
  for(const button of document.querySelectorAll('[data-restart]')){
    button.onclick=()=>$('restartJourney').showModal();
  }
  journeyMenu.addEventListener('cancel',e=>e.preventDefault());
  $('resumeJourney').onclick=resumeJourney;
  $('newJourney').onclick=()=>{
    readCheckpoint();
    if(saveRevision!==null){$('restartJourney').showModal();return;}
    journeyMenu.close();showHeroSelect(initialElement);
  };
  $('confirmRestart').onclick=()=>{
    try{
      localStorage.removeItem(saveKey);
    }catch{
      if(saveRevision!==null){
        $('restartError').textContent=t('저장 공간을 사용할 수 없습니다.');
        return;
      }
    }
    $('restartError').textContent='';
    saveRevision=null;savedJourney=null;saveMessage='';
    for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
    s=null;party={};
    showHeroSelect(initialElement);
  };
  window.addEventListener('storage',e=>{
    if(journeyMenu.open && (e.key===saveKey || e.key===null)){
      readCheckpoint();renderJourneyMenu();
    }
  });
  $('guide').onclick=()=>book.showModal();
  $('battleDetails').onclick=()=>$('details').showModal();
  book.querySelector('.close').onclick=$('return').onclick=()=>book.close();
  result.addEventListener('cancel',e=>e.preventDefault());
  $('invest').onclick=()=>{
    if(inputLocked() || !s.growth[s.actor].points)return;
    const stats=growthStats(s.actor);
    openAllocation([{id:s.actor,before:stats,after:stats}]);
  };
  $('confirmPoints').onclick=confirmAllocation;
  levelUp.addEventListener('cancel',event=>{event.preventDefault();closeAllocation();});
  $('arrival').addEventListener('cancel',e=>e.preventDefault());
  $('travelTogether').onclick=()=>{
    if(!$('arrival').open)return;
    $('arrival').close();
    window.battleArt.endArrival();
    render();
    continueAfterVictory();
  };
  const storyBeats={
    opening:['꺼진 봉화','오늘 밤, 미르는 고개를 넘어오는 약장수 일행을 마중하기로 했다. 그런데 길잡이가 되어 줄 봉화가 보이지 않는다. 미르는 등잔에 불을 붙였다. “길을 잃기 전에 내가 먼저 올라가야겠다.”','봉화대로 출발'],
    beacon:['다시 타오른 봉화','등잔의 마지막 불씨가 마른 장작에 옮겨붙는다. 잠시 뒤, 고갯길 저편에 등불이 하나둘 나타난다. 약장수들이 불빛을 따라 무사히 돌아왔다.','산 아래를 바라본다'],
    bell:['물안개 속의 종소리','뎅―. 산 아래 물안개 속에서 저녁 종이 한 번 울린다. 미르는 등잔을 내린다. 저곳의 종루는 삼십 년 전, 마을과 함께 물에 잠겼다.','산 아래 나루로'],
    descent:["종소리를 따라","“저 종은 우리 나루에서 울리던 종이에요.” 나루지기 소린이 갈대 사이로 난 샛길을 가리킨다. 미르는 등잔을 낮춰 발밑을 비춘다. 둘은 물소리가 들리는 쪽으로 산을 내려간다.","갈대길로 내려간다"],
    village:["물 위에 돌아온 마을","물안개가 걷히자 물 위로 기와지붕과 장터의 등불이 드러난다. 소린이 선착장 기둥에서 세 줄의 칼자국을 더듬는다. “맨 위의 금은 내가 그었어요. 엄마가 이제 혼자 노를 저어도 된다고 한 날이요.”","선착장을 건넌다"],
    reunion:["물새야, 여기 있었니","“물새야, 여기 있었니? 이 매듭 좀 잡아 다오.” 생선 광주리를 묶던 여인이 끈 한쪽을 내민다. 소린은 보지도 않고 매듭을 맨다. “엄마, 나 이제 혼자서도 배 몰아.” 여인이 소린의 굳은살 박인 손을 오래 쥔다.","어머니와 나루로 간다"],
    freed:["빈 배 한 척","소린이 배를 기둥에 바짝 댄다. “엄마, 이번엔 내가 태워 줄게.” 어머니가 광주리를 내려놓고 딸의 손을 잡는다. 그때 종루에서 밧줄이 팽팽하게 당겨진다.","종루를 돌아본다"],
    repeat:["다시, 저녁 장터","뎅―. 붙잡았던 손이 비어 있다. 장터에서 어머니가 아까 그 광주리를 묶으며 부른다. “물새야, 여기 있었니? 이 매듭 좀 잡아 다오.” 소린의 손에는 방금 둘이 묶었던 끈이 아직 남아 있다.","첫 화면으로"]
  };
  const story=$('chapterStory');
  function renderStoryText(){
    const [title,body,action]=storyBeats[story.dataset.beat];
    $('storyChapter').textContent=t(chapterTitles[['opening','beacon','bell'].includes(story.dataset.beat)?0:1]);
    $('storyTitle').textContent=t(title);
    $('storyText').textContent=t(body);
    $('storyNext').textContent=t(action);
  }
  function showStory(beat){
    if(beat!=='opening')saveCheckpoint('story',beat);
    story.dataset.beat=beat;
    renderStoryText();
    if(!story.open)story.showModal();
    window.battleArt.chapterScene($('storyScene'),beat);
  }
  function soundValleyBell(){
    const Audio=window.AudioContext || window.webkitAudioContext;
    if(!Audio)return;
    // Begin on the player's gesture so mobile browsers can play the bell.
    let audio;
    try{audio=new Audio();}catch{return;}
    audio.resume().then(()=>{
      const start=audio.currentTime;
      for(const [frequency,volume,decay] of [[196,.10,3.4],[392,.035,2.5],[535,.027,1.6],[822,.018,.9]]){
        const tone=audio.createOscillator(), envelope=audio.createGain();
        tone.frequency.value=frequency;
        envelope.gain.setValueAtTime(.0001,start);
        envelope.gain.exponentialRampToValueAtTime(volume,start+.018);
        envelope.gain.exponentialRampToValueAtTime(.0001,start+decay);
        tone.connect(envelope).connect(audio.destination);
        if(frequency===196)tone.onended=()=>audio.close().catch(()=>{});
        tone.start(start);tone.stop(start+decay);
      }
    }).catch(()=>audio.close().catch(()=>{}));
  }
  story.addEventListener('cancel',e=>e.preventDefault());
  $('storyNext').onclick=()=>{
    const beat=story.dataset.beat;
    if(beat==='beacon' || beat==='freed'){
      soundValleyBell();
      showStory(beat==='beacon'?'bell':'repeat');
      return;
    }
    if(beat==='bell'){
      showStory('descent');
      return;
    }
    story.close();
    window.battleArt.endChapterScene();
    if(beat==='opening')start($('heroForm').elements.affinity.value);
    else if(beat==='repeat')showJourneyMenu();
    else nextStage();
  };
  $('heroForm').onchange=renderStarter;
  $('heroForm').onsubmit=e=>{
    e.preventDefault();
    if(!$('heroSelect').open)return;
    $('heroSelect').close();
    showStory('opening');
  };
  $('heroSelect').addEventListener('cancel',e=>e.preventDefault());
  function advanceFromResult(){
    const beat=encounters[s.stage].afterStory;
    if(s.outcome!=='lose' && beat)showStory(beat);
    else if(s.outcome==='advance')nextStage();
    else showJourneyMenu();
  }
  $('next').onclick=()=>{result.close();advanceFromResult();};
  function renderGuide(){
    $('dropRates').textContent=t('일반 장비 ')+weaponDropRates.common+t('%, 희귀 장비 ')+weaponDropRates.rare+t('%, 미획득 ')+(100-weaponDropRates.common-weaponDropRates.rare)+'%';
    document.querySelector('.guide-elements').innerHTML=keys.map(key=>'<span>'+elementIcon(key)+elements[key][0]+' '+elements[key][1]+'</span>').join('');
  }
  document.addEventListener('game-language-change',()=>{
    useCatalog(document.documentElement.lang);
    renderGuide();
    if(journeyMenu.open)renderJourneyMenu();
    else if(story.open)renderStoryText();
    else if($('heroSelect').open)renderStarter();
    else if(s){
      refreshRoster();
      render();
      if(inventory.open)renderInventory();
      if($('supportPicker').open)renderSupportPicker();
    }
  });
  renderGuide();
  showJourneyMenu();
})();
