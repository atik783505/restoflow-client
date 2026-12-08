'use client';
import Shell,{useBranding} from '../../components/Shell';
export default function Settings(){
 const brand=useBranding();
 return <Shell><h1 className="text-3xl font-bold text-[#0B3D2E] mb-4">Settings</h1>
 <div className="card space-y-2 max-w-xl">
  {brand?.logoUrl&&<img src={brand.logoUrl} alt="" className="w-20 h-20 rounded-full object-cover"/>}
  <p><b>Restaurant:</b> {brand?.name||'-'}</p><p><b>Slogan:</b> {brand?.slogan||'-'}</p>
  <p><b>HQ Address:</b> {brand?.hqAddress||'-'}</p><p><b>Domain:</b> {process.env.NEXT_PUBLIC_APP_DOMAIN||brand?.subdomain||'-'}</p>
  <p className="font-mono text-xs break-all"><b>Tenant ID:</b> {process.env.NEXT_PUBLIC_TENANT_ID||'not set'}</p>
  <p className="text-sm text-slate-500">Branding is loaded on boot from NEXT_PUBLIC_TENANT_ID. Each restaurant deployment uses its own .env — no host-header routing.</p>
 </div></Shell>;
}
