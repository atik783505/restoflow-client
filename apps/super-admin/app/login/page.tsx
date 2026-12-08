'use client';
import {useState} from 'react'; import {api,saveAuth} from '../../lib/api';
export default function Login(){
 const [email,setEmail]=useState('super@restoflow.app'); const [password,setPassword]=useState(''); const [err,setErr]=useState('');
 async function submit(e:any){e.preventDefault();try{const d=await api('/api/auth/login',{method:'POST',body:JSON.stringify({email,password})});
  if(d.user.role!=='SUPER_ADMIN'){setErr('Only SUPER_ADMIN can use this app');return;} saveAuth(d.token,d.user); location.href='/';}catch(x:any){setErr(x.message)}}
 return <main className="min-h-screen flex items-center justify-center p-6"><form onSubmit={submit} className="card w-full max-w-md space-y-4">
  <h1 className="text-2xl font-bold text-[#0B3D2E]">Restoflow <span className="text-[#F97316]">Super Admin</span></h1>
  {err&&<p className="text-red-600 text-sm">{err}</p>}
  <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
  <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
  <button className="btn w-full">Login</button></form></main>;
}
