import React,{useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowLeft,ArrowUpRight,Pause,Play,Menu,X} from 'lucide-react';
import MenteeConnectLogo from '../MenteeConnectLogo';
import {useAuth} from '../contexts/AuthContext';
import Sky from '../components/Sky';

const chapters=[
  ['rise','Discover','Find your','direction.','Explore mentors who share your interests and turn your goals into a plan you can follow.'],
  ['path','Connect','Learn','together.','Message your mentor, meet face to face on video and bring your toughest questions to each session.'],
  ['peak','Progress','See how far','you’ve come.','Follow your assignments, revisit session notes and keep a record of the skills you build.']
];
export default function LandingPage(){
  const {user,isAuthenticated}=useAuth();
  const [index,select]=useState(0),[paused,pause]=useState(false),[menu,open]=useState(false);
  const touch=useRef(null);
  const dashboard=isAuthenticated&&user?.role&&'/'+(user.role==='MENTEE'?'student':user.role.toLowerCase())+'/dashboard';
  const [,,title,accent,copy]=chapters[index];
  const step=n=>select(i=>(i+n+3)%3);
  return <div className={'summit'+(paused?' still':'')} onKeyDown={e=>{
    if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='Escape')open(false);
  }} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{
    const diff=e.changedTouches[0].clientX-touch.current;if(Math.abs(diff)>70)step(diff<0?1:-1);
  }}>
    {chapters.map(([file],i)=><img key={file} alt="" src={'/'+file+'.png'} className={'vista '+(index===i?'shown':'')} fetchpriority={i?'low':'high'}/>)}
    <Sky paused={paused}/>
    <header>
      <Link to="/"><MenteeConnectLogo/></Link>
      <nav className={menu?'open':''}>
        <button onClick={()=>{select(0);open(false)}}>Home</button>
        <Link to="/about">About</Link><Link to="/contact">Contact</Link>
      </nav>
      <Link className="signin" to={dashboard||'/login'}>{dashboard?'Dashboard':'Sign in'}<ArrowUpRight size={17}/></Link>
      <button className="hamburger" aria-label="Menu" aria-expanded={menu} onClick={()=>open(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>
    <main aria-live="polite">
      <div key={index} className="reveal">
        <div className="kicker">Student mentorship</div>
        <h1>{title}<br/><em>{accent}</em></h1>
        <p>{copy}</p>
      </div>
      <Link className="start" to={dashboard||'/register'}>{dashboard?'Open dashboard':'Get started'}<ArrowRight size={20}/></Link>
    </main>
    <footer>
      <div className="chapters">{chapters.map(([file,name],i)=><button key={file} aria-pressed={i===index} onClick={()=>select(i)}><small>0{i+1}</small>{name}</button>)}</div>
      <div className="controls">
        <button aria-label={paused?'Resume motion':'Pause motion'} onClick={()=>pause(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
        <button aria-label="Previous chapter" onClick={()=>step(-1)}><ArrowLeft/></button>
        <button aria-label="Next chapter" onClick={()=>step(1)}><ArrowRight/></button>
      </div>
    </footer>
  </div>
}
