(() => {
// One shared clock keeps the three orbits in phase through resize and pause.
const field = document.querySelector('.floating-tools');
const intro = document.querySelector('.project-intro');
const orbit = document.querySelector('.orbit');
const title = document.querySelector('#projects-title');
const arrow = document.querySelector('.to-grid');
const work = document.querySelector('#work');

// Accessible name, local SVG, relative size, tile treatment.
const rings = [
  {period:55, offset:-.29, logos:[
    ['NVIDIA','nvidia',1.22],
    ['Google Cloud','google-cloud',.73],
    ['Tableau','tableau-icon',1.04],
    ['T3 Code','t3',1.13,'dark'],
    ['Microsoft Office','microsoftoffice',.74],
    ['Docker','docker-color',1.06],
    ['Apify','apify',.78],
    ['LinkedIn','linkedin-icon',1.08,'full'],
    ['Chrome','chrome',.74],
    ['AMD','amd',1.16,'dark wide'],
    ['Power BI','microsoft-power-bi',.81],
    ['Google','google-icon',1.19],
    ['Ubuntu','ubuntu',.72],
    ['Canva','canva',1.02]
  ]},
  {period:45, offset:.05, logos:[
    ['OpenAI','openai',1.02],
    ['Antigravity','antigravity-color',1.12],
    ['Qualtrics','qualtrics',.75],
    ['GitHub','github',.95,'dark'],
    ['Microsoft Excel','microsoftexcel',.87],
    ['Gemini','gemini-color',1.08],
    ['BigQuery','bigquery',.84,'blue'],
    ['Codex','codex-color',1.09],
    ['Meta','meta-icon',.96],
    ['Anthropic','anthropic',.8,'peach'],
    ['Microsoft','microsoft-color',.89]
  ]},
  {period:34, offset:.41, logos:[
    ['PostgreSQL','postgresql',.82],
    ['DataCamp','datacamp',.74,'ink'],
    ['PowerShell','powershell',.82],
    ['LangGraph','langgraph-color',.72],
    ['Windows','microsoft-windows-icon',.9],
    ['SQLite','sqlite',.78],
    ['Python','python-color',.86]
  ]}
];
const turn=Math.PI*2;
const tiles=rings.flatMap(({period,offset,logos},ring)=>logos.map(([name,art,size,surface],i)=>{
  const tile=document.createElement('li');
  tile.className='satellite '+(surface || '');
  const image=new Image();
  image.alt=name;
  image.src='assets/marks/'+art+'.svg';
  tile.append(image);
  field.append(tile);
  const seed=(i+ring*3)*2.4;
  return {tile,ring,size,seed,period,angle:offset+i*turn/logos.length+.055*Math.sin(seed)};
}));

let width,height,elapsed=0,spread=1,gridEdge=1;
function drawOrbits(){
  const portrait=height>=width;
  const paths=portrait ? [[.421,.422],[.274,.294],[.136,.183]] : [[.443,.408],[.31,.263],[.19,.137]];
  for(const {tile,ring,size,seed,period,angle} of tiles){
    const phase=turn*elapsed/period;
    const a=angle+phase;
    const [rx,ry]=paths[ring];
    const wobble=Math.sin(seed+phase*2);
    let x=rx*Math.cos(a),y=ry*Math.sin(a);
    // The innermost path crosses the frosted area, slipping behind the letters.
    if(ring===2){
      if(portrait) x+=.022*Math.sin(a);
      else y+=.036*Math.cos(a);
    }
    const depth=1+.09*Math.sin(a)+.055*wobble;
    const scale=size*depth;
    const tilt=14*Math.sin(seed+phase)+5*Math.cos(a);
    const dx=x*width*spread*(1+.032*wobble);
    const dy=y*height*spread*(1+.036*wobble);
    // Fade the lower arc just before the filters and cards reach it.
    const opacity=fade((gridEdge-dy/height)/.19);
    if(tile.style.opacity!==String(opacity)) tile.style.opacity=opacity;
    tile.style.transform='translate(-50%,-50%) translate3d('+dx+'px,'+dy+'px,0) rotate('+tilt+'deg) scale('+scale+')';
  }
}
// Derive each part of the transition from one eased scroll position. The
// document and its anchors keep their native scroll position throughout.
const filters=work.querySelector('.filters');
const grid=work.querySelector('#project-list');
const touch=matchMedia('(pointer: coarse)');
const clamp=value=>Math.min(1,Math.max(0,value));
function fade(value){
  const t=clamp(value);
  return t*t*(3-2*t);
}
const translate=y=>y ? 'translate3d(0,'+y+'px,0)' : 'none';
let start,slotX,slotY,magnify,position,lastDistance,previous=0,frame=0,dirty=true;

function measure(){
  const box=intro.getBoundingClientRect();
  const slot=title.parentElement.getBoundingClientRect();
  width=box.width;
  height=box.height;
  start=box.top+scrollY;
  slotX=slot.left+slot.width/2;
  slotY=slot.top+slot.height/2-box.bottom;
  magnify=Math.min(width*(height>=width ? .71 : .43)/slot.width,height*.20/slot.height);
  dirty=false;
}

function render(distance){
  const travel=position/height;
  const t=clamp(travel);
  const focus=1-fade((t-.025)/.895);
  const exit=fade(t/.59);
  const reveal=fade((t-.26)/.51);
  const offset=distance-position;
  const rest=reducedMotion.matches;

  // Match the speed of the page at the grid and gently slow into the
  // centered title on approach. Both curves meet at the same velocity.
  const approach=travel<0 ? .82*travel*clamp(1+travel/.32)**2 : 0;
  const bend=height*(approach+.82*t*(1-t)**2);
  const origin=-height/2-slotY;
  const dy=rest ? origin*focus : origin*(1-fade(t))+bend;
  const dx=(width/2-slotX)*focus;
  const scale=1+(magnify-1)*focus;
  title.style.transform=travel>=1 && !offset ? 'none' :
    'translate3d('+dx+'px,'+(dy+offset)+'px,0) scale('+scale+')';

  // Move the glass, logos and arrow together. Let the cards come up with
  // the document so they never race past the title on a fast scroll.
  spread=rest ? 1 : 1+.125*exit-.06*fade(-travel);
  gridEdge=rest ? 1 : -dy/height+.22*(1-fade(t/.32))-.04;
  orbit.style.transform=translate(dy-origin+offset);
  orbit.style.opacity=1-exit;
  arrow.style.opacity=1-fade(t/.27);
  arrow.style.visibility=t>=.27?'hidden':'visible';
  filters.style.opacity=grid.style.opacity=reveal;
  filters.style.transform=grid.style.transform=translate(offset);
  work.classList.toggle('awaiting-grid',reveal===0);
}

function update(now){
  frame=0;
  const resized=dirty;
  if(resized) measure();
  const distance=scrollY-start;
  const dt=previous ? Math.min(now-previous,80) : 16;
  const paused=document.hidden || detail.open || film.open || reducedMotion.matches;
  // Short, frame-rate-independent smoothing for wheel steps. Large jumps,
  // restored scroll positions and reduced motion should land immediately.
  const delta=distance-position;
  const blend=fade(1+distance/height)*fade((1.55-distance/height)/.55);
  if(resized || paused || Math.abs(delta)>height*.72 || blend===0){
    position=distance;
  } else {
    position+=delta*(1-Math.exp(-dt/(blend*(touch.matches?46:76))));
    if(Math.abs(distance-position)<.25) position=distance;
  }
  if(resized || distance!==lastDistance || delta!==0) render(distance);
  lastDistance=distance;
  const spinning=!paused && position>-innerHeight && position<height*.59;
  if(spinning) elapsed+=dt/1000;
  if(spinning || resized) drawOrbits();
  const moving=spinning || position!==distance;
  previous=moving ? now : 0;
  if(moving) queueProjects();
}
function queueProjects(){
  if(!frame) frame=requestAnimationFrame(update);
}
function refresh(){
  dirty=true;
  queueProjects();
}
work.addEventListener('focusin',()=>{
  if(work.classList.contains('awaiting-grid')) work.scrollIntoView({behavior:'instant'});
});
reducedMotion.addEventListener('change',refresh);
window.addEventListener('scroll',queueProjects,{passive:true});
document.addEventListener('visibilitychange',refresh);
const projectResize=new ResizeObserver(refresh);
projectResize.observe(intro);
projectResize.observe(document.querySelector('.hero'));
projectResize.observe(title.parentElement);
const modalState=new MutationObserver(refresh);
for(const dialog of [detail,film]) modalState.observe(dialog,{attributeFilter:['open']});
update(performance.now());
})();
