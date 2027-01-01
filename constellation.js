(() => {
// One shared clock keeps the three orbits in phase through resize and pause.
const field = document.querySelector('.floating-tools');
const intro = document.querySelector('.project-intro');
const orbit = document.querySelector('.orbit');
const title = document.querySelector('#projects-title');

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
const atlas=new Image();
atlas.src='assets/orbit.webp';
const tiles=rings.flatMap(({period,offset,logos},ring)=>logos.map(([name,art,size,surface],i)=>{
  const tile=document.createElement('li');
  const index=field.childElementCount;
  tile.className='satellite '+(surface || '')+(ring===2?' inner':'');
  tile.setAttribute('aria-label',name);
  tile.dataset.mark=art;
  tile.style.backgroundPosition=(index%6)*20+'% '+Math.floor(index/6)*20+'%';
  field.append(tile);
  const seed=(i+ring*3)*2.4;
  return {tile,ring,size,seed,period,angle:offset+i*turn/logos.length+.055*Math.sin(seed)};
}));

let width,height,playing=false;
let ready=!directEntry;
const orbits=[];

// Hand the browser a closed path for each logo. Only a viewport change
// needs new coordinates. Scrolling never rebuilds the 32 paths.
function buildOrbits(){
  const portrait=height>=width;
  const paths=portrait ? [[.421,.422],[.274,.294],[.136,.183]] : [[.443,.408],[.31,.263],[.19,.137]];
  tiles.forEach(({tile,ring,size,seed,period,angle},i)=>{
    const [rx,ry]=paths[ring];
    const frames=Array.from({length:37},(_,step)=>{
      const phase=turn*step/36;
      const a=angle+phase;
      const wobble=Math.sin(seed+phase*2);
      let x=rx*Math.cos(a),y=ry*Math.sin(a);
      if(ring===2){
        if(portrait) x+=.022*Math.sin(a);
        else y+=.036*Math.cos(a);
      }
      const scale=size*(1+.09*Math.sin(a)+.055*wobble);
      const tilt=14*Math.sin(seed+phase)+5*Math.cos(a);
      const dx=x*width*(1+.032*wobble);
      const dy=y*height*(1+.036*wobble);
      const frame={transform:'translate(-50%,-50%) translate3d('+dx+'px,'+dy+'px,0) rotate('+tilt+'deg) scale('+scale+')'};
      return frame;
    });
    if(orbits[i]){
      orbits[i].effect.setKeyframes(frames);
    } else {
      const animation=tile.animate(frames,{duration:period*1000,iterations:Infinity});
      animation.pause();
      orbits.push(animation);
    }
  });
}
function rotate(active){
  if(active===playing) return;
  playing=active;
  for(const animation of orbits) active ? animation.play() : animation.pause();
}

// Layout changes update the endpoints once. CSS interpolates these on the
// scroll timeline without a second frame loop or moving the card grid.
function measure(){
  const box=intro.getBoundingClientRect();
  const slot=title.parentElement.getBoundingClientRect();
  const dx=box.left+box.width/2-slot.left-slot.width/2;
  const dy=box.top+box.height/2-slot.top-slot.height/2;
  const scale=Math.min(box.width*(box.height>=box.width ? .71 : .43)/slot.width,box.height*.2/slot.height);
  title.style.setProperty('--centered','translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')');
  if(width!==box.width || height!==box.height){
    width=box.width;
    height=box.height;
    buildOrbits();
  }
}
let inView=false;
function syncMotion(){
  rotate(ready && inView && !reducedMotion.matches && !document.hidden && !detail.open && !film.open);
}
const projectResize=new ResizeObserver(measure);
projectResize.observe(intro);
projectResize.observe(title.parentElement);
projectResize.observe(document.querySelector('.section-head'));
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  syncMotion();
}).observe(orbit);
const modalState=new MutationObserver(syncMotion);
for(const dialog of [detail,film]) modalState.observe(dialog,{attributeFilter:['open']});
reducedMotion.addEventListener('change',syncMotion);
document.addEventListener('visibilitychange',syncMotion);
measure();
if(directEntry){
  const target=location.hash==='#work' ? document.querySelector('#work') : intro;
  target.scrollIntoView({behavior:'instant'});
  // Let the initial layout and raster work settle before starting the clock.
  Promise.allSettled([document.fonts.ready,atlas.decode()])
    .then(()=>{
      let last=0, stable=0;
      const deadline=performance.now()+2000;
      function begin(now){
        stable=now-last<40 ? stable+1 : 0;
        last=now;
        if(stable<4 && now<deadline) return requestAnimationFrame(begin);
        ready=true;
        syncMotion();
      }
      requestAnimationFrame(begin);
    });
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('direct-entry')));
}
})();
