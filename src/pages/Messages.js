import React,{useState,useEffect,useRef,useCallback} from 'react';
import {useAuth} from '../contexts/AuthContext';
import {useCall} from '../context/CallContext';
import api from '../services/api';
import {Video,Send,ChevronLeft} from 'lucide-react';

export function useUnread(){
  const [counts,setCounts]=useState({});
  useEffect(()=>{
    let active=true, version=0;
    async function refresh(){
      if(document.hidden)return;
      const request=++version;
      try{
        const {data}=await api.get('/messages/unread',{skipCache:true});
        if(active && request===version)setCounts(Object.fromEntries(data.map(row=>[row.sender,row.total])));
      }catch{/* Preserve counts on network interruption. */}
    }
    refresh();
    const timer=setInterval(refresh,30000);
    window.addEventListener('inbox-change',refresh);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{active=false;clearInterval(timer);window.removeEventListener('inbox-change',refresh);document.removeEventListener('visibilitychange',refresh)};
  },[]);
  return counts;
}

function Thread({peer,back}){
  const {user}=useAuth();
  const {startCall,activeRoom,connected}=useCall();
  const [rows,setRows]=useState([]);
  const [draft,setDraft]=useState('');
  const [more,setMore]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const bottom=useRef(null), oldest=useRef(null);
  const url='/messages/'+peer.id;
  const merge=useCallback(items=>setRows(prev=>Array.from(new Map([...prev,...items].map(m=>[m.id,m])).values()).sort((a,b)=>a.id.localeCompare(b.id))),[]);
  const load=useCallback(async(before)=>{
    if(document.hidden)return;
    try{
      const {data}=await api.get(url,{params:{before},skipCache:true});
      if(before || !oldest.current){
        oldest.current=data[data.length-1]?.id;
        setMore(data.length===50);
      }
      merge(data);
      setError('');
    }catch(e){
      if(e.response?.status===403){setRows([]);setMore(false);oldest.current=null;}
      setError('Conversation unavailable. Check your connection or assignment.');
    }
  },[url,merge]);
  useEffect(()=>{
    const refresh=e=>{if(!e.detail || e.detail===peer.id)load()};
    load();
    window.addEventListener('inbox-change',refresh);
    document.addEventListener('visibilitychange',refresh);
    const timer=setInterval(()=>load(),connected?45000:8000);
    return ()=>{clearInterval(timer);window.removeEventListener('inbox-change',refresh);document.removeEventListener('visibilitychange',refresh)};
  },[load,connected,peer.id]);
  const last=rows[rows.length-1];
  useEffect(()=>{
    bottom.current?.scrollIntoView({block:'nearest'});
    if(last && !document.hidden)api.post(url+'/read',null,{params:{through:last.id}})
      .then(()=>window.dispatchEvent(new CustomEvent('inbox-change',{detail:'read'}))).catch(()=>{});
  },[last?.id,url]);
  async function send(e){
    e.preventDefault();
    if(!draft.trim()||busy)return;
    setBusy(true);
    try{
      const {data}=await api.post(url,{text:draft});
      merge([data]);setDraft('');setError('');
    }catch{setError('Message not sent. Your draft is still here.')}
    finally{setBusy(false)}
  }
  const canCall=user.role!=='ADMIN'&&peer.role!=='ADMIN';
  return <section className="thread">
    <header><button onClick={back} aria-label="Back to contacts"><ChevronLeft/></button>
      <div className="flex-1"><strong>{peer.name}</strong><p className="muted text-xs">{peer.role.toLowerCase()}</p></div>
      {canCall&&<button className="btn-secondary" disabled={!!activeRoom||!connected} onClick={()=>startCall([peer.id],'Mentoring session')}><Video size={16}/>{connected?'Meet':'Connecting'}</button>}
    </header>
    <div className="history" role="log" aria-label="Messages">
      {more&&<button className="link" onClick={()=>load(oldest.current)}>Older messages</button>}
      {!rows.length&&!error&&<p className="muted">Start a conversation with {peer.name}.</p>}
      {rows.map(m=><div key={m.id} className={m.sender===user.id?'bubble own':'bubble'}>{m.text}
        <time dateTime={m.sentAt}>{new Date(m.sentAt).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})}</time></div>)}
      <div ref={bottom}/>
    </div>
    {error&&<p className="alert-error" role="alert">{error}</p>}
    <form onSubmit={send}><textarea aria-label="Message" placeholder="Write a message" rows={2} maxLength={4000} disabled={busy}
      onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing)send(e)}}
      className="input" value={draft} onChange={e=>setDraft(e.target.value)}/>
      <button aria-label="Send" className="btn-primary" disabled={!draft.trim()||busy}><Send size={18}/></button>
    </form>
  </section>;
}

export default function Messages(){
  const [people,setPeople]=useState(null);
  const [peer,setPeer]=useState(null);
  const [search,setSearch]=useState('');
  const unread=useUnread();
  useEffect(()=>{api.get('/messages',{skipCache:true}).then(r=>setPeople(r.data)).catch(()=>setPeople(false))},[]);
  return <div className={'card inbox '+(peer?'reading':'')}>
    <aside><h1 className="page-title">Messages</h1>
      <input className="input my-4" type="search" aria-label="Find a contact" placeholder="Find a contact" value={search} onChange={e=>setSearch(e.target.value)}/>
      {people===null?'Loading contacts…':people===false?'Unable to load contacts.':!people.length?'No contacts assigned.':
        people.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())).map(p=>
        <button key={p.id} aria-pressed={peer?.id===p.id} onClick={()=>setPeer(p)}>
          <strong>{p.name}</strong>{unread[p.id]>0&&<b>{unread[p.id]}</b>}<small>{p.role.toLowerCase()}</small>
        </button>)}
    </aside>
    {peer?<Thread key={peer.id} peer={peer} back={()=>setPeer(null)}/>:<div className="choose muted">Choose a contact to read your messages.</div>}
  </div>;
}
