/* فلوسي — برنامج فلوس Mostafa */
'use strict';
const LSKEY='beit.v1', V=2;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));

const I={
plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
back:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
fwd:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
wallet:'<path d="M3.5 8.4A2.9 2.9 0 0 1 6.4 5.5h11.2a2.9 2.9 0 0 1 2.9 2.9v8.2a2.9 2.9 0 0 1-2.9 2.9H6.4a2.9 2.9 0 0 1-2.9-2.9z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="16.1" cy="12" r="1.5" fill="currentColor"/>',
card:'<rect x="3" y="5.5" width="18" height="13" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 10.2h18" stroke="currentColor" stroke-width="1.7"/>',
coin:'<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
doc:'<path d="M6 4.7A1.7 1.7 0 0 1 7.7 3h5.9L19 8.4v10.9A1.7 1.7 0 0 1 17.3 21H7.7A1.7 1.7 0 0 1 6 19.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M13.2 3.4V8.6h5.2M9.3 13h5.4M9.3 16.6h3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
clock:'<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.6V12l3 1.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
chart:'<path d="M5 20v-7M12 20V5M19 20v-9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
trash:'<path d="M5 7h14M9.5 7V5.2h5V7M6.6 7l.8 12.2A1.6 1.6 0 0 0 9 20.8h6a1.6 1.6 0 0 0 1.6-1.6L17.4 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
arrowIn:'<path d="M12 4v13m0 0l-5-5m5 5l5-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
arrowOut:'<path d="M12 20V7m0 0l-5 5m5-5l5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
chev:'<path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
gear:'<path d="M4 7.5h7.2M17.2 7.5H20M4 16.5h2.6M11.6 16.5H20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="14.4" cy="7.5" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="8.8" cy="16.5" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/>'
};
const svg=(n,s=20)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24">'+I[n]+'</svg>';

const todayISO=()=>{const d=new Date();return d.toISOString().slice(0,10)};
const mKey=(iso)=>(iso||todayISO()).slice(0,7);
const AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function mLabel(k){const p=String(k).split('-');return AR[(+p[1])-1]+' '+p[0]}
function dLabel(iso){if(!iso)return '';const p=String(iso).split('-');return (+p[2])+' '+AR[(+p[1])-1]+' '+p[0]}
const nf=n=>{const x=num(n),r=Math.round(x*100)/100;return (Math.abs(r-Math.round(r))<0.005)?Math.round(r).toLocaleString('en-US'):r.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})};
const money=(n,cur='ج.م')=>'<span class="money">'+nf(n)+'</span> <span style="font-size:.72em;color:var(--muted)">'+cur+'</span>';
const uid=()=>Math.random().toString(36).slice(2,10);
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function arDigits(s){return String(s).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))}
function num(v){const x=parseFloat(arDigits(String(v==null?'':v)).replace(/[^\d.\-]/g,''));return isNaN(x)?0:x}

/* ---------- store ---------- */
let D=null, RESET=false;
function blank(){return {v:V,code:'',del:[],settings:{goldPrice21:0,goldPriceDate:''},acc:[],out:[],oblig:[],gold:[],move:[]}}
function load(){
  let old=null;
  try{const raw=localStorage.getItem(LSKEY); old=raw?JSON.parse(raw):null}catch(e){old=null}
  RESET=!(old&&old.v===V);
  if(!RESET){ D=Object.assign(blank(),old); }
  else {
    D=blank();
    if(old&&old.code) D.code=old.code;                        /* نفس مفتاح البيت عشان المزامنة تفضل شغالة */
  }
  ['acc','out','oblig','gold','move'].forEach(k=>{if(!Array.isArray(D[k]))D[k]=[]});
  if(!D.settings) D.settings={goldPrice21:0,goldPriceDate:''};
  if(!D.code) D.code=(typeof newCode==='function')?newCode():'';
  save(true,RESET);
}
function save(quiet,noPush){ try{localStorage.setItem(LSKEY,JSON.stringify(D))}catch(e){ if(!quiet) toast('مش قادر يحفظ') } if(!noPush&&D.code&&typeof schedulePush==='function') schedulePush(); }
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)}

/* ---------- money model ---------- */
const KINDS=[['bank','حساب بنك'],['wallet','محفظة إلكترونية'],['cash','كاش'],['other','تاني']];
const GROUPS=[['avail','متاح'],['asset','أصل مش سايل'],['card','فيزا مشتريات (التزام)']];
function kindName(k){const x=KINDS.find(a=>a[0]===k);return x?x[1]:'تاني'}
function groupName(g){const x=GROUPS.find(a=>a[0]===g);return x?x[1]:'متاح'}
function live(a){const ds=new Set(D.del||[]);return (a||[]).filter(x=>x&&!ds.has(x.id))}
function accs(){return live(D.acc)}
function outs(){return live(D.out)}
function obls(){return live(D.oblig)}
function golds(){return live(D.gold)}
function moves(){return live(D.move).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')))}
function availAccs(){return accs().filter(a=>(a.group||'avail')==='avail')}
function assetAccs(){return accs().filter(a=>a.group==='asset')}
function goldValue(){const pr=(typeof goldPrices==='function')?goldPrices():{18:0,21:num(D.settings.goldPrice21),24:0};
  return golds().reduce((s,g)=>s+num(g.grams)*(num(pr[num(g.karat||24)])||0),0)}
function goldCost(){return golds().reduce((s,g)=>s+(num(g.paid)||num(g.grams)*num(g.cost)),0)}
function goldGrams(){return golds().reduce((s,g)=>s+num(g.grams),0)}
function sum(a,f){return a.reduce((s,x)=>s+num(f?f(x):x),0)}
function accName(id){const a=accs().find(x=>x.id===id);return a?a.name:'—'}
function mvParty(m){
  if(!m) return '';
  if(m.dir!=='xfer') return m.extFrom||accName(m.acc);
  const a=m.extFrom||accName(m.acc), b=m.extTo||accName(m.to);
  return a+' ← '+b;
}
function availNow(){return sum(availAccs(),a=>a.bal)}
function assetsNow(){return sum(assetAccs(),a=>a.bal)+goldValue()}
function outNow(){return sum(outs(),o=>o.amt)}
function obligNow(){return sum(obls(),o=>o.amt)}

/* ---------- router ---------- */
let ROUTE={name:'home',param:null,q:''};
function parseHash(){
  const h=(location.hash||'#/home').replace(/^#\/?/,'');
  const qi=h.indexOf('?'); const path=qi<0?h:h.slice(0,qi); const q=qi<0?'':h.slice(qi+1);
  const p=path.split('/'); ROUTE={name:p[0]||'home',param:p[1]||null,q:q};
  if(ROUTE.name!=='import'){
    /* اللينك ممكن ييجي في الكويري أو في داتا محفوظة من import.html لو الهاش اتلغى */
    const m=String(location.search||'').match(/[?&]import=([^&]+)/);
    if(m){ ROUTE={name:'import',param:null,q:'d='+m[1]}; return; }
    try{ const pend=localStorage.getItem('beit.pending'); if(pend){ ROUTE={name:'import',param:null,q:'d='+pend}; } }catch(e){}
  }
}
function go(r){ location.hash='#/'+r }
function render(){
  if(window.__proActive&&typeof window.proRender==='function'){ try{ window.proRender(); }catch(e){} return; }
  parseHash();
  const map=Object.assign({home:sBalance,balance:sBalance,add:sBalance,report:sReport,gold:sGoldPage,import:sImport}, (window.V3ROUTES||{}));
  const fn=map[ROUTE.name]||sBalance;
  const v=fn()||{};
  paint(v);
  window.scrollTo(0,0);
  if(ROUTE.name==='add'){ openMove(null); history.replaceState(null,'','#/home'); }
}
function paint(v){
  $('#top').innerHTML=(v.back?'<div class="ibtn" data-act="back">'+svg('back',18)+'</div>':'')+
    '<div style="flex:1"><div class="ttl">'+esc(v.title||'')+'</div>'+(v.sub?'<div class="sub">'+esc(v.sub)+'</div>':'')+'</div>'+
    '<span id="synodot" data-s="'+((typeof SYNC!=='undefined')?SYNC.state:'')+'" style="font-size:10px;color:var(--muted)"></span>';
  $('#main').innerHTML=v.html||'';
  renderTabs(v.tab===undefined?'home':v.tab);
}
function renderTabs(active){
  const t=$('#tabbar');
  t.innerHTML=(window.V3TABS||[['home','رصيدي','wallet'],['add','','plus'],['report','اتصرف','chart']]).map(([r,lb,ic])=>{
    if(ic==='plus') return '<a href="#/add"><div class="plus">'+svg('plus',22)+'</div></a>';
    return '<a href="#/'+r+'" class="'+(active===r?'on':'')+'">'+svg(ic,21)+'<span class="lb">'+lb+'</span></a>';
  }).join('');
}
function sheet(html){ $('#sheetin').innerHTML=html; $('#sheet').classList.add('open'); }
function closeSheet(){ $('#sheet').classList.remove('open'); }
function back(){ if($('#sheet').classList.contains('open')) return closeSheet(); if(ROUTE.name!=='home') go('home'); }

/* ---------- رصيدي ---------- */
function sBalance(){
  const av=availAccs(), as=assetAccs(), outsL=outs(), obL=obls(), gs=golds();
  const avSum=sum(av,a=>a.bal), asSum=sum(as,a=>a.bal), gVal=goldValue(), gCostV=goldCost();
  const outSum=outNow(), obSum=obligNow();
  const avail=avSum, after=avail+outSum, rem=after-obSum;
  const p=num(D.settings.goldPrice21), pd=D.settings.goldPriceDate||'';
  const accRow=a=>`<div class="li" data-act="accEdit" data-id="${a.id}">
    <div class="ic" style="background:${a.group==='asset'?'var(--goldsoft)':'var(--greensoft)'};color:${a.group==='asset'?'var(--gold)':'var(--in)'}">${svg(a.kind==='cash'?'wallet':'card',17)}</div>
    <div><div class="nm">${esc(a.name||'حساب')}</div>
      <div class="sb"><span>${esc(kindName(a.kind)+(a.upd?' · '+dLabel(a.upd):''))}</span></div></div>
    <span class="amt money">${nf(a.bal)}</span></div>`;
  const outRow=o=>`<div class="li" data-act="outEdit" data-id="${o.id}">
    <div class="ic" style="background:var(--goldsoft);color:var(--gold)">${svg('clock',17)}</div>
    <div><div class="nm">${esc(o.name||'ليا بره')}</div><div class="sb"><span>ليا بره</span></div></div>
    <span class="amt money" style="color:var(--gold)">${nf(o.amt)}</span></div>`;
  const obRow=o=>`<div class="li" data-act="obEdit" data-id="${o.id}">
    <div class="ic" style="background:var(--redsoft);color:var(--out)">${svg('doc',17)}</div>
    <div><div class="nm">${esc(o.label)}</div><div class="sb"><span>التزام شهري</span></div></div>
    <span class="amt money" style="color:var(--out)">${nf(o.amt)}</span></div>`;
  const lastMoves=moves().filter(m=>mKey(m.date)===mKey()).slice(0,8);
  const moveRow=m=>`<div class="li" data-act="moveEdit" data-id="${m.id}">
    <div class="ic" style="background:${m.dir==='in'?'var(--greensoft)':(m.dir==='xfer'?'var(--bluesoft)':'var(--redsoft)')};color:${m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)')}">${svg(m.dir==='in'?'arrowIn':(m.dir==='xfer'?'fwd':'arrowOut'),17)}</div>
    <div><div class="nm">${esc(m.name||(m.dir==='in'?'داخل':(m.dir==='xfer'?'تحويل':'خارج')))}</div>
      <div class="sb"><span>${esc(mvParty(m))}</span><span class="dt">${dLabel(m.date)}</span>${m.cat?`<span class="dt">${esc(m.cat)}</span>`:''}</div></div>
    <span class="amt money" style="color:${m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)')}">${m.dir==='in'?'+':(m.dir==='xfer'?'':'−')}${nf(m.amt)}</span></div>`;

  const html=`
   <div class="pot">
     <div class="ph"><span>فلوسي</span><span class="tag">${mLabel(mKey())}</span></div>
     <div class="big"><span class="money">${nf(avail)}</span><span class="cur">ج.م</span></div>
     <div class="lbl">المتاح في حساباتي</div>
   </div>

   <div class="h2">فلوسي في كل حساب</div>
   <div class="card">
     ${av.length?av.map(accRow).join(''):'<div class="empty">مفيش حسابات متاحة. ضيف حسابك الأول.</div>'}
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">إجمالي فلوسي</span>
       <span class="v" style="font-size:16px">${money(avail)}</span></div>
   </div>
   <button class="btn ghost" style="margin-top:8px" data-act="accAdd" data-group="avail">${svg('plus',15)} حساب متاح</button>

   <div class="h2">أصول مش سايلة</div>
   <div class="card">
     <div class="li" data-act="goldOpen">
       <div class="ic" style="background:var(--goldsoft);color:var(--gold)">${svg('coin',17)}</div>
       <div><div class="nm">الدهب ${gs.length?('· '+nf(goldGrams())+' جرام'):''}</div>
         <div class="sb"><span>${p?(pd?('بسعر جرام '+nf(p)+' · يوم '+dLabel(pd)):('بسعر جرام '+nf(p)+' · حدّثه')):'اكتب سعر الجرام'}</span></div></div>
       <span class="amt money" style="color:var(--gold)">${nf(gVal)}</span></div>
     ${as.map(accRow).join('')}
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">إجمالي الأصول</span>
       <span class="v" style="font-size:16px;color:var(--gold)">${money(asSum+gVal)}</span></div>
   </div>
   <div style="margin:12px 2px 0;text-align:right"><span class="badge">مش محسوبة في فلوسي</span>
     <div class="muted" style="margin-top:2px">الدهب وخزنة الكاش أصول محتفظ بيها، مش فلوس سايلة، ومش داخلة في «فلوسي» ولا في الفاضل.</div></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button class="btn ghost" data-act="goldOpen">${svg('coin',15)} الدهب</button>
     <button class="btn ghost" data-act="accAdd" data-group="asset">${svg('plus',15)} أصل / خزنة</button>
   </div>

   <div class="h2">ليا بره</div>
   <div class="card">
     ${outsL.length?outsL.map(outRow).join(''):'<div class="empty">مفيش فلوس ليك بره مسجلة.</div>'}
   </div>
   <button class="btn ghost" style="margin-top:8px" data-act="outAdd">${svg('plus',15)} ليا بره</button>

   <div class="h2">الالتزامات الشهر ده</div>
   <div class="card">
     ${obL.length?obL.map(obRow).join(''):'<div class="empty">مفيش التزامات مسجلة.</div>'}
   </div>
   <button class="btn ghost" style="margin-top:8px" data-act="obAdd">${svg('plus',15)} التزام جديد</button>

   <div class="h2">لو غطيت الالتزامات وجالي اللي ليا بره</div>
   <div class="card eq">
     <div class="row"><span class="k">فلوسي المتاحة</span><span class="v">${money(avail)}</span></div>
   </div>
   <div class="card eq" style="margin-top:10px">
     <div class="row"><span class="k">+ اللي ليا بره</span><span class="v" style="color:var(--in)">${money(outSum)}</span></div>
   </div>
   <div class="card eq" style="margin-top:10px">
     <div class="row"><span class="k">= الكاش بعد ما الفلوس تيجي</span><span class="v">${money(after)}</span></div>
   </div>
   <div class="card eq" style="margin-top:10px">
     <div class="row"><span class="k">− الالتزامات الشهر ده</span><span class="v" style="color:var(--out)">${money(obSum)}</span></div>
   </div>
   <div class="eqres">
     <span class="k">= الفاضل</span><span class="v money">${money(rem)}</span>
   </div>

   <button class="btn sec" style="margin-top:12px" data-act="goReport">${svg('chart',17)} القبض راح فين؟</button>

   <div class="h2">آخر الحركات · ${mLabel(mKey())}</div>
   <div class="card">
     ${lastMoves.length?lastMoves.map(moveRow).join(''):'<div class="empty">مفيش حركات الشهر ده. اضغط «سجّل» تحت.</div>'}
   </div>

   <div class="muted" style="text-align:center;padding:14px 4px 2px">تصميم eng.mostafa osman</div>
   <div style="text-align:center;padding:2px 4px 6px"><span class="muted" data-act="keyShow" style="text-decoration:none">مفتاح البرنامج</span></div>`;
  return {title:'رصيدي',sub:'فلوسي · أصولي · اللي ليا بره',tab:'home',html};
}

/* ---------- سجّل (حركة داخل/خارج) ---------- */
const CATS=['أكل','العربية (بنزين وصيانة وفيزتين)','مواصلات','فواتير','بيت','صحة','أقساط','سلفة','أخرى'];
let MV=null;
function applyEffect(m,sign){
  const a=accs().find(x=>x.id===m.acc);
  const t=(m.dir==='xfer')?accs().find(x=>x.id===m.to):null;
  const d=num(m.amt)*sign;
  if(a){ a.bal=num(a.bal)+(m.dir==='in'?d:(m.dir==='out'?-d:-d)); a.upd=m.date||todayISO(); }
  if(t){ t.bal=num(t.bal)+d; t.upd=m.date||todayISO(); }
}
/* ---------- تصحيح أرصدة الحسابات من سجل حركاتها ---------- */
function netOfAcc(id){
  let n=0;
  (D.move||[]).forEach(m=>{
    if(m.dir==='in'&&m.acc===id) n+=num(m.amt);
    else if(m.dir==='out'&&m.acc===id) n-=num(m.amt);
    else if(m.dir==='xfer'){ if(m.acc===id) n-=num(m.amt); if(m.to===id) n+=num(m.amt); }
  });
  return Math.round(n*100)/100;
}
function openOf(){
  if(!D.settings) D.settings={};
  if(!D.settings.openOf||typeof D.settings.openOf!=='object') D.settings.openOf={};
  return D.settings.openOf;
}
function balFix(){
  const o=openOf();
  (D.acc||[]).forEach(a=>{
    if(!a||!a.id) return;
    const net=netOfAcc(a.id);
    if(!(a.id in o)){ o[a.id]=Math.round((num(a.bal)-net)*100)/100; return; }
    const want=Math.round((num(o[a.id])+net)*100)/100;
    if(Math.abs(num(a.bal)-want)>0.004) a.bal=want;
  });
}
function openSet(a){
  if(!a||!a.id) return;
  openOf()[a.id]=Math.round((num(a.bal)-netOfAcc(a.id))*100)/100;
}
function openMove(m){
  MV=m?Object.assign({},m):{id:'',dir:'out',amt:'',name:'',cat:'أخرى',date:todayISO(),acc:(availAccs()[0]||accs()[0]||{}).id||''};
  sheetMove();
}
function sheetMove(){
  const m=MV, ac=availAccs().concat(assetAccs());
  if(!ac.length){ return sheet(`<h3>سجّل</h3>
    <div class="muted">محتاج حساب الأول عشان تسجل عليه.</div>
    <button class="btn" style="margin-top:14px" data-act="accAdd" data-group="avail">ضيف حساب</button>
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`); }
  sheet(`<h3>${m.id?'تعديل حركة':'سجّل حركة'}</h3>
    <div class="grid3">
      <div class="chip ${m.dir==='in'?'on':''}" data-act="mvDir" data-v="in" style="height:42px">داخل +</div>
      <div class="chip ${m.dir==='out'?'on':''}" data-act="mvDir" data-v="out" style="height:42px">خارج −</div>
      <div class="chip ${m.dir==='xfer'?'on':''}" data-act="mvDir" data-v="xfer" style="height:42px">تحويل</div></div>
    <label class="f">المبلغ</label>
    <input id="mvAmt" inputmode="decimal" value="${m.amt||''}" placeholder="0">
    <div class="err" id="mvErr"></div>
    <label class="f">الاسم / البيان</label>
    <input id="mvName" value="${esc(m.name||'')}" placeholder="${m.dir==='in'?'مثلاً مرتب المصنع':'مثلاً أكل البيت'}">
    <div id="mvCatWrap" style="display:${m.dir==='out'?'block':'none'}">
      <label class="f">التصنيف</label>
      <div style="display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 4px">${CATS.map(c=>`<div class="chip ${m.cat===c?'on':''}" data-act="mvCat" data-v="${c}" style="height:34px;font-size:12px;flex:0 0 auto;padding:0 14px">${c}</div>`).join('')}</div>
    </div>
    <label class="f">التاريخ</label>
    <input id="mvDate" type="date" value="${m.date||todayISO()}" oninput="dateHint()" onchange="dateHint()">
    <div class="muted" id="mvDateH" style="margin-top:6px">${dateHintText(m.date||todayISO())}</div>
    <label class="f">${m.dir==='xfer'?'من حساب':'الحساب'}</label>
    <select id="mvAcc">${ac.map(a=>`<option value="${a.id}" ${a.id===m.acc?'selected':''}>${esc(a.name)} — ${nf(a.bal)}</option>`).join('')}</select>
    ${m.dir==='xfer'?`<label class="f">إلى حساب</label>
    <select id="mvTo">${ac.map(a=>`<option value="${a.id}" ${a.id===m.to?'selected':''}>${esc(a.name)} — ${nf(a.bal)}</option>`).join('')}</select>`:''}
    <button class="btn" style="margin-top:14px" data-act="mvSave">حفظ</button>
    ${m.id?`<button class="btn sec" style="margin-top:8px" data-act="mvDel">امسح الحركة</button>`:''}
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`);
}
function dateHintText(iso){
  const p=String(iso||'').split('-'); if(p.length<3) return '';
  return p[2]+'/'+p[1]+'/'+p[0]+' · '+dLabel(iso);
}
function dateHint(){ const i=document.getElementById('mvDate'), h=document.getElementById('mvDateH'); if(i&&h) h.textContent=dateHintText(i.value); }
function mvRead(){
  if(!MV) return;
  if($('#mvAmt')) MV.amt=$('#mvAmt').value;
  if($('#mvName')) MV.name=$('#mvName').value;
  if($('#mvDate')) MV.date=$('#mvDate').value;
  if($('#mvAcc')) MV.acc=$('#mvAcc').value;
  if($('#mvTo')) MV.to=$('#mvTo').value;
}
function moveSave(){
  mvRead();
  const amt=num(MV.amt), date=MV.date||todayISO(), acc=MV.acc;
  if(!amt){ const e=$('#mvErr'); if(e){ e.textContent='اكتب المبلغ الأول'; e.style.display='block'; } return; }
  if(!acc) return toast('اختار الحساب');
  if(MV.dir==='xfer'&&(!MV.to||MV.to===acc)) return toast('اختار حساب تاني للتحويل');
  const old=D.move.find(x=>x.id===MV.id);
  if(old) applyEffect(old,-1);
  const rec={id:MV.id||uid(),dir:MV.dir,amt:amt,
    name:(MV.name||'').trim()||(MV.dir==='in'?'داخل':(MV.dir==='xfer'?'تحويل':'خارج')),
    cat:(MV.dir==='out')?(MV.cat||'أخرى'):'',date:date,acc:acc};
  if(MV.dir==='xfer') rec.to=MV.to||'';
  if(old) Object.assign(old,rec); else D.move.push(rec);
  applyEffect(rec,1);
  save(); closeSheet(); toast('اتسجل'); render();
}
function moveDel(){
  const old=D.move.find(x=>x.id===MV.id); if(!old) return;
  applyEffect(old,-1);
  D.move=D.move.filter(x=>x.id!==old.id);
  (D.del=D.del||[]).push(old.id);
  save(); closeSheet(); toast('اتمسحت'); render();
}

/* ---------- حسابات ---------- */
let AK='bank', AG='avail';
function sheetAcc(a){
  const isNew=!a; a=a||{id:'',name:'',bal:0,kind:'bank',group:AG};
  AK=a.kind||'bank'; AG=a.group||'avail';
  sheet(`<h3>${isNew?'حساب جديد':'تعديل الحساب'}</h3>
    <label class="f" style="margin-top:0">اسم الحساب</label>
    <input id="acn" value="${esc(a.name)}" placeholder="مثلاً حسابي في البنك">
    <label class="f">الرصيد دلوقتي</label>
    <input id="acb" inputmode="decimal" value="${a.bal||0}" placeholder="0">
    <label class="f">النوع</label>
    <div class="grid2">${KINDS.map(([v,l])=>`<div class="chip ${AK===v?'on':''}" data-act="accKind" data-k="${v}" style="height:40px">${l}</div>`).join('')}</div>
    <label class="f">يدخل في أنهي مجموعة</label>
    <div class="grid2">
      <div class="chip ${AG==='avail'?'on':''}" data-act="accGroup" data-v="avail" style="height:40px">متاح · فلوسي</div>
      <div class="chip ${AG==='asset'?'on':''}" data-act="accGroup" data-v="asset" style="height:40px">أصل مش سايل</div></div>
    <div class="muted" style="margin-top:6px">«متاح» يعني فلوس تقدر تصرفها (بنك، فودافون كاش، كاش المحفظة). «أصل» يعني محتفظ بيه ومش بتصرفه (خزنة الكاش، دهب).</div>
    <button class="btn" style="margin-top:14px" data-act="accSave" data-id="${a.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="accDel" data-id="${a.id}">امسح الحساب</button>`}
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`);
}
function accSave(id){
  const name=$('#acn').value.trim(), bal=num($('#acb').value);
  if(!name) return toast('اكتب اسم الحساب');
  const a=D.acc.find(v=>v.id===id);
  if(a){ a.name=name; a.bal=bal; a.kind=AK; a.group=AG; a.upd=todayISO(); openSet(a); }
  else D.acc.push({id:uid(),name:name,bal:bal,kind:AK,group:AG,upd:todayISO()});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function accDel(id){
  D.acc=D.acc.filter(v=>v.id!==id); (D.del=D.del||[]).push(id);
  save(); closeSheet(); render();
}

/* ---------- ليا بره ---------- */
function sheetOut(o){
  const isNew=!o; o=o||{id:'',name:'',amt:0};
  sheet(`<h3>${isNew?'فلوس ليا بره':'تعديل'}</h3>
    <label class="f" style="margin-top:0">الاسم</label>
    <input id="oun" value="${esc(o.name)}" placeholder="مثلاً فلوس ليا عند المصنع">
    <label class="f">المبلغ</label>
    <input id="oua" inputmode="decimal" value="${o.amt||0}" placeholder="0">
    <button class="btn" style="margin-top:14px" data-act="outSave" data-id="${o.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="outDel" data-id="${o.id}">امسح</button>`}
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`);
}
function outSave(id){
  const name=$('#oun').value.trim(), amt=num($('#oua').value);
  if(!name) return toast('اكتب الاسم');
  const o=D.out.find(v=>v.id===id);
  if(o){ o.name=name; o.amt=amt; } else D.out.push({id:uid(),name:name,amt:amt});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function outDel(id){ D.out=D.out.filter(v=>v.id!==id); (D.del=D.del||[]).push(id); save(); closeSheet(); render(); }

/* ---------- التزامات ---------- */
function sheetObl(o){
  const isNew=!o; o=o||{id:'',label:'',amt:0};
  sheet(`<h3>${isNew?'التزام شهري':'تعديل الالتزام'}</h3>
    <label class="f" style="margin-top:0">الاسم</label>
    <input id="obl" value="${esc(o.label)}" placeholder="مثلاً قسط الغسالة">
    <label class="f">المبلغ الشهري</label>
    <input id="oba" inputmode="decimal" value="${o.amt||0}" placeholder="0">
    <button class="btn" style="margin-top:14px" data-act="obSave" data-id="${o.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="obDel" data-id="${o.id}">امسح الالتزام</button>`}
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`);
}
function obSave(id){
  const label=$('#obl').value.trim(), amt=num($('#oba').value);
  if(!label||!amt) return toast('اكتب الاسم والمبلغ');
  const o=D.oblig.find(v=>v.id===id);
  if(o){ o.label=label; o.amt=amt; } else D.oblig.push({id:uid(),label:label,amt:amt});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function obDel(id){ D.oblig=D.oblig.filter(v=>v.id!==id); (D.del=D.del||[]).push(id); save(); closeSheet(); render(); }

/* ---------- الدهب ---------- */
let GK=21;
function sGoldPage(){
  const p=num(D.settings.goldPrice21), gs=golds(), val=goldValue(), cost=goldCost();
  const row=g=>{const v=num(g.grams)*p*num(g.karat||24)/24, c=num(g.paid)||num(g.grams)*num(g.cost);
    return `<div class="li" data-act="goldEdit" data-id="${g.id}">
      <div class="ic" style="background:var(--goldsoft);color:var(--gold)">${svg('coin',17)}</div>
      <div><div class="nm">${nf(g.grams)} جرام · عيار ${esc(g.karat||24)}</div>
        <div class="sb"><span>${c?('اتكلفت '+nf(c)):''}</span></div></div>
      <span class="amt money" style="color:var(--gold)">${nf(v)}</span></div>`};
  const html=`
   <div class="card pad" style="background:#FDF8EC">
     <div style="font-size:15px;font-weight:700;color:#7A5A1F">سعر جرام الدهب النهاردة</div>
     <div class="muted" style="margin-top:4px">عيار 24 · انت اللي بتكتبه، والبرنامج بيحسب بيه قيمة الدهب</div>
     <input id="gprice" inputmode="decimal" value="${p||''}" placeholder="مثلاً 6700" style="margin-top:12px">
     <button class="btn" style="margin-top:10px" data-act="goldPriceSave">حفظ سعر النهاردة</button>
     ${p?`<div class="muted" style="margin-top:8px">آخر سعر اتسجل: ${nf(p)} ج.م للجرام · بسعر يوم ${dLabel(D.settings.goldPriceDate)}</div>`:''}
   </div>
   <div class="h2">الدهب اللي عندي</div>
   <div class="card">
     ${gs.length?gs.map(row).join(''):'<div class="empty">مفيش دهب مسجل.</div>'}
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">قيمته النهاردة</span>
       <span class="v" style="font-size:16px;color:var(--gold)">${money(val)}</span></div>
     <div class="row"><span class="k">اتكلفني</span><span class="v">${money(cost)}</span></div>
     <div class="row"><span class="k">${val-cost>=0?'مكسب':'خسارة'} بسعر النهاردة</span>
       <span class="v" style="color:${val-cost>=0?'var(--green)':'var(--out)'}">${money(Math.abs(val-cost))}</span></div>
   </div>
   <button class="btn ghost" style="margin-top:8px" data-act="goldAdd">${svg('plus',15)} قطعة دهب</button>
   <div class="muted" style="text-align:center;padding:14px 4px 2px">تصميم eng.mostafa osman</div>`;
  return {title:'الدهب',sub:'الوزن × سعر الجرام',tab:'home',back:true,html};
}
function sheetGold(g){
  const isNew=!g; g=g||{id:'',grams:'',karat:GK,cost:''};
  GK=num(g.karat)||21;
  sheet(`<h3>${isNew?'قطعة دهب':'تعديل القطعة'}</h3>
    <label class="f" style="margin-top:0">الوزن (جرام)</label>
    <input id="ggr" inputmode="decimal" value="${g.grams||''}" placeholder="مثلاً 48">
    <label class="f">العيار</label>
    <div class="grid3">${[18,21,24].map(k=>`<div class="chip ${GK===k?'on':''}" data-act="goldKarat" data-k="${k}" style="height:38px">${k}</div>`).join('')}</div>
    <label class="f">سعر الجرام اللي اشتريت بيه</label>
    <input id="gcost" inputmode="decimal" value="${g.cost||''}" placeholder="سعر الجرام وقت الشراء">
    <label class="f">الإجمالي اللي دفعته</label>
    <input id="gpaid" inputmode="decimal" value="${g.paid||''}" placeholder="مثلاً 323492.40">
    <div class="muted" style="margin-top:6px">لو سيبته فاضي، التكلفة بتتحسب الوزن × سعر الجرام</div>
    <div class="muted" style="margin-top:6px">القيمة بتتحسب: الوزن × سعر الجرام النهاردة × العيار ÷ 24</div>
    <button class="btn" style="margin-top:14px" data-act="goldSave" data-id="${g.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="goldDel" data-id="${g.id}">امسح القطعة</button>`}
    <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`);
}
function goldSave(id){
  const grams=num($('#ggr').value), cost=num($('#gcost').value), paid=$('#gpaid')?num($('#gpaid').value):0;
  if(!grams) return toast('اكتب الوزن');
  const g=D.gold.find(v=>v.id===id);
  if(g){ g.grams=grams; g.karat=GK; g.cost=cost; g.paid=paid||Math.round(grams*cost*100)/100; }
  else D.gold.push({id:uid(),grams:grams,karat:GK,cost:cost,paid:paid||Math.round(grams*cost*100)/100,date:todayISO()});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function goldDel(id){ D.gold=D.gold.filter(v=>v.id!==id); (D.del=D.del||[]).push(id); save(); closeSheet(); render(); }

/* ---------- القبض راح فين؟ ---------- */
let RMO=mKey(), ROPEN={};
function sReport(){
  const k=RMO, all=live(D.move);
  const ms=all.filter(m=>mKey(m.date)===k);
  const ins=ms.filter(m=>m.dir==='in'), exps=ms.filter(m=>m.dir==='out'), xfAll=ms.filter(m=>m.dir==='xfer'), xf=xfAll.filter(m=>!m.pass), xfPass=xfAll.filter(m=>m.pass);
  const inSum=sum(ins,m=>m.amt), outSum=sum(exps,m=>m.amt), left=inSum-outSum;
  const cats=[];
  exps.forEach(m=>{const c=m.cat||'أخرى';let x=cats.find(y=>y.c===c);if(!x){x={c:c,items:[],total:0};cats.push(x)}x.items.push(m);x.total+=num(m.amt)});
  cats.sort((a,b)=>b.total-a.total);
  const contrib=sum(ins.filter(m=>String(m.name||'').indexOf('مساهمة الزملاء')>=0||String(m.cat||'').indexOf('مساهمة الزملاء')>=0),m=>m.amt);
  const inAv=x=>x&&x.group!=='asset';
  const availDelta=m=>{
    const a=accs().find(x=>x.id===m.acc), t=(m.dir==='xfer')?accs().find(x=>x.id===m.to):null;
    if(m.dir==='in') return inAv(a)?num(m.amt):0;
    if(m.dir==='out') return inAv(a)?-num(m.amt):0;
    return (inAv(a)?-num(m.amt):0)+(inAv(t)?num(m.amt):0);
  };
  const netAll=sum(all,availDelta);
  const start=k+'-01';
  const netBefore=sum(all.filter(m=>String(m.date||'')<start),availDelta);
  const openingTotal=availNow()-netAll;
  const xfAvail=sum(xf,availDelta);
  const passNet=sum(xfPass,availDelta);
  const hawas=xfAvail<0?Math.abs(xfAvail):0;
  const leftAfter=left-hawas+passNet;
  const openMonth=openingTotal+netBefore, closeMonth=openMonth+inSum-outSum+xfAvail+passNet;
  const line=(n,v,cls)=>`<div class="row"><span class="k">${n}</span><span class="v ${cls||''}">${money(v)}</span></div>`;
  const html=`
   <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 0 12px">
     <div class="ibtn" data-act="moPrev">${svg('back',18)}</div>
     <h3>${mLabel(k)}</h3>
     <div class="ibtn" data-act="moNext">${svg('fwd',18)}</div>
   </div>
   ${(()=>{const openIn=!!ROPEN['sec:in'],openOut=!!ROPEN['sec:out'];return `
   <div class="pot" style="background:linear-gradient(160deg,#126653,#0C4E42);padding-bottom:14px">
     <div class="row acc" data-act="rptT" data-id="sec:in" style="border:0;padding:0;cursor:pointer;align-items:flex-start">
       <div style="flex:1">
         <div class="ph"><span>القبض الشهر ده</span><span class="tag">${nf(ins.length)} حركة</span></div>
         <div class="big" style="margin-top:6px"><span class="money">${nf(inSum)}</span><span class="cur">ج.م</span></div>
       </div>
       <span class="chev ${openIn?'open':''}" style="background:rgba(255,255,255,.16);color:#fff;margin-top:2px">${svg('chev',18)}</span>
     </div>
     <div class="row acc" data-act="rptT" data-id="sec:out" style="border:0;border-top:1px solid rgba(255,255,255,.16);padding:12px 0 0;margin-top:10px;cursor:pointer;align-items:flex-start">
       <div style="flex:1">
         <div class="ph"><span>اتصرف</span></div>
         <div class="big" style="margin-top:6px"><span class="money">${nf(outSum)}</span><span class="cur">ج.م</span></div>
       </div>
       <span class="chev ${openOut?'open':''}" style="background:rgba(255,255,255,.16);color:#fff;margin-top:2px">${svg('chev',18)}</span>
     </div>
   </div>
   <div class="card" style="margin-top:10px">
     <div class="row"><span class="k" style="font-weight:700;color:var(--ink)">الفاضل</span>
       <span class="v" style="font-size:18px;font-weight:700;color:${leftAfter>=0?'var(--green)':'var(--out)'}">${money(leftAfter)}</span></div>
   </div>
   ${openIn?`<div class="card" style="margin-top:10px">
     ${ins.length?ins.map(m=>`<div class="li"><div style="flex:1"><div class="nm" style="font-weight:500">${esc(m.name||'داخل')}</div>
       <div class="sb"><span>${esc(accName(m.acc))}</span><span class="dt">${dLabel(m.date)}</span></div></div>
       <span class="amt money" style="color:var(--in)">+${nf(m.amt)}</span></div>`).join(''):'<div class="empty">مفيش قبض مسجل الشهر ده.</div>'}
   </div>`:''}
   ${openOut?`<div class="h2">اتصرف في إيه</div>
   ${cats.length?cats.map(c=>{const o=!!ROPEN['c:'+c.c];const isCar=c.c.indexOf('العربية')===0;return `<div class="card" style="margin-bottom:10px">
       <div class="row acc" data-act="rptT" data-id="c:${esc(c.c)}" style="padding:12px;cursor:pointer">
         <span class="k" style="font-weight:700;color:var(--ink);display:flex;align-items:center;gap:9px"><span class="chev ${o?'open':''}">${svg('chev',16)}</span>${esc(c.c)}</span>
         <span class="v money" style="font-weight:700">${nf(c.total)}</span></div>
       ${isCar&&contrib>0?`<div class="row" style="padding:0 12px 8px"><span class="k" style="font-size:12px;color:var(--muted)">ناقص مساهمة الزملاء</span>
         <span class="v money" style="font-size:12.5px;color:var(--in)">−${nf(contrib)}</span></div>
       <div class="row" style="padding:0 12px 12px"><span class="k" style="font-size:12.5px;font-weight:700;color:var(--ink)">صافي تكلفة العربية</span>
         <span class="v money" style="font-size:13px;font-weight:700">${nf(c.total-contrib)}</span></div>`:''}
       ${o?c.items.map(m=>`<div class="li"><div style="flex:1"><div class="nm" style="font-weight:500">${esc(m.name||'خارج')}</div>
         <div class="sb"><span>${esc(accName(m.acc))}</span><span class="dt">${dLabel(m.date)}</span></div></div>
         <span class="amt money" style="color:var(--out)">${nf(m.amt)}</span></div>`).join(''):''}
     </div>`}).join(''):'<div class="card"><div class="empty">مفيش مصاريف مسجلة الشهر ده.</div></div>'}`:''}
   `})()}
   ${xf.length?(()=>{const o=!!ROPEN['x'];return `<div class="h2">تحويلات · مش مصاريف</div>
   <div class="card">
     <div class="row acc" data-act="rptT" data-id="x" style="padding:12px;cursor:pointer">
       <span class="k" style="font-weight:700;color:var(--ink);display:flex;align-items:center;gap:9px"><span class="chev ${o?'open':''}">${svg('chev',16)}</span>تحويلات لأصول (خزنة/دهب)</span>
       <span class="v money" style="color:var(--info);font-weight:700">${nf(sum(xf,m=>m.amt))}</span></div>
     ${o?xf.map(m=>`<div class="li"><div class="ic" style="background:var(--bluesoft);color:var(--info)">${svg('fwd',17)}</div>
     <div><div class="nm">${esc(m.name||'تحويل')}</div><div class="sb"><span>${esc(accName(m.acc))} ← ${esc(accName(m.to))}</span>·<span class="dt">${dLabel(m.date)}</span></div></div>
     <span class="amt money" style="color:var(--info)">${nf(m.amt)}</span></div>`).join(''):''}
   </div>`})():''}
   ${xfPass.length?`<div class="h2">جاي ورايح · مش دخل ولا مصروف</div>
   <div class="card">
     ${xfPass.map(m=>`<div class="li"><div class="ic" style="background:var(--bluesoft);color:var(--info)">${svg('fwd',17)}</div>
       <div><div class="nm">${esc(m.name||'تحويل')}</div><div class="sb"><span>${esc(mvParty(m))}</span><span class="dt">· ${dLabel(m.date)}</span></div></div>
       <span class="amt money" style="color:var(--info)">${nf(m.amt)}</span></div>`).join('')}
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">الصافي على رصيدك</span>
       <span class="v" style="font-size:15px;color:${passNet>=0?'var(--green)':'var(--out)'};font-weight:700">${money(passNet)}</span></div>
   </div>`:''}
   <div class="card">
     <div class="row"><span class="k" style="font-weight:700;color:var(--ink)">الإجمالي اللي اتصرف</span>
       <span class="v" style="font-size:15px;color:var(--out)">${money(outSum)}</span></div>
     ${hawas?(()=>{const o=!!ROPEN['xh'];return `<div class="row acc" data-act="rptT" data-id="xh" style="cursor:pointer">
       <span class="k" style="font-weight:700;color:var(--ink);display:flex;align-items:center;gap:9px"><span class="chev ${o?'open':''}">${svg('chev',16)}</span>التحويش</span>
       <span class="v" style="font-size:15px;color:var(--info);font-weight:700">${money(hawas)}</span></div>
       ${o?xf.map(m=>`<div class="li"><div style="flex:1"><div class="nm" style="font-weight:500">${esc(m.name||'تحويل')}</div>
         <div class="sb"><span>${esc(accName(m.acc))} ← ${esc(accName(m.to))}</span>·<span class="dt">${dLabel(m.date)}</span></div></div>
         <span class="amt money" style="color:var(--info)">${nf(m.amt)}</span></div>`).join(''):''}`})():''}
     <div class="row"><span class="k" style="font-weight:700;color:var(--ink)">الفاضل بعد التحويش</span>
       <span class="v" style="font-size:16px;color:${leftAfter>=0?'var(--green)':'var(--out)'}">${money(leftAfter)}</span></div>
   </div>

   <div class="h2">المطابقة مع اللي في إيدك</div>
   <div class="card">
     ${line('فلوسي أول '+mLabel(k)+' (محسوبة)',openMonth)}
     ${line('+ القبض',inSum)}
     ${line('− اللي اتصرف',outSum)}
     ${xfAvail?line((xfAvail<0?'−':'+')+' تحويلات '+(xfAvail<0?'لأصول (خزنة/دهب)':'من أصول'),Math.abs(xfAvail)):''}
     ${passNet?line('− تحويل محمد (عمولة)',Math.abs(passNet)):''}
     ${line('= آخر '+mLabel(k),closeMonth)}
     ${line('فلوسي المتاحة دلوقتي',availNow())}
   </div>
   <div class="muted" style="margin:7px 4px 0">الحركات اللي بتسجلها هي اللي بتحرك الأرقام دي. لو رصيد حساب اتغير من غير حركة، الفرق بيظهر هنا.</div>
   <div class="muted" style="text-align:center;padding:14px 4px 2px">تصميم eng.mostafa osman</div>`;
  return {title:'القبض راح فين؟',sub:'',tab:'report',back:true,html};
}
function shiftMonth(d){
  const p=RMO.split('-'); const dt=new Date(+p[0],(+p[1])-1+d,1);
  RMO=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0'); render();
}


/* ---------- استيراد أرقام من لينك (#/import?d=…) ---------- */
let IMP=null, IMPDONE=false;
function b64uDecode(s){
  s=String(s||'').replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4) s+='=';
  const bin=atob(s), by=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) by[i]=bin.charCodeAt(i);
  return new TextDecoder('utf-8').decode(by);
}
function impNorm(s){
  return String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/[^\u0621-\u064Aa-zA-Z0-9 ]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
}
function impHash(s){const t=impNorm(s);let h=5381;for(let i=0;i<t.length;i++)h=((h*33)^t.charCodeAt(i))>>>0;return h.toString(36)}
function impParse(){
  const m=String(ROUTE.q||'').match(/(?:^|&)d=([^&]+)/); if(!m) return null;
  let o=null;
  try{ o=JSON.parse(b64uDecode(decodeURIComponent(m[1]))) }catch(e){ return null }
  if(!o||typeof o!=='object') return null;
  const arr=x=>Array.isArray(x)?x:[];
  const p={a:[],o:[],b:[],g:[],p:num(o.p)};
  arr(o.a).forEach(x=>{ if(Array.isArray(x)&&x[0]) p.a.push({name:String(x[0]).trim(),bal:num(x[1]),kind:(['bank','wallet','cash','other'].includes(x[2])?x[2]:'bank'),group:(x[3]==='asset'?'asset':'avail')}) });
  arr(o.o).forEach(x=>{ if(Array.isArray(x)&&x[0]) p.o.push({name:String(x[0]).trim(),amt:num(x[1])}) });
  arr(o.b).forEach(x=>{ if(Array.isArray(x)&&x[0]) p.b.push({label:String(x[0]).trim(),amt:num(x[1])}) });
  arr(o.g).forEach(x=>{ if(Array.isArray(x)&&num(x[0])) p.g.push({grams:num(x[0]),karat:num(x[1])||24,cost:num(x[2])}) });
  if(!p.a.length&&!p.o.length&&!p.b.length&&!p.g.length&&!p.p) return null;
  return p;
}
function impPlan(p){
  const plan={acc:[],out:[],obl:[],gold:null,price:p.p};
  p.a.forEach(a=>{
    const id='imp-acc-'+impHash(a.name);
    const t=accs().find(x=>x.id===id)||accs().find(x=>impNorm(x.name)===impNorm(a.name));
    plan.acc.push({id:id,name:a.name,bal:a.bal,kind:a.kind,group:a.group,target:t,
      same:!!(t&&num(t.bal)===a.bal&&(t.group||'avail')===a.group&&(t.kind||'bank')===a.kind)});
  });
  p.o.forEach(o=>{
    const id='imp-out-'+impHash(o.name);
    const t=outs().find(x=>x.id===id)||outs().find(x=>impNorm(x.name)===impNorm(o.name));
    plan.out.push({id:id,name:o.name,amt:o.amt,target:t,same:!!(t&&num(t.amt)===o.amt)});
  });
  p.b.forEach(b=>{
    const id='imp-obl-'+impHash(b.label);
    const t=obls().find(x=>x.id===id)||obls().find(x=>impNorm(x.label)===impNorm(b.label));
    plan.obl.push({id:id,label:b.label,amt:b.amt,target:t,same:!!(t&&num(t.amt)===b.amt)});
  });
  if(p.g.length){
    const g=p.g[0], id='imp-gold-'+impHash(g.grams+':'+g.karat);
    const t=golds().find(x=>x.id===id)||golds().find(x=>num(x.grams)===g.grams&&num(x.karat)===g.karat);
    plan.gold={id:id,grams:g.grams,karat:g.karat,cost:g.cost,target:t,
      same:!!(t&&num(t.grams)===g.grams&&num(t.karat)===g.karat&&num(t.cost)===g.cost)};
  }
  return plan;
}
function impLine(k,v,note,color){
  return '<div class="row"><span class="k">'+k+'</span><span class="v">'+v+'</span></div>'+
    '<div class="muted" style="margin:-4px 2px 8px'+(color?';color:'+color:'')+'">'+note+'</div>';
}
function sImport(){
  if(IMPDONE){
    return {title:'تم',sub:'',tab:'home',html:
      '<div class="card pad" style="text-align:center;padding:30px 18px;margin-top:10px">'+
      '<div style="width:54px;height:54px;border-radius:50%;background:var(--greensoft);color:var(--in);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">'+svg('check',28)+'</div>'+
      '<div style="font-size:17px;font-weight:800">تم</div>'+
      '<div class="muted" style="margin-top:6px">الأرقام اتسجلت. بنرجعك على «رصيدي»…</div></div>'};
  }
  const p=impParse();
  if(!p){
    return {title:'لينك الأرقام',sub:'',tab:'home',html:
      '<div class="card pad" style="text-align:center;padding:28px 18px;margin-top:10px">'+
      '<div style="width:52px;height:52px;border-radius:50%;background:var(--redsoft);color:var(--out);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">'+svg('x',24)+'</div>'+
      '<div style="font-size:16px;font-weight:800">اللينك مش سليم</div>'+
      '<div class="muted" style="margin-top:8px">مفيش أي حاجة اتغيرت في البرنامج. لو اللينك اتقطع وانت بتنقله، خليه يتبعت تاني كامل.</div>'+
      '<button class="btn sec" style="margin-top:16px" data-act="goHome">رجوع لرصيدي</button></div>'};
  }
  const plan=impPlan(p); IMP={p:p,plan:plan};
  const adds=plan.acc.filter(x=>!x.target).length+plan.out.filter(x=>!x.target).length+
    plan.obl.filter(x=>!x.target).length+(plan.gold&&!plan.gold.target?1:0);
  const ups=plan.acc.filter(x=>x.target&&!x.same).length+plan.out.filter(x=>x.target&&!x.same).length+
    plan.obl.filter(x=>x.target&&!x.same).length+(plan.gold&&plan.gold.target&&!plan.gold.same?1:0);
  const sec=(title,rows)=>(rows.length?('<div class="h2">'+title+'</div><div class="card pad">'+rows.join('')+'</div>'):'');
  let html='<div class="card pad" style="background:#F4FAF7;border-color:#D9E7E0;margin-top:4px">'+
    '<div style="font-size:13px;font-weight:700;color:var(--green);display:flex;gap:6px;align-items:center">'+svg('check',15)+'أرقام جاية من لينك</div>'+
    '<div class="muted" style="margin-top:6px">دي الأرقام اللي هتتسجل. مفيش حاجة بتتغير غير لما تضغط «تمام، ضيفهم».</div></div>';
  html+=sec('فلوسي · حسابات متاحة',plan.acc.filter(a=>a.group!=='asset').map(a=>
    impLine(esc(a.name),money(a.bal),a.target?(a.same?'الرقم نفسه عندك، مش هيتغير':'هيتحدّث من '+nf(a.target.bal)+' لـ '+nf(a.bal)):'حساب جديد هيتضاف',a.target&&a.same?'#8A968F':'var(--green)')));
  html+=sec('أصول مش سايلة',plan.acc.filter(a=>a.group==='asset').map(a=>
    impLine(esc(a.name),money(a.bal),a.target?(a.same?'الرقم نفسه عندك، مش هيتغير':'هيتحدّث من '+nf(a.target.bal)+' لـ '+nf(a.bal)):'هيتضاف كأصل',a.target&&a.same?'#8A968F':'var(--gold)')));
  if(plan.gold){
    const g=plan.gold;
    html+=sec('الدهب',[impLine(nf(g.grams)+' جرام · عيار '+g.karat,money(g.grams*(plan.price||0)*g.karat/24),
      (g.target?(g.same?'نفس اللي عندك':'هيتحدّث'):'هيتضاف')+' · اتكلف جرام '+nf(g.cost)+(plan.price?(' · قيمته بسعر النهاردة '+nf(plan.price)+' للجرام (24)'):''),
      g.target&&g.same?'#8A968F':'var(--gold)')]);
  }
  html+=sec('ليا بره',plan.out.map(o=>
    impLine(esc(o.name),money(o.amt),o.target?(o.same?'نفس اللي عندك':'هيتحدّث من '+nf(o.target.amt)+' لـ '+nf(o.amt)):'هيتضاف للي ليا بره',o.target&&o.same?'#8A968F':'var(--gold)')));
  html+=sec('التزامات شهرية',plan.obl.map(o=>
    impLine(esc(o.label),money(o.amt),o.target?(o.same?'نفس اللي عندك':'هيتحدّث من '+nf(o.target.amt)+' لـ '+nf(o.amt)):'هيتضاف كالتزام شهري',o.target&&o.same?'#8A968F':'var(--out)')));
  html+='<div class="muted" style="text-align:center;padding:12px 4px 0">'+
    ((adds||ups)?('هيتضاف '+adds+' · هيتحدّث '+ups):'كله عندك بنفس الأرقام، مفيش حاجة هتتغير')+'</div>'+
    '<button class="btn" style="margin-top:10px" data-act="impOk">تمام، ضيفهم</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="impCancel">إلغاء</button>';
  return {title:'أرقام من لينك',sub:'راجع قبل ما تتسجل',tab:'home',html};
}
function impApply(){
  if(!IMP||IMPDONE) return;
  const plan=IMP.plan;
  plan.acc.forEach(a=>{
    if(a.target){ if(!a.same){ a.target.bal=a.bal; a.target.group=a.group; a.target.kind=a.kind; a.target.upd=todayISO(); } }
    else D.acc.push({id:a.id,name:a.name,bal:a.bal,kind:a.kind,group:a.group,upd:todayISO()});
  });
  plan.out.forEach(o=>{
    if(o.target){ if(!o.same) o.target.amt=o.amt; }
    else D.out.push({id:o.id,name:o.name,amt:o.amt});
  });
  plan.obl.forEach(o=>{
    if(o.target){ if(!o.same) o.target.amt=o.amt; }
    else D.oblig.push({id:o.id,label:o.label,amt:o.amt});
  });
  if(plan.gold){
    const g=plan.gold;
    if(g.target){ g.target.grams=g.grams; g.target.karat=g.karat; g.target.cost=g.cost; }
    else D.gold.push({id:g.id,grams:g.grams,karat:g.karat,cost:g.cost,date:todayISO()});
  }
  if(plan.price){ D.settings.goldPrice21=plan.price; D.settings.goldPriceDate=todayISO(); }
  save(); IMPDONE=true; render();
  try{localStorage.removeItem('beit.pending')}catch(e){}
  setTimeout(()=>{ IMPDONE=false; IMP=null; go('home'); },1600);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act;
  if(a==='impOk'){ impApply(); return; }
  if(a==='impCancel'){ IMP=null; IMPDONE=false; try{localStorage.removeItem('beit.pending')}catch(e){} go('home'); return; }
  if(a==='goHome'){ go('home'); return; }
});

/* ---------- actions ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');
  if(!el){ if(e.target.id==='sheet') closeSheet(); return; }
  const a=el.dataset.act, id=el.dataset.id;
  if(a==='back') return back();
  if(a==='closeSheet') return closeSheet();
  if(a==='accAdd'){ AG=el.dataset.group||'avail'; AK=AG==='asset'?'cash':'bank'; return sheetAcc(null); }
  if(a==='accEdit'){ const x=D.acc.find(v=>v.id===id); if(x){ AK=x.kind||'bank'; AG=x.group||'avail'; sheetAcc(x); } return; }
  if(a==='accKind'){ AK=el.dataset.k; $$('[data-act="accKind"]').forEach(c=>c.classList.toggle('on',c.dataset.k===AK)); return; }
  if(a==='accGroup'){ AG=el.dataset.v; $$('[data-act="accGroup"]').forEach(c=>c.classList.toggle('on',c.dataset.v===AG)); return; }
  if(a==='accSave') return accSave(id);
  if(a==='accDel') return accDel(id);
  if(a==='outAdd') return sheetOut(null);
  if(a==='outEdit'){ const x=D.out.find(v=>v.id===id); if(x) sheetOut(x); return; }
  if(a==='outSave') return outSave(id);
  if(a==='outDel') return outDel(id);
  if(a==='obAdd') return sheetObl(null);
  if(a==='obEdit'){ const x=D.oblig.find(v=>v.id===id); if(x) sheetObl(x); return; }
  if(a==='obSave') return obSave(id);
  if(a==='obDel') return obDel(id);
  if(a==='goldOpen'){ go('gold'); return; }
  if(a==='goldAdd') return sheetGold(null);
  if(a==='goldEdit'){ const x=D.gold.find(v=>v.id===id); if(x) sheetGold(x); return; }
  if(a==='goldKarat'){ GK=num(el.dataset.k); $$('[data-act="goldKarat"]').forEach(c=>c.classList.toggle('on',num(c.dataset.k)===GK)); return; }
  if(a==='goldSave') return goldSave(id);
  if(a==='goldDel') return goldDel(id);
  if(a==='goldPriceSave'){
    const p=num($('#gprice').value);
    if(!p) return toast('اكتب سعر الجرام');
    D.settings.goldPrice21=p; D.settings.goldPriceDate=todayISO();
    save(); toast('سعر النهاردة اتسجل'); render(); return;
  }
  if(a==='mvDir'){ mvRead(); MV.dir=el.dataset.v; return sheetMove(); }
  if(a==='mvCat'){ mvRead(); MV.cat=el.dataset.v; return sheetMove(); }
  if(a==='mvSave') return moveSave();
  if(a==='mvDel') return moveDel();
  if(a==='moveEdit'){ const x=D.move.find(v=>v.id===id); if(x) openMove(x); return; }
  if(a==='goReport'){ RMO=mKey(); go('report'); return; }
  if(a==='moPrev') return shiftMonth(-1);
  if(a==='rptT'){ ROPEN[id]=!ROPEN[id]; render(); return; }
  if(a==='moNext') return shiftMonth(1);
  if(a==='keyShow'){
    sheet(`<h3>مفتاح البرنامج</h3>
      <div class="muted">ده المفتاح اللي بتربط بيه البرنامج على أكتر من موبايل. احتفظ بيه.</div>
      <input value="${esc(D.code)}" readonly style="margin-top:10px;direction:ltr;text-align:left;font-size:12px">
      <button class="btn" style="margin-top:12px" data-act="keyCopy">انسخ المفتاح</button>
      <button class="btn sec" style="margin-top:10px" data-act="closeSheet">قفل</button>`); return;
  }
  if(a==='keyCopy'){ try{navigator.clipboard.writeText(D.code); toast('اتنسخ')}catch(err){ toast('انسخه بإيدك') } return; }
});
window.addEventListener('hashchange',render);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&typeof syncTick==='function') syncTick(); });

load();
render();
/* ترقيات البيانات: بترتيب، وكل واحدة بتمشي مرة واحدة بس */
function migrate(){
  if(!D||!D.settings) return;
  /* الترقيات بترتيب، وبتمشي مرة واحدة بس. النسخة القديمة كانت بتعيد تشغيلها كل فتحة،
     وده اللي كان بيخصم الـ5 من البنك كل مرة وبيعيد دمج عمولة القسط. */
  const VRS={r2:2,r3:3,r4:4,r5:5,r6:6};
  const cv=VRS[D.settings.catVer]||0;
  if(cv<2){
    const car=['seed-m03','seed-m05','seed-m08','seed-m09'];
    (D.move||[]).forEach(m=>{ if(car.indexOf(m.id)>=0) m.cat='العربية (بنزين وصيانة وفيزتين)'; });
  }
  if(cv<3){
    const m14=(D.move||[]).find(m=>m.id==='seed-m14'), m15=(D.move||[]).find(m=>m.id==='seed-m15');
    if(m15){ D.move=D.move.filter(m=>m.id!=='seed-m15'); if(m14) m14.amt=num(m14.amt)+num(m15.amt); }
    else if(m14&&Math.abs(num(m14.amt)-2500)<0.001) m14.amt=2502.5;
    const m04=(D.move||[]).find(m=>m.id==='seed-m04'); if(m04){ m04.cat='سلفة'; m04.name='سلفة للمصنع'; }
    (D.move||[]).forEach(m=>{ if(m.cat==='تحويل'&&m.id&&m.id.indexOf('seed-')===0) m.cat='سلفة'; });
  }
  if(cv<4){
    (D.gold||[]).forEach(g=>{
      if(!num(g.paid)){
        if(Math.abs(num(g.grams)-48)<0.001 && Math.abs(num(g.cost)-6739)<0.01) g.paid=323492.4;
        else g.paid=Math.round(num(g.grams)*num(g.cost)*100)/100;
      }
    });
  }
  if(cv<5){
    const bank=(D.acc||[]).find(a=>impNorm(a.name)==='البنك')||(D.acc||[]).find(a=>a.group!=='asset');
    if(bank){
      const inId='pass-mohamed-in-1', outId='pass-mohamed-out-1', dd='2026-12-18';
      if(!(D.move||[]).some(m=>m.id===inId)) D.move.push({id:inId,dir:'xfer',amt:5000,name:'تحويل محمد (داخل)',cat:'',date:dd,acc:'',to:bank.id,pass:true,extFrom:'محمد (حسابه)'});
      if(!(D.move||[]).some(m=>m.id===outId)){
        D.move.push({id:outId,dir:'xfer',amt:5005,name:'تحويل محمد (خارج + عمولة 5)',cat:'',date:dd,acc:bank.id,to:'',pass:true,extTo:'محمد (حسابه التاني)'});
        bank.bal=Math.round((num(bank.bal)-5)*100)/100;
      }
    }
  }
  if(cv<6){
    /* r6: تصليح الأجهزة اللي الترقية القديمة اتكررت عليها.
       مفيش أي تصليح بالحدس هنا: بنصلّح بس اللي فيه أثر واضح إن الترقية القديمة
       اشتغلت زيادة — قسط الأقساط بيزيد 2.50 في كل تشغيل زيادة، والبنك بيخصم 5
       في نفس التشغيل. فبنرجّع البنك بالمبلغ اللي الأثر ده بيثبته بالظبط،
       وبس لما الفرق المحسوب يطابقه لآخر قرش. أي فرق 5 أو 10 حقيقي مالوش أثر
       زي ده، فمش بنلمسه. */
    const isDec=m=>String(m.date||'').slice(0,7)==='2026-12';
    const outs=(D.move||[]).filter(m=>isDec(m)&&m.dir==='out');
    const aqs=outs.filter(m=>m.cat==='أقساط');
    if(aqs.length===1){
      const aqT=num(aqs[0].amt);
      const excess=Math.round((aqT-2502.5)*100)/100;
      const extraRuns=Math.round(excess/2.5);
      if(excess>0&&excess<=30&&Math.abs(excess/2.5-extraRuns)<0.001){
        aqs[0].amt=2502.5;
        /* سطور العمولة المكررة اللي الترقية سابتها: بعدد مرات التكرار بس */
        const stray=outs.filter(m=>m.id!==aqs[0].id&&Math.abs(num(m.amt)-2.5)<0.005);
        const del={}; stray.slice(0,extraRuns).forEach(m=>{del[m.id]=1;});
        if(Object.keys(del).length) D.move=D.move.filter(m=>!del[m.id]);
        const avId=id=>{const a=(D.acc||[]).find(x=>x.id===id);return !!(a&&a.group!=='asset')};
        let net=0;
        (D.move||[]).forEach(m=>{const a=m.acc,t=m.dir==='xfer'?m.to:null;
          if(m.dir==='in') net+=avId(a)?num(m.amt):0;
          else if(m.dir==='out') net-=avId(a)?num(m.amt):0;
          else net+=(avId(a)?-num(m.amt):0)+(avId(t)?num(m.amt):0);});
        const drift=Math.round((availNow()-net)*100)/100;
        const need=5*extraRuns;
        const bank=(D.acc||[]).find(a=>impNorm(a.name)==='البنك')||(D.acc||[]).find(a=>a.group!=='asset');
        if(bank&&Math.abs(drift+need)<0.005) bank.bal=Math.round((num(bank.bal)+need)*100)/100;
      }
    }
  }
  D.settings.catVer='r6';
  balFix();
}

/* الأرقام اللي المستخدم بعتها بتتحط لوحدها أول ما يفتح والبرنامج فاضي */
async function maybeSeed(){
  let imported=false;
  try{
    if(!D||!D.settings) return;
    if(D.settings.noSeed) return;                 /* بعد استعادة نسخة: مفيش أرقام تلقائية */
    const r=await fetch('seed.json?t='+Date.now(),{cache:'no-store'});
    if(r.ok){
    const s=await r.json();
    if(D.settings.noSeed) return;                /* وصلت استعادة نسخة والطلب لسه جاي: منضيفش أرقام */
    if(s&&s.id&&s.data&&D.settings.seedApplied!==s.id){
    const d=s.data;
    const idOf=n=>'imp-acc-'+impHash(n);
    (d.acc||[]).forEach(a=>{const id=idOf(a.name);
      if(!(D.acc||[]).some(x=>x.id===id)) D.acc.push({id:id,name:a.name,bal:num(a.bal),kind:a.kind||'bank',group:a.group||'avail',upd:todayISO()});});
    (d.out||[]).forEach(o=>{const id='imp-out-'+impHash(o.name);
      if(!(D.out||[]).some(x=>x.id===id)) D.out.push({id:id,name:o.name,amt:num(o.amt)});});
    (d.oblig||[]).forEach(o=>{const id='imp-obl-'+impHash(o.label);
      if(!(D.oblig||[]).some(x=>x.id===id)) D.oblig.push({id:id,label:o.label,amt:num(o.amt)});});
    (d.gold||[]).forEach(g=>{const id='imp-gold-'+impHash(g.grams+':'+g.karat);
      if(!(D.gold||[]).some(x=>x.id===id)) D.gold.push({id:id,grams:num(g.grams),karat:num(g.karat)||24,cost:num(g.cost),paid:num(g.paid),date:todayISO()});});
    const accId=n=>{const a=(D.acc||[]).find(x=>impNorm(x.name)===impNorm(n));return a?a.id:'';};
    (d.move||[]).forEach(m=>{
      if((D.move||[]).some(x=>x.id===m.id)) return;
      const rec={id:m.id,dir:m.dir,amt:num(m.amt),name:m.name,cat:m.cat||'',date:m.date||todayISO(),acc:accId(m.acc)};
      if(m.dir==='xfer') rec.to=accId(m.to);
      if(rec.acc&&(m.dir!=='xfer'||rec.to)) D.move.push(rec);
    });

    if(d.price&&!num(D.settings.goldPrice21)){ D.settings.goldPrice21=num(d.price); D.settings.goldPriceDate=todayISO(); }
    D.settings.seedApplied=s.id;
    imported=true;
    }
    if(s&&s.id&&s.data&&D.settings.balSeed!==s.id){ D.settings.balSeed=s.id;
      (s.data.acc||[]).forEach(sa=>{const bid='imp-acc-'+impHash(sa.name); const ex=(D.acc||[]).find(x=>x.id===bid);
        if(ex&&sa.bal!=null){ ex.bal=num(sa.bal); openSet(ex); }}); }
    }
    }catch(e){}
    migrate();
    save(); render();
    if(imported) toast('الأرقام اتسجلت');
}
maybeSeed();
if(RESET&&typeof pull==='function'){
  /* أول فتح بعد التصفير: نسحب الأول — لو فيه بلوب جديد على السيرفر ناخده، ولو قديم نرفع الفاضي فوقه */
  pull().then(()=>{ if(SYNC.dirty&&typeof push==='function') push(); }).catch(()=>{});
}
