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

// Downsample each illustration to a character grid. Its brightness picks the
// glyph density. The characters detach at slightly different times and fall.
function revealCover(canvas) {
  const frame = canvas.parentElement;
  const overlay = document.createElement('canvas');
  const w = frame.clientWidth, h = frame.clientHeight;
  const columns = Math.floor(w/6), rows = Math.ceil(h/10);
  const sample = document.createElement('canvas');
  sample.width=columns; sample.height=rows;
  const sampler=sample.getContext('2d');
  sampler.imageSmoothingQuality='high';
  sampler.drawImage(canvas,0,0,columns,rows);
  const pixels=sampler.getImageData(0,0,columns,rows).data;
  const glyphs=' .:-/+>=?I53AX8#@';
  const letters=[];
  for(let i=0;i<columns*rows;i++) {
    const [r,g,b]=pixels.subarray(4*i,4*i+3);
    const strength=Math.min(1,Math.max(0,(Math.max(r,g,b)-24)/125));
    if (strength<.05 && Math.random()>.06) continue;
    const x=(i%columns+.5)*w/columns, y=(Math.floor(i/columns)+.5)*h/rows;
    letters.push({x,y,level:Math.ceil(strength*(glyphs.length-1)),
      start:Math.random()*220+110*x/w, release:740+Math.random()*380+125*Math.sin(x*.023),
      speed:.0011+Math.random()*.0013, drift:Math.random()*30-15});
  }
  overlay.width=w*2;overlay.height=h*2;
  const ctx=overlay.getContext('2d');
  ctx.scale(2,2);
  ctx.font='500 10px Mono, monospace';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  overlay.className='falling-type';
  frame.append(overlay);
  let startTime, last=-100;
  function draw(time) {
    startTime ??= time;
    const t=time-startTime;
    if(t>1760 || reducedMotion.matches || !frame.clientWidth) {
      overlay.remove();
      return;
    }
    requestAnimationFrame(draw);
    if(t-last<32) return;
    last=t;
    ctx.clearRect(0,0,w,h);
    ctx.globalAlpha=Math.max(0,Math.min(1,(1230-t)/430));
    ctx.fillStyle='#111113';
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#e4fff8';
    for(const p of letters) {
      if(t<p.start) continue;
      const fall=Math.max(0,t-p.release);
      const y=p.y+fall*fall*p.speed;
      if(y>h+8) continue;
      const shifting=t-p.start<180 || fall>0;
      const char=shifting ? Math.floor(Math.random()*glyphs.length) : p.level;
      ctx.globalAlpha=(.2+.8*p.level/glyphs.length)*Math.max(0,1-fall/660);
      ctx.fillText(glyphs[char],p.x+p.drift*fall/400,y);
    }
  }
  draw(performance.now());
}

const reveal = new IntersectionObserver(entries=>{
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.intersectionRatio < .25) continue;
    reveal.unobserve(entry.target);
    drawCover(entry.target);
    if (!reducedMotion.matches) revealCover(entry.target);
    entry.target.classList.remove('pending');
  }
},{threshold:.25});
const fitCovers = new ResizeObserver(entries=>{
  for (const {target} of entries) drawCover(target);
});
const prepareCovers = new IntersectionObserver(entries=>{
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    prepareCovers.unobserve(entry.target);
    fitCovers.observe(entry.target);
  }
},{rootMargin:'120px 0px'});
for(const canvas of document.querySelectorAll('[data-cover]')){
  if (!reducedMotion.matches) canvas.classList.add('pending');
  prepareCovers.observe(canvas);
  reveal.observe(canvas);
}
