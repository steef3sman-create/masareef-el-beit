/* sync with Supabase (no tables exposed; two functions guarded by a long household code) */
'use strict';
const SB_URL=(localStorage.getItem('beit.sburl')||'https://mwckhccirwhqvpdxtsej.supabase.co');
const SB_KEY='sb_publishable_n3VyvBnYA_Wvp5SwjT9PZQ_jLF94KOa';
const SYNC={ver:0,dirty:false,state:'off',timer:null,busy:false};
function newCode(){const a=new Uint8Array(20);crypto.getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}
async function rpc(fn,body){
  const r=await fetch(SB_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json','apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY},body:JSON.stringify(body)});
  if(!r.ok) throw new Error(fn+' '+r.status);
  return r.json();
}
function strip(d){const c=JSON.parse(JSON.stringify(d));c.settings=Object.assign({},c.settings,{geminiKey:''});delete c.code;return c}
function mergeVal(r,l){
  if(Array.isArray(l)&&Array.isArray(r)){
    const obj=x=>x&&typeof x==='object'&&x.id!==undefined;
    if(l.concat(r).every(obj)||(!l.length&&r.every(obj))||(!r.length&&l.every(obj))){
      const m=new Map(); r.forEach(x=>m.set(x.id,x)); l.forEach(x=>m.set(x.id,m.has(x.id)?mergeVal(m.get(x.id),x):x));
      return Array.from(m.values());
    }
    return l;
  }
  if(l&&r&&typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)){
    const o=Object.assign({},r); Object.keys(l).forEach(k=>{o[k]=(k in r)?mergeVal(r[k],l[k]):l[k]}); return o;
  }
  return l;
}
const KEYS=['acc','out','oblig','gold','move'];
function applyTombs(d){
  const t=new Set(d.del||[]); if(!t.size) return d;
  KEYS.forEach(k=>{d[k]=Array.isArray(d[k])?d[k].filter(x=>!(x&&x.id&&t.has(x.id))):[]});
  return d;
}
function setState(s){
  SYNC.state=s;
  ['synodot','syncdot'].forEach(id=>{const e=document.getElementById(id);if(e)e.textContent=({ok:'متزامن',busy:'بيزامن…',off:'مش متصل',none:''})[s]||''});
}
async function pull(){
  if(!D.code) return;
  const r=await rpc('beit_get',{p_code:D.code});
  if(!r){ SYNC.dirty=true; return; }   /* مفيش بلوب على السيرفر: نرفع اللي عندنا */
  const remote=r.data||{};
  if(remote.v!==V){ SYNC.ver=r.version; SYNC.dirty=true; setState('busy'); return; }  /* بلوب قديم: نستبدله بالجديد */
  const code=D.code;
  let merged=remote;
  if(SYNC.dirty){ merged=mergeVal(remote,strip(D)); merged.del=Array.from(new Set((D.del||[]).concat(remote.del||[]))); }
  applyTombs(merged);
  D=Object.assign(blank(),merged); D.code=code;
  KEYS.forEach(k=>{if(!Array.isArray(D[k]))D[k]=[]});
  if(!D.settings) D.settings={goldPrice21:0,goldPriceDate:''};
  SYNC.ver=r.version;
  try{localStorage.setItem(LSKEY,JSON.stringify(D))}catch(e){}
}
async function push(){
  if(!D.code||SYNC.busy) return; SYNC.busy=true; setState('busy');
  try{
    for(let i=0;i<3;i++){
      const r=await rpc('beit_put',{p_code:D.code,p_data:strip(D),p_expected:SYNC.ver});
      if(r.ok){SYNC.ver=r.version;SYNC.dirty=false;setState('ok');SYNC.busy=false;return}
      if(r.error==='conflict'){ SYNC.dirty=true; await pull(); } else throw new Error(r.error);
    }
    throw new Error('conflict loop');
  }catch(e){ SYNC.busy=false; setState('off'); }
}
function schedulePush(){ SYNC.dirty=true; clearTimeout(SYNC.timer); SYNC.timer=setTimeout(push,500); }
async function syncTick(){
  if(!D||!D.code||SYNC.busy) return;
  try{
    if(SYNC.dirty) await push();
    else {
      const before=SYNC.ver; await pull(); setState('ok');
      if(SYNC.ver!==before && !document.querySelector('input:focus,textarea:focus,select:focus') && !document.getElementById('sheet').classList.contains('open')) render();
    }
  }catch(e){ setState('off'); }
}
setInterval(syncTick,12000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden) syncTick()});
