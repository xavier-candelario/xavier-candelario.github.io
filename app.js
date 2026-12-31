const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const projectURL = project => '#project/' + project.id;
const detail = $('#case');
const film = $('#film');
const menu = $('#project-menu');
const menuToggle = $('#menu-toggle');
const projectToggle = $('#project-toggle');

function artwork(i) {
  const colors = ['#3ce4c6','#ff9376','#c2b0ff','#efb35b','#ff9aa8','#c3ee7e','#73c8ff'];
  const color = colors[i];
  const shapes = Array.from({length: 26}, (_, n) => {
    const x = 5 + n * 6.2;
    const h = 3 + 35 * Math.abs(Math.sin(n * .61)) * Math.sin(n * .125);
    return [
      `<path d="M${x} ${50-h}v${2*h}" stroke-width="2.5"/>`,
      `<rect x="${n*6-35}" y="${10+12*Math.sin(n*.3)}" width="60" height="60" rx="8" transform="rotate(${n*3} 80 50)"/>`,
      `<ellipse cx="80" cy="50" rx="16" ry="46" transform="rotate(${n*7} 80 50)"/>`,
      `<path d="M${x} 105V${84-n*2-14*Math.cos(n*.38)}l5 -4v94"/>`,
      `<circle cx="${65+n*1.4}" cy="50" r="${n*2.3}"/>`,
      `<path d="M${-90+n*7} 100l54 -82 42 63 45 -70 60 89"/>`,
      `<path d="M0 ${62+n*2}C60 ${-24+n*4} 80 ${121-n} 170 ${-50+n*3}"/>`
    ][i];
  }).join('');
  return `<span class="art" aria-hidden="true" style="background:radial-gradient(ellipse at bottom,${color}35,#141416)">
    <svg viewBox="0 0 160 97" preserveAspectRatio="xMidYMid slice"><g stroke="${color}" stroke-width=".85" fill="none">${shapes}</g></svg></span>`;
}

menu.innerHTML = `<a href="#projects">All projects ${icon('down')}</a>` +
  projects.map(p => `<a href="${projectURL(p)}">${p.short} ${icon('diagonal')}</a>`).join('');
$('#project-list').innerHTML = projects.map((p,i) => `
  <a class="row" href="${projectURL(p)}" data-group="${p.group}">
    ${artwork(i)}
    <div><h3>${p.title}</h3><p>${p.summary}</p></div>
    <span class="eyebrow">${p.group}</span>${icon('diagonal')}
  </a>`).join('');

$('.filters').addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  for (const filter of $('.filters').children) filter.setAttribute('aria-pressed', filter === selected);
  for (const row of $('#project-list').children) {
    row.hidden = selected.textContent !== 'All' && selected.textContent !== row.dataset.group;
  }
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
const positions = [[384,219],[594,173],[747,168],[858,121],[1094,74],[1216,74],[1405,34]];
const points = $('#points');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const milestones = [
  { point: 0, text: 'Personal growth' },
  { point: 2, text: 'Experience' },
  { point: 4, text: 'Project experience' }
];
const curve = $('.curve');
const pulse = $('.curve path').cloneNode();
pulse.setAttribute('pathLength','1000');
pulse.classList.add('pulse');
$('.curve svg').append(pulse);
let milestone = 0;
let labelTimer;
let graphVisible = true;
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
  clearTimeout(labelTimer);
  const paused = !graphVisible || document.hidden || detail.open || film.open;
  const selected = hoveredPoint || points.querySelector(':focus');
  curve.classList.toggle('paused', paused || Boolean(selected));
  if (paused) return;
  const step = milestones[milestone];
  const link = selected || points.children[step.point];
  points.querySelector('.active')?.classList.remove('active');
  points.querySelector('.milestone')?.remove();
  if (!selected) {
    const label = document.createElement('span');
    label.className = 'tip milestone';
    label.setAttribute('aria-hidden','true');
    label.textContent = step.text;
    link.append(label);
    if (!reducedMotion.matches) {
      labelTimer = setTimeout(() => {
        milestone = (milestone + 1) % milestones.length;
        updateGraph();
      }, 3300);
    }
  }
  link.classList.add('active');
}
new IntersectionObserver(([entry]) => {
  graphVisible = entry.isIntersecting;
  updateGraph();
}).observe(curve);
const dialogObserver = new MutationObserver(updateGraph);
for (const dialog of [detail,film]) dialogObserver.observe(dialog, {attributeFilter:['open']});
document.addEventListener('visibilitychange',updateGraph);
reducedMotion.addEventListener('change', updateGraph);
updateGraph();

function renderProject() {
  const index = projects.findIndex(p => projectURL(p) === location.hash);
  if (index < 0) {
    detail.close();
    return;
  }
  if (film.open) film.close();
  const p = projects[index], next = projects[(index+1) % projects.length];
  $('article').innerHTML = `
    <div class="eyebrow">${p.group} &nbsp; / &nbsp; ${p.date}</div>
    <h2 id="case-title">${p.title}</h2>
    <div class="tags">${p.tools.map(tool => `<span>${tool}</span>`).join('')}</div>
    <div class="result"><strong>${p.result}</strong> ${p.label}</div>
    ${index === 0 ? `<button data-play>${icon('play')} Watch overview <small>0:30</small></button>` : ''}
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
trace($('#wave'));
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
