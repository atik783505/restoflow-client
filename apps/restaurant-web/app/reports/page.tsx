'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api} from '../../lib/api';
export default function Reports(){
 const [branches,setBranches]=useState<any[]>([]); const [branchId,setBranchId]=useState('all');
 const [period,setPeriod]=useState('day'); const [date,setDate]=useState(new Date().toISOString().slice(0,10));
 const [fin,setFin]=useState<any>(null); const [msg,setMsg]=useState('');
 useEffect(()=>{api('/api/branches').then(setBranches).catch(()=>{})},[]);
 async function load(){try{setFin(await api(`/api/finance?branchId=${branchId}&period=${period}&date=${date}`));setMsg('');}catch(e:any){setMsg(e.message)}}
 useEffect(()=>{load()},[branchId,period,date]);
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Branch Financial Statement</h1>
 {msg&&<p className="card text-red-600 mb-4">{msg} (Finance is ADMIN only)</p>}
 <div className="card flex flex-wrap gap-3 mb-6">
  <select className="input w-56" value={branchId} onChange={e=>setBranchId(e.target.value)}><option value="all">All branches</option>
   {branches.map(b=><option key={b.id} value={b.id}>{b.name}{b.isArchived?' (archived)':''}</option>)}</select>
  <select className="input w-36" value={period} onChange={e=>setPeriod(e.target.value)}><option>day</option><option>week</option><option>month</option></select>
  <input className="input w-44" type="date" value={date} onChange={e=>setDate(e.target.value)}/>
  <span className="text-sm self-center">Asia/Dhaka · business-day cutoff {fin?.cutoffHour??4}:00 AM</span></div>
 {fin&&<><section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
   {[['Gross Paid Sales','৳'+Math.round(fin.grossPaidSales)],['Orders',fin.orderCount],['Avg Order Value','৳'+Math.round(fin.avgOrderValue)],['Net Paid Sales','৳'+Math.round(fin.netPaidSales)]]
    .map(([l,v])=><div key={l} className="card"><div className="text-sm text-slate-500">{l}</div><div className="text-3xl font-bold text-[#0B3D2E]">{v}</div></div>)}
  </section>
  <section className="grid md:grid-cols-3 gap-6">
   <div className="card"><h2 className="font-bold mb-3">Payment methods</h2>{Object.entries(fin.paymentTotals).map(([k,v]:any)=><div key={k} className="flex justify-between py-1 border-b"><span>{k}</span><b>৳{Math.round(v)}</b></div>)}</div>
   <div className="card"><h2 className="font-bold mb-3">Void / Refund (excluded from net)</h2>
     <div className="flex justify-between py-1 border-b"><span>Voided</span><b>{fin.voided.count} · ৳{Math.round(fin.voided.total)}</b></div>
     <div className="flex justify-between py-1 border-b"><span>Refunded</span><b>{fin.refunded.count} · ৳{Math.round(fin.refunded.total)}</b></div></div>
   <div className="card"><h2 className="font-bold mb-3">Booking fees</h2>
     <div className="flex justify-between py-1 border-b"><span>ADVANCE (credited)</span><b>৳{Math.round(fin.bookingFees.ADVANCE)}</b></div>
     <div className="flex justify-between py-1 border-b"><span>CHARGE (standalone)</span><b>৳{Math.round(fin.bookingFees.CHARGE)}</b></div></div>
  </section></>}
 </Shell>;
}
