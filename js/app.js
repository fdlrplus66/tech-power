/* ==================== 工具 ==================== */
function $(id){return document.getElementById(id);}

/* ==================== 开屏动画 ==================== */
(function bootAnim(){
  var boot=$("boot"),bar=$("bootBar"),pct=$("bootPct"),p=0;
  if(!boot)return;
  var timer=setInterval(function(){
    p+=Math.floor(Math.random()*12)+6;if(p>=100){p=100;clearInterval(timer);}
    bar.style.width=p+"%";pct.textContent="正在加载企业数据 · "+p+"%";
  },110);
})();
var bootRAF=null;
function drawBoot(){
  var c=$("bootCanvas");if(!c)return;
  var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,pts=[];
  for(var i=0;i<90;i++)pts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,s:Math.random()*.6+.2});
  (function draw(){
    x.clearRect(0,0,W,H);
    for(var i=0;i<pts.length;i++){
      var p=pts[i];p.y-=p.s;if(p.y<0){p.y=H;p.x=Math.random()*W;}
      x.beginPath();x.arc(p.x,p.y,p.r,0,Math.PI*2);x.fillStyle="rgba(150,210,255,"+(.3+p.r*.2)+")";x.fill();
    }
    bootRAF=requestAnimationFrame(draw);
  })();
}
drawBoot();
var bootDone=false;
function endBoot(){
  var b=$("boot");if(!b||bootDone)return;bootDone=true;
  if(bootRAF)cancelAnimationFrame(bootRAF);
  b.classList.add("done");
  document.body.classList.remove("booting");
  setTimeout(function(){b.style.display="none";},900);
  setTimeout(startHero,300);
}
setTimeout(endBoot,2100);

/* ==================== 打字机标题 ==================== */
function startHero(){
  var words=["数智科技","数字创新","智创未来"],el=$("typeTitle");
  if(!el)return;
  var span=document.createElement("span"),cursor=document.createElement("span");
  cursor.className="cursor";el.innerHTML="";el.appendChild(span);el.appendChild(cursor);
  var wi=0,ci=0,del=false;
  (function step(){
    var w=words[wi];
    if(!del){ci++;span.textContent=w.slice(0,ci);if(ci>=w.length){del=true;setTimeout(step,1500);return;}}
    else{ci--;span.textContent=w.slice(0,ci);if(ci<=0){del=false;wi=(wi+1)%words.length;}}
    setTimeout(step,del?55:120);
  })();
  var hv=document.querySelector(".hero");if(hv)hv.classList.add("entered");
}
/* 首屏元素入场 */
(function heroStyle(){
  var st=document.createElement("style");
  st.textContent=".hero .badge,.hero .sub,.hero .desc,.hero-cause,.hero-btns,.scroll-hint{opacity:0;transform:translateY(20px);transition:.9s ease;}"+
    ".hero.entered .badge{opacity:1;transform:none;transition-delay:.1s;}"+
    ".hero.entered .sub{opacity:1;transform:none;transition-delay:.9s;}"+
    ".hero.entered .desc{opacity:1;transform:none;transition-delay:1.1s;}"+
    ".hero.entered .hero-cause{opacity:1;transform:none;transition-delay:1.25s;}"+
    ".hero.entered .hero-btns{opacity:1;transform:none;transition-delay:1.4s;}"+
    ".hero.entered .scroll-hint{opacity:1;transform:translate(-50%,0);transition-delay:1.6s;}";
  document.head.appendChild(st);
})();

/* ==================== 星空粒子 + 流星 ==================== */
(function stars(){
  var layer=$("starsLayer");if(!layer)return;
  var html="";
  for(var i=0;i<24;i++){
    var s=Math.random()*2.2+.6,x=Math.random()*100,y=Math.random()*100,d=1.6+Math.random()*3;
    html+='<div class="star-p" style="left:'+x+'%;top:'+y+'%;width:'+s+'px;height:'+s+'px;--d:'+d+'s;animation-delay:'+(Math.random()*3)+'s"></div>';
  }
  layer.innerHTML=html;
})();

/* ==================== 霓虹漂浮光点（蓝粉双色，纯 CSS 动画） ==================== */
(function neonMotes(){
  var layer=$("neonMotes");if(!layer)return;
  var html="";
  var colors=["#2f9bde","#4a7fc1","#6a7fc0","#2f6fb8","#7ba8d4"];
  for(var i=0;i<26;i++){
    var s=Math.random()*5+3,x=Math.random()*100,y=40+Math.random()*70;
    var dur=9+Math.random()*9,delay=-Math.random()*16,c=colors[i%colors.length];
    html+='<div class="neon-mote" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;width:'+s.toFixed(1)+'px;height:'+s.toFixed(1)+'px;color:'+c+';animation-duration:'+dur.toFixed(1)+'s;animation-delay:'+delay.toFixed(1)+'s"></div>';
  }
  layer.innerHTML=html;
})();

/* ==================== 夜晚流星划过（纯 CSS 动画，白天暂停） ==================== */
(function meteors(){
  var layer=$("meteorLayer");if(!layer)return;
  var html="";
  var colors=["160,210,245","120,165,215","180,150,255","255,255,255","145,190,230"];
  for(var i=0;i<11;i++){
    var x=Math.random()*62,y=Math.random()*52,len=110+Math.random()*120;
    var dur=4.5+Math.random()*5,delay=-Math.random()*10,c=colors[i%colors.length];
    html+='<div class="meteor" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;width:'+len.toFixed(0)+'px;--mc:'+c+';animation-duration:'+dur.toFixed(1)+'s;animation-delay:'+delay.toFixed(1)+'s"></div>';
  }
  layer.innerHTML=html;
})();

/* ==================== 滚动渐变背景核心：柔和多段插值 + 色块插画视差 ==================== */
(function scrollGradient(){
  /* 四种相近的明亮氛围色，循环过渡；色块插画负责层次，渐变只负责柔和铺底 */
  var moods=[
    {c1:[47,155,222],c2:[90,145,215],c3:[115,135,205],c4:[230,180,110],c5:[45,110,185],b:["#eef5fc","#f0f4fb","#f5f8fd","#f4f8fc"]},
    {c1:[42,150,218],c2:[80,140,205],c3:[105,125,195],c4:[225,170,105],c5:[42,105,180],b:["#e4f0fb","#eaf0fa","#f0f5fc","#eef4fb"]},
    {c1:[70,130,205],c2:[95,120,190],c3:[85,105,180],c4:[210,150,95],c5:[50,90,170],b:["#c3d6ee","#cdd7ea","#dbe4f2","#cbd8ec"]},
    {c1:[40,95,165],c2:[60,85,150],c3:[55,75,140],c4:[170,115,70],c5:[35,70,140],b:["#284266","#203556","#273d5e","#182942"]},
    {c1:[47,155,222],c2:[90,145,215],c3:[115,135,205],c4:[215,130,80],c5:[45,110,185],b:["#0a1226","#0c1830","#08182e","#0a1a30"]}
  ];
  var root=document.documentElement,geo=$("geoLayer"),cur=0,target=0,lastY=window.scrollY,vel=0;
  var back=$("artBack"),mid=$("artMid"),front=$("artFront");
  function lerp(a,b,t){return a+(b-a)*t;}
  function mixArr(a,b,t){return [Math.round(lerp(a[0],b[0],t)),Math.round(lerp(a[1],b[1],t)),Math.round(lerp(a[2],b[2],t))];}
  function mixColor(a,b,t){return mixArr(a,b,t).join(",");}
  function mixHex(a,b,t){
    var ar=parseInt(a.slice(1,3),16),ag=parseInt(a.slice(3,5),16),ab=parseInt(a.slice(5,7),16);
    var br=parseInt(b.slice(1,3),16),bg=parseInt(b.slice(3,5),16),bb=parseInt(b.slice(5,7),16);
    return "#"+[Math.round(lerp(ar,br,t)),Math.round(lerp(ag,bg,t)),Math.round(lerp(ab,bb,t))].map(function(v){return ("0"+v.toString(16)).slice(-2);}).join("");
  }
  function mixMood(a,b,t){
    return {c1:mixArr(a.c1,b.c1,t),c2:mixArr(a.c2,b.c2,t),c3:mixArr(a.c3,b.c3,t),c4:mixArr(a.c4,b.c4,t),c5:mixArr(a.c5,b.c5,t),
      b:[mixHex(a.b[0],b.b[0],t),mixHex(a.b[1],b.b[1],t),mixHex(a.b[2],b.b[2],t),mixHex(a.b[3],b.b[3],t)]};
  }
  /* 每个氛围之间拆成 4 小段，共 17 个色卡，过渡不再跳色 */
  var stops=[];
  for(var s=0;s<moods.length-1;s++)for(var k=0;k<4;k++)stops.push(mixMood(moods[s],moods[s+1],k/4));
  stops.push(moods[moods.length-1]);
  function apply(pos){
    var scaled=pos*(stops.length-1),i=Math.min(stops.length-2,Math.floor(scaled)),raw=scaled-i;
    var t=raw*raw*(3-2*raw); /* smoothstep：进入和离开色段时更柔和 */
    var a=stops[i],b=stops[i+1];
    root.style.setProperty("--sky-c1",mixColor(a.c1,b.c1,t));
    root.style.setProperty("--sky-c2",mixColor(a.c2,b.c2,t));
    root.style.setProperty("--sky-c3",mixColor(a.c3,b.c3,t));
    root.style.setProperty("--sky-c4",mixColor(a.c4,b.c4,t));
    root.style.setProperty("--sky-c5",mixColor(a.c5,b.c5,t));
    root.style.setProperty("--sky-b1",mixHex(a.b[0],b.b[0],t));
    root.style.setProperty("--sky-b2",mixHex(a.b[1],b.b[1],t));
    root.style.setProperty("--sky-b3",mixHex(a.b[2],b.b[2],t));
    root.style.setProperty("--sky-b4",mixHex(a.b[3],b.b[3],t));
    var doc=document.documentElement,page=Math.max(1,doc.scrollHeight-innerHeight);
    var py=window.scrollY/page;
    /* 三层色块插画：只做滚动视差，去掉持续漂移，减少重绘 */
    if(back)back.style.transform="translate3d(0,"+(-py*70)+"px,0) scale(1.05)";
    if(mid)mid.style.transform="translate3d("+(py*18)+"px,"+(-py*145)+"px,0) scale(1.07)";
    if(front)front.style.transform="translate3d("+(-py*26)+"px,"+(-py*220)+"px,0) scale(1.09)";
    /* 模糊光晕只做轻微补充，让矢量色块成为主角 */
    var boost=Math.min(1.6,1+Math.abs(vel)*.008);
    if(geo)geo.style.transform="translateY("+(-window.scrollY*.035)+"px) rotate("+(window.scrollY*.006)+"deg) scale("+boost+")";
    /* 入夜后切换特效：白天光点上升 → 夜晚流星划过（滞回避免临界抖动） */
    var isNight=document.body.classList.contains("night-fx");
    if(!isNight&&pos>.62)document.body.classList.add("night-fx");
    else if(isNight&&pos<.55)document.body.classList.remove("night-fx");
  }
  addEventListener("scroll",function(){
    var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);
    target=Math.max(0,Math.min(1,p));
    vel=window.scrollY-lastY;lastY=window.scrollY;
    var pg=$("progress");if(pg)pg.style.width=(p*100)+"%";
    var g=$("gridBg");if(g)g.style.transform="translateY("+(-window.scrollY*.05%80)+"px)";
    var hi=document.querySelector(".hero-inner");
    if(hi&&window.scrollY<innerHeight*1.4){hi.style.transform="translateY("+(window.scrollY*.16)+"px) scale("+(1-Math.min(.08,window.scrollY/innerHeight*.08))+")";hi.style.opacity=String(Math.max(0,1-window.scrollY/(innerHeight*.75)));}
    var tick=$("ticker");if(tick)tick.style.opacity=window.scrollY>innerHeight*.7?"1":".86";
  },{passive:true});
  /* 初始化：刷新恢复到页面中下部时，直接显示对应昼夜状态 */
  target=Math.max(0,Math.min(1,window.scrollY/(document.documentElement.scrollHeight-innerHeight||1)));
  cur=target;apply(cur);
  /* 用 setTimeout 低频推进，避免依赖 rAF（headless / 后台标签也能稳定过渡） */
  (function loop(){
    var diff=target-cur;
    if(Math.abs(diff)>.0008){cur+=diff*(Math.abs(diff)>.15?.28:.12);apply(cur);}
    else if(cur!==target){cur=target;apply(cur);}
    setTimeout(loop,16);
  })();
})();

/* ==================== 已移除全屏 Canvas 动画层，减少重绘，避免闪烁卡顿 ==================== */

/* ==================== 点击涟漪 ==================== */
addEventListener("click",function(e){
  var r=document.createElement("div");r.className="ripple";
  r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";
  document.body.appendChild(r);
  setTimeout(function(){r.remove();},900);
});

/* ==================== 漂浮数据标签 ==================== */
(function floatTags(){
  var tags=["CLOUD · 99.9%","DATA FLOW","AI READY","SYNC 1.2M","IOT · ONLINE","SECURE ✓","ANALYTICS LIVE"];
  var layer=$("floatLayer");if(!layer)return;
  var h="";
  for(var i=0;i<tags.length;i++){
    h+='<div class="float-tag" style="left:'+(4+Math.random()*82)+'%;top:'+(8+Math.random()*76)+'%;--d:'+(5+Math.random()*5)+'s;animation-delay:'+(-Math.random()*5)+'s">'+tags[i]+'</div>';
  }
  layer.innerHTML=h;
  addEventListener("scroll",function(){
    layer.style.transform="translateY("+(-(window.scrollY*.03)%80)+"px)";
  },{passive:true});
})();

/* ==================== 活动页情报条 / 巨型水印 / 科技角标 ==================== */
(function eventFrame(){
  var feed=["DIGITAL ENTERPRISE 数字企业信息化","CLOUD FOUNDATION 云底座建设","SMART MANUFACTURING 智能制造","DATA INTELLIGENCE 数据智能","DIGITAL TWIN 数字孪生","SECURITY 网络安全","LOW-CODE 低代码创新","INNOVATION PORTAL 数智科技"];
  var line="";for(var k=0;k<2;k++)for(var i=0;i<feed.length;i++)line+='<span>'+feed[i]+'</span>';
  var tt=$("tickerTrack");if(!tt)return;
  tt.innerHTML=line;
  var ghosts={platform:"COMPANY",background:"TREND",fields:"BUSINESS",footprint:"MILESTONE",atlas:"ATLAS",pillars:"PILLARS",data:"DATA LAB",lab:"INTERACTIVE",knowledge:"KNOWLEDGE",media:"MEDIA"};
  Object.keys(ghosts).forEach(function(id){
    var sec=document.getElementById(id);if(!sec)return;
    var w=document.createElement("span");w.className="ghost-word";w.textContent=ghosts[id];sec.appendChild(w);
  });
})();

/* ==================== 卡片鼠标聚光 + 3D 倾斜 ==================== */
(function spotlight(){
  var nodes=document.querySelectorAll(".data-card,.card,.figure-card,.lab-box,.wish-form,.quiz-form,.media-card,.plat-card,.reality-card,.solution-item,.media-grid>div");
  Array.prototype.forEach.call(nodes,function(el){
    el.classList.add("spot-card","tech-frame");
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      el.style.setProperty("--mx",(e.clientX-r.left)+"px");
      el.style.setProperty("--my",(e.clientY-r.top)+"px");
      el.style.transform="perspective(900px) rotateX("+((.5-py)*5).toFixed(2)+"deg) rotateY("+((px-.5)*6).toFixed(2)+"deg) translateY(-4px)";
    });
    el.addEventListener("mouseleave",function(){el.style.transform="";});
  });
})();

/* ==================== 鼠标柔光 ==================== */
addEventListener("mousemove",function(e){
  var g=$("cursorGlow");if(g){g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";}
},{passive:true});

/* ==================== 滚动淡入 ==================== */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

/* ==================== 轮播 ==================== */
var slideData=[
  {k:"智慧云平台",t:"云上基座",d:"CLOUD PLATFORM",p:"以弹性、安全的企业级云平台为底座，让算力与业务随心伸缩，支撑数字化转型稳步前行。",ph:"images/slide-cloud.jpg"},
  {k:"智能制造",t:"智造未来",d:"SMART MANUFACTURING",p:"把数字孪生、自动化产线与数据决策带进车间，让每一道工序更精准、更高效、更可控。",ph:"images/slide-factory.jpg"},
  {k:"数据智能",t:"数智决策",d:"DATA INTELLIGENCE",p:"从数据治理到智能分析，让沉淀的数据真正开口说话，为经营决策提供可靠依据。",ph:"images/slide-data.jpg"},
  {k:"数字孪生",t:"虚实共生",d:"DIGITAL TWIN",p:"在数字世界复刻真实业务与设备，提前仿真、预测与优化，让创新成本更低、试错更快。",ph:"images/slide-twin.jpg"}
];
(function buildCarousel(){
  var car=$("carousel");if(!car)return;
  var html="";
  for(var i=0;i<slideData.length;i++){
    var s=slideData[i];
    html+='<div class="slide'+(i===0?" active":"")+'" data-i="'+i+'">'+
      '<div class="slide-img"><img src="'+s.ph+'" alt="'+s.t+'"></div>'+
      '<div class="slide-tint"></div><div class="slide-cap"><span class="k">'+s.k+'</span>'+
      '<div class="t">'+s.t+'</div><div class="d">'+s.d+'</div><p>'+s.p+'</p></div></div>';
  }
  html+='<button class="car-btn car-prev" onclick="carMove(-1)">‹</button>'+
    '<button class="car-btn car-next" onclick="carMove(1)">›</button><div class="car-dots" id="carDots"></div>';
  car.innerHTML=html;
  var dots="";for(var d=0;d<slideData.length;d++)dots+='<button onclick="carGo('+d+')" class="'+(d===0?"on":"")+'"></button>';
  $("carDots").innerHTML=dots;
})();
var carIdx=0,carTimer=null;
function carGo(n){
  var slides=document.querySelectorAll(".slide"),dots=document.querySelectorAll("#carDots button");
  var old=carIdx;
  carIdx=(n+slides.length)%slides.length;
  slides.forEach(function(s,i){
    s.classList.toggle("active",i===carIdx);
    s.classList.toggle("prev",i===old&&old!==carIdx);
  });
  dots.forEach(function(d,i){d.classList.toggle("on",i===carIdx);});
}
function carMove(d){carGo(carIdx+d);resetCar();}
function resetCar(){
  clearInterval(carTimer);
  if(!$("carousel"))return;
  carTimer=setInterval(function(){
    if(document.hidden)return;
    carGo(carIdx+1);
  },3000);
}
(function bindCarousel(){
  resetCar();
  var car=$("carousel");if(!car)return;
  car.addEventListener("mouseenter",function(){clearInterval(carTimer);});
  car.addEventListener("mouseleave",function(){resetCar();});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)resetCar();});
  var slides=document.querySelectorAll(".slide");
  Array.prototype.forEach.call(slides,function(s){
    var img=s.querySelector("img");if(img)img.addEventListener("dragstart",function(e){e.preventDefault();});
  });
})();

/* ==================== 企业名片 ==================== */
(function renderPlat(){
  if(!$("platGrid"))return;
  var data=[
    ["01","智慧云端","面向企业提供弹性、安全的云平台与基础设施，让 IT 资源按需取用、随时扩展。"],
    ["02","智能制造","以数字孪生与自动化技术升级产线，提升质量、效率与柔性生产能力。"],
    ["03","数据智能","打通数据采集、治理与分析全链路，用数据驱动经营决策与业务创新。"],
    ["04","数字孪生","在数字世界复刻真实业务场景，实现仿真推演、预测优化与可视化管理。"]
  ];
  var ic=["◇","◈","✦","⌘"],html="";
  for(var i=0;i<data.length;i++)html+='<div class="plat-card reveal delay-'+(i%4)+'">'+
    '<div class="pc-ic">'+ic[i]+'</div><div class="pc-no">'+data[i][0]+'</div>'+
    '<h4>'+data[i][1]+'</h4><p>'+data[i][2]+'</p></div>';
  $("platGrid").innerHTML=html;
  document.querySelectorAll("#platGrid .reveal").forEach(function(el){io.observe(el);});
})();

/* ==================== 行业趋势 ==================== */
(function renderReality(){
  if(!$("realityStats")||!$("realityGrid"))return;
  var stats=[["68%","企业已启动数字化转型"],["3.2万亿","数字经济规模（元）"],["45%","平均效率提升"],["加速中","上云与智能化进程"]];
  var html="";for(var i=0;i<stats.length;i++)html+='<div class="reality-stat"><b>'+stats[i][0]+'</b><span>'+stats[i][1]+'</span></div>';
  $("realityStats").innerHTML=html;
  var cards=[
    {t:"系统割裂，数据难流通",p:"很多企业内部系统各自为政，数据分散在不同部门，难以形成统一视图，决策往往依赖经验而非数据。",ph:"images/trend-silo.jpg"},
    {t:"生产效率遇到瓶颈",p:"传统产线依赖人工经验，设备状态难以及时掌握，停机与损耗成本居高不下，柔性定制能力不足。",ph:"images/trend-efficiency.jpg"},
    {t:"技术与业务脱节",p:"技术投入常常停留在概念验证，难以真正落地业务场景。数字化需要既懂技术又懂业务的复合能力。",ph:"images/trend-gap.jpg"}
  ];
  var h2="";
  for(var j=0;j<cards.length;j++)h2+='<div class="reality-card reveal delay-'+j+' detail-click" onclick="openTrendDetail('+j+')" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')openTrendDetail('+j+')">'+
    '<div class="rc-top"><img src="'+cards[j].ph+'" alt="'+cards[j].t+'"></div>'+
    '<div class="rc-body"><span class="rc-index">TREND 0'+(j+1)+'</span><h3>'+cards[j].t+'</h3><p>'+cards[j].p+'</p><span class="rc-more">查看详情 →</span></div></div>';
  $("realityGrid").innerHTML=h2;
  document.querySelectorAll("#realityGrid .reveal").forEach(function(el){io.observe(el);});
})();

/* ==================== 核心业务 ==================== */
(function renderSolution(){
  if(!$("solutionGrid"))return;
  var data=[
    ["云底座建设","构建弹性、安全、可观测的企业级云平台，统一承载核心业务系统，夯实数字化根基。","让资源像水电一样按需取用"],
    ["智能产线升级","以数字孪生与工业数据打通设计、生产与运维，实现柔性制造与预测性维护。","让每一道工序更高效可控"],
    ["数据体系建设","建立统一的数据标准与治理体系，搭建分析平台，把数据资产转化为经营洞察。","让数据真正为决策服务"],
    ["数字孪生应用","为园区、产线与设备构建高保真数字模型，支持仿真、培训与远程运维。","在虚拟世界预演真实未来"]
  ];
  var home=document.body.classList.contains("page-home"),html="";
  for(var i=0;i<data.length;i++){
    var inner='<span class="si-tag">BUSINESS 0'+(i+1)+'</span><h4>'+data[i][0]+'</h4>'+
      '<p>'+data[i][1]+'</p><span class="si-answer">▸ '+data[i][2]+'</span>'+
      '<span class="si-more">'+'进入详情 · 查看动画演示 ↗'+'</span>';
    html+='<div class="solution-item reveal delay-'+(i%2)+' detail-click" onclick="openBusinessDetail('+i+')" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')openBusinessDetail('+i+')">'+inner+'</div>';
  }
  $("solutionGrid").innerHTML=html;
  document.querySelectorAll("#solutionGrid .reveal").forEach(function(el){io.observe(el);});
})();

/* ==================== 发展历程 ==================== */
(function renderTimeline(){
  if(!$("footTimeline"))return;
  var data=[
    ["公司创立","一支专注企业数字化的技术团队成立，从云服务平台起步。"],
    ["首款产品上线","企业级云平台正式发布，服务首批行业客户。"],
    ["智造版图拓展","数字孪生与智能制造方案落地，进入更多产业场景。"],
    ["生态协同","与高校、伙伴共建数字创新生态，服务客户持续扩大。"]
  ];
  var html="";for(var i=0;i<data.length;i++)html+='<div class="fp-step reveal delay-'+i+'">'+
    '<div class="fp-dot"></div><h4>'+data[i][0]+'</h4><p>'+data[i][1]+'</p></div>';
  $("footTimeline").innerHTML=html;
  document.querySelectorAll("#footTimeline .reveal").forEach(function(el){io.observe(el);});
})();

/* ==================== 技术成果详情数据 ==================== */
var figureData=[
  {
    name:"企业云平台",en:"ENTERPRISE CLOUD",art:"grid",
    facts:[["定位","数字底座"],["特点","弹性安全"],["价值","按需取用"]],
    sections:[
      {h:"一、统一的技术底座",p:"企业云平台把计算、存储、网络与安全能力整合为一体，让各业务系统运行在统一、可控的环境之上，减少重复建设与资源浪费。"},
      {h:"二、弹性与稳定并重",p:"面对业务高峰，云平台可以快速扩容；面对故障，容灾与备份机制保障服务连续。稳定、安全、可观测，是企业上云最基本也最重要的诉求。"},
      {h:"三、让技术回归业务",p:"当基础设施变得可靠，企业才能把精力真正放在业务创新上。云平台的意义，是让技术成为推动增长的背景，而不是负担。"}
    ],
    quote:"“好的底座，是让业务感觉不到它的存在。”",
    demo:{type:"grid",title:"云端资源按需调度",note:"光点在资源网格中有序流动，如同算力被精准分配到每个业务——弹性，从这里开始。"}
  },
  {
    name:"智能制造",en:"SMART MANUFACTURING",art:"beam",
    facts:[["场景","生产车间"],["重点","数字孪生"],["目标","柔性高效"]],
    sections:[
      {h:"一、让车间会说话",p:"通过传感器与工业网络实时采集设备状态、工艺参数与产能数据，让原本沉默的车间变成可感知、可分析、可优化的智能场景。"},
      {h:"二、从经验到数据",p:"排产、质检与维护逐步由数据驱动。系统能提前发现异常、预测设备故障，把事后补救变成事前预防，减少停机与损耗。"},
      {h:"三、柔性响应需求",p:"面对小批量、多品种的订单趋势，智能产线可以快速切换工艺配置，让制造更灵活，也让企业更能适应市场变化。"}
    ],
    quote:"“把每一次生产，都变成可优化的数据。”",
    demo:{type:"beam",title:"产线数据汇聚成洞察",note:"光束层层汇聚，像分散的生产数据最终沉淀为清晰的决策依据。"}
  },
  {
    name:"数据智能",en:"DATA INTELLIGENCE",art:"star",
    facts:[["核心","数据+算法"],["环节","治理分析"],["产出","经营洞察"]],
    sections:[
      {h:"一、先把数据治理好",p:"数据智能的第一步不是算法，而是治理。统一标准、清洗质量、打通孤岛，让分散的数据成为可信、可用的资产。"},
      {h:"二、让数据开口说话",p:"通过可视化看板与智能分析，把复杂的经营状况清晰呈现。管理者不再凭感觉决策，而是依据实时、准确的数据判断。"},
      {h:"三、智能走向业务深处",p:"从客户画像到需求预测，从库存优化到风险预警，数据智能正在渗透业务的每个环节，成为企业新的竞争力。"}
    ],
    quote:"“数据不是沉淀，而是待开采的矿藏。”",
    demo:{type:"star",title:"数据节点连成知识网络",note:"节点依次点亮、连接闪烁，像一条条数据被串成有价值的洞察。"}
  },
  {
    name:"数字孪生",en:"DIGITAL TWIN",art:"wave",
    facts:[["方式","虚实映射"],["能力","仿真推演"],["价值","低成本试错"]],
    sections:[
      {h:"一、在数字世界复刻现实",p:"数字孪生为设备、产线乃至园区建立高保真的虚拟模型，实时同步真实运行状态，让人可以远程、直观地掌握全局。"},
      {h:"二、先仿真，再行动",p:"在虚拟模型里模拟不同方案的效果，提前发现风险、优化参数，把真实世界的试错成本大幅降低，决策更有把握。"},
      {h:"三、从监控到预测",p:"数字孪生不仅能看见现在，更能基于数据预测未来趋势，支持预测性维护与智能调度，让管理从被动走向主动。"}
    ],
    quote:"“在虚拟里预演，在现实中从容。”",
    demo:{type:"wave",title:"虚实之间的信号涟漪",note:"同心波纹层层扩散，像真实世界的每一次变化，都在数字世界留下清晰回响。"}
  },
  {
    name:"网络安全",en:"CYBER SECURITY",art:"orbit",
    facts:[["定位","安全防线"],["重点","主动防御"],["目标","可信可控"]],
    sections:[
      {h:"一、安全是数字化的前提",p:"越深入的数字化的，越需要可靠的安全保障。身份、数据、应用与网络构成多层防线，守护企业核心资产。"},
      {h:"二、从被动到主动",p:"通过威胁监测、行为分析与应急响应，把防护从出事后的补救，转变为事前的预警与主动拦截，降低风险发生概率。"},
      {h:"三、安全与发展同行",p:"安全不是创新的阻碍，而是稳健发展的保障。只有建立可信、可控的数字环境，业务创新才能放心大胆地推进。"}
    ],
    quote:"“守住底线，创新才能走得更远。”",
    demo:{type:"orbit",title:"防护层环绕核心资产",note:"多层轨道有序守护中心，像一道道安全防线，静静守护企业的数字资产。"}
  },
  {
    name:"低代码平台",en:"LOW-CODE PLATFORM",art:"float",
    facts:[["角色","敏捷工具"],["特点","快速搭建"],["价值","人人可创新"]],
    sections:[
      {h:"一、让应用搭建更快",p:"低代码平台通过可视化组件与拖拽式配置，把常见业务应用的开发周期从数周缩短到数天，快速响应业务变化。"},
      {h:"二、业务人员也能参与",p:"懂业务的人可以直接参与应用搭建，减少沟通成本，让一线需求更快变成可用工具，激发全员的创新活力。"},
      {h:"三、规范与安全不掉队",p:"平台统一提供权限、数据与安全能力，在提升效率的同时保障规范可控，让快速开发与稳健治理兼得。"}
    ],
    quote:"“把创新的工具，交到离业务最近的人手里。”",
    demo:{type:"float",title:"组件模块快速堆叠成应用",note:"模块缓缓上浮、组合，像一个个组件被轻松拼装成完整的应用。"}
  }
];
var figureNames=["企业云平台","智能制造","数据智能","数字孪生","网络安全","低代码平台"];
/* 名称 → 配图映射 */
/* 卡片配图（每张独立，不重复） */
var imgMap={
  "企业云平台":"images/fig-cloud.jpg","智能制造":"images/fig-factory.jpg",
  "数据智能":"images/fig-data.jpg","数字孪生":"images/fig-twin.jpg",
  "网络安全":"images/fig-security.jpg","低代码平台":"images/fig-lowcode.jpg"
};
/* 详情弹层配图（与卡片不同的一套） */
var detailImgMap={
  "企业云平台":"images/detail-cloud.jpg","智能制造":"images/detail-factory.jpg",
  "数据智能":"images/detail-data.jpg","数字孪生":"images/detail-twin.jpg",
  "网络安全":"images/detail-security.jpg","低代码平台":"images/detail-lowcode.jpg",
  "技术研发":"images/pillar-rd.jpg","产品创新":"images/pillar-product.jpg",
  "人才团队":"images/pillar-team.jpg","开放合作":"images/pillar-open.jpg",
  "系统割裂，数据难流通":"images/trend-silo.jpg",
  "生产效率遇到瓶颈":"images/trend-efficiency.jpg",
  "技术与业务脱节":"images/trend-gap.jpg",
  "云底座建设":"images/detail-cloud.jpg",
  "智能产线升级":"images/detail-factory.jpg",
  "数据体系建设":"images/detail-data.jpg",
  "数字孪生应用":"images/detail-twin.jpg"
};
function picFor(name){return imgMap[name]||"images/fig-cloud.jpg";}
function detailPicFor(name){return detailImgMap[name]||"images/detail-cloud.jpg";}

/* ==================== 发展四柱 ==================== */
var elementData=[
  {name:"技术研发",color:"#2f9bde",shape:"glow",
   title:"技术研发 · 创新的引擎",
   desc:"持续的研发投入与工程化能力，是数智科技不断推出可靠产品的根本。技术，是我们最深的护城河。",
   list:["保持高强度研发投入，沉淀核心技术","建设工程化体系，让技术稳定落地","追踪前沿趋势，保持产品竞争力"]},
  {name:"产品创新",color:"#6a7fc0",shape:"rings",
   title:"产品创新 · 贴近真实需求",
   desc:"好的产品从真实场景出发。我们坚持与客户共创，让每一次迭代都真正解决业务问题、创造可衡量的价值。",
   list:["以客户场景驱动产品设计与迭代","小步快跑，用真实反馈持续优化","把复杂技术做成简单好用的产品"]},
  {name:"人才团队",color:"#4a7fc1",shape:"swatch",
   title:"人才团队 · 第一资源",
   desc:"技术竞争归根到底是人才竞争。多元、专业、愿意长期主义的团队，是企业最宝贵的财富。",
   list:["汇聚技术、产品与行业复合人才","营造开放协作、持续学习团队氛围","让每个人都能在项目中成长"]},
  {name:"开放合作",color:"#2f6fb8",shape:"shapes",
   title:"开放合作 · 共创生态",
   desc:"数字化转型不是一家企业的独角戏。与高校、伙伴和客户共建生态，才能把创新的价值放大到更大范围。",
   list:["与高校科研机构开展联合创新","携手生态伙伴共建解决方案","在开放协作中持续提升能力"]}
];
var elementDetailData=[
  {name:"技术研发",en:"R&D ENGINE",art:"float",
   facts:[["定位","创新引擎"],["特点","长期投入"],["重点","工程落地"]],
   sections:[
     {h:"一、把研发当成长期主义",p:"核心技术不是一朝一夕能形成的。持续的投入、容错的环境与长期积累，才让技术成为真正难以复制的竞争力。"},
     {h:"二、从实验室到生产线",p:"技术的价值在于落地。工程化能力决定了一个想法能否稳定、可靠、规模化地服务真实业务，这是研发的关键一环。"},
     {h:"三、保持对前沿的敏感",p:"紧跟云计算、人工智能等领域的最新进展，并把合适的技术转化为产品能力，让企业始终站在创新的前沿。"}
   ],
   quote:"“研发，是对未来最划算的投资。”",
   demo:{type:"float",title:"技术模块不断积累生长",note:"方块缓缓浮动、堆叠，像一项项技术积累，最终撑起产品的高度。"}},
  {name:"产品创新",en:"PRODUCT INNOVATION",art:"grid",
   facts:[["核心","场景驱动"],["方法","客户共创"],["目标","可用好用"]],
   sections:[
     {h:"一、从场景出发",p:"产品不是为了炫技，而是为了解决真实问题。深入客户现场，理解业务痛点，才能让创新落在真正有价值的地方。"},
     {h:"二、与客户一起打磨",p:"最好的产品来自持续共创。把客户变成伙伴，让真实反馈驱动每一次迭代，产品才会越来越贴近需求。"},
     {h:"三、把复杂留给自己",p:"技术可以很复杂，体验必须简单。把复杂的逻辑封装起来，交付给用户清晰易用的产品，是创新的更高境界。"}
   ],
   quote:"“让用户少想一步，产品就多一分价值。”",
   demo:{type:"grid",title:"需求网格中亮点逐步成型",note:"网格依次点亮，像一个想法从需求出发，一步步变成成熟的产品。"}},
  {name:"人才团队",en:"TALENT TEAM",art:"star",
   facts:[["定位","第一资源"],["构成","复合人才"],["氛围","协作成长"]],
   sections:[
     {h:"一、人才是最宝贵的资产",p:"再好的战略也需要人来执行。招募并留住优秀的技术、产品与行业人才，是企业持续发展的根本。"},
     {h:"二、让专业的人协作",p:"数字化转型需要跨领域协同。让懂技术、懂业务、懂行业的人坐在一起，才能碰撞出真正解决问题的方案。"},
     {h:"三、与团队共同成长",p:"给成员挑战性的项目、开放的学习氛围和清晰的成长通道，让每个人都能在创造价值的路上实现自我提升。"}
   ],
   quote:"“成就产品的是技术，成就技术的是人。”",
   demo:{type:"star",title:"团队之星一颗颗点亮",note:"星点渐次亮起，像一支支人才汇入团队，光芒汇聚，照亮前路。"}},
  {name:"开放合作",en:"OPEN ECOSYSTEM",art:"wave",
   facts:[["原则","互利共赢"],["方式","生态共建"],["目标","放大价值"]],
   sections:[
     {h:"一、创新需要生态",p:"没有任何一家企业能独自覆盖数字化转型的全部环节。开放合作，把各自的优势拼成完整的解决方案。"},
     {h:"二、在协作中共同提升",p:"与高校、研究机构和伙伴合作，既能引入外部智慧，也能在真实项目中锤炼自身能力，实现共同成长。"},
     {h:"三、让价值惠及更多客户",p:"生态的意义在于放大价值。通过协作，让先进的技术与方案服务更多企业，推动整个行业向前发展。"}
   ],
   quote:"“一个人走得快，一群人走得远。”",
   demo:{type:"wave",title:"合作涟漪向外扩散",note:"波纹层层扩散，像一次合作的影响跨越边界，把创新带向更远的地方。"}}
];
var elementNames=["技术研发","产品创新","人才团队","开放合作"];

/* ==================== 行业趋势 / 核心业务 详情数据 ==================== */
var trendDetailData=[
  {name:"系统割裂，数据难流通",en:"DATA SILO · BROKEN CONNECTION",
   facts:[["现状","系统各自为政"],["影响","决策依赖经验"],["出路","统一数据视图"]],
   sections:[
     {h:"一、看不见的墙",p:"企业内部常常同时运行着 ERP、CRM、MES、OA 等多套系统。它们各自存储数据、各自定义口径，部门之间像隔着一道看不见的墙，信息无法顺畅流动。"},
     {h:"二、重复录入与口径不一",p:"同一条客户信息在多个系统里反复录入，版本不同、口径不同，报表对不上是常态。管理者看到的往往不是实时全貌，而是被拼接过的局部。"},
     {h:"三、从连通开始",p:"打破孤岛的第一步是统一数据标准与主数据，其次是通过接口、消息队列和数据中台把系统连起来。当数据可以流转，洞察才真正开始。"}
   ],
   quote:"“数据只有流动起来，才从记录变成资产。”",
   demo:{type:"bridge",title:"从数据孤岛到统一视图",note:"左右两侧的节点代表彼此割裂的系统，光流沿着桥梁不断汇聚，最终形成一张完整的业务视图。"}},
  {name:"生产效率遇到瓶颈",en:"EFFICIENCY BOTTLENECK",
   facts:[["痛点","停机与损耗"],["原因","依赖人工经验"],["方向","预测性维护"]],
   sections:[
     {h:"一、沉默的车间",p:"大量设备仍靠人工巡检与经验判断运行状态。异常往往在发生之后才被发现，停机、返工与物料损耗成为难以压缩的成本。"},
     {h:"二、数据能提前说话",p:"通过传感器持续采集振动、温度、能耗与工艺参数，系统可以识别异常模式，提前预警设备故障，把事后补救变成事前干预。"},
     {h:"三、面向柔性的产线",p:"当订单走向小批量、多品种，产线需要快速切换配置。数字化让工艺参数可复用、排产可模拟，柔性生产能力因此成为新的竞争力。"}
   ],
   quote:"“效率不是跑得更快，而是少走弯路。”",
   demo:{type:"pulse",title:"设备状态的实时脉搏",note:"脉冲沿着产线节点依次点亮，监测数据像心跳一样持续反馈，异常可在早期被发现。"}},
  {name:"技术与业务脱节",en:"TECH-BUSINESS GAP",
   facts:[["表现","概念验证多"],["障碍","缺少复合能力"],["关键","场景落地"]],
   sections:[
     {h:"一、热闹的概念，冷清的落地",p:"不少技术投入停留在演示与试点阶段：模型跑得通、界面很漂亮，却没有真正嵌入业务流程，无法产生可衡量的经营价值。"},
     {h:"二、需要懂业务的技术人",p:"数字化转型缺的往往不是算法，而是既懂技术又懂行业场景的复合能力。只有理解订单、库存、交付与客户服务，技术才能命中真问题。"},
     {h:"三、用小闭环证明价值",p:"从一个明确的业务闭环切入，快速上线、快速验证、快速迭代。看得见的成效，比宏大的规划更能推动组织持续投入。"}
   ],
   quote:"“技术只有走进业务现场，才称得上创新。”",
   demo:{type:"mesh",title:"技术与业务的连接网络",note:"两类节点在拓扑中不断交换信号，每一次成功连接，都是一项技术真正落到业务场景。"}}
];
var trendNames=["系统割裂，数据难流通","生产效率遇到瓶颈","技术与业务脱节"];

var businessDetailData=[
  {name:"云底座建设",en:"CLOUD FOUNDATION",
   facts:[["目标","统一承载"],["特性","弹性可观测"],["价值","按需取用"]],
   sections:[
     {h:"一、把资源变成服务",p:"将计算、存储、网络与安全能力抽象为可申请的服务，业务系统不再被硬件采购与部署周期拖慢。资源像水电一样按需取用，交付速度明显提升。"},
     {h:"二、稳定与安全是底线",p:"通过多可用区部署、容灾备份、权限隔离与全链路监控，保障核心业务连续运行。稳定不是附加项，而是云底座最基础的价值。"},
     {h:"三、为创新留出余量",p:"当基础设施可靠且弹性，团队才能把精力放在产品与业务创新上。云底座的意义，是让技术成为增长的背景，而不是瓶颈。"}
   ],
   quote:"“好的底座，让创新不必等待资源。”",
   demo:{type:"layer",title:"分层解耦的云底座",note:"资源层、平台层与应用层依次点亮，数据流在层间稳定传递——每一层都为上层提供确定性的支撑。"}},
  {name:"智能产线升级",en:"SMART PRODUCTION LINE",
   facts:[["对象","设备与工艺"],["手段","数据+仿真"],["结果","柔性高效"]],
   sections:[
     {h:"一、让每个工位都可见",p:"采集设备状态、工艺参数与产能数据，在统一看板上实时呈现。管理者不再依赖层层汇报，而是直接看到车间的真实节奏。"},
     {h:"二、用仿真减少试错",p:"在数字孪生环境中模拟排产调整和工艺变更，提前评估影响，再把最优方案应用到真实产线，降低停机与物料浪费。"},
     {h:"三、面向订单的柔性",p:"面对小批量多品种订单，产线可以快速调用已验证的工艺配置完成切换，让制造系统真正跟上市场变化。"}
   ],
   quote:"“每一次生产，都成为下一次优化的起点。”",
   demo:{type:"factory",title:"产线数据流实时汇聚",note:"节点代表工序与设备，光点沿链路依次流转，异常节点会高亮预警，形成闭环的生产反馈网络。"}},
  {name:"数据体系建设",en:"DATA SYSTEM",
   facts:[["起点","标准与治理"],["过程","采集·清洗·建模"],["产出","经营洞察"]],
   sections:[
     {h:"一、先统一语言",p:"数据体系的第一步不是建看板，而是统一指标定义、编码规则与主数据。只有口径一致，跨部门的数据才具备可比性与可用性。"},
     {h:"二、让数据可用可信",p:"通过采集、清洗、质量校验与权限管理，把原始数据变成可信资产。数据血缘让每个指标的来源清晰可追踪，使用起来才有底气。"},
     {h:"三、从报表到决策",p:"当数据足够实时且准确，分析就不再只是复盘过去，而能支持趋势判断与经营决策，让企业从“看数据”走向“用数据”。"}
   ],
   quote:"“数据治理不是成本，是决策的地基。”",
   demo:{type:"pipeline",title:"从采集到洞察的数据链路",note:"数据沿着采集、治理、建模、应用四个阶段流动，每一道工序都让信息更纯净、更接近决策。"}},
  {name:"数字孪生应用",en:"DIGITAL TWIN APPLICATION",
   facts:[["基础","高保真模型"],["能力","仿真与预测"],["场景","园区·产线·设备"]],
   sections:[
     {h:"一、在虚拟世界复刻真实",p:"将园区、产线与设备的几何结构、运行状态和业务逻辑映射到数字空间，形成可观察、可交互、可计算的实时镜像。"},
     {h:"二、先仿真，再行动",p:"在镜像中推演产能调整、设备维护与应急预案，提前发现瓶颈与风险。真实世界的试错成本很高，虚拟世界可以把代价降到最低。"},
     {h:"三、让远程协同成为可能",p:"管理者可以在任意地点查看现场状态，专家也能基于同一份数字模型进行远程指导。空间距离不再阻碍协作与响应速度。"}
   ],
   quote:"“先在数字世界走一遍，再到现实世界少走弯路。”",
   demo:{type:"mirror",title:"虚实同步的数字镜像",note:"左右两组节点保持同步闪烁，镜像一侧可提前推演变化，再把结论反馈给真实场景。"}}
];
var businessNames=["云底座建设","智能产线升级","数据体系建设","数字孪生应用"];

/* ==================== 详情渲染（含动画演示） ==================== */
/* 高级动画演示：Canvas 拓扑可视化 + 实时读数 + 交互控制 */
var demoState=null;
function stopDemo(){if(demoState){cancelAnimationFrame(demoState.raf);demoState=null;}}

function buildDemo(demo){
  if(!demo)return "";
  var sceneCode=(demo.type||"grid").toUpperCase();
  setTimeout(function(){startDemo(demo);},0);
  return '<div class="detail-demo">'+
    '<div class="demo-head"><span class="demo-tag">LIVE DEMO</span><h4>'+demo.title+'</h4>'+
      '<div class="demo-ctrl"><button type="button" data-act="toggle">Ⅱ 暂停</button>'+
      '<button type="button" data-act="speed">1× 速度</button><button type="button" data-act="reset">↻ 重置</button></div></div>'+
    '<div class="demo-stage"><canvas id="demoCanvas"></canvas>'+
      '<div class="demo-hud tl">SCENE / '+sceneCode+'</div><div class="demo-hud tr">● SYS ONLINE</div>'+
      '<div class="demo-hud bl" id="demoFocus">FOCUS / AUTO SCAN</div>'+
      '<div class="demo-readout" id="demoReadout">实时拓扑已启动 · 点击任意节点查看状态</div>'+
      '<div class="demo-scan"></div></div>'+
    '<div class="demo-bottom"><div class="demo-metrics">'+
      '<div class="demo-metric"><span>NODES</span><b id="demoNodes">0</b></div>'+
      '<div class="demo-metric"><span>DATA FLOW</span><b id="demoFlow">0</b></div>'+
      '<div class="demo-metric"><span>STATUS</span><b id="demoStatus">SYNCING</b></div>'+
    '</div><p class="demo-note">'+demo.note+'</p></div></div>';
}

function buildDemoLayout(type){
  var n=[],e=[],labels=["接入网关","算力单元","数据节点","业务应用","感知设备","分析引擎","边缘终端","安全中心","协同服务"];
  function add(x,y,label){n.push({x:x,y:y,label:label||labels[n.length%labels.length],val:(n.length%4===0?"99.9%":n.length%3===0?"1.2M/s":"ONLINE")});return n.length-1;}
  function link(a,b){if(a!==b&&e.indexOf(a+","+b)<0&&e.indexOf(b+","+a)<0)e.push([a,b]);}
  var i,j,k,id,prev,ring=[];
  if(type==="orbit"||type==="star"){
    id=add(.5,.5,"核心资产");ring=[];
    for(i=0;i<8;i++){var ang=i/8*6.283-1.57;ring.push(add(.5+Math.cos(ang)*.32,.5+Math.sin(ang)*.35));link(id,ring[i]);}
    for(i=0;i<ring.length;i++)link(ring[i],ring[(i+1)%ring.length]);
  }else if(type==="grid"){
    var gid=[];
    for(j=0;j<4;j++)for(i=0;i<8;i++)gid.push(add(.12+i*.108,.22+j*.18));
    for(j=0;j<4;j++)for(i=0;i<8;i++){var q=j*8+i;if(i<7)link(q,q+1);if(j<3)link(q,q+8);}
  }else if(type==="wave"){
    id=add(.5,.5,"信号源");ring=[];
    for(k=0;k<2;k++){var cnt=k?10:6;
      for(i=0;i<cnt;i++){var a2=i/cnt*6.283;ring.push(add(.5+Math.cos(a2)*(.18+k*.22),.5+Math.sin(a2)*(.2+k*.24)));}
    }
    for(i=0;i<ring.length;i++)link(id,ring[i]);
  }else if(type==="beam"){
    var bid=[];
    for(j=0;j<4;j++)for(i=0;i<3;i++)bid.push(add(.25+i*.25,.22+j*.18));
    for(j=0;j<4;j++)for(i=0;i<3;i++){var q2=j*3+i;if(j<3)link(q2,q2+3);if(i<2)link(q2,q2+1);if(j<3&&i<2)link(q2,q2+4);}
  }else if(type==="float"){
    var pos=[[.24,.35],[.4,.56],[.55,.3],[.66,.62],[.78,.38],[.5,.78]],fl=[];
    for(i=0;i<pos.length;i++)fl.push(add(pos[i][0],pos[i][1]));
    for(i=0;i<fl.length;i++)link(fl[i],fl[(i+1)%fl.length]);
    link(fl[0],fl[3]);link(fl[1],fl[4]);
  }else if(type==="bridge"){
    var left=[],mid=[],right=[];
    for(i=0;i<3;i++){left.push(add(.16,.25+i*.25,"系统 0"+(i+1)));right.push(add(.84,.25+i*.25,"视图 0"+(i+1)));}
    mid.push(add(.46,.37,"数据总线"));mid.push(add(.58,.63,"治理引擎"));
    for(i=0;i<3;i++){link(left[i],mid[0]);link(mid[1],right[i]);}
    link(mid[0],mid[1]);link(left[1],mid[1]);link(mid[0],right[1]);
  }else if(type==="pulse"){
    prev=-1;
    for(i=0;i<8;i++){var nd=add(.1+i*.113,.5+Math.sin(i*.9)*.18,"工位 0"+(i+1));if(prev>=0)link(prev,nd);prev=nd;}
    var br=add(.42,.2,"监测中心");link(br,3);link(br,4);link(br,5);
  }else if(type==="mesh"){
    var mm=[],coords=[[.16,.25],[.38,.2],[.6,.24],[.82,.2],[.2,.55],[.42,.5],[.63,.56],[.84,.54],[.5,.8]];
    for(i=0;i<coords.length;i++)mm.push(add(coords[i][0],coords[i][1]));
    for(i=0;i<mm.length;i++)for(j=i+1;j<mm.length;j++){
      var dx=n[mm[i]].x-n[mm[j]].x,dy=n[mm[i]].y-n[mm[j]].y;
      if(dx*dx+dy*dy<.11)link(mm[i],mm[j]);
    }
  }else if(type==="layer"){
    var ll=[],layerLabel=["资源层","平台层","应用层"];
    for(j=0;j<3;j++)for(i=0;i<4;i++)ll.push(add(.2+i*.2,.24+j*.25,layerLabel[j]+" · 0"+(i+1)));
    for(j=0;j<3;j++)for(i=0;i<4;i++){var q3=j*4+i;if(i<3)link(q3,q3+1);if(j<2)link(q3,q3+4);}
  }else if(type==="factory"){
    prev=-1;
    for(i=0;i<7;i++){var f=add(.12+i*.126,.48+((i%2)?-.16:.16),"工序 0"+(i+1));if(prev>=0)link(prev,f);prev=f;}
    var qc=add(.5,.2,"质量引擎");link(qc,2);link(qc,3);link(qc,4);
  }else if(type==="pipeline"){
    var pp=[],stages=["采集","治理","建模","应用"];
    for(i=0;i<4;i++)for(j=0;j<2;j++)pp.push(add(.16+i*.23,.36+j*.28,stages[i]+" · 0"+(j+1)));
    for(i=0;i<4;i++){link(i*2,i*2+1);if(i<3){link(i*2,(i+1)*2);link(i*2+1,(i+1)*2+1);}}
  }else if(type==="mirror"){
    var ml=[],mr=[];
    for(i=0;i<4;i++){var my=.24+i*.17;ml.push(add(.28,my,"物理 0"+(i+1)));mr.push(add(.72,my,"镜像 0"+(i+1)));link(ml[i],mr[i]);}
    for(i=0;i<3;i++){link(ml[i],ml[i+1]);link(mr[i],mr[i+1]);}
  }else{
    id=add(.5,.5,"中心节点");ring=[];
    for(i=0;i<7;i++){var a3=i/7*6.283;ring.push(add(.5+Math.cos(a3)*.33,.5+Math.sin(a3)*.33));link(id,ring[i]);}
  }
  return {nodes:n,edges:e,type:type};
}

function startDemo(demo){
  stopDemo();
  var canvas=document.getElementById("demoCanvas");if(!canvas)return;
  var ctx=canvas.getContext("2d"),layout=buildDemoLayout(demo.type),nodes=layout.nodes,edges=layout.edges;
  var packets=[],selected=-1,paused=false,speed=1,frame=0,delivered=0,W=0,H=0,raf=0;
  var palette=["#2f9bde","#6a7fc0","#4a7fc1","#7ba8d4","#7bffd1"];
  var focus=$("demoFocus"),readout=$("demoReadout"),nodesEl=$("demoNodes"),flowEl=$("demoFlow"),statusEl=$("demoStatus");
  function fit(){
    var dpr=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return false;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);W=w;H=h;
    }
    return true;
  }
  function bg(t){
    ctx.fillStyle="rgba(5,12,34,.34)";ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="rgba(96,150,255,.055)";ctx.lineWidth=1;
    for(var x=0;x<W;x+=34){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(var y=0;y<H;y+=34){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    var pulse=(t*.35)%1;
    if(layout.type==="wave"||layout.type==="orbit"||layout.type==="star"){
      for(var r=0;r<3;r++){
        var pr=((pulse+r/3)*Math.max(W,H)*.62);
        ctx.strokeStyle="rgba(47,155,222,"+(.14*(1-pr/(Math.max(W,H)*.62)))+")";
        ctx.beginPath();ctx.arc(W/2,H/2,pr,0,6.283);ctx.stroke();
      }
    }
    if(layout.type==="bridge"||layout.type==="pipeline"||layout.type==="layer"){
      var bx=((t*60)%(W+260))-260;
      var g=ctx.createLinearGradient(bx,0,bx+260,0);
      g.addColorStop(0,"rgba(47,155,222,0)");g.addColorStop(.5,"rgba(115,135,205,.09)");g.addColorStop(1,"rgba(47,155,222,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+160,0);ctx.lineTo(bx+260,H);ctx.lineTo(bx+100,H);ctx.fill();
    }
  }
  function draw(t){
    if(!fit()){raf=requestAnimationFrame(draw);if(demoState)demoState.raf=raf;return;}
    bg(t);
    if(!paused){
      frame++;
      if(frame%Math.max(5,Math.round(18/speed))===0&&packets.length<34&&edges.length){
        var ed=edges[Math.floor(Math.random()*edges.length)];
        packets.push({e:ed,t:0,s:(.008+Math.random()*.012)*speed,c:palette[(frame+delivered)%palette.length]});
      }
    }
    for(var q=0;q<edges.length;q++){
      var a=nodes[edges[q][0]],b=nodes[edges[q][1]];
      var hi=selected===edges[q][0]||selected===edges[q][1];
      ctx.strokeStyle=hi?"rgba(105,165,220,.55)":"rgba(96,150,255,.18)";
      ctx.lineWidth=hi?1.6:.8;ctx.beginPath();ctx.moveTo(a.x*W,a.y*H);ctx.lineTo(b.x*W,b.y*H);ctx.stroke();
    }
    for(var pi=packets.length-1;pi>=0;pi--){
      var p=packets[pi],pa=nodes[p.e[0]],pb=nodes[p.e[1]];
      if(!paused)p.t+=p.s;
      if(p.t>=1){packets.splice(pi,1);if(!paused)delivered++;continue;}
      var px=(pa.x+(pb.x-pa.x)*p.t)*W,py=(pa.y+(pb.y-pa.y)*p.t)*H;
      var tx=(pa.x+(pb.x-pa.x)*Math.max(0,p.t-.11))*W,ty=(pa.y+(pb.y-pa.y)*Math.max(0,p.t-.11))*H;
      var lg=ctx.createLinearGradient(tx,ty,px,py);
      lg.addColorStop(0,"rgba(47,155,222,0)");lg.addColorStop(1,p.c);
      ctx.strokeStyle=lg;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(px,py);ctx.stroke();
      ctx.save();ctx.shadowBlur=14;ctx.shadowColor=p.c;ctx.fillStyle="#fff";
      ctx.beginPath();ctx.arc(px,py,2.6,0,6.283);ctx.fill();ctx.restore();
    }
    for(var i=0;i<nodes.length;i++){
      var nd=nodes[i],x=nd.x*W,y=nd.y*H,act=selected===i;
      var pulse2=.5+.5*Math.sin(t*2.2+i*.8),rad=act?7:3.6+pulse2*1.6;
      ctx.save();ctx.shadowBlur=act?24:12;ctx.shadowColor=act?"#4a7fc1":"#2f9bde";
      ctx.fillStyle=act?"#4a7fc1":(i%5===0?"#6a7fc0":"#2f9bde");
      ctx.beginPath();ctx.arc(x,y,rad,0,6.283);ctx.fill();ctx.restore();
      ctx.strokeStyle=act?"rgba(105,165,220,.8)":"rgba(160,220,255,.32)";ctx.lineWidth=1;
      ctx.beginPath();ctx.arc(x,y,act?13+pulse2*4:7+pulse2*2,0,6.283);ctx.stroke();
      if(act||i%3===0){
        ctx.fillStyle=act?"#4a7fc1":"rgba(190,220,255,.62)";ctx.font="10px sans-serif";
        ctx.fillText(nd.label,x+11,y-9);
      }
    }
    if(frame%9===0){
      nodesEl.textContent=nodes.length;
      flowEl.textContent=String(delivered).padStart(3,"0");
      statusEl.textContent=paused?"PAUSED":(speed>1?"TURBO":"SYNCING");
      if(selected>=0)readout.innerHTML="<b>"+nodes[selected].label+"</b> · 状态 ONLINE · 吞吐 "+nodes[selected].val+" · 点击空白处取消选中";
    }
    raf=requestAnimationFrame(draw);if(demoState)demoState.raf=raf;
  }
  canvas.onclick=function(ev){
    var r=canvas.getBoundingClientRect(),mx=ev.clientX-r.left,my=ev.clientY-r.top,best=-1,bd=1e9;
    for(var i=0;i<nodes.length;i++){
      var dx=nodes[i].x*W-mx,dy=nodes[i].y*H-my,d=dx*dx+dy*dy;
      if(d<bd){bd=d;best=i;}
    }
    selected=bd<900?best:-1;
    focus.textContent=selected>=0?"FOCUS / "+nodes[selected].label:"FOCUS / AUTO SCAN";
    if(selected>=0)readout.innerHTML="<b>"+nodes[selected].label+"</b> · 状态 ONLINE · 吞吐 "+nodes[selected].val+" · 点击空白处取消选中";
    else readout.innerHTML="实时拓扑已启动 · 点击任意节点查看状态";
  };
  var ctrl=document.querySelector(".demo-ctrl");
  if(ctrl)ctrl.onclick=function(ev){
    var btn=ev.target.closest("button");if(!btn)return;
    var act=btn.getAttribute("data-act");
    if(act==="toggle"){paused=!paused;btn.textContent=paused?"▶ 继续":"Ⅱ 暂停";}
    else if(act==="reset"){packets=[];delivered=0;selected=-1;frame=0;
      if(focus)focus.textContent="FOCUS / AUTO SCAN";
      if(readout)readout.innerHTML="演示已重置 · 数据流重新接入";}
    else if(act==="speed"){speed=speed===1?2:(speed===2?4:1);btn.textContent=speed+"× 速度";}
  };
  raf=requestAnimationFrame(draw);demoState={raf:raf};
}
function renderDetail(data,index,names,openFn){
  var d=data[index];
  var facts="";for(var i=0;i<d.facts.length;i++)facts+='<div class="detail-fact"><b>'+d.facts[i][1]+'</b><span>'+d.facts[i][0]+'</span></div>';
  var body="";
  for(var j=0;j<d.sections.length;j++)body+='<h3>'+wikiDecorate(d.sections[j].h)+'</h3><p>'+wikiDecorate(d.sections[j].p)+'</p>';
  /* 亮点清单：从正文与事实动态生成 */
  var highlights="";
  for(var k=0;k<d.facts.length;k++)highlights+='<li>'+d.facts[k][0]+' · '+d.facts[k][1]+'</li>';
  for(var m=0;m<d.sections.length;m++)highlights+='<li>'+d.sections[m].h.replace(/^[一二三四五六]、/,"")+'</li>';
  var prev=(index-1+data.length)%data.length,next=(index+1)%data.length;
  $("detailBox").innerHTML=
    '<div class="detail-progress" id="detailProgress"></div>'+
    '<div class="detail-hero"><div class="dh-ph"><img src="'+detailPicFor(d.name)+'" alt="'+d.name+'"></div>'+
    '<div class="hero-grid"></div>'+
    '<button class="detail-close" onclick="closeDetail()">×</button>'+
    '<div class="caption"><span class="crumb">首页 / '+detailCrumbMap[openFn]+' / '+d.name+'</span>'+
    '<h2>'+d.name+'</h2><p>'+d.en+'</p></div></div>'+
    '<div class="detail-facts">'+facts+'</div>'+
    '<div class="detail-main">'+
      '<div class="detail-body">'+body+'</div>'+
      '<div class="detail-aside">'+
        '<div class="detail-quote"><span>'+d.quote+'</span></div>'+
        '<div class="detail-highlights"><h4>核心亮点</h4><ul>'+highlights+'</ul></div>'+
      '</div>'+
    '</div>'+
    '<div class="detail-video"><div class="dv-ph"><div class="play-ic">▷</div>相关影像 · 正在加载<br><small>主题短片即将呈现</small></div></div>'+
    detailWikiHtml(d.name)+
    buildDemo(d.demo)+
    '<div class="detail-nav"><button onclick="'+openFn+'('+prev+')">← '+names[prev]+'</button>'+
    '<button onclick="'+openFn+'('+next+')">'+names[next]+' →</button></div>';
  $("detailOverlay").classList.add("open");
  document.body.style.overflow="hidden";
  /* 详情内滚动进度 + 入场动画 */
  var box=$("detailBox"),bar=$("detailProgress");
  box.scrollTop=0;
  box.onscroll=function(){
    var max=box.scrollHeight-box.clientHeight;
    bar.style.width=(max>0?box.scrollTop/max*100:0)+"%";
  };
  var parts=box.querySelectorAll(".detail-fact,.detail-body h3,.detail-body p,.detail-aside>*,.detail-demo,.detail-video,.detail-wiki");
  for(var q=0;q<parts.length;q++){
    parts[q].style.opacity="0";parts[q].style.transform="translateY(18px)";
    parts[q].style.transition="opacity .6s ease "+Math.min(q*0.05,0.6)+"s,transform .6s ease "+Math.min(q*0.05,0.6)+"s";
  }
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    for(var w=0;w<parts.length;w++){parts[w].style.opacity="1";parts[w].style.transform="none";}
  });});
  mountDetailVideo(d.name);
}
var detailCrumbMap={
  openDetail:"技术成果",
  openElementDetail:"发展四柱",
  openTrendDetail:"行业趋势",
  openBusinessDetail:"核心业务"
};
/* ===== 视频位：每个详情页独立影片，按文件名自动探测加载 ===== */
var detailVideoMap={
  "企业云平台":"media/cloud-platform.mp4",
  "智能制造":"media/smart-manufacturing.mp4",
  "数据智能":"media/data-intelligence.mp4",
  "数字孪生":"media/digital-twin.mp4",
  "网络安全":"media/cybersecurity.mp4",
  "低代码平台":"media/lowcode-platform.mp4",
  "技术研发":"media/rd.mp4",
  "产品创新":"media/product-innovation.mp4",
  "人才团队":"media/team.mp4",
  "开放合作":"media/open-cooperation.mp4",
  "系统割裂，数据难流通":"media/trend-silo.mp4",
  "生产效率遇到瓶颈":"media/trend-efficiency.mp4",
  "技术与业务脱节":"media/trend-gap.mp4",
  "云底座建设":"media/business-cloud-foundation.mp4",
  "智能产线升级":"media/business-smart-line.mp4",
  "数据体系建设":"media/business-data-system.mp4",
  "数字孪生应用":"media/business-digital-twin.mp4"
};
function mountDetailVideo(name){
  var host=document.querySelector("#detailBox .detail-video");
  if(!host)return;
  var src=detailVideoMap[name];
  if(!src)return; /* 未配影片的详情保留占位 */
  var v=document.createElement("video");
  v.setAttribute("playsinline","");v.controls=true;v.preload="metadata";
  v.style.cssText="width:100%;height:100%;border-radius:14px;display:none;object-fit:cover;";
  host.appendChild(v);
  v.addEventListener("loadeddata",function(){v.style.display="block";var ph=host.querySelector(".dv-ph");if(ph)ph.style.display="none";});
  v.src=src;v.load();
}
function openDetail(i){renderDetail(figureData,i,figureNames,"openDetail");}
function openElementDetail(i){renderDetail(elementDetailData,i,elementNames,"openElementDetail");}
function openTrendDetail(i){renderDetail(trendDetailData,i,trendNames,"openTrendDetail");}
function openBusinessDetail(i){renderDetail(businessDetailData,i,businessNames,"openBusinessDetail");}
function closeDetail(){stopDemo();var ov=$("detailOverlay");if(ov)ov.classList.remove("open");document.body.style.overflow="";if(location.hash)history.replaceState(null,"",location.pathname+location.search);}
var _ov=$("detailOverlay");if(_ov)_ov.addEventListener("click",function(e){if(e.target===this)closeDetail();});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeDetail();});

/* 技术成果卡片图标 */
function miniArt(kind){
  if(kind==="orbit")return '<svg viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="48" ry="20" fill="none" stroke="#2f9bde" stroke-width="1.5" transform="rotate(-20 60 60)"/><circle cx="60" cy="60" r="9" fill="#4a7fc1"/><circle cx="104" cy="44" r="4" fill="#fff"/></svg>';
  if(kind==="grid"){var s='<svg viewBox="0 0 120 120">';for(var r=0;r<4;r++)for(var c=0;c<4;c++)s+='<rect x="'+(20+c*22)+'" y="'+(20+r*22)+'" width="14" height="14" rx="2" fill="rgba(47,155,222,'+(.3+((r+c)%3)*.25)+')"/>';return s+'</svg>';}
  if(kind==="star")return '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="8" fill="#fff"/><circle cx="60" cy="60" r="22" fill="none" stroke="#2f9bde" stroke-width="1.5"/><circle cx="60" cy="60" r="40" fill="none" stroke="rgba(115,135,205,.7)" stroke-width="1.5"/><circle cx="100" cy="60" r="4" fill="#4a7fc1"/></svg>';
  if(kind==="wave")return '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="8" fill="#fff"/><circle cx="60" cy="60" r="24" fill="none" stroke="#2f9bde" stroke-width="1.5"/><circle cx="60" cy="60" r="42" fill="none" stroke="rgba(115,135,205,.7)" stroke-width="1.5"/></svg>';
  return '<svg viewBox="0 0 120 120"><path d="M40 100 L55 24 L68 24 L52 100 Z" fill="rgba(47,155,222,.6)"/><path d="M66 100 L84 30 L94 34 L76 100 Z" fill="rgba(115,135,205,.55)"/></svg>';
}
(function renderFigures(){
  var grid=$("figureGrid");if(!grid)return;
  var html="";
  for(var i=0;i<figureData.length;i++){
    var d=figureData[i];
    html+='<div class="figure-card reveal delay-'+(i%3)+'" onclick="openDetail('+i+')">'+
      '<div class="ic"><img src="'+picFor(d.name)+'" alt="'+d.name+'" loading="lazy"></div>'+
      '<span class="tag">'+d.en+'</span><h3>'+d.name+'</h3>'+
      '<p>'+d.sections[0].p.slice(0,44)+'…</p>'+
      '<div class="more">查看详情 <span>→</span></div></div>';
  }
  grid.innerHTML=html;
  grid.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
})();

/* 选项卡 */
function elementVisual(el){
  var c=el.color;
  if(el.shape==="glow")return '<svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="80" fill="'+c+'" opacity=".18"/><circle cx="130" cy="130" r="52" fill="'+c+'" opacity=".38"/><circle cx="130" cy="130" r="22" fill="'+c+'"/></svg>';
  if(el.shape==="rings")return '<svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="34" fill="none" stroke="'+c+'" stroke-width="2"/><circle cx="130" cy="130" r="60" fill="none" stroke="'+c+'" stroke-width="2" opacity=".6"/><circle cx="130" cy="130" r="86" fill="none" stroke="'+c+'" stroke-width="2" opacity=".3"/><circle cx="130" cy="130" r="12" fill="'+c+'"/></svg>';
  if(el.shape==="swatch")return '<svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="84" fill="'+c+'" opacity=".7"/><circle cx="100" cy="105" r="50" fill="#2f9bde" opacity=".5"/><circle cx="165" cy="160" r="44" fill="#6a7fc0" opacity=".5"/></svg>';
  return '<svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="76" fill="none" stroke="'+c+'" stroke-width="2" opacity=".7"/><rect x="90" y="90" width="80" height="80" fill="'+c+'" opacity=".5" transform="rotate(20 130 130)"/><path d="M130 48 L162 110 L98 110 Z" fill="#2f9bde" opacity=".7"/></svg>';
}
(function renderElements(){
  var bar=$("tabsBar"),panels=$("tabPanels");if(!bar||!panels)return;
  var b="",p="";
  for(var i=0;i<elementData.length;i++){
    var e=elementData[i];
    b+='<button class="tab-btn'+(i===0?" active":"")+'" onclick="openTab('+i+')">'+e.name+'</button>';
    var li="";for(var k=0;k<e.list.length;k++)li+='<li>'+e.list[k]+'</li>';
    p+='<div class="tab-panel'+(i===0?" active":"")+'" data-i="'+i+'">'+
      '<div class="tab-visual">'+elementVisual(e)+'</div>'+
      '<div class="tab-copy"><h3>'+e.title+'</h3><p>'+e.desc+'</p><ul>'+li+'</ul>'+
      '<button class="element-detail-btn" onclick="openElementDetail('+i+')">深入探究「'+e.name+'」 <span>→</span></button></div></div>';
  }
  bar.innerHTML=b;panels.innerHTML=p;
})();
function openTab(i){
  document.querySelectorAll(".tab-btn").forEach(function(b,k){b.classList.toggle("active",k===i);});
  document.querySelectorAll(".tab-panel").forEach(function(p,k){p.classList.toggle("active",k===i);});
}

/* ==================== 数据看板 ==================== */
(function buildCharts(){
  if(!$("barChart")||!$("lineChart")||!$("dataStats"))return;
  var bars=[1.8,2.3,2.9,3.4,4.1,4.8],months=["19","20","21","22","23","24"],maxB=4.8,bh="";
  for(var i=0;i<bars.length;i++){
    var h=Math.round(bars[i]/maxB*168);
    bh+='<div class="bar-col"><div class="bar-val">'+bars[i]+'</div>'+
      '<div class="bar-wrap"><div class="bar" style="--h:'+h+'px"></div></div>'+
      '<div class="bar-label">'+months[i]+'年</div></div>';
  }
  $("barChart").innerHTML=bh;
  var vals=[86,142,215,318,420,560],vmax=600;
  var pts=[],svg='<defs><linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">'+
    '<stop offset="0%" stop-color="#2f9bde" stop-opacity=".45"/>'+
    '<stop offset="100%" stop-color="#6a7fc0" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2f9bde"/><stop offset="100%" stop-color="#7ba8d4"/></linearGradient></defs>';
  for(var g=0;g<4;g++){
    var gy=30+g*50;
    svg+='<line class="lc-grid" x1="40" y1="'+gy+'" x2="470" y2="'+gy+'"/>'+
      '<text class="lc-txt" x="8" y="'+(gy+4)+'">'+(vmax-g*150)+'</text>';
  }
  for(var k=0;k<vals.length;k++){
    var x=40+k*84,y=190-Math.round(vals[k]/vmax*160);pts.push([x,y]);
  }
  var linePath="M"+pts.map(function(p){return p[0]+","+p[1];}).join(" L");
  var areaPath=linePath+" L"+pts[pts.length-1][0]+",190 L"+pts[0][0]+",190 Z";
  svg+='<path class="lc-area" d="'+areaPath+'"/><path class="lc-line" id="lcLine" d="'+linePath+'"/>';
  for(var m=0;m<pts.length;m++){
    svg+='<circle class="lc-dot" cx="'+pts[m][0]+'" cy="'+pts[m][1]+'" r="5"/>'+
      '<text class="lc-txt" x="'+(pts[m][0]-14)+'" y="'+(pts[m][1]-12)+'">'+vals[m]+'</text>'+
      '<text class="lc-txt" x="'+(pts[m][0]-8)+'" y="212">'+months[m]+'年</text>';
  }
  $("lineChart").innerHTML='<svg viewBox="0 0 500 230" preserveAspectRatio="xMidYMid meet">'+svg+'</svg>';
  var line=$("lcLine");if(line)line.style.setProperty("--len",Math.ceil(line.getTotalLength())+"px");
  var stats=[[4.8,"亿","年研发投入",1],[560,"家","服务客户",0],[40,"+","发明专利",0],[99.9,"%","服务可用性",1]];
  var sh="";
  for(var n=0;n<stats.length;n++)sh+='<div class="stat-box"><b data-target="'+stats[n][0]+'" data-dec="'+stats[n][3]+'" data-unit="'+stats[n][1]+'">0'+stats[n][1]+'</b><span>'+stats[n][2]+'</span></div>';
  $("dataStats").innerHTML=sh;
  var cio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("play");cio.unobserve(e.target);}});
  },{threshold:.3});
  cio.observe($("barChart"));cio.observe($("lineChart"));
  /* 数字滚动计数 */
  var nio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      nio.unobserve(e.target);
      var bs=e.target.querySelectorAll("b[data-target]");
      Array.prototype.forEach.call(bs,function(b){
        var target=parseFloat(b.getAttribute("data-target")),dec=parseInt(b.getAttribute("data-dec"),10)||0,unit=b.getAttribute("data-unit")||"";
        var t0=performance.now(),dur=1500;
        (function step(now){
          var p=Math.min(1,(now-t0)/dur),ease=1-Math.pow(1-p,3);
          b.textContent=(target*ease).toFixed(dec)+unit;
          if(p<1)requestAnimationFrame(step);
        })(t0);
      });
    });
  },{threshold:.4});
  nio.observe($("dataStats"));
})();

/* ==================== 互动站：数字化体验 ==================== */
(function digitalLab(){
  if(!$("checkList"))return;
  var checks=[
    "已上云：核心业务跑在云平台",
    "数据打通：部门间数据可共享",
    "流程自动化：重复工作由系统完成",
    "数据看板：关键指标实时可见",
    "在线触达：客户服务端到端在线",
    "智能辅助：用 AI 支撑分析决策"
  ];
  var tips=[
    "打好地基：先从云迁移与数据标准化开始。",
    "稳步推进：优先打通一个核心业务闭环。",
    "初具规模：把数据看板用起来，让决策有据可依。",
    "融合阶段：推动跨部门协同，释放数据价值。",
    "深度应用：让智能能力进入日常业务流程。",
    "行业领先：可持续沉淀方法论并对外输出。"
  ];
  var list=$("checkList"),h="";
  for(var i=0;i<checks.length;i++)h+='<div class="check-item" onclick="toggleCheck(this,'+i+')"><i>✓</i><span>'+checks[i]+'</span></div>';
  list.innerHTML=h;
  window.toggleCheck=function(el){
    el.classList.toggle("on");
    var n=list.querySelectorAll(".check-item.on").length,score=Math.round(n/checks.length*100);
    $("scoreNum").textContent=score;$("scoreRing").style.setProperty("--p",score);
    var lv=score===0?"等待体检":score<35?"数字化起步":score<60?"稳步探索":score<85?"融合进阶":"行业领先";
    $("scoreLevel").textContent=lv;
    $("scoreTip").textContent=score===0?"勾选上方项目，马上生成结果":tips[Math.min(5,Math.floor(score/20))];
  };

  var scales=[["初创团队","small"],["成长企业","mid"],["集团企业","large"]];
  var needs=[["降本增效","cost"],["数据打通","data"],["业务创新","innovation"]];
  var chosen={scale:"",need:""};
  function btnHtml(arr,type){
    var s="";for(var i=0;i<arr.length;i++)s+='<div class="cfg-btn" onclick="pickCfg(\''+type+'\',\''+arr[i][1]+'\',this)">'+arr[i][0]+'</div>';
    return s;
  }
  $("scaleBtns").innerHTML=btnHtml(scales,"scale");
  $("needBtns").innerHTML=btnHtml(needs,"need");
  window.pickCfg=function(type,val,el){
    var box=$(type==="scale"?"scaleBtns":"needBtns");
    Array.prototype.forEach.call(box.children,function(c){c.classList.remove("on");});
    el.classList.add("on");chosen[type]=val;renderCfg();
  };
  var planLib={
    small:{cost:["轻量云基座","协同办公套件","自动化报表"],data:["轻量云基座","客户数据看板","统一数据台账"],innovation:["轻量云基座","低代码工作台","智能客服助手"]},
    mid:{cost:["容器化平台","流程自动化","成本分析看板"],data:["数据中台","跨系统接口","经营驾驶舱"],innovation:["创新实验室","数据智能平台","低代码应用工厂"]},
    large:{cost:["混合云架构","全局流程治理","集团成本中心"],data:["集团数据中台","主数据治理","多级驾驶舱"],innovation:["AI 能力中心","数字孪生平台","开放创新生态"]}
  };
  function renderCfg(){
    var box=$("cfgResult");
    if(!chosen.scale||!chosen.need){box.textContent="请先选择规模与核心诉求";return;}
    var sn=chosen.scale==="small"?"初创团队":chosen.scale==="mid"?"成长企业":"集团企业";
    var nn=chosen.need==="cost"?"降本增效":chosen.need==="data"?"数据打通":"业务创新";
    var list=planLib[chosen.scale][chosen.need],s="<b>"+sn+" · "+nn+"方案</b><br>";
    for(var i=0;i<list.length;i++)s+='<span class="tag">'+(i+1)+". "+list[i]+"</span>";
    box.innerHTML=s;
  }

  var steps=["数据已采集 · 正在汇聚业务日志","数据治理完成 · 质量校验通过","分析完成 · 发现增长机会","决策已下发 · 业务流程自动执行"];
  var running=false;
  window.runFlow=function(){
    if(running)return;running=true;
    var nodes=document.querySelectorAll(".flow-node");
    Array.prototype.forEach.call(nodes,function(n){n.classList.remove("on");});
    $("flowBar").style.width="0%";$("flowLog").textContent="引擎启动中…";
    var k=0,timer=setInterval(function(){
      nodes[k].classList.add("on");
      $("flowBar").style.width=((k+1)*25)+"%";
      $("flowLog").innerHTML="<b>STEP "+(k+1)+"/4</b> · "+steps[k];
      k++;
      if(k>=4){clearInterval(timer);setTimeout(function(){
        $("flowLog").innerHTML="<b>✓ 数据已闭环</b> · 从业务现场到决策执行只用了 1 秒";running=false;
      },700);}
    },600);
  };
})();

/* ==================== 百度百科导航 ==================== */
/* 概念 → 百度百科词条（用 encodeURIComponent 生成直达链接，新窗口打开） */
var baikeTerms={
  "云计算":"云计算","云平台":"云计算","智慧云端":"云计算","企业云平台":"云计算","云底座":"云计算",
  "智能制造":"智能制造","智能产线":"智能制造","数字孪生":"数字孪生","数据智能":"大数据",
  "大数据":"大数据","数据分析":"大数据","数据治理":"数据治理","网络安全":"网络安全",
  "低代码":"低代码开发平台","低代码平台":"低代码开发平台","数字化转型":"数字化转型",
  "人工智能":"人工智能","物联网":"物联网","工业互联网":"工业互联网","供应链":"供应链",
  "精细化治理":"精细化管理","组织协同":"协同办公","可视化":"数据可视化","数据可视化":"数据可视化",
  "算法":"算法","算力":"算力","边缘计算":"边缘计算","5G":"5G","传感器":"传感器",
  "自动化测试":"自动化测试","负载均衡":"负载均衡","容灾":"容灾","备份":"数据备份"
};
function baikeUrl(term){return "https://baike.baidu.com/item/"+encodeURIComponent(term);}
function baikeLink(term,cls){
  var real=baikeTerms[term]||term;
  return '<a class="'+(cls||"wiki-inline")+'" href="'+baikeUrl(real)+'" target="_blank" rel="noopener noreferrer" title="在百度百科查看「'+real+'」">'+term+'</a>';
}
/* 正文关键术语自动内联百科链接（每段只标注首个命中词，避免过密） */
function wikiDecorate(text){
  var keys=["数字孪生","智能制造","低代码平台","数据治理","数据可视化","云计算","大数据","网络安全","数字化转型","人工智能","工业互联网","物联网","算法","算力","传感器","容灾","负载均衡"];
  for(var i=0;i<keys.length;i++){
    var k=keys[i],idx=text.indexOf(k);
    if(idx>=0)return text.slice(0,idx)+baikeLink(k)+text.slice(idx+k.length);
  }
  return text;
}
/* 详情延伸阅读：按名称给出 2-3 个相关百科词条 */
function detailWikiHtml(name){
  var extra={
    "企业云平台":["云计算","负载均衡","容灾"],
    "智能制造":["智能制造","工业互联网","传感器"],
    "数据智能":["大数据","数据治理","数据可视化"],
    "数字孪生":["数字孪生","仿真","物联网"],
    "网络安全":["网络安全","身份验证","数据备份"],
    "低代码平台":["低代码开发平台","软件开发","拖拽"],
    "技术研发":["技术研发","技术创新","专利"],
    "产品创新":["产品创新","用户体验","设计思维"],
    "人才团队":["人才管理","团队协作","人力资源管理"],
    "开放合作":["战略合作","生态系统","开源"],
    "系统割裂，数据难流通":["数据孤岛","数据治理","系统集成"],
    "生产效率遇到瓶颈":["生产率","精益生产","智能制造"],
    "技术与业务脱节":["数字化转型","技术创新","商业模式"],
    "云底座建设":["云计算","云原生","负载均衡"],
    "智能产线升级":["智能制造","工业互联网","数字孪生"],
    "数据体系建设":["数据治理","大数据","数据仓库"],
    "数字孪生应用":["数字孪生","仿真","虚拟现实"]
  };
  var list=extra[name]||["数字化转型","云计算","大数据"];
  var h='<div class="detail-wiki"><h4>延伸阅读 · 百度百科</h4>';
  for(var i=0;i<list.length;i++)h+=baikeLink(list[i],"");
  return h+'</div>';
}
/* 知识站百科导航卡片 */
(function renderWikiPanel(){
  var panel=$("wikiPanel");if(!panel)return;
  var items=[
    ["云计算","弹性算力与按需服务的基础设施"],
    ["智能制造","数据驱动的现代化生产方式"],
    ["数字孪生","虚实映射的仿真与预测能力"],
    ["大数据","海量数据的治理与价值挖掘"],
    ["人工智能","让机器具备感知与决策能力"],
    ["物联网","万物互联的感知网络"],
    ["数字化转型","企业技术与业务的深度融合"],
    ["网络安全","守护企业数字资产的安全防线"],
    ["低代码开发平台","快速搭建业务应用的敏捷工具"],
    ["数据可视化","把复杂数据变成清晰洞察"],
    ["工业互联网","连接设备、产线与供应链的底座"],
    ["数据治理","让数据可信、可用、可管"]
  ];
  var html='<h3>百科导航 · 概念速查</h3><div class="wtip">点击词条，跳转百度百科深入了解（在新窗口打开）</div><div class="wiki-grid">';
  for(var i=0;i<items.length;i++){
    html+='<a class="wiki-link" href="'+baikeUrl(items[i][0])+'" target="_blank" rel="noopener noreferrer" title="'+items[i][1]+'">'+
      '<span class="wi">'+(i+1)+'</span><span>'+items[i][0]+'</span><span class="wa">百科 ↗</span></a>';
  }
  html+='</div>';
  panel.innerHTML=html;
})();

/* ==================== 表单 ==================== */
var wishForm=$("wishForm");
if(wishForm)wishForm.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("wishName").value.trim(),email=$("wishEmail").value.trim(),text=$("wishText").value.trim();
  var msg=$("wishMsg");
  if(!name){msg.textContent="请先写下你的称呼。";return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent="邮箱格式好像不太对，检查一下？";return;}
  if(!text){msg.textContent="还有想对未来的自己说的话没写呢。";return;}
  var field=$("wishColor").value;
  var item=document.createElement("div");item.className="wish-item";
  item.textContent="【"+field+"】"+name+"："+text;
  $("wishList").insertBefore(item,$("wishList").firstChild);
  msg.textContent="志向已经记下 ✦ 未来从这里启航";
  this.reset();
});
var quizForm=$("quizForm");
if(quizForm)quizForm.addEventListener("submit",function(e){
  e.preventDefault();
  var ans=["1","1","1","0"],score=0,answered=0;
  ["q1","q2","q3","q4"].forEach(function(q,i){
    var v=(document.querySelector('input[name="'+q+'"]:checked')||{}).value;
    if(v){answered++;if(v===ans[i])score++;}
  });
  var box=$("quizScore");box.style.display="block";
  if(answered<4){box.textContent="还有题目没作答，答完 4 题才能测出数字指数哦。";return;}
  var level=score===4?"数字化同行者 ✦":score===3?"充满好奇的探索者":score===2?"数字化入门观察者":"还需要多了解数字化哦";
  box.textContent="答对 "+score+" / 4 题 · 你的数字指数："+level;
});

/* ==================== 音乐（Web Audio 氛围电子：和弦铺底 + 延迟空间） ==================== */
var audioCtx=null,musicBus=null,masterGain=null,analyser=null,musicTimer=null,musicOn=false,BEAT=560;
var SCALE=[220,261.63,293.66,329.63,392,440,523.25,587.33];
var MELODY=[0,null,2,4,null,3,2,1,0,null,2,5,4,null,3,2,1,null,0,null];
var CHORDS=[[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[261.63,329.63,392]];
function initAudio(){
  if(audioCtx)return;
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  masterGain=audioCtx.createGain();masterGain.gain.value=.42;masterGain.connect(audioCtx.destination);
  analyser=audioCtx.createAnalyser();analyser.fftSize=64;masterGain.connect(analyser);
  var filter=audioCtx.createBiquadFilter();filter.type="lowpass";filter.frequency.value=2600;filter.Q.value=.6;
  filter.connect(masterGain);
  var delay=audioCtx.createDelay(1);delay.delayTime.value=.32;
  var feedback=audioCtx.createGain();feedback.gain.value=.28;
  var wet=audioCtx.createGain();wet.gain.value=.24;
  delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(masterGain);
  musicBus=audioCtx.createGain();musicBus.gain.value=1;
  musicBus.connect(filter);musicBus.connect(delay);
}
function voice(freq,when,dur,vol,type,attack){
  var o=audioCtx.createOscillator(),g=audioCtx.createGain();
  o.type=type||"sine";o.frequency.value=freq;
  var a=attack||.03;
  g.gain.setValueAtTime(.0001,when);
  g.gain.exponentialRampToValueAtTime(vol,when+a);
  g.gain.exponentialRampToValueAtTime(.0001,when+dur);
  o.connect(g);g.connect(musicBus);o.start(when);o.stop(when+dur+.06);
}
function scheduleMusic(){
  if(!audioCtx)return;
  clearInterval(musicTimer);
  var step=0;
  musicTimer=setInterval(function(){
    if(!musicOn||!audioCtx)return;
    var now=audioCtx.currentTime+.06,beat=BEAT/1000;
    var n=MELODY[step%MELODY.length];
    if(n!==null){
      voice(SCALE[n],now,beat*1.9,.075,"triangle",.06);
      voice(SCALE[n]*2,now,beat*1.2,.018,"sine",.12);
    }
    if(step%4===0){
      var ch=CHORDS[Math.floor(step/4)%CHORDS.length];
      for(var i=0;i<ch.length;i++){
        voice(ch[i],now,beat*4.8,.026,"sine",.55);
        voice(ch[i]*1.003,now,beat*4.8,.018,"sine",.6);
      }
      voice(ch[0]/2,now,beat*4.4,.055,"sine",.7);
    }
    if(step%8===6)voice(SCALE[1]*2,now,beat*.9,.028,"sine",.08);
    step++;
  },BEAT);
}
function setTxt(id,t){var e=$(id);if(e)e.textContent=t;}
function toggleMusic(){
  initAudio();
  if(audioCtx.state==="suspended")audioCtx.resume();
  musicOn=!musicOn;
  setTxt("musicMini",musicOn?"♫ 暂停":"♫ 播放");
  setTxt("heroMusicTxt",musicOn?"♫ 暂停音乐":"♫ 聆听创新之声");
  setTxt("playBtn",musicOn?"❚❚":"▶");
  setTxt("audioState",musicOn?"正在播放 · 数智序曲":"点击播放，让科技发出声音");
  if(musicOn){musicBus.gain.cancelScheduledValues(audioCtx.currentTime);musicBus.gain.setValueAtTime(1,audioCtx.currentTime);scheduleMusic();}
  else{musicBus.gain.setTargetAtTime(.0001,audioCtx.currentTime,.08);clearInterval(musicTimer);}
}
/* 频谱可视化 */
(function visualizer(){
  var box=$("visualizer");if(!box)return;
  var bars=[];
  for(var i=0;i<32;i++){var s=document.createElement("span");box.appendChild(s);bars.push(s);}
  (function draw(){
    if(analyser&&musicOn){
      var arr=new Uint8Array(analyser.frequencyBinCount);analyser.getByteFrequencyData(arr);
      for(var i=0;i<bars.length;i++)bars[i].style.height=Math.max(6,(arr[i]||0)/255*84)+"px";
    }else{
      for(var j=0;j<bars.length;j++)bars[j].style.height=(6+Math.abs(Math.sin(Date.now()/500+j))*8)+"px";
    }
    requestAnimationFrame(draw);
  })();
})();

/* ==================== AI 小助手（关键词匹配） ==================== */
var aiKnowledge=[
  {keys:["你好","hi","hello","嗨","在吗"],a:"你好呀！我是数智小助手 ✦ 我可以介绍技术成果、数字化方案、公司数据，也可以帮你跳转到任意板块。有什么想知道的？"},
  {keys:["技术","成果","产品","有哪些","业务"],a:"我们有六大核心技术成果：<b>企业云平台、智能制造、数据智能、数字孪生、网络安全、低代码平台</b>。每一项都有详情页和动画演示，点开「技术成果」板块就能看到。",tags:["企业云平台","智能制造","数据智能","数字孪生","网络安全","低代码平台"]},
  {keys:["云","平台","上云","云计算","部署"],a:"<b>企业云平台</b>是统一的技术底座，把计算、存储、网络与安全整合为一体，弹性扩容、容灾备份、稳定可观测，让企业把精力放回业务创新。",tags:["查看详情","解决方案"]},
  {keys:["智能制造","工厂","产线","生产","车间"],a:"<b>智能制造</b>通过传感器与工业网络实时采集设备状态，让排产、质检、维护由数据驱动；数字孪生还能提前仿真，把事后补救变成事前预防。",tags:["数字孪生","查看详情"]},
  {keys:["数据","分析","看板","智能","决策","报表"],a:"<b>数据智能</b>先做数据治理——统一标准、清洗质量、打通孤岛，再通过可视化看板与智能分析，让管理者依据实时准确的数据做决策，而不是凭感觉。",tags:["数据看板块","数据看板","查看详情"]},
  {keys:["孪生","仿真","虚拟","数字孪生"],a:"<b>数字孪生</b>为设备、产线甚至园区建立高保真虚拟模型，实时同步真实状态。可以先在虚拟里仿真优化、预测维护，大幅降低真实世界的试错成本。",tags:["查看详情","智能制造"]},
  {keys:["安全","网络安全","防护","加密"],a:"<b>网络安全</b>为企业构建从边界到数据的纵深防护体系，让数字化转型安全可靠、合规可控，是创新得以放心开展的前提。",tags:["查看详情"]},
  {keys:["低代码","开发","积木","搭建"],a:"<b>低代码平台</b>让业务人员也能通过可视化组件快速搭建应用，把想法变成工具的速度大幅提升，人人都可以参与创新。",tags:["查看详情","数字化方案"]},
  {keys:["数据看板","统计","多少","规模","研发","客户","投入"],a:"截至最新数据：年研发投入 <b>4.8 亿元</b>、服务客户 <b>560 家</b>、发明专利 <b>40+</b>、服务可用性 <b>99.9%</b>。研发投入从 1.8 亿持续增长，客户规模六年增长六倍多。",tags:["数据看板","查看详情"]},
  {keys:["方案","解决方案","咨询","落地","服务","合作"],a:"我们提供从咨询规划到落地实施的一体化方案。<b>数字化互动站</b>里的「方案配置器」可以按你的企业规模和核心诉求，自动生成推荐方案组合，去试试吧！",tags:["数字化方案","互动站"]},
  {keys:["参与","加入","联系","报名","承诺","怎么帮","我能做"],a:"欢迎参与！你可以到<b>数字知识站</b>写下数字化志向，也可以参加公益知识小测，还能在互动站为企业做一次数字体检。每一份关注都是创新的起点。",tags:["数字知识站","数字化互动站"]},
  {keys:["发展","历程","成立","成长","几条"],a:"从初创团队到行业深耕，我们经历了技术研发、产品创新、人才团队、开放合作四个阶段。每一步都以真实业务需求为出发点。",tags:["发展历程","发展四柱"]},
  {keys:["音乐","声音","旋律","播放"],a:"页面右上角可以播放由浏览器实时合成的「数智序曲 · 静谧电流」，无需音频文件，点一下就能听到科技感的旋律～",tags:[]},
  {keys:["视频","影像","影片"],a:"影音长廊有一段云基座主题短片；技术成果、发展四柱、行业趋势、核心业务共 17 个详情页也各自配有独立的主题短片（放在 <b>media/</b> 文件夹），点击对应卡片就能看到，每段都不重复。",tags:[]},
  {keys:["主题","关于","介绍","什么","是谁","简称"],a:"我们是<b>数智科技 · 数字创新门户</b>，聚焦数字企业信息化，围绕科创企业官网、智能技术成果展示与企业创新宣传，展示数字化转型的真实能力。",tags:["企业名片","技术成果"]},
  {keys:["公益","山区","儿童","梦想"],a:"「数智科技 · 数字创新门户」专注数字企业信息化领域，聚焦云平台、智能制造、数据智能与数字孪生，暂未设置公益板块。",tags:[]}
];
var aiQuick=["你们有哪些技术？","带我看行业趋势","打开云平台详情","做数字体检","播放音乐","看看公司数据"];
/* 可执行动作：让小助手不只是回答，而是真的带用户操作 */
var aiActions=[
  {keys:["带我看行业趋势","看行业趋势","去行业趋势","行业趋势","趋势"],run:function(){if(!goSection("background")){location.href="trends.html#trend0";}else{openTrendDetail(0);}},done:"已滚动到「行业趋势」并为你打开第一张详情面板。"},
  {keys:["看核心业务","核心业务","业务详情","解决方案"],run:function(){if(!goSection("fields")){location.href="solutions.html#biz0";}else{openBusinessDetail(0);}},done:"已打开云底座建设详情。"},
  {keys:["打开云平台详情","云平台详情","看云平台"],run:function(){if(!goSection("atlas")){location.href="solutions.html#tech0";}else{openDetail(0);}},done:"已打开「企业云平台」详情页，动画演示可以用按钮控制哦。"},
  {keys:["数字孪生是什么","看数字孪生","数字孪生详情"],run:function(){if(!goSection("atlas")){location.href="solutions.html#tech3";}else{openDetail(3);}},done:"已打开「数字孪生」详情页，右侧是可交互的数字镜像演示。"},
  {keys:["打开技术详情","看技术详情","看看技术成果"],run:function(){if(!goSection("atlas")){location.href="solutions.html#tech1";}else{openDetail(1);}},done:"已打开技术成果详情，试试点击动画里的节点！"},
  {keys:["看看公司数据","数据看板","看数据","公司数据"],run:function(){if(!goSection("data")){location.href="innovation.html#data";}},done:"已带你到「数据看板」，图表会在进入视口时自动生长。"},
  {keys:["做数字体检","数字体检","体检","测一测"],run:function(){if(!goSection("lab")){location.href="interaction.html#lab";}},done:"已到「数字化互动站」，勾选左侧项目就能实时生成体检评分。"},
  {keys:["互动站","方案配置器","数据流转沙盘"],run:function(){if(!goSection("lab")){location.href="interaction.html#lab";}},done:"互动站就在眼前，三个模块都可以直接操作。"},
  {keys:["播放音乐","暂停音乐","切换音乐","放点音乐"],run:function(){toggleMusic();},done:"已为你切换页面背景音乐播放状态。"},
  {keys:["知识站","写下志向","数字知识站"],run:function(){if(!goSection("knowledge")){location.href="interaction.html#knowledge";}},done:"已到「数字知识站」，可以留下你的数字化志向或做小测。"},
  {keys:["影音长廊","看视频","视频位","影音"],run:function(){if(!goSection("media")){location.href="media.html#media";}},done:"已到「影音长廊」，可以播放主题短片，各详情页也配有独立的主题短片。"},
  {keys:["回到首页","回到顶部","去首页"],run:function(){if(document.body.classList.contains("page-home")){window.scrollTo({top:0,behavior:"smooth"});}else{location.href="index.html";}},done:"已回到首页。"},
  {keys:["看发展历程","发展历程"],run:function(){if(!goSection("footprint")){location.href="about.html#footprint";}},done:"已到「发展历程」。"},
  {keys:["发展四柱","四柱"],run:function(){if(!goSection("pillars")){location.href="innovation.html#pillars";}},done:"已到「发展四柱」，可以切换标签查看四根支柱。"}
];
function goSection(id){
  var el=document.getElementById(id);if(!el)return false;
  window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-90,behavior:"smooth"});return true;
}
function matchAction(q){
  var lower=q.toLowerCase(),hit=null,best=0;
  for(var i=0;i<aiActions.length;i++)for(var j=0;j<aiActions[i].keys.length;j++){
    var key=aiActions[i].keys[j];
    if(lower.indexOf(key.toLowerCase())>=0&&key.length>best){best=key.length;hit=aiActions[i];}
  }
  return hit;
}
function robotReact(cls,ms){
  var fab=$("aiFab"),av=$("aiAvatar");
  if(fab)fab.classList.add(cls);if(av)av.classList.add(cls);
  setTimeout(function(){if(fab)fab.classList.remove(cls);if(av)av.classList.remove(cls);},ms||900);
}
var aiOpen=false;
function toggleAI(){
  aiOpen=!aiOpen;
  $("aiPanel").classList.toggle("open",aiOpen);
  var dock=document.querySelector(".ai-dock");if(dock)dock.classList.toggle("open",aiOpen);
  if(aiOpen){robotReact("happy",900);setTimeout(function(){$("aiInput").focus();},250);}
}
function randomAsk(){
  var pool=aiQuick.concat(["带我看行业趋势","播放音乐","打开数字孪生详情","回到首页"]);
  sendQuick(pool[Math.floor(Math.random()*pool.length)]);
}
function aiScroll(){var m=$("aiMsgs");m.scrollTop=m.scrollHeight;}
function pushMsg(cls,html){
  var d=document.createElement("div");d.className="ai-msg "+cls;d.innerHTML=html;
  $("aiMsgs").appendChild(d);aiScroll();return d;
}
function sendQuick(q){$("aiInput").value=q;askAI();}
function askAI(){
  var q=$("aiInput").value.trim();if(!q)return;
  $("aiInput").value="";pushMsg("user",q.replace(/</g,"&lt;"));
  robotReact("talking",1000);
  var typing=pushMsg("bot",'<span class="ai-typing"><i></i><i></i><i></i></span>');
  setTimeout(function(){
    var lower=q.toLowerCase(),hit=null,best=0;
    for(var i=0;i<aiKnowledge.length;i++){
      var k=aiKnowledge[i],score=0;
      for(var j=0;j<k.keys.length;j++)if(lower.indexOf(k.keys[j].toLowerCase())>=0)score+=k.keys[j].length;
      if(score>best){best=score;hit=k;}
    }
    var act=matchAction(q);
    var html=hit?hit.a:"这个问题我还在学习中～ 你可以让我<b>带你去看板块、打开详情、播放音乐</b>，或者问我技术成果、数据看板、数字孪生等关键词 ✦";
    var tags=hit&&hit.tags?hit.tags.slice():[];
    if(act){tags.unshift("立即执行");tags.push("看看公司数据");}
    if(!tags.length)tags=["技术成果","怎么参与合作"];
    var tagHtml='<div class="ai-tags">';
    for(var t=0;t<tags.length;t++){
      var isRun=tags[t]==="立即执行";
      tagHtml+='<span onclick="sendQuick('+JSON.stringify(isRun?q:tags[t])+')">'+(isRun?"⚡ "+tags[t]:tags[t])+'</span>';
    }
    tagHtml+='</div>';
    typing.innerHTML="<b>数智小助手</b>"+html+tagHtml;
    aiScroll();robotReact("happy",900);
    if(act)setTimeout(function(){act.run();pushMsg("bot","<b>操作完成</b>"+act.done);},760);
  },550);
}
/* Q版机器人形象（内嵌 SVG，无需图片文件） */
function robotSVG(){
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">'+
    '<defs><linearGradient id="rbBody" x1="0" y1="0" x2="1" y2="1">'+
      '<stop offset="0" stop-color="#a8c8ff"/><stop offset="1" stop-color="#6a7fc0"/></linearGradient>'+
      '<linearGradient id="rbFace" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0" stop-color="#122552"/><stop offset="1" stop-color="#0a1436"/></linearGradient>'+
      '<filter id="rbGlow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+
    '<g class="rb-float">'+
      /* 天线 */
      '<line x1="50" y1="26" x2="50" y2="12" stroke="#a8c8ff" stroke-width="3" stroke-linecap="round"/>'+
      '<g class="rb-ant"><circle cx="50" cy="10" r="6" fill="#4a7fc1" filter="url(#rbGlow)"/><circle cx="50" cy="10" r="2.5" fill="#fff"/></g>'+
      /* 耳朵 */
      '<rect x="10" y="42" width="12" height="22" rx="6" fill="#2f6fb8"/>'+
      '<rect x="78" y="42" width="12" height="22" rx="6" fill="#2f6fb8"/>'+
      '<circle cx="16" cy="53" r="3" fill="#dce8f5"/><circle cx="84" cy="53" r="3" fill="#dce8f5"/>'+
      /* 头部外壳 */
      '<rect x="18" y="22" width="64" height="62" rx="24" fill="url(#rbBody)" stroke="#dce8f5" stroke-width="1.5"/>'+
      /* 面屏 */
      '<rect x="25" y="30" width="50" height="44" rx="18" fill="url(#rbFace)"/>'+
      /* 眼睛 */
      '<g class="rb-eye"><ellipse cx="39" cy="48" rx="6.5" ry="8.5" fill="#2f9bde" filter="url(#rbGlow)"/>'+
      '<ellipse cx="61" cy="48" rx="6.5" ry="8.5" fill="#2f9bde" filter="url(#rbGlow)"/></g>'+
      '<circle cx="41" cy="45" r="2" fill="#fff"/><circle cx="63" cy="45" r="2" fill="#fff"/>'+
      /* 腮红 */
      '<ellipse class="rb-cheek" cx="31" cy="60" rx="4" ry="2.4" fill="#7ba8d4"/>'+
      '<ellipse class="rb-cheek" cx="69" cy="60" rx="4" ry="2.4" fill="#7ba8d4"/>'+
      /* 嘴巴 */
      '<path d="M44 62 Q50 68 56 62" stroke="#4a7fc1" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
      /* 颈部与底座 */
      '<rect x="44" y="84" width="12" height="8" fill="#2f6fb8"/>'+
      '<rect x="36" y="90" width="28" height="7" rx="3.5" fill="#6a7fc0"/>'+
    '</g></svg>';
}
(function initAI(){
  if(!$("fabRobot")||!$("aiAvatar")||!$("aiQuick"))return;
  var robot=robotSVG();
  $("fabRobot").innerHTML=robot;
  $("aiAvatar").innerHTML=robot;
  var q="";for(var i=0;i<aiQuick.length;i++)q+='<button onclick="sendQuick('+JSON.stringify(aiQuick[i])+')">'+aiQuick[i]+'</button>';
  $("aiQuick").innerHTML=q;
})();

/* ==================== 方舟式活动页技术：锐角面板 + HUD 实时读数 ==================== */
(function arkUI(){
  var sel=".intro-card,.plat-banner,.reality-stat,.stat-box,.solution-wrap,.footprint-wrap,"+
          ".data-card,.lab-box,.wish-form,.quiz-form,.audio-card,.video-card,.figure-card,.tab-panel,.reality-card";
  function apply(){
    var nodes=document.querySelectorAll(sel);
    for(var i=0;i<nodes.length;i++)nodes[i].classList.add("ark-surface");
  }
  apply();
  if(window.MutationObserver){new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});}
  var clock=$("hudClock"),start=Date.now();
  setInterval(function(){
    if(!clock)return;
    var s=Math.floor((Date.now()-start)/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;
    function p(v){return ("0"+v).slice(-2);}
    clock.textContent="SYS "+p(h)+":"+p(m)+":"+p(ss);
  },1000);
  addEventListener("scroll",function(){
    var f=$("hudFrame");
    if(f)f.style.transform="translateY("+Math.min(18,window.scrollY*.012)+"px)";
  },{passive:true});
})();

/* ==================== 视频占位：按候选文件名自动探测加载 ==================== */
(function initVideo(){
  var v=$("techVideo"),ph=$("vidPh");
  if(!v)return;
  v.addEventListener("loadeddata",function(){v.style.display="block";if(ph)ph.style.display="none";});
  var candidates=["media/hero.mp4"];
  var i=0;
  v.addEventListener("error",function(){if(++i<candidates.length){v.src=candidates[i];v.load();}});
  v.src=candidates[0];v.load();
})();
/* ==================== 预约咨询表单（输入框 + 单选 + 多选 + 提交） ==================== */
(function initConsult(){
  var f=$("consultForm");if(!f)return;
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var name=$("cfName").value.trim(),phone=$("cfPhone").value.trim(),company=$("cfCompany").value.trim(),note=$("cfNote").value.trim();
    var msg=$("consultMsg");
    if(!name){msg.textContent="请先填写您的称呼。";return;}
    if(!/^1[3-9]\d{9}$/.test(phone)){msg.textContent="请填写正确的 11 位手机号码。";return;}
    var scale=document.querySelector('input[name="cfScale"]:checked');
    if(!scale){msg.textContent="请选择企业规模（单选）。";return;}
    var needs=[],boxes=document.querySelectorAll('input[name="cfNeed"]:checked');
    for(var i=0;i<boxes.length;i++)needs.push(boxes[i].value);
    if(!needs.length){msg.textContent="请至少勾选一项感兴趣的业务方向（多选）。";return;}
    msg.textContent="提交成功 ✦ 已收到「"+name+"」（"+company+(company?"":"未填写公司")+"）的咨询，顾问将在 1 个工作日内与您联系。";
    f.reset();
  });
})();

/* ==================== 二级页面深链：/?hash 自动打开对应详情 ==================== */
(function hashRouter(){
  var h=(location.hash||"").replace("#","");
  var m=h.match(/^(biz|tech|trend|pillar)(\d+)$/);
  if(!m)return;
  setTimeout(function(){
    var i=parseInt(m[2],10);
    if(m[1]==="biz"&&typeof openBusinessDetail==="function")openBusinessDetail(i);
    else if(m[1]==="tech"&&typeof openDetail==="function")openDetail(i);
    else if(m[1]==="trend"&&typeof openTrendDetail==="function")openTrendDetail(i);
    else if(m[1]==="pillar"&&typeof openElementDetail==="function")openElementDetail(i);
    else return;
    if(history.replaceState)history.replaceState(null,"",location.pathname+location.search);
  },450);
})();

/* ==================== 返回顶部按钮 ==================== */
(function toTop(){
  var btn=$("toTop");if(!btn)return;
  function upd(){btn.classList.toggle("show",window.scrollY>420);}
  addEventListener("scroll",upd,{passive:true});upd();
  btn.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
})();
