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

let width,height,elapsed=0,previous=0,orbitFrame=0;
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
    const dx=x*width*(1+.032*wobble);
    const dy=y*height*(1+.036*wobble);
    tile.style.transform='translate(-50%,-50%) translate3d('+dx+'px,'+dy+'px,0) rotate('+tilt+'deg) scale('+scale+')';
  }
}
function spin(now){
  if(previous) elapsed+=Math.min(80,now-previous)/1000;
  previous=now;
  drawOrbits();
  orbitFrame=requestAnimationFrame(spin);
}
function setSpinning(active){
  if(active && !orbitFrame) orbitFrame=requestAnimationFrame(spin);
  if(!active && orbitFrame){
    cancelAnimationFrame(orbitFrame);
    previous=orbitFrame=0;
  }
}

// The same heading moves from the middle of the introduction to its natural
// place above the grid. Scroll controls the transition in both directions.
const clampUnit=value=>Math.min(1,Math.max(0,value));
const ease=value=>value*value*(3-2*value);
let scrollFrame;
function positionProjects(){
  scrollFrame=0;
  const box=intro.getBoundingClientRect();
  const sceneHeight=orbit.offsetHeight;
  if(width!==box.width || height!==sceneHeight){
    width=box.width;
    height=sceneHeight;
    drawOrbits();
  }
  const slot=title.parentElement.getBoundingClientRect();
  const travel=clampUnit(-box.top/box.height);
  const focus=1-ease(clampUnit(travel/.93));
  const showGrid=ease(clampUnit((travel-.12)/.48));
  const exit=ease(clampUnit(travel/.46));
  const entrance=1-ease(clampUnit((innerHeight-box.top)/(height*.84)));
  const rest=reducedMotion.matches;
  const centerY=box.top+height/2+(rest?0:travel*box.height*.60);
  const magnify=Math.min(width*(height>=width ? .71 : .43)/slot.width,height*.20/slot.height);
  const scale=1+(magnify-1)*focus;
  const dx=(width/2-slot.left-slot.width/2)*focus;
  const dy=(centerY-slot.top-slot.height/2)*focus;
  title.style.transform=focus===0?'none':'translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
  field.style.setProperty('--spread',rest?1:1+exit*.38-entrance*.10);
  field.style.setProperty('--reveal',1-exit);
  field.style.setProperty('--lift',rest?'0px':travel*box.height*.65+'px');
  arrow.style.opacity=1-ease(clampUnit(travel/.24));
  arrow.style.visibility=travel>=.24?'hidden':'visible';
  work.style.setProperty('--cards',showGrid);
  work.style.setProperty('--access',showGrid>0 ? 'auto' : 'none');
  work.style.setProperty('--rise',rest?'0px':(1-showGrid)*height*.19+'px');
  setSpinning(!rest && box.top<innerHeight && exit<1 && !document.hidden && !detail.open && !film.open);
}
function queueProjects(){
  if(!scrollFrame) scrollFrame=requestAnimationFrame(positionProjects);
}
work.addEventListener('focusin',()=>{
  if(work.style.getPropertyValue('--cards')==='0') work.scrollIntoView({behavior:'instant'});
});
reducedMotion.addEventListener('change',queueProjects);
window.addEventListener('scroll',queueProjects,{passive:true});
window.addEventListener('resize',queueProjects);
document.addEventListener('visibilitychange',queueProjects);
const projectResize=new ResizeObserver(queueProjects);
projectResize.observe(intro);
projectResize.observe(title.parentElement);
const modalState=new MutationObserver(queueProjects);
for(const dialog of [detail,film]) modalState.observe(dialog,{attributeFilter:['open']});
positionProjects();
})();
