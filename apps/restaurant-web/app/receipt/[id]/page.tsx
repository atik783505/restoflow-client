'use client';
import {useEffect,useState} from 'react'; import {useParams} from 'next/navigation'; import {api} from '../../../lib/api';
export default function Receipt(){
 const {id}=useParams(); const [o,setO]=useState<any>(null); const [err,setErr]=useState('');
 useEffect(()=>{api(`/api/orders/${id}`).then(setO).catch(e=>setErr(e.message))},[id]);
 if(err) return <main className="p-8 text-red-600">{err}</main>;
 if(!o) return <main className="p-8">Loading receipt…</main>;
 const t=o.branch?.tenant;
 return <main className="min-h-screen p-6 flex justify-center"><div className="card w-full max-w-md">
  <div className="text-center border-b pb-4">
   {t?.logoUrl&&<img src={t.logoUrl} alt="" className="w-16 h-16 rounded-full object-cover mx-auto"/>}
   <h1 className="text-2xl font-bold text-[#0B3D2E]">{t?.name}</h1>
   <p className="text-sm">{t?.hqAddress}</p><p className="text-sm text-slate-500">Branch: {o.branch?.name}</p>
   <p className="font-mono mt-2">{o.receiptNumber}</p><p className="text-xs">{new Date(o.createdAt).toLocaleString()}</p>
   {o.customerPhone&&<p className="text-sm">Customer: {o.customerPhone}</p>}
  </div>
  <table className="w-full text-sm my-4"><tbody>{o.items.map((i:any)=><tr key={i.id} className="border-b">
    <td className="py-2">{i.nameSnapshot} × {i.quantity}</td><td className="text-right">৳{i.unitPriceSnapshot}</td><td className="text-right font-semibold">৳{i.lineTotal}</td></tr>)}</tbody></table>
  <div className="flex justify-between font-bold text-lg border-t pt-3"><span>Total</span><span>৳{o.total}</span></div>
  <div className="mt-3 text-sm">{o.payments.map((p:any)=><div key={p.id} className="flex justify-between"><span>{p.method}</span><span>৳{p.amount}</span></div>)}</div>
  {o.status!=='PAID'&&<p className="text-red-600 font-bold mt-3">{o.status}: {o.voidReason}</p>}
  <p className="text-center text-sm mt-4">Thank you! {t?.slogan||''}</p>
  <button className="btn w-full mt-4 no-print" onClick={()=>window.print()}>Print Receipt</button>
  <a href="/pos" className="block text-center underline mt-3 no-print">Back to POS</a>
 </div></main>;
}
