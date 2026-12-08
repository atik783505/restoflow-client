'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api} from '../../lib/api';
export default function BranchesPage(){
 const [branches,setBranches]=useState<any[]>([]); const [form,setForm]=useState({name:'',address:'',phone:''}); const [msg,setMsg]=useState('');
 async function load(){setBranches(await api('/api/branches'))} useEffect(()=>{load().catch(e=>setMsg(e.message))},[]);
 async function add(e:any){e.preventDefault();try{await api('/api/branches',{method:'POST',body:JSON.stringify(form)});load();}catch(x:any){setMsg(x.message)}}
 async function archive(b:any){try{await api(`/api/branches/${b.id}/${b.isArchived?'unarchive':'archive'}`,{method:'POST'});load();}catch(e:any){setMsg(e.message)}}
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Branches</h1>{msg&&<p className="card text-red-600 mb-4">{msg}</p>}
 <form onSubmit={add} className="card flex flex-wrap gap-3 mb-6">
  <input className="input flex-1" placeholder="Branch name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
  <input className="input flex-1" placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
  <input className="input" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
  <button className="btn">Add Branch</button></form>
 <div className="grid sm:grid-cols-2 gap-4">{branches.map(b=><div key={b.id} className="card">
   <div className="flex justify-between"><b>{b.name}</b><span className={`badge ${b.isArchived?'bg-slate-200':'bg-green-100 text-green-800'}`}>{b.isArchived?'Archived':'Active'}</span></div>
   <p className="text-sm text-slate-500">{b.address||''} {b.phone||''}</p><p className="font-mono text-xs mt-1">{b.id}</p>
   <button className="underline text-sm mt-3" onClick={()=>archive(b)}>{b.isArchived?'Unarchive':'Archive branch'}</button>
   <p className="text-xs text-slate-400">Archived branches cannot take new orders/bookings, but stay in historical reports. Never hard-deleted.</p></div>)}</div></Shell>;
}
