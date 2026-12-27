import React,{useEffect,useState} from 'react';
import api from '../../services/api';

export default function Work(){
  const [work,setWork]=useState(null);
  const [tab,setTab]=useState('tasks');
  const [error,setError]=useState('');
  const [saving,setSaving]=useState(false);
  async function load(){
    try{setWork((await api.get('/work',{skipCache:true})).data);setError('')}
    catch{setError('Could not load your work.')}
  }
  useEffect(()=>{load()},[]);
  async function progress(id,status){
    setSaving(true);
    try{await api.patch('/work/tasks/'+id,{status});await load()}
    catch{setError('Could not update this task. Refresh and try again.')}
    finally{setSaving(false)}
  }
  const rows=[...(work?.[tab]||[])].sort((a,b)=>tab==='tasks'?String(a.dueDate).localeCompare(String(b.dueDate)):String(b.date||b.createdAt).localeCompare(String(a.date||a.createdAt)));
  return <section>
    <h1 className="page-title">My work</h1>
    <nav className="flex gap-2 my-5 flex-wrap">{['tasks','updates','attendance'].map(key=>
      <button className={(tab===key?'btn-primary':'btn-secondary')+' capitalize'} key={key} onClick={()=>setTab(key)}>{key} {work?.[key]?.length}</button>)}</nav>
    {error&&<p className="alert-error">{error} <button onClick={load}>Refresh</button></p>}
    {!work&&!error&&'Loading…'}
    {work&&!rows.length&&<p>No {tab} recorded yet.</p>}
    {rows.map(row=><article key={row.id} className="card card-pad mb-3">
      <div className="stamp muted">{row.dueDate?'Due '+row.dueDate:row.date||row.createdAt?.slice(0,10)} {row.status?.replaceAll('_',' ')}</div>
      <h2 className="section-title my-2">{row.title||row.topic}</h2>
      <p className="whitespace-pre-wrap break-words">{row.content||row.description}</p>
      {row.feedback&&<p className="my-3">Feedback — {row.feedback}</p>}
      {row.links?.filter(s=>/^https?:\/\//i.test(s)).map((link,i)=><a key={i} className="link block break-all" href={link} target="_blank" rel="noreferrer">{link}</a>)}
      {tab==='tasks'&&row.status!=='COMPLETED'&&<div className="flex flex-wrap gap-2 mt-4">
        {row.status!=='IN_PROGRESS'&&<button disabled={saving} className="btn-secondary" onClick={()=>progress(row.id,'IN_PROGRESS')}>Start task</button>}
        <button disabled={saving} className="btn-primary" onClick={()=>progress(row.id,'COMPLETED')}>Mark complete</button>
      </div>}
    </article>)}
  </section>
}
