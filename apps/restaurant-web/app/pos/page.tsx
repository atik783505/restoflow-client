'use client';
import {useEffect,useState} from 'react'; import Shell from '../../components/Shell'; import {api,currentUser} from '../../lib/api';
export default function POS(){
 const [menu,setMenu]=useState<any[]>([]); const [branches,setBranches]=useState<any[]>([]); const [branchId,setBranchId]=useState('');
 const [cart,setCart]=useState<any>({}); const [phone,setPhone]=useState(''); const [msg,setMsg]=useState('');
 const [payments,setPayments]=useState<any[]>([{method:'CASH',amount:''}]);
 const [orders,setOrders]=useState<any[]>([]);
 async function load(){ const m=await api('/api/menu?active=1'); setMenu(m); const b=await api('/api/branches'); setBranches(b);
   const bid=currentUser()?.branchId||b[0]?.id||''; setBranchId(bid);
   if(bid) setOrders(await api(`/api/orders?branchId=${bid}`)); }
 useEffect(()=>{load().catch(e=>setMsg(e.message))},[]);
 const total=Object.entries(cart).reduce((s,[id,q]:any)=>{const m=menu.find(x=>x.id===id);return s+(m?m.basePrice*q:0)},0);
 const paid=payments.reduce((s,p)=>s+Number(p.amount||0),0);
 async function checkout(){ try{
   const items=Object.entries(cart).filter(([,q]:any)=>q>0).map(([menuItemId,quantity])=>({menuItemId,quantity}));
   const order=await api('/api/orders',{method:'POST',body:JSON.stringify({branchId,customerPhone:phone||undefined,items,payments:payments.map(p=>({method:p.method,amount:Number(p.amount)}))})});
   location.href=`/receipt/${order.id}`;
 }catch(e:any){setMsg(e.message)} }
 async function voidOrder(id:string,kind:string){ const reason=prompt(kind+' reason (required)'); if(!reason)return;
   try{await api(`/api/orders/${id}/${kind}`,{method:'POST',body:JSON.stringify({reason})}); load();}catch(e:any){setMsg(e.message)} }
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Counter POS</h1>{msg&&<p className="card text-red-600 mb-4">{msg}</p>}
 <div className="grid lg:grid-cols-5 gap-6">
  <section className="card lg:col-span-3"><div className="flex gap-3 mb-4">
    <select className="input" value={branchId} onChange={e=>setBranchId(e.target.value)}>{branches.map(b=><option key={b.id} value={b.id}>{b.name}{b.isArchived?' (archived)':''}</option>)}</select>
    <input className="input" placeholder="Customer phone (optional)" value={phone} onChange={e=>setPhone(e.target.value)}/></div>
    <div className="grid sm:grid-cols-2 gap-3">{menu.map(m=><div key={m.id} className="border rounded-xl p-3 flex justify-between items-center">
      <div><div className="font-semibold">{m.name}</div><div className="text-sm text-slate-500">{m.category} · ৳{m.basePrice}</div></div>
      <div className="flex items-center gap-2"><button className="badge bg-slate-200" onClick={()=>setCart({...cart,[m.id]:Math.max(0,(cart[m.id]||0)-1)})}>−</button>
      <b>{cart[m.id]||0}</b><button className="badge bg-[#F97316] text-white" onClick={()=>setCart({...cart,[m.id]:(cart[m.id]||0)+1})}>+</button></div></div>)}</div>
  </section>
  <section className="card lg:col-span-2 space-y-3"><h2 className="font-bold text-lg">Payment</h2>
    <div className="flex justify-between text-xl font-bold"><span>Total</span><span>৳{total}</span></div>
    {payments.map((p,i)=><div key={i} className="flex gap-2">
      <select className="input" value={p.method} onChange={e=>{const n=[...payments];n[i].method=e.target.value;setPayments(n)}}>
        {['CASH','BKASH','NAGAD','CARD'].map(m=><option key={m}>{m}</option>)}</select>
      <input className="input" type="number" placeholder="Amount" value={p.amount} onChange={e=>{const n=[...payments];n[i].amount=e.target.value;setPayments(n)}}/></div>)}
    <button className="btn-green w-full" onClick={()=>setPayments([...payments,{method:'BKASH',amount:''}])}>+ Split payment</button>
    <p className={`text-sm ${paid===total&&total>0?'text-green-700':'text-red-600'}`}>Paid ৳{paid} / Total ৳{total} — sum must equal total</p>
    <button className="btn w-full" disabled={!total||paid!==total} onClick={checkout}>Checkout & Receipt</button>
  </section>
 </div>
 <section className="card mt-6 overflow-x-auto"><h2 className="font-bold mb-3">Recent orders</h2>
  <table className="w-full text-sm"><tbody>{orders.slice(0,10).map(o=><tr key={o.id} className="border-b"><td className="py-2 font-mono">{o.receiptNumber}</td><td>৳{o.total}</td><td>{o.status}{o.voidReason?` (${o.voidReason})`:''}</td>
   <td className="space-x-3"><a className="text-[#F97316] font-semibold" href={`/receipt/${o.id}`}>Receipt</a>
   {o.status==='PAID'&&<><button className="underline" onClick={()=>voidOrder(o.id,'void')}>Void</button><button className="underline" onClick={()=>voidOrder(o.id,'refund')}>Refund</button></>}</td></tr>)}</tbody></table>
 </section></Shell>;
}
