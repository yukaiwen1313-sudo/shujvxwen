/* 插图库 —— PDF 同款柔和蓝粉具象风（填充色块+柔和渐变，代码绘制无外部素材） */
const ILLO = {};

/* 学生小人图标（校服+锅盖头，单色剪影，fill 由外部控制）——象形图专用 */
ILLO.student = (fill="#cdd3e2")=>`<svg viewBox="0 0 30 40" fill="${fill}" xmlns="http://www.w3.org/2000/svg">
  <path d="M15 2c-5 0-8.2 3-8.2 7.4 0 .8.1 1.5.3 2.2h15.8c.2-.7.3-1.4.3-2.2C23.2 5 20 2 15 2z"/>
  <circle cx="15" cy="13" r="6.4"/>
  <path d="M15 20.5c-5.7 0-9.8 3-9.8 8.2V38h19.6v-9.3c0-5.2-4.1-8.2-9.8-8.2z"/>
  <path d="M15 20.8l-3 3 3 4 3-4-3-3z" fill="#ffffff" fill-opacity=".55"/></svg>`;

/* 象形图人形图标（isotype），fill 由外部控制 */
ILLO.person = (fill="#cdd3e2")=>`<svg viewBox="0 0 24 34" fill="${fill}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="7" r="6"/>
  <path d="M12,15 C5.4,15 1,19.5 1,26 L1,34 L23,34 L23,26 C23,19.5 18.6,15 12,15 Z"/></svg>`;

/* 情绪线性小图标（24x24，描边由 currentColor 控制，配合雷达图各轴）*/
ILLO.emo = (name,color="#5a6180")=>{
  const P={
    anger:'<path d="M5 8l6 2M19 8l-6 2M8 17c1.6-2 6.4-2 8 0"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/>',
    lonely:'<circle cx="12" cy="8" r="3"/><path d="M6 20c0-4 3-6 6-6s6 2 6 6M12 11v3"/>',
    sad:'<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5c1.5-2 5.5-2 7 0M9 9.5h.01M15 9.5h.01"/>',
    worry:'<path d="M12 3a6 6 0 0 0-6 6c0 4-2 5-2 5h16s-2-1-2-5a6 6 0 0 0-6-6zM10 20a2 2 0 0 0 4 0"/>',
    clipboard:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 11h6M9 15h4"/>',
    exam:'<path d="M5 4h11l3 3v13H5zM9 10h6M9 14h6"/><path d="M15 4v3h3"/>',
    homework:'<path d="M4 6l8-3 8 3-8 3zM7 11v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/>',
    target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    argue:'<path d="M3 6h8v6H6l-2 2V6zM13 10h8v6l-2-2h-3v-4z"/>',
    distract:'<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7"
    stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${P[name]||P.target}</svg>`;
};

/* 修改开始：背景云/山改为弥散柔和风（配合 CSS blur 使用）*/
// 云：椭圆软团，颜色随天气由 JS 控制；边缘靠 .cloud 的 blur 羽化
ILLO.cloud = (w=260)=>`
<svg viewBox="0 0 260 120" width="${w}" xmlns="http://www.w3.org/2000/svg">
 <g fill="currentColor">
  <ellipse cx="90" cy="66" rx="96" ry="30" opacity=".9"/>
  <ellipse cx="160" cy="58" rx="78" ry="34" opacity=".8"/>
  <ellipse cx="150" cy="74" rx="110" ry="26" opacity=".7"/>
 </g></svg>`;

// 地平线：抽象弥散层（3 层低透明曲面，无描边无卡通轮廓，制造纵深）
ILLO.hills = ()=>`
<svg viewBox="0 0 1440 360" preserveAspectRatio="none" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="hl1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#686F8E"/><stop offset="1" stop-color="#444C69"/></linearGradient>
  <linearGradient id="hl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8990a8"/><stop offset="1" stop-color="#686F8E"/></linearGradient>
  <linearGradient id="hl3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B8BDCF"/><stop offset="1" stop-color="#9298b0"/></linearGradient>
  <filter id="hb" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
 </defs>
 <g filter="url(#hb)">
  <path fill="url(#hl1)" fill-opacity=".55" d="M0,180 C260,120 420,220 680,170 C920,124 1080,214 1440,158 L1440,360 L0,360 Z"/>
  <path fill="url(#hl2)" fill-opacity=".6"  d="M0,236 C280,186 460,266 700,226 C960,182 1120,262 1440,222 L1440,360 L0,360 Z"/>
  <path fill="url(#hl3)" fill-opacity=".7"  d="M0,290 C300,250 520,320 760,286 C1000,254 1200,318 1440,288 L1440,360 L0,360 Z"/>
 </g>
</svg>`;
/* 修改结束 */

// 共用柔和渐变定义
const ILLO_DEFS = `<defs>
 <linearGradient id="ig-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf3fb"/><stop offset="1" stop-color="#c3d8ef"/></linearGradient>
 <linearGradient id="ig-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb8e0"/><stop offset="1" stop-color="#6b96c8"/></linearGradient>
 <linearGradient id="ig-rose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b6c8"/><stop offset="1" stop-color="#e493ab"/></linearGradient>
 <radialGradient id="ig-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe6a8"/><stop offset=".6" stop-color="#f8c96a"/><stop offset="1" stop-color="#f8c96a" stop-opacity="0"/></radialGradient>
</defs>`;
const softShadow = `<ellipse cx="160" cy="212" rx="96" ry="12" fill="#5b6a8c" fill-opacity=".16"/>`;

// 开篇：伏案疲惫的少女（头枕手臂，头顶乱线团＝纷乱思绪，一旁粉色时钟＝被时间追赶）
ILLO.pressed = ()=>`
<svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
 ${ILLO_DEFS}
 <defs>
  <linearGradient id="ig-purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7b8e6"/><stop offset="1" stop-color="#a894d4"/></linearGradient>
  <radialGradient id="ig-haze" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#cbb9e8" stop-opacity=".5"/><stop offset="1" stop-color="#cbb9e8" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="168" cy="120" rx="130" ry="86" fill="url(#ig-haze)"/>
 <!-- 乱线团：纷乱思绪 -->
 <g fill="none" stroke="#8f7fb8" stroke-width="2.4" stroke-linecap="round" opacity=".8">
  <path d="M92,54 q-18,-16 2,-28 q22,-13 40,4 q16,-22 40,-8 q22,-16 34,6 q20,-4 14,18 q16,10 -2,24 q6,18 -18,18 q-8,16 -30,6 q-18,14 -36,-2 q-24,6 -26,-16 q-18,-4 -12,-22 Z"/>
  <path d="M108,40 q14,10 30,2 M120,58 q16,-8 28,4 M136,30 q10,12 26,6" opacity=".55"/>
 </g>
 <!-- 粉色时钟：被时间追赶 -->
 <g transform="translate(236,44)">
  <circle r="17" fill="url(#ig-rose)" stroke="#d97f9a" stroke-width="2"/>
  <circle r="17" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
  <line x1="0" y1="0" x2="0" y2="-9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="0" y1="0" x2="8" y2="3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <circle r="1.8" fill="#fff"/>
  <line x1="-11" y1="-13" x2="-15" y2="-17" stroke="#d97f9a" stroke-width="3" stroke-linecap="round"/>
  <line x1="11" y1="-13" x2="15" y2="-17" stroke="#d97f9a" stroke-width="3" stroke-linecap="round"/>
 </g>
 ${softShadow}
 <!-- 紫色毯子/枕垫 -->
 <path d="M60,182 C70,150 118,146 160,148 C206,150 250,152 262,182 C270,204 236,214 160,214 C86,214 52,204 60,182 Z"
   fill="url(#ig-purple)" stroke="#9885c8" stroke-width="2"/>
 <!-- 手臂（环抱，作枕）-->
 <path d="M96,186 C104,164 150,158 196,164 C220,167 232,178 226,190 C214,200 120,200 96,186 Z"
   fill="url(#ig-body)" stroke="#a9c4e2" stroke-width="2"/>
 <!-- 上衣（青绿）与肩背 -->
 <path d="M150,214 C120,212 108,196 118,180 C130,166 176,162 202,172 C220,179 224,200 210,212 Z"
   fill="#8fcabf" stroke="#67aa9c" stroke-width="2"/>
 <!-- 头（侧枕于臂上）与深蓝头发 -->
 <path d="M120,168 C108,150 118,128 142,124 C168,120 188,136 188,158 C188,168 182,176 172,180
   C166,172 150,170 140,176 C132,180 124,176 120,168 Z" fill="#2f3a63"/>
 <ellipse cx="150" cy="170" rx="20" ry="15" fill="#f6dfc8"/>
 <path d="M138,172 q10,7 22,0" fill="none" stroke="#c99" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
 <circle cx="146" cy="167" r="1.6" fill="#5a6180"/>
</svg>`;

// 家庭：一大一小两个身影（家长偏身、孩子低头），中间一道未接通的虚线（情感缺口）
ILLO.family = ()=>`
<svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
 ${ILLO_DEFS}${softShadow}
 <!-- 家长 -->
 <circle cx="96" cy="72" r="26" fill="url(#ig-blue)"/>
 <path d="M58,190 C58,140 134,140 134,190 Z" fill="url(#ig-blue)"/>
 <!-- 孩子（低头，玫瑰色） -->
 <circle cx="214" cy="96" r="21" fill="url(#ig-rose)" transform="rotate(12 214 96)"/>
 <path d="M184,192 C184,150 244,150 244,192 Z" fill="url(#ig-rose)"/>
 <!-- 未接通的对话虚线 -->
 <path d="M126,96 h58" fill="none" stroke="#8ba6c8" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12"/>
 <path d="M150,70 q10,-16 22,-4" fill="none" stroke="#c9d6e6" stroke-width="2.4" opacity=".8"/>
</svg>`;

// 学校：书本+时钟（被时间与分数挤压的成长）
ILLO.school = ()=>`
<svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
 ${ILLO_DEFS}${softShadow}
 <!-- 一摞书 -->
 <rect x="96" y="150" width="150" height="26" rx="6" fill="url(#ig-rose)"/>
 <rect x="86" y="124" width="150" height="26" rx="6" fill="url(#ig-blue)"/>
 <rect x="104" y="98" width="150" height="26" rx="6" fill="#f4d98a"/>
 <!-- 时钟 -->
 <circle cx="196" cy="70" r="40" fill="url(#ig-body)" stroke="#a9c4e2" stroke-width="3"/>
 <path d="M196,70 V44 M196,70 l20,12" fill="none" stroke="#5f7aa0" stroke-width="4" stroke-linecap="round"/>
 <circle cx="196" cy="70" r="4" fill="#5f7aa0"/>
</svg>`;

// 社会：层层上升的台阶 + 攀爬的小人（内卷传导 / 优绩主义）
ILLO.society = ()=>`
<svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
 ${ILLO_DEFS}${softShadow}
 <!-- 台阶 -->
 <g fill="url(#ig-body)" stroke="#a9c4e2" stroke-width="2">
  <rect x="40" y="176" width="70" height="30" rx="5"/><rect x="100" y="146" width="70" height="60" rx="5"/>
  <rect x="160" y="116" width="70" height="90" rx="5"/><rect x="220" y="86" width="70" height="120" rx="5"/></g>
 <!-- 攀爬的小人 -->
 <g><circle cx="80" cy="150" r="13" fill="url(#ig-blue)"/><path d="M64,196 C64,166 96,166 96,196Z" fill="url(#ig-blue)"/></g>
 <g><circle cx="200" cy="90" r="13" fill="url(#ig-rose)"/><path d="M184,138 C184,108 216,108 216,138Z" fill="url(#ig-rose)"/></g>
 <!-- 红旗在顶端 -->
 <path d="M255,86 v-34" stroke="#5f7aa0" stroke-width="3" stroke-linecap="round"/>
 <path d="M255,54 l26,8 -26,10 z" fill="#e493ab"/>
</svg>`;

// 结语·希望：破土的嫩芽 + 暖阳（更包容的成长土壤）
ILLO.hope = ()=>`
<svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
 ${ILLO_DEFS}
 <circle cx="234" cy="66" r="52" fill="url(#ig-glow)"/><circle cx="234" cy="66" r="24" fill="#ffd873"/>
 <!-- 土壤 -->
 <path d="M40,182 q120,-24 240,0 v40 h-240 z" fill="url(#ig-blue)" opacity=".85"/>
 <!-- 嫩芽 -->
 <path d="M160,182 C160,150 160,132 160,120" fill="none" stroke="#7bbf8a" stroke-width="6" stroke-linecap="round"/>
 <path d="M160,140 C138,138 122,120 122,102 C150,102 162,122 160,140 Z" fill="url(#ig-rose)"/>
 <path d="M160,150 C182,146 200,128 200,110 C172,110 160,130 160,150 Z" fill="#8fd3a0"/>
</svg>`;
