/* 叙事内容组装：文本 + 图表挂载点
   ── 分节清晰，便于后续单独修改：每个 <section> 为一个可独立编辑的模块 ── */
const story=document.getElementById("story");
const h=(html)=>{const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstChild;};
function chartCard(id,title,meta,src,note){
  return `<div class="chart-card reveal">
    <h3>${title}</h3><div class="meta">${meta}</div>
    <div class="legend" id="lg_${id}"></div>
    <div id="${id}"></div>
    ${note?`<div class="chart-note">注：${note}</div>`:""}
    <div class="chart-src">${src}</div></div>`;
}

/* 图3 专用卡片：顶部导语 + 四角小卡片环绕居中雷达图（卡片按对应指标就近摆放）*/
function radarCard(id,title,meta,lead,cards,src,note){
  const card=(g,pos)=>`<div class="rd-card rd-${pos} reveal"><h4>${g.h}</h4><p>${g.p}</p></div>`;
  return `<div class="chart-card reveal rd-wrap">
    <h3>${title}</h3><div class="meta">${meta}</div>
    <p class="rd-lead reveal">${lead}</p>
    <div class="rd-grid">
      ${card(cards.tl,"tl")}
      ${card(cards.tr,"tr")}
      <div class="rd-center"><div class="legend" id="lg_${id}"></div><div id="${id}"></div></div>
      ${card(cards.bl,"bl")}
      ${card(cards.br,"br")}
    </div>
    ${note?`<div class="chart-note">注：${note}</div>`:""}
    <div class="chart-src">${src}</div></div>`;
}

/* 象形图：total 个人形，hi 个高亮（“每 total 人有 hi 人”）*/
function pictoGroup(total,hi,color){
  let s="";
  for(let i=0;i<total;i++){
    const on=i<hi;
    s+=`<span class="pico${on?" on":""}" style="${on?`--pc:${color}`:""};transition-delay:${i*70}ms">${ILLO.person(on?color:"#cdd3e2")}</span>`;
  }
  return `<div class="picto-row">${s}</div>`;
}
/* 上下堆叠双卡：徽章 + 描述句 + 大字比例 + 象形人 + 虚线 + 右对齐来源（按参考样式）*/
function regionCards(cards){
  const body=cards.map(g=>`
    <div class="region-card reveal" style="--rc:${g.color}">
      <div class="region-tag">${g.region}</div>
      <p class="region-desc">${g.desc}</p>
      <div class="region-big" style="color:${g.color}">${g.big}</div>
      ${pictoGroup(g.total,g.hi,g.color)}
      <div class="region-sep"></div>
      <div class="region-src">${g.src}</div>
    </div>`).join("");
  return `<div class="region-wrap">${body}</div>`;
}

story.innerHTML=`
<!-- ============ HERO ============ -->
<section id="hero">
  <div class="kicker">数据新闻 · 青少年心理健康</div>
  <h1>被掏空的<span class="smoke">成长</span></h1>
  <div class="sub">教育竞争背后的青春"心"困境</div>
  <div class="byline"></div>
  <div id="scroll-cue">向下滚动 · 拨云见日<span class="arrow"></span></div>
</section>

<!-- ============ 开篇故事 ============ -->
<section data-mod="opening">
  <div class="panel reveal">
    <p>时隔数年，当陈曦（化名）在大学心理普测量表上勾下"经常觉得活着没有意义"的选项时，高中那些煎熬的日夜依然清晰：白天在学校，她难以集中注意力，听不进课程内容，连和同学搭一句话都像要耗尽全身力气；夜间辗转难眠，即便睡着也频繁被噩梦惊醒；大把抗焦虑药吞下去，胸闷心悸却丝毫未减。最崩溃的时候，脑海里一直有一个声音告诉她：<span class="em">"是不是结束了生命，就不用承受这份痛苦了？"</span></p>
    <p>她靠着近乎麻木的韧劲撑过一轮又一轮考试，拖着被焦虑反复啃噬的心神闯过了高考，最终考入一所 211 高校，抵达了父母和老师反复描绘的那个终点。只是站在终点之后，她没有感到想象中的如释重负。过去，她所有的时间都被学习和成绩填满；如今，当压力暂时褪去，她才前所未有地感受到，自己心里留下了一块不知道该用什么填补的空白。<span class="em">"焦虑的情绪慢慢从身体里剥离出去，只剩麻木和空洞，很难体会到开心或痛苦，干什么都没劲。"</span></p>
    <p>她不曾遭遇重大人生变故，只是在高压应试环境中按部就班地长大——<span class="em">和这个时代千千万万的同龄人一样。</span></p>
  </div>
</section>

<!-- ============ 数据透视 ============ -->
<section data-mod="overview">
  <div class="section-illo reveal"><img src="illo-tired.png" alt="伏案疲惫的少女" style="display:block;width:300px;max-width:70%;height:auto;margin:0 auto"></div>
  <div class="chapter-head reveal"><span class="idx">数据透视</span><h2>青春心灵亮起红灯</h2></div>
  <div class="panel reveal"><p>个体的感受或许难以呈现问题的全貌，但越来越多的调查数据表明，<span class="em">青少年心理亚健康并非少数人的偶发困境，而是一场正在全球范围内蔓延的公共健康危机。</span></p></div>
  ${regionCards([
    {region:"全球",total:7,hi:1,color:"var(--blue)",
      desc:"世界卫生组织 2024 年数据显示，全球 10–19 岁青少年中，约 <b>14.3%</b> 存在不同程度的心理健康问题。",
      big:"约每 7 人就有 1 人",src:"数据来源：世界卫生组织（WHO, 2024）"},
    {region:"中国",total:5,hi:1,color:"var(--rose-deep)",
      desc:"《柳叶刀》2025 年数据指出，中国儿童青少年精神疾病整体患病率已达 <b>19.3%</b>，形势更为严峻。",
      big:"约每 5 人就有 1 人",src:"数据来源：《柳叶刀》（The Lancet, 2025）"}
  ])}
  ${chartCard("fig1","图一 ｜ 学习压力是家长眼中导致孩子抑郁的主要因素","1~5 点计分　样本量 N=1232","数据来源：《儿童青少年抑郁治疗与康复痛点调研报告（2024）》　制图：星语众闻小组")}
  <div class="panel reveal"><p>来自中科院心理研究所的调研印证了家长的普遍感知：<span class="em">持续的升学内卷与分数考核，不断压缩青少年的心理缓冲空间</span>，单次学业失利都可能触发更严重的情绪危机。</p></div>
  ${chartCard("fig2","图二 ｜ 因成绩不佳而沮丧的青少年抑郁和焦虑风险攀升","单位 %　样本量 N=54578","数据来源：《中国国民心理健康发展报告（2023～2024）》　制图：星语众闻小组","百分比表示在横轴各认同程度组别中，存在该类心理风险的青少年所占的比例。")}
  <div class="panel reveal"><p>中国家庭追踪调查（2022年）的数据直观展现，<span class="em">学业压力对青少年心理的影响是分层的</span>：既可能推高抑郁焦虑的深层情绪风险，也普遍表现为影响日常学习里的各类行为困扰。</p></div>
  ${radarCard("fig3","图三 ｜ 青少年学业负面情绪高发：分心与焦虑超三成","单位 %　样本量 N=7064",
    "7064 名受访者数据勾勒出学业压力的传导路径：压力先外显为学习行为失序，再向内沉淀为情绪内耗，整体呈现&ldquo;行先乱、心后沉&rdquo;的特征。",
    {
      tl:{h:"影响覆盖学习全周期",p:"负面状态贯穿日常课堂、作业与考试场景，是长期高压环境下的持续性表现，而非单次事件的临时情绪波动。"},          // 分心（左上）
      tr:{h:"压力具备强隐蔽性",p:"吵架等外向冲突占比极低，负面情绪多以自我怀疑、烦躁的形式向内消耗，不易被家校察觉，易错过早期干预窗口。"},   // 生气（顶部/右上）
      bl:{h:"行为困扰最先显现",p:"注意力涣散、分心等学习行为问题占比最高，是学业压力最直观的外显信号；效率下滑会反向加重焦虑，形成恶性循环。"}, // 注意力难集中（左下）
      br:{h:"评价焦虑是核心动因",p:"对考试、表现、作业的担忧普遍存在，压力根源多来自对分数与外界评价的恐惧，而非学习任务本身。"}      // 担心表现不好（右下）
    },
    "数据来源：中国家庭追踪调查 CFPS（2022年）　制图：星语众闻小组",
    "各项为受访者报告存在相关情况的比例；如题目允许多选，各项比例之和不等于 100%。")}
  <div class="panel reveal">
    <div class="pull">"从初中到高中，生命里只剩下学习这一件事。当我连这一件事都做不好的时候，就什么都不是了。"　——陈曦</div>
    <p>这种将自我价值完全绑定在学业成绩上的认知，在应试环境中早已被当成常态。当裹挟着自我否定的焦虑，被默认为升学的必经代价，问题也就此被掩盖。</p>
    <p>更值得关注的是，心理压力并不一定会因升学环境的变化而自动消失——华盛顿大学健康指标与评估研究所 2024 年数据发现，在 OECD 成员国中，焦虑症高发年龄段集中于 10–19 岁的中学阶段，抑郁症高发期则出现在 20–24 岁的大学阶段。<span class="em">这揭示了一个残酷的链式反应：中学阶段积累的焦虑，并不因考入大学而化解，反而在大学阶段演变为更深层的抑郁。</span></p>
    <p>北京大学徐凯文教授团队研究发现，大学生中"空心病"比例已超 30%——精神空虚、情感麻木、丧失目标感，对生活提不起兴趣。情绪隐患一路伴随学业成长持续加剧，最终在大学阶段集中显现。</p>
  </div>
</section>

<!-- ============ 困境溯源 · 家庭 ============ -->
<section data-mod="family">
  <div class="section-illo reveal"><img src="illo-inner.png" alt="被期待笼罩、藏起微笑面具的少年" style="display:block;width:340px;max-width:80%;height:auto;margin:0 auto"></div>
  <div class="chapter-head reveal"><span class="idx">困境溯源 · 家庭</span><h2>防线失守，压力从源头滋生</h2></div>
  <div class="panel reveal"><p>从焦虑到抑郁，从对分数的恐惧到对生活意义的迷失，这些心理困境并非青春期的偶然波动，也不能简单归因于个体的"脆弱"。在漫长的成长过程中，家庭的期待、学校的评价与社会的成功想象层层叠加，共同将成长压缩成一条只能向前的赛道。要理解青春为何一步步被"掏空"，首先要回到孩子最早建立安全感，也最先感受到压力的地方——<span class="em">家庭</span>。</p></div>
  ${chartCard("fig4","图四 ｜ 父母是青少年情绪低落时最首要的倾诉对象","样本量 N=1969","数据来源：中国家庭追踪调查 CFPS（2022年）　制图：星语众闻小组")}
  <div class="panel reveal">
    <p>中国家庭追踪调查（2022年）调研显示，<span class="em">近半数青少年陷入情绪困扰时，第一选择是向父母倾诉</span>，足见孩子心底对家庭天然的信赖与依恋。然而在当下的教育竞争格局中，家庭往往成了压力的源头而非缓冲带。</p>
    <p>2018 年国际学生评估项目（后文简称 PISA2018）调查发现，我国四省市（北京、上海、江苏、浙江）家长情感支持指数，在 79 个参测国家（或地区）中处于中等偏下水平。家长忙于工作缺席陪伴、忽视孩子的情绪疏导，已成为众多家庭的共同写照。</p>
    <p>陈曦的家庭是其中典型的一种模式：父母两人工作都极为辛苦，没有察觉到孩子细微的心理变化。陈曦从小想学画画、想学葫芦丝，父母怕影响学习全部否决了。</p>
    <div class="pull">"我爸在外省务工，只能每周打电话过来，两三个小时基本不聊别的，只聊成绩。"</div>
    <p>高一开始，每次接电话陈曦都感到强烈的烦躁，但说不清那到底是什么情绪——之后去医院就诊才知道，那是焦虑的萌芽。后来她索性不接父亲电话。"一接就会变得更难受，不接也算是一种保护机制。"面对她的回避行为，父亲并未察觉异常，反而更加生气，觉得她不把他放在眼里。</p>
    <p>"唯分数论"固化了不少家长的教育观：用成绩定义孩子的价值，把高分等同于教育成功，却无视情感需求与个性成长。陈曦的父亲并非不爱她——他只是在自己极度疲惫的生活里，把"成绩好"当作了唯一能给孩子的方向感。而当女儿的焦虑、厌学症状日益严重、频繁请假时，他的反应是不理解：<span class="em">"读个书能有多累，坐在那里就行，怎么就坚持不下去了？"</span></p>
    <p>当焦虑、抑郁真正发展为心理问题时，家长的认知偏差进一步阻碍了心理干预。孩子的痛苦聚焦于人际孤独与情感困境，家长却只紧盯升学前程；<span class="em">孩子发出求助信号，却被归结为"矫情""叛逆""想太多"</span>——关注点的错位，让负面情绪无处倾诉，在沉默中持续加重。</p>
  </div>
</section>

<!-- ============ 困境溯源 · 学校 ============ -->
<section data-mod="school">
  <div class="section-illo reveal"><img src="illo-school.png" alt="人群沿蜿蜒之路走向学位帽——单一升学路径" style="display:block;width:340px;max-width:80%;height:auto;margin:0 auto"></div>
  <div class="chapter-head reveal"><span class="idx">困境溯源 · 学校</span><h2>分数至上，成长空间被挤压</h2></div>
  <div class="panel reveal">
    <p>PISA 2018 调查显示，我国四省市学生平均每周校内课堂学习时长达 <span class="em">31.8 小时</span>，在 79 个参测国家中位列第 4，但幸福感仅排第 61 位。学习时长与幸福感之间的巨大落差，折射出的正是一种以时间换分数、以压力驱动学习的教育模式。</p>
    <p>陈曦就读的省重点高中采用高强度管理：碎片化时间被要求全部用于学习，体育课常被占用，周末和假期被安排到校自习。课程表上写着的兴趣课，实际上的都是数学、英语课……"就是摆出来应付检查的。"这并非个别学校的现象。</p>
    <p>更严重的问题在于评价体系的单一化。在对待学生上，许多老师明显偏袒成绩好的学生，歧视成绩差的学生。当成绩成为师生互动的唯一标尺，排名靠后的学生自信心就会受到持续打击。</p>
    <p>陈曦说她现在"非常逃避竞争"。"我害怕考试，害怕排名，也不想费劲成为别人眼里的'好学生'。"<span class="em">这不是懒惰，而是一个在高压中被反复伤害过的人，本能的自我保护。</span></p>
  </div>
  ${chartCard("fig5","图五 ｜ 缺乏可交流的社交团体是青少年抑郁症治疗的最大困境","1~5 点计分　样本量 N=1026","数据来源：《中国国民心理健康发展报告（2023～2024）》　制图：星语众闻小组")}
  <div class="panel reveal"><p>对抑郁症青少年而言，<span class="em">"缺乏可交流的社交团体"是康复的最大阻碍</span>。在学习重压下，青少年缺乏玩耍和社交时间，失去了学习与人相处、与社会联结的机会。身处内卷洪流中，不少青少年习惯了用"效率""性价比"衡量一切，慢慢变得功利冷漠，把社交当任务、把情感当负担。"相遇但不相识，共处却难共鸣"，成了这一代人无奈的成长常态。</p></div>
</section>

<!-- ============ 困境溯源 · 社会 ============ -->
<section data-mod="society">
  <div class="section-illo reveal"><img src="illo-society.png" alt="人群攀爬柱阶争夺顶端奖杯——内卷与优绩竞争" style="display:block;width:340px;max-width:80%;height:auto;margin:0 auto"></div>
  <div class="chapter-head reveal"><span class="idx">困境溯源 · 社会</span><h2>内卷传导，优绩主义形成桎梏</h2></div>
  <div class="panel reveal">
    <p>压在青少年身上的家校双重学业焦虑，本质是社会竞争氛围沿教育体系层层传导的结果，而优绩主义观念进一步放大了这种传导效应。</p>
    <p>一方面，我国教育资源分配不均的问题依然突出。重点学校集中了最好的师资和升学机会，为了挤进窄门，家长和孩子从幼儿园就开始"备战"。另一方面，随着高等教育普及，大学毕业生供给持续增长，优质岗位竞争加剧。<span class="em">"不上好大学就找不到好工作"的焦虑，从职场一路传导到了小学课堂</span>。</p>
  </div>
  <div class="chapter-head reveal" style="margin-top:2vh"><span class="idx">政策降温 · 2012–2026</span></div>
  <div class="timeline" id="timeline"></div>
  <div class="panel reveal">
    <p>"双减"政策落地后，校外学科培训乱象得到整治，学生作业负担有所减轻。然而唯分数论的评价体系依然坚固，教育资源失衡的结构性问题依然存在。显性学科培训虽然减少，一对一私教和家庭补习却悄然升温，青少年的学业焦虑并未真正缓解。</p>
  </div>
  <div class="quote-note reveal">
    <div class="note-holes"><i></i><i></i><i></i><i></i><i></i></div>
    <p>"大自然希望儿童在成人以前，就要像儿童的样子。如果我们打乱这个次序，就会造成一些果实早熟，它们长得既不丰满也不甜美，而且很快就会腐烂。"</p>
    <cite>—— 卢梭</cite>
  </div>
</section>

<!-- ============ 结语 ============ -->
<section id="epilogue" data-mod="epilogue">
  <div class="section-illo reveal"><img src="illo-hope.png" alt="少年乘纸飞机穿过云层飞向暖阳——拨云见日的希望" style="display:block;width:360px;max-width:82%;height:auto;margin:0 auto"></div>
  <div class="panel reveal">
    <h2>结语</h2>
    <p>步入大学后，陈曦紧绷多年的神经终于得以松弛。如今父亲不再反复追问成绩，一句"已经考上了大学，成绩就无所谓了"在她听来不无讽刺。重压她整个青春的分数与排名能轻易放下，可被学业填满的岁月、被焦虑消磨的心境，却难以找回。</p>
    <p>父亲依旧整日奔波在运输路上，母亲终日在田间劳作。这份辛劳她始终看在眼里，也学会慢慢与过往、与家人和解。许多家庭里爱意与压力本就交织难分，父母一心想为孩子铺就安稳前路，却没留意孩子早已步履沉重、心气渐空，<span class="em">这正是教育竞争下无数年轻人共有的青春"心"困境。</span></p>
    <p>陈曦一边重拾年少时被搁置的板绘爱好，循着心意慢慢落笔；一边主动走进学校的心理咨询室，在咨询师的陪伴下梳理积压多年的情绪，状态得到了一定缓解。生活未有翻天覆地的改变，但也在平稳向前推进；<span class="em">心底的空白无法朝夕填补，改变却已悄然发生。</span></p>
    <p>如今高校新生心理筛查逐步普及、中小学心理师资配置持续提升，"双减"政策也从制度层面为学生减压，<span class="em">问题被看见本身就是改变的开始。</span>个体的自我疗愈只是起点，当支持系统开始介入，当"成绩不是一切"不再只是一句口号，而是在政策实践中被真正贯彻，修复就有了可能。</p>
  </div>
  <div class="quote reveal">唯有家庭、学校、社会共同挣脱优绩主义桎梏、打破分数至上的单一评价逻辑，那些被挤压的热爱与自我价值，终会在更包容的成长土壤里，慢慢生长出真切的分量。</div>
</section>

<!-- ============ 页脚 ============ -->
<footer data-mod="footer">
  <div class="refs reveal">
    <h4>参考文献</h4>
    <ul>
      <li>[1] 吴愈晓, 张帆. "近朱者赤"的健康代价：同辈影响与青少年的学业成绩和心理健康[J]. 教育研究, 2020, 41(07):123-142.</li>
      <li>[2] 赵霞. 陷入"谷底"的高中生心理健康——基于中美日韩四国的比较[J]. 中国青年研究, 2022,(09):106-113+80.</li>
      <li>[3] 何安明, 陈怡筱, 惠秋平. 孰因孰果：青少年心理症状与学业倦怠的共存[J]. 中国临床心理学杂志, 2022, 30(03):609-613.</li>
      <li>[4] Becker SJ and Börnert-Ringleb M (2025) Stress and anxiety in schools. Front. Educ. 9:1519161.</li>
    </ul>
  </div>
  <div class="credit-line">撰稿丨余凯文 钟晓菲 邢梓芮 任佳怡</div>
  <div class="credit-line">数据可视化丨余凯文 邢梓芮 任佳怡</div>
  <div class="credit-line">采访丨钟晓菲</div>
  <div class="credit-line">排版丨余凯文 钟晓菲</div>
  <div class="credit-line last">若你正被情绪困扰，可拨打全国心理援助热线 12356</div>
</footer>
`;

/* ===== 挂载图表（id 固定，新版顺序：
   fig1 压力因素 / fig2 成绩×风险 / fig3 情绪雷达 / fig4 倾诉对象 / fig5 治疗困境）=====
   注：图表实现按数据语义匹配——
   chartFig1→压力因素条形, chartFig4→成绩×风险分组柱, chartFig2→情绪雷达,
   chartFig3→倾诉对象, chartFig5→治疗困境 */
chartFig1(document.getElementById("fig1"));                                  // 图1 压力因素
chartFig4(document.getElementById("fig2"),document.getElementById("lg_fig2")); // 图2 成绩×风险（分组柱+图例）
chartFig2(document.getElementById("fig3"));                                  // 图3 情绪雷达
chartFig4Tree(document.getElementById("fig4"));                              // 图4 倾诉对象（参考插画树图 + 交互热区）
chartFig5(document.getElementById("fig5"));                                  // 图5 治疗困境

// 时间轴
const tl=document.getElementById("timeline");
DATA.timeline.forEach(t=>tl.append(h(`<div class="tl-item reveal"><div class="tl-year">${t.year}</div>
  <div class="tl-body"><h4>${t.title}</h4><p>${t.desc}</p></div></div>`)));
// 贯穿各年份、由上指向下的大箭头（置于年份圆之下）
const tlArrow=h('<div class="tl-arrow-through"><div class="tl-arrow-shaft"></div><div class="tl-arrow-head"></div></div>');
tl.prepend(tlArrow);
function offWithin(node,anc,axis){let v=0,n=node;while(n&&n!==anc){v+=(axis==="top"?n.offsetTop:n.offsetLeft);n=n.offsetParent;}return v;}
function layoutTlArrow(){
  const yrs=tl.querySelectorAll(".tl-year");
  if(!yrs.length) return;
  const first=yrs[0], last=yrs[yrs.length-1];
  const cx=offWithin(first,tl,"left")+first.offsetWidth/2;          // 相对 timeline 的圆水平中心
  const tail=first.offsetHeight/2+4;                               // 轴底探出 2026 圆圈下沿的距离
  const top=offWithin(first,tl,"top")+first.offsetHeight/2;         // 首个圆心
  const bottom=offWithin(last,tl,"top")+last.offsetHeight/2+tail;   // 末个圆心下方（探出）
  tlArrow.style.left=cx+"px";
  tlArrow.style.top=top+"px";
  tlArrow.style.height=Math.max(0,bottom-top)+"px";
}
layoutTlArrow();
addEventListener("resize",layoutTlArrow);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(layoutTlArrow);
setTimeout(layoutTlArrow,300);
