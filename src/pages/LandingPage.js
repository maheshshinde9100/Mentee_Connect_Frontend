import MenteeConnectLogo from '../MenteeConnectLogo';
import React, {useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext';
import {useTheme} from '../contexts/ThemeContext';
import {ArrowUpRight, Eclipse} from 'lucide-react';

function Orbit(){
  const ref = useRef(null);
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas.getContext('2d');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const points=[];
    for(let i=0;i<420;i++){
      const t=i*Math.PI/210;
      for(let j=0;j<18;j++){
        const v=j*Math.PI/9, radius=145+62*Math.cos(3*t)+26*Math.cos(v);
        points.push([radius*Math.cos(2*t),radius*Math.sin(2*t),75*Math.sin(3*t)+26*Math.sin(v),j]);
      }
    }
    let frame, tilt=0;
    const move=e=>{tilt=e.offsetX/canvas.clientWidth-.5};
    function draw(ms){
      const angle=motion.matches ? 0.45:ms*.00018+tilt;
      const c=Math.cos(angle),s=Math.sin(angle);
      ctx.clearRect(0,0,600,600);
      const cloud=points.map(([x,y,z,j])=>{
        const u=x*c-y*s,w=x*s+y*c;
        return [u,w*.81-z*.586,w*.586+z*.81,j];
      }).sort((a,b)=>a[2]-b[2]);
      for(const [x,y,z,j] of cloud){
        const scale=700/(700-z);
        ctx.fillStyle=j<4?'#ff8249':j<10?'#8fd2b4':'#f5efd9';
        ctx.globalAlpha=.57+z/490;
        ctx.beginPath();
        ctx.arc(300+x*scale,300+y*scale,1.75*scale,0,Math.PI*2);
        ctx.fill();
      }
      if(!motion.matches) frame=requestAnimationFrame(draw);
    }
    canvas.addEventListener('pointermove',move);
    draw(0);
    return ()=>{cancelAnimationFrame(frame);canvas.removeEventListener('pointermove',move)};
  },[]);
  return <canvas aria-hidden="true" width="600" height="600" ref={ref}/>;
}

export default function LandingPage(){
  const {isAuthenticated,user}=useAuth();
  const {toggleTheme}=useTheme();
  const dashboard=isAuthenticated && user?.role && '/'+(user.role==='MENTEE'?'student':user.role.toLowerCase())+'/dashboard';
  return <div className="folio">
    <header><MenteeConnectLogo/><nav>
      <Link to="/about">About</Link><Link to="/contact">Contact</Link>
      <button aria-label="Switch theme" onClick={toggleTheme}><Eclipse size={19}/></button>
      <Link to={dashboard||'/login'}>{dashboard?'Dashboard':'Sign in'}</Link>
    </nav></header>
    <section>
      <article><small>MENTORSHIP PROGRAM</small>
        <h1>Make the next<br/><i>step clear.</i></h1>
        <p>Meet with your mentor, keep track of assignments and return to session notes when you get stuck.</p>
        <Link className="entry" to={dashboard||'/register'}>{dashboard?'Open dashboard':'Create account'} <ArrowUpRight/></Link>
      </article>
      <figure><Orbit/><figcaption>MENTEECONNECT</figcaption></figure>
    </section>
    <footer>{[['Students','Review tasks and ask questions about your mentor’s notes.'],['Mentors','Share study material and follow each student’s progress.'],['Administrators','Organize batches, assign mentors and review attendance.']].map(([name,copy],i)=>
      <div key={name}><small>0{i+1}</small><h2>{name}</h2><p>{copy}</p></div>)}</footer>
  </div>
}


