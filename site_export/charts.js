/* 可交互 SVG 图表引擎 —— 悬停高亮、滚动生长动画、数字计数 */
const NS="http://www.w3.org/2000/svg";
const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
const PAL={rose:"#e79cb3",roseDeep:"#c76b8c",blue:"#6ea6d6",blueDeep:"#4d84b8",gold:"#f2c14e",ink:"#3c4763",mist:"#efe9df"};

let TIP;
function tip(){ if(!TIP){TIP=document.createElement("div");TIP.className="tip";document.body.appendChild(TIP);} return TIP; }
function showTip(html,x,y){const t=tip();t.innerHTML=html;t.style.opacity=1;
  const w=t.offsetWidth,h=t.offsetHeight;let nx=x+14,ny=y-h-10;
  if(nx+w>innerWidth-8)nx=x-w-14; if(ny<8)ny=y+18; t.style.left=nx+"px";t.style.top=ny+"px";}
function hideTip(){if(TIP)TIP.style.opacity=0;}

const easeOut=t=>1-Math.pow(1-t,3);
function animateVal(from,to,dur,cb,done){const t0=performance.now();
  function step(now){let p=Math.min(1,(now-t0)/dur);cb(from+(to-from)*easeOut(p));
    if(p<1)requestAnimationFrame(step);else if(done)done();}requestAnimationFrame(step);}

const CHARTS=[];
function registerChart(node,playFn){CHARTS.push({node,playFn,played:false});}

/* ===== 图1：横向条形图（致病因素 1~5分）===== */
function chartFig1(mount){
  const data=DATA.fig1, W=680,rowH=54,padL=150,padR=70,H=data.length*rowH+54;
  const max=5, x=v=>padL+(v/max)*(W-padL-padR);
  const barsTop=18, barsBot=24+(data.length-1)*rowH+6+28, axisY=barsBot+14, lineBot=axisY+16;
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const grad=el("linearGradient",{id:"g1",x1:"0",x2:"1",y1:"0",y2:"0"});
  grad.append(el("stop",{offset:"0","stop-color":PAL.rose}),el("stop",{offset:"1","stop-color":PAL.roseDeep}));
  const defs=el("defs");defs.append(grad);svg.append(defs);
  // 纵向参考线：穿透横轴向下延伸（4 分线的强调线单独绘于上层）
  for(let t=0;t<=5;t++){const gx=x(t), hot=(t===4);
    if(!hot) svg.append(el("line",{x1:gx,y1:barsTop,x2:gx,y2:lineBot,stroke:"#eee","stroke-width":1}));
    const tx=el("text",{x:gx,y:lineBot+16,"text-anchor":"middle",
      "font-size":hot?12.5:11,fill:hot?PAL.roseDeep:"#aaa","font-weight":hot?700:400});
    tx.textContent=hot?"4 分":t;svg.append(tx);}
  // 横轴基线（被纵向参考线穿透）
  svg.append(el("line",{x1:x(0),y1:axisY,x2:x(5),y2:axisY,stroke:"#cfc9bf","stroke-width":1.5}));
  const bars=[];
  const labelLeft=22,labelW=padL-16-labelLeft;
  data.forEach((d,i)=>{const y=24+i*rowH;
    // 左侧变量名：分散对齐（首尾对齐，字距均匀撑满）
    const lbl=el("text",{x:labelLeft,y:y+22,"text-anchor":"start","font-size":14,
      fill:PAL.ink,"font-weight":i===0?700:400,textLength:labelW,lengthAdjust:"spacing"});
    lbl.textContent=d.label;svg.append(lbl);
    svg.append(el("rect",{x:padL,y:y+6,width:W-padL-padR,height:28,rx:14,fill:"#f3f0ea"}));
    const bar=el("rect",{x:padL,y:y+6,width:0,height:28,rx:14,fill:i===0?"url(#g1)":PAL.blue,style:"cursor:pointer;transition:opacity .2s"});
    const val=el("text",{x:padL+6,y:y+25,"font-size":13,fill:"#fff","font-weight":700,opacity:0});
    val.textContent=d.value.toFixed(2);
    bar.addEventListener("mousemove",e=>{bars.forEach(b=>b.style.opacity=.35);bar.style.opacity=1;
      showTip(`${d.label}<br><b>${d.value.toFixed(2)}</b> / 5 分`,e.clientX,e.clientY);});
    bar.addEventListener("mouseleave",()=>{bars.forEach(b=>b.style.opacity=1);hideTip();});
    svg.append(bar,val);bars.push(bar);
    bar._to=x(d.value)-padL;bar._val=val;});
  // 4 分阈值线：绘于条形之上，醒目参考基准（穿透横轴），无顶部标签
  const gx4=x(4);
  svg.append(el("line",{x1:gx4,y1:barsTop,x2:gx4,y2:lineBot,stroke:PAL.roseDeep,
    "stroke-width":2,"stroke-dasharray":"5 4",opacity:.92}));
  // 数值标签重新置于最上层，避免被虚线遮挡
  bars.forEach(b=>svg.append(b._val));
  mount.append(svg);
  registerChart(mount,()=>{data.forEach((d,i)=>{const bar=bars[i];
    setTimeout(()=>{animateVal(0,bar._to,900,w=>{w=Math.max(0,w);bar.setAttribute("width",w);
      bar._val.setAttribute("x",padL+w-6);bar._val.setAttribute("text-anchor","end");bar._val.setAttribute("opacity",w>40?1:0);});},i*120);});});
}

/* ===== 图3：雷达图（10维负面情绪频率）+ 每轴插画，前三强调、其余淡化 ===== */
function chartFig2(mount){
  const data=DATA.fig2, N=data.length, S=520, C=S/2, R=150, max=40;
  const svg=el("svg",{viewBox:`-180 -40 ${S+360} ${S+90}`,class:"chart-svg"});
  const ang=i=>-Math.PI/2+i*2*Math.PI/N;
  const pt=(i,r)=>[C+r*Math.cos(ang(i)),C+r*Math.sin(ang(i))];
  // 强调指标：频率前三 + 注意力难集中（学习行为核心信号）
  const top=[...data.map((d,i)=>({v:d.value,i}))].sort((a,b)=>b.v-a.v).slice(0,3).map(o=>o.i);
  const focusIdx=data.findIndex(d=>d.label==="注意力难集中");
  if(focusIdx>=0&&!top.includes(focusIdx))top.push(focusIdx);
  const isTop=i=>top.includes(i);
  const fmt=v=>v.toFixed(1);   // 强调数字统一 1 位小数
  // 网格环 + 刻度（图内不带 %）
  [10,20,30,40].forEach(t=>{const r=R*t/max;let d="";
    for(let i=0;i<N;i++){const p=pt(i,r);d+=(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1);}
    svg.append(el("path",{d:d+"Z",fill:"none",stroke:"#ece7de","stroke-width":1}));
    const t2=el("text",{x:C+4,y:C-r+3,"font-size":10,fill:"#c3bcb0"});t2.textContent=t;svg.append(t2);});
  // 轴线 + 插画（内，紧贴环外）+ 标签（外，越过插画）——避免同轴重叠
  const IC=46;                                             // 图标尺寸（再放大）
  data.forEach((d,i)=>{const p=pt(i,R);const hot=isTop(i);
    const op=hot?1:0.78, col=hot?PAL.roseDeep:"#7f8698";   // 其余透明度再提高
    svg.append(el("line",{x1:C,y1:C,x2:p[0],y2:p[1],stroke:"#ece7de","stroke-width":1}));
    // 插画：紧贴网格环外侧
    const ic=pt(i,R+34);
    const fo=el("foreignObject",{x:ic[0]-IC/2,y:ic[1]-IC/2,width:IC,height:IC,opacity:op,style:"overflow:visible"});
    const div=document.createElement("div");div.style.cssText=`width:${IC}px;height:${IC}px`;
    div.innerHTML=ILLO.emo(d.icon,col);fo.append(div);svg.append(fo);
    // 标签：更外侧，越过插画，拉开距离
    const l=pt(i,R+80);const anchor=Math.abs(l[0]-C)<8?"middle":(l[0]>C?"start":"end");
    const tx=el("text",{x:l[0],y:l[1]+5,"text-anchor":anchor,"font-size":hot?17:15.5,
      fill:hot?PAL.ink:"#7f8698","font-weight":hot?700:500,opacity:op});
    tx.textContent=hot?`${d.label} ${fmt(d.value)}`:d.label;svg.append(tx);});
  const poly=el("path",{fill:"rgba(199,107,140,.2)",stroke:PAL.roseDeep,"stroke-width":2.5,"stroke-linejoin":"round"});
  svg.append(poly);
  const dots=data.map((d,i)=>{const hot=isTop(i);
    const c=el("circle",{cx:C,cy:C,r:hot?6:4,fill:hot?PAL.roseDeep:"#fff",
      stroke:PAL.roseDeep,"stroke-width":2.5,opacity:hot?1:.5,style:"cursor:pointer"});
    c.addEventListener("mousemove",e=>{c.setAttribute("r",hot?9:7);showTip(`${d.label}<br><b>${fmt(d.value)}%</b> 的青少年常出现`,e.clientX,e.clientY);});
    c.addEventListener("mouseleave",()=>{c.setAttribute("r",hot?6:4);hideTip();});svg.append(c);return c;});
  mount.append(svg);
  registerChart(mount,()=>{animateVal(0,1,1100,prog=>{let d="";
    data.forEach((dd,i)=>{const r=R*(dd.value/max)*prog;const p=pt(i,r);
      d+=(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1);dots[i].setAttribute("cx",p[0]);dots[i].setAttribute("cy",p[1]);});
    poly.setAttribute("d",d+"Z");});});
}

/* ===== 图4：矩形树图（情感支持对象占比）配色不变 ===== */
function chartFig3(mount){
  const data=[...DATA.fig3].sort((a,b)=>b.value-a.value);
  const cols=[PAL.roseDeep,PAL.rose,PAL.blueDeep,PAL.blue,"#9db8a8","#cdb98e"];
  const W=680,H=430,gap=4;
  const svg=el("svg",{viewBox:`0 0 ${W+86} ${H}`,class:"chart-svg"});   // 右侧留白给引导标注
  const total=data.reduce((s,d)=>s+d.value,0);
  // —— squarified 树图布局 ——
  const items=data.map((d,i)=>({...d,col:cols[i%cols.length]}));
  const rects=squarify(items.map(it=>it.value),{x:0,y:0,w:W,h:H},total);
  const cells=[];
  items.forEach((it,i)=>{const r=rects[i];
    const g=el("g",{style:"cursor:pointer"});
    const rc=el("rect",{x:r.x+gap/2,y:r.y+gap/2,width:Math.max(0,r.w-gap),height:Math.max(0,r.h-gap),
      rx:7,fill:it.col,style:"transition:opacity .2s",opacity:0});
    g.append(rc);
    // 标签：足够大时显示名称+百分比（白字，无 % 号仍保留此处百分比为占比语义）
    const big=r.w>78&&r.h>52, mid=r.w>56&&r.h>34;
    const cx=r.x+r.w/2, cy=r.y+r.h/2;
    if(big||mid){
      const t1=el("text",{x:cx,y:cy-(big?9:2),"text-anchor":"middle","font-size":big?22:11.5,
        fill:"#fff","font-weight":700,opacity:0,style:"pointer-events:none"});t1.textContent=it.label;
      const t2=el("text",{x:cx,y:cy+(big?22:13),"text-anchor":"middle","font-size":big?21:10.5,
        fill:"#fff","font-weight":900,opacity:0,style:"pointer-events:none"});t2.textContent=it.value+"%";
      g.append(t1,t2);g._lbls=[t1,t2];
    }
    // 太小放不下标签 → 引导线 + 块外标注
    if(!big&&!mid){
      const sx=r.x+r.w, sy=r.y+r.h/2, ex=W+8, ey=sy;
      const ln=el("path",{d:`M${sx},${sy}L${ex},${ey}`,fill:"none",stroke:it.col,"stroke-width":1.5,opacity:0});
      const t=el("text",{x:ex+4,y:ey+4,"text-anchor":"start","font-size":13.5,fill:PAL.ink,"font-weight":600,opacity:0,style:"pointer-events:none"});
      t.textContent=`${it.label} ${it.value}%`;g.append(ln,t);g._lbls=[ln,t];}
    g.addEventListener("mousemove",e=>{cells.forEach(c=>c.rc.style.opacity=.4);rc.style.opacity=1;
      showTip(`${it.label}<br><b>${it.value}%</b> 的青少年首选`,e.clientX,e.clientY);});
    g.addEventListener("mouseleave",()=>{cells.forEach(c=>c.rc.style.opacity=1);hideTip();});
    svg.append(g);cells.push({g,rc,lbls:g._lbls||[]});});
  mount.append(svg);
  registerChart(mount,()=>{cells.forEach((c,i)=>setTimeout(()=>{
    animateVal(0,1,500,v=>c.rc.setAttribute("opacity",v));
    c.lbls.forEach(l=>l.setAttribute("opacity",1));},i*90));});
}

/* ===== 图4：倾诉对象 —— 参考插画树图(fig4_ref.png) + 交互热区 ===== */
function chartFig4Tree(mount){
  const D={}; DATA.fig3.forEach(d=>D[d.label]=d.value);
  // 参考图裁剪尺寸(fig4_ref.png)：1302×754，裁剪自 333.png 偏移 ox=60,oy=182
  const CW=1302,CH=754, ox=60,oy=182;
  const R=(l,t,r,b)=>({l:(l-ox)/CW*100,t:(t-oy)/CH*100,w:(r-l)/CW*100,h:(b-t)/CH*100});
  // 各色块边界(原 333.png 像素，缝隙中心对齐)：父母红/朋友粉/同学蓝/从不浅蓝/家里绿/老师黄
  const cells=[
    {label:"父母",value:D["父母"],box:R(74,190,603,931)},
    {label:"朋友",value:D["朋友"],box:R(603,190,999,632)},
    {label:"同学",value:D["同学"],box:R(999,190,1212,632)},
    {label:"从不向他人诉说",value:D["从不向他人诉说"],box:R(603,632,888,931)},
    {label:"家里其他人",value:D["家里其他人"],box:R(888,632,1152,931)},
    {label:"老师",value:D["老师"],box:R(1152,632,1214,931)}   // 仅米色条(实际色块)，不含右侧空白
  ];
  const host=mount;
  host.style.cssText="position:relative;line-height:0";
  host.innerHTML='<img src="fig4_ref.png" alt="情绪低落时青少年最先找谁倾诉：父母46.62% 朋友21.13% 同学11.33% 从不向他人诉说9.80% 家里其他人9.09% 老师2.03%" style="display:block;width:100%;height:auto;border-radius:12px">';
  const veils=cells.map(c=>{
    const a=document.createElement("div");         // 热区＋遮罩合一
    a.style.cssText=`position:absolute;left:${c.box.l}%;top:${c.box.t}%;width:${c.box.w}%;height:${c.box.h}%;`
      +`cursor:pointer;border-radius:7px;background:rgba(24,22,42,0);transition:background .2s,box-shadow .2s`;
    a.addEventListener("mouseenter",()=>{
      veils.forEach((v,j)=>{v.style.background=cells[j]===c?"rgba(24,22,42,0)":"rgba(24,22,42,.5)";});
      a.style.boxShadow="inset 0 0 0 3px rgba(255,255,255,.9)";});
    a.addEventListener("mousemove",e=>showTip(`${c.label}<br><b>${c.value.toFixed(2)}%</b> 的青少年首选`,e.clientX,e.clientY));
    a.addEventListener("mouseleave",()=>{
      veils.forEach(v=>{v.style.background="rgba(24,22,42,0)";v.style.boxShadow="none";});hideTip();});
    host.append(a);return a;
  });
}
/* squarified treemap：返回与输入同序的矩形数组 */
function squarify(values,rect,total){
  const out=new Array(values.length);
  const idx=values.map((v,i)=>i);           // 保持原序映射
  let items=idx.map(i=>({i,v:values[i]/total*rect.w*rect.h}));
  let {x,y,w,h}=rect, row=[], i=0;
  const worst=(row,len)=>{const s=row.reduce((a,b)=>a+b.v,0);
    const mx=Math.max(...row.map(r=>r.v)),mn=Math.min(...row.map(r=>r.v));
    return Math.max((len*len*mx)/(s*s),(s*s)/(len*len*mn));};
  const layoutRow=(row,len,horiz)=>{const s=row.reduce((a,b)=>a+b.v,0);const thick=s/len;
    let off=horiz?y:x;
    row.forEach(r=>{const side=r.v/thick;
      if(horiz){out[r.i]={x,y:off,w:thick,h:side};off+=side;}
      else{out[r.i]={x:off,y,w:side,h:thick};off+=side;}});
    return thick;};
  while(i<items.length){
    const len=Math.min(w,h);const it=items[i];
    const test=[...row,it];
    if(row.length===0||worst(test,len)<=worst(row,len)){row=test;i++;}
    else{const horiz=(w>=h);const thick=layoutRow(row,len,horiz);
      if(horiz){x+=thick;w-=thick;}else{y+=thick;h-=thick;}row=[];}
  }
  if(row.length){const horiz=(w>=h);layoutRow(row,Math.min(w,h),horiz);}
  return out;
}
/* ===== 图4：分组柱状图（成绩焦虑组别 × 抑郁/焦虑风险 %）===== */
/* ===== 图2：堆叠柱状图 + 过渡连接带（成绩认同度 × 心理风险，麦肯锡式）===== */
function chartFig4(mount,legendHost){
  const g4=DATA.fig4,groups=g4.groups,series=g4.series,N=groups.length,M=series.length;
  const W=680,H=440,padL=44,padR=20,padB=58,padT=34,max=70;
  const cols=["#AFC9D8","#6ea6d6","#3f6f9e"];          // 柱体（自下而上：浅→深）
  const conn=["rgba(175,201,216,.4)","rgba(110,166,214,.35)","rgba(63,111,158,.3)"]; // 连接带
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const plotW=W-padL-padR,plotH=H-padT-padB,base=padT+plotH;
  const slotW=plotW/N, colW=slotW*0.56;
  const cx=i=>padL+slotW*(i+0.5);                       // 柱中心
  const yv=(v,prog)=>base-(v/max)*plotH*prog;
  // 横向网格 + 纵轴刻度（图内不带 %）
  for(let t=0;t<=max;t+=10){const gy=yv(t,1);
    svg.append(el("line",{x1:padL,y1:gy,x2:W-padR,y2:gy,stroke:"#eee"}));
    const tx=el("text",{x:padL-8,y:gy+4,"text-anchor":"end","font-size":11,fill:"#aaa"});tx.textContent=t;svg.append(tx);}
  // 累积边界：bot/top（原始值）
  const bnd=groups.map((_,gi)=>{let acc=0;return series.map(s=>{const b=acc;acc+=s.data[gi];return[b,acc];});});
  // —— 连接带（画在柱体下层）——
  const conns=[];
  for(let gi=0;gi<N-1;gi++)for(let si=0;si<M;si++){
    const p=el("path",{fill:conn[si],stroke:"none"});p._gi=gi;p._si=si;svg.append(p);conns.push(p);}
  // —— 柱体分段 + 数值标签（段够高→段内；过窄→引导线在一旁）——
  const MINH=16;                                        // 段内显示的最小高度阈值
  const segs=[],inLbls=[],outLbls=[];
  groups.forEach((g,gi)=>{
    series.forEach((s,si)=>{
      const r=el("rect",{x:cx(gi)-colW/2,width:colW,fill:cols[si],style:"cursor:pointer;transition:opacity .2s"});
      r.addEventListener("mousemove",e=>{segs.forEach(o=>o.style.opacity=.45);segs.filter(o=>o._si===si).forEach(o=>o.style.opacity=1);
        showTip(`<b>${g}</b><br>${s.name}：<b>${s.data[gi]}</b>`,e.clientX,e.clientY);});
      r.addEventListener("mouseleave",()=>{segs.forEach(o=>o.style.opacity=1);hideTip();});
      r._gi=gi;r._si=si;svg.append(r);segs.push(r);
      const t=el("text",{"text-anchor":"middle","font-size":12,"font-weight":600,
        fill:si===0?PAL.ink:"#fff",style:"pointer-events:none"});t.textContent=s.data[gi];
      inLbls.push({t,gi,si});svg.append(t);});
    // x 轴类别标签
    const lbl=el("text",{x:cx(gi),y:H-padB+24,"text-anchor":"middle","font-size":12.5,fill:PAL.ink});
    lbl.textContent=g;svg.append(lbl);});
  // 过窄段的引导线 + 外部数值（画在最上层）
  segs.forEach(r=>{const[b,tp]=bnd[r._gi][r._si];
    if((tp-b)/max*plotH < MINH){
      const right=r._gi < N-1;                           // 末列引向左侧
      const ln=el("path",{fill:"none",stroke:cols[r._si],"stroke-width":1});
      const tx=el("text",{"font-size":11.5,"font-weight":700,fill:cols[r._si],
        "text-anchor":right?"start":"end",style:"pointer-events:none"});
      tx.textContent=series[r._si].data[r._gi];svg.append(ln);svg.append(tx);
      outLbls.push({gi:r._gi,si:r._si,ln,tx,right});
    }});
  // 静态图例
  if(legendHost){legendHost.innerHTML="";series.forEach((s,si)=>{const sp=document.createElement("span");
    sp.style.cursor="default";sp.innerHTML=`<i style="background:${cols[si]}"></i>${s.name}`;legendHost.append(sp);});}
  mount.append(svg);
  function layout(prog){
    segs.forEach(r=>{const[b,tp]=bnd[r._gi][r._si];const yT=yv(tp,prog),yB=yv(b,prog);
      r.setAttribute("y",yT);r.setAttribute("height",Math.max(0,yB-yT));});
    inLbls.forEach(o=>{const[b,tp]=bnd[o.gi][o.si];const yT=yv(tp,prog),yB=yv(b,prog);
      o.t.setAttribute("x",cx(o.gi));o.t.setAttribute("y",(yT+yB)/2+4);
      o.t.setAttribute("opacity",(yB-yT)>=MINH?1:0);});   // 过窄段隐藏段内标签
    conns.forEach(p=>{const gi=p._gi,si=p._si;
      const xr=cx(gi)+colW/2, xl=cx(gi+1)-colW/2;
      const[b0,t0]=bnd[gi][si],[b1,t1]=bnd[gi+1][si];
      p.setAttribute("d",`M${xr},${yv(t0,prog)}L${xl},${yv(t1,prog)}L${xl},${yv(b1,prog)}L${xr},${yv(b0,prog)}Z`);});
    // 引导线：从段中点引出，斜向柱侧上方标注数值
    const minGi=Math.min(...outLbls.map(o=>o.gi));       // 最左一条用更陡角度，其余保持原样
    outLbls.forEach(o=>{const[b,tp]=bnd[o.gi][o.si];const my=(yv(tp,prog)+yv(b,prog))/2;
      const sx=o.right?cx(o.gi)+colW/2:cx(o.gi)-colW/2;
      const steep=(o.gi===minGi);
      const dx=steep?15:22, dy=steep?26:14;
      const ex=o.right?sx+dx:sx-dx, ey=my-dy;
      o.ln.setAttribute("d",`M${sx},${my}L${ex},${ey}`);
      o.tx.setAttribute("x",ex+(o.right?3:-3));o.tx.setAttribute("y",ey+4);
      o.tx.setAttribute("opacity",prog>0.6?1:0);});
  }
  registerChart(mount,()=>animateVal(0,1,1000,prog=>layout(prog)));
  layout(0.0001);
}

/* ===== 图5：象形图（治疗困境 1~5分，每行5个小人按分值填充）===== */
/* ===== 图5：象形图（治疗困境 1~5 分）——学生图标，每行 10 个（每个 0.5 分）===== */
function chartFig5(mount){
  const data=DATA.fig5, N=10, W=680,rowH=50,padL=252;
  const iconW=(W-padL-46)/N;              // 每个小人的节距（含间隙），10 个铺满行宽
  const IC=Math.min(iconW*0.68,28);        // 人像本体≈节距的0.68，留出清晰间隙（对齐参考图观感）
  const H=data.length*rowH+20;
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const labelLeft=14,labelW=padL-20-labelLeft;
  const rowSpan=N*iconW;                                  // 一行图标区总宽（进度条量程）
  // 指定着色人数覆盖（这几行按人数，其余按 数值/5）
  const PEOPLE_OVER={3.61:7.38,3.48:6.71,3.38:6.53,3.34:6.42,3.10:6.32};
  const targetW=d=>PEOPLE_OVER[d.value]!=null?PEOPLE_OVER[d.value]/N*rowSpan:d.value/5*rowSpan;
  const NS="http://www.w3.org/2000/svg";
  // 内联 SVG 学生图标（可被 SVG clipPath 裁切）
  const studentSVG=(x,y,color)=>{const g=document.createElementNS(NS,"g");
    g.setAttribute("transform",`translate(${x},${y}) scale(${IC/30})`);
    g.setAttribute("fill",color);                        // fill 放在 g 上（内层 path 继承）
    g.innerHTML=ILLO.student(color).replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");return g;};
  const defs=document.createElementNS(NS,"defs");svg.append(defs);
  const studentH=IC*40/30, groundY=Math.round(12-2+studentH-2), groundH=5;  // 学生脚下的连续进度基线
  const rows=[];
  data.forEach((d,i)=>{const y=12+i*rowH;const hot=i===0;const col=hot?PAL.roseDeep:PAL.blue;
    const gY=y-14+groundY;
    // 左侧变量名：分散对齐（首尾对齐，字距撑满）
    const lbl=el("text",{x:labelLeft,y:y+IC/2+5,"text-anchor":"start","font-size":13.5,
      fill:PAL.ink,"font-weight":hot?700:400,textLength:labelW,lengthAdjust:"spacing"});
    lbl.textContent=d.label;svg.append(lbl);
    // 灰底：连续基线 + 整行学生
    svg.append(el("rect",{x:padL,y:gY,width:rowSpan,height:groundH,rx:groundH/2,fill:"#e7e1d6"}));
    for(let k=0;k<N;k++)svg.append(studentSVG(padL+k*iconW+(iconW-IC)/2,y,"#e7e1d6"));
    // 彩色层（基线 + 学生），用一个 clip 矩形自左向右连续揭示（进度条，精确到像素）
    const clipId=`f5clip${i}`;const cp=document.createElementNS(NS,"clipPath");cp.setAttribute("id",clipId);
    const cr=document.createElementNS(NS,"rect");cr.setAttribute("x",padL);cr.setAttribute("y",y-4);
    cr.setAttribute("height",studentH+8);cr.setAttribute("width",0);cp.append(cr);defs.append(cp);
    const g=el("g",{style:"cursor:pointer","clip-path":`url(#${clipId})`});
    g.append(el("rect",{x:padL,y:gY,width:rowSpan,height:groundH,rx:groundH/2,fill:col}));
    for(let k=0;k<N;k++)g.append(studentSVG(padL+k*iconW+(iconW-IC)/2,y,col));
    const val=el("text",{x:padL+rowSpan+10,y:y+IC/2+6,"font-size":15.5,fill:PAL.roseDeep,"font-weight":900,opacity:0});
    // 悬停感应（覆盖整行）
    const hit=el("rect",{x:padL,y:y-2,width:rowSpan,height:IC+4,fill:"transparent",style:"cursor:pointer"});
    hit.addEventListener("mousemove",e=>showTip(`${d.label}<br><b>${d.value.toFixed(2)}</b> / 5 分`,e.clientX,e.clientY));
    hit.addEventListener("mouseleave",()=>hideTip());
    svg.append(g,val,hit);rows.push({cr,val,d});});
  mount.append(svg);
  registerChart(mount,()=>{rows.forEach((r,i)=>setTimeout(()=>{
    const wEnd=targetW(r.d);                                     // 终点宽度（含手动覆盖）
    animateVal(0,r.d.value,900,v=>{r.cr.setAttribute("width",(v/r.d.value*wEnd).toFixed(1));  // 进度条自左向右
      r.val.setAttribute("opacity",1);r.val.textContent=v.toFixed(2);});},i*100));});
}
