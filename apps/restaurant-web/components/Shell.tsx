'use client';
import {useEffect,useState} from 'react';
import {api,currentUser,logout,API} from '../lib/api';
const NAV=[['Dashboard','/'],['Orders / POS','/pos'],['Menu','/menu'],['Tables & Bookings','/tables'],['Staff','/staff'],['Branches','/branches'],['Reports','/reports'],['Settings','/settings']];
export function useBranding(){
 const [brand,setBrand]=useState<any>(null);
 useEffect(()=>{ const id=process.env.NEXT_PUBLIC_TENANT_ID;
   if(id) fetch(`${API}/api/tenants/${id}/branding`).then(r=>r.json()).then(setBrand).catch(()=>{});
 },[]);
 return brand;
}
export default function Shell({children}:{children:React.ReactNode}){
 const brand=useBranding(); const [user,setUser]=useState<any>(null);
 useEffect(()=>{ const u=currentUser(); if(!u){location.href='/login';return;} setUser(u); },[]);
 return <div className="flex min-h-screen">
  <aside className="w-64 shrink-0 bg-[#0B3D2E] text-white p-5 hidden md:flex flex-col">
    <div className="flex items-center gap-3 mb-2">
      {brand?.logoUrl&&<img src={brand.logoUrl} alt="logo" className="w-11 h-11 rounded-full object-cover bg-white"/>}
      <div><div className="font-bold leading-tight">{brand?.name||'Restoflow'}</div>
      <div className="text-orange-300 text-xs">{brand?.slogan||process.env.NEXT_PUBLIC_APP_DOMAIN||''}</div></div>
    </div>
    <nav className="space-y-1 mt-6 flex-1">
      {NAV.map(([label,href])=><a key={href} href={href} className="block px-3 py-2 rounded-lg hover:bg-white/10">{label}</a>)}
    </nav>
    <div className="text-sm border-t border-white/20 pt-4">
      <div className="font-semibold">{user?.name}</div><div className="text-orange-300 text-xs">{user?.role}</div>
      <button onClick={logout} className="underline mt-2">Logout</button>
    </div>
  </aside>
  <main className="flex-1 p-5 md:p-8 max-w-[1400px] w-full">
    <nav className="md:hidden flex gap-2 overflow-x-auto mb-4 no-print">{NAV.map(([l,h])=><a key={h} href={h} className="badge bg-[#0B3D2E] text-white whitespace-nowrap">{l}</a>)}</nav>
    {children}
  </main></div>;
}
