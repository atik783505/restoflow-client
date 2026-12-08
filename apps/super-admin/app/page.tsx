'use client';
import {useEffect,useState} from 'react'; import {api,currentUser,logout} from '../lib/api';
export default function Page(){
 const [tenants,setTenants]=useState<any[]>([]); const [msg,setMsg]=useState('');
 const [form,setForm]=useState({name:'',logoUrl:'',hqAddress:'',subdomain:'',slogan:''});
 const [admin,setAdmin]=useState({tenantId:'',name:'',email:'',password:''});
 async function load(){ try{setTenants(await api('/api/super/tenants'));}catch(e:any){ if(e.message.includes('token')||e.message.includes('Forbidden')) location.href='/login'; else setMsg(e.message);} }
 useEffect(()=>{ if(!currentUser()){location.href='/login';return;} load(); },[]);
 async function createTenant(e:any){e.preventDefault();try{await api('/api/super/tenants',{method:'POST',body:JSON.stringify(form)});setMsg('Tenant created');load();}catch(x:any){setMsg(x.message)}}
 async function createAdmin(e:any){e.preventDefault();try{await api(`/api/super/tenants/${admin.tenantId}/admin`,{method:'POST',body:JSON.stringify(admin)});setMsg('Initial ADMIN created (password hashed server-side)');}catch(x:any){setMsg(x.message)}}
 return <div className="flex min-h-screen">
  <aside className="w-64 bg-[#0B3D2E] text-white p-6 hidden md:block">
    <div className="text-xl font-bold">RESTOFLOW</div><div className="text-orange-300 text-sm mb-8">Super Admin</div>
    <nav className="space-y-3"><div className="bg-[#F97316] rounded-lg px-3 py-2 font-semibold">Tenants</div></nav>
    <button onClick={logout} className="mt-10 text-sm underline">Logout</button>
  </aside>
  <main className="flex-1 p-6 space-y-6 max-w-6xl">
    <h1 className="text-3xl font-bold text-[#0B3D2E]">Restaurant Tenants</h1>
    {msg&&<p className="card text-sm">{msg}</p>}
    <section className="grid md:grid-cols-2 gap-6">
      <form onSubmit={createTenant} className="card space-y-3"><h2 className="font-bold text-lg">Create tenant</h2>
        {(['name','logoUrl','hqAddress','subdomain','slogan'] as const).map(k=>(
          <input key={k} className="input" placeholder={k==='logoUrl'?'Logo URL (EdgeStore upload, or paste URL)':k} value={(form as any)[k]} onChange={e=>setForm({...form,[k]:e.target.value})} required={k!=='slogan'}/>))}
        <p className="text-xs text-slate-500">Logo: upload via EdgeStore bucket <b>tenantLogos</b> when keys are set; otherwise paste a logo URL. Only the URL is sent to Express.</p>
        <button className="btn">Create Tenant</button></form>
      <form onSubmit={createAdmin} className="card space-y-3"><h2 className="font-bold text-lg">Create initial ADMIN</h2>
        <select className="input" value={admin.tenantId} onChange={e=>setAdmin({...admin,tenantId:e.target.value})} required>
          <option value="">Select tenant</option>{tenants.map(t=><option key={t.id} value={t.id}>{t.name} ({t.subdomain})</option>)}</select>
        <input className="input" placeholder="Admin name" value={admin.name} onChange={e=>setAdmin({...admin,name:e.target.value})}/>
        <input className="input" placeholder="Admin email" value={admin.email} onChange={e=>setAdmin({...admin,email:e.target.value})} required/>
        <input className="input" type="password" placeholder="Admin password" value={admin.password} onChange={e=>setAdmin({...admin,password:e.target.value})} required/>
        <button className="btn-green">Create ADMIN</button></form>
    </section>
    <section className="card"><h2 className="font-bold mb-3">All tenants</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left border-b"><th className="py-2">Logo</th><th>Name</th><th>Subdomain</th><th>HQ Address</th><th>Tenant ID</th></tr></thead>
      <tbody>{tenants.map(t=><tr key={t.id} className="border-b"><td className="py-2">{t.logoUrl&&<img src={t.logoUrl} alt="" className="w-10 h-10 rounded object-cover"/>}</td><td className="font-semibold">{t.name}</td><td>{t.subdomain}</td><td>{t.hqAddress}</td><td className="font-mono text-xs">{t.id}</td></tr>)}</tbody></table></div>
    </section>
  </main></div>;
}
