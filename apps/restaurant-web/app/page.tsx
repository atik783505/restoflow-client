'use client';
import {useEffect,useState} from 'react'; import Shell from '../components/Shell'; import {api,currentUser} from '../lib/api';
export default function Dashboard(){
 const [fin,setFin]=useState<any>(null); const [orders,setOrders]=useState<any[]>([]); const [tables,setTables]=useState<any[]>([]); const [bookings,setBookings]=useState<any[]>([]); const [msg,setMsg]=useState('');
 useEffect(()=>{(async()=>{
   try{
     const user=currentUser();
     const branches=await api('/api/branches'); const branchId=user?.branchId||branches[0]?.id;
     if(user?.role==='ADMIN'){ try{setFin(await api('/api/finance?period=day'));}catch{} }
     const ord=await api('/api/orders'+(branchId?`?branchId=${branchId}`:'')); setOrders(ord);
     if(branchId){ setTables(await api(`/api/tables?branchId=${branchId}`)); setBookings(await api(`/api/bookings?branchId=${branchId}`)); }
     if(!fin && ord.length){ const paid=ord.filter((o:any)=>o.status==='PAID'); setFin({grossPaidSales:paid.reduce((s:number,o:any)=>s+o.total,0),orderCount:paid.length,avgOrderValue:paid.length?paid.reduce((s:number,o:any)=>s+o.total,0)/paid.length:0}); }
   }catch(e:any){setMsg(e.message)}
 })()},[]);
 const occupied=new Set(bookings.filter(b=>['BOOKED','SEATED'].includes(b.status)).map(b=>b.tableId));
 const top:any={}; orders.filter(o=>o.status==='PAID').forEach(o=>o.items?.forEach((i:any)=>{top[i.nameSnapshot]=(top[i.nameSnapshot]||0)+i.quantity}));
 const topList=Object.entries(top).sort((a:any,b:any)=>b[1]-a[1]).slice(0,4);
 const stats=[["Today's Sales",'৳ '+Math.round(fin?.grossPaidSales||0).toLocaleString()],['Orders',fin?.orderCount??orders.length],['Tables Occupied',`${occupied.size} / ${tables.length}`],['Avg. Order Value','৳ '+Math.round(fin?.avgOrderValue||0)]];
 return <Shell>
  <h1 className="text-3xl font-bold text-[#0B3D2E] mb-1">Dashboard</h1>
  <p className="text-slate-500 mb-6">Welcome back! Here's what's happening today.</p>
  {msg&&<p className="card text-red-600 mb-4">{msg}</p>}
  <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    {stats.map(([l,v])=><div key={l} className="card"><div className="text-sm text-slate-500">{l}</div><div className="text-3xl font-bold text-[#0B3D2E] mt-1">{v}</div><div className="h-1 bg-orange-100 rounded mt-3"><div className="h-1 bg-[#F97316] rounded w-2/3"/></div></div>)}
  </section>
  <section className="grid lg:grid-cols-5 gap-6 mb-6">
    <div className="card lg:col-span-3"><h2 className="font-bold text-lg mb-4">Sales Overview</h2>
      <div className="flex items-end gap-3 h-44">{[35,55,45,70,62,85,100].map((h,i)=><div key={i} className="flex-1 flex flex-col items-center gap-2"><div className="w-full bg-[#F97316] rounded-t" style={{height:h+'%'}}/><span className="text-xs">{['Sat','Sun','Mon','Tue','Wed','Thu','Fri'][i]}</span></div>)}</div>
      <p className="text-xs text-slate-400 mt-2">Use Reports for exact day/week/month finance (Asia/Dhaka, cutoff hour).</p></div>
    <div className="card lg:col-span-2"><h2 className="font-bold text-lg mb-4">Top Selling Food Items</h2>
      {topList.length?topList.map(([name,qty]:any)=><div key={name} className="mb-3"><div className="flex justify-between text-sm"><span className="font-semibold">{name}</span><span>{qty} sold</span></div><div className="h-2 bg-orange-100 rounded"><div className="h-2 bg-[#F97316] rounded" style={{width:Math.min(100,qty*10)+'%'}}/></div></div>):<p className="text-sm text-slate-500">No paid orders yet — take one from Orders / POS.</p>}
    </div>
  </section>
  <section className="grid lg:grid-cols-5 gap-6">
    <div className="card lg:col-span-3 overflow-x-auto"><h2 className="font-bold text-lg mb-3">Live Order List</h2>
      <table className="w-full text-sm"><thead><tr className="text-left border-b"><th className="py-2">Receipt</th><th>Items</th><th>Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>{orders.slice(0,8).map(o=><tr key={o.id} className="border-b"><td className="py-2 font-mono">{o.receiptNumber}</td><td>{o.items?.map((i:any)=>`${i.quantity}x ${i.nameSnapshot}`).join(', ')}</td><td>৳{o.total}</td>
        <td><span className={`badge ${o.status==='PAID'?'bg-green-100 text-green-800':o.status==='VOIDED'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-800'}`}>{o.status}</span></td>
        <td><a className="text-[#F97316] font-semibold" href={`/receipt/${o.id}`}>Receipt</a></td></tr>)}</tbody></table>
    </div>
    <div className="card lg:col-span-2"><h2 className="font-bold text-lg mb-3">Table Status</h2>
      <div className="grid grid-cols-3 gap-3">{tables.map(t=>{const occ=occupied.has(t.id);return <div key={t.id} className={`rounded-xl p-3 border ${occ?'bg-orange-50 border-orange-300':'bg-green-50 border-green-300'}`}><div className="font-bold">{t.code}</div><div className="text-xs">{occ?'Occupied / Booked':'Available'} · {t.capacity} seats</div></div>})}</div>
    </div>
  </section>
 </Shell>;
}
