// Every cover uses the same coordinate system, with extra space on wider cards.
function drawCover(canvas) {
  if (!canvas.clientWidth || !canvas.clientHeight) return;
  const index = Number(canvas.dataset.cover);
  const color = ['#4bf6cd','#ff896a','#c5a1ff','#ffae56','#ffa5b6','#bcf478','#75b6ff'][index];
  const width = Math.round(300 * canvas.clientWidth / canvas.clientHeight);
  const scale = 2;
  if (canvas.width === width*scale && canvas.height === 300*scale) return;
  canvas.width = width * scale;
  canvas.height = 300 * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale,scale);
  ctx.translate(width/2,150);
  ctx.fillStyle = '#0d0f12';
  ctx.fillRect(-width/2,-150,width,300);
  const light = ctx.createRadialGradient(0,38,0,0,30,width*.66);
  light.addColorStop(0,color+'4f');
  light.addColorStop(.57,color+'1a');
  light.addColorStop(1,color+'00');
  ctx.fillStyle = light;
  ctx.fillRect(-width/2,-150,width,300);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalCompositeOperation = 'lighter';
  const {sin,cos,PI} = Math;
  function line(coords, fill=false) {
    ctx.beginPath();
    for (const [x,y] of coords) ctx.lineTo(x,y);
    if (fill) ctx.fill();
    else ctx.stroke();
  }
  function series(steps,point) {
    line(Array.from({length:steps+1},(_,j)=>point(j/steps)));
  }

  ctx.save();
  if (index === 0) {
    // A voice trace made from overlapping, phase-shifted signals.
    for(let n=0;n<95;n++){
      const z=n/94;
      ctx.globalAlpha=.11+.55*z**5;
      ctx.lineWidth=.7;
      series(320,t=>{
        const x=t-.5;
        const envelope=Math.exp(-x*x*16);
        return [x*width,(95*sin(x*18+z*3)+22*sin(36*x-z*4))*envelope + 35*(z-.5)+13*cos(21*x+z*4)];
      });
    }
  } else if (index === 1) {
    // A stack of issue reports.
    ctx.transform(1,-.34,.55,.78,0,0);
    ctx.globalCompositeOperation='source-over';
    for(let n=6;n>=0;n--) {
      ctx.save();
      ctx.translate((n-3)*17,(n-3)*20);
      const surface=ctx.createLinearGradient(-125,-74,115,65);
      surface.addColorStop(0,n===0?'#ffa080':'#923e34');
      surface.addColorStop(.7,'#592c29');
      surface.addColorStop(1,'#220f15');
      ctx.fillStyle=surface;
      ctx.beginPath();
      ctx.roundRect(-118,-65,236,130,12);
      ctx.fill();ctx.stroke();
      ctx.fillStyle='#30191a';
      ctx.beginPath();ctx.arc(-93,-41,9,0,PI*2);ctx.fill();
      ctx.fillRect(-76,-45,80,7);
      for(let i=0;i<5;i++){
        ctx.fillStyle=i===4?'#ffc5a1':'#ffd7c692';
        ctx.fillRect(-99,i*12-13,[180,128,165,92,46][i],3.2);
      }
      ctx.restore();
    }
  } else if (index === 2) {
    for(let n=0;n<85;n++) {
      ctx.globalAlpha=.36+.25*cos(n*.19);
      ctx.lineWidth=.75;
      ctx.beginPath();
      ctx.ellipse(0,0,117,49+14*sin(n*.084),n*PI/85,0,PI*2);
      ctx.stroke();
    }
  } else if(index === 3) {
    for(let i=-7;i<8;i++) {
      const x=i*24, y=-55-i*10-17*sin(i*.82);
      ctx.globalAlpha=.68;
      line([[x-10,y],[x+1,y-6],[x+12,y],[x+1,y+6],[x-10,y]],true);
      ctx.globalAlpha=.24;
      line([[x-10,y],[x+1,y+6],[x+1,165],[x-10,165]],true);
      ctx.globalAlpha=.66;
      line([[x-10,170],[x-10,y],[x+1,y+6],[x+12,y],[x+12,170]]);
      ctx.globalAlpha=.45;
      line([[x+1,y+6],[x+1,170]]);
    }
  } else if(index === 4) {
    for(let i=0;i<54;i++) {
      ctx.globalAlpha=.55;
      const r=8+i*2.1;
      series(160,t=>{
        const a=t*2*PI;
        const rr=r+6*sin(3*a+i*.11)+3*cos(4*a-i*.12);
        return [rr*cos(a)+9*sin(i*.085),rr*sin(a)];
      });
    }
  } else if(index === 5) {
    ctx.rotate(-.31);
    for(let side=0;side<4;side++) {
      ctx.rotate(PI/2);
      for(let i=-12;i<=12;i++) {
        const x=i*6;
        ctx.globalAlpha=.28+(i%3===0 ? .32 : 0);
        line([[x,-72],[x,-88-Math.abs(i)],[x*1.8,-110-Math.abs(i)*5],[x*1.8,-270]]);
        ctx.fillRect(x-1.5,-83,3,8);
      }
    }
    ctx.globalAlpha=.85;
    ctx.strokeRect(-72,-72,144,144);
    ctx.strokeRect(-64,-64,128,128);
    for(let x=-5;x<=5;x++) for(let y=-5;y<=5;y++){
      ctx.globalAlpha=.18+.6*(.5+.5*sin(x-.2*y)*cos(y*.85));
      ctx.fillRect(x*10-4,y*10-4,8,8);
    }
  } else {
    for(let n=0;n<66;n++) {
      ctx.globalAlpha=.21+.46*(n/66)**5;
      series(180,t=>[(t-.5)*width,165-t*365+34*sin(t*11+n*.035)+n*(.7-.6*sin(t*5))]);
    }
  }
  ctx.restore();
  ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=1;
  const shade=ctx.createLinearGradient(0,-150,0,150);
  shade.addColorStop(0,'#0a090e55');shade.addColorStop(.4,'#0a090e00');
  shade.addColorStop(.75,'#0a090e00');shade.addColorStop(1,'#0a090e70');
  ctx.fillStyle=shade;
  ctx.fillRect(-width/2,-150,width,300);
}

// Prepare the real covers before they enter view, independently of the reveal.
const covers = [...document.querySelectorAll('[data-cover]')];
const fitCovers = new ResizeObserver(entries=>{
  for (const {target} of entries) drawCover(target);
});
const prepareCovers = new IntersectionObserver(entries=>{
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    prepareCovers.unobserve(entry.target);
    fitCovers.observe(entry.target);
  }
},{rootMargin:'240px 0px'});
covers.forEach(canvas=>prepareCovers.observe(canvas));

// One viewport-wide character field. The cards stay in place and interactive
// under the translucent layer, including while the page is still scrolling.
function revealProjects() {
  const overlay = document.createElement('canvas');
  overlay.className='falling-type';
  overlay.setAttribute('aria-hidden','true');
  const w=document.documentElement.clientWidth, h=innerHeight;
  const dpr=Math.min(devicePixelRatio,2);
  overlay.width=Math.round(w*dpr);
  overlay.height=Math.round(h*dpr);
  const ctx=overlay.getContext('2d');
  ctx.scale(dpr,dpr);
  const cell=Math.max(w<650 ? 6 : 7,Math.ceil(Math.sqrt(w*h/27000)));
  const columns=Math.ceil(w/cell), rows=Math.ceil(h/(cell*1.8));
  const dx=w/columns, dy=h/rows;
  const glyphs='·.:-/+!=<>01X7?#%@';
  const clamp=n=>Math.min(1,Math.max(0,n));

  // Rasterize the type once instead of laying out thousands of letters per frame.
  const atlas=document.createElement('canvas');
  const gw=Math.ceil(dx*dpr), gh=Math.ceil(dy*dpr);
  atlas.width=gw*glyphs.length;
  atlas.height=gh;
  const font=atlas.getContext('2d');
  font.font='500 '+Math.floor(gh*.94)+'px Mono, monospace';
  font.textAlign='center';
  font.textBaseline='middle';
  for(let i=0;i<glyphs.length;i++){
    font.fillStyle=i<6?'#84c8bd':i<12?'#81f1d4':'#ecfff9';
    font.fillText(glyphs[i],(i+.5)*gw,gh*.5);
  }

  // Sample all visible images into one low-resolution map. As the user
  // scrolls, the brighter characters follow the artwork until gravity takes over.
  const sample=document.createElement('canvas');
  sample.width=columns;
  sample.height=rows;
  const sampler=sample.getContext('2d',{willReadFrequently:true});
  sampler.imageSmoothingQuality='high';
  let bounds=[], pixels, lastScroll;
  function sampleProjects(){
    lastScroll=scrollY;
    sampler.clearRect(0,0,columns,rows);
    bounds=[];
    for(const cover of covers) {
      const box=cover.getBoundingClientRect();
      if(!box.width || box.bottom<=0 || box.top>=h) continue;
      drawCover(cover);
      bounds.push(box);
      sampler.drawImage(cover,box.left/dx,box.top/dy,box.width/dx,box.height/dy);
    }
    pixels=sampler.getImageData(0,0,columns,rows).data;
  }

  const letters=[];
  for(let col=0;col<columns;col++){
    const release=900+Math.random()*300+100*Math.sin(col*.23);
    for(let row=0;row<rows;row++){
      const x=col*dx,y=row*dy;
      letters.push({
        x,y, pixel:(row*columns+col)*4, seed:Math.random(),
        start:Math.random()*180+125*y/h,
        release:release+Math.random()*190,
        drift:Math.random()*18-9, speed:h*(.85+Math.random()*.65)
      });
    }
  }

  document.body.append(overlay);
  let start, last=-100;
  function frame(time) {
    start ??= time;
    const t=time-start;
    const grid=$('#project-list').getBoundingClientRect();
    if(t>=2180 || reducedMotion.matches || document.hidden || detail.open || film.open ||
       grid.top>innerHeight*.88 || grid.bottom<0 || Math.abs(w-document.documentElement.clientWidth)>20) {
      overlay.remove();
      return;
    }
    requestAnimationFrame(frame);
    if(t-last<30 || (last>=480 && t<800 && lastScroll===scrollY)) return;
    last=t;
    if(lastScroll!==scrollY && t<950) sampleProjects();
    const veil=clamp(t/230)*clamp((1710-t)/560);
    ctx.clearRect(0,0,w,h);
    ctx.globalAlpha=.86*veil;
    ctx.fillStyle='#0d1012';
    ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=.24*veil;
    ctx.strokeStyle='#89c8bc';
    for(const box of bounds){
      ctx.beginPath();
      ctx.roundRect(box.left+.5,box.top+lastScroll-scrollY+.5,box.width-1,box.height-1,12);
      ctx.stroke();
    }
    for(const p of letters) {
      if(t<p.start) continue;
      const fall=Math.max(0,(t-p.release)/710);
      const y=p.y+p.speed*fall*fall;
      if(y>h) continue;
      const k=p.pixel;
      const light=clamp((Math.max(pixels[k],pixels[k+1],pixels[k+2])-20)/122);
      const tone=clamp(.04+p.seed*.32+light*.84);
      const changing=t-p.start<165 || fall>0;
      const char=changing ? Math.floor(Math.random()*glyphs.length) : Math.floor(tone*(glyphs.length-1));
      ctx.globalAlpha=clamp(.11+tone*.9)*clamp((t-p.start)/90)*clamp((1.03-fall)*2.5);
      ctx.drawImage(atlas,char*gw,0,gw,gh,p.x+p.drift*fall,y,dx,dy);
    }
  }
  // Start the animation clock only after the initial artwork has been sampled.
  sampleProjects();
  requestAnimationFrame(frame);
}

// Start once, when the first row reaches the middle portion of the viewport.
const reveal = new IntersectionObserver(entries=>{
  if (!entries.some(e=>e.isIntersecting)) return;
  reveal.disconnect();
  if (!reducedMotion.matches && location.hash!=='#about' && !detail.open && !film.open) revealProjects();
},{rootMargin:'0px 0px -35% 0px'});
reveal.observe($('#project-list'));
