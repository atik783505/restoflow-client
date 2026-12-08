'use client';
import {useState,useEffect} from 'react'; import {api,saveAuth,API} from '../../lib/api';
export default function Login(){
 const [email,setEmail]=useState('admin@demo.com'); const [password,setPassword]=useState(''); const [err,setErr]=useState(''); const [brand,setBrand]=useState<any>(null);
 useEffect(()=>{const id=process.env.NEXT_PUBLIC_TENANT_ID; if(id) fetch(`${API}/api/tenants/${id}/branding`).then(r=>r.json()).then(setBrand).catch(()=>{});},[]);
 async function submit(e:any){e.preventDefault();try{const d=await api('/api/auth/login',{method:'POST',body:JSON.stringify({email,password})});
  if(!['ADMIN','COUNTER'].includes(d.user.role)){setErr('This account cannot log in to restaurant dashboard');return;}
  saveAuth(d.token,d.user); location.href='/';}catch(x:any){setErr(x.message)}}
 return <main className="min-h-screen flex items-center justify-center p-6"><form onSubmit={submit} className="card w-full max-w-md space-y-4 text-center">
  {brand?.logoUrl&&<img src={brand.logoUrl} alt="" className="w-20 h-20 rounded-full object-cover mx-auto"/>}
  <h1 className="text-2xl font-bold text-[#0B3D2E]">{brand?.name||'Restoflow'}</h1>
  <p className="text-sm text-slate-500">{brand?.slogan||''} {brand?.hqAddress?`· ${brand.hqAddress}`:''}</p>
  {err&&<p className="text-red-600 text-sm">{err}</p>}
  <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
  <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
  <button className="btn w-full">Login</button></form></main>;
}
