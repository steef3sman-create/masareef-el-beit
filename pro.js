/* فلوسي برو — الواجهة الجديدة فوق نفس البيانات */
'use strict';
const PRO={period:'month', hide:false, q:'', f:'all', fc:'', tab:'home',
  netOpen:(function(){try{return localStorage.getItem('flusy.nw')==='1'}catch(e){return false}})()};
const COL=['#5B4BFF','#EC4899','#10B981','#F59E0B','#0EA5E9','#8B5CF6','#F43F5E','#14B8A6','#94A3B8'];
const M=v=>nf(v);
const accsAll=()=>accs();
const accById=id=>accs().find(a=>a.id===id);
const cardsAcc=()=>accs().filter(a=>a.group==='card');
const availA=()=>accs().filter(a=>(a.group||'avail')==='avail');
const assetA=()=>accs().filter(a=>a.group==='asset');
const goldV=()=>goldValue();
const sumB=(arr)=>Math.round(arr.reduce((s,a)=>s+num(a.bal),0)*100)/100;
const owed=()=>Math.round(cardsAcc().reduce((s,a)=>s+num(a.bal),0)*100)/100;
function pRange(){
  const t=new Date(), iso=d=>d.toISOString().slice(0,10);
  if(PRO.period==='day'){const d=iso(t);return [d,d]}
  if(PRO.period==='week'){const d=new Date(t);const wd=(d.getDay()+1)%7;d.setDate(d.getDate()-wd);const a=iso(d);const b=new Date(d);b.setDate(b.getDate()+6);return [a,iso(b)]}
  if(PRO.period==='year'){return [t.getFullYear()+'-01-01',t.getFullYear()+'-12-31']}
  if(PRO.period==='cycle'){const day=num(D.settings.payDay)||1;const y=t.getFullYear(),m=t.getMonth();
    const start=(t.getDate()>=day)?new Date(y,m,day):new Date(y,m-1,day);
    const end=new Date(start.getFullYear(),start.getMonth()+1,day-1);return [iso(start),iso(end)]}
  if(PRO.period==='custom'){return [PRO.from||iso(t),PRO.to||iso(t)]}
  const a=new Date(t.getFullYear(),t.getMonth(),1),b=new Date(t.getFullYear(),t.getMonth()+1,0);return [iso(a),iso(b)];
}
const inR=m=>{const d=String(m.date||'').slice(0,10),r=pRange();return d>=r[0]&&d<=r[1]};
const txIn=()=>live(D.move).filter(inR);
const sumIn=()=>Math.round(txIn().filter(m=>m.dir==='in').reduce((s,m)=>s+num(m.amt),0)*100)/100;
const sumOut=()=>Math.round(txIn().filter(m=>m.dir==='out'&&!m.pass).reduce((s,m)=>s+num(m.amt),0)*100)/100;
function spendBy(){const o={};txIn().filter(m=>m.dir==='out'&&!m.pass).forEach(m=>{const c=m.cat||'أخرى';o[c]=(o[c]||0)+num(m.amt)});return o}
function pName(){return PRO.period==='day'?'النهارده':PRO.period==='week'?'الأسبوع':PRO.period==='year'?'السنة':PRO.period==='cycle'?'الدورة':PRO.period==='custom'?'مخصص':'الشهر'}
function perT(){
  const opt=[['day','يوم'],['week','أسبوع'],['month','شهر'],['cycle','دورة'],['year','سنة']];
  return '<div class="seg">'+opt.map(([k,l])=>'<b data-a="per" data-k="'+k+'" class="'+(PRO.period===k?'on':'')+'">'+l+'</b>').join('')+'</div>';
}
function hideCls(){return PRO.hide?'privacy':''}
function mvRow(t,small){
  const c=t.dir==='in'?'in':(t.dir==='xfer'?'tr':'out');
  const sign=t.dir==='in'?'+':(t.dir==='xfer'?'':'−');
  const ic=pic(t.dir==='in'?'down':(t.dir==='xfer'?'swap':'up'),18);
  const party=t.dir==='xfer'?(accById(t.acc)||{}).name+' ← '+(accById(t.to)||{}).name:(accById(t.acc)||{}).name||'';
  return '<div class="row" data-a="ed" data-id="'+t.id+'"><div class="ic">'+ic+'</div><div><b>'+(t.name||'حركة')+'</b>'+
    '<small>'+(party||'')+(t.cat?' · '+t.cat:'')+(t.att&&t.att.length?' · 📎'+t.att.length:'')+'</small></div>'+
    '<b class="'+c+'">'+sign+M(t.amt)+'</b></div>';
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
 save:'M5 3h11l3 3v15H5zM8 3v6h8V3M8 14h8',
 back:'M15 6l-6 6 6 6',
 search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
 bell:'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',
 wallet:'M3 7h15a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7V5h13'
};
function pic(n,sz){ sz=sz||20; const d=PIC[n]||PIC.info;
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
}


function nwLine(k,v,strong){
  return '<div class="nwrow'+(strong?' nwstrong':'')+'"><small>'+k+'</small><b dir="ltr" style="unicode-bidi:isolate"'+(v<0?' class="out"':'')+'>'+(v<0?'−':'')+M(Math.abs(v))+'</b></div>';
}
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
  return '<div class="top"><div><small>أهلاً 👋</small><h1>فلوسي برو</h1></div>'+
    '<button class="ib" data-a="hide">'+(PRO.hide?'🙈':'👁️')+'</button></div>'+
    '<div class="hero" data-a="netw" style="cursor:pointer"><div style="display:flex;justify-content:space-between;align-items:flex-start"><small style="color:#fffc">صافي الثروة</small><small style="color:#fffc;font-size:12px">'+(PRO.netOpen?'إخفاء التفصيل ▲':'التفصيل ▼')+'</small></div>'+
    '<div class="n">'+M(net)+' <small style="color:#fffc">ج.م</small></div>'+
    '<div class="g"><div data-a="go" data-k="balance">'+pic('wallet',15)+' السيولة<br><b>'+M(liq)+'</b></div>'+
    '<div data-a="go" data-k="gold">'+pic('coin',15)+' الأصول<br><b>'+M(assets)+'</b></div></div>'+
    (PRO.netOpen?'<div class="nwbox">'+
      nwLine('أرصدة الحسابات',liq)+nwLine('الدهب والأصول',assets)+nwLine('اللي ليا بره',recv)+
      nwLine('الفيزا المستحقة',-owed())+nwLine('الالتزامات المتبقية',-oblig)+
      '<div class="nwsep"></div>'+nwLine('صافي الثروة',net,1)+'</div>':'')+
    '</div>'+
    perT()+
    '<div class="grid"><div class="card" data-a="go" data-k="moves" data-f="in"><small>'+pic('down',15)+' القبض</small><b class="in">'+M(i)+'</b></div>'+
    '<div class="card" data-a="go" data-k="moves" data-f="out"><small>'+pic('up',15)+' اتصرف</small><b class="out">'+M(o)+'</b></div></div>'+
    '<div class="card" data-a="go" data-k="report" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center"><b>'+pic('chart',16)+' صرفت إيه بالظبط في الفترة دي؟</b><small>تفاصيل ‹</small></div>'+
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
  if(PRO.f!=='all') l=l.filter(t=>t.dir===PRO.f);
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
  const chips=[['all','الكل'],['out','مصروف'],['in','دخل'],['xfer','تحويل']];
  return '<h1 style="margin-bottom:12px">الحركات</h1>'+
    '<input id="q" placeholder="دوّر بالاسم أو المبلغ أو التصنيف" value="'+esc(PRO.q)+'" oninput="PRO.q=this.value;proPaint()">'+
    '<div class="chips">'+chips.map(([k,l2])=>'<i data-a="filt" data-k="'+k+'" class="'+(PRO.f===k?'on':'')+'">'+l2+'</i>').join('')+
    (PRO.fc?'<i data-a="filt" data-k="all" class="on">'+esc(PRO.fc)+' ✕</i>':'')+'</div>'+
    (h?'<div class="card">'+h+'</div>':'<div class="card"><div class="empty">مفيش حركات مطابقة</div></div>');
}
/* ---------- رصيدي ---------- */
function balanceScreen(){
  const cib=accs().find(a=>/CIB/.test(a.name||'')), ahli=accs().find(a=>/الأهلي|الاهلي/.test(a.name||'')),
        w=accs().find(a=>/المحفظة/.test(a.name||'')), v=accs().find(a=>/فودافون/.test(a.name||''));
  const cards=cardsAcc();
  const cv=cib?num(cib.bal):0, av=ahli?num(ahli.bal):0, wv=w?num(w.bal):0, vv=v?num(v.bal):0;
  const liq=Math.round((cv+vv+wv)*100)/100, cash=Math.round((liq+av)*100)/100, ow=owed(), net=Math.round((cash-ow)*100)/100;
  const row=(label,val,acc)=>'<div class="row" '+(acc?'data-a="acc" data-id="'+acc.id+'"':'')+'><div class="ic">'+(/فيزا/.test(label)?'💳':'🏦')+'</div><div><b>'+esc(label)+'</b></div><b>'+M(val)+'</b></div>';
  return '<div class="top"><button class="ib" data-a="back">‹</button><h1>رصيدي</h1><span style="width:40px"></span></div>'+
    '<div class="card">'+(cib?row('حساب CIB (والأنستاباي عليه)',cv,cib):'')+(ahli?row('حساب بنك الأهلي (التحويش)',av,ahli):'')+
    cards.map(c=>row(c.name,num(c.bal),c)).join('')+(v?row('فودافون كاش',vv,v):'')+(w?row('المحفظة',wv,w):'')+'</div>'+
    '<div class="card"><div class="row" style="cursor:default"><div><b>السيولة المتاحة</b><small>المحفظة + CIB + فودافون</small></div><b class="in">'+M(liq)+'</b></div>'+
    '<div class="row" style="cursor:default"><div><b>الإجمالي كاش</b></div><b>'+M(cash)+'</b></div>'+
    (ow?'<div class="row" style="cursor:default"><div><b>الصافي بعد خصم الفيزا</b></div><b>'+M(net)+'</b></div>':'')+'</div>'+
    '<small style="display:block;padding:0 4px">الفيزا بتظهر بس لما يكون عليها مديونية.</small>';
}
/* ---------- المزيد ---------- */
function moreScreen(){
  const item=(icon,t,s,a)=>'<div class="row" data-a="go" data-k="'+a+'"><div class="ic">'+icon+'</div><div><b>'+t+'</b><small>'+s+'</small></div><small>‹</small></div>';
  return '<h1 style="margin-bottom:12px">المزيد</h1><div class="card">'+
    item('🏦','الحسابات','سيولة · أصول · فيزا','accounts')+
    item('💧','رصيدي','بالترتيب اللي بتطلبه','balance')+
    item('🎯','الميزانيات',(D.budgets||[]).length+' ميزانية','budgets')+
    item('📆','الالتزامات والأقساط',(D.oblig||[]).length+' التزام','coms')+
    item('🏁','الأهداف',(D.goals||[]).length+' هدف','goals')+
    item('🔁','المتكرر والتذكيرات',(D.recurring||[]).length+' متكرر','recurring')+
    item('🏷️','التصنيفات',(D.cats||[]).length+' تصنيف','cats')+
    item('📊','سجل التعديلات',(D.audit||[]).length+' سطر','audit')+'</div>'+
    '<div class="card">'+
    item('🌙','المظهر','فاتح · داكن · تلقائي','theme')+
    item('🙈','إخفاء الأرقام',PRO.hide?'مفعّل':'مقفول','hide')+
    item('🔒','قفل التطبيق','بصمة أو PIN','lock')+
    item('💾','النسخة الاحتياطية','تصدير واستعادة','backup')+
    item('ℹ️','عن التطبيق','فلوسي برو · تصميم eng.mostafa osman','about')+'</div>';
}
/* ---------- الشل ---------- */
const PRO_ROUTES={home:homeScreen,moves:movesScreen,balance:balanceScreen,more:moreScreen};
function proNav(active){
  const tabs=[['home','الرئيسية','home'],['moves','الحركات','list'],['add','','plus'],['ana','التحليلات','chart'],['more','المزيد','more']];
  return '<nav>'+tabs.map(t=>{
    const k=t[0], label=t[1], ic=t[2];
    if(k==='add') return '<div data-a="add"><div class="fab">'+pic('plus',26)+'</div></div>';
    return '<div data-a="tab" data-k="'+k+'" class="'+(active===k?'on':'')+'"><span>'+pic(ic,20)+'</span>'+label+'</div>';
  }).join('')+'</nav>';
}
function proRender(){
  const r=(location.hash||'#/home').replace(/^#\/?/,'').split('?')[0]||'home';
  const name=r.split('/')[0]||'home';
  const fn=PRO_ROUTES[name]||homeScreen;
  const body=fn();
  document.body.className=hideCls();
  document.body.innerHTML=body+proNav(name==='balance'||name==='accounts'?'more':name);
  document.body.setAttribute('data-screen',name);
}
function proPaint(){ const s=document.body.getAttribute('data-screen')||'home';
  const fn=PRO_ROUTES[s]||homeScreen; const body=fn();
  document.body.className=hideCls();
  document.body.innerHTML=body+proNav(s==='balance'||s==='accounts'?'more':s);
}
window.render=proRender;
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'); if(!el) return;
  const a=el.dataset.a,k=el.dataset.k;
  if(a==='tab'){ location.hash='#/'+k; proRender(); return; }
  if(a==='go'){ if(el.dataset.f) PRO.f=el.dataset.f; if(el.dataset.c) PRO.fc=el.dataset.c; location.hash='#/'+k; proRender(); return; }
  if(a==='back'){ history.back(); return; }
  if(a==='per'){ PRO.period=k; proPaint(); return; }
  if(a==='hide'){ PRO.hide=!PRO.hide; proPaint(); return; }
  if(a==='netw'){ PRO.netOpen=!PRO.netOpen; try{localStorage.setItem('flusy.nw',PRO.netOpen?'1':'0')}catch(e){} proPaint(); return; }
  if(a==='filt'){ PRO.f=k; if(k==='all') PRO.fc=''; proPaint(); return; }
  if(a==='add'){ openAdd(el.dataset.k||'out'); return; }
});
/* ---------- ورقة الإضافة ---------- */
function openAdd(kind){
  const t=kind==='in'?'دخل':kind==='xfer'?'تحويل':'مصروف';
  const accsL=availA().concat(assetA());
  const back=document.createElement('div'); back.className='back on'; back.id='proback';
  back.innerHTML='<div class="sheet"><h3>'+t+' جديد</h3>'+
    '<label>المبلغ</label><input id="pamt" inputmode="decimal" placeholder="0" autofocus>'+
    '<label>البيان</label><input id="pname" placeholder="'+(kind==='in'?'مثلاً المرتب':'مثلاً أكل')+'">'+
    (kind==='out'?'<label>التصنيف</label><div class="chips">'+(D.cats||[]).filter(c=>!c.parent).map(c=>'<i data-c="'+esc(c.name)+'">'+esc(c.name)+'</i>').join('')+'</div>':'')+
    '<label>'+(kind==='xfer'?'من حساب':'الحساب')+'</label><select id="pacc">'+accsL.map(a=>'<option value="'+a.id+'">'+esc(a.name)+'</option>').join('')+'</select>'+
    (kind==='xfer'?'<label>إلى حساب</label><select id="pto">'+accsL.map(a=>'<option value="'+a.id+'">'+esc(a.name)+'</option>').join('')+'</select>':'')+
    '<label>التاريخ</label><input id="pdate" type="date" value="'+todayISO()+'">'+
    '<button class="pb" id="psave">حفظ</button><button class="pb sc" data-close="1">إلغاء</button></div>';
  document.body.appendChild(back);
  let cat='';
  back.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')||e.target===back){ back.remove(); return }
    const c=e.target.closest('[data-c]'); if(c){ back.querySelectorAll('[data-c]').forEach(x=>x.classList.remove('on')); c.classList.add('on'); cat=c.dataset.c; return }
    if(e.target.id==='psave'){ proSaveMove(kind,back,cat); }
  });
}
function proSaveMove(kind,back,cat){
  const amt=num(back.querySelector('#pamt').value);
  const name=back.querySelector('#pname').value.trim();
  const acc=back.querySelector('#pacc').value;
  const to=kind==='xfer'?back.querySelector('#pto').value:'';
  const date=back.querySelector('#pdate').value||todayISO();
  const inp=back.querySelector('#pamt');
  if(!amt){ inp.classList.add('bad'); return }
  if(kind==='xfer'&&acc===to){ toast('اختار حسابين مختلفين'); return }
  const rec={id:uid(),dir:kind,amt:amt,name:name||(kind==='in'?'داخل':kind==='xfer'?'تحويل':'خارج'),cat:kind==='out'?(cat||'أخرى'):'',date:date,acc:acc};
  if(kind==='xfer') rec.to=to;
  D.move.push(rec);
  const a=accById(acc), t2=kind==='xfer'?accById(to):null;
  if(a) a.bal=Math.round((num(a.bal)+(kind==='in'?amt:-amt))*100)/100;
  if(t2) t2.bal=Math.round((num(t2.bal)+amt)*100)/100;
  v3log((kind==='in'?'أضاف دخل':kind==='xfer'?'تحويل':'أضاف مصروف')+' '+nf(amt));
  save(); back.remove(); proRender(); toast('تمت الإضافة');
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
proRender();
