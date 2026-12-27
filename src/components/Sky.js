import React,{useEffect,useRef} from 'react';

// Perspective star field. Depth controls brightness, velocity and pointer response.
export default function Sky({paused=false}){
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current,ctx=el.getContext('2d'),media=matchMedia('(prefers-reduced-motion: reduce)');
    let w,h,frame,visible=false,x=0,y=0,dx=0,dy=0,last=0;
    const stars=Array.from({length:200},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6]);
    function draw(t){
      if(!visible||paused||media.matches)return;
      frame=requestAnimationFrame(draw);
      if(t-last<30)return;
      last=t;x+=(dx-x)*.08;y+=(dy-y)*.08;
      ctx.clearRect(0,0,w,h);
      for(const [a,b,z,p] of stars){
        const scale=1/(2.2-z*1.6);
        const u=(a*w+t*.002*scale+x*scale+w)%w,v=(b*h-t*.004*scale+y*scale+h*10)%h;
        ctx.globalAlpha=(.4+.32*Math.sin(p+t*.001))*scale*.75;
        ctx.fillStyle=p<1?'#ffcb8f':'#ebf7ff';
        ctx.beginPath();ctx.arc(u,v,.35+scale*.78,0,Math.PI*2);ctx.fill();
      }
    }
    function sync(){
      cancelAnimationFrame(frame);
      w=el.clientWidth;h=el.clientHeight;
      const d=Math.min(devicePixelRatio,2);
      el.width=w*d;el.height=h*d;ctx.scale(d,d);draw(performance.now());
    }
    const move=e=>{dx=(e.clientX/innerWidth-.5)*36;dy=(e.clientY/innerHeight-.5)*26};
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});
    io.observe(el);
    const ro=new ResizeObserver(sync);ro.observe(el);
    window.addEventListener('pointermove',move);media.addEventListener('change',sync);
    return ()=>{io.disconnect();ro.disconnect();cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);media.removeEventListener('change',sync)};
  },[paused]);
  return <canvas ref={ref} className="sky" aria-hidden="true"/>;
}
