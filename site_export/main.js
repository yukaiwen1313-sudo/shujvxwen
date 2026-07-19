/* 滚动引擎：天空由阴沉→晴朗、天气标记、进场动画、图表触发、数字计数 */

// ---- 天空色标（scroll 进度 0→1）----
/* 修改开始：克制冷调专题色板，阴沉→缓慢放晴，柔和不生硬分层 */
const SKY=[
  {p:0.00,top:"#3d4460",mid:"#4a5170",bot:"#5a6180"}, // 阴沉·深灰蓝压抑
  {p:0.30,top:"#4c5372",mid:"#5c6284",bot:"#6b7190"}, // 阴云·雾紫蓝
  {p:0.58,top:"#5f78a6",mid:"#8296c2",bot:"#aabfe0"}, // 提亮·灰蓝（提高彩度）
  {p:0.82,top:"#6fa9dc",mid:"#a6cfee",bot:"#f0dcae"}, // 破晓·清透蓝 + 暖金
  {p:1.00,top:"#5fb4ec",mid:"#a2d6f5",bot:"#eaf3ea"}  // 收束·明净天蓝
];
/* 修改结束 */
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const rgb=a=>`rgb(${a.map(Math.round).join(",")})`;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function skyAt(p){let i=0;while(i<SKY.length-1&&p>SKY[i+1].p)i++;
  const a=SKY[i],b=SKY[Math.min(i+1,SKY.length-1)];const t=b.p===a.p?0:(p-a.p)/(b.p-a.p);
  return{top:rgb(mix(hx(a.top),hx(b.top),t)),mid:rgb(mix(hx(a.mid),hx(b.mid),t)),bot:rgb(mix(hx(a.bot),hx(b.bot),t))};}

const WEATHER=[
  {p:0,   t:"阴沉",  ic:"☁"},{p:.3,t:"阴云",ic:"🌧"},
  {p:.55, t:"转晴",  ic:"⛅"},{p:.78,t:"破晓",ic:"🌤"},{p:.92,t:"晴朗",ic:"☀"}];

// ---- 生成云、雨、星、鸟 ----
function seed(){
  /* 修改开始：云减为 3 层弥散团（不同大小/透明/速度），移动很轻不抢戏 */
  const clouds=document.getElementById("clouds");
  const conf=[ // [top%, width, opacity, driftSeconds] —— 提速：可察觉但仍轻缓
    [10, 520, .34, 55],
    [30, 680, .26, 72],
    [58, 440, .30, 62]];
  conf.forEach((c,i)=>{const d=document.createElement("div");d.className="cloud";
    d.style.top=c[0]+"%";d.style.left=(-30+i*26)+"%";d.style.width=c[1]+"px";d.style.color="#B8BDCF";
    d.style.opacity=c[2];d.innerHTML=ILLO.cloud(c[1]);
    d.style.animation=`drift${i} ${c[3]}s linear infinite`;clouds.append(d);
    const kf=`@keyframes drift${i}{from{transform:translateX(0)}to{transform:translateX(${window.innerWidth*1.2}px)}}`;
    const s=document.createElement("style");s.textContent=kf;document.head.append(s);});

  // 雨：更细更轻（宽度/透明由 CSS 控制），数量克制
  const rain=document.getElementById("rain");
  for(let i=0;i<45;i++){const r=document.createElement("div");r.className="raindrop";
    r.style.left=Math.random()*100+"%";r.style.top=(-20+Math.random()*40)+"%";
    r.style.animationDuration=(.6+Math.random()*.6)+"s";r.style.animationDelay=(Math.random()*2)+"s";
    r.style.opacity=.3+Math.random()*.35;rain.append(r);}

  const stars=document.getElementById("stars");
  for(let i=0;i<50;i++){const s=document.createElement("div");s.className="star";
    const sz=Math.random()*2.2+.8;s.style.width=s.style.height=sz+"px";
    s.style.left=Math.random()*100+"%";s.style.top=Math.random()*70+"%";
    s.style.animationDelay=(Math.random()*3)+"s";stars.append(s);}

  // 鸟：极度克制，仅 3 只，靠 onScroll 只在后段淡入；样式简洁细线
  const birds=document.getElementById("birds");
  for(let i=0;i<3;i++){const b=document.createElement("div");b.className="bird";
    b.style.top=(16+Math.random()*24)+"%";b.style.animationDuration=(26+Math.random()*16)+"s";
    b.style.animationDelay=(Math.random()*10)+"s";
    const flap=(.5+Math.random()*.35).toFixed(2); // 每只扇翅节奏略不同
    // 左右两翼独立分组，绕身体中心上下扇动
    b.innerHTML=`<svg width="30" height="14" viewBox="0 0 30 14" style="overflow:visible">
      <g class="wing wl" style="animation-duration:${flap}s"><path d="M15,7 Q8,2 2,7" fill="none" stroke="#5a6180" stroke-width="1.6" stroke-linecap="round"/></g>
      <g class="wing wr" style="animation-duration:${flap}s"><path d="M15,7 Q22,2 28,7" fill="none" stroke="#5a6180" stroke-width="1.6" stroke-linecap="round"/></g>
    </svg>`;
    birds.append(b);}
  document.getElementById("hills").innerHTML=ILLO.hills();

  // 飘浮空气颗粒/微尘：缓慢上升，大小/透明/时长各异，克制氛围
  const parts=document.getElementById("particles");
  for(let i=0;i<48;i++){const m=document.createElement("div");m.className="mote";
    const sz=Math.random()*3+1.2;m.style.width=m.style.height=sz+"px";
    m.style.left=Math.random()*100+"%";
    const op=(0.25+Math.random()*0.45).toFixed(2);m.style.setProperty("--mo",op);
    m.style.animationDuration=(16+Math.random()*20)+"s";
    m.style.animationDelay=(-Math.random()*30)+"s";parts.append(m);}
  /* 修改结束 */
}

// ---- 滚动更新 ----
const grad=document.getElementById("sky-gradient"),glow=document.getElementById("sky-glow"),
  sun=document.getElementById("sun"),
  starsL=document.getElementById("stars"),cloudsL=document.getElementById("clouds"),
  rainL=document.getElementById("rain"),birdsL=document.getElementById("birds"),
  hillsL=document.getElementById("hills"),
  bar=document.getElementById("progress-bar"),wIcon=document.getElementById("weather-icon"),
  wText=document.getElementById("weather-text"),badge=document.getElementById("weather-badge");
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function onScroll(){
  const max=document.body.scrollHeight-innerHeight;
  const p=clamp(max>0?scrollY/max:0,0,1);
  /* 修改开始：背景随滚动的弥散/克制表现 */
  const s=skyAt(p);
  grad.style.background=`linear-gradient(180deg,${s.top} 0%,${s.mid} 48%,${s.bot} 100%)`;
  bar.style.width=(p*100)+"%";
  // 弥散光晕：越往后越亮（氛围渐开），最高约 .8
  glow.style.opacity=clamp(0.4+p*0.5,0.4,0.9);
  // 云：由云层灰渐冷白，后段轻淡出（不完全消失，保留氛围）
  const cloudCol=rgb(mix(hx("#B8BDCF"),hx("#EEF0F5"),clamp(p*1.3,0,1)));
  cloudsL.querySelectorAll(".cloud").forEach(c=>c.style.color=cloudCol);
  cloudsL.style.opacity=clamp(1-(p-0.78)/0.3,0.25,1);
  // 雨：前段明显，中段渐无（情绪氛围层）
  rainL.style.opacity=clamp(1-p/0.42,0,1);
  // 太阳：问题"被看见"之后才慢慢放晴 —— 后段柔和升起，无光芒线
  const su=clamp((p-0.66)/0.32,0,1);
  sun.style.opacity=su*0.92;
  sun.style.transform=`scale(${0.6+su*0.55}) translateY(${(1-su)*50}px)`;
  // 山：极缓视差（随滚动微微下沉），营造纵深
  hillsL.style.transform=`translateY(${clamp(p,0,1)*26}px)`;
  // 空气颗粒：阴沉段无（只保留雨），转晴（p≈.55）起淡入，作为放晴氛围
  const partsL=document.getElementById("particles");
  if(partsL) partsL.style.opacity=clamp((p-0.5)/0.2,0,1);
  // 星：转变期微弱闪现，晴天淡出（克制）
  starsL.style.opacity=clamp(1-Math.abs(p-0.46)/0.34,0,1)*0.42;
  // 鸟：仅后段作为"放晴"补充信号
  birdsL.style.opacity=clamp((p-0.78)/0.2,0,1)*0.75;
  // 天气标记：浅底反白/深字自适应
  let w=WEATHER[0];for(const x of WEATHER)if(p>=x.p)w=x;
  wIcon.textContent=w.ic;wText.textContent=w.t;
  badge.style.color=p>0.7?"#3c4763":"#fff";
  badge.style.background=p>0.7?"rgba(255,255,255,.55)":"rgba(30,38,58,.30)";
  /* 修改结束 */
}

// ---- 进场 + 图表触发 ----
function initObservers(){
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");});},{threshold:0.15});
  document.querySelectorAll(".reveal").forEach(n=>io.observe(n));
  const cio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){
    const c=CHARTS.find(c=>c.node===e.target);if(c&&!c.played){c.played=true;c.playFn();}}});},{threshold:0.3});
  CHARTS.forEach(c=>cio.observe(c.node));
  // 关键数字计数
  const sio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){
    const n=e.target,to=parseFloat(n.dataset.to),suf=n.dataset.suffix||"%";
    animateVal(0,to,1400,v=>n.innerHTML=v.toFixed(1)+`<span class="unit">${suf}</span>`);sio.unobserve(n);}});},{threshold:0.6});
  document.querySelectorAll(".stat .num[data-to]").forEach(n=>sio.observe(n));
}

seed();initObservers();onScroll();
addEventListener("scroll",()=>requestAnimationFrame(onScroll),{passive:true});
addEventListener("resize",onScroll);
