'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api,currentUser} from '../../lib/api';
export default function TablesPage(){
 const [branches,setBranches]=useState<any[]>([]); const [branchId,setBranchId]=useState(''); const [tables,setTables]=useState<any[]>([]); const [bookings,setBookings]=useState<any[]>([]); const [msg,setMsg]=useState('');
 const [tform,setTform]=useState({code:'',capacity:4});
 const [bform,setBform]=useState({tableId:'',customerName:'',customerPhone:'',startAt:'',endAt:'',feeAmount:'',feeType:'ADVANCE'});
 async function load(bid?:string){ const b=await api('/api/branches'); setBranches(b); const id=bid||currentUser()?.branchId||b[0]?.id||''; setBranchId(id);
   if(id){setTables(await api(`/api/tables?branchId=${id}`)); setBookings(await api(`/api/bookings?branchId=${id}`));} }
 useEffect(()=>{load().catch(e=>setMsg(e.message))},[]);
 async function addTable(e:any){e.preventDefault();try{await api('/api/tables',{method:'POST',body:JSON.stringify({branchId,...tform,capacity:Number(tform.capacity)})});load(branchId);}catch(x:any){setMsg(x.message)}}
 async function addBooking(e:any){e.preventDefault();try{
   await api('/api/bookings',{method:'POST',body:JSON.stringify({branchId,tableId:bform.tableId,customerName:bform.customerName,customerPhone:bform.customerPhone,
     startAt:new Date(bform.startAt).toISOString(),endAt:bform.endAt?new Date(bform.endAt).toISOString():undefined,
     feeAmount:bform.feeAmount?Number(bform.feeAmount):0,feeType:bform.feeType})});
   setMsg('Booking created'); load(branchId);}catch(x:any){setMsg(x.message)}}
 async function setStatus(id:string,status:string){try{await api(`/api/bookings/${id}/status`,{method:'PATCH',body:JSON.stringify({status})});load(branchId);}catch(e:any){setMsg(e.message)}}
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Tables & Bookings</h1>{msg&&<p className="card mb-4 text-sm">{msg}</p>}
 <select className="input max-w-sm mb-6" value={branchId} onChange={e=>load(e.target.value)}>{branches.map(b=><option key={b.id} value={b.id}>{b.name}{b.isArchived?' (archived)':''}</option>)}</select>
 <div className="grid lg:grid-cols-2 gap-6">
  <section className="space-y-6">
   <form onSubmit={addTable} className="card flex gap-3"><input className="input" placeholder="Table code e.g. T-09" value={tform.code} onChange={e=>setTform({...tform,code:e.target.value})} required/>
     <input className="input w-28" type="number" value={tform.capacity} onChange={e=>setTform({...tform,capacity:Number(e.target.value)})}/><button className="btn">Add Table</button></form>
   <div className="grid grid-cols-3 gap-3">{tables.map(t=><div key={t.id} className="card text-center"><b>{t.code}</b><div className="text-xs">{t.capacity} seats</div></div>)}</div>
  </section>
  <form onSubmit={addBooking} className="card space-y-3"><h2 className="font-bold text-lg">New phone booking</h2>
   <select className="input" value={bform.tableId} onChange={e=>setBform({...bform,tableId:e.target.value})} required><option value="">Select table</option>{tables.map(t=><option key={t.id} value={t.id}>{t.code} ({t.capacity})</option>)}</select>
   <input className="input" placeholder="Customer name" value={bform.customerName} onChange={e=>setBform({...bform,customerName:e.target.value})}/>
   <input className="input" placeholder="Customer phone" value={bform.customerPhone} onChange={e=>setBform({...bform,customerPhone:e.target.value})}/>
   <label className="text-sm">Start<input className="input" type="datetime-local" value={bform.startAt} onChange={e=>setBform({...bform,startAt:e.target.value})} required/></label>
   <label className="text-sm">End (empty = +90 min)<input className="input" type="datetime-local" value={bform.endAt} onChange={e=>setBform({...bform,endAt:e.target.value})}/></label>
   <div className="flex gap-3"><input className="input" type="number" placeholder="Fee ৳ (optional)" value={bform.feeAmount} onChange={e=>setBform({...bform,feeAmount:e.target.value})}/>
   <select className="input" value={bform.feeType} onChange={e=>setBform({...bform,feeType:e.target.value})}><option>ADVANCE</option><option>CHARGE</option></select></div>
   <p className="text-xs text-slate-500">ADVANCE = credited against final bill. CHARGE = standalone fee. Overlapping booking returns 409.</p>
   <button className="btn w-full">Create Booking</button></form>
 </div>
 <section className="card mt-6 overflow-x-auto"><h2 className="font-bold mb-3">Bookings</h2>
  <table className="w-full text-sm"><tbody>{bookings.map(b=><tr key={b.id} className="border-b"><td className="py-2 font-bold">{b.table?.code}</td>
   <td>{b.customerName||''} {b.customerPhone||''}</td><td>{new Date(b.startAt).toLocaleString()} → {new Date(b.endAt).toLocaleTimeString()}</td>
   <td>{b.feeAmount?`৳${b.feeAmount} ${b.feeType}`:'-'}</td><td><span className="badge bg-orange-100 text-orange-800">{b.status}</span></td>
   <td className="space-x-2">{b.status==='BOOKED'&&<button className="underline" onClick={()=>setStatus(b.id,'SEATED')}>Seat</button>}
   {b.status==='SEATED'&&<button className="underline" onClick={()=>setStatus(b.id,'COMPLETED')}>Complete</button>}
   {['BOOKED','SEATED'].includes(b.status)&&<button className="underline" onClick={()=>setStatus(b.id,'CANCELLED')}>Cancel</button>}</td></tr>)}</tbody></table></section>
 </Shell>;
}
