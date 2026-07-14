const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const imagePath = (name) => `assets/images/${name}`;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const projects = [
  {id:'activity-overview',category:'活动策划',title:'活动策划及设计',description:'围绕站酷内容生态策划并执行线上活动、四季插画与创作打卡，完成主题设定、视觉物料、传播内容与运营协同。',role:'策划 / 视觉 / 运营',period:'2021—2022',result:'系列活动阅读量 16万+',cover:'page-06.webp',images:['page-06.webp','page-07.webp','page-08.webp','page-09.webp','page-10.webp','page-11.webp']},
  {id:'seasons',category:'活动策划',title:'四季插画活动',description:'以春、夏、秋、冬为内容线索，构建连续的插画征集活动与季节主题视觉。',role:'策划 / 文案 / 视觉',period:'2022',result:'四季连续运营',cover:'page-08.webp',images:['page-08.webp','page-09.webp']},
  {id:'challenge',category:'活动策划',title:'创作打卡系列',description:'通过阶段任务、奖励机制与作品展示，组织速写、插画和百图挑战等长期活动。',role:'活动机制 / 视觉 / 运营',period:'2021—2022',result:'多主题连续打卡',cover:'page-11.webp',images:['page-10.webp','page-11.webp']},
  {id:'mirror',category:'数字艺术展',title:'“语·镜”AI与它的人类助手',description:'围绕AI图像生成与人类想象的关系，完成线上数字艺术展策划、视觉系统和页面叙事。',role:'共创策划 / 主视觉 / 展陈页面',period:'2022',result:'线上展览',cover:'page-15.webp',images:['page-14.webp','page-15.webp']},
  {id:'ailab',category:'线上展览',title:'AI创作实验室',description:'以流动色彩建立AI创作主题的识别系统，呈现展览介绍、生成作品与线上参观体验。',role:'策划 / 视觉 / 页面',period:'2022—2023',result:'线上展览阅读量 5万+',cover:'page-17.webp',images:['page-16.webp','page-17.webp']},
  {id:'timeless',category:'线下展览',title:'历久弥新',description:'张文新油画作品展的传播物料、项目内容与现场记录，呈现作品的历史脉络。',role:'展览传播 / 物料 / 现场',period:'2020',result:'266件作品展示',cover:'page-18.webp',images:['page-18.webp','page-19.webp']},
  {id:'image',category:'展览视觉',title:'得境取象',description:'第二届东亿中国油画作品展，以强对比文字与色彩粉尘建立青年艺术展览主视觉。',role:'主视觉 / 物料 / 展览现场',period:'2019—2020',result:'线上线下传播',cover:'page-20.webp',images:['page-20.webp','page-21.webp']},
  {id:'dali',category:'联合共创',title:'达利经典形象再绘',description:'围绕经典艺术形象展开线上活动与线下展览共创，连接平台、机构与创作者。',role:'内容策划 / 视觉 / 共创运营',period:'2021—2022',result:'共创项目阅读量 8万+',cover:'page-22.webp',images:['page-22.webp','page-23.webp']},
  {id:'posters',category:'海报设计',title:'主题海报合集',description:'涵盖节气、节日、文化活动与展览主题，探索字体、色彩和图像之间的节奏。',role:'视觉设计',period:'2019—2024',result:'系列海报',cover:'page-24.webp',images:['page-24.webp','page-25.webp','page-26.webp']},
  {id:'yunji',category:'数字产品',title:'云鉴美术馆小程序',description:'将元宇宙线上美术馆概念转化为登录、导览、展厅与作品卡片等核心界面。',role:'概念 / UI / 场景设计',period:'2023',result:'微信小程序原型',cover:'page-29.webp',images:['page-28.webp','page-29.webp']},
  {id:'xingyu',category:'品牌视觉',title:'星渝艺展 LOGO',description:'以波纹与展览空间为视觉意象，完成标志、名片、终端界面和物料应用。',role:'标志 / VI / 应用',period:'2023',result:'品牌视觉系统',cover:'page-30.webp',images:['page-30.webp']},
  {id:'softfree',category:'品牌视觉',title:'自由舒适 VIS',description:'以绿色、云朵图形和线性曲面构建轻松、自然的视觉识别与应用系统。',role:'品牌概念 / VIS / 延展',period:'本科阶段',result:'完整VIS手册',cover:'page-31.webp',images:['page-31.webp']}
];

const archiveCategoryMap = {
  'activity-overview':'activity', 'seasons':'activity', 'challenge':'activity',
  'mirror':'exhibition', 'ailab':'exhibition', 'timeless':'exhibition', 'image':'exhibition', 'dali':'exhibition',
  'posters':'poster',
  'yunji':'brand', 'xingyu':'brand', 'softfree':'brand'
};

const chapters = {
  activity:{back:'page-06.webp',front:'page-11.webp',altBack:'活动策划作品拼图',altFront:'创作打卡系列页面',label:'ACTIVITY DESIGN',caption:'以主题内容、视觉系统与参与机制形成连续传播。'},
  exhibition:{back:'page-12.webp',front:'page-17.webp',altBack:'展览项目视觉合集',altFront:'AI创作实验室线上展',label:'EXHIBITION COMMUNICATION',caption:'从展览主题、主视觉到线上页面与线下现场，形成完整叙事。'},
  poster:{back:'page-24.webp',front:'page-25.webp',altBack:'主题海报合集',altFront:'节气与文化海报',label:'POSTER DESIGN',caption:'通过字体、图像、色彩和留白建立不同主题的视觉节奏。'},
  brand:{back:'page-30.webp',front:'page-31.webp',altBack:'星渝艺展品牌视觉',altFront:'自由舒适视觉识别',label:'BRAND SYSTEM',caption:'从标志概念出发，延展至界面、印刷品、空间及衍生应用。'}
};

$('#year').textContent = new Date().getFullYear();

const openingSequence = $('.opening-sequence') || $('.opening');
if(openingSequence && !reducedMotion){
  document.body.classList.add('is-opening');
  const finishOpening = () => {
    if(openingSequence.classList.contains('is-hidden')) return;
    openingSequence.classList.add('is-hidden');
    document.body.classList.remove('is-opening');
    setTimeout(() => openingSequence.remove(), 850);
  };
  setTimeout(finishOpening, 2850);
  ($('.opening-sequence__skip') || $('.opening-skip'))?.addEventListener('click', finishOpening);
} else if(openingSequence){
  openingSequence.remove();
  document.body.classList.remove('is-opening');
}

// Header, scroll progress, kinetic title and timeline progress.
const header = $('.site-header');
const progressBar = $('.page-progress span');
const kineticItems = $$('.kinetic-title [data-speed]');
const timeline = $('#timeline');
let scrollTick = false;
function updateScrollEffects(){
  const y = window.scrollY;
  const max = Math.max(1,document.documentElement.scrollHeight-innerHeight);
  header.classList.toggle('is-scrolled',y>18);
  progressBar.style.transform=`scaleX(${Math.min(1,y/max)})`;
  if(!reducedMotion){
    kineticItems.forEach(el=>el.style.transform=`translate3d(${y*Number(el.dataset.speed)}px,0,0)`);
    const stripes=$('.hero-stripes');
    if(stripes && $('.hero-content')) stripes.style.transform=`translate3d(${-Math.min(y*.07,80)}px,${Math.min(y*.025,25)}px,0) skewX(-2deg)`;
  }
  if(timeline){
    const rect=timeline.getBoundingClientRect();
    const visible=Math.min(1,Math.max(0,(innerHeight*.72-rect.top)/(rect.height*.88)));
    timeline.style.setProperty('--timeline-progress',`${visible*100}%`);
  }
  scrollTick=false;
}
addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateScrollEffects);scrollTick=true;}},{passive:true});
updateScrollEffects();

// Mobile menu.
const menuToggle=$('.menu-toggle');
const nav=$('.site-nav');
if(menuToggle && nav){
  menuToggle.addEventListener('click',()=>{
    const open=!nav.classList.contains('is-open');
    nav.classList.toggle('is-open',open);
    menuToggle.classList.toggle('is-open',open);
    menuToggle.setAttribute('aria-expanded',String(open));
  });
  $$('.site-nav a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('is-open');menuToggle.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');
  }));
}

// Reveal and title word animation.
$$('.split-title').forEach(title=>{
  const words=title.textContent.trim().split('');
  title.innerHTML=words.map((word,i)=>`<span class="word" style="transition-delay:${Math.min(i*22,700)}ms">${word===' '?'&nbsp;':word}</span>`).join('');
});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  }
}),{threshold:.12,rootMargin:'0px 0px -40px'});
$$('.reveal,.split-title').forEach(el=>revealObserver.observe(el));

// Animated counters.
const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target,target=Number(el.dataset.count);const start=performance.now();
  function frame(now){
    const t=Math.min(1,(now-start)/1100);const eased=1-Math.pow(1-t,3);
    el.textContent=Math.round(target*eased);
    if(t<1)requestAnimationFrame(frame);
  }
  if(reducedMotion)el.textContent=target;else requestAnimationFrame(frame);
  counterObserver.unobserve(el);
}),{threshold:.6});
$$('[data-count]').forEach(el=>counterObserver.observe(el));

// Fine pointer cursor, magnetic elements and hero parallax.
if(matchMedia('(pointer:fine)').matches&&!reducedMotion){
  document.body.classList.add('has-fine-pointer');
  const cursor=$('.cursor');
  addEventListener('pointermove',e=>{cursor.style.left=`${e.clientX}px`;cursor.style.top=`${e.clientY}px`;});
  const hoverables=()=>$$('a,button,.rail-card,.archive-card,.legacy-project-card');
  const bindCursor=()=>hoverables().forEach(el=>{
    if(el.dataset.cursorBound)return;el.dataset.cursorBound='1';
    el.addEventListener('pointerenter',()=>cursor.classList.add(el.matches('.rail-card,.archive-card,.legacy-project-card')?'is-view':'is-link'));
    el.addEventListener('pointerleave',()=>cursor.classList.remove('is-view','is-link'));
  });
  window.bindCursor=bindCursor;bindCursor();
  $$('.magnetic').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.18;const y=(e.clientY-r.top-r.height/2)*.18;el.style.transform=`translate(${x}px,${y}px)`;});
    el.addEventListener('pointerleave',()=>el.style.transform='');
  });
  const stage=$('.hero');
  stage?.addEventListener('pointermove',e=>{
    const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    $$('.float-card').forEach(card=>{const d=Number(card.dataset.depth);card.style.translate=`${x*d}px ${y*d}px`;});
  });
}

// Selected projects retained from the first file: horizontal drag / wheel / arrows / click.
const rail=$('.legacy-project-rail');
const railProgress=$('.legacy-progress i');
let railDrag={active:false,moved:false,startX:0,startScroll:0,card:null,pointerId:null};
function updateLegacyRail(){
  if(!rail||!railProgress)return;
  const max=Math.max(1,rail.scrollWidth-rail.clientWidth);
  railProgress.style.transform=`translateX(${(rail.scrollLeft/max)*900}%)`;
}
if(rail){
  rail.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    railDrag={active:true,moved:false,startX:e.clientX,startScroll:rail.scrollLeft,card:e.target.closest('.legacy-project-card'),pointerId:e.pointerId};
    rail.setPointerCapture?.(e.pointerId);
  });
  rail.addEventListener('pointermove',e=>{
    if(!railDrag.active)return;
    const dx=e.clientX-railDrag.startX;
    if(Math.abs(dx)>7){
      railDrag.moved=true;
      rail.classList.add('is-dragging');
      rail.scrollLeft=railDrag.startScroll-dx;
    }
  });
  const finishRailPointer=e=>{
    if(!railDrag.active)return;
    const releaseCard=e.target.closest?.('.legacy-project-card')||railDrag.card;
    const shouldOpen=!railDrag.moved&&railDrag.card&&releaseCard===railDrag.card;
    try{rail.releasePointerCapture?.(railDrag.pointerId)}catch{}
    rail.classList.remove('is-dragging');
    const key=railDrag.card?.dataset.project;
    railDrag.active=false;
    if(shouldOpen&&key)openProject(key);
  };
  rail.addEventListener('pointerup',finishRailPointer);
  rail.addEventListener('pointercancel',()=>{railDrag.active=false;rail.classList.remove('is-dragging')});
  rail.addEventListener('click',e=>{
    const card=e.target.closest('.legacy-project-card');
    if(!card)return;
    e.preventDefault();
    if(e.detail===0)openProject(card.dataset.project);
  });
  rail.addEventListener('wheel',e=>{
    if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
      e.preventDefault();
      rail.scrollBy({left:e.deltaY,behavior:'auto'});
    }
  },{passive:false});
  rail.addEventListener('scroll',updateLegacyRail,{passive:true});
  updateLegacyRail();
}
$('.rail-prev')?.addEventListener('click',()=>rail?.scrollBy({left:-Math.min(650,innerWidth*.72),behavior:'smooth'}));
$('.rail-next')?.addEventListener('click',()=>rail?.scrollBy({left:Math.min(650,innerWidth*.72),behavior:'smooth'}));
addEventListener('resize',updateLegacyRail,{passive:true});
if(window.bindCursor)window.bindCursor();

// Project dialog.
const projectDialog=$('#project-dialog');
let activeProject=null,activeProjectIndex=0;
function projectById(id){return projects.find(p=>p.id===id);}
function renderProjectSlide(){
  const img=$('#dialog-image');const file=activeProject.images[activeProjectIndex];
  img.classList.remove('is-zoomed');img.style.opacity='0';img.style.transform='translateY(10px)';
  const preload=new Image();preload.onload=()=>{img.src=imagePath(file);img.style.opacity='1';img.style.transform='';};preload.src=imagePath(file);
  $('#dialog-current').textContent=String(activeProjectIndex+1).padStart(2,'0');
  $$('.dialog-thumb').forEach((t,i)=>t.classList.toggle('is-active',i===activeProjectIndex));
}
function openProject(id){
  activeProject=projectById(id);if(!activeProject)return;activeProjectIndex=0;
  $('#dialog-category').textContent=activeProject.category;
  $('#dialog-title').textContent=activeProject.title;
  $('#dialog-description').textContent=activeProject.description;
  $('#dialog-total').textContent=String(activeProject.images.length).padStart(2,'0');
  $('#dialog-meta').innerHTML=`<div><dt>角色</dt><dd>${activeProject.role}</dd></div><div><dt>时间</dt><dd>${activeProject.period}</dd></div><div><dt>成果</dt><dd>${activeProject.result}</dd></div>`;
  $('#dialog-thumbs').innerHTML=activeProject.images.map((file,i)=>`<button class="dialog-thumb ${i===0?'is-active':''}" type="button" data-index="${i}" aria-label="查看第${i+1}页"><img src="${imagePath(file)}" alt="" /></button>`).join('');
  $$('.dialog-thumb').forEach(btn=>btn.addEventListener('click',()=>{activeProjectIndex=Number(btn.dataset.index);renderProjectSlide();}));
  renderProjectSlide();projectDialog.showModal();document.body.classList.add('dialog-open');
}
function changeProjectSlide(step){if(!activeProject)return;activeProjectIndex=(activeProjectIndex+step+activeProject.images.length)%activeProject.images.length;renderProjectSlide();}
$$('.rail-card').forEach(card=>card.addEventListener('click',()=>openProject(card.dataset.project)));
$('.dialog-next').addEventListener('click',()=>changeProjectSlide(1));$('.dialog-prev').addEventListener('click',()=>changeProjectSlide(-1));
$('.dialog-close').addEventListener('click',()=>projectDialog.close());
projectDialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
projectDialog.addEventListener('click',e=>{if(e.target===projectDialog)projectDialog.close();});
$('#dialog-image').addEventListener('click',e=>e.currentTarget.classList.toggle('is-zoomed'));

// Chapter switcher.
$$('.chapter-tab').forEach(tab=>tab.addEventListener('click',()=>{
  if(tab.classList.contains('is-active'))return;
  $$('.chapter-tab').forEach(t=>t.classList.remove('is-active'));tab.classList.add('is-active');
  const stage=$('#chapter-stage'),data=chapters[tab.dataset.chapter];stage.classList.add('is-changing');
  setTimeout(()=>{
    $('.chapter-image--back img',stage).src=imagePath(data.back);$('.chapter-image--back img',stage).alt=data.altBack;
    $('.chapter-image--front img',stage).src=imagePath(data.front);$('.chapter-image--front img',stage).alt=data.altFront;
    $('.chapter-caption span',stage).textContent=data.label;$('.chapter-caption p',stage).textContent=data.caption;stage.classList.remove('is-changing');
  },260);
}));

// Complete archive: grouped by project instead of individual pages.
const archiveGrid=$('#archive-grid');
archiveGrid.innerHTML=projects.map((p,i)=>`
  <button class="archive-card" type="button" data-category="${archiveCategoryMap[p.id]}" data-project="${p.id}" aria-label="打开${p.title}">
    <span class="archive-number">${String(i+1).padStart(2,'0')}</span>
    <div class="archive-media"><img loading="lazy" src="${imagePath(p.cover)}" alt="${p.title}" /></div>
    <div class="archive-copy">
      <span class="archive-category">${p.category}</span>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
    </div>
    <div class="archive-meta">
      <span>${p.period}</span>
      <span>${p.images.length} 个页面</span>
      <b>VIEW ↗</b>
    </div>
  </button>`).join('');
if(window.bindCursor)window.bindCursor();

let currentArchiveFilter='all';
$$('.archive-filter').forEach(button=>button.addEventListener('click',()=>{
  $$('.archive-filter').forEach(b=>b.classList.remove('is-active'));
  button.classList.add('is-active');
  currentArchiveFilter=button.dataset.filter;
  $$('.archive-card').forEach((card,i)=>{
    const show=currentArchiveFilter==='all'||card.dataset.category===currentArchiveFilter;
    card.classList.toggle('is-hidden',!show);
    if(show&&!reducedMotion){
      card.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:360,delay:(i%6)*35,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
  });
}));
$$('.archive-card').forEach(card=>card.addEventListener('click',()=>openProject(card.dataset.project)));

if(matchMedia('(pointer:fine)').matches&&!reducedMotion){
  $$('.tilt-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const rx=-(e.clientY-r.top-r.height/2)/r.height*3.5;const ry=(e.clientX-r.left-r.width/2)/r.width*3.5;card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;});
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });
}

// Keyboard and swipe navigation.
document.addEventListener('keydown',e=>{
  if(projectDialog.open){if(e.key==='ArrowRight')changeProjectSlide(1);if(e.key==='ArrowLeft')changeProjectSlide(-1);if(e.key==='Escape')projectDialog.close();}
});
function addSwipe(el,next,prev){let x=0;el.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});el.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>55)(d<0?next:prev)();},{passive:true});}
addSwipe($('.dialog-gallery'),()=>changeProjectSlide(1),()=>changeProjectSlide(-1));
