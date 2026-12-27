import React,{useEffect,useState} from 'react';
import api from '../services/api';
import {useAuth} from '../contexts/AuthContext';

const tools={
  ask:['Ask my mentor','Ask a question about your mentor’s published material.',1500,'Ask'],
  match:['Find a mentor','Describe the skills you have and what you want to learn.',1500,'Find matches'],
  publish:['Study library','Share text with all students currently assigned to you.',24000,'Publish notes'],
  notes:['Session notes','Paste an authorized transcript to draft a summary, decisions and actions.',32000,'Draft notes']
};
const errors={403:'This action requires a different role.',409:'You need an assigned mentor first.',429:'Gemini quota reached. Try again later.',502:'Gemini could not process the request.',503:'The server needs a Gemini API key.'};

function Tool({mode}){
  const [label,hint,max,action]=tools[mode];
  const [body,setBody]=useState('');
  const [title,setTitle]=useState('');
  const [busy,setBusy]=useState(false);
  const [history,setHistory]=useState([]);
  const [library,setLibrary]=useState([]);
  const [error,setError]=useState('');
  async function refresh(){
    try{setLibrary((await api.get('/study/library',{skipCache:true})).data)}
    catch{setError('Unable to load published notes.')}
  }
  useEffect(()=>{if(mode==='publish')refresh()},[mode]);
  async function remove(item){
    if(!window.confirm('Withdraw “'+item.title+'” from all assigned students?'))return;
    try{await api.delete('/study/library/'+item.id);await refresh()}
    catch{setError('Unable to withdraw these notes.')}
  }
  async function submit(e){
    e.preventDefault();setBusy(true);setError('');
    try{
      const {data}=await api.post('/study/'+mode,{text:body,title},{timeout:90000});
      const result={...data,question:mode==='ask'?body:null};
      setHistory(old=>mode==='ask'?[result,...old]:[result]);
      if(mode==='publish'){setTitle('');await refresh()}
      if(mode==='ask'||mode==='publish')setBody('');
    }catch(e){setError(errors[e.response?.status]||'Request failed. Check the input and connection.')}
    finally{setBusy(false)}
  }
  async function fileChanged(e){
    const file=e.target.files[0];if(!file)return;
    e.target.value='';
    try{
      const value=file.size<=4*max?await file.text():'';
      if(!value.trim()||value.length>max)throw Error();
      setBody(value);setError('');
      if(mode==='publish')setTitle(file.name.slice(0,100));
    }catch{setError('Choose a readable, nonempty text file up to '+max+' characters.')}
  }
  return <section className="max-w-3xl">
    <h1 className="page-title">{label}</h1>
    <form className="card card-pad grid gap-4 my-5" onSubmit={submit}>
      {mode==='publish'&&<input className="input" required disabled={busy} aria-label="Note title" maxLength={100} value={title} placeholder="Note title" onChange={e=>setTitle(e.target.value)}/>}
      <label>{hint}<textarea className="input mt-3" required disabled={busy} rows={max>1500?8:3} maxLength={max} value={body} onChange={e=>setBody(e.target.value)}/></label>
      {max>1500&&<label className="text-sm">Text or Markdown file <input className="max-w-full" type="file" accept=".txt,.md" disabled={busy} onChange={fileChanged}/></label>}
      <p className="muted text-xs">Google Gemini processes submissions and relevant notes or mentor skills. Free-tier data may be used for product improvement. Remove private details and verify generated answers.</p>
      <div className="flex justify-between items-center"><span className="stamp">{body.length} / {max}</span>
        <button className="btn-primary" disabled={busy||!body.trim()}>{busy?'Working…':action}</button></div>
      {error&&<p role="alert" className="alert-error">{error}</p>}
    </form>
    <div aria-live="polite">{history.map((result,i)=><article key={i} className="card card-pad mb-4">
      {result.question&&<p className="font-semibold mb-4 break-words">{result.question}</p>}
      <p className="whitespace-pre-wrap break-words">{result.text}</p>
      {!!result.sources?.length&&<p className="muted mt-3 text-sm">{result.sources.join(' · ')}</p>}
      {mode==='notes'&&<a className="link inline-block mt-4" download="session-notes.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(result.text)}>Download draft</a>}
    </article>)}</div>
    {mode==='publish'&&<><h2 className="section-title">Published notes</h2>
      {library.map(n=><div key={n.id} className="flex items-center justify-between border-b py-3 gap-3">
        <span className="break-all">{n.title} · {n.sections} sections</span><button className="btn-secondary" onClick={()=>remove(n)}>Withdraw</button></div>)}</>}
  </section>
}
export default function Study(){
  const {user}=useAuth();
  const choices={ADMIN:['notes'],MENTOR:['publish']}[user.role]||['ask','match'];
  const [mode,setMode]=useState(choices[0]);
  return <>{choices.length>1&&<nav className="flex flex-wrap gap-2 mb-6">{choices.map(k=><button key={k} className={mode===k?'btn-primary':'btn-secondary'} onClick={()=>setMode(k)}>{tools[k][0]}</button>)}</nav>}
    <Tool key={mode} mode={mode}/></>;
}
