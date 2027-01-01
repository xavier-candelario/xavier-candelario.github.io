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

// Prepare the project artwork just before it enters view.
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

