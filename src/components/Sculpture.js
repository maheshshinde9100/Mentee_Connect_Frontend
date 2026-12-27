import React, {useEffect, useRef} from 'react';

// Rotate a hypercube in XW and YZ before the two perspective projections.
export default function Sculpture(){
  const canvas=useRef(null);
  useEffect(()=>{
    const el=canvas.current, g=el.getContext('2d');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame, offset=0, visible=false;
    const vertices=Array.from({length:16},(_,i)=>[1,2,4,8].map(bit=>i&bit?1:-1));
    function draw(time){
      const t=reduced.matches ? 0.6:time/6500+offset;
      g.clearRect(0,0,600,380);
      const points=vertices.map(([x,y,z,w])=>{
        const u=x*Math.cos(t)-w*Math.sin(t), v=x*Math.sin(t)+w*Math.cos(t);
        const a=y*Math.cos(t*.7)-z*Math.sin(t*.7), b=y*Math.sin(t*.7)+z*Math.cos(t*.7);
        const scale=90/(1-v/4-b/5);
        return [300+(u*.9-a*.35)*scale,190+(a*.9+u*.35)*scale,scale];
      });
      points.forEach(([x,y,s],i)=>{
        for(const bit of [1,2,4,8]){
          if(i&bit) continue;
          const [u,v]=points[i|bit];
          g.strokeStyle=bit===8?'#ff985f':'#b8e0c8';
          g.globalAlpha=Math.min(1,s/135);
          g.lineWidth=2;
          g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
          for(let k=1;k<12;k++){
            const f=(k+(t*2%1))/12;
            g.fillStyle='#fff6d6';
            g.fillRect(x+(u-x)*f,y+(v-y)*f,3,3);
          }
        }
        g.globalAlpha=1;g.fillStyle=i&8?'#ff985f':'#fff6d6';
        g.beginPath();g.arc(x,y,s/15,0,Math.PI*2);g.fill();
      });
      if(visible&&!reduced.matches)frame=requestAnimationFrame(draw);
    }
    const update=()=>{cancelAnimationFrame(frame);if(visible)draw(performance.now())};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});
    observer.observe(el);
    const move=e=>{offset=e.offsetX/el.clientWidth*.6};
    el.addEventListener('pointermove',move);reduced.addEventListener('change',update);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);el.removeEventListener('pointermove',move);reduced.removeEventListener('change',update)};
  },[]);
  return <canvas className="sculpture" ref={canvas} width="600" height="380" aria-hidden="true"/>;
}
