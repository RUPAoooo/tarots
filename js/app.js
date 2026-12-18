const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const themes=[
 {id:"general",name:"全体運",en:"GENERAL",icon:"✧",desc:"今のあなたへのメッセージ"},
 {id:"love",name:"恋愛運",en:"LOVE",icon:"♡",desc:"愛と心のつながり"},
 {id:"career",name:"仕事運",en:"CAREER",icon:"⚜",desc:"仕事・才能・挑戦"},
 {id:"money",name:"金運",en:"MONEY",icon:"♙",desc:"豊かさと価値の流れ"},
 {id:"health",name:"健康運",en:"HEALTH",icon:"❋",desc:"心と身体の調和"},
 {id:"relationships",name:"人間関係",en:"RELATIONSHIPS",icon:"☼",desc:"人との縁と距離感"}
];
const majors=[
["愚者","THE FOOL","0","🦋","新しい旅立ち・自由・可能性","まだ形になっていない可能性を信じて、一歩を踏み出す時。完璧な準備よりも、好奇心を大切に。","無計画さや見切り発車に注意。自由を求めるあまり、大切な約束を見落としていないか確認して。"],
["魔術師","THE MAGICIAN","I","✧","創造・意志・始まり","あなたの中には、状況を動かすための道具も力もすでに揃っています。言葉と行動を一致させましょう。","力を分散させたり、口先だけになったりしないように。まず一つのことに集中して。"],
["女教皇","THE HIGH PRIESTESS","II","☾","直感・知恵・静けさ","答えを急がず、心の奥にある小さな声を聴いて。今は観察し、知識を蓄えることが力になります。","思い込みや秘密に振り回されないように。感情と事実を分けて考えてみましょう。"],
["女帝","THE EMPRESS","III","♕","豊かさ・育む・美","愛情や創造性が実を結ぶ時。自分を満たすことが、周囲にも豊かさを広げていきます。","与えすぎや甘やかしに注意。自分自身の望みも大切にしましょう。"],
["皇帝","THE EMPEROR","IV","♜","安定・責任・秩序","土台を整え、責任を引き受けることで道が開けます。具体的な計画を立てるのに良い時です。","頑固さや支配的な態度が障害になるかも。柔軟さを忘れずに。"],
["法王","THE HIEROPHANT","V","✥","伝統・学び・信頼","信頼できる人や積み重ねられた知恵にヒントがあります。基本に立ち返ることが近道です。","常識に縛られすぎていないか、自分の価値観を見直してみて。"],
["恋人","THE LOVERS","VI","♡","選択・調和・絆","心から大切にしたいものを選ぶ時。誠実な対話が関係を深めます。","迷いや不一致を曖昧にしないで。自分の本音を確かめましょう。"],
["戦車","THE CHARIOT","VII","♘","前進・意志・勝利","目標を定めて進みましょう。異なる気持ちを一つの方向へ束ねることが成功の鍵です。","焦りや強引さは逆効果。進む方向をいったん確認して。"],
["力","STRENGTH","VIII","♌","勇気・思いやり・自制","本当の強さは、押さえつけることではなく、優しさを保つこと。落ち着いた対応が状況を変えます。","自信を失ったり、感情を抑え込みすぎたりしていないか気づいて。"],
["隠者","THE HERMIT","IX","☷","内省・探求・導き","静かな時間の中に答えがあります。周囲の声から少し離れ、自分にとっての真実を探して。","孤立しすぎないように。必要な助言まで遠ざけないで。"],
["運命の輪","WHEEL OF FORTUNE","X","◉","転機・循環・好機","流れが変わる兆し。変化を恐れず、巡ってきた機会に柔軟に応じましょう。","一時的な停滞に一喜一憂しないこと。変えられる部分に目を向けて。"],
["正義","JUSTICE","XI","⚖","公平・判断・誠実","事実を見つめ、公平な判断を。誠実な選択が、先々の安心につながります。","偏った見方や先延ばしに注意。感情だけで決めず、情報を整理して。"],
["吊るされた男","THE HANGED MAN","XII","⟡","視点の転換・忍耐・受容","すぐに動かないことにも意味があります。視点を変えれば、今まで見えなかった道が見えてきます。","我慢を続けるだけになっていないか確認を。手放すべきものを見極めて。"],
["死神","DEATH","XIII","✦","終わり・再生・変容","ひとつの章が終わり、新しい始まりの余白が生まれます。変化を受け入れる準備を。","終わったことに執着していないか、変化を必要以上に恐れていないか振り返って。"],
["節制","TEMPERANCE","XIV","⚗","調和・回復・バランス","異なるものを少しずつ混ぜ合わせ、ちょうどよい形を見つける時。焦らず調整を。","極端な選択を避けて。生活や人間関係のバランスを整えましょう。"],
["悪魔","THE DEVIL","XV","⛓","執着・誘惑・束縛","自分を縛っているものに気づく機会。欲望を否定せず、その影響を見つめて。","依存や惰性に流されないように。選択の主導権を取り戻しましょう。"],
["塔","THE TOWER","XVI","ϟ","崩壊・気づき・解放","揺らぎは、本当に必要なものを見直すきっかけ。古い前提を手放すことで再建が始まります。","衝動的な破壊を避けて。変化の中でも守るべき土台を確認して。"],
["星","THE STAR","XVII","☆","希望・癒やし・信頼","遠くに見える希望を、日々の小さな行動につなげて。あなたらしさを取り戻す時です。","理想だけで終わらせず、現実的な一歩を決めましょう。"],
["月","THE MOON","XVIII","☾","夢・不安・未知","すべてがはっきり見えなくても大丈夫。想像力を大切にしつつ、事実を丁寧に確かめて。","不安から結論を急がないで。曖昧な情報を確認することが大切です。"],
["太陽","THE SUN","XIX","☀","喜び・成功・生命力","明るさと率直さが幸運を呼びます。成果を受け取り、喜びを分かち合いましょう。","楽観しすぎず、周囲の状況にも目を向けて。休息も忘れずに。"],
["審判","JUDGEMENT","XX","♬","目覚め・再評価・再出発","過去の経験が新しい意味を持ち始めます。心の呼び声に応え、次の段階へ進む時です。","過去への後悔にとらわれないで。今できる選択に意識を戻しましょう。"],
["世界","THE WORLD","XXI","◎","完成・統合・達成","積み重ねてきたことがひとつの形になります。達成を味わい、次の可能性へ目を向けて。","あと一歩の仕上げを丁寧に。完了を恐れて立ち止まらないで。"]
];
const suits=[["ワンド","WANDS","🔥"],["カップ","CUPS","♧"],["ソード","SWORDS","⚔"],["ペンタクル","PENTACLES","✧"]];
const ranks=[["ACE","エース"],["TWO","2"],["THREE","3"],["FOUR","4"],["FIVE","5"],["SIX","6"],["SEVEN","7"],["EIGHT","8"],["NINE","9"],["TEN","10"],["PAGE","ペイジ"],["KNIGHT","ナイト"],["QUEEN","クイーン"],["KING","キング"]];
const cards=majors.map((m,i)=>({id:"M"+i,name:m[0],en:m[1],num:m[2],symbol:m[3],meaning:m[4],up:m[5],rev:m[6],arcana:"major"}));
suits.forEach((s,si)=>ranks.forEach((r,ri)=>{let name=s[0]+r[1],en=r[0]+" OF "+s[1];let keywords=["始まりと可能性","協力と選択","成長と展開","安定と基盤","試練と変化","調和と前進","信念と試行","努力と熟達","実りと自信","完成と到達","好奇心と学び","行動力と情熱","包容力と直感","成熟と統率"][ri];cards.push({id:"S"+si+"-"+ri,name,en,num:r[0],symbol:s[2],meaning:keywords,up:`${s[0]}のエネルギーが${keywords}を促しています。小さな兆しを見逃さず、今できることを丁寧に進めましょう。`,rev:`${s[0]}に関する流れが滞ったり、力の使い方が偏ったりしているかもしれません。急がず、優先順位を整えてみましょう。`,arcana:"minor"});}));
const positions={one:["あなたへのメッセージ"],three:["過去","現在","未来"],celtic:["現在の状況","課題・障害","顕在意識","潜在意識","過去","近い未来","あなた自身","周囲の環境","願望と恐れ","最終的な展望"]};
const themeAdvice={
general:"今の自分にとって本当に大切なことをひとつ選び、そこに意識を向けてみましょう。",
love:"相手の気持ちを決めつけず、自分の本音も大切にしながら、誠実なコミュニケーションを。",
career:"大きな成果を急ぐより、今日できる具体的な一歩を積み重ねることが道を開きます。",
money:"不安や期待だけで判断せず、お金の流れや自分の価値観を落ち着いて見直しましょう。",
health:"心身の声に耳を傾け、休息や生活のリズムを大切に。気になる症状は医療専門家に相談してください。",
relationships:"相手との違いを尊重しつつ、自分にとって心地よい距離感を丁寧に探してみましょう。"
};
let state={theme:null,spread:null,shuffled:false,shuffleCount:0,selected:[],deck:[],sound:true,audio:null};
function show(id){$$(".screen").forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
function makeStars(){let el=$("#stars");for(let i=0;i<90;i++){let s=document.createElement("i");s.className="star";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.animationDelay=Math.random()*4+"s";s.style.opacity=.15+Math.random()*.55;el.append(s)}}
function tone(freq=420,duration=.08,type="sine",vol=.035){if(!state.sound)return;try{let C=window.AudioContext||window.webkitAudioContext;if(!state.audio)state.audio=new C();let c=state.audio,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(vol,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+duration)}catch(e){}}
function cardBack(){return `<div class="card-back"><div class="back-pattern"><span>✧</span><b>☾</b><span>✧</span></div></div>`}
function renderThemes(){ $("#themeGrid").innerHTML=themes.map(t=>`<button class="theme-card" data-theme="${t.id}"><span class="theme-icon">${t.icon}</span><strong>${t.en}</strong><b>${t.name}</b><small>${t.desc}</small></button>`).join("");$$("[data-theme]").forEach(b=>b.onclick=()=>{state.theme=b.dataset.theme;tone(520,.12);show("spread")});}
function initDeck(){let deck=[...cards];for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}state.deck=deck;state.selected=[];state.shuffled=false;state.shuffleCount=0;$("#shuffleCount").textContent="SHUFFLES · 0";$("#readyBtn").disabled=true;renderDeck();}
function renderDeck(){let stage=$("#deckStage");stage.innerHTML="";for(let i=0;i<13;i++){let el=document.createElement("div");el.className="deck-card";el.innerHTML=cardBack();el.style.zIndex=i;let x=(i-6)*5,y=Math.abs(i-6)*1.7;el.style.transform=`translate(${x}px,${y}px) rotate(${(i-6)*1.25}deg)`;stage.append(el)}}
function shuffleDeck(){state.shuffleCount++;let a=state.deck;for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}let els=$$(".deck-card");els.forEach((el,i)=>{let x=(Math.random()-.5)*300,y=(Math.random()-.5)*130,rot=(Math.random()-.5)*50;el.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`;setTimeout(()=>{el.style.transform=`translate(${(i-6)*5}px,${Math.abs(i-6)*1.7}px) rotate(${(i-6)*1.25}deg)`},250+Math.random()*300)});$("#shuffleCount").textContent=`SHUFFLES · ${state.shuffleCount}`;$("#readyBtn").disabled=false;$("#shuffleHint").textContent="カードが混ざりました。納得できたらカードを選びましょう。";tone(170,.18,"triangle");setTimeout(()=>tone(130,.2,"triangle"),100);setTimeout(()=>tone(210,.16,"triangle"),220);}
function setupDrag(){let stage=$("#deckStage"),down=false,start=0,last=0,moved=0;stage.addEventListener("pointerdown",e=>{down=true;start=e.clientX;last=start;moved=0;stage.classList.add("dragging");stage.setPointerCapture(e.pointerId)});stage.addEventListener("pointermove",e=>{if(!down)return;let dx=e.clientX-last;last=e.clientX;moved+=Math.abs(dx);if(moved>75){shuffleDeck();moved=0}let cardsEl=$$(".deck-card");cardsEl.forEach((c,i)=>{let n=(i-6);c.style.transform=`translate(${n*5+dx*.18}px,${Math.abs(n)*1.7}px) rotate(${n*1.25+dx*.025}deg)`})});let end=()=>{if(!down)return;down=false;stage.classList.remove("dragging");if(moved>8)shuffleDeck();else renderDeck()};stage.addEventListener("pointerup",end);stage.addEventListener("pointercancel",end)}
function setupDraw(){let n=positions[state.spread].length;$("#drawSub").textContent=`${n}枚のカードを選んでください。選んだ順番にリーディングします。`;let pool=[...state.deck];$("#drawStage").innerHTML=Array.from({length:Math.max(12,n+5)},(_,i)=>`<button class="select-card card-back" data-index="${i}" aria-label="カードを選ぶ">${cardBack()}</button>`).join("");$("#drawProgress").textContent=`0 / ${n} 枚 選択済み`;$$(".select-card").forEach(b=>b.onclick=()=>{if(state.selected.length>=n)return;let index=Number(b.dataset.index);let c=pool[index%pool.length];if(state.selected.some(x=>x.card.id===c.id))c=pool.find(x=>!state.selected.some(y=>y.card.id===x.id));state.selected.push({card:c,reversed:Math.random()<.28,position:positions[state.spread][state.selected.length]});b.classList.add("chosen");tone(330,.1);$("#drawProgress").textContent=`${state.selected.length} / ${n} 枚 選択済み`;if(state.selected.length===n)setTimeout(()=>showReveal(),650)});}
function face(c,rev){return `<div class="tarot-face ${rev?"reversed":""}"><div class="roman">${c.num}</div><div class="art">${c.symbol}</div><div class="card-title">${c.en}</div></div>`}
function showReveal(){show("reveal");$("#resultCards").innerHTML=state.selected.map(x=>`<div class="result-card">${face(x.card,x.reversed)}<h3>${x.card.name}</h3><p>${x.reversed?"REVERSED · 逆位置":"UPRIGHT · 正位置"}</p><p>${x.position}</p></div>`).join("");tone(600,.2);setTimeout(()=>tone(760,.35),170)}
function buildReading(){let t=themes.find(x=>x.id===state.theme);let n=state.selected.length;let intro=`${t.name}について、${n}枚のカードが示した物語を読み解きます。カードは未来を固定するものではなく、今のあなたを見つめ直すための象徴です。`;let html=`<p class="reading-intro">${intro}</p>`;state.selected.forEach((x,i)=>{let c=x.card,meaning=x.reversed?c.rev:c.up;let extra=x.reversed?"今は立ち止まって、無理のない形に整えることが助けになります。":"このカードは、あなたの中にある可能性を丁寧に育てるよう促しています。";html+=`<article class="reading-item"><h3>${x.position} — ${c.name}</h3><span class="position">${x.reversed?"REVERSED / 逆位置":"UPRIGHT / 正位置"} · ${c.en}</span><p><b>カードの象徴：</b>${c.meaning}。</p><p><b>あなたへの解釈：</b>${meaning}</p><p><b>この位置からのヒント：</b>${extra}</p></article>`});html+=`<div class="final-message">✧ あなたへのアドバイス ✧<br>${themeAdvice[state.theme]}<br><br>答えを急がず、自分の心にとって誠実な一歩を選んでください。</div>`;$("#readingContent").innerHTML=html;}
function restart(){state.theme=null;state.spread=null;state.selected=[];show("welcome")}
$("#beginBtn").onclick=()=>{tone(440,.15);show("theme")};$("#readyBtn").onclick=()=>{setupDraw();show("draw")};$("#shuffleBtn").onclick=shuffleDeck;$("#interpretBtn").onclick=()=>{buildReading();show("reading")};$("#againBtn").onclick=restart;$("#restartTop").onclick=restart;$("#brandHome").onclick=e=>{e.preventDefault();restart()};$("#soundToggle").onclick=()=>{state.sound=!state.sound;$("#soundToggle").innerHTML=state.sound?"♫ <span> SOUND</span>":"♪ <span> MUTED</span>";if(state.sound)tone(440,.1)};
$$("[data-back]").forEach(b=>b.onclick=()=>show(b.dataset.back));$$("[data-spread]").forEach(b=>b.onclick=()=>{state.spread=b.dataset.spread;initDeck();show("shuffle")});
makeStars();renderThemes();setupDrag();
