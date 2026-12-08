export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
export function token(){ return typeof window!=='undefined' ? localStorage.getItem('rf_token') : null; }
export async function api(path:string, opts:any={}){
  const res = await fetch(API+path,{...opts,headers:{'Content-Type':'application/json',...(token()?{Authorization:'Bearer '+token()}:{}),...(opts.headers||{})}});
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.error||('Request failed '+res.status));
  return data;
}
export function saveAuth(token:string,user:any){ localStorage.setItem('rf_token',token); localStorage.setItem('rf_user',JSON.stringify(user)); }
export function currentUser(){ try{return JSON.parse(localStorage.getItem('rf_user')||'null')}catch{return null} }
export function logout(){ localStorage.removeItem('rf_token'); localStorage.removeItem('rf_user'); location.href='/login'; }
