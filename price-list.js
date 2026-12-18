(function priceListApp(){
'use strict';
// Hand-drawn decorations use the same coordinate space in the picker and the PNG.
function illustration(c, type, x, y, size) {
  c.save(); c.translate(x,y); c.scale(size/300,size/300);
  function shape(d, color, stroke, width=3) {
    const p=new Path2D(d);
    if(color){c.fillStyle=color;c.fill(p)}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  function oval(x,y,rx,ry,color,a=0) {
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fill();
  }
  const line=(d,color,w)=>shape(d,null,color,w);
  c.lineCap='round'; c.lineJoin='round';
  if(type===0) {
    oval(152,240,122,12,'#e9cb874f');
    shape('M151 104Q108 48 12 67Q84 133 151 104','#316429');
    line('M39 76Q98 81 148 109','#a0ad51',2);
    shape('M143 91Q171 12 283 20Q252 97 143 91','#174c37');
    line('M137 103Q177 54 258 30M200 54l25-24M179 69l45-8','#88a451',2.5);
    line('M144 117Q138 61 119 39','#604525',7);
    shape('M135 89C73 68 18 116 24 171C28 234 82 255 148 239C237 223 246 82 157 87L140 92Z','#fa8021');
    shape('M93 89C32 97 12 191 71 221Q27 159 93 89Z','#ffb139');
    shape('M144 97Q160 89 164 95Q143 113 120 96Z','#875025');
    for(let i=0;i<44;i++){const a=(i*39.4)%100,b=(i*17.6)%106;oval(56+a,114+b,2+i%2,1.5,i%3?'#e45f16':'#ffb93e',-.6)}
    c.save();c.translate(201,175);c.rotate(-.29);c.scale(.93,1);
    oval(0,0,82,80,'#e75813');oval(4,-3,78,77,'#f69826');oval(5,-4,73,72,'#fff2b9');
    for(let k=0;k<10;k++){
      c.save();c.translate(5,-4);c.rotate(k*Math.PI/5);
      shape('M6 0L60 -18Q69 -19 67 -6L67 8Q66 19 59 17Z',k%3===0?'#ff8e1b':'#ffa920');
      line('M23 0L50 5M46 -5L58 -8','#ffce62',2.8);c.restore();
    }
    oval(5,-4,8,9,'#ffefc0');c.restore();
  } else if(type===1){
    const crust='#8f401c',warm='#ce6727',gold='#f8b448',light='#ffe7a2';
    oval(151,223,128,12,'#86502123');
    shape('M87 139Q77 190 22 219Q5 218 11 197L34 123L61 118Z',warm,crust);
    shape('M36 135Q58 59 119 71L119 136Q107 167 82 185Q53 177 36 135Z',gold,crust);
    shape('M207 135Q216 201 279 218Q294 219 286 198L257 119L232 108Z',warm,crust);
    shape('M179 77Q246 51 265 139Q238 174 215 183Q191 169 179 77Z',gold,crust);
    shape('M75 83Q97 26 172 43Q209 42 220 79L185 162Q159 185 117 162Q87 122 75 83Z',warm,crust,4);
    shape('M82 83Q92 42 153 46Q198 46 212 79Q179 62 144 80Q126 92 120 154Z',gold);
    line('M110 67Q133 53 166 55M60 130L71 109M222 100Q239 104 245 127M24 177L35 155M122 89L130 86',light,7);
    line('M40 155L60 177M48 143L81 176M99 115L116 147M198 109L182 141M200 76L180 98M227 158L252 134M238 162L257 141M206 143L218 124M261 171L275 189',warm,4);
    for(let i=0;i<13;i++)oval(111+i*6,63+i*7%53,2,4,i%2?light:crust,-.6);
    oval(60,219,5,4,warm);oval(236,222,5,3,warm);
  } else if(type===3){
    const glaze='#247066',shade='#123f3c',mint='#80bbab',cream='#fff4d7';
    // Steam, stoneware saucer, handle and cup.
    line('M109 69C83 46 118 38 106 18M146 64C126 46 159 33 146 12M178 66Q166 54 183 35','#bd8267',6);
    oval(145,236,131,20,'#49362426');
    oval(143,221,132,29,shade);
    oval(143,215,132,28,mint);
    oval(142,213,114,22,glaze);
    oval(140,212,86,15,shade);
    line('M217 130C305 75 304 188 209 177',shade,24);
    line('M217 125C305 70 304 183 209 172',glaze,17);
    line('M245 112Q268 104 277 123',mint,4);
    shape('M35 108C42 183 64 222 137 222C206 222 232 188 237 108Z',shade);
    shape('M35 108Q44 212 131 212Q200 212 212 118Z',glaze);
    line('M57 148Q62 174 85 190',mint,7);
    oval(136,108,103,42,shade);
    oval(136,105,101,40,cream);
    oval(136,106,92,33,'#844722');
    oval(136,107,84,29,'#c67536');
    // Rosetta foam drawn in the plane of the coffee.
    c.save();c.translate(136,107);c.scale(1,.44);c.rotate(-.25);
    shape('M0 54C-17 43-70 15-58-14Q-51-29-40-21Q-46 5 0 28Q46 5 40-21Q51-29 58-14C70 15 17 43 0 54M0 15C-14 7-42-8-29-30Q-25-38-13-35Q-15-20 0-11Q15-20 13-35Q25-38 29-30C42-8 14 7 0 15M0-23Q-21-42 0-54Q21-42 0-23',cream);
    line('M0-6L0 63',cream,5);
    c.restore();
    for(const [xx,yy,angle] of [[35,219,-.9],[71,244,.38],[244,236,-.6]]){
      c.save();c.translate(xx,yy);c.rotate(angle);
      oval(0,0,17,11,'#67361f');oval(0,-2,16,9,'#91502a');
      line('M-15 0C-5-9 6 8 15-1','#502a19',3);
      c.restore();
    }
  } else {
    line('M189 241L110 65M177 228L235 118M171 215L44 130M165 204L179 71','#336345',5);
    shape('M173 208Q158 103 288 95Q248 194 173 208M143 186Q49 207 14 134Q90 115 143 186M181 228Q244 171 282 199Q239 248 181 228','#386648');
    shape('M143 187Q105 108 134 80Q174 111 143 187M197 115Q229 39 281 44Q265 102 197 115','#8b9c5c');
    for(const [xx,yy,r,f,b] of [[184,69,44,'#db6757','#9a302e'],[85,102,57,'#f28580','#af3743'],[153,130,37,'#faac75','#ba4337']]){
      for(let j=0;j<7;j++){let a=j*2*Math.PI/7;oval(xx+r*.62*Math.cos(a),yy+r*.62*Math.sin(a),r*.68,r*.5,f,a)}
      oval(xx,yy,r*.45,r*.44,b);
      for(let j=0;j<9;j++){let a=j*2*Math.PI/9;oval(xx+r*.35*Math.cos(a),yy+r*.35*Math.sin(a),3,4,'#ffdb85',a)}
    }
  }
  c.restore();
}
const colors=[
  ['#fff9e9','#154d35','#e55916','#d1d8ac','#f3efd2'],
  ['#fff1d9','#692a18','#a34918','#dbc0a1','#f8e2bf'],
  ['#fff0f1','#762944','#ac3855','#e5bcc2','#fbe1e8'],
  ['#f8f6ee','#143d37','#a84220','#b3c8bb','#e4efe8']
];
function poster(c,d) {
  const [paper,ink,accent,rule,tint]=colors[d.theme];
  const sans='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",Arial,sans-serif';
  const serif='Georgia,"Songti SC",STSong,"Noto Serif CJK SC",serif';
  const H=662+d.items.length*113;
  c.canvas.height=H;
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function type(text,x,y,w,sz,col,weight=600,font=sans,align='left'){
    c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';
    c.font=weight+' '+sz+'px '+font;
    c.fillText(text,x,y,w);
  }
  rect(0,0,1080,H,paper);rect(0,0,1080,23,ink);
  c.strokeStyle=ink;c.lineWidth=3;c.strokeRect(31,40,1018,H-75);
  rect(63,87,12,48,accent);
  type(d.shop,97,112,555,42,ink,700);
  type(d.title,68,234,593,93,ink,800,serif);
  type('P R I C E   L I S T',76,338,500,31,accent,700,'Arial,sans-serif');
  if(d.logo && customLogo) {
    const ratio=Math.min(309/customLogo.width,298/customLogo.height);
    const w=customLogo.width*ratio,h=customLogo.height*ratio;
    c.drawImage(customLogo,824-w/2,223-h/2,w,h);
  } else illustration(c,d.theme,646,61,365);
  rect(68,409,944,73,ink);
  const head=d.lang==='zh'?['商品名称','规格','单价']:['Item','Size','Price'];
  type(head[0],98,445,450,33,paper,500);
  type(head[1],645,445,219,33,paper,500,sans,'center');
  type(head[2],978,445,206,33,paper,500,sans,'right');
  d.items.forEach(([item,spec,price],i)=>{
    const y=482+113*i;
    if(i%2)rect(68,y,944,113,tint);
    type(item.trim(),94,y+53,428,45,ink,700);
    type(spec.trim(),645,y+54,213,36,ink,400,sans,'center');
    if(price.trim())type(d.currency+price.trim(),981,y+57,213,52,accent,700,'Arial,sans-serif','right');
  });
  rect(68,H-179,944,3,ink);
  const n=d.note.trim();
  c.font='500 33px '+sans;
  const lines=[''];
  for(const ch of n){
    let cur=lines.at(-1);
    if(c.measureText(cur+ch).width>885 && lines.length<3)lines.push(ch);
    else lines[lines.length-1]+=ch;
  }
  lines.forEach((s,i)=>type(s,540,H-111+(i-(lines.length-1)/2)*38,889,33,ink,500,sans,'center'));
}

const $=id=>document.getElementById(id);
const all=sel=>Array.from(document.querySelectorAll(sel));
const samples={
  zh:[
    ['青禾果铺','今日鲜果','每日鲜配  ·  下午 5 点前下单，次日自提',[
      ['秭归脐橙','5 斤装','29.9'],['丹东红颜草莓','500 g','35'],['云南蓝莓','125 g','12.8'],['烟台红富士','5 斤装','32'],['金枕榴莲果肉','250 g','49.9']]],
    ['麦穗面包房','出炉清单','当天现烤  ·  整条吐司请提前一天预订',[
      ['黄油可颂','1 个','15'],['海盐卷','2 个','16'],['北海道吐司','450 g','26'],['蔓越莓司康','1 个','12'],['碱水面包','1 个','13']]],
    ['山野花事','本周花单','花材随季节变化  ·  花束请提前两天预订',[
      ['白色洋桔梗','5 枝','36'],['香槟玫瑰','10 枝','59'],['粉色郁金香','10 枝','65'],['尤加利叶','1 扎','18'],['当季混搭花束','1 束','128']]],
    ['初光咖啡','咖啡菜单','可选燕麦奶  ·  每日营业 8:00–18:00',[
      ['意式浓缩','60 ml','16'],['澳式黑咖啡','240 ml','20'],['馥芮白','180 ml','25'],['枫糖拿铁','300 ml','29'],['招牌冷萃','350 ml','26']]]
  ],en:[
    ['Orchard Market','Fresh fruit','Order by 5 pm for pickup tomorrow.',[
      ['Navel oranges','2 lb','6.90'],['Strawberries','1 lb','5.50'],['Blueberries','1 pint','4.80'],['Fuji apples','3 lb','7.50'],['Golden kiwi','4 pcs','6.25']]],
    ['Little Loaf','Daily bakes','Fresh from the oven   •   Preorder loaves a day ahead.',[
      ['Butter croissant','1 pc','4'],['Sea salt rolls','2 pcs','5'],['Milk bread','1 loaf','8'],['Cranberry scone','1 pc','4.50'],['Soft pretzel','1 pc','3.50']]],
    ['Meadow Flowers','In bloom','Allow two days for custom bouquets.',[
      ['Lisianthus','5 stems','14'],['Garden roses','10 stems','25'],['Pink tulips','10 stems','18'],['Eucalyptus','1 bunch','9'],['Seasonal mix','1 bouquet','45']]],
    ['Daybreak Café','Coffee menu','Oat milk available   •   Open daily 8 am–6 pm',[
      ['Espresso','2 oz','3.00'],['Long black','8 oz','3.50'],['Flat white','6 oz','4.25'],['Maple latte','10 oz','5.50'],['House cold brew','12 oz','4.50']]]
  ]
};
const en={
  "serviceLink": "Custom design",
  "title": "Price List Maker",
  "intro": "Paste a list, add your logo, then share a price sheet or print a menu.",
  "draft": "Save editable copy",
  "export": "Export PNG",
  "edit": "Edit",
  "preview": "Preview",
  "style": "Choose a style",
  "reset": "Load sample",
  "fruit": "Fruit",
  "bake": "Bakery",
  "bloom": "Floral",
  "cafe": "Café",
  "brand": "Shop name",
  "heading": "List title",
  "items": "Items",
  "paste": "Paste from sheet",
  "name": "Item name",
  "spec": "Size",
  "price": "Price",
  "add": "Add item",
  "money": "Currency",
  "foot": "Order info or note",
  "hint": "Edited on this device. Save an editable copy before leaving.",
  "live": "Live preview",
  "offerTitle": "Want a custom list? Try 3 items free.",
  "offerText": "Send your shop name and three items with sizes and prices. Review the sample before you decide. ¥39 CNY covers up to 20 items, one revision, a PNG and an editable copy.",
  "cta": "Request a sample",
  "cafeExample": "View a fictional café menu sample (A4 PDF)",
  "privacy": "Privacy policy",
  "free": "Free self-service tool",
  "logo": "Use shop logo",
  "removeLogo": "Restore illustration",
  "toPrint": "Print or save PDF",
  "request": "Free 3-item sample",
  "tips": "How to make a price list",
  "q1": "Can I paste items from Excel or Google Sheets?",
  "a1": "Choose a fruit, bakery, florist or café template and enter your shop name. Copy the item, size and price columns into Paste from sheet. For a bakery menu, try “Butter croissant,1 pc,4.50”. Add your logo and check each price and unit before sharing.",
  "q2": "How do I print my menu or update it later?",
  "a2": "Choose Print or save PDF and select a printer or PDF destination if your browser supports it. Save an editable HTML copy for future price changes. Open that file in a desktop browser to make updates, then save the new version.",
  "q3": "What is included in the free tool and the custom service?",
  "a3": "Editing and downloads are free. Your logo and products stay in your browser. For custom work, request a free preview of up to three items. If you like it, CNY 39 covers one shop, up to 20 items, one revision, a PNG and an editable copy."
};
const labels={
  "serviceLink": "定制服务",
  "title": "门店价目表",
  "intro": "贴入商品清单，加上店标，导出微信长图或打印菜单。",
  "draft": "保存可编辑版",
  "export": "导出高清图片",
  "edit": "编辑内容",
  "preview": "预览图片",
  "style": "选择风格",
  "reset": "换示例",
  "fruit": "鲜果",
  "bake": "烘焙",
  "bloom": "花艺",
  "cafe": "咖啡",
  "logo": "使用店标",
  "removeLogo": "恢复插画",
  "brand": "店铺名称",
  "heading": "价目表标题",
  "items": "商品清单",
  "paste": "从表格粘贴",
  "name": "品名",
  "spec": "规格",
  "price": "单价",
  "add": "添加商品",
  "money": "币种",
  "foot": "底部备注或订购方式",
  "hint": "内容只在本机处理。离开前请保存可编辑版。",
  "live": "实时预览",
  "toPrint": "打印或存为 PDF",
  "request": "免费试排 3 款",
  "offerTitle": "想直接拿到成品？先免费试排 3 款",
  "offerText": "发来店名和 3 款商品的名称、规格与价格。看过样图再决定。¥39 代做最多 20 款，含一次修改、高清图和可编辑版。",
  "cta": "申请免费试排",
  "cafeExample": "查看咖啡店菜单样稿（虚构示例，A4 PDF）",
  "tips": "价目表制作指南",
  "q1": "怎样把表格变成微信价目表？",
  "a1": "在「编辑内容」中选择鲜果、烘焙、花艺或咖啡风格，填写店名。用「从表格粘贴」导入品名、规格、单价三列，例如“黄油可颂,1个,15”。有店标时可替换插画，导出前先在预览中核对单价和计价单位。",
  "q2": "如何打印菜单或以后再改价？",
  "a2": "用「打印或存为 PDF」打开系统打印窗口，浏览器支持时可保存为 PDF。下次改价请保留可编辑版 HTML，用电脑浏览器打开后修改并再次保存。微信里可长按保存高清图。",
  "q3": "自助制作和代做各包括什么？",
  "a3": "自助编辑和下载免费，商品与店标在浏览器中处理。如需代做，先提出试排需求，我们用最多三款商品做样图。满意后再确认 39 元的整单，含同一店铺最多 20 款商品、一次修改、高清图和可编辑版。",
  "free": "自助工具免费使用",
  "privacy": "隐私政策"
};
function fresh(lang,theme){
  const [shop,title,note,items]=samples[lang][theme];
  return {lang,theme,shop,title,note,items:items.map(r=>r.slice()),currency:lang==='zh'?'¥':'$',
    demoShop:shop,demoNames:items.map(r=>r[0])};
}
const starter=JSON.parse($('seed').textContent);
const route=new URLSearchParams(location.search);
const lang=route.get('lang') || document.documentElement.lang;
const theme=['fruit','bakery','flowers','cafe'].indexOf(route.get('template'));
let d=starter||fresh(lang==='en'?'en':'zh',Math.max(0,theme));
let touched=!!starter;
const pristine=document.documentElement.cloneNode(true);
pristine.querySelectorAll('script:not(#seed):not(#maker),iframe,base,link[rel=preload]').forEach(x=>x.remove());
const ctx=$('print').getContext('2d');
const t=(zh,en)=>d.lang==='zh'?zh:en;
const limit=20;
const itemLengths=[26,14,9];
const isPrice=s=>/^\d{1,6}(\.\d{1,2})?$/.test(s.trim());
let timer;
function say(s){
  clearTimeout(timer);$('toast').textContent=s;$('toast').hidden=false;
  timer=setTimeout(()=>$('toast').hidden=true,3600);
}
function validate(){
  const nameIssue=!d.shop.trim()||!d.title.trim();
  const bad=d.items.findIndex(r=>!r[0].trim()||!isPrice(r[2]));
  let error=nameIssue?t('请填写店名和标题。','Enter a shop name and list title.'):bad<0?'':t('请检查第 '+(bad+1)+' 行品名和单价。价格最多 6 位整数、2 位小数。','Check row '+(bad+1)+'. Use a name and a price with up to 6 digits and 2 decimals.');
  for(const f of ['shop','title'])$(f).setAttribute('aria-invalid',!d[f].trim());
  all('#items .grid').forEach((row,i)=>{
    row.children[0].setAttribute('aria-invalid',!d.items[i][0].trim());
    row.children[2].setAttribute('aria-invalid',!isPrice(d.items[i][2]));
  });
  $('problem').textContent=error;$('problem').hidden=!error;
  return error;
}
function draw(){
  $('logoClear').hidden=!d.logo;
  $('logoPick').querySelector('span').textContent=d.logo?t('更换店标','Change logo'):t(labels.logo,en.logo);
  poster(ctx,d);
  $('count').textContent=d.items.length+' / '+limit;
  $('add').disabled=d.items.length>=limit;
  $('dims').textContent='PNG · 1080 × '+ctx.canvas.height;
  $('preview').classList.toggle('tall',d.items.length>7);
  ctx.canvas.setAttribute('aria-label',[d.shop,d.title,...d.items.map(r=>r.join(' ')),d.note].join(' · '));
  all('[data-theme]').forEach((b,i)=>b.setAttribute('aria-pressed',d.theme===i));
  validate();
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title=t('门店价目表制作','Free Price List Maker')+' | Web Tool Grove';
  $('lang').querySelector('span').textContent=t('EN','中文');
  $('close').setAttribute('aria-label',t('关闭','Close'));
  all('[data-t]').forEach(el=>el.textContent=(d.lang==='zh'?labels:en)[el.dataset.t]);
  for(const f of ['shop','title','note','currency'])$(f).value=d[f];
  const list=$('items');list.replaceChildren();
  d.items.forEach((item,i)=>{
    let row=document.createElement('div');row.className='grid';
    item.forEach((v,j)=>{
      const field=document.createElement('input');
      field.maxLength=itemLengths[j];field.value=v;field.autocomplete='off';
      const key=['name','spec','price'][j];
      field.setAttribute('aria-label',(d.lang==='zh'?labels:en)[key]+' '+(i+1));
      if(j===2)field.inputMode='decimal';
      field.addEventListener('input',()=>{
        item[j]=field.value;touched=true;draw();
      });
      row.append(field);
    });
    const del=document.createElement('button');
    del.className='remove';del.innerHTML='<svg><use href="#i-x"/></svg>';
    del.setAttribute('aria-label',t('删除商品 ','Remove item ')+(i+1));
    del.disabled=d.items.length===1;
    del.onclick=()=>{d.items.splice(i,1);touched=true;render()};
    row.append(del);list.append(row);
  });
  draw();
}
for(const f of ['shop','title','note','currency'])$(f).oninput=()=>{
  d[f]=$(f).value;touched=true;draw();
};
$('lang').onclick=()=>{
  const lang=t('en','zh');
  if(!starter && location.hostname==='webtoolgrove.com'){
    const target=lang==='zh'?'/price-list-maker':'/price-list-maker-en';
    route.delete('lang');
    history.replaceState(null,'',target+(route.size?'?'+route.toString():''));
  }
  if(touched)d.lang=lang;
  else d=fresh(lang,d.theme);
  render();
};
all('[data-theme]').forEach((b,i)=>{
  const c=b.querySelector('canvas').getContext('2d');
  illustration(c,i,0,0,96);
  b.onclick=()=>{
    if(!touched){d=fresh(d.lang,i);render()}
    else {d.theme=i;draw()}
  };
});
$('add').onclick=()=>{
  if(d.items.length>=limit)return;
  d.items.push(['','','']);touched=true;render();
  $('items').lastElementChild.firstElementChild.focus();
};
function setView(view,move){
  $('workspace').dataset.view=view;
  all('[data-v]').forEach(b=>b.setAttribute('aria-pressed',view===b.dataset.v));
  if(move)document.querySelector('.mobile-tabs').scrollIntoView({block:'start'});
}
all('[data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v,true));
function show(title){
  $('modalTitle').textContent=title;
  const box=$('inside');box.replaceChildren();
  $('modal').showModal();$('modal').scrollTop=0;
  return box;
}
function addEl(parent,kind,content,cls){
  const el=document.createElement(kind);
  if(content)el.textContent=content;
  if(cls)el.className=cls;
  parent.append(el);return el;
}
function modalButton(target,label,fn,primary=true) {
  const b=addEl(target,'button',label,primary?'btn primary':'btn');b.onclick=fn;return b;
}
$('close').onclick=()=>$('modal').close();
$('reset').onclick=()=>{
  const box=show(t('载入示例商品','Load a sample'));
  addEl(box,'p',t('会替换当前店名、商品和备注。仅更换插画配色，可直接点选页面上的风格。','This replaces your shop details, items and note. Use the style buttons instead to change only the design after editing.'));
  const bar=addEl(box,'div','','dialogActions');
  samples[d.lang].forEach(([shop],i)=>modalButton(bar,shop,()=>{
    d=fresh(d.lang,i);touched=false;render();$('modal').close();
  },i===d.theme));
};
function parseRows(s){
  let rows=s.replace(/^\uFEFF/,'').split(/\r\n?|\n/).map((x,i)=>[x,i+1]).filter(([x])=>x.trim());
  if(!rows.length || rows.length>limit+1)throw Error(t('请粘贴 1 至 20 行商品。','Paste 1 to 20 items.'));
  const out=[];
  rows.forEach(([x,num],i)=>{
    const cols=x.split(x.includes('\t')?'\t':/[,，]/).map(v=>v.trim());
    if((cols.length===2||cols.length===3)&&i===0&&/^(商品|产品|品名|名称|商品名称|商品名|产品名称|item( name)?|name|product)$/i.test(cols[0])&&/^(价格|零售价|单价|售价|price|unit price)$/i.test(cols.at(-1)))return;
    if(!x.includes('\t') && cols.length===3 && /^\d+$/.test(cols[1]) && /^\d{3}(\.\d+)?$/.test(cols[2]))
      throw Error(t('第 '+num+' 行的数字有歧义，请去掉千位逗号或用制表符分列。','Ambiguous numbers on line '+num+'. Remove thousands separators or use tabs.'));
    if(cols.length===2)cols.splice(1,0,'');
    if(cols.length!==3)throw Error(t('第 '+num+' 行应为两列或三列。','Expected 2 or 3 columns on line '+num+'.'));
    const symbol=cols[2].match(/^(HK\$|[¥￥$€£])/);
    if(symbol && symbol[0].replace('￥','¥')!==d.currency)
      throw Error(t('第 '+num+' 行的币种不同，请核对后再粘贴。','Currency mismatch on line '+num+'.'));
    cols[2]=cols[2].replace(/^(HK\$|[¥￥$€£])\s*/,'');
    if(!cols[0]||cols.some((x,j)=>x.length>itemLengths[j])||!isPrice(cols[2]))
      throw Error(t('第 '+num+' 行有误。品名不超过 26 个字符，规格不超过 14 个，单价最多 6 位整数、2 位小数。','Check line '+num+'. Name up to 26 characters, size up to 14, numeric price up to 6 digits and 2 decimals.'));
    out.push(cols);
  });
  if(!out.length||out.length>limit)throw Error(t('请粘贴 1 至 20 行商品。','Paste 1 to 20 items.'));
  return out;
}
$('paste').onclick=()=>{
  const box=show(t('从表格粘贴','Paste from a spreadsheet'));
  addEl(box,'p',t('从 Excel 或 WPS 复制「品名、规格、单价」三列，也可省略规格。支持制表符或逗号分隔，单价不加千位分隔符。最多 20 款，将替换当前商品。','Copy name, size and price columns. Size is optional. Use tabs or commas, with no thousands separators. This replaces all items, up to 20.'));
  const ta=addEl(box,'textarea');ta.setAttribute('aria-label',t('商品数据','Item data'));
  ta.placeholder=t('商品名称,规格,单价\n青提,1 斤,19.9\n脐橙,5 斤,32','Item,Size,Price\nGrapes,1 lb,5.90\nOranges,2 lb,8');
  const warn=addEl(box,'p','','warn');warn.setAttribute('role','alert');
  const bar=addEl(box,'div','','dialogActions');
  let usedExample=false;
  modalButton(bar,t('填入示例','Try example'),()=>{usedExample=true;ta.value=ta.placeholder;warn.textContent=''},false);
  modalButton(bar,t('替换商品清单','Replace items'),()=>{
    try{
      d.items=parseRows(ta.value);
      d.demoNames=usedExample?parseRows(ta.placeholder).map(r=>r[0]):[];
      touched=true;render();$('modal').close();
    }
    catch(e){warn.textContent=e.message}
  });ta.focus();
};
function filename(ext){
  return ((d.shop.trim()||'Shop')+'-'+(d.title.trim()||'prices')).replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_')+ext;
}
function download(url,file){
  const a=document.createElement('a');a.href=url;a.download=file;
  document.body.append(a);a.click();a.remove();
}
function editable(){
  const snapshot=pristine.cloneNode(true);
  // Package a self-contained editor without site analytics, network assets or user markup.
  const css=$('makerCss');
  if(css.tagName==='LINK'){
    const style=document.createElement('style');style.id='makerCss';
    try{style.textContent=Array.from(css.sheet.cssRules,r=>r.cssText).join('\n')}
    catch{say(t('样式加载失败，请刷新后重试。','Could not read the styles. Reload and try again.'));return}
    snapshot.querySelector('#makerCss').replaceWith(style);
  }
  const script=snapshot.querySelector('#maker');
  script.removeAttribute('src');
  script.textContent='('+priceListApp.toString()+')();';
  snapshot.lang=d.lang==='zh'?'zh-CN':'en';
  snapshot.querySelector('#seed').textContent=JSON.stringify(d).replace(/</g,'\\u003c');
  const file=new Blob(['<!doctype html>\n',snapshot.outerHTML],{type:'text/html;charset=utf-8'});
  const url=URL.createObjectURL(file);download(url,filename('.html'));
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  say(t('在浏览器里打开下载的 HTML 文件，即可继续改价。','Open the downloaded HTML in a browser to edit again.'));
}
$('saveDraft').onclick=editable;$('draftMobile').onclick=editable;
function exportPng(save){
  const problem=validate();
  if(problem){say(problem);return}
  const data=ctx.canvas.toDataURL('image/png');
  if(save&&!/MicroMessenger|iPhone|iPad|Android/i.test(navigator.userAgent)){
    download(data,filename('.png'));return;
  }
  const box=show(t('高清价目表','Full-size list'));
  addEl(box,'p',t('手机长按图片保存，或使用下方下载按钮。','Press and hold the image to save, or use the download button.'));
  const pic=addEl(box,'img');pic.src=data;pic.alt=d.title;
  modalButton(box,t('下载 PNG 图片','Download PNG'),()=>download(data,filename('.png')));
}
all('.export').forEach(b=>b.onclick=()=>exportPng(true));
$('print').onclick=()=>exportPng(false);
let customLogo=null,logoAction=0;
function loadImage(src){
  return new Promise((ok,fail)=>{
    const image=new Image();
    image.onload=()=>ok(image);image.onerror=fail;image.src=src;
  });
}
function setBusy(busy){
  for(const b of all('.export,#saveDraft,#draftMobile,#printPage'))b.disabled=busy;
}
async function changeLogo(file,saved){
  const id=++logoAction, target=d;
  if(file&&(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5*1024*1024)){
    say(t('请选择 5 MB 以内的 PNG、JPG 或 WebP 图片。','Choose a PNG, JPG or WebP file up to 5 MB.'));return;
  }
  setBusy(true);
  const url=file?URL.createObjectURL(file):saved;
  try{
    const source=await loadImage(url);
    if(id!==logoAction||target!==d)return;
    const w=source.naturalWidth,h=source.naturalHeight;
    if(!w||!h||w*h>25000000)throw Error('size');
    const layer=document.createElement('canvas');
    const scale=Math.min(1,540/Math.max(w,h));
    layer.width=Math.max(1,Math.round(w*scale));layer.height=Math.max(1,Math.round(h*scale));
    layer.getContext('2d').drawImage(source,0,0,layer.width,layer.height);
    d.logo=layer.toDataURL('image/png');
    customLogo=layer;touched=true;draw();
  }catch{
    say(t('图片无法读取或像素过大，请换一张较小的图片。','Cannot read this image. Try a smaller file.'));
  }finally{
    if(file)URL.revokeObjectURL(url);
    if(id===logoAction)setBusy(false);
  }
}
$('logoPick').onclick=()=>$('logoFile').click();
$('logoFile').onchange=()=>{
  const file=$('logoFile').files[0];$('logoFile').value='';
  if(file)changeLogo(file);
};
$('logoClear').onclick=()=>{++logoAction;setBusy(false);delete d.logo;customLogo=null;draw()};
$('printPage').onclick=()=>{
  const issue=validate();
  if(issue){say(issue);return}
  window.print();
};

// The request stays in this tab only. It is never included in the saved menu.
let pendingRequest=null;
function requestSample() {
  const box=show(t('免费试排 3 款商品','Free sample for 3 items'));
  const address='rendemiao70+pricelist'+'@'+'gmail.com';
  const source=new URLSearchParams(location.search).get('from');
  const tag=['home','qr','resize','invoice','poster','contact'].includes(source)?source:'direct';
  const subject=t('Web Tool Grove 价目表试排','Web Tool Grove price list sample')+' ['+tag+']';
  addEl(box,'p',t('只填写可公开的店铺和商品信息。关闭弹窗会保留草稿，刷新页面后清除。','Only enter public shop and item details. Your draft stays here until you reload or leave this page.'));
  function copyBtn(parent,label,read,select){
    const btn=modalButton(parent,label,async()=>{
      try{
        await navigator.clipboard.writeText(read());
        btn.textContent=t('已复制','Copied');
      }catch{
        select();btn.textContent=t('请手动复制','Copy selection');
      }
      setTimeout(()=>{btn.textContent=label},2300);
    },false);
    return btn;
  }
  function copyLine(caption,value,action,cls){
    const line=addEl(box,'div','','requestLine');
    const txt=addEl(line,'div');addEl(txt,'small',caption);
    const val=addEl(txt,'code',value,cls);
    const b=copyBtn(line,action,()=>value,()=>{
      const range=document.createRange();range.selectNodeContents(val);
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
    });
    b.className='plain';
  }
  copyLine(t('收件邮箱','To'),address,t('复制地址','Copy email'),'mail');
  const fill=addEl(box,'div','','fillRow');
  const label=addEl(fill,'label',t('试排需求','Your request'));label.htmlFor='requestBody';
  const draft=addEl(box,'textarea');draft.id='requestBody';draft.maxLength=900;
  const firstLine='[WTG-SAMPLE] ['+tag+']\n';
  function body(rows,total){
    const used=rows.length>0;
    const entries=used?rows.map((r,i)=>(i+1)+'. '+r[0]+(r[1]?' / '+r[1]:'')+' / '+d.currency+r[2]).join('\n'):'1. \n2. \n3. ';
    return firstLine+t('店名：','Shop: ')+(used && d.shop.trim()!==d.demoShop?d.shop.trim():'')+'\n'+
      t('风格：','Style: ')+document.querySelector('[data-theme="'+d.theme+'"] span').textContent+'\n'+
      t('商品、规格、单价：','Items, sizes and prices: ')+'\n'+entries+'\n'+
      t('商品总数：','Total item count: ')+(used?total:'');
  }
  let original=body([],0);
  draft.value=pendingRequest??original;
  draft.oninput=()=>{pendingRequest=draft.value===original?null:draft.value};
  const warn=addEl(box,'p','','warn');warn.id='sampleError';warn.setAttribute('role','status');
  const include=modalButton(fill,t('带入已填商品（最多 3 款）','Use up to 3 of my items'),()=>{
    // Changing a logo or currency doesn't turn example products into real stock.
    const own=d.items.filter(r=>r[0].trim() && !d.demoNames.includes(r[0].trim()));
    const rows=own.slice(0,3);
    if(!rows.length){
      warn.textContent=t('已略过示例商品。请先填写自己的品名，或直接在上方输入需求。','Example items were skipped. Enter your own item names or type your request above.');return;
    }
    if(!d.shop.trim()||rows.some(r=>!r[0].trim()||!isPrice(r[2]))){
      warn.textContent=t('请先核对店名、品名和价格，或在上方手动填写。','Check the name and prices or type your request above.');return;
    }
    if(draft.value!==original&&!confirm(t('要替换手写的需求吗？','Replace your typed request?')))return;
    draft.value=body(rows,own.length);pendingRequest=draft.value;
    const shopHint=d.shop.trim()===d.demoShop?t('请补上店名。','Add your shop name. '):'';
    warn.textContent=shopHint+t('已带入 '+rows.length+' 款，自动略过示例。请核对后再发送。','Added '+rows.length+' of your items, excluding examples. Review before sending.');
    draft.scrollTop=0;
  },false);include.className='plain';
  addEl(box,'p',t('在邮件应用中确认发送。打不开时可复制需求和地址，使用下方主题自行发邮件。','Confirm in your mail app. If it doesn’t open, copy your request, the address and the subject below into your email.'),'note');
  const bar=addEl(box,'div','','dialogActions');
  const text=()=>draft.value.includes('[WTG-SAMPLE]')?draft.value:firstLine+draft.value;
  copyBtn(bar,t('复制需求','Copy request'),text,()=>{draft.value=text();draft.select()});
  modalButton(bar,t('打开邮件应用','Open email app'),()=>{
    location.href='mailto:'+address.replace('+','%2B')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text());
  });
  copyLine(t('邮件主题','Subject'),subject,t('复制主题','Copy subject'),'subject');
}
$('start').onclick=requestSample;
$('sampleTop').onclick=requestSample;

setView(matchMedia('(max-width:850px)').matches?'view':'edit',false);
render();
if(d.logo && /^data:image\/png;base64,/.test(d.logo))changeLogo(null,d.logo);
if(!starter && location.hash==='#request')requestSample();

})();
