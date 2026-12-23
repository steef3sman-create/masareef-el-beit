/* فلوسي برو — الواجهة الجديدة فوق نفس البيانات */
'use strict';
window.__proActive=true;
const BUILD='v30 · 23 ديسمبر 2026';
const PRO={period:(function(){try{return localStorage.getItem('flusy.period')||'month'}catch(e){return 'month'}})(),
  from:(function(){try{return localStorage.getItem('flusy.from')||''}catch(e){return ''}})(),
  to:(function(){try{return localStorage.getItem('flusy.to')||''}catch(e){return ''}})(),
  hide:false, q:'', f:'all', fc:'', tab:'home',
  netOpen:(function(){try{return localStorage.getItem('flusy.nw')==='1'}catch(e){return false}})(),
  nwHide:(function(){try{return localStorage.getItem('flusy.nwhide')==='1'}catch(e){return false}})()};
const COL=['#5B4BFF','#EC4899','#10B981','#F59E0B','#0EA5E9','#8B5CF6','#F43F5E','#14B8A6','#94A3B8'];
const M=v=>'\u2066'+nf(v)+'\u2069';
const accsAll=()=>accs();
const accById=id=>accs().find(a=>a.id===id);
const cardsAcc=()=>accs().filter(a=>a.group==='card');
const availA=()=>accs().filter(a=>(a.group||'avail')==='avail');
const assetA=()=>accs().filter(a=>a.group==='asset');
const goldV=()=>goldValue();
const sumB=(arr)=>Math.round(arr.reduce((s,a)=>s+num(a.bal),0)*100)/100;
const owed=()=>Math.round(cardsAcc().reduce((s,a)=>s+num(a.bal),0)*100)/100;
const isoL=d=>{const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const todayL=()=>isoL(new Date());
function pRange(){
  const t=new Date(), iso=isoL;
  if(PRO.period==='day'){const d=iso(t);return [d,d]}
  if(PRO.period==='week'){const d=new Date(t);const wd=(d.getDay()+1)%7;d.setDate(d.getDate()-wd);const a=iso(d);const b=new Date(d);b.setDate(b.getDate()+6);return [a,iso(b)]}
  if(PRO.period==='year'){return [t.getFullYear()+'-01-01',t.getFullYear()+'-12-31']}
  if(PRO.period==='cycle'){const day=num(D.settings.payDay)||1;const y=t.getFullYear(),m=t.getMonth();
    const start=(t.getDate()>=day)?new Date(y,m,day):new Date(y,m-1,day);
    const end=new Date(start.getFullYear(),start.getMonth()+1,day-1);return [iso(start),iso(end)]}
  if(PRO.period==='custom'){ const a2=PRO.from||iso(new Date(t.getFullYear(),t.getMonth(),1)), b2=PRO.to||iso(t); return a2<=b2?[a2,b2]:[b2,a2] }
  const a=new Date(t.getFullYear(),t.getMonth(),1),b=new Date(t.getFullYear(),t.getMonth()+1,0);return [iso(a),iso(b)];
}
const inR=m=>{const d=String(m.date||'').slice(0,10),r=pRange();return d>=r[0]&&d<=r[1]};
const txIn=()=>live(D.move).filter(inR);
const sumIn=()=>Math.round(txIn().filter(m=>m.dir==='in').reduce((s,m)=>s+num(m.amt),0)*100)/100;
const sumOut=()=>Math.round(txIn().filter(m=>m.dir==='out'&&!m.pass).reduce((s,m)=>s+num(m.amt),0)*100)/100;
function spendBy(){const o={};txIn().filter(m=>m.dir==='out'&&!m.pass).forEach(m=>{const c=m.cat||'أخرى';o[c]=(o[c]||0)+num(m.amt)});return o}
function pName(){return PRO.period==='day'?'النهارده':PRO.period==='week'?'الأسبوع':PRO.period==='year'?'السنة':PRO.period==='cycle'?'الدورة':PRO.period==='custom'?'مخصص':'الشهر'}
function monthStart(){ const t=new Date(); return isoL(new Date(t.getFullYear(),t.getMonth(),1)) }
function monthEnd(){ const t=new Date(); return isoL(new Date(t.getFullYear(),t.getMonth()+1,0)) }
function dmy(d){ if(!d) return ''; const p=String(d).split('-'); return p.length===3?(p[2]+'/'+p[1]+'/'+p[0]):d }
function perT(){
  const opt=[['day','يوم'],['week','أسبوع'],['month','شهر'],['cycle','دورة'],['year','سنة'],['custom','مخصص']];
  const seg='<div class="seg">'+opt.map(([k,l])=>'<b data-a="per" data-k="'+k+'" class="'+(PRO.period===k?'on':'')+'">'+l+'</b>').join('')+'</div>';
  if(PRO.period!=='custom') return seg;
  const a=PRO.from||monthStart(), b=PRO.to||monthEnd();
  return seg+'<div class="card pcard"><div class="ph">اختار الفترة</div>'+
    '<div class="prow">'+
      '<label class="pfield"><span>من</span><div class="pdwrap"><div class="pdtext">'+dmy(a)+'</div><input id="cfrom" type="date" lang="ar-EG" value="'+a+'" aria-label="من تاريخ"></div></label>'+
      '<label class="pfield"><span>إلى</span><div class="pdwrap"><div class="pdtext">'+dmy(b)+'</div><input id="cto" type="date" lang="ar-EG" value="'+b+'" aria-label="إلى تاريخ"></div></label>'+
    '</div>'+
    '<div class="note" style="margin-top:8px">'+dLabel(a)+' ← '+dLabel(b)+'</div></div>';
}
function hideCls(){return PRO.hide?'privacy':''}
function vvSync(){
  const vv=window.visualViewport, de=document.documentElement;
  if(!vv){ de.style.removeProperty('--vvh'); de.style.removeProperty('--vvt'); return }
  de.style.setProperty('--vvh',Math.round(vv.height)+'px');
  de.style.setProperty('--vvt',Math.round(vv.offsetTop)+'px');
}
if(window.visualViewport){ window.visualViewport.addEventListener('resize',vvSync); window.visualViewport.addEventListener('scroll',vvSync); }
window.addEventListener('orientationchange',()=>setTimeout(vvSync,250));
try{ vvSync(); }catch(e){}

function mvRow(t,small){
  const c=t.dir==='in'?'in':(t.dir==='xfer'?'tr':'out');
  const sign=t.dir==='in'?'+':(t.dir==='xfer'?'':'−');
  const ic=pic(t.dir==='in'?'down':(t.dir==='xfer'?'swap':'up'),18);
  let party='';
  if(t.dir==='xfer'){ const a1=(accById(t.acc)||{}).name, a2=(accById(t.to)||{}).name;
    party=a1&&a2?a1+' ← '+a2:(a1?('من بره ← '+a1):(a2?('← '+a2):'تحويل')); }
  else party=(accById(t.acc)||{}).name||'';
  return '<div class="row" data-a="ed" data-id="'+t.id+'"><div class="ic">'+ic+'</div><div><b>'+(t.name||'حركة')+'</b>'+
    '<small>'+(party||'')+(t.cat?' · '+t.cat:'')+(t.att&&t.att.length?' · 📎'+t.att.length:'')+'</small></div>'+
    '<b class="'+c+'" style="direction:ltr;unicode-bidi:isolate">'+sign+M(t.amt)+'</b></div>';
}

/* ---------- أيقونات (طقم واحد، SVG) ---------- */
const PIC={
 home:'M3 10.5 12 3l9 7.5V21H3z',
 list:'M4 6h16M4 12h16M4 18h10',
 chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 more:'M4 12h.01M12 12h.01M20 12h.01',
 plus:'M12 5v14M5 12h14',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
 eyeoff:'M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.9 5.2A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4M6.2 6.2A17 17 0 0 0 2 12s4 7 10 7c1.2 0 2.3-.3 3.3-.7',
 down:'M12 4v16m0 0l-6-6m6 6l6-6',
 up:'M12 20V4m0 0L6 10m6-6l6 6',
 swap:'M7 7h11l-3-3M17 17H6l3 3',
 card:'M2 8h20v12H2zM2 12h20',
 cal:'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16',
 target:'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
 tag:'M3 12l9-9h9v9l-9 9z',
 coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10',
 flag:'M5 21V4h9l-1 3h6l-2 5 2 5h-6l-1-3H5',
 repeat:'M17 3l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 21l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
 history:'M3 12a9 9 0 1 0 3-6.7M3 4v5h5',
 info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01',
 lock:'M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3',
 moon:'M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10z',
 pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',save:'M5 3h11l3 3v15H5zM8 3v6h8V3M8 14h8',
 back:'M15 6l-6 6 6 6',
 search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
 bell:'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',
 wallet:'M3 7h15a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7V5h13',
 safe:'M4 4h16v16H4zM8 8h8v8H8zM12 12h.01',
 cal:'M4 6h16v14H4zM8 3v4M16 3v4M4 11h16',
 target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
 card:'M3 6h18v12H3zM3 10h18'
};
function pic(n,sz){ sz=sz||20; const d=PIC[n]||PIC.info;
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
}


function nwLine(k,v,strong){
  return '<div class="nwrow'+(strong?' nwstrong':'')+'"><small>'+k+'</small><b dir="ltr" style="unicode-bidi:isolate"'+(v<0?' class="out"':'')+'>'+(v<0?'−':'')+M(Math.abs(v))+'</b></div>';
}
let __addT=0;
/* ---------- الرئيسية ---------- */
function homeScreen(){
  const i=sumIn(),o=sumOut();
  const liq=sumB(availA()), assets=sumB(assetA())+goldV();
  const recv=Math.round(sum(live(D.out),x=>x.amt)*100)/100;
  const oblig=Math.round((D.oblig||[]).reduce((s,x)=>s+num(x.amt),0)*100)/100;
  const net=Math.round((liq+assets+recv-owed()-oblig)*100)/100;
  const ents=Object.entries(spendBy()).sort((a,b)=>b[1]-a[1]);
  const R=52,C=2*Math.PI*R;let off=0;
  const arcs=ents.map(([c,v],k)=>{const l=(v/Math.max(o,1))*C;
    const s='<circle r="'+R+'" cx="70" cy="70" fill="none" stroke="'+COL[k%9]+'" stroke-width="22" stroke-dasharray="'+l+' '+(C-l)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 70 70)"/>';off+=l;return s}).join('');
  const coms=(D.oblig||[]).reduce((s,x)=>s+num(x.amt),0);
  const last=live(D.move).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).slice(0,4);
  return '<div class="top"><div><small>أهلاً بيك</small><h1>فلوسي برو</h1></div>'+
    '<button class="ib" data-a="hide">'+(PRO.hide?'🙈':'👁️')+'</button></div>'+
    '<div class="hero" data-a="netw" style="cursor:pointer"><div style="display:flex;justify-content:space-between;align-items:center"><small style="color:#fffc">صافي الثروة</small>'+
    '<div style="display:flex;align-items:center;gap:10px"><small style="color:#fffc;font-size:12px">'+(PRO.netOpen?'إخفاء التفصيل ▲':'التفصيل ▼')+'</small>'+
    '<button class="nweye" data-a="nweye" aria-label="إخفاء صافي الثروة">'+pic(PRO.nwHide?'eyeoff':'eye',16)+'</button></div></div>'+
    '<div class="n">'+(PRO.nwHide?'••••••':'<span class="cu" data-v="'+net+'">'+M(net)+'</span>')+' <small style="color:#fffc">ج.م</small></div>'+
    '<div class="g"><div data-a="go" data-k="balance">'+pic('wallet',15)+' السيولة<br><b>'+M(liq)+'</b></div>'+
    '<div data-a="go" data-k="gold">'+pic('coin',15)+' الأصول<br><b>'+(PRO.nwHide?'••••':M(assets))+'</b></div></div>'+
    (PRO.netOpen?'<div class="nwbox">'+
      (PRO.nwHide?'<div class="nwrow"><small>التفصيل مخفي</small><b>••••</b></div>':(nwLine('أرصدة الحسابات',liq)+nwLine('الدهب والأصول',assets)+nwLine('اللي ليا بره',recv)+
      nwLine('الفيزا المستحقة',-owed())+nwLine('الالتزامات المتبقية',-oblig)+
      '<div class="nwsep"></div>'+nwLine('صافي الثروة',net,1)))+'</div>':'')+
    '</div>'+
    perT()+
    '<div class="grid"><div class="card" data-a="go" data-k="moves" data-f="in"><small>'+pic('down',15)+' القبض</small><b class="in">'+M(i)+'</b></div>'+
    '<div class="card" data-a="go" data-k="moves" data-f="out"><small>'+pic('up',15)+' اتصرف</small><b class="out">'+M(o)+'</b></div></div>'+
    '<div class="card" data-a="go" data-k="report" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center"><b>'+pic('chart',16)+' صرفت إيه بالظبط في الفترة دي؟</b><small>تفاصيل ‹</small></div>'+
    '<div class="card" data-a="go" data-k="summary" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;background:linear-gradient(135deg,#5B4BFF,#8B5CF6 60%,#EC4899);color:#fff"><b>'+pic('tag',16)+' ملخص الشهر</b><small style="color:#ffffffcc">اعملها صورة ‹</small></div>'+
    '<div class="qa"><div data-a="add" data-k="xfer">'+pic('swap',20)+'<br>تحويل</div><div data-a="go" data-k="coms">'+pic('cal',20)+'<br>التزامات</div>'+
    '<div data-a="go" data-k="budgets">'+pic('target',20)+'<br>ميزانيات</div><div data-a="go" data-k="accounts">'+pic('card',20)+'<br>حسابات</div></div>'+
    '<div class="card"><h3>المصروف حسب التصنيف</h3>'+(o?'<div style="display:flex;align-items:center;gap:14px"><svg viewBox="0 0 140 140" width="130">'+arcs+
      '<text x="70" y="75" text-anchor="middle" fill="currentColor" font-size="14" font-weight="800">'+(i?Math.round((i-o)/i*100):0)+'%</text></svg>'+
      '<div style="flex:1">'+ents.slice(0,5).map(([c,v],k)=>'<div class="row" style="padding:5px 0" data-a="go" data-k="moves" data-f="out" data-c="'+esc(c)+'">'+
      '<span style="color:'+COL[k%9]+'">●</span><div><small>'+esc(c)+'</small></div><small>'+M(v)+'</small></div>').join('')+'</div></div>'
      :'<div class="empty">مفيش مصروفات في الفترة دي</div>')+'</div>'+
    '<div class="card" data-a="go" data-k="coms" style="cursor:pointer"><small>'+pic('cal',15)+' الالتزامات الجاية (شهري)</small><b style="font-size:21px;display:block">'+M(coms)+'</b></div>'+
    '<div class="card"><h3>آخر الحركات</h3>'+(last.length?last.map(t=>mvRow(t)).join(''):'<div class="empty">مفيش حركات لسه</div>')+'</div>';
}
/* ---------- الحركات ---------- */
function movesScreen(){
  let l=live(D.move).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  if(PRO.f==='att') l=l.filter(t=>t.att&&t.att.length);
  else if(PRO.f!=='all') l=l.filter(t=>t.dir===PRO.f);
  if(PRO.fc) l=l.filter(t=>(t.cat||'')===PRO.fc);
  if(PRO.q){const q=PRO.q;l=l.filter(t=>String(t.name||'').includes(q)||String(t.cat||'').includes(q)||String(t.amt).includes(q))}
  let h='',d='';
  l.forEach(t=>{
    if(t.date!==d){ d=t.date;
      const day=t===''?0:live(D.move).filter(x=>x.date===d);
      const netDay=Math.round(day.reduce((s,x)=>s+(x.dir==='in'?num(x.amt):(x.dir==='out'&&!x.pass?-num(x.amt):0)),0)*100)/100;
      h+='<div style="display:flex;justify-content:space-between;margin:14px 2px 4px"><small>'+dLabel(d)+'</small><small>'+(netDay?'صافي اليوم '+M(netDay):'')+'</small></div>';
    }
    h+=mvRow(t);
  });
  const chips=[['all','الكل'],['out','مصروف'],['in','دخل'],['xfer','تحويل'],['att','بمرفقات']];
  return '<h1 style="margin-bottom:12px">الحركات</h1>'+
    '<input id="q" placeholder="دوّر بالاسم أو المبلغ أو التصنيف" value="'+esc(PRO.q)+'" oninput="PRO.q=this.value;proPaint()">'+
    '<div class="chips">'+chips.map(([k,l2])=>'<i data-a="filt" data-k="'+k+'" class="'+(PRO.f===k?'on':'')+'">'+l2+'</i>').join('')+
    (PRO.fc?'<i data-a="filt" data-k="all" class="on">'+esc(PRO.fc)+' ✕</i>':'')+'</div>'+
    (h?'<div class="card">'+h+'</div>':'<div class="card"><div class="empty">مفيش حركات مطابقة</div></div>');
}
/* ---------- صور الحسابات والكروت ---------- */
const ACC_IMG={'cib-prime':'cards/cib-prime.png','cib-titanium':'cards/cib-titanium.png','noon':'cards/noon.png','nbe':'cards/nbe.png','vodafone':'cards/vodafone.png','wallet':'cards/wallet.png','safe':'cards/safe.png'};
const ACC_NAME={'cib-prime':'كارت CIB','cib-titanium':'كارت CIB كحلي','noon':'كارت noon','nbe':'كارت الأهلي','vodafone':'فودافون + valU','wallet':'محفظة جلد','safe':'خزنة'};
const ACC_SVG={
cib:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19BCB4"/><stop offset="1" stop-color="#00707C"/></linearGradient></defs><rect x="2" y="10" width="44" height="28" rx="5" fill="url(#a)"/><rect x="6" y="15.5" width="7.6" height="5.6" rx="1.3" fill="#EBD08A"/><circle cx="30" cy="17.6" r="3.5" fill="#EB001B"/><circle cx="35" cy="17.6" r="3.5" fill="#F79E1B" fill-opacity=".9"/><text x="42" y="34.6" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#fff" letter-spacing=".6">CIB</text></svg>',
cibnav:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#164181"/><stop offset="1" stop-color="#061B3E"/></linearGradient></defs><rect x="2" y="10" width="44" height="28" rx="5" fill="url(#a)"/><rect x="6" y="15.5" width="7.6" height="5.6" rx="1.3" fill="#D8B45E"/><g stroke="#fff" stroke-opacity=".85" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M37 15.8a5 5 0 0 1 0 7"/><path d="M40 13.8a8 8 0 0 1 0 11"/></g><text x="42" y="35" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" font-style="italic" fill="#fff" letter-spacing=".6">CIB</text></svg>',
noon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="2" y="10" width="44" height="28" rx="5" fill="#F7CE1F"/><rect x="6" y="15.5" width="7.6" height="5.6" rx="1.3" fill="#C9A314" fill-opacity=".5"/><text x="7" y="33.6" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="800" fill="#14162B" letter-spacing="-.4">noon</text><text x="42" y="33.6" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="6.6" font-weight="700" font-style="italic" fill="#14162B" opacity=".75">VISA</text></svg>',
nbe:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2AA05E"/><stop offset="1" stop-color="#0B5E39"/></linearGradient></defs><rect x="2" y="10" width="44" height="28" rx="5" fill="url(#a)"/><circle cx="38.5" cy="17" r="4.2" fill="#F5A623"/><text x="7" y="33.6" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="800" fill="#fff" letter-spacing=".4">NBE</text></svg>',
vf:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="18" r="11" fill="#E60000"/><circle cx="24" cy="18" r="5.4" fill="none" stroke="#fff" stroke-width="2.7" stroke-linecap="round" stroke-dasharray="26 9" transform="rotate(-20 24 18)"/><text x="24" y="41" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="800" fill="#E60000">valU</text></svg>',
wallet:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="3" y="11" width="42" height="26" rx="6" fill="#8A5A2E"/><path d="M3 17.5h42" stroke="#6B4420" stroke-width="3"/><rect x="28" y="19.5" width="17" height="13" rx="3.5" fill="#A87142"/><circle cx="36.5" cy="26" r="2.6" fill="#E3C377"/><rect x="3" y="11" width="42" height="26" rx="6" fill="none" stroke="#C79A63" stroke-width="1.1" stroke-dasharray="2.5 2.5" stroke-opacity=".7"/></svg>',
safe:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="5" fill="#4E545D"/><rect x="7.5" y="10.5" width="33" height="27" rx="3" fill="#6C737E"/><circle cx="22" cy="24" r="8.4" fill="#3B4048" stroke="#B3BAC4" stroke-width="1.5"/><g stroke="#D6DBE2" stroke-width="1.5" stroke-linecap="round"><path d="M22 17.6v12.8"/><path d="M16.6 20.9l10.8 6.2"/><path d="M27.4 20.9l-10.8 6.2"/></g><circle cx="22" cy="24" r="2" fill="#D6DBE2"/><rect x="33.5" y="20" width="2.8" height="8" rx="1.4" fill="#B3BAC4"/></svg>',
card:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="2" y="10" width="44" height="28" rx="5" fill="#4B57C8"/><rect x="6" y="15.5" width="7.6" height="5.6" rx="1.3" fill="#fff" fill-opacity=".5"/><rect x="7" y="27" width="16" height="2.6" rx="1.3" fill="#fff" fill-opacity=".8"/><rect x="7" y="31.4" width="9" height="2.2" rx="1.1" fill="#fff" fill-opacity=".45"/></svg>',
bank:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g fill="#8B93B5"><path d="M24 10l13 7.4H11z"/><rect x="14" y="19" width="3.6" height="12" rx="1.2"/><rect x="21.2" y="19" width="3.6" height="12" rx="1.2"/><rect x="28.4" y="19" width="3.6" height="12" rx="1.2"/><rect x="11" y="33" width="26" height="3.6" rx="1.5"/></g></svg>'};
function artFromText(txt){
  const t=String(txt||''), n=t.toLowerCase();
  if(/noon|نون/.test(n)) return 'noon';
  if(/أهلي|اهلي|ahly|nbe|national/.test(t)) return 'nbe';
  if(/فودافون|vodafone/.test(n)) return 'vodafone';
  if(/محفظ|wallet/.test(t)) return 'wallet';
  if(/خزنة|خزنه|safe|vault/.test(n)) return 'safe';
  if(/cib/.test(n)) return 'cib-prime';
  if(/كاش|cash/.test(n)) return 'wallet';
  return '';
}
function accArtKey(a,hint){
  const card=a&&a.group==='card', nm=String((a&&a.name)||'');
  if(card){
    if(/noon|نون/.test(nm)) return 'noon';
    if(/cib/.test(nm)) return 'cib-titanium';
    return artFromText(hint)||artFromText(nm)||'card';
  }
  return artFromText(hint)||artFromText(nm)||((a&&a.kind==='bank')?'cib-prime':'bank');
}
function accBadge(a,size,hint){
  const s=size||34;
  let k=a&&a.img?String(a.img).replace(/^.*\//,'').replace(/\.png$/i,''):'';
  if(!ACC_IMG[k]) k=accArtKey(a,hint);
  if(ACC_IMG[k]) return '<img class="abic" alt="" width="'+s+'" height="'+s+'" src="'+ACC_IMG[k]+'">';
  return '<img class="abic" alt="" width="'+s+'" height="'+s+'" src="data:image/svg+xml,'+encodeURIComponent(ACC_SVG[k]||ACC_SVG.bank)+'">';
}
function accPick(id,list,sel){
  const v=sel||((list[0]&&list[0].id)||'');
  return '<input type="hidden" id="'+id+'" value="'+v+'"><div class="apick" data-for="'+id+'">'+
    list.map(a=>'<div class="ap'+(a.id===v?' on':'')+'" data-id="'+a.id+'">'+accBadge(a,30)+'<div class="apn"><b>'+esc(a.name)+'</b>'+
      (a.group==='card'&&num(a.limit)>0?'<small>متاح '+nf(Math.round((num(a.limit)-num(a.bal))*100)/100)+'</small>':'')+'</div></div>').join('')+'</div>';
}
/* ---------- رصيدي ---------- */
function balanceScreen(){
  const all=accs(), cards=cardsAcc();
  const find=(re,extra)=>all.find(a=>re.test(a.name||''))||extra;
  const cib=find(/CIB/i, all.find(a=>a.group==='avail'&&a.kind==='bank'));
  const ahli=find(/أهلي|اهلي/, all.find(a=>a.group==='asset'&&/خزنة|تحويش/.test(a.name||''))||all.find(a=>a.group==='asset'));
  const v=find(/فودافون/);
  const w=find(/محفظة/, null);
  const wAcc=(w&&v&&w.id===v.id)?all.find(a=>a.group==='avail'&&a.kind==='cash'&&a.id!==(v||{}).id):w;
  const used=[cib,ahli,v,wAcc].filter(Boolean).map(a=>a.id).concat(cards.map(c=>c.id));
  const rest=all.filter(a=>used.indexOf(a.id)<0&&a.group!=='card');
  const cv=cib?num(cib.bal):0, av=ahli?num(ahli.bal):0, wv=wAcc?num(wAcc.bal):0, vv=v?num(v.bal):0;
  const liq=Math.round((cv+vv+wv)*100)/100, cash=Math.round((liq+av)*100)/100, ow=owed(), net=Math.round((cash-ow)*100)/100;
  const row=(label,val,acc)=>'<div class="row" '+(acc?'data-a="acc" data-id="'+acc.id+'"':'')+'><div class="ic">'+(acc?accBadge(acc,32,label):pic('wallet',18))+'</div><div><b>'+esc(label)+'</b></div><b>'+M(val)+'</b></div>';
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>رصيدي</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(cib?row('حساب CIB (والأنستاباي عليه)',cv,cib):'')+(ahli?row('بنك الأهلي (التحويش)',av,ahli):'')+
    cards.map(c=>row(c.name,num(c.bal),c)).join('')+(v?row('فودافون كاش',vv,v):'')+(wAcc?row('المحفظة',wv,wAcc):'')+
    rest.map(a=>row(a.name,num(a.bal),a)).join('')+'</div>'+
    '<div class="card"><div class="row" style="cursor:default"><div><b>السيولة المتاحة</b><small>المحفظة + CIB + فودافون</small></div><b class="in">'+M(liq)+'</b></div>'+
    '<div class="row" style="cursor:default"><div><b>الإجمالي كاش</b></div><b>'+M(cash)+'</b></div>'+
    '<div class="row" style="cursor:default"><div><b>الصافي بعد خصم الفيزا</b>'+(ow?'':'<small>مفيش مديونية على الفيزا</small>')+'</div><b>'+M(net)+'</b></div></div>'+
    '<small style="display:block;padding:0 4px">الفيزا بتظهر بس لما يكون عليها مديونية.</small>';
}
/* ---------- المزيد ---------- */
function moreScreen(){
  const item=(icon,t,s,a)=>'<div class="row" data-a="go" data-k="'+a+'"><div class="ic">'+pic(icon,19)+'</div><div><b>'+t+'</b><small>'+s+'</small></div><small>‹</small></div>';
  return '<h1 style="margin-bottom:12px">المزيد</h1><div class="card">'+
    item('card','الحسابات','سيولة · أصول · فيزا','accounts')+
    item('wallet','رصيدي','بالترتيب اللي بتطلبه','balance')+
    item('target','الميزانيات',(D.budgets||[]).length+' ميزانية','budgets')+
    item('cal','الالتزامات والأقساط',(D.oblig||[]).length+' التزام','coms')+
    item('flag','الأهداف',(D.goals||[]).length+' هدف','goals')+
    item('repeat','المتكرر والتذكيرات',(D.recurring||[]).length+' متكرر','recurring')+
    item('tag','التصنيفات',catsList().length+' تصنيف','cats')+
    item('history','سجل التعديلات',(D.audit||[]).length+' سطر','audit')+'</div>'+
    '<div class="card">'+
    item('moon','المظهر','فاتح · داكن · تلقائي','theme')+
    item('eye','إخفاء الأرقام',PRO.hide?'مفعّل':'مقفول','hide')+
    item('lock','قفل التطبيق','رقم سري ٤ أرقام','lock')+
    item('save','النسخة الاحتياطية','تصدير واستعادة','backup')+
    item('info','عن التطبيق','فلوسي برو · تصميم eng.mostafa osman','about')+'</div>'+
    '<div style="text-align:center;color:var(--mut);font-size:11.5px;padding:6px 0 2px">فلوسي برو · '+BUILD+'</div>';
}
/* ---------- الشل ---------- */
const PRO_ROUTES={home:homeScreen,moves:movesScreen,balance:balanceScreen,more:moreScreen,
  ana:anaScreen,gold:goldScreen,coms:comsScreen,com:id=>comScreen(id),accounts:accountsScreen,
  stmt:id=>stmtScreen(id),report:reportScreen,budgets:budgetsScreen,goals:goalsScreen,
  recurring:recurringScreen,cats:catsScreen,audit:auditScreen,backup:backupScreen,about:aboutScreen,
  summary:summaryScreen,theme:themeScreen};
function proNav(active){
  const tabs=[['home','الرئيسية','home'],['moves','الحركات','list'],['add','','plus'],['ana','التحليلات','chart'],['more','المزيد','more']];
  return '<nav>'+tabs.map(t=>{
    const k=t[0], label=t[1], ic=t[2];
    if(k==='add') return '<div data-a="add"><div class="fab">'+pic('plus',26)+'</div></div>';
    return '<div data-a="tab" data-k="'+k+'" class="'+(active===k?'on':'')+'"><span>'+pic(ic,20)+'</span>'+label+'</div>';
  }).join('')+'</nav>';
}
function proRoute(){
  const r=(location.hash||'#/home').replace(/^#\/?/,'').split('?')[0]||'home';
  const p=r.split('/'); return {name:p[0]||'home', param:p[1]||''};
}
const PRO_MORETAB=['balance','accounts','more','budgets','goals','recurring','cats','audit','backup','about','theme','summary','coms','gold','stmt','com'];
function proBody(){
  const rt=proRoute(), fn=PRO_ROUTES[rt.name]||homeScreen;
  const nav=PRO_MORETAB.indexOf(rt.name)>=0?'more':rt.name;
  return {html:fn(rt.param)+'<div class="navspace"></div>'+proNav(nav), name:rt.name};
}
function proRender(){ const b=proBody(); document.body.className=hideCls();
  document.body.innerHTML=b.html; document.body.setAttribute('data-screen',b.name);
  if(window.__proAfter) { window.__proAfter(); window.__proAfter=null; }
}
function proPaint(){ proRender(); }
window.render=proRender;
document.addEventListener('change',e=>{
  const i=e.target; if(!i||i.type!=='file') return;
  const row=i.closest?i.closest('.pfrow'):null; if(!row) return;
  const lbl=row.querySelector('.pflbl'); if(!lbl) return;
  const n=i.files?i.files.length:0, one=(i.accept||'').indexOf('json')>=0;
  lbl.textContent=n?(one?'ملف واحد مختار':n===1?'صورة واحدة':n===2?'صورتين':n+' صور'):(one?'مفيش ملف مختار':'مفيش صور مختارة');
},true);
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'); if(!el) return;
  const a=el.dataset.a,k=el.dataset.k;
  if(a==='tab'){ location.hash='#/'+k; proRender(); return; }
  if(a==='go'){ if(el.dataset.f) PRO.f=el.dataset.f; if(el.dataset.c) PRO.fc=el.dataset.c; location.hash='#/'+k; proRender(); return; }
  if(a==='back'){ history.back(); return; }
  if(a==='per'){ PRO.period=k; try{localStorage.setItem('flusy.period',k)}catch(e){}
    if(k==='custom'&&(!PRO.from||!PRO.to)){ PRO.from=PRO.from||monthStart(); PRO.to=PRO.to||monthEnd();
      try{localStorage.setItem('flusy.from',PRO.from);localStorage.setItem('flusy.to',PRO.to)}catch(e){} }
    proPaint(); return; }
  if(a==='hide'){ PRO.hide=!PRO.hide; proPaint(); return; }
  if(a==='nweye'){ PRO.nwHide=!PRO.nwHide; try{localStorage.setItem('flusy.nwhide',PRO.nwHide?'1':'0')}catch(e){} proPaint(); return; }
  if(a==='netw'){ PRO.netOpen=!PRO.netOpen; try{localStorage.setItem('flusy.nw',PRO.netOpen?'1':'0')}catch(e){} proPaint(); return; }
  if(a==='filt'){ PRO.f=k; if(k==='all') PRO.fc=''; proPaint(); return; }
  if(a==='add'){ const now=Date.now(); if(now-__addT<400) return; __addT=now;
    if(document.querySelector('.back.on')||document.getElementById('proback')) return; openAdd(el.dataset.k||'out'); return; }
  if(a==='gSave'){ const vals={}; document.querySelectorAll('[data-p]').forEach(inp=>{ vals[inp.dataset.p]=num(inp.value); });
    let base=vals['21']||0;
    if(!base&&vals['24']) base=Math.round(vals['24']*21/24*100)/100;
    if(!base&&vals['18']) base=Math.round(vals['18']*21/18*100)/100;
    if(base){ D.settings.goldPrice21=base; D.settings.gold24=vals['24']||Math.round(base*24/21*100)/100; D.settings.gold18=vals['18']||Math.round(base*18/21*100)/100; }
    D.settings.goldPriceDate=todayL(); v3log('حدّث أسعار الدهب'); save(); buzz(); proPaint(); toast('الأسعار اتحفظت'); return; }
  if(a==='gAdd'){ goldSheet(); return; }
  if(a==='gEdit'){ const g=golds().find(x=>x.id===el.dataset.id); if(g) goldSheet(g); return; }
  if(a==='obAdd'){ obligSheet(); return; }
  if(a==='obEdit'){ const o=obls().find(x=>x.id===el.dataset.id); if(o) obligSheet(o); return; }
  if(a==='obDel'){ const id=el.dataset.id; if(confirm('تحذف الالتزام؟')){ D.oblig=D.oblig.filter(x=>x.id!==id); v3log('حذف التزام'); save(); history.back(); proRender(); toast('اتحذف'); } return; }
  if(a==='obPay'){ paySheet(el.dataset.id); return; }
  if(a==='budAdd'){ budgetSheet(); return; }
  if(a==='budEdit'){ const bd=(D.budgets||[]).find(x=>x.id===el.dataset.id); if(bd) budgetSheet(bd); return; }
  if(a==='budFrom'){ budgetFromPeriod(); return; }
  if(a==='recon'){ reconAccount(el.dataset.id); return; }
  if(a==='copy'){ copyStmt(el.dataset.id); return; }
  if(a==='sumShare'){ shareSummary(); return; }
  if(a==='exp'){ exportJSON(); return; }
  if(a==='themeSet'){ localStorage.setItem('flusy.theme',k); applyTheme(); proPaint(); return; }
  if(a==='acc'){ location.hash='#/stmt/'+el.dataset.id; proRender(); return; }
  if(a==='accNew'){ accSheet(); return; }
  if(a==='accEdit'){ accSheet(accById(el.dataset.id)); return; }
  if(a==='ed'){ moveSheet(el.dataset.id); return; }
  if(a==='lock'){ lockSheet(); return; }
  if(a==='goalAdd'){ goalSheet(); return; }
  if(a==='recAdd'){ recSheet(); return; }
  if(a==='catAdd'){ catSheet(); return; }
});
document.addEventListener('change',e=>{
  if(e.target&&(e.target.id==='cfrom'||e.target.id==='cto')){
    if(e.target.id==='cfrom'){ PRO.from=e.target.value; try{localStorage.setItem('flusy.from',PRO.from)}catch(err){} }
    else { PRO.to=e.target.value; try{localStorage.setItem('flusy.to',PRO.to)}catch(err){} }
    clearTimeout(window.__perT); window.__perT=setTimeout(()=>{ try{ proPaint(); }catch(err){} },150);
  }
},true);
document.addEventListener('input',e=>{
  if(e.target&&(e.target.id==='cfrom'||e.target.id==='cto')){
    if(e.target.id==='cfrom'){ PRO.from=e.target.value; try{localStorage.setItem('flusy.from',PRO.from)}catch(err){} }
    else { PRO.to=e.target.value; try{localStorage.setItem('flusy.to',PRO.to)}catch(err){} }
    return;
  }
  if(e.target&&e.target.id==='bankbal'){ const el=e.target.closest('[data-screen]')||document.body; const btn=document.querySelector('[data-a="recon"]');
    const id=btn?btn.dataset.id:''; const a=accById(id); if(!a) return;
    const d=Math.round((num(e.target.value)-num(a.bal))*100)/100; const box=document.getElementById('bankdiff');
    if(box) box.innerHTML=e.target.value===''?'اكتب الرصيد عشان يوريك الفرق':(d===0?'مطابق تمامًا ✅':'فيه فرق '+nf(Math.abs(d))+(d>0?' زيادة في البنك':' ناقص عن المسجل'));
  }
});
/* ---------- ورقة الإضافة ---------- */
function openAdd(kind){
  if(document.getElementById('proback')) return;
  const t=kind==='in'?'دخل':kind==='xfer'?'تحويل':'مصروف';
  const accsL=availA().concat(assetA()).concat(cardsAcc());
  const accOpts=list=>list.map(a=>'<option value="'+a.id+'">'+esc(a.name)+'</option>').join('');
  const cardInfo=id=>{ const a=accById(id); if(!a||a.group!=='card') return '';
    const lim=num(a.limit), used=num(a.bal);
    return lim>0?('المتاح على الفيزا '+nf(Math.round((lim-used)*100)/100)+' من حد '+nf(lim)+' · المستخدم '+nf(used))
                :('المستخدم على الفيزا '+nf(used)); };
  const noCards=(kind!=='in'&&!cardsAcc().length)?'<div class="note" style="margin:-4px 0 8px">مفيش فيزا مسجّلة. ضيفها من «الحسابات» ← «حساب جديد» واختار النوع «فيزا مشتريات».</div>':'';
  const back=document.createElement('div'); back.className='back on'; back.id='proback';
  back.innerHTML='<div class="psheet"><h3>'+t+' جديد</h3>'+
    '<label>المبلغ</label><input id="pamt" inputmode="decimal" placeholder="0" autofocus>'+
    '<label>البيان</label><input id="pname" placeholder="'+(kind==='in'?'مثلاً المرتب':'مثلاً أكل')+'">'+
    (kind==='out'?'<label>التصنيف</label><div class="chips">'+(catNames()).map(c=>'<i data-c="'+esc(c)+'">'+esc(c)+'</i>').join('')+'</div>':'')+
    '<label>'+(kind==='xfer'?'من حساب':'الحساب')+'</label>'+accPick('pacc',accsL,'')+
    (kind==='xfer'?'<label>إلى حساب</label>'+accPick('pto',accsL,accsL[1]?accsL[1].id:''):'')+
    '<div class="f2"><div><label>التاريخ</label><input id="pdate" type="date" value="'+todayL()+'"></div></div>'+
    '<div class="note" id="paccinfo" style="margin:-4px 0 8px"></div>'+noCards+
    '<label>صور الفاتورة (اختياري)</label><div class="pfrow"><label class="pfbtn" for="patt">اختار صور</label><span class="pflbl">مفيش صور مختارة</span><input id="patt" type="file" accept="image/*" multiple></div>'+
    '<div class="pact"><button class="pb" id="psave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button></div></div>';
  back.dataset.t0=String(Date.now());
  document.body.appendChild(back); vvSync();
  const _ps=back.querySelector('.psheet'); if(_ps) _ps.style.display='block';
  const amt=back.querySelector('#pamt');
  if(amt){ try{ amt.focus({preventScroll:true}); }catch(e){} requestAnimationFrame(()=>{ try{ amt.focus({preventScroll:true}); }catch(e){} }); }
  const info=back.querySelector('#paccinfo'), paccEl=back.querySelector('#pacc'), ptoEl=back.querySelector('#pto');
  const showInfo=()=>{ if(!info) return; let t=cardInfo(paccEl?paccEl.value:''); if(ptoEl) t+= (t?' · ':'')+cardInfo(ptoEl.value); info.textContent=t; };
  if(paccEl){ paccEl.addEventListener('change',showInfo); }
  if(ptoEl){ ptoEl.addEventListener('change',showInfo); }
  showInfo();
  let cat='';
  back.addEventListener('click',e=>{
    if(Date.now()-(+back.dataset.t0||0)<400) return;
    if(e.target.closest('[data-close]')||e.target===back){ back.remove(); return }
    const c=e.target.closest('[data-c]'); if(c){ back.querySelectorAll('[data-c]').forEach(x=>x.classList.remove('on')); c.classList.add('on'); cat=c.dataset.c; return }
    const ap=e.target.closest('.ap');
    if(ap){ const wrap=ap.closest('.apick'); const hid=wrap?back.querySelector('#'+wrap.dataset.for):null;
      wrap.querySelectorAll('.ap').forEach(x=>x.classList.remove('on')); ap.classList.add('on');
      if(hid){ hid.value=ap.dataset.id; hid.dispatchEvent(new Event('change',{bubbles:true})); }
      return; }
    if(e.target.id==='psave'){ proSaveMove(kind,back,cat); }
  });
}
function proSaveMove(kind,back,cat){
  const amt=num(back.querySelector('#pamt').value);
  const name=back.querySelector('#pname').value.trim();
  const acc=back.querySelector('#pacc').value;
  const to=kind==='xfer'?back.querySelector('#pto').value:'';
  const date=back.querySelector('#pdate').value||todayL();
  const inp=back.querySelector('#pamt');
  if(!amt){ inp.classList.add('bad'); return }
  if(kind==='xfer'&&acc===to){ toast('اختار حسابين مختلفين'); return }
  const rec={id:uid(),dir:kind,amt:amt,name:name||(kind==='in'?'داخل':kind==='xfer'?'تحويل':'خارج'),cat:kind==='out'?(cat||'أخرى'):'',date:date,acc:acc};
  if(kind==='xfer') rec.to=to;
  D.move.push(rec);
  const a=accById(acc), t2=kind==='xfer'?accById(to):null;
  if(a){ const card=a.group==='card';
    const d=kind==='in'?(card?-amt:amt):(card?amt:-amt);
    a.bal=Math.round((num(a.bal)+d)*100)/100; }
  if(t2){ const cardT=t2.group==='card';
    t2.bal=Math.round((num(t2.bal)+(cardT?-amt:amt))*100)/100; }
  v3log((kind==='in'?'أضاف دخل':kind==='xfer'?'تحويل':'أضاف مصروف')+' '+nf(amt));
  const fi=back.querySelector('#patt');
  const files=fi&&fi.files?Array.from(fi.files):[];
  if(files.length){ saveAtts(files,rec).then(()=>{ save(); back.remove(); buzz(); proRender(); toast('اتحفظت مع '+files.length+' صورة'); }); return; }
  save(); back.remove(); buzz(); proRender(); toast('تمت الإضافة');
}
/* ---------- توست ---------- */
window.toast=function(msg){
  let t=document.getElementById('ptoast');
  if(!t){ t=document.createElement('div'); t.id='ptoast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add('on');
  clearTimeout(window.__pt); window.__pt=setTimeout(()=>t.classList.remove('on'),1800);
};
/* ---------- التشغيل ---------- */
if(!location.hash) location.hash='#/home';
applyTheme();
if(window.matchMedia){ try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme) }catch(e){} }
proRender();
splash();
if(lockOn()) lockScreen();

/* ================= التحليلات ================= */
function pRangePrev(){
  const t=new Date(), iso=d=>d.toISOString().slice(0,10);
  if(PRO.period==='day'){const d=new Date(t);d.setDate(d.getDate()-1);return [iso(d),iso(d)]}
  if(PRO.period==='week'){const d=new Date(t);const wd=(d.getDay()+1)%7;d.setDate(d.getDate()-wd-7);const a=iso(d);const b=new Date(d);b.setDate(b.getDate()+6);return [a,iso(b)]}
  if(PRO.period==='year'){const y=t.getFullYear()-1;return [y+'-01-01',y+'-12-31']}
  if(PRO.period==='cycle'){const day=num(D.settings.payDay)||1;const y=t.getFullYear(),m=t.getMonth();
    const start=(t.getDate()>=day)?new Date(y,m-1,day):new Date(y,m-2,day);
    const end=new Date(start.getFullYear(),start.getMonth()+1,day-1);return [iso(start),iso(end)]}
  const a=new Date(t.getFullYear(),t.getMonth()-1,1),b=new Date(t.getFullYear(),t.getMonth(),0);return [iso(a),iso(b)];
}
function sumRange(r,dir){
  return Math.round(live(D.move).filter(m=>{const d=String(m.date||'').slice(0,10);return d>=r[0]&&d<=r[1]&&m.dir===dir&&!m.pass}).reduce((s,m)=>s+num(m.amt),0)*100)/100;
}
function dayBars(){
  const r=pRange(), out=[];
  if(PRO.period==='year'){
    const y=r[0].slice(0,4);
    for(let m=0;m<12;m++){ const k=y+'-'+String(m+1).padStart(2,'0');
      const v=live(D.move).filter(x=>String(x.date||'').slice(0,7)===k&&x.dir==='out'&&!x.pass).reduce((s,x)=>s+num(x.amt),0);
      out.push([AR[m].slice(0,3),v]); }
    return out;
  }
  const a=new Date(r[0]+'T00:00:00'), b=new Date(r[1]+'T00:00:00');
  let n=Math.round((b-a)/86400000)+1; if(n<1) n=1; if(n>31) n=31;
  for(let i2=0;i2<n;i2++){ const d=new Date(a); d.setDate(d.getDate()+i2);
    const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const v=live(D.move).filter(x=>String(x.date||'').slice(0,10)===k&&x.dir==='out'&&!x.pass).reduce((s,x)=>s+num(x.amt),0);
    out.push([String(d.getDate()),v]); }
  return out;
}
function budFor(cat){const b=(D.budgets||[]).find(x=>x.cat===cat);return b?num(b.amt):0}
function anaScreen(){
  const i=sumIn(),o=sumOut(),pr=pRangePrev(),pi=sumRange(pr,'in'),po=sumRange(pr,'out');
  const bars=dayBars(),mx=Math.max(1,...bars.map(b=>b[1]));
  const ents=Object.entries(spendBy()).sort((a,b)=>b[1]-a[1]);
  const dPct=po?Math.round((o-po)/po*100):0;
  const bar=(b)=>'<div class="bcol"><div class="btrack"><div class="bfill" style="height:'+(b[1]?Math.max(3,Math.round(b[1]/mx*100)):0)+'%"></div></div><small>'+b[0]+'</small></div>';
  return '<div class="top"><div><small>'+pName()+'</small><h1>التحليلات</h1></div><button class="ib" data-a="hide">'+pic(PRO.hide?'eyeoff':'eye',18)+'</button></div>'+
    perT()+
    '<div class="card"><h3>المصروف يوم بيوم</h3><div class="bars">'+bars.map(bar).join('')+'</div>'+
      (bars.every(b=>!b[1])?'<div class="note">مفيش مصروفات مسجلة في الفترة دي.</div>':'')+'</div>'+
    '<div class="card"><h3>مقارنة بالفترة اللي فاتت</h3>'+
      '<div class="cmp"><div><small>القبض</small><b class="in">'+M(i)+'</b><small style="color:var(--mut)">قبل: '+M(pi)+'</small></div>'+
      '<div><small>اتصرف</small><b class="out">'+M(o)+'</b><small style="color:var(--mut)">قبل: '+M(po)+'</small></div></div>'+
      '<div class="note">'+(po?(dPct>0?'صرفت أكتر من الفترة اللي فاتت بـ '+Math.abs(dPct)+'%':'صرفت أقل من الفترة اللي فاتت بـ '+Math.abs(dPct)+'%'):'مفيش بيانات للفترة اللي فاتت')+'</div></div>'+
    '<div class="card"><h3>التصنيفات والميزانية</h3>'+(ents.length?ents.map(([c,v],k)=>{
      const b=budFor(c),pct=b?Math.min(100,Math.round(v/b*100)):0;
      return '<div class="catb"><div class="row" style="padding:4px 0"><span style="color:'+COL[k%9]+'">●</span><div><b>'+esc(c)+'</b>'+(b?'<small>من '+M(b)+'</small>':'')+'</div><b>'+M(v)+'</b></div>'+
        (b?'<div class="track"><i style="width:'+pct+'%;background:'+(pct>=100?'var(--out)':'var(--pri)')+'"></i></div>':'')+'</div>'}).join(''):'<div class="empty">مفيش مصروفات في الفترة دي</div>')+'</div>';
}
/* ================= الدهب ================= */
function goldPrices(){
  const p=num(D.settings.goldPrice21)||0;
  return {18:num(D.settings.gold18)||Math.round(p*18/21*100)/100,21:p,24:num(D.settings.gold24)||Math.round(p*24/21*100)/100};
}
function goldScreen(){
  const gs=golds(),pr=goldPrices(),val=goldValue(),cost=goldCost(),profit=Math.round((val-cost)*100)/100;
  const row=g=>{const v=Math.round(num(g.grams)*pr[21]*num(g.karat||24)/24*100)/100,paid=num(g.paid)||num(g.grams)*num(g.cost),pl=Math.round((v-paid)*100)/100;
    return '<div class="row" data-a="gEdit" data-id="'+g.id+'"><div class="ic">'+pic('coin',18)+'</div><div><b>'+nf(g.grams)+' جرام · عيار '+num(g.karat||24)+'</b><small>'+(g.date?dLabel(g.date):'تاريخ الشراء غير مسجل')+' · دفع '+M(paid)+'</small></div><b class="'+(pl>=0?'in':'out')+'">'+(pl>=0?'+':'−')+M(Math.abs(pl))+'</b></div>'};
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>الدهب</h1><span style="width:40px"></span></div>'+
    '<div class="card"><h3>سعر الجرام النهاردة</h3><div class="prices">'+
      [18,21,24].map(k=>'<label><small>عيار '+k+'</small><input inputmode="decimal" data-p="'+k+'" value="'+(pr[k]||'')+'"></label>').join('')+
      '</div><button class="pb" data-a="gSave">حفظ الأسعار</button>'+
      (D.settings.goldPriceDate?'<div class="note">آخر تحديث: '+dLabel(D.settings.goldPriceDate)+'</div>':'')+'</div>'+
    '<div class="card"><div class="row" style="cursor:default"><div><b>قيمة الدهب</b><small>'+nf(goldGrams())+' جرام</small></div><b>'+M(val)+'</b></div>'+
      '<div class="row" style="cursor:default"><div><b>اللي دفعته</b></div><b>'+M(cost)+'</b></div>'+
      '<div class="row" style="cursor:default"><div><b>'+(profit>=0?'مكسب':'خسارة')+'</b></div><b class="'+(profit>=0?'in':'out')+'">'+(profit>=0?'+':'−')+M(Math.abs(profit))+'</b></div></div>'+
    '<div class="card"><h3>المقتنيات</h3>'+(gs.length?gs.map(row).join(''):'<div class="empty">مفيش مقتنيات مسجلة</div>')+
      '<button class="pb sc" data-a="gAdd" style="margin-top:10px">+ ضيف مقتنى</button></div>';
}

/* ================= الالتزامات ================= */
function obligPays(id){return live(D.move).filter(m=>m.oid===id&&m.dir==='out').sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')))}
function obligPaidN(o){return num(o.paidN)+obligPays(o.id).length}
function obligInfo(o){
  const amt=num(o.amt), total=num(o.total)||0, paidN=obligPaidN(o);
  const paidAmt=Math.round(obligPays(o.id).reduce((s,m)=>s+num(m.amt),0)*100)/100;
  const rem=total?Math.max(0,Math.round((amt*total-paidAmt)*100)/100):Math.max(0,amt-paidAmt);
  return {amt:amt,total:total,paidN:paidN,paidAmt:paidAmt,rem:rem,left:total?Math.max(0,total-paidN):0};
}
function comsScreen(){
  const list=obls();
  const monthly=Math.round(list.reduce((s,o)=>s+num(o.amt),0)*100)/100;
  const row=o=>{const i=obligInfo(o);
    return '<div class="row" data-a="go" data-k="com/'+o.id+'"><div class="ic">'+pic('cal',18)+'</div><div><b>'+esc(o.label||'التزام')+'</b>'+
      '<small>'+(i.total?i.paidN+' من '+i.total+' قسط':'القسط '+M(i.amt))+' · باقي '+M(i.rem)+'</small></div><b>'+M(i.amt)+'</b></div>'};
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>الالتزامات</h1><span style="width:40px"></span></div>'+
    '<div class="card"><small>إجمالي الأقساط الشهرية</small><b style="font-size:26px;display:block">'+M(monthly)+'</b></div>'+
    '<div class="card">'+(list.length?list.map(row).join(''):'<div class="empty">مفيش التزامات مسجلة</div>')+
      '<button class="pb sc" data-a="obAdd" style="margin-top:10px">+ ضيف التزام</button></div>';
}
function comScreen(id){
  const o=obls().find(x=>x.id===id);
  if(!o) return '<div class="top"><button class="ib" data-a="back">‹</button><h1>التزام</h1><span style="width:40px"></span></div><div class="card"><div class="empty">الالتزام مش موجود</div></div>';
  const i=obligInfo(o), pays=obligPays(id);
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>'+esc(o.label||'التزام')+'</h1><span style="width:40px"></span></div>'+
    '<div class="card"><div class="big">'+M(i.rem)+'</div><small>الباقي من الالتزام</small>'+
      '<div class="grid2"><div><small>القسط</small><b>'+M(i.amt)+'</b></div>'+
      '<div><small>الأقساط المدفوعة</small><b>'+(i.total?i.paidN+' من '+i.total:i.paidN)+'</b></div>'+
      '<div><small>المتبقي</small><b>'+(i.total?i.left+' قسط':'—')+'</b></div>'+
      '<div><small>القسط الجاي</small><b>'+(o.next?dLabel(o.next):'—')+'</b></div></div>'+
      (i.total?'<div class="track" style="margin-top:12px"><i style="width:'+Math.min(100,Math.round(i.paidN/i.total*100))+'%;background:var(--in)"></i></div>':'')+
      '<button class="pb" data-a="obPay" data-id="'+id+'" style="margin-top:14px">سجّل دفع</button></div>'+
    '<div class="card"><h3>سجل الدفعات</h3>'+(pays.length?pays.map(m=>'<div class="row" style="cursor:default"><div class="ic">'+pic('down',16)+'</div><div><b>'+(m.name||'دفع قسط')+'</b><small>'+dLabel(m.date)+'</small></div><b class="out">−'+M(m.amt)+'</b></div>').join(''):'<div class="empty">مفيش دفعات مسجلة</div>')+'</div>'+
    '<button class="pb sc" data-a="obDel" data-id="'+id+'">حذف الالتزام</button>';
}

/* ================= الحسابات وكشف الحساب ================= */
function accEffect(m,id){
  const a=accById(id), card=!!(a&&a.group==='card'), sign=card?-1:1;
  let e=0;
  if(m.acc===id) e+=(m.dir==='in'?num(m.amt):-num(m.amt))*sign;
  if(m.dir==='xfer'&&m.to===id) e+=num(m.amt)*sign;
  return Math.round(e*100)/100;
}
function accMoves(id){return live(D.move).filter(m=>m.acc===id||m.to===id).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')))}
function accOpening(id){
  const a=accById(id); if(!a) return 0;
  const net=accMoves(id).reduce((s,m)=>s+accEffect(m,id),0);
  return Math.round((num(a.bal)-net)*100)/100;
}
function accountsScreen(){
  const sub=a=>a.group==='card'?('مديونية'+(num(a.limit)>0?' · المتاح '+nf(Math.round((num(a.limit)-num(a.bal))*100)/100):'')):esc(kindName(a.kind));
  const grp=(t,arr)=>arr.length?'<div class="card"><h3>'+t+'</h3>'+arr.map(a=>'<div class="row" data-a="go" data-k="stmt/'+a.id+'"><div class="ic">'+accBadge(a,32)+'</div><div><b>'+esc(a.name)+'</b><small>'+sub(a)+'</small></div><b>'+M(a.bal)+'</b></div>').join('')+'</div>':'';
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>الحسابات</h1><button class="ib" data-a="accNew">'+pic('plus',18)+'</button></div>'+
    grp('متاح',availA())+grp('أصول',assetA())+grp('فيزا (التزام)',cardsAcc())+
    '<div class="note">اضغط على أي حساب يفتح كشف الحساب. الزائد فوق يضيف حساب جديد.</div>';
}
function accSheet(a){
  const isNew=!a; a=a||{id:'',name:'',bal:'',group:'avail',kind:'bank',limit:''};
  const curImg=(a&&a.img)?String(a.img).replace(/^.*\//,'').replace(/\.png$/i,''):''; let imgPick=curImg;
  const b=sheetOpen('<h3>'+(isNew?'حساب جديد':'تعديل حساب')+'</h3>'+
    '<label>الاسم</label><input id="an" value="'+esc(a.name||'')+'" placeholder="مثلاً فيزا مشتريات 5899">'+
    '<label>النوع</label><select id="ag">'+
      '<option value="avail">سيولة (متاح)</option><option value="asset">أصل مش سايل</option><option value="card">فيزا مشتريات (التزام)</option></select>'+
    '<div class="f2"><div><label id="abl">الرصيد الحالي</label><input id="ab" inputmode="decimal" value="'+(a.bal===''?'':a.bal)+'"></div>'+
      '<div id="alw" style="display:none"><label>حد الائتمان</label><input id="al" inputmode="decimal" value="'+(a.limit||'')+'"></div></div>'+
    '<div class="note" id="anote" style="display:none">اكتب المديونية الحالية على الفيزا (اللي عليها دلوقتي) وحد الائتمان.</div>'+
    '<label>صورة الحساب</label><div class="imgpick" id="aip">'+Object.keys(ACC_IMG).map(k=>'<i data-k="'+k+'" class="'+(curImg===k?'on':'')+'" title="'+ACC_NAME[k]+'"><img src="'+ACC_IMG[k]+'" alt=""></i>').join('')+'<i data-k="" class="'+(curImg?'':'on')+'">تلقائي</i></div>'+
    
    '<div class="pact"><button class="pb" id="asave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button></div>');
  const sel=b.querySelector('#ag'); if(sel) sel.value=a.group||'avail';
  const sync=()=>{ const card=sel.value==='card';
    const w=b.querySelector('#alw'), l=b.querySelector('#abl'), n=b.querySelector('#anote');
    if(w) w.style.display=card?'':'none'; if(n) n.style.display=card?'':'none';
    if(l) l.textContent=card?'المديونية الحالية':'الرصيد الحالي'; };
  if(sel) sel.addEventListener('change',sync); sync();
  b.addEventListener('click',e=>{
    const ip=e.target.closest('.imgpick i');
    if(ip){ imgPick=ip.dataset.k||''; b.querySelectorAll('.imgpick i').forEach(x=>x.classList.remove('on')); ip.classList.add('on'); return; }
    if(e.target.id!=='asave') return;
    const name=(b.querySelector('#an').value||'').trim(); if(!name){ b.querySelector('#an').classList.add('bad'); return }
    const g=sel.value, bal=num(b.querySelector('#ab').value), lim=num(b.querySelector('#al').value);
    if(isNew){ D.acc.push({id:uid(),name:name,bal:bal,kind:g==='card'?'card':(g==='asset'?'cash':'bank'),group:g,limit:g==='card'?lim:undefined,upd:todayL()}); v3log('أضاف حساب '+name); }
    else { const t=accById(a.id); if(t){ t.name=name; t.group=g; t.bal=bal; if(g==='card') t.limit=lim; t.kind=g==='card'?'card':(g==='asset'?'cash':'bank'); t.upd=todayL(); v3log('عدّل حساب '+name); } }
    const tgt=isNew?D.acc[D.acc.length-1]:accById(a.id);
    if(tgt){ if(imgPick) tgt.img=imgPick; else delete tgt.img; }
    save(); b.remove(); buzz(); proPaint(); toast('اتحفظ');
  });
}
function stmtScreen(id){
  const a=accById(id);
  if(!a) return '<div class="top"><button class="ib" data-a="back">‹</button><h1>كشف حساب</h1><span style="width:40px"></span></div><div class="card"><div class="empty">الحساب مش موجود</div></div>';
  const open=accOpening(id), ms=accMoves(id).slice().reverse();
  let run=open; const rows=[];
  ms.slice().reverse().forEach(m=>{run=Math.round((run+accEffect(m,id))*100)/100;});
  // rebuild in chronological order with running balance
  let bal=open; const lines=accMoves(id).map(m=>{bal=Math.round((bal+accEffect(m,id))*100)/100;return {m:m,bal:bal}}).reverse();
  const totalIn=Math.round(accMoves(id).filter(m=>accEffect(m,id)>0).reduce((s,m)=>s+accEffect(m,id),0)*100)/100;
  const totalOut=Math.round(accMoves(id).filter(m=>accEffect(m,id)<0).reduce((s,m)=>s+accEffect(m,id),0)*100)/100;
  return '<div class="top"><button class="ib" data-a="back">‹</button>'+accBadge(a,30)+'<h1 style="margin-inline-start:8px">'+esc(a.name)+'</h1><div style="display:flex;gap:8px"><button class="ib" data-a="accEdit" data-id="'+id+'">'+pic('pen',17)+'</button><button class="ib" data-a="copy" data-id="'+id+'">'+pic('save',17)+'</button></div></div>'+
    '<div class="card"><div class="big">'+M(a.bal)+'</div><small>الرصيد الحالي</small>'+
      '<div class="grid2" style="margin-top:12px"><div><small>رصيد أول المدة</small><b>'+M(open)+'</b></div>'+
      '<div><small>عدد الحركات</small><b>'+accMoves(id).length+'</b></div>'+
      '<div><small>'+(a.group==='card'?'زيادة المديونية':'داخل')+'</small><b class="in">+'+M(totalIn)+'</b></div>'+
      '<div><small>'+(a.group==='card'?'السداد':'خارج')+'</small><b class="out">'+M(totalOut)+'</b></div></div></div>'+
    '<div class="card"><h3>الحركات</h3>'+(lines.length?lines.map(l=>'<div class="row" style="cursor:default"><div class="ic">'+pic(l.m.dir==='in'?'down':l.m.dir==='xfer'?'swap':'up',16)+'</div><div><b>'+esc(l.m.name||'حركة')+'</b><small>'+dLabel(l.m.date)+'</small></div><div style="text-align:left"><b style="direction:ltr;unicode-bidi:isolate" class="'+(accEffect(l.m,id)>=0?'in':'out')+'">'+(accEffect(l.m,id)>=0?'+':'−')+M(Math.abs(accEffect(l.m,id)))+'</b><small>'+M(l.bal)+'</small></div></div>').join(''):'<div class="empty">مفيش حركات على الحساب</div>')+'</div>'+
    '<div class="card"><h3>'+(a.group==='card'?'مطابقة المديونية':'المطابقة مع البنك')+'</h3><label>'+(a.group==='card'?'المديونية اللي على الفيزا دلوقتي':'الرصيد اللي في البنك دلوقتي')+'</label><input id="bankbal" inputmode="decimal" placeholder="'+nf(a.bal)+'">'+
      '<div id="bankdiff" class="note">اكتب الرقم عشان يوريك الفرق</div>'+
      '<button class="pb" data-a="recon" data-id="'+id+'">'+(a.group==='card'?'ظبط المديونية':'ظبط الرصيد على البنك')+'</button></div>';
}

/* ================= التقرير والميزانيات ================= */
function reportScreen(){
  const o=sumOut(), i=sumIn(), ents=Object.entries(spendBy()).sort((a,b)=>b[1]-a[1]);
  const tx=txIn().filter(m=>m.dir==='out'&&!m.pass);
  const rows=ents.map(([c,v],k)=>{
    const items=tx.filter(m=>(m.cat||'أخرى')===c).sort((a,b)=>num(b.amt)-num(a.amt));
    return '<div class="card"><div class="row" style="cursor:default"><span style="color:'+COL[k%9]+'">●</span><div><b>'+esc(c)+'</b><small>'+items.length+' حركة · '+Math.round(v/Math.max(o,1)*100)+'%</small></div><b>'+M(v)+'</b></div>'+
      items.map(m=>'<div class="row" style="cursor:default;padding:6px 0"><div><small>'+esc(m.name||'مصروف')+' · '+dLabel(m.date)+'</small></div><small>'+M(m.amt)+'</small></div>').join('')+'</div>'}).join('');
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>صرفت إيه بالظبط</h1><span style="width:40px"></span></div>'+
    perT()+
    '<div class="card"><div class="big out">'+M(o)+'</div><small>إجمالي المصروف · '+pName()+'</small>'+
      '<div class="note">القبض '+M(i)+' · الفرق '+(i-o>=0?'+':'−')+M(Math.abs(Math.round((i-o)*100)/100))+'</div></div>'+
    (rows||'<div class="card"><div class="empty">مفيش مصروفات في الفترة دي</div></div>')+
    '<button class="pb" data-a="budFrom">اعمل ميزانية من الفترة دي</button>';
}
function budgetsScreen(){
  const cur=new Date(),mk=cur.getFullYear()+'-'+String(cur.getMonth()+1).padStart(2,'0');
  const spent={};live(D.move).filter(m=>String(m.date||'').slice(0,7)===mk&&m.dir==='out'&&!m.pass).forEach(m=>{const c=m.cat||'أخرى';spent[c]=(spent[c]||0)+num(m.amt)});
  const list=(D.budgets||[]);
  const tot=list.reduce((s,b)=>s+num(b.amt),0), used=Math.round(list.reduce((s,b)=>s+(spent[b.cat]||0),0)*100)/100;
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>الميزانيات</h1><span style="width:40px"></span></div>'+
    '<div class="card"><small>إجمالي الميزانية الشهرية</small><b style="font-size:26px;display:block">'+M(tot)+'</b>'+
      '<div class="note">اتصرف منها '+M(used)+' · فاضل '+M(Math.max(0,Math.round((tot-used)*100)/100))+'</div></div>'+
    '<div class="card">'+(list.length?list.map(b=>{const sp=spent[b.cat]||0,pct=Math.min(100,Math.round(sp/Math.max(num(b.amt),1)*100));
      return '<div class="catb" data-a="budEdit" data-id="'+b.id+'"><div class="row" style="padding:4px 0"><div><b>'+esc(b.cat)+'</b><small>'+M(sp)+' من '+M(b.amt)+'</small></div><b class="'+(sp>num(b.amt)?'out':'')+'">'+pct+'%</b></div>'+
      '<div class="track"><i style="width:'+pct+'%;background:'+(sp>num(b.amt)?'var(--out)':'var(--pri)')+'"></i></div></div>'}).join(''):'<div class="empty">مفيش ميزانيات. اضغط + تحت.</div>')+
      '<button class="pb sc" data-a="budAdd" style="margin-top:10px">+ ميزانية</button></div>';
}

/* ================= ملخص الشهر (كارت يتشارك كصورة) ================= */
function monthStats(){
  const t=new Date(), mk=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0');
  const pm=new Date(t.getFullYear(),t.getMonth()-1,1), pk=pm.getFullYear()+'-'+String(pm.getMonth()+1).padStart(2,'0');
  const mv=live(D.move).filter(m=>!m.pass);
  const sum=(k,dir)=>Math.round(mv.filter(m=>String(m.date||'').slice(0,7)===k&&m.dir===dir).reduce((s,m)=>s+num(m.amt),0)*100)/100;
  const inn=sum(mk,'in'), out=sum(mk,'out'), pin=sum(pk,'in'), pout=sum(pk,'out');
  const by={};mv.filter(m=>String(m.date||'').slice(0,7)===mk&&m.dir==='out').forEach(m=>{const c=m.cat||'أخرى';by[c]=(by[c]||0)+num(m.amt)});
  const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0]||['—',0];
  const saved=Math.round((inn-out)*100)/100;
  return {mk:mk,inn:inn,out:out,pin:pin,pout:pout,top:top,saved:saved,rate:inn?Math.round(saved/inn*100):0};
}
function summaryScreen(){
  const s=monthStats(), d=s.pout?Math.round((s.out-s.pout)/s.pout*100):0;
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>ملخص الشهر</h1><span style="width:40px"></span></div>'+
    '<div class="card sumcard" id="sumcard"><div class="sumbrand">'+pic('wallet',16)+' فلوسي برو</div>'+
      '<small>'+mLabel(s.mk)+'</small>'+
      '<div class="sumrow"><small>صرفت</small><b class="out">'+M(s.out)+'</b></div>'+
      '<div class="sumrow"><small>وفرت</small><b class="in">'+M(s.saved)+'</b></div>'+
      '<div class="sumrow"><small>نسبة التوفير</small><b>'+s.rate+'%</b></div>'+
      '<div class="sumrow"><small>أكبر بند</small><b style="max-width:58%;text-align:left;font-size:15px">'+esc(s.top[0])+'<br>'+M(s.top[1])+'</b></div>'+
      '<div class="sumrow"><small>مقارنة بالشهر اللي فات</small><b class="'+(d>0?'out':'in')+'">'+(s.pout?(d>0?'+':'')+d+'%':'—')+'</b></div>'+
      '<div class="sumfoot">تصميم eng.mostafa osman</div></div>'+
    '<button class="pb" data-a="sumShare">اعملها صورة وابعتها</button>';
}

/* ================= شاشات المزيد ================= */
function goalsScreen(){
  const list=live(D.goals||[]);
  const row=g=>{const pct=Math.min(100,Math.round(num(g.saved)/Math.max(num(g.target),1)*100));
    return '<div class="catb"><div class="row" style="padding:4px 0"><div><b>'+esc(g.name)+'</b><small>'+M(g.saved)+' من '+M(g.target)+'</small></div><b>'+pct+'%</b></div><div class="track"><i style="width:'+pct+'%;background:var(--in)"></i></div></div>'};
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>الأهداف</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(list.length?list.map(row).join(''):'<div class="empty">مفيش أهداف. اضغط + تحت.</div>')+
    '<button class="pb sc" data-a="goalAdd" style="margin-top:10px">+ هدف</button></div>';
}
function recurringScreen(){
  const list=live(D.recurring||[]);
  const row=r=>'<div class="row" data-a="recEdit" data-id="'+r.id+'"><div class="ic">'+pic('repeat',18)+'</div><div><b>'+esc(r.name||'متكرر')+'</b><small>'+(r.dir==='in'?'دخل':'مصروف')+' · يوم '+num(r.day||1)+'</small></div><b>'+M(r.amt)+'</b></div>';
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>المتكرر</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(list.length?list.map(row).join(''):'<div class="empty">مفيش حركات متكررة</div>')+
    '<button class="pb sc" data-a="recAdd" style="margin-top:10px">+ متكرر</button></div>';
}
function catsScreen(){
  const list=live(catsList());
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>التصنيفات</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(list.length?list.map(c=>'<div class="row" data-a="catEdit" data-id="'+c.id+'"><div class="ic">'+pic('tag',18)+'</div><div><b>'+esc(c.name)+'</b>'+(c.parent?'<small>تحت '+esc(c.parent)+'</small>':'')+'</div><small>‹</small></div>').join(''):'<div class="empty">مفيش تصنيفات</div>')+
    '<button class="pb sc" data-a="catAdd" style="margin-top:10px">+ تصنيف</button></div>';
}
function auditScreen(){
  const list=(D.audit||[]).slice(0,120);
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>سجل التعديلات</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(list.length?list.map(a=>'<div class="row" style="cursor:default"><div><b>'+esc(a.t||a.text||a.msg||'')+'</b><small>'+dLabel(String(a.d||a.ts||'').slice(0,10))+'</small></div></div>').join(''):'<div class="empty">مفيش تعديلات مسجلة</div>')+'</div>';
}
function backupScreen(){
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>النسخة الاحتياطية</h1><span style="width:40px"></span></div>'+
    '<div class="card"><h3>تصدير</h3><small>بتنزّل ملف فيه كل بياناتك على جهازك.</small><button class="pb" data-a="exp" style="margin-top:10px">نزّل نسخة</button></div>'+
    '<div class="card"><h3>استعادة</h3><small>اختار ملف النسخة الاحتياطية.</small><div class="pfrow" style="margin-top:10px"><label class="pfbtn" for="impfile">اختار ملف</label><span class="pflbl">مفيش ملف مختار</span><input id="impfile" type="file" accept=".json"></div></div>';
}
function aboutScreen(){
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>عن التطبيق</h1><span style="width:40px"></span></div>'+
    '<div class="card" style="text-align:center;padding:26px"><div style="font-size:40px">'+pic('wallet',40)+'</div><b style="font-size:20px;display:block;margin-top:8px">فلوسي برو</b>'+
    '<small>إصدار 3.0 · '+BUILD+'</small><div style="margin-top:14px">تصميم eng.mostafa osman</div></div>'+
    '<div class="card"><div class="row" style="cursor:default"><div><b>بياناتك</b><small>محفوظة على جهازك بس</small></div></div>'+
    '<div class="row" style="cursor:default"><div><b>عدد الحركات</b></div><b>'+live(D.move).length+'</b></div>'+
    '<div class="row" style="cursor:default"><div><b>عدد الحسابات</b></div><b>'+accs().length+'</b></div></div>';
}

/* ================= المظهر ================= */
function themeScreen(){
  const cur=localStorage.getItem('flusy.theme')||'auto';
  const opt=(k,t,d)=>'<div class="row" data-a="themeSet" data-k="'+k+'"><div><b>'+t+'</b><small>'+d+'</small></div><b>'+(cur===k?'✓':'')+'</b></div>';
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>المظهر</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+opt('auto','تلقائي','زي إعدادات الموبايل')+opt('light','فاتح','')+opt('dark','داكن','')+'</div>';
}
function syncThemeColor(){
  try{
    const bg=getComputedStyle(document.body).backgroundColor||'#F4F5FB';
    if(!bg||bg==='rgba(0, 0, 0, 0)') return;
    document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.setAttribute('content',bg));
    document.documentElement.style.backgroundColor=bg;
  }catch(e){}
}
function applyTheme(){
  const t=localStorage.getItem('flusy.theme')||'auto';
  const dark=t==='dark'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme',dark?'dark':'light');
  setTimeout(syncThemeColor,0);
}

/* ================= الأوراق (إضافة/تعديل) ================= */
function sheetOpen(html){
  const back=document.createElement('div'); back.className='back on'; back.id='proback';
  back.innerHTML='<div class="psheet">'+html+'</div>';
  back.dataset.t0=String(Date.now());
  document.body.appendChild(back); vvSync();
  const _ps=back.querySelector('.psheet'); if(_ps) _ps.style.display='block';
  back.addEventListener('click',e=>{ if(Date.now()-(+back.dataset.t0||0)<400) return; if(e.target===back) back.remove(); });
  return back;
}
function closeSheetEl(el){ const b=el&&el.closest?el.closest('.back'):document.getElementById('proback'); if(b) b.remove(); }
function goldSheet(g){
  const isNew=!g; g=g||{grams:'',karat:24,paid:'',date:todayL()};
  const b=sheetOpen('<h3>'+(isNew?'مقتنى جديد':'تعديل مقتنى')+'</h3>'+
    '<label>الوزن بالجرام</label><input id="gg" inputmode="decimal" value="'+(g.grams||'')+'">'+
    '<label>العيار</label><select id="gk">'+[24,21,18].map(k=>'<option value="'+k+'"'+(num(g.karat)===k?' selected':'')+'>'+k+'</option>').join('')+'</select>'+
    '<label>اللي دفعته (إجمالي)</label><input id="gp" inputmode="decimal" value="'+(g.paid||'')+'">'+
    '<label>التاريخ</label><input id="gd" type="date" value="'+(g.date||todayL())+'">'+
    '<button class="pb" id="gsave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='gsave'){
      const grams=num(b.querySelector('#gg').value), paid=num(b.querySelector('#gp').value);
      if(!grams){ b.querySelector('#gg').classList.add('bad'); return }
      if(isNew) D.gold.push({id:uid(),grams:grams,karat:num(b.querySelector('#gk').value),paid:paid,date:b.querySelector('#gd').value||todayL()});
      else { g.grams=grams; g.karat=num(b.querySelector('#gk').value); g.paid=paid; g.date=b.querySelector('#gd').value||g.date; }
      v3log((isNew?'أضاف':'عدّل')+' دهب '+nf(grams)+' جرام'); save(); b.remove(); buzz(); proRender(); toast('تم الحفظ');
    }
  });
}
function obligSheet(o){
  const isNew=!o; o=o||{label:'',amt:'',total:'',next:''};
  const b=sheetOpen('<h3>'+(isNew?'التزام جديد':'تعديل التزام')+'</h3>'+
    '<label>الاسم</label><input id="ol" value="'+esc(o.label||'')+'">'+
    '<label>قيمة القسط</label><input id="oa" inputmode="decimal" value="'+(o.amt||'')+'">'+
    '<label>عدد الأقساط (لو مش أقساط سيبه فاضي)</label><input id="ot" inputmode="decimal" value="'+(o.total||'')+'">'+
    '<label>القسط الجاي</label><input id="on" type="date" value="'+(o.next||'')+'">'+
    '<button class="pb" id="osave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='osave'){
      const label=b.querySelector('#ol').value.trim(), amt=num(b.querySelector('#oa').value);
      if(!amt){ b.querySelector('#oa').classList.add('bad'); return }
      const total=num(b.querySelector('#ot').value), next=b.querySelector('#on').value;
      if(isNew) D.oblig.push({id:uid(),label:label||'التزام',amt:amt,total:total||0,next:next});
      else { o.label=label||o.label; o.amt=amt; o.total=total; o.next=next; }
      v3log((isNew?'أضاف':'عدّل')+' التزام '+(label||'')); save(); b.remove(); buzz(); proRender(); toast('تم الحفظ');
    }
  });
}
function budgetSheet(bd){
  const isNew=!bd; bd=bd||{cat:'',amt:''};
  const cats=catNames();
  const b=sheetOpen('<h3>'+(isNew?'ميزانية جديدة':'تعديل ميزانية')+'</h3>'+
    '<label>التصنيف</label><select id="bc">'+cats.map(c=>'<option'+(bd.cat===c?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select>'+
    '<label>المبلغ الشهري</label><input id="ba" inputmode="decimal" value="'+(bd.amt||'')+'">'+
    '<button class="pb" id="bsave">حفظ</button>'+(isNew?'':'<button class="pb sc" id="bdel">حذف</button>')+
    '<button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='bdel'){ D.budgets=(D.budgets||[]).filter(x=>x.id!==bd.id); save(); b.remove(); proRender(); toast('اتحذفت'); return }
    if(e.target.id==='bsave'){
      const cat=b.querySelector('#bc').value, amt=num(b.querySelector('#ba').value);
      if(!amt){ b.querySelector('#ba').classList.add('bad'); return }
      D.budgets=D.budgets||[];
      if(isNew){ const ex=D.budgets.find(x=>x.cat===cat); if(ex) ex.amt=amt; else D.budgets.push({id:uid(),cat:cat,amt:amt}) }
      else { bd.cat=cat; bd.amt=amt }
      save(); b.remove(); buzz(); proRender(); toast('تم الحفظ');
    }
  });
}

/* ================= مساعدات ================= */
function v3log(t){ D.audit=D.audit||[]; D.audit.unshift({t:String(t),d:todayL(),ts:new Date().toISOString()}); if(D.audit.length>300) D.audit.length=300; }
function buzz(ms){ try{ if(navigator.vibrate) navigator.vibrate(ms||12) }catch(e){} }
function catsList(){
  if(!Array.isArray(D.cats)||!D.cats.length){
    D.cats=CATS.map(c=>({id:'cat-'+uid(),name:c}));
  }
  return D.cats;
}
function catNames(){ return catsList().filter(c=>!c.parent).map(c=>c.name); }

/* ================= أكشنات ================= */
function paySheet(id){
  const o=obls().find(x=>x.id===id); if(!o) return;
  const accsL=availA();
  const b=sheetOpen('<h3>تسجيل دفع · '+esc(o.label||'')+'</h3>'+
    '<label>المبلغ</label><input id="pya" inputmode="decimal" value="'+nf(num(o.amt))+'">'+
    '<label>من حساب</label><select id="pyacc">'+accsL.map(a=>'<option value="'+a.id+'">'+esc(a.name)+'</option>').join('')+'</select>'+
    '<label>التاريخ</label><input id="pyd" type="date" value="'+todayL()+'">'+
    '<button class="pb" id="pysave">سجّل الدفع</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='pysave'){
      const amt=num(b.querySelector('#pya').value), acc=b.querySelector('#pyacc').value, date=b.querySelector('#pyd').value||todayL();
      if(!amt){ b.querySelector('#pya').classList.add('bad'); return }
      const rec={id:uid(),dir:'out',amt:amt,name:'دفع · '+(o.label||'التزام'),cat:'أقساط',date:date,acc:acc,oid:id};
      D.move.push(rec);
      const a2=accById(acc); if(a2) a2.bal=Math.round((num(a2.bal)-amt)*100)/100;
      v3log('دفع قسط '+(o.label||'')+' '+nf(amt)); save(); b.remove(); buzz(); proRender(); toast('اتسجل الدفع');
    }
  });
}
function budgetFromPeriod(){
  const sp=spendBy(), keys=Object.keys(sp);
  if(!keys.length){ toast('مفيش مصروفات في الفترة دي'); return }
  D.budgets=D.budgets||[];
  let n=0;
  keys.forEach(c=>{ const amt=Math.ceil(sp[c]/10)*10;
    const ex=D.budgets.find(b=>b.cat===c); if(ex){ ex.amt=amt } else { D.budgets.push({id:uid(),cat:c,amt:amt}) } n++; });
  v3log('عمل ميزانية من '+pName()+' ('+n+' تصنيف)'); save(); buzz();
  location.hash='#/budgets'; proRender(); toast('اتعملت ميزانية لـ'+n+' تصنيف');
}
function reconAccount(id){
  const a=accById(id); if(!a) return;
  const inp=document.getElementById('bankbal');
  const v=inp?num(inp.value):0;
  if(!inp||inp.value===''){ toast('اكتب رصيد البنك الأول'); return }
  const diff=Math.round((v-num(a.bal))*100)/100;
  if(!diff){ toast('الرصيد مطابق'); return }
  a.bal=v; a.upd=todayL();
  D.move.push({id:uid(),dir:diff>0?'in':'out',amt:Math.abs(diff),name:'تسوية رصيد '+a.name,cat:'تسوية',date:todayL(),acc:id,pass:true});
  v3log('ظبط رصيد '+a.name+' على '+nf(v)+' (فرق '+nf(diff)+')'); save(); buzz(); proRender();
  toast('اتظبط الرصيد · فرق '+nf(diff));
}
function copyStmt(id){
  const a=accById(id); if(!a) return;
  let bal=accOpening(id);
  const lines=[['التاريخ','البيان','داخل','خارج','الرصيد']];
  accMoves(id).forEach(m=>{ const e=accEffect(m,id); bal=Math.round((bal+e)*100)/100;
    lines.push([String(m.date||''),String(m.name||''),e>0?nf(e):'',e<0?nf(-e):'',nf(bal)]); });
  const tsv=lines.map(r=>r.join('\t')).join('\n');
  const done=()=>toast('اتنقل · الصقه في إكسل');
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(tsv).then(done,()=>toast('مش قادر ينقل')) }
  else { const ta=document.createElement('textarea'); ta.value=tsv; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');done()}catch(e){toast('مش قادر ينقل')} ta.remove(); }
}
function blobOverlay(blob,name,kind){
  const url=URL.createObjectURL(blob);
  const back=document.createElement('div'); back.className='back on'; back.id='proback'; back.dataset.t0=String(Date.now());
  back.innerHTML='<div class="psheet"><h3>'+esc(name)+'</h3><div id="blobbox"></div>'+
    '<div class="note" style="margin-top:8px">'+(kind==='img'?'اضغط مطولًا على الصورة واحفظها في صور الموبايل.':'اضغط جوه الصندوق واختار الكل وانسخ.')+'</div>'+
    '<div class="pact"><button class="pb sc" data-close="1">قفل</button></div></div>';
  document.body.appendChild(back); vvSync();
  const box=back.querySelector('#blobbox');
  if(kind==='img'){ const im=document.createElement('img'); im.src=url; im.style.cssText='width:100%;border-radius:14px;display:block'; box.appendChild(im); }
  else { const ta=document.createElement('textarea'); ta.readOnly=true; ta.style.cssText='height:220px;font-size:12px;direction:ltr;text-align:left'; ta.value=blob.__text||''; box.appendChild(ta); }
  back.addEventListener('click',e=>{ if(Date.now()-(+back.dataset.t0||0)<400) return; if(e.target.closest('[data-close]')||e.target===back) back.remove(); });
  return back;
}
function canDownload(){ return location.protocol!=='file:' }
function exportJSON(){
  const blob=new Blob([JSON.stringify(D,null,1)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='flusy-backup-'+todayL()+'.json';
  if(canDownload()) a.click();
  else { blob.__text=JSON.stringify(D,null,1); blobOverlay(blob,'نسخة احتياطية · '+todayL(),'txt'); }
  v3log('نزّل نسخة احتياطية'); save(); toast('اتنزلت النسخة');
}
function shareSummary(){
  const s=monthStats(), c=document.createElement('canvas'); const W=1080,H=1350;
  c.width=W;c.height=H; const g=c.getContext('2d');
  const grd=g.createLinearGradient(0,0,W,H); grd.addColorStop(0,'#5B4BFF'); grd.addColorStop(.55,'#8B5CF6'); grd.addColorStop(1,'#EC4899');
  g.fillStyle=grd; g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.14)'; g.beginPath(); g.roundRect?g.roundRect(60,60,W-120,H-120,48):g.rect(60,60,W-120,H-120); g.fill();
  g.fillStyle='#fff'; g.textAlign='right'; g.direction='rtl';
  g.font='700 46px Cairo, sans-serif'; g.fillText('فلوسي برو', W-120, 170);
  g.font='400 34px Cairo, sans-serif'; g.fillText(mLabel(s.mk), W-120, 230);
  const line=(t,v,y)=>{ g.font='400 36px Cairo, sans-serif'; g.fillStyle='rgba(255,255,255,.85)'; g.fillText(t,W-120,y);
    g.font='700 44px Cairo, sans-serif'; g.fillStyle='#fff'; g.textAlign='left'; g.fillText(v,120,y); g.textAlign='right'; };
  line('صرفت', nf(s.out)+' ج.م', 380);
  line('وفرت', nf(s.saved)+' ج.م', 480);
  line('نسبة التوفير', s.rate+'%', 580);
  line('أكبر بند', s.top[0], 680);
  line('مقارنة بالشهر اللي فات', (s.pout?((s.out>=s.pout?'+':'')+Math.round((s.out-s.pout)/s.pout*100)+'%'):'—'), 780);
  g.font='400 30px Cairo, sans-serif'; g.fillStyle='rgba(255,255,255,.8)'; g.textAlign='center';
  g.fillText('تصميم eng.mostafa osman', W/2, H-140);
  c.toBlob(b=>{ const f=new File([b],'flusy-'+s.mk+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f],title:'ملخص الشهر'}).catch(()=>{}); }
    else if(canDownload()){ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='flusy-'+s.mk+'.png'; a.click(); }
    else { blobOverlay(b,'ملخص الشهر','img'); }
  },'image/png');
}

/* ================= تعديل حركة + تراجع ================= */
function undoBar(msg,fn){
  let u=document.getElementById('pundo');
  if(u) u.remove();
  u=document.createElement('div'); u.id='pundo'; u.className='undo';
  u.innerHTML='<span>'+esc(msg)+'</span><button id="undobtn">تراجع</button>';
  document.body.appendChild(u);
  const t=setTimeout(()=>u.remove(),5000);
  u.querySelector('#undobtn').addEventListener('click',()=>{ clearTimeout(t); u.remove(); fn(); });
}
function moveSheet(id){
  const m=live(D.move).find(x=>x.id===id); if(!m) return;
  const accsL=availA().concat(assetA());
  const b=sheetOpen('<h3>تعديل حركة</h3>'+
    '<label>المبلغ</label><input id="mam" inputmode="decimal" value="'+nf(m.amt)+'">'+
    '<label>البيان</label><input id="mnm" value="'+esc(m.name||'')+'">'+
    '<label>الحساب</label><select id="mac">'+accsL.map(a=>'<option value="'+a.id+'"'+(m.acc===a.id?' selected':'')+'>'+esc(a.name)+'</option>').join('')+'</select>'+
    '<label>التاريخ</label><input id="mdt" type="date" value="'+(m.date||todayL())+'">'+
    '<label>الصور</label><div class="att" id="matt"></div>'+
    '<button class="pb" id="msave">حفظ</button>'+
    '<button class="pb sc" id="mdel">حذف</button>'+
    '<button class="pb sc" data-close="1">إلغاء</button>');
  showAtts(b.querySelector('#matt'),m.att);
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='msave'){
      const amt=num(b.querySelector('#mam').value); if(!amt){ b.querySelector('#mam').classList.add('bad'); return }
      const acc=b.querySelector('#mac').value;
      const a1=accById(m.acc), a2=accById(acc);
      if(a1&&a2&&a1.id===a2.id) a1.bal=Math.round((num(a1.bal)+(m.dir==='in'?amt-num(m.amt):-(amt-num(m.amt))))*100)/100;
      else { if(a1) a1.bal=Math.round((num(a1.bal)+(m.dir==='in'?-num(m.amt):num(m.amt)))*100)/100;
             if(a2) a2.bal=Math.round((num(a2.bal)+(m.dir==='in'?amt:-amt))*100)/100; }
      m.amt=amt; m.name=b.querySelector('#mnm').value.trim()||m.name; m.acc=acc; m.date=b.querySelector('#mdt').value||m.date;
      v3log('عدّل حركة '+nf(amt)); save(); b.remove(); buzz(); proRender(); toast('اتعدلت');
      return;
    }
    if(e.target.id==='mdel'){
      const snap=JSON.parse(JSON.stringify(m));
      const a1=accById(m.acc); if(a1) a1.bal=Math.round((num(a1.bal)+(m.dir==='in'?-num(m.amt):num(m.amt)))*100)/100;
      if(m.dir==='xfer'){ const t2=accById(m.to); if(t2) t2.bal=Math.round((num(t2.bal)-num(m.amt))*100)/100; }
      D.move=D.move.filter(x=>x.id!==m.id); (D.del=D.del||[]).push(m.id);
      v3log('حذف حركة '+nf(m.amt)); save(); b.remove(); proRender();
      undoBar('اتحذفت الحركة',()=>{ D.move.push(snap); D.del=(D.del||[]).filter(x=>x!==snap.id);
        const a3=accById(snap.acc); if(a3) a3.bal=Math.round((num(a3.bal)+(snap.dir==='in'?num(snap.amt):-num(snap.amt)))*100)/100;
        if(snap.dir==='xfer'){ const t3=accById(snap.to); if(t3) t3.bal=Math.round((num(t3.bal)+num(snap.amt))*100)/100; }
        save(); proRender(); toast('رجعت الحركة'); });
    }
  });
}
/* ================= أهداف ومتكرر وتصنيفات ================= */
function goalSheet(){
  const b=sheetOpen('<h3>هدف جديد</h3><label>اسم الهدف</label><input id="gn">'+
    '<label>المبلغ المستهدف</label><input id="gt" inputmode="decimal">'+
    '<label>اللي جمعته</label><input id="gs" inputmode="decimal">'+
    '<button class="pb" id="gsave2">حفظ</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='gsave2'){ const n=b.querySelector('#gn').value.trim(), t=num(b.querySelector('#gt').value);
      if(!n||!t){ toast('اكتب الاسم والمبلغ'); return }
      D.goals=D.goals||[]; D.goals.push({id:uid(),name:n,target:t,saved:num(b.querySelector('#gs').value)});
      save(); b.remove(); buzz(); proRender(); toast('اتضاف'); }
  });
}
function recSheet(){
  const b=sheetOpen('<h3>حركة متكررة</h3><label>الاسم</label><input id="rn">'+
    '<label>المبلغ</label><input id="ra" inputmode="decimal">'+
    '<label>النوع</label><select id="rd"><option value="out">مصروف</option><option value="in">دخل</option></select>'+
    '<label>يوم الشهر</label><input id="rday" inputmode="numeric" value="1">'+
    '<button class="pb" id="rsave2">حفظ</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='rsave2'){ const n=b.querySelector('#rn').value.trim(), a2=num(b.querySelector('#ra').value);
      if(!n||!a2){ toast('اكتب الاسم والمبلغ'); return }
      D.recurring=D.recurring||[]; D.recurring.push({id:uid(),name:n,amt:a2,dir:b.querySelector('#rd').value,day:num(b.querySelector('#rday').value)||1});
      save(); b.remove(); buzz(); proRender(); toast('اتضاف'); }
  });
}
function catSheet(){
  const b=sheetOpen('<h3>تصنيف جديد</h3><label>الاسم</label><input id="cn">'+
    '<label>تحت تصنيف (اختياري)</label><select id="cp"><option value="">—</option>'+catNames().map(c=>'<option>'+esc(c)+'</option>').join('')+'</select>'+
    '<button class="pb" id="csave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='csave'){ const n=b.querySelector('#cn').value.trim(); if(!n){ toast('اكتب الاسم'); return }
      catsList().push({id:'cat-'+uid(),name:n,parent:b.querySelector('#cp').value||''});
      save(); b.remove(); proRender(); toast('اتضاف'); }
  });
}

/* ================= المرفقات (على الجهاز بس) ================= */
function idb(){ return new Promise((res,rej)=>{ const r=indexedDB.open('flusy',1);
  r.onupgradeneeded=()=>{ const d=r.result; if(!d.objectStoreNames.contains('att')) d.createObjectStore('att'); };
  r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
async function attPut(id,blob){ const db=await idb(); return new Promise((res,rej)=>{ const tx=db.transaction('att','readwrite'); tx.objectStore('att').put(blob,id); tx.oncomplete=()=>res(id); tx.onerror=()=>rej(tx.error); }); }
async function attGet(id){ const db=await idb(); return new Promise((res,rej)=>{ const tx=db.transaction('att','readonly'); const q=tx.objectStore('att').get(id); q.onsuccess=()=>res(q.result); q.onerror=()=>rej(q.error); }); }
async function attDel(id){ const db=await idb(); return new Promise((res)=>{ const tx=db.transaction('att','readwrite'); tx.objectStore('att').delete(id); tx.oncomplete=()=>res(); }); }
function downscale(file,max){ return new Promise((res)=>{
  const img=new Image(); const url=URL.createObjectURL(file);
  img.onload=()=>{ const sc=Math.min(1,max/Math.max(img.width,img.height));
    const c=document.createElement('canvas'); c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    c.toBlob(b=>{ URL.revokeObjectURL(url); res(b) },'image/jpeg',0.72); };
  img.onerror=()=>{ URL.revokeObjectURL(url); res(null) };
  img.src=url; }); }
async function saveAtts(files,rec){
  const ids=[];
  for(const f of files){ const b=await downscale(f,1200); if(!b) continue;
    const id='att-'+uid(); await attPut(id,b); ids.push(id); }
  if(ids.length){ rec.att=(rec.att||[]).concat(ids); }
  return ids;
}
async function showAtts(container,ids){
  if(!container) return;
  container.innerHTML='';
  for(const id of ids||[]){ const b=await attGet(id); if(!b) continue;
    const im=document.createElement('img'); im.src=URL.createObjectURL(b); im.className='th';
    im.addEventListener('click',()=>{ const w=window.open(''); w.document.body.style.margin='0'; const big=w.document.createElement('img'); big.src=im.src; big.style.width='100%'; w.document.body.appendChild(big); });
    container.appendChild(im); }
}

/* ================= عدّاد الأرقام + الافتتاحية ================= */
function countUpAll(){
  document.querySelectorAll('.hero .n, .big').forEach(el=>{
    const txt=el.textContent||''; const m=txt.match(/-?[\d,]+(\.\d+)?/); if(!m) return;
    const target=parseFloat(m[0].replace(/,/g,'')); if(!isFinite(target)||target===0) return;
    const dec=(m[0].split('.')[1]||'').length; const dur=600; const t0=performance.now();
    const fmt=v=>v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});
    const step=t=>{ const p=Math.min(1,(t-t0)/dur); const e=1-Math.pow(1-p,3); el.textContent=txt.replace(m[0],fmt(target*e));
      if(p<1) requestAnimationFrame(step); else el.textContent=txt; };
    requestAnimationFrame(step);
  });
}
window.__proAfter=function(){ countUpAll(); syncThemeColor(); };
/* تحديث الشاشة لما التطبيق يرجع للأمام — عشان الأرقام ما تفضلش قديمة بعد إضافة حركة */
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&window.__proActive){ try{ proRender(); }catch(e){} } });
window.addEventListener('pageshow',()=>{ if(window.__proActive){ try{ proRender(); }catch(e){} } });
function splash(){
  if(sessionStorage.getItem('flusy.splash')==='1') return;
  sessionStorage.setItem('flusy.splash','1');
  const d=document.createElement('div'); d.className='splash';
  d.innerHTML='<div class="in2"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M3 7h15a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7V5h13"/></svg><b>فلوسي برو</b></div>';
  document.body.appendChild(d);
  setTimeout(()=>{ d.classList.add('gone'); setTimeout(()=>d.remove(),420) },650);
}

/* ================= القفل ================= */
function lockOn(){ const l=D.settings&&D.settings.lock; return !!(l&&l.on&&l.pin) }
function lockScreen(){
  const d=document.createElement('div'); d.className='lockwrap'; d.id='lockwrap';
  d.innerHTML='<div class="lockbox"><div class="lockicon">'+pic('lock',30)+'</div><b>فلوسي برو</b><small>اكتب الرقم السري</small>'+
    '<div class="pindots" id="pindots"></div><div class="keypad" id="keypad">'+
    [1,2,3,4,5,6,7,8,9].map(n=>'<button data-k="'+n+'">'+n+'</button>').join('')+
    '<button data-k="bio">☝</button><button data-k="0">0</button><button data-k="del">⌫</button></div></div>';
  document.body.appendChild(d);
  let buf='';
  const paint=()=>{ document.getElementById('pindots').innerHTML=buf.split('').map(()=>'<i></i>').join('')||'<i class="e"></i>'; };
  paint();
  d.addEventListener('click',e=>{
    const b=e.target.closest('[data-k]'); if(!b) return;
    const k=b.dataset.k;
    if(k==='del'){ buf=buf.slice(0,-1); paint(); return }
    if(k==='bio'){ toast('البصمة مش متاحة هنا · اكتب الرقم'); return }
    if(buf.length>=4) return;
    buf+=k; paint();
    if(buf.length===4){
      if(buf===String(D.settings.lock.pin)){ d.remove(); buzz(20); }
      else { d.classList.add('shake'); setTimeout(()=>{d.classList.remove('shake');buf='';paint();},400); }
    }
  });
}
function lockSheet(){
  const l=(D.settings&&D.settings.lock)||{on:false,pin:''};
  const b=sheetOpen('<h3>'+(l.on?'تغيير القفل':'تفعيل القفل')+'</h3>'+
    '<label>رقم سري من ٤ أرقام</label><input id="lk" inputmode="numeric" maxlength="4" value="'+esc(l.pin||'')+'">'+
    '<button class="pb" id="lksave">حفظ</button>'+
    (l.on?'<button class="pb sc" id="lkoff">إلغاء القفل</button>':'')+
    '<button class="pb sc" data-close="1">رجوع</button>');
  b.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){ b.remove(); return }
    if(e.target.id==='lkoff'){ D.settings.lock={on:false,pin:''}; v3log('قفل التطبيق اتلغى'); save(); b.remove(); proRender(); toast('اتلغى القفل'); return }
    if(e.target.id==='lksave'){
      const pin=b.querySelector('#lk').value.replace(/\D/g,'');
      if(pin.length!==4){ toast('لازم ٤ أرقام'); return }
      D.settings.lock={on:true,pin:pin}; v3log('قفل التطبيق اتفعّل'); save(); b.remove(); proRender(); toast('اتفعّل القفل');
    }
  });
}
