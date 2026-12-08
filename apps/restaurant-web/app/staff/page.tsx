'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api} from '../../lib/api';
export default function StaffPage(){
 const [staff,setStaff]=useState<any[]>([]); const [branches,setBranches]=useState<any[]>([]); const [msg,setMsg]=useState('');
 const [form,setForm]=useState({name:'',branchId:'',type:'GENERAL',email:'',password:'',phone:'',homeAddress:'',designation:'',notes:'',avatarUrl:''});
 async function load(){setStaff(await api('/api/staff')); const b=await api('/api/branches'); setBranches(b); if(b[0]) setForm(f=>({...f,branchId:f.branchId||b[0].id}));}
 useEffect(()=>{load().catch(e=>setMsg(e.message))},[]);
 async function add(e:any){e.preventDefault();try{await api('/api/staff',{method:'POST',body:JSON.stringify(form)});setMsg('Staff created');load();}catch(x:any){setMsg(x.message)}}
 async function transfer(s:any){const bid=prompt('New branch ID (see Branches page)',s.branchId); if(!bid)return;
   try{await api(`/api/staff/${s.id}`,{method:'PATCH',body:JSON.stringify({branchId:bid})});load();}catch(e:any){setMsg(e.message)}}
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Staff</h1>{msg&&<p className="card mb-4 text-sm">{msg}</p>}
 <form onSubmit={add} className="card grid sm:grid-cols-2 gap-3 mb-6">
   <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
   <select className="input" value={form.branchId} onChange={e=>setForm({...form,branchId:e.target.value})}>{branches.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select>
   <select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>GENERAL</option><option>COUNTER</option></select>
   <input className="input" placeholder="Designation (Waiter/Chef/Counter)" value={form.designation} onChange={e=>setForm({...form,designation:e.target.value})}/>
   <input className="input" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
   <input className="input" placeholder="Home address" value={form.homeAddress} onChange={e=>setForm({...form,homeAddress:e.target.value})}/>
   <input className="input" placeholder="Avatar URL (EdgeStore staffAvatars, or paste URL)" value={form.avatarUrl} onChange={e=>setForm({...form,avatarUrl:e.target.value})}/>
   <input className="input" placeholder="Notes" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
   {form.type==='COUNTER'&&<><input className="input" placeholder="Login email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
   <input className="input" type="password" placeholder="Login password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/></>}
   <p className="text-xs text-slate-500 sm:col-span-2">COUNTER gets login credentials. GENERAL is roster/profile only — no account, cannot log in.</p>
   <button className="btn sm:col-span-2">Add Staff</button></form>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{staff.map(s=><div key={s.id} className="card">
   <div className="flex gap-3 items-center">{s.avatarUrl&&<img src={s.avatarUrl} alt="" className="w-12 h-12 rounded-full object-cover"/>}
   <div><b>{s.name}</b><div className="text-xs">{s.role} · {s.designation||''}</div></div></div>
   <p className="text-sm text-slate-500 mt-2">{s.phone||''}<br/>{s.homeAddress||''}<br/>{s.notes||''}</p>
   <button className="underline text-sm mt-2" onClick={()=>transfer(s)}>Transfer branch</button>
   <p className="text-xs text-slate-400">Transfer never rewrites who handled past orders.</p></div>)}</div></Shell>;
}
