'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api} from '../../lib/api';
export default function MenuPage(){
 const [items,setItems]=useState<any[]>([]); const [form,setForm]=useState({name:'',category:'',basePrice:''}); const [msg,setMsg]=useState('');
 async function load(){setItems(await api('/api/menu'))} useEffect(()=>{load().catch(e=>setMsg(e.message))},[]);
 async function add(e:any){e.preventDefault();try{await api('/api/menu',{method:'POST',body:JSON.stringify({...form,basePrice:Number(form.basePrice)})});setForm({name:'',category:'',basePrice:''});load();}catch(x:any){setMsg(x.message)}}
 async function toggle(m:any){try{await api(`/api/menu/${m.id}`,{method:'PATCH',body:JSON.stringify({isActive:!m.isActive})});load();}catch(e:any){setMsg(e.message)}}
 async function editPrice(m:any){const p=prompt('New price for '+m.name,m.basePrice); if(!p)return;
   try{await api(`/api/menu/${m.id}`,{method:'PATCH',body:JSON.stringify({basePrice:Number(p)})});load();}catch(e:any){setMsg(e.message)}}
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Menu</h1>{msg&&<p className="card text-red-600 mb-4">{msg}</p>}
 <form onSubmit={add} className="card flex flex-wrap gap-3 mb-6">
   <input className="input flex-1" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
   <input className="input flex-1" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required/>
   <input className="input w-32" type="number" placeholder="Price ৳" value={form.basePrice} onChange={e=>setForm({...form,basePrice:e.target.value})} required/>
   <button className="btn">Add Item</button></form>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map(m=><div key={m.id} className="card">
   <div className="flex justify-between"><b>{m.name}</b><span className={`badge ${m.isActive?'bg-green-100 text-green-800':'bg-slate-200'}`}>{m.isActive?'Active':'Inactive'}</span></div>
   <p className="text-sm text-slate-500">{m.category} · ৳{m.basePrice}</p>
   <div className="flex gap-3 mt-3 text-sm"><button className="underline" onClick={()=>toggle(m)}>{m.isActive?'Deactivate':'Activate'}</button>
   <button className="underline" onClick={()=>editPrice(m)}>Edit price</button></div>
   <p className="text-xs text-slate-400 mt-2">POS only shows active items. Price edits never change old receipts (snapshot).</p></div>)}</div></Shell>;
}
