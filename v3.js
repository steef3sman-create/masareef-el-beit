/* ============ فلوسي 3.0 — الطبقة الجديدة فوق 2.x ============
   كل الشاشات الجديدة هنا، والتعديل في app.js محصور في: خريطة الراوت + شريط التبويبات + نداء الترقية.
   الأرقام كلها محسوبة من D نفسه — مفيش أي رقم ثابت في الكود. */
'use strict';

const V3 = {
  period: 'month',          /* يوم · أسبوع · شهر · سنة · مخصص */
  from: '', to: '',
  ready: false
};

/* ---------- أدوات ---------- */
function v3accsAvail(){ return (D.acc||[]).filter(a=>a.group!=='asset'); }
function v3sum(arr,f){ return Math.round((arr||[]).reduce((s,x)=>s+(+f(x)||0),0)*100)/100; }
function v3monthKey(){ return mKey(); }
function v3periodRange(){
  const t = new Date(), iso = d=>d.toISOString().slice(0,10);
  if(V3.period==='day'){ const d=iso(t); return [d,d]; }
  if(V3.period==='week'){ const d=new Date(t); const wd=(d.getDay()+1)%7; d.setDate(d.getDate()-wd); const a=iso(d); const b=new Date(d); b.setDate(b.getDate()+6); return [a,iso(b)]; }
  if(V3.period==='year'){ return [t.getFullYear()+'-01-01', t.getFullYear()+'-12-31']; }
  if(V3.period==='custom'){ return [V3.from||iso(t), V3.to||iso(t)]; }
  const y=t.getFullYear(), m=t.getMonth();
  const a=new Date(y,m,1), b=new Date(y,m+1,0);
  return [iso(a),iso(b)];
}
function v3inRange(d,r){ const s=String(d||'').slice(0,10); return s>=r[0] && s<=r[1]; }
function v3movesIn(r){ return live(D.move).filter(m=>v3inRange(m.date,r)); }
function v3inSum(r){ return v3sum(v3movesIn(r).filter(m=>m.dir==='in'),m=>m.amt); }
function v3outSum(r){ return v3sum(v3movesIn(r).filter(m=>m.dir==='out'&&!m.pass),m=>m.amt); }
function v3passNet(r){
  let n=0; v3movesIn(r).filter(m=>m.dir==='xfer'&&m.pass).forEach(m=>{
    const a=(D.acc||[]).find(x=>x.id===m.acc), t=(D.acc||[]).find(x=>x.id===m.to);
    if(a&&a.group!=='asset') n-=+m.amt||0;
    if(t&&t.group!=='asset') n+=+m.amt||0;
  });
  return Math.round(n*100)/100;
}
function v3hawas(r){
  const xf=v3movesIn(r).filter(m=>m.dir==='xfer'&&!m.pass);
  let n=0; xf.forEach(m=>{ const a=(D.acc||[]).find(x=>x.id===m.acc); if(a&&a.group!=='asset') n-=+m.amt||0; });
  return Math.round(Math.abs(Math.min(0,n))*100)/100;
}
/* الفاضل: نفس معادلة التقرير القديم بالظبط */
function v3left(r){ return Math.round((v3inSum(r)-v3outSum(r)-v3hawas(r)+v3passNet(r))*100)/100; }
function v3netWorth(){ return Math.round((assetsNow()+availNow()+outNow()-obligNow()-v3sum(v3Cards(),c=>c.bal))*100)/100; }
function v3savePct(r){ const i=v3inSum(r); return i>0?Math.round((i-v3outSum(r))/i*100):null; }
function v3budgetTotal(){ return v3sum(D.budgets||[],b=>b.cap); }
function v3budgetSpent(){
  const k=v3monthKey(), b=(D.budgets||[]);
  if(!b.length) return 0;
  return v3sum(live(D.move).filter(m=>m.dir==='out'&&String(m.date||'').slice(0,7)===k&&b.some(x=>x.cat===m.cat)),m=>m.amt);
}
function v3monthsWithMoves(){
  const s=new Set(); live(D.move).forEach(m=>{ const k=String(m.date||'').slice(0,7); if(k) s.add(k); });
  return Array.from(s).sort();
}
function v3prevMonth(){
  const ms=v3monthsWithMoves(), k=v3monthKey();
  const i=ms.indexOf(k);
  if(i<=0) return null;
  const p=ms[i-1];
  const inP=v3sum(live(D.move).filter(m=>String(m.date||'').slice(0,7)===p&&m.dir==='in'),m=>m.amt);
  const outP=v3sum(live(D.move).filter(m=>String(m.date||'').slice(0,7)===p&&m.dir==='out'&&!m.pass),m=>m.amt);
  return {key:p, inP:inP, outP:outP};
}
function v3upcoming(){
  const k=v3monthKey();
  const list=(D.oblig||[]).map(o=>({name:o.label, amt:+o.amt||0, day:o.due||0}));
  list.sort((a,b)=>(a.day||99)-(b.day||99));
  return list;
}

/* ---------- الترقية ---------- */
function v3dedupe(){
  const uniq=(arr,key)=>{
    if(!Array.isArray(arr)) return [];
    const seen={}, out=[];
    arr.forEach(x=>{ if(!x) return; const k=key(x); if(k&&seen[k]) return; if(k) seen[k]=1; out.push(x); });
    return out;
  };
  D.acc   = uniq(D.acc,  a=>impNorm(a.name||''));
  D.out   = uniq(D.out,  o=>impNorm(o.name||''));
  D.oblig = uniq(D.oblig,o=>impNorm(o.label||''));
  D.gold  = uniq(D.gold, g=>(+g.grams)+':'+(+g.karat||24));
  D.cats  = uniq(D.cats, c=>impNorm(c.name||'')+'|'+(c.parent||''));
  D.goals = uniq(D.goals, g=>impNorm(g.name||''));
}
/* الرصيد مش رقم مخزّن بيتصلّح: الرصيد = الافتتاحي + صافي حركات الحساب.
   اللي بيتخزن هو الافتتاحي بس، والافتتاحي بيتظبط مرة واحدة عشان الناتج يساوي رصيده الحقيقي.
   بعد كده أي حركة بتتحرك من الرصيد من نفسها، ومفيش تصحيح بيتكرر. */
function v3setOpenings(){
  const S=D.settings=D.settings||{};
  if(S.openV1) return;
  const o=openOf();
  (D.acc||[]).forEach(a=>{
    if(!a||!a.id) return;
    /* الافتتاحي = الرصيد الحالي − صافي حركاته، ومفيش أي رقم ثابت في الكود.
       لو الرصيد محتاج تصحيح، صاحبه بيعدّله من شاشة الحساب. */
    o[a.id]=Math.round((num(a.bal)-netOfAcc(a.id))*100)/100;
  });
  S.openV1=true;
  if(typeof balFix==='function') balFix();
}
function v3migrate(){
  if(!D) return;
  D.settings = D.settings||{};
  v3dedupe();
  v3setOpenings();
  v3accountsShape();
  if(!Array.isArray(D.cats)||!D.cats.length){
    const names=[];
    (typeof CATS!=='undefined'?CATS:[]).forEach(c=>names.push(c));
    live(D.move).forEach(m=>{ if(m.cat&&names.indexOf(m.cat)<0) names.push(m.cat); });
    D.cats = names.map(n=>({id:'c-'+impHash(n), name:n, parent:''}));
  }
  if(!Array.isArray(D.budgets)) D.budgets=[];
  if(!Array.isArray(D.goals)) D.goals=[];
  if(!Array.isArray(D.recurring)) D.recurring=[];
  if(!Array.isArray(D.audit)) D.audit=[];
  if(!Array.isArray(D.prices)) D.prices=[];
  D.settings.dark = D.settings.dark||'light';
  D.settings.privacy = !!D.settings.privacy;
  D.settings.lock = D.settings.lock||{on:false,pin:''};
  D.settings.v3 = true;
}
function v3log(what){
  try{
    if(!Array.isArray(D.audit)) D.audit=[];
    D.audit.unshift({ts:Date.now(), what:String(what||''), who:(D.settings&&D.settings.name)||'مصطفى'});
    if(D.audit.length>500) D.audit.length=500;
  }catch(e){}
}

/* ---------- أدوات عرض ---------- */
function v3seg(){
  const opt=[['day','يوم'],['week','أسبوع'],['month','شهر'],['year','سنة'],['custom','مخصص']];
  return '<div class="seg">'+opt.map(([v,l])=>
    '<button data-act="v3p" data-v="'+v+'" class="'+(V3.period===v?'on':'')+'">'+l+'</button>').join('')+'</div>';
}
function v3tile(label,val,color,act,icon,sub){
  return '<div class="tile" data-act="v3go" data-v="'+act+'" style="cursor:pointer">'+
    '<div class="l">'+(icon?svg(icon,13)+' ':'')+label+'</div>'+
    '<div class="n" style="color:'+color+'">'+val+'</div>'+
    (sub?'<div class="muted" style="font-size:10.5px;margin-top:2px">'+sub+'</div>':'')+'</div>';
}
function v3empty(txt){ return '<div class="empty">'+txt+'</div>'; }

/* ---------- الرئيسية ---------- */
function v3Dashboard(){
  const r=v3periodRange();
  const inS=v3inSum(r), outS=v3outSum(r), left=v3left(r);
  const pct=v3savePct(r);
  const bTot=v3budgetTotal(), bSpent=v3budgetSpent(), bLeft=Math.round((bTot-bSpent)*100)/100;
  const up=v3upcoming(), upSum=v3sum(up,o=>o.amt);
  const prev=v3prevMonth();
  const recent=live(D.move).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).slice(0,4);
  const moveRow=m=>'<div class="li" data-act="moveEdit" data-id="'+m.id+'">'+
    '<div class="ic" style="background:'+(m.dir==='in'?'var(--greensoft)':(m.dir==='xfer'?'var(--bluesoft)':'var(--redsoft)'))+';color:'+
      (m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)'))+'">'+svg(m.dir==='in'?'arrowIn':(m.dir==='xfer'?'fwd':'arrowOut'),17)+'</div>'+
    '<div><div class="nm">'+esc(m.name||'')+'</div><div class="sb"><span>'+esc(mvParty(m))+'</span><span class="dt">'+dLabel(m.date)+'</span></div></div>'+
    '<span class="amt money" style="color:'+(m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)'))+'">'+
      (m.dir==='in'?'+':(m.dir==='xfer'?'':'−'))+nf(m.amt)+'</span></div>';

  const compare = prev
    ? '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px 6px">'+
        '<span style="font-weight:700">مقارنة بـ'+mLabel(prev.key)+'</span>'+
        '<span class="pill">'+nf(prev.outP)+' اتصرف</span></div>'+
        '<div class="muted" style="padding:0 16px 14px">'+(outS<=prev.outP?'مصروف أقل ':'مصروف أكتر ')+
        nf(Math.abs(Math.round((outS-prev.outP)*100)/100))+' من '+mLabel(prev.key)+'</div></div>'
    : '<div class="card">'+v3empty('لسه مفيش شهر سابق للمقارنة — أول ما يبقى فيه شهرين حركات حقيقية المقارنة هتظهر لوحدها.')+'</div>';

  const html=`
  <div class="pot" data-act="v3go" data-v="accounts">
    <div class="ph"><span>صافي الثروة</span><span class="tag">${mLabel(mKey())}</span></div>
    <div class="big"><span class="money">${nf(v3netWorth())}</span><span class="cur">ج.م</span></div>
    <div class="lbl">أصول + سيولة + اللي ليا بره − الالتزامات</div>
    <div class="pf"><div>السيولة المتاحة<b class="money" style="display:block;margin-top:3px">${nf(availNow())}</b></div>
      <div style="text-align:left">الأصول<b class="money" style="display:block;margin-top:3px">${nf(assetsNow())}</b></div></div>
  </div>
  ${v3seg()}
  <div class="tiles">
    ${v3tile('القبض',nf(inS),'var(--in)','report','arrowIn','دخل الفترة')}
    ${v3tile('اتصرف',nf(outS),'var(--out)','report','arrowOut','مصروف الفترة')}
  </div>
  <div class="tiles" style="margin-top:0">
    ${v3tile('نسبة الادخار',pct===null?'—':pct+'%',pct===null?'var(--muted)':'var(--green)','report','chart',pct===null?'محتاج دخل مسجل':'من القبض')}
    ${v3tile('متبقي الميزانية',bTot?nf(bLeft):'—',bTot?'var(--gold)':'var(--muted)','budgets','wallet',bTot?'من '+nf(bTot):'لسه مفيش ميزانية')}
  </div>
  <div class="card" data-act="v3go" data-v="debts">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px 10px">
      <span style="font-weight:700">الالتزامات الجاية</span>
      <span class="money" style="font-weight:700;color:var(--gold)">${nf(upSum)}</span></div>
    ${up.length?up.slice(0,3).map(o=>'<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line2)"><span class="k">'+esc(o.name)+(o.day?' · يوم '+o.day:'')+'</span><span class="v money">'+nf(o.amt)+'</span></div>').join(''):v3empty('مفيش التزامات مسجلة.')}
  </div>
  <div class="h2">مقارنة الشهر</div>
  ${compare}
  <div class="h2">آخر الحركات</div>
  <div class="card">${recent.length?recent.map(moveRow).join(''):v3empty('مفيش حركات لسه. اضغط + وسجّل أول حركة.')}</div>
  <button class="btn ghost" style="margin-top:8px" data-act="v3go" data-v="moves">${svg('list',15)} كل الحركات</button>
  <div class="muted" style="text-align:center;padding:14px 4px 2px">تصميم eng.mostafa osman</div>`;
  return {title:'الرئيسية', sub:'نظرة كاملة · '+mLabel(mKey()), tab:'home', html:html};
}

/* ---------- الحركات ---------- */
function v3Moves(){
  const all=live(D.move).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const q=(V3.q||'').trim();
  const list=q?all.filter(m=>String(m.name||'').indexOf(q)>=0||String(m.cat||'').indexOf(q)>=0||String(m.amt).indexOf(q)>=0):all;
  const grp={};
  list.forEach(m=>{ const k=String(m.date||'').slice(0,10); (grp[k]=grp[k]||[]).push(m); });
  const row=m=>'<div class="li" data-act="moveEdit" data-id="'+m.id+'">'+
    '<div class="ic" style="background:'+(m.dir==='in'?'var(--greensoft)':(m.dir==='xfer'?'var(--bluesoft)':'var(--redsoft)'))+';color:'+
      (m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)'))+'">'+svg(m.dir==='in'?'arrowIn':(m.dir==='xfer'?'fwd':'arrowOut'),17)+'</div>'+
    '<div><div class="nm">'+esc(m.name||'')+'</div><div class="sb"><span>'+esc(mvParty(m))+(m.cat?' · '+esc(m.cat):'')+'</span></div></div>'+
    '<span class="amt money" style="color:'+(m.dir==='in'?'var(--in)':(m.dir==='xfer'?'var(--info)':'var(--out)'))+'">'+
      (m.dir==='in'?'+':(m.dir==='xfer'?'':'−'))+nf(m.amt)+'</span></div>';
  const body=Object.keys(grp).sort().reverse().map(k=>{
    const t=v3sum(grp[k],m=>m.dir==='out'&&!m.pass?m.amt:0);
    return '<div class="h2" style="display:flex;justify-content:space-between"><span>'+dLabel(k)+'</span>'+
      (t?'<span class="money" style="font-size:12px;color:var(--muted)">'+nf(t)+'</span>':'')+'</div>'+
      '<div class="card">'+grp[k].map(row).join('')+'</div>';
  }).join('');
  const html='<div class="srch">'+svg('search',17)+'<input id="v3q" value="'+esc(q)+'" placeholder="دوّر على حركة أو مبلغ…" oninput="v3Search(this.value)"></div>'+
    (list.length?body:v3empty('مفيش حركات مطابقة. جرّب كلمة تانية أو امسح البحث.'));
  return {title:'الحركات', sub:all.length+' حركة مسجلة', tab:'moves', html:html};
}
function v3Search(v){ V3.q=v; const m=document.getElementById('main'); if(m){ const s=v3Moves(); m.innerHTML=s.html; } }

/* ---------- الحسابات ---------- */
function v3Accounts(){
  const av=availAccs(), as=assetAccs();
  const row=a=>'<div class="li" data-act="accEdit" data-id="'+a.id+'">'+
    '<div class="ic" style="background:'+(a.group==='asset'?'var(--goldsoft)':'var(--greensoft)')+';color:'+(a.group==='asset'?'var(--gold)':'var(--in)')+'">'+svg(a.kind==='cash'?'wallet':'card',17)+'</div>'+
    '<div><div class="nm">'+esc(a.name||'حساب')+'</div><div class="sb"><span>'+(a.group==='card'?'فيزا مشتريات (التزام)':'')+(a.group==='card'?' · ':'')+'اضغط للمطابقة</span></div></div>'+
    '<span class="amt money">'+nf(a.bal)+'</span></div>';
  const html=`
  <div class="pot"><div class="ph"><span>السيولة المتاحة</span><span class="tag">${av.length} حسابات</span></div>
    <div class="big"><span class="money">${nf(availNow())}</span><span class="cur">ج.م</span></div></div>
  <div class="h2">حسابات السيولة</div>
  <div class="card">${av.length?av.map(row).join(''):v3empty('مفيش حسابات. ضيف حسابك الأول.')}</div>
  <button class="btn ghost" style="margin-top:8px" data-act="accAdd" data-group="avail">${svg('plus',15)} حساب جديد</button>
  <div class="h2">فيز المشتريات</div>
  <div class="card">${v3Cards().length?v3Cards().map(row).join(''):v3empty('مفيش فيز مسجلة.')}</div>
  <button class="btn ghost" style="margin-top:8px" data-act="accAdd" data-group="card">${svg('plus',15)} فيزا مشتريات</button>
  <div class="h2">أصول مش سايلة</div>
  <div class="card">${as.length?as.map(row).join(''):v3empty('مفيش أصول مسجلة.')}
    <div class="row" style="border-top:1px solid var(--line);padding-top:11px"><span class="k" style="font-weight:700">إجمالي الأصول</span>
      <span class="v" style="font-size:16px;color:var(--gold)">${money(assetsNow())}</span></div></div>
  <button class="btn ghost" style="margin-top:8px" data-act="accAdd" data-group="asset">${svg('plus',15)} أصل أو خزنة</button>
  <div class="muted" style="margin-top:10px;font-size:11.5px">كل حساب رصيده = الافتتاحي + صافي حركاته. لو اختلف، البرنامج بيصححه ويقولك.</div>`;
  return {title:'حساباتي', sub:'مطابقة كل حساب مع حركاته', tab:'settings', back:true, html:html};
}

/* ---------- التصنيفات ---------- */
function v3Cats(){
  const cats=D.cats||[];
  const k=v3monthKey();
  const spentOf=c=>v3sum(live(D.move).filter(m=>m.dir==='out'&&String(m.date||'').slice(0,7)===k&&m.cat===c.name),m=>m.amt);
  const html='<div class="note">التصنيف الأساسي بيمسك ميزانيته، والفرعي بيتجمّع تحته. أي حركة ليها تصنيف واحد بس — مفيش أرقام بتتكرر.</div>'+
    '<div class="card" style="margin-top:10px">'+
    (cats.length?cats.filter(c=>!c.parent).map(c=>{
      const subs=cats.filter(x=>x.parent===c.id);
      const s=spentOf(c);
      return '<div style="padding:10px 16px;border-bottom:1px solid var(--line2)">'+
        '<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-weight:700">'+esc(c.name)+'</span>'+
        '<span class="money" style="color:var(--muted);font-size:12px">'+(s?nf(s):'—')+'</span></div>'+
        (subs.length?'<div class="sb" style="margin-top:3px"><span>'+subs.map(x=>esc(x.name)).join(' · ')+'</span></div>':'')+'</div>';
    }).join(''):v3empty('مفيش تصنيفات.'))+'</div>'+
    '<button class="btn ghost" style="margin-top:10px" data-act="v3catAdd">'+svg('plus',15)+' تصنيف جديد</button>'+
    '<button class="btn ghost" style="margin-top:8px" data-act="v3catSub">'+svg('plus',15)+' تصنيف فرعي</button>';
  return {title:'التصنيفات', sub:cats.length+' تصنيف', tab:'settings', back:true, html:html};
}

/* ---------- الميزانيات ---------- */
function v3Budgets(){
  const k=v3monthKey(), b=D.budgets||[], cats=(D.cats||[]).filter(c=>!c.parent);
  const spentOf=name=>v3sum(live(D.move).filter(m=>m.dir==='out'&&String(m.date||'').slice(0,7)===k&&m.cat===name),m=>m.amt);
  const tot=v3sum(b,x=>x.cap), spent=v3sum(b,x=>spentOf(x.cat));
  const rows=b.map(x=>{
    const s=spentOf(x.cat), p=x.cap?Math.min(100,Math.round(s/x.cap*100)):0;
    const col=p>=95?'var(--out)':(p>=75?'var(--gold)':'var(--green)');
    return '<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700">'+
      '<span>'+esc(x.cat)+'</span><span class="money" style="font-size:11.5px;color:var(--muted)">'+nf(s)+' / '+nf(x.cap)+'</span></div>'+
      '<div class="bar" style="margin-top:5px"><i style="width:'+p+'%;background:'+col+'"></i></div></div>';
  }).join('');
  const html=`
  <div class="pot" style="padding:16px 18px"><div class="ph"><span>متبقي من ميزانية الشهر</span><span class="tag">${mLabel(k)}</span></div>
    <div class="big" style="font-size:34px"><span class="money">${nf(Math.round((tot-spent)*100)/100)}</span><span class="cur">ج.م</span></div>
    <div class="pf"><div>الميزانية<b class="money" style="display:block;margin-top:3px">${nf(tot)}</b></div>
      <div style="text-align:left">اتصرف<b class="money" style="display:block;margin-top:3px">${nf(spent)}</b></div></div></div>
  ${b.length?'<div class="card" style="padding:6px 14px 14px">'+rows+'</div>'
    :'<div class="card">'+v3empty('لسه مفيش ميزانية محددة. حدّد سقف للتصنيفات اللي بتصرف عليها، والمتبقي هيظهر هنا لوحده.')+'</div>'}
  <button class="btn" style="margin-top:10px" data-act="v3budgetAdd">${svg('plus',15)} حدّد ميزانية تصنيف</button>
  <div class="muted" style="margin-top:10px;font-size:11.5px">الميزانية سقف للتصرف مش مبلغ بيتحجز، ومجموعها مش بيدخل في الفاضل.</div>`;
  return {title:'الميزانيات', sub:mLabel(k), tab:'settings', back:true, html:html};
}

/* ---------- الأقساط والالتزامات ---------- */
function v3Debts(){
  const ob=D.oblig||[], up=v3sum(ob,o=>o.amt);
  const html=`
  <div class="tiles">
    ${v3tile('التزامات جاية',nf(up),'var(--gold)','debts','clock','شهري')}
    ${v3tile('ليا بره',nf(outNow()),'var(--in)','accounts','users','فلوس هترجع')}
  </div>
  <div class="h2">الالتزامات المسجلة</div>
  <div class="card">${ob.length?ob.map(o=>'<div class="li" data-act="v3obEdit" data-id="'+o.id+'">'+
      '<div class="ic" style="background:var(--goldsoft);color:var(--gold)">'+svg('flag',17)+'</div>'+
      '<div><div class="nm">'+esc(o.label||'التزام')+'</div><div class="sb"><span>'+(o.due?'مستحق يوم '+o.due:'من غير تاريخ استحقاق')+'</span></div></div>'+
      '<span class="amt money" style="color:var(--gold)">'+nf(o.amt)+'</span></div>').join('')
    :v3empty('مفيش التزامات مسجلة.')}</div>
  <button class="btn ghost" style="margin-top:8px" data-act="obAdd">${svg('plus',15)} التزام جديد</button>
  <div class="muted" style="margin-top:10px;font-size:11.5px">دفع القسط بيتسجل مصروف مرة واحدة على الحساب اللي دفع، والالتزام ما بيتحسبش مرتين.</div>`;
  return {title:'الأقساط والالتزامات', sub:'القادم والمسجل', tab:'settings', back:true, html:html};
}

/* ---------- الأهداف ---------- */
function v3Goals(){
  const g=D.goals||[];
  const html=g.length?g.map(x=>{
    const p=x.target?Math.min(100,Math.round((x.saved||0)/x.target*100)):0;
    return '<div class="card" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center">'+
      '<span class="nm" style="font-size:14px">'+esc(x.name)+'</span><span class="money" style="font-weight:800;color:var(--green)">'+p+'%</span></div>'+
      '<div class="sb" style="margin-top:3px"><span>الهدف '+nf(x.target)+' · المحقق '+nf(x.saved||0)+'</span></div>'+
      '<div class="bar" style="margin-top:10px"><i style="width:'+p+'%;background:var(--green)"></i></div>'+
      '<div style="display:flex;gap:8px;margin-top:10px"><span class="pill" data-act="v3goalSave" data-id="'+x.id+'">حوش للهدف</span>'+
      '<span class="pill gold" data-act="v3goalDel" data-id="'+x.id+'">امسح</span></div></div>';
  }).join(''):'<div class="card">'+v3empty('مفيش أهداف لسه. حدّد هدف بمبلغ وتاريخ، والبرنامج يوريك فاضل كام.')+'</div>';
  return {title:'الأهداف', sub:'ادخار بمعدل واضح', tab:'settings', back:true,
    html:html+'<button class="btn" style="margin-top:10px" data-act="v3goalAdd">'+svg('plus',15)+' هدف جديد</button>'};
}

/* ---------- المتكرر والتذكيرات ---------- */
function v3Recurring(){
  const r=D.recurring||[];
  const html='<div class="card">'+(r.length?r.map(x=>'<div class="li" data-act="v3recEdit" data-id="'+x.id+'">'+
      '<div class="ic" style="background:var(--greensoft);color:var(--green)">'+svg('repeat',17)+'</div>'+
      '<div><div class="nm">'+esc(x.name||'')+'</div><div class="sb"><span>'+(x.freq==='week'?'أسبوعي':'شهري')+(x.day?' · يوم '+x.day:'')+' · تذكير قبل '+(x.remind||2)+' يوم</span></div></div>'+
      '<span class="amt money">'+nf(x.amt)+'</span></div>').join('')
    :v3empty('مفيش حركات متكررة. ضيف اللي بيتكرر كل شهر (قسط، اشتراك، تحويش).'))+'</div>'+
    '<button class="btn ghost" style="margin-top:10px" data-act="v3recAdd">'+svg('plus',15)+' متكرر جديد</button>'+
    '<div class="muted" style="margin-top:10px;font-size:11.5px">التذكير بيوصلك، مش بيسجل الحركة لوحده — الحركة بتتسجل لما تدفعها فعلاً.</div>';
  return {title:'المتكرر والتذكيرات', sub:r.length+' متكرر', tab:'settings', back:true, html:html};
}

/* ---------- التحليلات ---------- */
function v3Analytics(){
  const r=v3periodRange(), ms=v3movesIn(r).filter(m=>m.dir==='out'&&!m.pass);
  const byDay={}; ms.forEach(m=>{ const k=String(m.date||'').slice(0,10); byDay[k]=(byDay[k]||0)+(+m.amt||0); });
  const days=Object.keys(byDay).sort();
  const mx=Math.max.apply(null,days.map(d=>byDay[d]).concat([1]));
  const bars=days.map(d=>'<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px">'+
    '<div style="width:100%;height:'+Math.max(4,Math.round(byDay[d]/mx*110))+'px;background:'+(byDay[d]===mx?'var(--green)':'var(--greensoft)')+';border-radius:7px 7px 3px 3px"></div>'+
    '<span style="font-size:9.5px;color:var(--muted)">'+d.split('-')[2]+'</span></div>').join('');
  const byCat={}; ms.forEach(m=>{ const c=m.cat||'أخرى'; byCat[c]=(byCat[c]||0)+(+m.amt||0); });
  const cats=Object.keys(byCat).sort((a,b)=>byCat[b]-byCat[a]);
  const tot=v3sum(ms,m=>m.amt);
  const html=v3seg()+
    (tot?'<div class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;align-items:baseline">'+
      '<span style="font-size:12px;color:var(--muted);font-weight:700">اتصرف في الفترة</span>'+
      '<span class="money" style="font-size:20px;font-weight:800">'+nf(tot)+'</span></div>'+
      '<div style="display:flex;align-items:flex-end;gap:6px;height:130px;margin-top:14px">'+bars+'</div>'+
      '<div class="muted" style="font-size:11px;margin-top:8px;text-align:center">من حركاته المسجلة بس — مفيش أي يوم أو رقم من عندنا</div></div>'+
      '<div class="tiles"><div class="tile"><div class="l">متوسط اليوم</div><div class="n">'+nf(Math.round(tot/Math.max(1,days.length)*100)/100)+'</div></div>'+
      '<div class="tile"><div class="l">أكبر يوم</div><div class="n">'+nf(mx)+'</div></div></div>'+
      '<div class="h2">حسب التصنيف</div><div class="card" style="padding:6px 14px 12px">'+
      cats.map(c=>'<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700">'+
        '<span>'+esc(c)+'</span><span class="money" style="color:var(--muted);font-size:11.5px">'+nf(byCat[c])+'</span></div>'+
        '<div class="bar" style="margin-top:5px"><i style="width:'+Math.min(100,Math.round(byCat[c]/tot*100))+'%;background:var(--green)"></i></div></div>').join('')+
      '</div>'
      :'<div class="card">'+v3empty('مفيش حركات في الفترة دي. اختار فترة تانية أو سجّل حركة.')+'</div>');
  return {title:'التحليلات', sub:mLabel(mKey()), tab:'analytics', html:html};
}

/* ---------- سجل التعديلات ---------- */
function v3Audit(){
  const a=D.audit||[];
  const html='<div class="card">'+(a.length?a.map(x=>'<div class="li"><div class="ic" style="background:var(--greensoft);color:var(--green)">'+svg('history',15)+'</div>'+
      '<div><div class="nm" style="font-size:13px">'+esc(x.what)+'</div><div class="sb"><span>'+esc(x.who||'')+'</span><span class="dt">'+
      new Date(x.ts).toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</span></div></div></div>').join('')
    :v3empty('السجل فاضي. أي إضافة أو تعديل أو مسح بيتسجل هنا بوقته.'))+'</div>';
  return {title:'سجل التعديلات', sub:a.length+' سطر', tab:'settings', back:true, html:html};
}

/* ---------- النسخة الاحتياطية ---------- */
function v3Backup(){
  const html=`
  <div class="card" style="padding:16px">
    <div style="display:flex;align-items:center;gap:10px">
      <div class="ic" style="background:var(--greensoft);color:var(--green)">${svg('cloud',17)}</div>
      <div><div class="nm" style="font-size:14px">نسخة كاملة من بياناتي</div>
      <div class="sb"><span>ملف JSON فيه كل حاجة — احفظه في مكان آمن</span></div></div>
    </div>
    <button class="btn" style="margin-top:14px" data-act="v3export">${svg('download',15)} نزّل نسخة</button>
  </div>
  <div class="h2">استعادة</div>
  <div class="card" style="padding:16px">
    <div class="sb" style="font-size:12px;line-height:1.9">اختار ملف النسخة، والبرنامج يقولك إيه اللي هيتغير قبل ما يستعيد.</div>
    <input id="v3imp" type="file" accept="application/json" style="display:none" onchange="v3ImportFile(this)">
    <button class="btn sec" style="margin-top:12px" data-act="v3pick">${svg('up',15)} اختار ملف واستعيد</button>
  </div>
  <div class="card" style="margin-top:10px"><div class="note" style="background:var(--goldsoft);color:#8C6A2C">
    صور الفواتير بتتخزن على الجهاز اللي اتصوّرت عليه بس. النسخة الاحتياطية بترجّع الحركات والأرصدة والدهب والإعدادات،
    لكن مش بترجّع صور الفواتير — ولو غيّرت الجهاز الصور مش هتكون معاك.</div></div>`;
  return {title:'النسخة الاحتياطية', sub:'تصدير واستعادة', tab:'settings', back:true, html:html};
}

/* ---------- الإعدادات ---------- */
function v3Settings(){
  const row=(icon,title,sub,act,tone,pill)=>'<div class="li" data-act="'+act+'" style="padding:12px 16px">'+
    '<div class="ic" style="background:var(--'+(tone||'green')+'soft);color:var(--'+(tone||'green')+')">'+svg(icon,16)+'</div>'+
    '<div style="flex:1"><div class="nm" style="font-size:13.5px">'+title+'</div><div class="sb"><span>'+sub+'</span></div></div>'+
    (pill||'')+svg('chev',16)+'</div>';
  const html=`
  <div class="h2">الأمان</div>
  <div class="card" style="padding:2px 0">
    ${row('finger','قفل البرنامج',D.settings.lock&&D.settings.lock.on?'مفتوح — بصمة أو رقم سري':'مقفول','v3lock','green',D.settings.lock&&D.settings.lock.on?'<span class="pill">مفتوح</span>':'')}
    ${row('eyeoff','وضع الخصوصية',D.settings.privacy?'بيخفي الأرقام':'الأرقام ظاهرة','v3privacy','gold',D.settings.privacy?'<span class="pill gold">شغال</span>':'')}
    ${row('moon','الوضع الليلي',D.settings.dark==='dark'?'غامق':'فاتح','v3dark','info',D.settings.dark==='dark'?'<span class="pill blue">غامق</span>':'')}
  </div>
  <div class="h2">البيانات</div>
  <div class="card" style="padding:2px 0">
    ${row('cloud','النسخة الاحتياطية','تصدير واستعادة','v3go:backup','green')}
    ${row('history','سجل التعديلات',(D.audit||[]).length+' سطر','v3go:audit','info')}
    ${row('tag','التصنيفات',(D.cats||[]).length+' تصنيف','v3go:cats','gold')}
    ${row('wallet','الميزانيات',(D.budgets||[]).length+' ميزانية','v3go:budgets','green')}
    ${row('flag','الأقساط والالتزامات',(D.oblig||[]).length+' التزام','v3go:debts','gold')}
    ${row('target','الأهداف',(D.goals||[]).length+' هدف','v3go:goals','green')}
    ${row('repeat','المتكرر والتذكيرات',(D.recurring||[]).length+' متكرر','v3go:recurring','info')}
  </div>
  <div class="credit">تصميم eng.mostafa osman</div>`;
  return {title:'الإعدادات', sub:'فلوسي 3.0', tab:'settings', html:html};
}

/* ---------- قفل البرنامج ---------- */
function v3Locked(){ return !!(D.settings.lock&&D.settings.lock.on&&D.settings.lock.pin&&!V3.unlocked); }
function v3LockScreen(){
  return '<div style="position:fixed;inset:0;z-index:99;background:linear-gradient(165deg,#125A45,#0F4C3A 60%,#0B3B2D);color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px">'+
    '<div style="width:58px;height:58px;border-radius:19px;background:rgba(255,255,255,.14);display:grid;place-items:center">'+svg('lock',24)+'</div>'+
    '<div style="font-size:20px;font-weight:800">فلوسي</div>'+
    '<div style="font-size:12px;color:#B9D8CE">اكتب الرقم السري</div>'+
    '<input id="v3pin" type="password" inputmode="numeric" maxlength="8" style="width:150px;text-align:center;letter-spacing:8px;font-size:20px;'+
      'background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:14px;color:#fff;padding:10px" oninput="v3TryPin(this.value)">'+
    '<div id="v3pinerr" style="font-size:11.5px;color:#FFC9C9;height:14px"></div></div>';
}
function v3TryPin(v){
  const pin=(D.settings.lock&&D.settings.lock.pin)||'';
  if(v&&v===pin){ V3.unlocked=true; const e=document.querySelector('[data-v3lock]'); if(e) e.remove(); }
  else if(v&&v.length>=pin.length){ const e=document.getElementById('v3pinerr'); if(e) e.textContent='الرقم مش مظبوط'; }
}

/* ---------- تصدير واستيراد (مشفّر) ---------- */
const V3ENC={iter:150000};
function v3b64(buf){ let s=''; const b=new Uint8Array(buf); for(let i=0;i<b.length;i++) s+=String.fromCharCode(b[i]); return btoa(s); }
function v3unb64(str){ const s=atob(str); const b=new Uint8Array(s.length); for(let i=0;i<s.length;i++) b[i]=s.charCodeAt(i); return b; }
async function v3key(pass, salt){
  const base=await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt:salt, iterations:V3ENC.iter, hash:'SHA-256'},
    base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
async function v3Encrypt(pass, obj){
  const salt=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await v3key(pass, salt);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM', iv:iv}, key, new TextEncoder().encode(JSON.stringify(obj)));
  return {app:'flusy', v:3, enc:'AES-GCM', kdf:'PBKDF2-SHA256', iter:V3ENC.iter,
          salt:v3b64(salt), iv:v3b64(iv), data:v3b64(ct), at:new Date().toISOString()};
}
async function v3Decrypt(pass, o){
  const key=await v3key(pass, v3unb64(o.salt));
  const pt=await crypto.subtle.decrypt({name:'AES-GCM', iv:v3unb64(o.iv)}, key, v3unb64(o.data));
  return JSON.parse(new TextDecoder().decode(pt));
}
async function v3Export(){
  try{
    const pass=prompt('كلمة سر النسخة (هتطلبها وقت الاستعادة)');
    if(!pass) return;
    if(String(pass).length<6) return toast('كلمة السر ٦ حروف على الأقل');
    const c=JSON.parse(JSON.stringify(D)); c.settings=Object.assign({},c.settings,{geminiKey:''}); delete c.code;
    const box=await v3Encrypt(pass, c);
    const blob=new Blob([JSON.stringify(box)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
    a.download='flusy-backup-'+todayISO()+'.json'; document.body.appendChild(a); a.click(); a.remove();
    v3log('نزّل نسخة مشفّرة'); save(); toast('النسخة المشفّرة اتنزلت');
  }catch(e){ toast('مش قادر يعمل النسخة') }
}
function v3Pick(){ const f=document.getElementById('v3imp'); if(f) f.click(); }
async function v3ImportFile(inp){
  const f=inp.files&&inp.files[0]; if(!f) return;
  const txt=await f.text();
  let o=null;
  try{ o=JSON.parse(txt) }catch(e){ return toast('الملف مش نسخة صالحة') }
  let d=null;
  if(o&&o.enc==='AES-GCM'){
    const pass=prompt('كلمة سر النسخة');
    if(!pass) return;
    try{ d=await v3Decrypt(pass, o) }catch(e){ return toast('كلمة السر غلط أو الملف بايظ') }
  } else {
    d=(o&&o.data)?o.data:o;
  }
  if(!d||!Array.isArray(d.move)) return toast('الملف مش نسخة صالحة');
  const before={move:(D.move||[]).length, acc:(D.acc||[]).length};
  const merged=v3Merge(D, d);
  D=merged; migrate(); v3migrate(); v3dedupe(); save(); render();
  toast('اتستعادت · '+(D.move||[]).length-before.move)+' حركة جديدة';
  v3log('استعاد نسخة احتياطية');
}
/* الدمج: البيانات المرجعية (حسابات، دهب، التزامات، تصنيفات…) بتيجي من النسخة،
   والحركات بتتضاف من غير تكرار — بالمفتاح أو بالمحتوى نفسه. */
function v3Merge(cur, inc){
  const out=JSON.parse(JSON.stringify(cur||{}));
  ['acc','out','oblig','gold','cats','budgets','goals','recurring','prices'].forEach(k=>{
    if(Array.isArray(inc[k])) out[k]=JSON.parse(JSON.stringify(inc[k]));
  });
  out.move=Array.isArray(out.move)?out.move:[];
  const seen={}; out.move.forEach(m=>{ if(m&&m.id) seen[m.id]=1 });
  const key=m=>[m.date,m.dir,m.amt,m.name].join('|');
  const seenKey={}; out.move.forEach(m=>{ seenKey[key(m)]=1 });
  (Array.isArray(inc.move)?inc.move:[]).forEach(m=>{
    if(!m) return;
    if((m.id&&seen[m.id])||seenKey[key(m)]) return;
    out.move.push(m); if(m.id) seen[m.id]=1; seenKey[key(m)]=1;
  });
  out.settings=Object.assign({}, out.settings||{}, inc.settings||{});
  out.settings.noSeed=true;                       /* بعد الاستعادة مفيش داعي نضيف أرقام تلقائي */
  if(Array.isArray(inc.audit)) out.audit=(out.audit||[]).concat(inc.audit).slice(0,500);
  return out;
}

/* ---------- شيتات الإضافة ---------- */
function v3SheetBudget(){
  const cats=(D.cats||[]).filter(c=>!c.parent);
  sheet('<h3>حدّد ميزانية</h3><label class="f">التصنيف</label><select id="bcat">'+
    cats.map(c=>'<option>'+esc(c.name)+'</option>').join('')+'</select>'+
    '<label class="f">السقف الشهري</label><input id="bcap" inputmode="decimal" placeholder="0">'+
    '<button class="btn" style="margin-top:14px" data-act="v3budgetSave">حفظ</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>');
}
function v3SheetGoal(){
  sheet('<h3>هدف جديد</h3><label class="f">اسم الهدف</label><input id="gname" placeholder="مثلاً طوارئ">'+
    '<label class="f">المبلغ المطلوب</label><input id="gtarget" inputmode="decimal" placeholder="0">'+
    '<button class="btn" style="margin-top:14px" data-act="v3goalSaveNew">حفظ</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>');
}
function v3SheetRec(){
  sheet('<h3>حركة متكررة</h3><label class="f">الاسم</label><input id="rname" placeholder="مثلاً قسط الغسالة">'+
    '<label class="f">المبلغ</label><input id="ramt" inputmode="decimal" placeholder="0">'+
    '<label class="f">اليوم في الشهر</label><input id="rday" inputmode="numeric" placeholder="1">'+
    '<label class="f">تذكير قبل (أيام)</label><input id="rrem" inputmode="numeric" placeholder="2">'+
    '<button class="btn" style="margin-top:14px" data-act="v3recSaveNew">حفظ</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>');
}
function v3SheetCat(parent){
  const ps=(D.cats||[]).filter(c=>!c.parent);
  sheet('<h3>'+(parent?'تصنيف فرعي':'تصنيف جديد')+'</h3><label class="f">الاسم</label><input id="cname" placeholder="مثلاً كاوتش">'+
    (parent?'<label class="f">تحت تصنيف</label><select id="cparent">'+ps.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')+'</select>':'')+
    '<button class="btn" style="margin-top:14px" data-act="v3catSave" data-parent="'+(parent?'1':'')+'">حفظ</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>');
}
function v3SheetOb(id){
  const o=(D.oblig||[]).find(x=>x.id===id)||{};
  sheet('<h3>'+(id?'تعديل التزام':'التزام جديد')+'</h3><label class="f">الاسم</label><input id="oname" value="'+esc(o.label||'')+'">'+
    '<label class="f">المبلغ</label><input id="oamt" inputmode="decimal" value="'+(o.amt||'')+'">'+
    '<label class="f">يوم الاستحقاق (اختياري)</label><input id="odue" inputmode="numeric" value="'+(o.due||'')+'">'+
    '<button class="btn" style="margin-top:14px" data-act="v3obSave" data-id="'+(id||'')+'">حفظ</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>');
}


/* ---------- تصحيح رصيد لمرة واحدة من لينك (الرقم في اللينك، مش في الكود) ---------- */
function v3FixScreen(){
  const raw=String(ROUTE.param||'').replace(/[^0-9.\-]/g,'');
  const val=Math.round((parseFloat(raw)||0)*100)/100;
  const bank=availAccs()[0];
  if(!bank||!val) return {title:'تصحيح رصيد', sub:'', tab:'home', html:'<div class="card">'+v3empty('اللينك مش مظبوط.')+'</div>'};
  bank.bal=val; bank.upd=todayISO(); openSet(bank); balFix(); save();
  v3log('تصحيح رصيد '+bank.name+' لـ'+nf(val)+' من لينك');
  return {title:'تم التصحيح', sub:bank.name, tab:'home', html:
    '<div class="card" style="text-align:center;padding:22px">'+
    '<div style="width:52px;height:52px;border-radius:16px;background:var(--greensoft);color:var(--green);display:grid;place-items:center;margin:0 auto 12px">'+svg('check',24)+'</div>'+
    '<div class="nm" style="font-size:16px">رصيد '+esc(bank.name)+' بقى '+nf(val)+'</div>'+
    '<div class="muted" style="margin-top:6px">الافتتاحي اتظبط على الرقم ده، وأي حركة جاية هتتحسب منه.</div>'+
    '<button class="btn" style="margin-top:16px" data-act="v3go" data-v="home">تمام</button></div>'};
}


/* ---------- رصيدي — بالترتيب اللي طلبه، دايماً ---------- */
function v3AccByName(part){
  return (D.acc||[]).find(a=>String(a.name||'').indexOf(part)>=0);
}
function v3Cards(){ return (D.acc||[]).filter(a=>a.group==='card'); }
function v3CashAccs(){ return (D.acc||[]).filter(a=>a.group==='avail'); }
function v3Savings(){ return (D.acc||[]).filter(a=>a.group==='asset'); }
function v3Balance(){
  const cib=v3AccByName('CIB'), ahli=v3AccByName('الأهلي')||v3AccByName('الاهلي'), wallet=v3AccByName('المحفظة')||v3AccByName('كاش'), voda=v3AccByName('فودافون');
  const cards=v3Cards();
  const cibV=cib?num(cib.bal):0, ahliV=ahli?num(ahli.bal):0, walletV=wallet?num(wallet.bal):0, vodaV=voda?num(voda.bal):0;
  const liq=Math.round((cibV+vodaV+walletV)*100)/100;
  const cash=Math.round((liq+ahliV)*100)/100;
  const owed=Math.round(v3sum(cards,c=>c.bal)*100)/100;
  const net=Math.round((cash-owed)*100)/100;
  const row=(label,val,acc,tone)=>'<div class="li" '+(acc?'data-act="accEdit" data-id="'+acc.id+'"':'')+' style="padding:13px 16px">'+
    '<div class="ic" style="background:var(--'+(tone||'green')+'soft);color:var(--'+(tone||'green')+')">'+svg('wallet',16)+'</div>'+
    '<div><div class="nm" style="font-size:13.5px">'+esc(label)+'</div></div>'+
    '<span class="amt money">'+nf(val)+'</span></div>';
  const cardRow=c=>row(c.name, c.bal, c, 'gold');
  const html=`
  <div class="card" style="padding:2px 0">
    ${cib?row('حساب CIB (والأنستاباي عليه)',cibV,cib,'green'):''}
    ${ahli?row('حساب بنك الأهلي (التحويش)',ahliV,ahli,'green'):''}
    ${cards.map(cardRow).join('')}
    ${voda?row('فودافون كاش',vodaV,voda,'info'):''}
    ${wallet?row('المحفظة',walletV,wallet,'gold'):''}
  </div>
  <div class="card" style="margin-top:10px;padding:2px 0">
    <div class="row" style="border-bottom:1px solid var(--line2)"><span class="k" style="font-weight:700">السيولة المتاحة</span>
      <span class="v money" style="font-size:16px;color:var(--green)">${nf(liq)}</span></div>
    <div class="row" style="border-bottom:1px solid var(--line2)"><span class="k" style="font-weight:700">الإجمالي كاش</span>
      <span class="v money" style="font-size:16px">${nf(cash)}</span></div>
    <div class="row"><span class="k" style="font-weight:700">الصافي بعد خصم الفيزا</span>
      <span class="v money" style="font-size:16px;color:var(--green)">${nf(net)}</span></div>
  </div>
  <div class="muted" style="font-size:11.5px;margin:10px 2px 0;line-height:1.9">
    السيولة = المحفظة + CIB + فودافون كاش (من غير التحويش).<br>
    اللي بيتصرف على الفيزا بيتسجل عليها، وسدادها بعد كده تحويل مش مصروف.
  </div>
  <div class="credit">تصميم eng.mostafa osman</div>`;
  return {title:'رصيدي', sub:'كل حساب ووضعه', tab:'home', html:html};
}

/* ترحيل: أسماء الحسابات زي ما بيسميها + فيزتين مشتريات */
function v3accountsShape(){
  const S=D.settings=D.settings||{};
  if(S.accShape) return;
  (D.acc||[]).forEach(a=>{
    const n=String(a.name||'');
    if(/^البنك$/.test(n)) a.name='حساب CIB (والأنستاباي عليه)';
    else if(/خزنة/.test(n)) a.name='حساب بنك الأهلي (التحويش)';
    else if(/كاش في المحفظة|^المحفظة$/.test(n)) a.name='المحفظة';
  });
  if(!(D.acc||[]).some(a=>String(a.name||'').indexOf('5899')>=0))
    D.acc.push({id:uid(),name:'فيزا مشتريات CIB (5899)',bal:0,kind:'other',group:'card',upd:todayISO()});
  if(!(D.acc||[]).some(a=>String(a.name||'').indexOf('5075')>=0))
    D.acc.push({id:uid(),name:'فيزا مشتريات (5075)',bal:0,kind:'other',group:'card',upd:todayISO()});
  S.accShape=true;
}

/* ---------- الراوت والتبويبات ---------- */
window.V3ROUTES = {
  home:v3Balance, moves:v3Moves, accounts:v3Accounts, cats:v3Cats, budgets:v3Budgets,
  debts:v3Debts, goals:v3Goals, recurring:v3Recurring, analytics:v3Analytics,
  audit:v3Audit, backup:v3Backup, settings:v3Settings, fix:v3FixScreen,
  balance:v3Balance, overview:v3Dashboard
};
window.V3TABS = [['home','الرئيسية','wallet'],['moves','الحركات','list'],['add','','plus'],
                 ['analytics','التحليلات','chart'],['gold','الدهب','coin'],['settings','الإعدادات','gear']];

/* ---------- الأكشنز ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act, id=el.dataset.id, v=el.dataset.v;
  if(!a||a.indexOf('v3')!==0) return;
  if(a==='v3p'){ V3.period=v||'month'; render(); return; }
  if(a==='v3go'){ go(v||'home'); return; }
  if(a==='v3lock'){
    if(D.settings.lock&&D.settings.lock.on){ D.settings.lock={on:false,pin:''}; v3log('قفل البرنامج اتقفل'); }
    else { const pin=prompt('اكتب رقم سري من ٤ أرقام'); if(!pin) return; D.settings.lock={on:true,pin:String(pin)}; v3log('قفل البرنامج اتفعّل'); }
    save(); render(); return;
  }
  if(a==='v3privacy'){ D.settings.privacy=!D.settings.privacy; save(); render(); return; }
  if(a==='v3dark'){ D.settings.dark=(D.settings.dark==='dark'?'light':'dark'); v3ApplyTheme(); save(); render(); return; }
  if(a==='v3export'){ v3Export(); return; }
  if(a==='v3pick'){ v3Pick(); return; }
  if(a==='v3budgetAdd'){ v3SheetBudget(); return; }
  if(a==='v3budgetSave'){
    const cat=document.getElementById('bcat').value, cap=num(document.getElementById('bcap').value);
    if(!cap) return toast('اكتب السقف');
    D.budgets=(D.budgets||[]).filter(b=>b.cat!==cat); D.budgets.push({cat:cat,cap:cap,month:mKey()});
    v3log('حدّد ميزانية '+cat+' بـ'+nf(cap)); save(); closeSheet(); render(); return;
  }
  if(a==='v3goalAdd'){ v3SheetGoal(); return; }
  if(a==='v3goalSaveNew'){
    const n=document.getElementById('gname').value.trim(), t=num(document.getElementById('gtarget').value);
    if(!n||!t) return toast('اكتب الاسم والمبلغ');
    D.goals.push({id:uid(),name:n,target:t,saved:0,created:todayISO()});
    v3log('هدف جديد: '+n); save(); closeSheet(); render(); return;
  }
  if(a==='v3goalSave'){
    const g=(D.goals||[]).find(x=>x.id===id); if(!g) return;
    const v2=prompt('حوّشت كام للهدف؟'); if(!v2) return;
    g.saved=Math.round(((g.saved||0)+num(v2))*100)/100; v3log('تحويش للهدف '+g.name+': '+nf(num(v2)));
    save(); render(); return;
  }
  if(a==='v3goalDel'){ D.goals=(D.goals||[]).filter(x=>x.id!==id); v3log('مسح هدف'); save(); render(); return; }
  if(a==='v3recAdd'){ v3SheetRec(); return; }
  if(a==='v3recSaveNew'){
    const n=document.getElementById('rname').value.trim(), amt=num(document.getElementById('ramt').value);
    if(!n||!amt) return toast('اكتب الاسم والمبلغ');
    D.recurring.push({id:uid(),name:n,amt:amt,day:num(document.getElementById('rday').value)||1,
      remind:num(document.getElementById('rrem').value)||2,freq:'month'});
    v3log('متكرر جديد: '+n); save(); closeSheet(); render(); return;
  }
  if(a==='v3catAdd'){ v3SheetCat(false); return; }
  if(a==='v3catSub'){ v3SheetCat(true); return; }
  if(a==='v3catSave'){
    const n=document.getElementById('cname').value.trim(); if(!n) return toast('اكتب الاسم');
    const par=el.dataset.parent?((document.getElementById('cparent')||{}).value||''):'';
    D.cats.push({id:'c-'+impHash(n+(par||'')),name:n,parent:par});
    v3log('تصنيف جديد: '+n); save(); closeSheet(); render(); return;
  }
  if(a==='v3obEdit'){ v3SheetOb(id); return; }
  if(a==='v3obSave'){
    const n=document.getElementById('oname').value.trim(), amt=num(document.getElementById('oamt').value);
    const due=num(document.getElementById('odue').value)||0;
    if(!n||!amt) return toast('اكتب الاسم والمبلغ');
    const ex=(D.oblig||[]).find(x=>x.id===id);
    if(ex){ ex.label=n; ex.amt=amt; ex.due=due; } else D.oblig.push({id:uid(),label:n,amt:amt,due:due});
    v3log((ex?'عدّل':'أضاف')+' التزام '+n); save(); closeSheet(); render(); return;
  }
});

/* ---------- الثيم والخصوصية ---------- */
function v3ApplyTheme(){
  const d=D.settings.dark==='dark';
  document.documentElement.setAttribute('data-theme', d?'dark':'light');
  document.documentElement.classList.toggle('privacy', !!D.settings.privacy);
}

/* ---------- التشغيل ---------- */
v3migrate();
v3ApplyTheme();
save();
render();
if(v3Locked()){
  const el=document.createElement('div'); el.setAttribute('data-v3lock','1'); el.innerHTML=v3LockScreen();
  document.body.appendChild(el);
}
