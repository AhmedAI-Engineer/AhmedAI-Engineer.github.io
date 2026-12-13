'use strict';

// This educational overlay is traced specifically for the supplied portrait.
// It has no live inference, tracking, microphone or camera access.
(() => {
  const hero = document.querySelector('.hero');
  const button = hero.querySelector('.vision');
  const mesh = document.getElementById('mesh');
  const svg = 'http://www.w3.org/2000/svg';
  const rows = [
    [[395,262],[527,218],[651,251]],
    [[341,352],[413,338],[486,351],[529,364],[575,348],[662,342],[716,354]],
    [[348,415],[406,395],[454,382],[496,397],[529,407],[565,397],[620,382],[661,394],[718,409]],
    [[362,480],[422,439],[460,411],[510,443],[529,422],[558,445],[617,411],[661,438],[702,481]],
    [[397,548],[442,498],[479,483],[523,486],[568,484],[617,494],[670,542]],
    [[418,597],[453,548],[503,533],[531,538],[554,533],[599,546],[645,596]],
    [[456,636],[487,570],[527,580],[568,573],[605,632]],
    [[500,669],[529,622],[570,662]],
    [[534,691]]
  ];
  function line(p,q){ return 'M'+p+'L'+q; }
  const connections = [];
  rows.forEach((row,i) => {
    const below = rows[i+1];
    for(let j=1;j<row.length;j++) connections.push(line(row[j-1],row[j]));
    if (!below) return;
    let a=0,b=0;
    connections.push(line(row[0],below[0]));
    while (a<row.length-1 || b<below.length-1) {
      if (b===below.length-1 || (a<row.length-1 && Math.abs(row[a+1][0]-below[b][0])<Math.abs(row[a][0]-below[b+1][0]))) a++;
      else b++;
      connections.push(line(row[a],below[b]));
    }
  });
  const path = document.createElementNS(svg,'path');
  path.setAttribute('d',connections.join(''));
  mesh.append(path);
  for (const [x,y] of rows.flat()) {
    const dot = document.createElementNS(svg,'circle');
    dot.setAttribute('cx',x);
    dot.setAttribute('cy',y);
    dot.setAttribute('r',5.3);
    mesh.append(dot);
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    const active = hero.classList.toggle('scanning');
    button.setAttribute('aria-pressed', String(active));
  });

  // A perspective projection of a gently twisting sheet of dots.
  const canvas = hero.querySelector('.field');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const mobile = matchMedia('(max-width: 760px)');
  let width=0, height=0, center=0, span=0, level=0, viewHeight=0;
  let tick=0, last=0, raf=0, visible=true;
  let targetX=0, targetY=0, driftX=0, driftY=0;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  const colors = ['#0b47e9','#1a63ff','#227bff','#4cbaff','#a1eaff'];
  function resize() {
    const box = canvas.getBoundingClientRect();
    const portrait = hero.querySelector('.portrait').getBoundingClientRect();
    width = box.width;
    height = box.height;
    center = portrait.x + portrait.width/2 - box.x;
    viewHeight = portrait.height;
    level = portrait.bottom - box.top;
    span = Math.max(portrait.width, mobile.matches ? width*.79 : width*.36);
    const pixelRatio = Math.min(2,devicePixelRatio||1);
    canvas.width = Math.round(width*pixelRatio);
    canvas.height = Math.round(height*pixelRatio);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    paint();
  }
  function paint() {
    ctx.clearRect(0,0,width,height);
    const small = mobile.matches;
    const amplitude = viewHeight * (small ? .96 : 1);
    const count = small ? 116 : 192;
    const rows = small ? 29 : 40;
    const dotUnit = clamp(span/555,.69,1.46);
    const xShift = driftX*.03;
    const time=tick;
    const active = hero.classList.contains('scanning');
    const leftLimit = small ? -1.04 : -1.02;
    const rightLimit = Math.min(1.55,(width-center)/span+.32);
    for(let row=0; row<rows; row++) {
      const depth = row/(rows-1);
      const z = depth*2-1;
      const scale = 1/(1.05-.15*z);
      const perspective = .46 + .54*depth;
      const v = Math.sin(z*2.4+time*.32);
      let lastColor=-1;
      for(let j=0; j<count; j++){
        const u = leftLimit + (rightLimit-leftLimit)*j/(count-1);
        const nx = u*scale + xShift*depth + .017*Math.sin(time*.67+3*u+z);
        const x = center + nx*span;
        if(x < -2 || x>width+2) continue;
        const phase = 5.8*nx + .82*z + time*.42;
        const arch = .232*Math.exp(-Math.pow((nx+.473+.025*v)/.27,2));
        const rise = .54/(1+Math.exp(-11*(nx-.398)));
        const wave = .035*Math.sin(phase) + .017*Math.cos(3*phase+time*.45);
        const fold = z*(.082+.05*Math.sin(phase+time*.12)) + .047*Math.sin(z*2.25+phase);
        const y = level-amplitude*(.062 + arch + rise + wave + fold + driftY*.045*depth);
        if(y>height+2 || y<0)continue;
        const safeSpace = small ? 1 : clamp((x - width*.437)/(width*.105),0,1);
        const fade = safeSpace * clamp((u-leftLimit)*3,0,1) * clamp((nx+1.04)*2.6,0,1);
        const edge = Math.pow(Math.sin(depth*Math.PI),.62);
        const alpha = fade*(.18+edge*.69)*perspective;
        const inside = Math.abs(nx)<.42 && y>level-viewHeight*.323;
        const ink = inside ? (z>.42?4:3) : (depth<.28?2:depth<.66?1:0);
        if(ink!==lastColor){ ctx.fillStyle=colors[ink];lastColor=ink; }
        ctx.globalAlpha=Math.min(1,alpha * (active?1.24:1));
        const size=dotUnit*(1.37+depth*1.35);
        ctx.beginPath();
        ctx.arc(x,y,size*.5,0,Math.PI*2);
        ctx.fill();
      }
    }
    ctx.globalAlpha=1;
  }
  function frame(now) {
    if (now-last>=32) {
      tick+=Math.min(now-last,64)*.001;
      last=now;
      driftX+=(targetX-driftX)*.13;
      driftY+=(targetY-driftY)*.13;
      paint();
    }
    raf=requestAnimationFrame(frame);
  }
  function update() {
    cancelAnimationFrame(raf);
    if (visible && !document.hidden && motion.matches) raf=requestAnimationFrame(frame);
    else paint();
  }
  hero.addEventListener('pointermove', e=>{
    if (e.pointerType!=='mouse' || !motion.matches) return;
    targetX=clamp((e.clientX-center)/span,-1,1);
    targetY=clamp(1-2*e.clientY/height,-1,1);
  });
  hero.addEventListener('pointerleave',()=>{targetX=targetY=0});
  if ('IntersectionObserver' in window) new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(hero);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',update);
  motion.addEventListener('change',update);
  resize();
  update();
})();
