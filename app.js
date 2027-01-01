const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const projectURL = project => '#project/' + project.id;
const detail = $('#case');
const film = $('#film');
const menu = $('#project-menu');
const menuToggle = $('#menu-toggle');
const projectToggle = $('#project-toggle');

function artwork(i) {
  return `<span class="art" aria-hidden="true"><img src="assets/cover-${i}.webp" alt="" width="1152" height="600" decoding="async"></span>`;
}

menu.innerHTML = `<a href="#work">All projects ${icon('down')}</a>` +
  projects.map(p => `<a href="${projectURL(p)}">${p.short} ${icon('diagonal')}</a>`).join('');
$('#project-list').innerHTML = projects.map((p,i) => `
  <a class="row" href="${projectURL(p)}" data-groups="${p.groups.join(' ')}">
    ${artwork(p.cover)}
    <div>
      <span class="eyebrow">0${i+1} &nbsp; / &nbsp; ${p.groups.join(' · ')}</span>
      <div class="card-heading"><h3>${p.title}</h3>${icon('diagonal')}</div>
      <p>${p.summary}</p>
    </div>
  </a>`).join('');

$('.filters').addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  for (const filter of $('.filters').children) filter.setAttribute('aria-pressed', filter === selected);
  for (const row of $('#project-list').children) {
    row.hidden = selected.textContent !== 'All' && !row.dataset.groups.split(' ').includes(selected.textContent);
  }
  $('#project-list').classList.toggle('pair',document.querySelectorAll('.row:not([hidden])').length===2);
  $('#project-list').classList.toggle('filtered',selected.textContent!=='All');
});

function toggleNav(open) {
  menuToggle.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
function toggleProjects(open) {
  projectToggle.setAttribute('aria-expanded',open);
  menu.hidden = !open;
}
menuToggle.onclick = () => toggleNav(!$('#nav').classList.contains('open'));
projectToggle.onclick = () => toggleProjects(menu.hidden);
function dismissMenus(event) {
  if (event.target.closest('a') || !event.target.closest('.menu-wrap')) toggleProjects(false);
  if (event.target.closest('a') || !event.target.closest('header')) toggleNav(false);
}
document.addEventListener('click', dismissMenus);
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) dismissMenus(event);
  else if (!event.target.closest('.menu-wrap')) toggleProjects(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!menu.hidden) {
    toggleProjects(false);
    projectToggle.focus();
  } else if ($('#nav').classList.contains('open')) {
    toggleNav(false);
    menuToggle.focus();
  }
});

// The curve is a navigation path. Its points follow the SVG coordinates.
const positions = [[384,219],[594,173],[858,121],[1094,74],[1216,74],[1405,34]];
const points = $('#points');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// Keep the real heading in the layout and in the accessibility tree.
// Only the decorative query gets split into individual keystrokes.
function prepareQuery(){
  document.documentElement.classList.remove('skip-intro');
  const identity=$('.identity');
  let index=0;
  for(const line of identity.querySelectorAll('code')){
    const walker=document.createTreeWalker(line,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const text of nodes){
      text.replaceWith(...Array.from(text.data,character=>{
        const key=document.createElement('i');
        key.textContent=character;
        key.style.setProperty('--at',80+index*27+'ms');
        key.style.setProperty('--fall',1760+index*4+(index*53)%94+'ms');
        index++;
        return key;
      }));
    }
  }
  for(const link of document.querySelectorAll('a[href="#home"]')){
    link.addEventListener('click',()=>{
      if(reducedMotion.matches) return;
      const replay=()=>{
        if(scrollY>1) return;
        identity.classList.add('reset');
        void identity.offsetWidth;
        identity.classList.remove('reset');
      };
      if(scrollY<1) replay();
      else document.addEventListener('scrollend',replay,{once:true});
    });
  }
}
const directEntry=document.documentElement.classList.contains('direct-entry');
if(directEntry){
  // Run the SQL animation only when someone actually visits the hero.
  const onHome=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting || document.documentElement.classList.contains('direct-entry')) return;
    onHome.disconnect();
    prepareQuery();
  });
  onHome.observe($('.hero'));
} else prepareQuery();
const milestones = ['Personal growth', 'Experience', 'Project experience'];
const curve = $('.curve');
const route = $('.curve path');
const length = route.getTotalLength();
const trail = route.cloneNode();
trail.classList.add('trail');
trail.setAttribute('pathLength','1000');
route.after(trail);
const marker = document.createElement('div');
marker.setAttribute('aria-hidden', 'true');
marker.className = 'tracker';
marker.innerHTML = '<span class="milestone"></span>';
curve.append(marker);
const caption = marker.firstElementChild;
let cycleTime = 0;
let previousTime = 0;
let graphFrame;
let graphVisible = !directEntry;
let curveWidth, curveLeft, viewportWidth, captionWidth;
function measureGraph() {
  const rect = curve.getBoundingClientRect();
  curveWidth = rect.width;
  curveLeft = rect.left;
  viewportWidth = document.documentElement.clientWidth;
  captionWidth = caption.offsetWidth;
}
const graphSize = new ResizeObserver(() => {
  measureGraph();
  placeTracker();
});
graphSize.observe(curve);
document.fonts.ready.then(measureGraph);
measureGraph();

// A single distance drives both the moving highlight and its caption.
function placeTracker() {
  const progress = cycleTime / 9900;
  const distance = .273 + progress * .727;
  const { x,y } = route.getPointAtLength(length * distance);
  const step = Math.floor(progress * milestones.length);
  if (caption.textContent !== milestones[step]) {
    caption.textContent = milestones[step];
    captionWidth = caption.offsetWidth;
  }
  const center = curveLeft + x/1440 * curveWidth;
  const offset = Math.max(12-center, Math.min(-captionWidth/2,viewportWidth-12-center-captionWidth));
  marker.style.left = x/14.4 + '%';
  marker.style.top = y/3 + '%';
  marker.style.setProperty('--offset',offset+'px');
  marker.classList.toggle('above',step>0);
  trail.style.strokeDashoffset = 48 - distance * 1000;
  const phase = progress*milestones.length % 1;
  caption.style.opacity = reducedMotion.matches ? 1 : Math.min(1,phase*10,(1-phase)*10);
  marker.style.opacity = reducedMotion.matches ? 1 : Math.min(1,progress*26,(1-progress)*26);
  trail.style.opacity = marker.style.opacity;
}
function travel(now) {
  if (previousTime) cycleTime = (cycleTime + Math.min(now-previousTime,100)) % 9900;
  previousTime = now;
  placeTracker();
  graphFrame = requestAnimationFrame(travel);
}
let hoveredPoint = null;
positions.forEach(([x,y],i) => {
  const p = projects[projects.length - 1 - i];
  const link = document.createElement('a');
  link.className = 'point';
  link.href = projectURL(p);
  link.setAttribute('aria-label','Read about ' + p.title);
  link.style.left = x/14.4 + '%';
  link.style.top = y/3 + '%';
  link.innerHTML = `<span class="tip" aria-hidden="true">${p.short} ${icon('diagonal')}</span>`;
  link.onpointerenter = event => {
    if (event.pointerType === 'touch') return;
    hoveredPoint = link;
    updateGraph();
  };
  link.onpointerleave = () => { hoveredPoint = null; updateGraph(); };
  link.onfocus = updateGraph;
  link.onblur = () => queueMicrotask(updateGraph);
  points.append(link);
});
function updateGraph() {
  cancelAnimationFrame(graphFrame);
  previousTime = 0;
  const selected = hoveredPoint || points.querySelector(':focus');
  points.querySelector('.active')?.classList.remove('active');
  selected?.classList.add('active');
  marker.style.visibility = selected ? 'hidden' : 'visible';
  trail.style.visibility = marker.style.visibility;
  if (reducedMotion.matches) cycleTime = 0;
  placeTracker();
  if (selected || !graphVisible || document.hidden || detail.open || film.open || reducedMotion.matches) return;
  graphFrame = requestAnimationFrame(travel);
}
new IntersectionObserver(([entry]) => {
  graphVisible = entry.isIntersecting;
  if(graphVisible && !waveReady){
    trace($('#wave'));
    waveReady=true;
  }
  updateGraph();
}).observe(curve);
const dialogObserver = new MutationObserver(updateGraph);
for (const dialog of [detail,film]) dialogObserver.observe(dialog, {attributeFilter:['open']});
document.addEventListener('visibilitychange',updateGraph);
reducedMotion.addEventListener('change', updateGraph);
updateGraph();

function renderProject() {
  if (location.hash==='#project/linkedin-growth') {
    history.replaceState(null,'','#hsba');
    $('#hsba').scrollIntoView();
  }
  const index = projects.findIndex(p => projectURL(p) === location.hash);
  if (index < 0) {
    detail.close();
    return;
  }
  if (film.open) film.close();
  const p = projects[index], next = projects[(index+1) % projects.length];
  $('article').innerHTML = `
    <div class="eyebrow">${p.groups.join(' · ')} &nbsp; / &nbsp; ${p.date}</div>
    <h2 id="case-title">${p.title}</h2>
    <div class="tags">${p.tools.map(tool => `<span>${tool}</span>`).join('')}</div>
    <div class="result"><strong>${p.result}</strong> ${p.label}</div>
    ${p.id === 'noca-voice' ? `<button data-play>${icon('play')} Watch overview <small>0:30</small></button>` : ''}
    ${p.sections.map(([title,body])=>`<h3>${title}</h3><p>${body}</p>`).join('')}
    <div class="eyebrow next-label">Next project</div>
    <a class="next" href="${projectURL(next)}">${next.title} ${icon('right')}</a>`;
  if (!detail.open) detail.showModal();
  $('#case .dismiss').focus({preventScroll:true});
  detail.scrollTop = 0;
}
function closeProject() {
  if (history.state?.project) history.back();
  else {
    history.replaceState(null,'',location.pathname + location.search);
    detail.close();
  }
}
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#project/"]');
  if (link) {
    event.preventDefault();
    if (film.open) film.close();
    if (detail.open) history.replaceState(history.state,'',link.hash);
    else history.pushState({project:true},'',link.hash);
    renderProject();
  }
  if (event.target.closest('[data-play]')) playFilm();
});
$('#case .dismiss').onclick = closeProject;
detail.oncancel = event => { event.preventDefault(); closeProject(); };
window.addEventListener('popstate',renderProject);
for (const dialog of [detail,film]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) {
      if (dialog === film) film.close();
      else closeProject();
    }
  });
}

// Layered sine waves form the voice trace in the cover and illustrated player.
function trace(canvas, time = 0) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 42; j++) {
    const t = j/41;
    ctx.beginPath();
    ctx.strokeStyle = `rgba(${28+75*t},244,204,${.13+.43*t**5})`;
    ctx.lineWidth = t > .97 ? 2.8 : 1.25;
    for (let i = 0; i <= 360; i++) {
      const x = i/360;
      const wave = Math.sin(x*16-1.4+t*3.1+time)*(.045+.28*Math.exp(-((x-.61)**2)*20));
      const ripple = .07*Math.sin(24*x+time*1.4+4*t);
      ctx.lineTo(x*w,h*(.62 + wave + ripple + .1*(t-.5)));
    }
    ctx.stroke();
  }
}
let waveReady=!directEntry;
if(waveReady) trace($('#wave'));
const scenes = [
  ['01   /   Voice input','Press a shortcut and speak.','NOCA Voice listens on Windows and can run the command after two seconds of silence.'],
  ['02   /   Local transcription','“Switch to LinkedIn and scroll down.”','Whisper turns speech into an editable transcript on my laptop.'],
  ['03   /   Direct control','2.45 seconds','With the controller ready, NOCA switched tabs and scrolled in 2.45 seconds after transcription.'],
  ['04   /   Job search','“Show jobs from the past 24 hours.”','NOCA applies the filter. I can name a title or company to select a result.'],
  ['05   /   Matching','Which listing?','If my words match several jobs, NOCA asks for more detail. It can also copy a description I open myself.'],
  ['06   /   Manual control','I can take over at any time.','A click or scroll interrupts the browser action. Ctrl + Alt + Esc stops the task.']
];
const scrubber = $('.controls input');
let playing = false, elapsed = 0, start = 0, frame, sceneIndex = -1;
function drawFilm(seconds) {
  elapsed = Math.min(30,Math.max(0,seconds));
  const i = Math.min(scenes.length-1, Math.floor(elapsed/5));
  if (sceneIndex !== i) {
    const [name,headline,caption] = scenes[i];
    $('.scene .eyebrow').textContent = name;
    $('.scene h2').textContent = headline;
    $('.caption').textContent = caption;
    if (!reducedMotion.matches) $('.scene').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350});
    sceneIndex = i;
  }
  scrubber.value = elapsed;
  $('.timer').textContent = '0:' + String(Math.floor(elapsed)).padStart(2,'0') + ' / 0:30';
  if (!reducedMotion.matches || !elapsed) trace($('#screen canvas'),elapsed*1.6);
}
function tick(now) {
  if (!playing) return;
  if (now-start-elapsed*1000 >= 33 || now-start >= 30000) drawFilm((now-start)/1000);
  if (elapsed >= 30) setPlaying(false);
  else frame = requestAnimationFrame(tick);
}
function setPlaying(play) {
  cancelAnimationFrame(frame);
  playing = play;
  $('#play-toggle').innerHTML = icon(play ? 'pause' : 'play');
  $('#play-toggle').setAttribute('aria-label',play ? 'Pause' : elapsed >= 30 ? 'Replay' : 'Play');
  if (play) {
    if (elapsed >= 30) drawFilm(0);
    start = performance.now() - elapsed*1000;
    frame = requestAnimationFrame(tick);
  }
}
function playFilm() {
  film.showModal();
  drawFilm(0);
  setPlaying(true);
}
scrubber.oninput = () => {
  drawFilm(Number(scrubber.value));
  start = performance.now()-elapsed*1000;
  if (elapsed >= 30) setPlaying(false);
};
$('#play-toggle').onclick = () => setPlaying(!playing);
$('#film .dismiss').onclick = () => film.close();
film.onclose = () => setPlaying(false);
renderProject();
