/* مصاريف البيت — تطبيق مصاريف البيت المشترك */
'use strict';
const LSKEY='beit.v1';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));

/* ---------- icons ---------- */
const I={
home:'<path d="M4 10.8 12 4l8 6.8V20a1 1 0 0 1-1 1h-4.6v-6H9.6v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
list:'<rect x="4" y="3.5" width="16" height="17" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 9h8M8 13h8M8 17h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
wallet:'<path d="M3.5 8.4A2.9 2.9 0 0 1 6.4 5.5h11.2a2.9 2.9 0 0 1 2.9 2.9v8.2a2.9 2.9 0 0 1-2.9 2.9H6.4a2.9 2.9 0 0 1-2.9-2.9z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="16.1" cy="12" r="1.5" fill="currentColor"/>',
coin:'<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
gear:'<path d="M4 7.5h7.2M17.2 7.5H20M4 16.5h2.6M11.6 16.5H20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="14.4" cy="7.5" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="8.8" cy="16.5" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/>',
back:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 3.2v3.4M16 3.2v3.4M3.5 10h17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
food:'<path d="M4 11.2h16a8 8 0 0 1-16 0z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.2 7.6c0-1.5 1.5-1.5 1.5-3M14 7.6c0-1.5 1.5-1.5 1.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
fuel:'<path d="M12 3.5c3.2 4.3 5.4 6.9 5.4 9.4a5.4 5.4 0 0 1-10.8 0c0-2.5 2.2-5.1 5.4-9.4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
wrench:'<path d="M14.9 3.7a4.7 4.7 0 0 0-6.2 6l-5 5a1.7 1.7 0 0 0 0 2.4l3.2 3.2a1.7 1.7 0 0 0 2.4 0l5-5a4.7 4.7 0 0 0 6-6.2l-3 3-2.9-.6-.6-2.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
doc:'<path d="M6 4.7A1.7 1.7 0 0 1 7.7 3h5.9L19 8.4v10.9A1.7 1.7 0 0 1 17.3 21H7.7A1.7 1.7 0 0 1 6 19.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M13.2 3.4V8.6h5.2M9.3 13h5.4M9.3 16.6h3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
dots:'<circle cx="6" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="18" cy="12" r="1.7" fill="currentColor"/>',
user:'<circle cx="12" cy="8.4" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.9 20.2c.6-3.7 3.6-5.7 7.1-5.7s6.5 2 7.1 5.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
trend:'<path d="M4 16.5l5-5 3.5 3.5L20 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7.5h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
card:'<rect x="3" y="5.5" width="18" height="13" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 10.2h18" stroke="currentColor" stroke-width="1.7"/>',
mic:'<rect x="9.2" y="3" width="5.6" height="10.2" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
spark:'<path d="M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18.6" cy="17.6" r="1.6" fill="currentColor"/>',
transfer:'<path d="M4 8.6h13l-3-3M20 15.4H7l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
shield:'<path d="M12 3.2l7 2.6v5.6c0 4.3-2.9 7.4-7 8.9-4.1-1.5-7-4.6-7-8.9V5.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
trash:'<path d="M5 7h14M9.5 7V5.2h5V7M6.6 7l.8 12.2A1.6 1.6 0 0 0 9 20.8h6a1.6 1.6 0 0 0 1.6-1.6L17.4 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
chart:'<path d="M5 20v-7M12 20V5M19 20v-9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
clock:'<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.6V12l3 1.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
chat:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
};
const svg=(n,s=20)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24">'+I[n]+'</svg>';

/* ---------- helpers ---------- */
const todayISO=()=>{const d=new Date();return d.toISOString().slice(0,10)};
const mKey=(iso)=> (iso||todayISO()).slice(0,7);
const AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function mLabel(k){const [y,m]=k.split('-');return AR[+m-1]+' '+y}
function dLabel(iso){if(!iso)return '';const [y,m,d]=iso.split('-');return (+d)+' '+AR[+m-1]+' '+y}
const nf=n=>Math.round(n||0).toLocaleString('en-US');
const money=(n,cur='ج.م')=>'<span class="money">'+nf(n)+'</span> <span style="font-size:.72em;color:var(--muted)">'+cur+'</span>';
const uid=()=>Math.random().toString(36).slice(2,10);
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function arDigits(s){return String(s).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))}
function num(v){const x=parseFloat(arDigits(String(v)).replace(/[^\d.]/g,''));return isNaN(x)?0:x}

/* ---------- store ---------- */
let D=null, me=null;
function blank(){
  return {v:1, del:[], users:[], invites:[], settings:{geminiKey:'', goldPrice21:4850},
    cats:['أكل','بنزين','صيانة','فواتير','أخرى'], months:{}, gold:[], inv:[], cards:[], tx:[]};
}
function load(){
  try{const raw=localStorage.getItem(LSKEY); D=raw?JSON.parse(raw):blank();}catch(e){D=blank();}
  if(!D||!D.users) D=blank();
  const sid=sessionStorage.getItem('beit.session');
  me=D.users.find(u=>u.id===sid)||null;
}
function save(){ try{localStorage.setItem(LSKEY,JSON.stringify(D));}catch(e){toast('مش قادر يحفظ')} if(D.code&&typeof schedulePush==='function') schedulePush(); }
function month(k){ k=k||mKey();
  if(!D.months[k]) D.months[k]={pot:16000,shares:{},incomes:[
    {id:uid(),label:'المصنع',amt:6000,variable:false},
    {id:uid(),label:'الشركة',amt:28000,variable:false},
    {id:uid(),label:'شغل بره البيت',amt:2000,variable:true}],
    fixed:[{id:uid(),label:'لله',amt:1500}], expenses:[], savings:[], buys:[], transfers:[]};
  const m=D.months[k];
  ['incomes','fixed','expenses','savings','buys','transfers'].forEach(f=>{if(!Array.isArray(m[f]))m[f]=[]});
  if(!m.shares) m.shares={};
  return m;
}
function userName(id){const u=D.users.find(x=>x.id===id);return u?u.name:'—'}
function isAdmin(){return !!(me&&me.admin)}
function can(screen){ // none | view | edit
  if(!me) return 'none';
  if(me.admin) return 'edit';
  const p=(me.perms||{})[screen];
  return p||'none';
}
const SCREENS=[['home','الرئيسية'],['expenses','مصاريف البيت'],['savings','التحويش'],['vault','الخزنة'],['cards','الفيزا والتقسيط'],['reports','التقارير'],['balance','رصيدي'],['settings','الإعدادات']];
function totals(k){
  const m=month(k);
  const spent=m.expenses.reduce((a,e)=>a+num(e.amt),0);
  const pot=num(m.pot);
  const income=m.incomes.reduce((a,i)=>a+num(i.amt),0);
  const fixed=m.fixed.reduce((a,f)=>a+num(f.amt),0);
  const inst=dueThisMonth(k);
  const saved=m.savings.reduce((a,s)=>a+num(s.amt),0);
  const bought=m.buys.reduce((a,b)=>a+num(b.amt),0);
  const moved=m.transfers.reduce((a,t)=>a+num(t.amt),0);
  const allSaved=Object.keys(D.months).reduce((a,key)=>a+D.months[key].savings.reduce((x,s)=>x+num(s.amt),0),0);
  const allBought=Object.keys(D.months).reduce((a,key)=>a+D.months[key].buys.reduce((x,s)=>x+num(s.amt),0),0);
  const allMoved=Object.keys(D.months).reduce((a,key)=>a+D.months[key].transfers.reduce((x,t)=>x+num(t.amt),0),0);
  return {pot,spent,left:pot-spent,income,fixed,inst,saved,bought,moved,
    savingsBalance:allSaved-allBought-allMoved, savedThisMonth:saved,
    goldPaid:D.gold.reduce((a,g)=>a+g.grams*g.price,0),
    goldValue:D.gold.reduce((a,g)=>a+g.grams*(num(D.settings.goldPrice21)*g.karat/21),0),
    goldGrams:D.gold.reduce((a,g)=>a+g.grams,0),
    invPaid:D.inv.reduce((a,i)=>a+num(i.paid),0),
    invValue:D.inv.reduce((a,i)=>a+num(i.current),0),
    cardUsed:id=>D.tx.filter(t=>t.cardId===id&&!t.paid).reduce((a,t)=>a+num(t.amt),0)};
}
function dueThisMonth(k){ k=k||mKey();
  let s=0;
  D.tx.forEach(t=>{
    if(t.paid) return;
    if(t.kind==='install'){
      const left=num(t.months)-num(t.paidCount||0);
      if(left>0) s+=num(t.monthly);
    } else if(mKey(t.due)===k) s+=num(t.amt);
  });
  return s;
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200); }

/* ---------- router ---------- */
let ROUTE={name:'home',param:null};
function parseHash(){
  const h=(location.hash||'#/home').replace(/^#\/?/,'');
  const qi=h.indexOf('?');
  const path=qi<0?h:h.slice(0,qi);
  const q=qi<0?'':h.slice(qi+1);
  const [name,param]=path.split('/');
  ROUTE={name:name||'home',param:param||null,q:q};
}
function go(r){ location.hash='#/'+r; }
const SCREEN_OF={home:'home',expenses:'expenses',add:'expenses',smart:'expenses',savings:'savings',transfer:'savings',
  vault:'vault',gold:'vault',goldadd:'vault',invest:'vault',investadd:'vault',cards:'cards',card:'cards',
  installments:'cards',reports:'reports',settings:'settings',people:'settings',perm:'settings',balance:'balance',import:'balance'};
const NEEDS_EDIT=['add','smart','transfer','goldadd','investadd','people','perm'];
function blocked(){
  const sc=SCREEN_OF[ROUTE.name]||'home';
  if(can(sc)==='none') return true;
  if(NEEDS_EDIT.includes(ROUTE.name)&&can(sc)!=='edit') return true;
  return false;
}
function render(){
  parseHash();
  if(!me){ renderAuth(); return; }
  if(blocked()){
    paint({title:'مش مسموح',tab:'home',back:true,html:'<div class="card pad" style="text-align:center;padding:26px 18px"><div style="font-size:15px;font-weight:700">الشاشة دي مش متاحة لحسابك</div><div class="muted" style="margin-top:8px">المدير هو اللي بيحدد كل حساب يشوف إيه. لو محتاجها كلمه.</div><button class="btn sec" style="margin-top:16px" data-act="go" data-to="home">رجوع للرئيسية</button></div>'});
    return;
  }
  const map={home:sHome,vault:sVault,expenses:sExpenses,add:sAdd,smart:sSmart,savings:sSavings,transfer:sTransfer,
    gold:sGold,goldadd:sGoldAdd,invest:sInvest,investadd:sInvestAdd,cards:sCards,card:sCard,
    installments:sInstallments,reports:sReports,settings:sSettings,people:sPeople,perm:sPerm,balance:sBalance,import:sImport};
  const fn=map[ROUTE.name]||sHome;
  const v=fn()||{};
  paint(v);
  window.scrollTo(0,0);
}
function paint(v){
  const tab=(v.tab===undefined)?'home':v.tab;
  const head=$('#top');
  head.innerHTML=(v.back?'<div class="ibtn" data-act="back">'+svg('back',18)+'</div>':'')+
    '<div style="flex:1"><div class="ttl">'+esc(v.title||'')+'</div>'+(v.sub?'<div class="sub">'+esc(v.sub)+'</div>':'')+'</div>'+
    '<span id="syncdot" data-s="'+SYNC.state+'" style="font-size:10px;color:var(--muted)"></span>'+(v.action||'');
  $('#main').className=(v.notab?'notab':'');
  $('#main').innerHTML=v.html||'';
  renderTabs(v.notab?null:tab);
}
function renderTabs(active){
  const t=$('#tabbar');
  if(active===null){ t.style.display='none'; t.innerHTML=''; return; }
  t.style.display='flex';
  const items=[['home','الرئيسية','home'],['expenses','المصاريف','list'],['add','','plus'],['savings','التحويش','wallet'],['vault','الخزنة','coin']];
  t.innerHTML=items.map(([r,lb,ic])=>{
    if(ic==='plus') return '<a href="#/add"><div class="plus">'+svg('plus',22)+'</div></a>';
    if(can(r)==='none') return '';
    const on=(active===r||(r==='vault'&&['vault','gold','invest'].includes(active)))?' on':'';
    return '<a href="#/'+r+'" class="'+(on?'on':'')+'">'+svg(ic,21)+lb+'</a>';
  }).join('');
}
/* ---------- auth ---------- */
let loginPin='', loginUser=null;
function renderAuth(){
  const first=D.users.length===0;
  $('#tabbar').style.display='none';
  if(first){
    $('#top').innerHTML='';
    $('#main').className='notab';
    $('#main').innerHTML=`<div class="login">
      <div class="mark">${svg('home',30)}</div>
      <h1>أهلاً بيك</h1>
      <p class="s">دي أول مرة تفتح البرنامج</p>
      <label class="f">اسمك</label>
      <input id="nm" placeholder="اكتب اسمك هنا" autocomplete="off">
      <label class="f">الرقم السري (4 أرقام)</label>
      <input id="pn" inputmode="numeric" maxlength="4" type="password" placeholder="••••">
      <div class="card pad" style="margin-top:18px;background:#F4FAF7;border-color:#D9E7E0">
        <div style="font-size:12px;font-weight:700;color:var(--green);display:flex;gap:6px;align-items:center">${svg('shield',15)}انت المدير</div>
        <div class="muted" style="margin-top:6px">الحساب اللي بتعمله دلوقتي هو حساب المدير: تقدر تدعو أي حد من جوه البرنامج، وتحدد لكل واحد يشوف إيه ويضيف ويعدّل إيه.</div>
      </div>
      <div style="flex:1"></div>
      <button class="btn" data-act="setup" style="margin-bottom:12px">يلا نبدأ</button>
      <div style="border-top:1px solid var(--line);padding-top:12px;margin-bottom:10px">
        <div style="font-size:12px;color:var(--ink2);margin-bottom:6px">عندك رابط دعوة من حد؟ الصقه هنا بدل ما تبدأ من الأول</div>
        <input id="ilink" placeholder="الصق رابط الدعوة هنا" style="direction:ltr;text-align:left;font-size:13px">
        <button class="btn sec" style="margin-top:8px;height:44px;font-size:13px" data-act="useLink">دخول بالرابط</button>
      </div>
    </div>`;
    return;
  }
  $('#top').innerHTML='';
  $('#main').className='notab';
  const u=loginUser||D.users[0];
  $('#main').innerHTML=`<div class="login">
    <div class="mark">${svg('home',28)}</div>
    <h1 style="font-size:20px">مصاريف البيت</h1>
    <p class="s">شغال على أندرويد وآيفون</p>
    <div style="font-size:13px;color:var(--ink2);margin-top:18px">مين اللي بيدخل؟</div>
    <div class="grid2" style="margin-top:10px">
      ${D.users.map(x=>`<div class="usr ${x.id===u.id?'on':''}" data-act="pick" data-id="${x.id}">
        <div class="av" style="background:${x.admin?'#2E7D68':'#C09A54'}">${svg('user',22)}</div>
        <div class="nm">${esc(x.name)}</div><div class="rl">${x.admin?'المدير':'عضو'}</div></div>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink2);margin:18px 2px 0">
      <span>الرقم السري</span><span style="color:var(--green);font-weight:600" data-act="forgot">نسيته؟</span></div>
    <div class="dots">${[0,1,2,3].map(i=>`<i class="${i<loginPin.length?'f':''}"></i>`).join('')}</div>
    <div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<div class="key" data-act="kp" data-n="${n}">${n}</div>`).join('')}
      <div class="key g"></div><div class="key" data-act="kp" data-n="0">0</div>
      <div class="key g" data-act="kdel">${svg('x',18)}</div></div>
    <button class="btn" style="margin-top:16px" data-act="login">دخول</button>
    <div style="flex:1"></div>
    <div class="muted" style="text-align:center;padding-bottom:6px">تصميم Mostafa Osman</div>
  </div>`;
}
function doSetup(){
  const nm=$('#nm').value.trim(), pn=$('#pn').value.trim();
  if(!nm) return toast('اكتب اسمك الأول');
  if(!/^\d{4}$/.test(pn)) return toast('الرقم السري 4 أرقام');
  const u={id:uid(),name:nm,pin:pn,admin:true,perms:{}};
  D.code=newCode();
  D.users.push(u); me=u; sessionStorage.setItem('beit.session',u.id);
  month(mKey()).shares[u.id]=6000;
  save(); if(location.hash.indexOf('#/import')===0){ render(); } else { go('home'); render(); }
}
function doLogin(){
  const u=loginUser||D.users[0];
  if(loginPin.length!==4) return toast('اكتب 4 أرقام');
  if(loginPin!==u.pin){ loginPin=''; render(); return toast('الرقم السري غلط'); }
  me=u; sessionStorage.setItem('beit.session',u.id); loginPin='';
  save(); if(location.hash.indexOf('#/import')===0){ render(); } else { go('home'); render(); }
}

/* ---------- home ---------- */
function sHome(){
  const k=mKey(), t=totals(k), m=month(k);
  const last=[...m.expenses].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,3);
  const canE=can('expenses')==='edit';
  const html=`
   <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 0 12px">
     <div><div style="font-size:18px;font-weight:700">أهلاً ${esc(me.name)}</div>
     <div style="font-size:11.5px;color:var(--muted);margin-top:3px">${mLabel(k)}</div></div>
     <div class="ibtn" data-act="go" data-to="settings">${svg('gear',19)}</div>
   </div>
   <div class="pot">
     <div class="ph"><span>وعاء البيت الشهر ده</span><span class="tag num">${nf(t.pot)} ج.م</span></div>
     <div class="lbl">فاضل منه</div>
     <div class="big"><span class="money">${nf(t.left)}</span><span class="cur">ج.م</span></div>
     <div class="prog"><i style="width:${t.pot?Math.min(100,Math.round(t.spent/t.pot*100)):0}%"></i></div>
     <div class="pf"><span>اتصرف <b>${nf(t.spent)}</b> ج.م</span><span>بيتعدّل كل شهر</span></div>
     <div class="pf" style="margin-top:4px;color:#9FC6BA">
       ${D.users.map(u=>`<span>${esc(u.name)} <b>${nf(m.shares[u.id]||0)}</b></span>`).join('')}</div>
   </div>
   <div class="card pad" style="margin-top:10px">
     <div class="row" style="border-bottom:1px solid var(--line);padding-bottom:9px">
       <span class="k">دخل الشهر</span><span class="v">${money(t.income)}</span></div>
     ${m.incomes.map(i=>`<div class="row"><span class="k"><span class="dot" style="width:6px;height:6px;border-radius:50%;background:var(--gold)"></span>${esc(i.label)}${i.variable?' <span style="font-size:11px;color:var(--muted)">(متغير)</span>':''}</span><span class="v money">${nf(i.amt)}</span></div>`).join('')}
   </div>
   <div class="card pad" style="margin-top:10px">
     ${m.fixed.map(f=>`<div class="row"><span class="k">${esc(f.label)}</span><span class="v money">${nf(f.amt)}</span></div>`).join('')}
     <div class="row" data-act="go" data-to="installments" style="cursor:pointer">
       <span class="k">أقساط الشهر</span><span class="v">${money(t.inst)} ${svg('back',13)}</span></div>
   </div>
   <div class="muted" style="margin:7px 2px 0">اللي بيطلع من الراتب (لله والأقساط) بره وعاء البيت.</div>
   <div class="tiles">
     <div class="tile green" data-act="go" data-to="savings"><div class="l">${svg('wallet',13)} اتحوّش الشهر ده</div><div class="n">${money(t.savedThisMonth)}</div><div style="font-size:10.5px;color:#2F6A59;margin-top:3px">الرصيد ${nf(t.savingsBalance)}</div></div>
     <div class="tile gold" data-act="go" data-to="vault"><div class="l">${svg('coin',13)} الخزنة</div><div class="n">${money(t.goldValue+t.invValue)}</div><div style="font-size:10.5px;color:#8C6A2C;margin-top:3px">ذهب + استثمار</div></div>
   </div>
   <div class="card pad" style="margin-top:10px;cursor:pointer" data-act="go" data-to="balance">
     <div class="row" style="border-bottom:0;padding:2px 0"><span class="k">${svg('chart',15)} رصيدي</span>
     <span class="v" style="display:flex;align-items:center;gap:6px">فلوسي ولو غطيت الالتزامات ${svg('back',13)}</span></div>
   </div>
   ${last.length?`<div class="h2">آخر حركة</div><div class="card">${last.map(e=>liExpense(e)).join('')}</div>`:''}
   ${canE?'<button class="btn" style="margin-top:14px" data-act="go" data-to="add">'+svg('plus',18)+' سجّل مصروف</button>':''}`;
  return {title:'الرئيسية',sub:'',tab:'home',html};
}
function catIcon(cat){
  const m={'أكل':['food','#F7E7E1','#A9472E'],'بنزين':['fuel','#E5EFF5','#3C6E8F'],'صيانة':['wrench','#E4F0EB','#2F6A59'],'فواتير':['doc','#F6EDDD','#8C6A2C']};
  return m[cat]||['dots','#EFEFE9','#6B7A6F'];
}
function liExpense(e){
  const [ic,bg,fg]=catIcon(e.cat);
  return `<div class="li" data-act="exp" data-id="${e.id}">
    <div class="ic" style="background:${bg};color:${fg}">${svg(ic,18)}</div>
    <div><div class="nm">${esc(e.note||e.cat)}</div>
    <div class="sb"><span>${esc(e.cat)}</span>·<span class="num">${dLabel(e.date)}</span>·<span>${esc(userName(e.by))}</span></div></div>
    <span class="amt money">${nf(e.amt)}</span></div>`;
}

/* ---------- expenses ---------- */
let expFilter='الكل';
function sExpenses(){
  const k=mKey(), t=totals(k), m=month(k);
  let list=[...m.expenses].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  if(expFilter!=='الكل') list=list.filter(e=>e.cat===expFilter);
  const canE=can('expenses')==='edit';
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div style="display:flex;justify-content:space-between;align-items:baseline">
       <span style="font-size:11.5px;color:var(--ink2)">فاضل من وعاء البيت</span>
       <span style="font-size:20px;font-weight:800;color:var(--green)">${money(t.left)}</span></div>
     <div class="prog" style="margin-top:9px"><i style="width:${t.pot?Math.min(100,Math.round(t.spent/t.pot*100)):0}%"></i></div>
     <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:6px">
       <span>اتصرف ${nf(t.spent)} ج.م</span><span>من ${nf(t.pot)} ج.م</span></div>
   </div>
   <div class="tabs">${['الكل',...D.cats].map(c=>`<div class="chip ${expFilter===c?'on':''}" data-act="filter" data-c="${esc(c)}">${esc(c)}</div>`).join('')}</div>
   <div class="card">${list.length?list.map(liExpense).join(''):'<div class="empty">مفيش مصاريف هنا لسه.<br>أول ما تسجل مصروف هتلاقيه في القايمة.</div>'}</div>
   <div class="muted" style="text-align:center;padding:9px 0">إجمالي الشهر ${nf(t.spent)} ج.م · ${m.expenses.length} مصاريف</div>
   ${canE?'<button class="btn" data-act="go" data-to="add">'+svg('plus',18)+' مصروف جديد</button>':''}`;
  return {title:'مصاريف البيت',sub:'كل اللي اتصرف من الوعاء',tab:'expenses',html};
}
/* ---------- add ---------- */
let form={amt:'',cat:'أكل',date:todayISO(),note:''};
function sAdd(){
  const t=totals();
  const html=`
   <div class="card pad" style="text-align:center;padding:16px">
     <div style="font-size:11.5px;color:var(--muted)">المبلغ</div>
     <input id="amt" inputmode="decimal" value="${esc(form.amt)}" placeholder="0"
       style="border:0;background:transparent;text-align:center;font-size:40px;font-weight:800;padding:4px 0">
     <div style="font-size:11px;color:var(--ink2);background:var(--greensoft);border-radius:9px;padding:5px 9px;display:inline-block">
       هيتخصم من وعاء البيت · فاضل ${nf(t.left)} ج.م</div>
   </div>
   <label class="f">التصنيف</label>
   <div class="grid3">${D.cats.map(c=>`<div class="chip ${form.cat===c?'on':''}" data-act="cat" data-c="${esc(c)}" style="height:42px">${esc(c)}</div>`).join('')}</div>
   <label class="f">التاريخ</label>
   <input type="date" id="dt" value="${form.date}">
   <label class="f">اللي سجّله</label>
   <div class="card pad" style="display:flex;align-items:center;gap:9px">
     <span style="width:26px;height:26px;border-radius:50%;background:#2E7D68;color:#fff;display:flex;align-items:center;justify-content:center">${svg('user',15)}</span>
     <span style="font-size:13.5px">${esc(me.name)}</span></div>
   <label class="f">ملاحظة (لو حبيت)</label>
   <input id="nt" value="${esc(form.note)}" placeholder="مثلاً فاكهة ولبن">
   <div style="display:flex;gap:9px;margin-top:16px">
     <button class="btn" data-act="saveExp">سجّل المصروف</button>
     <button class="btn sec" style="width:auto;padding:0 16px" data-act="go" data-to="smart">${svg('spark',18)}</button>
   </div>`;
  return {title:'مصروف جديد',sub:'',tab:'add',html};
}
function saveExp(){
  const amt=num($('#amt').value);
  if(!amt) return toast('اكتب المبلغ');
  const m=month(mKey());
  m.expenses.push({id:uid(),amt,cat:form.cat,date:$('#dt').value||todayISO(),note:$('#nt').value.trim(),by:me.id});
  save(); form={amt:'',cat:'أكل',date:todayISO(),note:''};
  toast('اتسجل المصروف'); go('expenses'); render();
}
/* ---------- smart entry ---------- */
let smart={text:'',parsed:null,busy:false};
function sSmart(){
  const t=totals();
  const p=smart.parsed;
  const html=`
   <div class="card pad" style="background:#F4FAF7;border-color:#D9E7E0;margin-bottom:12px">
     <div style="font-size:12px;font-weight:700;color:var(--green);display:flex;gap:6px;align-items:center">${svg('spark',15)} اكتبها زي ما انت بتقولها</div>
     <div class="muted" style="margin-top:5px">مثلاً: «اشتريت أكل بـ 350» أو «دفعت 900 بنزين النهاردة». أو دوس المايك وقولها.</div>
   </div>
   <textarea id="sm" rows="3" placeholder="اكتب المصروف هنا…" style="font-size:15px">${esc(smart.text)}</textarea>
   <div style="display:flex;gap:9px;margin-top:10px">
     <button class="btn" data-act="parse" ${smart.busy?'disabled':''}>${svg('spark',18)} ${smart.busy?'بيقرا…':'افهمها'}</button>
     <button class="btn sec" style="width:auto;padding:0 16px" data-act="voice">${svg('mic',20)}</button>
   </div>
   ${p?`<div class="h2">اللي فهمته</div>
     <div class="card pad" style="border-color:#D9E7E0;background:linear-gradient(180deg,#F4FAF7,#fff)">
       <div class="row"><span class="k">المبلغ</span><span class="v money">${nf(p.amt)}</span></div>
       <div class="row"><span class="k">التصنيف</span><span class="v">${esc(p.cat)}</span></div>
       <div class="row"><span class="k">التاريخ</span><span class="v">${dLabel(p.date)}</span></div>
       <div class="row"><span class="k">اللي سجّله</span><span class="v">${esc(me.name)}</span></div>
       ${p.note?`<div class="row"><span class="k">ملاحظة</span><span class="v">${esc(p.note)}</span></div>`:''}
       <div style="display:flex;gap:8px;margin-top:10px">
         <button class="btn" style="height:44px;font-size:13px" data-act="smartSave">احفظ المصروف</button>
         <button class="btn sec" style="height:44px;font-size:13px;width:auto;padding:0 14px" data-act="go" data-to="add">عدّل</button>
       </div>
     </div>`:''}
   <div class="card pad" style="margin-top:12px;background:#FCFAF4;border-style:dashed">
     <div class="muted">المفتاح بيتحفظ على الموبايل بس ومش بيطلع لأي حد. النسخة المجانية ليها حد يومي، ولو خلص بتسجّل المصروف عادي من الشاشة التانية.</div>
   </div>`;
  return {title:'الإدخال الذكي',sub:'اكتب أو اتكلم',tab:'add',html};
}
function localParse(txt){
  const s=arDigits(txt);
  const mm=s.match(/(\d+(?:\.\d+)?)/);
  const amt=mm?parseFloat(mm[1]):0;
  let cat='أخرى';
  if(/أكل|اكل|طعام|سوبر|بقالة|بقاله|فاكهة|فاكهه|لحمة|فراخ|خضار|مطعم/.test(s)) cat='أكل';
  else if(/بنزين|وقود|سولار|غاز/.test(s)) cat='بنزين';
  else if(/صيانة|صيانه|تصليح|سباك|كهربائي|نجار/.test(s)) cat='صيانة';
  else if(/فاتورة|فواتير|كهربا|مياه|ميه|نت|انترنت|إنترنت|جاز/.test(s)) cat='فاتورة'==='x'?'فواتير':'فواتير';
  let date=todayISO();
  if(/امبارح|أمس/.test(s)){const d=new Date();d.setDate(d.getDate()-1);date=d.toISOString().slice(0,10);}
  const stop=['اشتريت','دفعت','سجل','بـ','ب','النهاردة','امبارح','أمس','جنيه','ج.م'];
  const note=s.replace(/\d+/g,' ').split(/\s+/).filter(w=>w&&!stop.includes(w)).join(' ');
  return {amt,cat,date,note};
}
async function geminiParse(txt){
  const key=D.settings.geminiKey;
  const cats=D.cats.join('، ');
  const body={contents:[{parts:[{text:
    'استخرج بيانات مصروف من الجملة دي وأرجع JSON بس بدون أي كلام تاني بالشكل: {"amt": رقم, "cat": واحد من ['+cats+'], "date": "YYYY-MM-DD", "note": نص قصير}. الجملة: '+txt+
    ' . النهاردة '+todayISO()}]}],generationConfig:{temperature:0,responseMimeType:'application/json'}};
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key='+encodeURIComponent(key),
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok) throw new Error('gemini '+r.status);
  const j=await r.json();
  const txt2=(((j.candidates||[])[0]||{}).content||{}).parts?.[0]?.text||'';
  const o=JSON.parse(txt2);
  return {amt:num(o.amt),cat:D.cats.includes(o.cat)?o.cat:'أخرى',date:/^\d{4}-\d{2}-\d{2}$/.test(o.date||'')?o.date:todayISO(),note:o.note||''};
}
async function doParse(){
  const txt=$('#sm').value.trim();
  if(!txt) return toast('اكتب حاجة الأول');
  smart.text=txt; smart.busy=true; render();
  let p=null;
  if(D.settings.geminiKey){ try{ p=await geminiParse(txt); }catch(e){ toast('المفتاح مش شغال، هفهمها بنفسي'); } }
  if(!p) p=localParse(txt);
  smart.parsed=p; smart.busy=false; render();
}
function smartSave(){
  if(!smart.parsed) return;
  const m=month(mKey());
  m.expenses.push({id:uid(),amt:smart.parsed.amt,cat:smart.parsed.cat,date:smart.parsed.date,note:smart.parsed.note,by:me.id});
  save(); smart={text:'',parsed:null,busy:false}; toast('اتسجل المصروف'); go('expenses'); render();
}
function doVoice(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR) return toast('الفويس مش شغال في المتصفح ده، اكتبها');
  const r=new SR(); r.lang='ar-EG'; r.interimResults=false;
  r.onresult=e=>{ $('#sm').value=e.results[0][0].transcript; toast('تمام، دوس افهمها'); };
  r.onerror=()=>toast('مش سامع، جرب تاني');
  r.start(); toast('اتكلم دلوقتي…');
}
/* ---------- savings ---------- */
function sSavings(){
  const k=mKey(), t=totals(k), m=month(k);
  const buys=[...m.buys].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const canE=can('savings')==='edit';
  const html=`
   <div class="pot" style="background:linear-gradient(160deg,#126653,#0C4E42)">
     <div class="ph"><span>اتحوّش الشهر ده</span><span class="tag">${mLabel(k)}</span></div>
     <div class="big" style="margin-top:8px"><span class="money">${nf(t.savedThisMonth)}</span><span class="cur">ج.م</span></div>
     <div class="pf" style="border-top:1px solid rgba(255,255,255,.16);padding-top:10px;margin-top:12px">
       <span>رصيد التحويش</span><b>${nf(t.savingsBalance)} ج.م</b></div>
   </div>
   <div style="display:flex;gap:8px;margin-top:11px">
     <button class="btn ghost" data-act="sheetSave">${svg('plus',15)} حوش مبلغ</button>
     <button class="btn ghost" data-act="sheetBuy">${svg('wallet',15)} اشتريت حاجة</button>
   </div>
   ${canE?'<button class="btn ghost" style="margin-top:8px" data-act="go" data-to="transfer">'+svg('transfer',15)+' حوّل للخزنة</button>':''}
   <div class="h2">اللي اشتريته من التحويش</div>
   <div class="card">${buys.length?buys.map(b=>`<div class="li"><div class="ic" style="background:var(--goldsoft);color:#8C6A2C">${svg('wallet',17)}</div>
     <div><div class="nm">${esc(b.label)}</div><div class="sb"><span class="num">${dLabel(b.date)}</span></div></div>
     <span class="amt money" style="color:#8C6A2C">${nf(b.amt)}</span></div>`).join(''):'<div class="empty">لسه مفيش حاجة اشتريتها من التحويش.</div>'}</div>
   <div class="muted" style="text-align:center;padding:9px 0">إجمالي اللي اشتريته ${nf(t.bought)} ج.م</div>`;
  return {title:'التحويش',sub:'اللي بيتحوش كل شهر',tab:'savings',html};
}
/* ---------- transfer ---------- */
function sTransfer(){
  const t=totals();
  const html=`
   <div class="card pad" style="text-align:center;padding:16px">
     <div style="font-size:11.5px;color:var(--muted)">المبلغ اللي بتحوّله</div>
     <input id="tv" inputmode="decimal" value="" placeholder="0" style="border:0;background:transparent;text-align:center;font-size:38px;font-weight:800;padding:4px 0">
     <div style="font-size:11px;color:var(--ink2)">رصيد التحويش ${nf(t.savingsBalance)} ج.م</div>
   </div>
   <label class="f">إلى</label>
   <div class="grid2">
     <div class="chip on" data-act="tto" data-to="gold" style="height:46px" id="tog">خزنة الذهب</div>
     <div class="chip" data-act="tto" data-to="inv" style="height:46px" id="toi">خزنة الاستثمار</div>
   </div>
   <div class="card pad" style="margin-top:14px;background:#FCFAF4;border-style:dashed">
     <div class="muted">التحويش ينزل والمبلغ يزيد في الخزنة، ومجموع فلوسك مايتغيرش. عشان كده الأرقام مش بتتكرر.</div>
   </div>
   <button class="btn" style="margin-top:14px" data-act="doTransfer">حوّل المبلغ</button>`;
  return {title:'تحويل للخزنة',sub:'',tab:'savings',back:true,html};
}
let tto='gold';

/* ---------- vault hub ---------- */
function sVault(){
  const t=totals();
  const gProfit=t.goldValue-t.goldPaid, iProfit=t.invValue-t.invPaid;
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div class="row" style="border-bottom:1px solid var(--line)"><span class="k">قيمة الخزنة</span><span class="v">${money(t.goldValue+t.invValue)}</span></div>
     <div class="row"><span class="k">المدفوع فيها</span><span class="v">${money(t.goldPaid+t.invPaid)}</span></div>
   </div>
   <div class="tile gold" data-act="go" data-to="gold" style="cursor:pointer">
     <div class="l">${svg('coin',13)} خزنة الذهب · ${nf(t.goldGrams)} جرام</div>
     <div class="n">${money(t.goldValue)}</div>
     <div style="font-size:11px;margin-top:4px;color:${gProfit>=0?'#2F6A59':'#A9472E'}">${gProfit>=0?'ربح':'خسارة'} ${nf(Math.abs(gProfit))} ج.م</div>
   </div>
   <div class="tile blue" data-act="go" data-to="invest" style="cursor:pointer;margin-top:10px">
     <div class="l">${svg('trend',13)} خزنة الاستثمار</div>
     <div class="n">${money(t.invValue)}</div>
     <div style="font-size:11px;margin-top:4px;color:${iProfit>=0?'#2F6A59':'#A9472E'}">${iProfit>=0?'ربح':'خسارة'} ${nf(Math.abs(iProfit))} ج.م</div>
   </div>
   <button class="btn ghost" style="margin-top:14px" data-act="go" data-to="transfer">${svg('transfer',15)} حوّل من التحويش للخزنة</button>`;
  return {title:'الخزنة',sub:'ذهب واستثمار',tab:'vault',html};
}
/* ---------- gold ---------- */
function sGold(){
  const t=totals(), price=num(D.settings.goldPrice21);
  const profit=t.goldValue-t.goldPaid, pct=t.goldPaid?profit/t.goldPaid*100:0;
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <label class="f" style="margin-top:0">سعر جرام 21 النهاردة</label>
     <div style="display:flex;gap:8px;align-items:center">
       <input id="gp" inputmode="decimal" value="${price}" style="text-align:center;font-size:18px;font-weight:700">
       <button class="btn sec" style="width:auto;height:46px;padding:0 14px;font-size:13px" data-act="saveGoldPrice">احفظ</button>
     </div>
     <div class="muted" style="margin-top:6px">العيار 24 بيتحسب بنسبة 24/21 لوحده.</div>
   </div>
   <div class="card pad">
     <div class="row"><span class="k">القيمة الحالية</span><span class="v">${money(t.goldValue)}</span></div>
     <div class="row"><span class="k">المدفوع</span><span class="v">${money(t.goldPaid)}</span></div>
     <div class="row"><span class="k">${profit>=0?'ربح':'خسارة'}</span>
       <span class="v" style="color:${profit>=0?'#2F6A59':'#A9472E'}">${money(Math.abs(profit))} <span style="font-size:11px">(${profit>=0?'+':'-'}${Math.abs(pct).toFixed(1)}%)</span></span></div>
     <div class="row"><span class="k">الوزن</span><span class="v">${nf(t.goldGrams)} جرام</span></div>
   </div>
   <div class="h2">القطع</div>
   <div class="card">${D.gold.length?D.gold.map(g=>`<div class="li" data-act="delGold" data-id="${g.id}">
     <div class="ic" style="background:var(--goldsoft);color:#8C6A2C">${svg('coin',17)}</div>
     <div><div class="nm">${nf(g.grams)} جرام · عيار ${g.karat}</div>
     <div class="sb"><span class="num">${dLabel(g.date)}</span>·<span>${nf(g.price)} / جرام</span></div></div>
     <span class="amt money" style="color:#8C6A2C">${nf(g.grams*g.price)}</span></div>`).join(''):'<div class="empty">لسه مفيش ذهب مسجل.</div>'}</div>
   <button class="btn ghost" style="margin-top:12px" data-act="go" data-to="goldadd">${svg('plus',15)} ضيف قطعة</button>`;
  return {title:'خزنة الذهب',sub:'',tab:'vault',back:true,html};
}
function sGoldAdd(){
  const html=`
   <label class="f" style="margin-top:0">الوزن (جرام)</label>
   <input id="gg" inputmode="decimal" placeholder="10">
   <label class="f">العيار</label>
   <div class="grid2"><div class="chip on" data-act="karat" data-k="21" style="height:44px" id="k21">عيار 21</div>
     <div class="chip" data-act="karat" data-k="24" style="height:44px" id="k24">عيار 24</div></div>
   <label class="f">سعر الجرام وقت الشراء</label>
   <input id="gpr" inputmode="decimal" placeholder="4200">
   <label class="f">التاريخ</label>
   <input type="date" id="gd" value="${todayISO()}">
   <button class="btn" style="margin-top:18px" data-act="saveGold">ضيف</button>`;
  return {title:'إضافة ذهب',sub:'',tab:'vault',back:true,html};
}
let karatSel=21;
/* ---------- invest ---------- */
function sInvest(){
  const t=totals(), profit=t.invValue-t.invPaid, pct=t.invPaid?profit/t.invPaid*100:0;
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div class="row"><span class="k">القيمة الحالية</span><span class="v">${money(t.invValue)}</span></div>
     <div class="row"><span class="k">المدفوع</span><span class="v">${money(t.invPaid)}</span></div>
     <div class="row"><span class="k">${profit>=0?'ربح':'خسارة'}</span>
       <span class="v" style="color:${profit>=0?'#2F6A59':'#A9472E'}">${money(Math.abs(profit))} <span style="font-size:11px">(${profit>=0?'+':'-'}${Math.abs(pct).toFixed(1)}%)</span></span></div>
   </div>
   <div class="card">${D.inv.length?D.inv.map(i=>`<div class="li" data-act="delInv" data-id="${i.id}">
     <div class="ic" style="background:var(--bluesoft);color:#3C6E8F">${svg('trend',17)}</div>
     <div><div class="nm">${esc(i.name)}</div><div class="sb"><span>${esc(i.type)}</span>·<span>مدفوع ${nf(i.paid)}</span></div></div>
     <span class="amt money" style="color:#2F5E79">${nf(i.current)}</span></div>`).join(''):'<div class="empty">لسه مفيش استثمار مسجل.</div>'}</div>
   <button class="btn ghost" style="margin-top:12px" data-act="go" data-to="investadd">${svg('plus',15)} ضيف استثمار</button>`;
  return {title:'خزنة الاستثمار',sub:'',tab:'vault',back:true,html};
}
function sInvestAdd(){
  const html=`
   <label class="f" style="margin-top:0">الاسم</label>
   <input id="ivn" placeholder="مثلاً أسهم أو شهادة">
   <label class="f">النوع</label>
   <div class="grid3">${['أسهم','صندوق','شهادة','غيره'].map((x,i)=>`<div class="chip ${i===0?'on':''}" data-act="itype" data-t="${x}" style="height:42px">${x}</div>`).join('')}</div>
   <label class="f">المدفوع</label>
   <input id="ivp" inputmode="decimal" placeholder="20000">
   <label class="f">القيمة الحالية</label>
   <input id="ivc" inputmode="decimal" placeholder="23500">
   <button class="btn" style="margin-top:18px" data-act="saveInv">ضيف</button>`;
  return {title:'إضافة استثمار',sub:'',tab:'vault',back:true,html};
}
let itypeSel='أسهم';
/* ---------- cards ---------- */
function sCards(){
  const due=dueThisMonth();
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div class="row" style="border-bottom:0"><span class="k">${svg('clock',15)} المستحق الشهر ده</span><span class="v" style="font-size:17px">${money(due)}</span></div>
   </div>
   ${D.cards.map((c,idx)=>{const used=D.tx.filter(t=>t.cardId===c.id&&!t.paid).reduce((a,t)=>a+num(t.amt),0);
     return `<div class="vcard ${idx%2?'alt':''}" style="margin-bottom:10px" data-act="go" data-to="card/${c.id}">
       <div class="top"><span>${esc(c.name)}</span><span>${svg('card',18)}</span></div>
       <div class="row2"><span>الحد</span><span>المستخدم</span><span>فاضل</span></div>
       <div class="row2" style="margin-top:4px"><b>${nf(c.limit)}</b><b>${nf(used)}</b><b>${nf(c.limit-used)}</b></div>
       <div class="bar"><i style="width:${c.limit?Math.min(100,Math.round(used/c.limit*100)):0}%"></i></div>
     </div>`}).join('')||'<div class="empty">ضيف كارت الأول عشان تسجل عليه المشتريات والأقساط.</div>'}
   <button class="btn ghost" data-act="sheetCard">${svg('plus',15)} ضيف كارت</button>`;
  return {title:'الفيزا والتقسيط',sub:'الكروت والأقساط',tab:'cards',html};
}
function sCard(){
  const c=D.cards.find(x=>x.id===ROUTE.param);
  if(!c) return sCards();
  const used=D.tx.filter(t=>t.cardId===c.id&&!t.paid).reduce((a,t)=>a+num(t.amt),0);
  const list=D.tx.filter(t=>t.cardId===c.id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const html=`
   <div class="vcard" style="margin-bottom:10px">
     <div class="top"><span>${esc(c.name)}</span><span>${svg('card',18)}</span></div>
     <div class="row2"><span>الحد ${nf(c.limit)}</span><span>فاضل ${nf(c.limit-used)}</span></div>
     <div class="bar"><i style="width:${c.limit?Math.min(100,Math.round(used/c.limit*100)):0}%"></i></div>
   </div>
   <div class="card">${list.length?list.map(t=>`<div class="li" data-act="txOpen" data-id="${t.id}">
     <div class="ic" style="background:${t.kind==='install'?'var(--bluesoft)':'var(--goldsoft)'};color:${t.kind==='install'?'#3C6E8F':'#8C6A2C'}">${svg(t.kind==='install'?'clock':'card',17)}</div>
     <div><div class="nm">${esc(t.desc)}</div>
     <div class="sb"><span>${t.kind==='install'?('تقسيط '+t.months+' شهر × '+nf(t.monthly)):'كاش'}</span>·<span class="num">${dLabel(t.date)}</span>${t.due?`·<span class="num">يتسدد ${dLabel(t.due)}</span>`:''}</div></div>
     <span class="amt money">${nf(t.amt)}</span></div>`).join(''):'<div class="empty">مفيش معاملات على الكارت ده.</div>'}</div>
   <button class="btn ghost" style="margin-top:12px" data-act="sheetTx" data-id="${c.id}">${svg('plus',15)} ضيف معاملة</button>`;
  return {title:c.name,sub:'معاملات الكارت',tab:'cards',back:true,html};
}
function sInstallments(){
  const rows=[];
  const now=new Date();
  for(let i=0;i<6;i++){
    const d=new Date(now.getFullYear(),now.getMonth()+i,25);
    const key=d.toISOString().slice(0,7);
    let amt=0;
    D.tx.forEach(t=>{
      if(t.paid) return;
      if(t.kind==='install'){ const left=num(t.months)-num(t.paidCount||0); if(i<left) amt+=num(t.monthly); }
      else if(mKey(t.due)===key) amt+=num(t.amt);
    });
    if(amt) rows.push([key,amt]);
  }
  const total=rows.reduce((a,r)=>a+r[1],0);
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div class="row" style="border-bottom:0"><span class="k">إجمالي الأقساط الجاية</span><span class="v" style="font-size:17px">${money(total)}</span></div>
   </div>
   <div class="card">${rows.length?rows.map(([k,a])=>`<div class="li">
     <div class="ic" style="background:var(--bluesoft);color:#3C6E8F">${svg('cal',17)}</div>
     <div><div class="nm">${mLabel(k)}</div><div class="sb"><span>بيتسدد 25 ${AR[+k.split('-')[1]-1]}</span></div></div>
     <span class="amt money">${nf(a)}</span></div>`).join(''):'<div class="empty">مفيش أقساط مسجلة.</div>'}</div>
   <div class="card pad" style="margin-top:12px;background:#FCFAF4;border-style:dashed">
     <div class="muted">الأقساط و${D.months[mKey()]?D.months[mKey()].fixed.map(f=>esc(f.label)).join(' و'):'لله'} بيطلعوا من الراتب، مش من وعاء البيت.</div>
   </div>`;
  return {title:'الأقساط الجاية',sub:'',tab:'cards',back:true,html};
}
/* ---------- reports ---------- */
function sReports(){
  const k=mKey(), t=totals(k), m=month(k);
  const byCat={};
  m.expenses.forEach(e=>{byCat[e.cat]=(byCat[e.cat]||0)+num(e.amt)});
  const arr=Object.entries(byCat).sort((a,b)=>b[1]-a[1]);
  const max=arr.length?arr[0][1]:1;
  const colors=['#C4614A','#C79A4C','#2E7D68','#4C7F9E','#8B9A90'];
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div style="display:flex;justify-content:space-between;align-items:baseline">
       <span style="font-size:11.5px;color:var(--ink2)">اتصرف من وعاء البيت</span>
       <span style="font-size:23px;font-weight:800">${nf(t.spent)}</span></div>
     <div class="prog" style="margin-top:9px"><i style="width:${t.pot?Math.min(100,Math.round(t.spent/t.pot*100)):0}%"></i></div>
     <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:6px">
       <span>فاضل ${nf(t.left)} ج.م</span><span>من ${nf(t.pot)} ج.م</span></div>
     <div style="border-top:1px solid var(--line2);margin-top:12px;padding-top:6px">
     ${arr.length?arr.map(([c,v],i)=>`<div style="padding:8px 0">
       <div style="display:flex;justify-content:space-between;font-size:12.5px"><span>${esc(c)}</span><span style="font-weight:700">${nf(v)}</span></div>
       <div class="prog" style="height:6px;margin-top:6px;background:#F0EADB"><i style="width:${Math.round(v/max*100)}%;background:${colors[i%colors.length]}"></i></div></div>`).join(''):'<div class="empty">مفيش مصاريف الشهر ده.</div>'}
     </div>
   </div>
   <div class="card pad">
     <div class="row"><span class="k">فاضل في وعاء البيت</span><span class="v">${money(t.left)}</span></div>
     <div class="row"><span class="k">اتحوّش الشهر ده</span><span class="v">${money(t.savedThisMonth)}</span></div>
     <div class="row"><span class="k">لله والأقساط</span><span class="v">${money(t.fixed+t.inst)}</span></div>
     <div class="row"><span class="k">دخل الشهر</span><span class="v">${money(t.income)}</span></div>
   </div>
   <div class="muted" style="text-align:center;padding:10px 0">${mLabel(k)} · ${m.expenses.length} مصاريف</div>`;
  return {title:'التقارير',sub:'آخر الشهر في صورة واحدة',tab:'home',back:true,html};
}

/* ---------- settings ---------- */
function sSettings(){
  const k=mKey(), m=month(k), t=totals(k);
  const html=`
   <label class="f" style="margin-top:0">وعاء البيت كل شهر</label>
   <div class="card pad">
     <div class="row" style="border-bottom:1px solid var(--line)">
       <span class="k">الإجمالي (بيتعدّل)</span>
       <input id="stPot" inputmode="decimal" value="${num(m.pot)}" style="width:110px;text-align:center;padding:8px">
     </div>
     ${D.users.map(u=>`<div class="row"><span class="k">${esc(u.name)} بيحط</span>
       <input class="stShare" data-uid="${u.id}" inputmode="decimal" value="${num(m.shares[u.id]||0)}" style="width:110px;text-align:center;padding:8px"></div>`).join('')}
   </div>
   <label class="f">الدخل الشهري</label>
   <div class="card pad">
     ${m.incomes.map(i=>`<div class="row"><span class="k">${esc(i.label)}${i.variable?' <span style="font-size:10.5px;color:var(--muted)">(متغير)</span>':''}</span>
       <span style="display:flex;gap:6px;align-items:center">
         <input class="stInc" data-id="${i.id}" inputmode="decimal" value="${num(i.amt)}" style="width:96px;text-align:center;padding:8px">
         <span data-act="delIncome" data-id="${i.id}" style="color:var(--muted);cursor:pointer">${svg('trash',16)}</span></span></div>`).join('')}
     <div class="row"><span class="k" data-act="addIncome" style="color:var(--green);font-weight:600;cursor:pointer">${svg('plus',14)} ضيف مصدر دخل</span></div>
   </div>
   <label class="f">مصاريف ثابتة (من الراتب)</label>
   <div class="card pad">
     ${m.fixed.map(f=>`<div class="row"><span class="k">${esc(f.label)}</span>
       <span style="display:flex;gap:6px;align-items:center">
         <input class="stFix" data-id="${f.id}" inputmode="decimal" value="${num(f.amt)}" style="width:96px;text-align:center;padding:8px">
         <span data-act="delFixed" data-id="${f.id}" style="color:var(--muted);cursor:pointer">${svg('trash',16)}</span></span></div>`).join('')}
     <div class="row"><span class="k" data-act="addFixed" style="color:var(--green);font-weight:600;cursor:pointer">${svg('plus',14)} ضيف مصروف ثابت</span></div>
   </div>
   <label class="f">التصنيفات</label>
   <div class="card pad" style="display:flex;flex-wrap:wrap;gap:7px">
     ${D.cats.map(c=>`<span class="chip" style="height:32px">${esc(c)} <span data-act="delCat" data-c="${esc(c)}" style="color:var(--muted);margin-right:2px">${svg('x',12)}</span></span>`).join('')}
     <span class="chip" data-act="addCat" style="height:32px;border-style:dashed;color:var(--green)">${svg('plus',13)} تصنيف</span>
   </div>
   <label class="f">الإدخال الذكي (Gemini)</label>
   <div class="card pad">
     <input id="stKey" value="${esc(D.settings.geminiKey)}" placeholder="الصق المفتاح هنا">
     <div class="muted" style="margin-top:6px">المفتاح بيتحفظ على الموبايل بس، ومش بيطلع لأي حد. من غير مفتاح البرنامج بيفهم الجملة البسيطة لوحده.</div>
   </div>
   <label class="f">الحسابات</label>
   <div class="card pad">
     ${D.users.map(u=>`<div class="row"><span class="k">${svg('user',15)} ${esc(u.name)}</span>
       <span class="v" style="font-size:11.5px;color:var(--muted)">${u.admin?'المدير':'عضو'}</span></div>`).join('')}
     <div class="row" data-act="go" data-to="people" style="cursor:pointer"><span class="k">الأشخاص والصلاحيات</span><span class="v">${svg('back',13)}</span></div>
     ${isAdmin()?`<div class="row" data-act="selfLink" style="cursor:pointer"><span class="k">رابط البيت بتاعي (احتفظ بيه)</span><span class="v">${svg('back',13)}</span></div>`:''}
   </div>
   <button class="btn" style="margin-top:16px" data-act="saveSettings">احفظ الإعدادات</button>
   <button class="btn ghost" style="margin-top:8px" data-act="logout">خروج</button>
   <div class="muted" style="text-align:center;padding:14px 0 4px">تصميم Mostafa Osman</div>`;
  return {title:'الإعدادات',sub:'',tab:'home',back:true,html};
}
function saveSettings(){
  const k=mKey(), m=month(k);
  m.pot=num($('#stPot').value);
  $$('.stShare').forEach(i=>{m.shares[i.dataset.uid]=num(i.value)});
  $$('.stInc').forEach(i=>{const x=m.incomes.find(v=>v.id===i.dataset.id); if(x) x.amt=num(i.value)});
  $$('.stFix').forEach(i=>{const x=m.fixed.find(v=>v.id===i.dataset.id); if(x) x.amt=num(i.value)});
  D.settings.geminiKey=$('#stKey').value.trim();
  save(); toast('اتحفظ'); render();
}
/* ---------- people & perms ---------- */
function sPeople(){
  const html=`
   <div class="card">${D.users.map(u=>`<div class="li" ${u.id!==me.id&&isAdmin()?`data-act="go" data-to="perm/${u.id}" style="cursor:pointer"`:''}>
     <div class="ic" style="background:${u.admin?'#2E7D68':'#C09A54'};color:#fff">${svg('user',17)}</div>
     <div><div class="nm">${esc(u.name)}${u.id===me.id?' (انت)':''}</div>
     <div class="sb">${u.admin?'المدير · كل حاجة':'عضو'}</div></div>
     <span class="amt" style="font-size:12px;color:var(--muted)"></span></div>`).join('')}</div>
   ${isAdmin()?`<button class="btn ghost" style="margin-top:12px" data-act="invite">${svg('plus',15)} دعوة شخص جديد</button>
   <div class="card pad" style="margin-top:12px;background:#FCFAF4;border-style:dashed">
     <div class="muted">الدعوة بتيجي رابط بتبعته للشخص، بيفتحه ويكتب اسمه ورقمه السري، وانت اللي بتحدد بعدها هو يشوف إيه.</div>
   </div>`:''}`;
  return {title:'الأشخاص',sub:'',tab:'home',back:true,html};
}
function sPerm(){
  const u=D.users.find(x=>x.id===ROUTE.param);
  if(!u||!isAdmin()) return sPeople();
  const html=`
   <div class="card pad" style="margin-bottom:10px">
     <div style="display:flex;align-items:center;gap:9px">
       <span style="width:34px;height:34px;border-radius:50%;background:#C09A54;color:#fff;display:flex;align-items:center;justify-content:center">${svg('user',18)}</span>
       <div><div style="font-weight:700;font-size:14px">${esc(u.name)}</div><div class="muted">مفيش صلاحيات جاهزة، انت اللي بتحدد</div></div>
     </div>
   </div>
   <div class="card">
     ${SCREENS.map(([key,label])=>{const cur=(u.perms||{})[key]||'none';
       return `<div class="row" style="flex-wrap:wrap">
         <span class="k">${esc(label)}</span>
         <span class="seg">
           ${[['none','ممنوع'],['view','يشوف'],['edit','يضيف ويعدّل']].map(([v,l])=>
             `<button class="${cur===v?'on':''}" data-act="permSet" data-uid="${u.id}" data-sc="${key}" data-v="${v}">${l}</button>`).join('')}
         </span></div>`}).join('')}
   </div>`;
  return {title:'الصلاحيات',sub:'',tab:'home',back:true,html};
}
/* ---------- sheets ---------- */
function sheet(html){ $('#sheetin').innerHTML=html; $('#sheet').classList.add('open'); }
function closeSheet(){ $('#sheet').classList.remove('open'); }
/* ---------- actions ---------- */
document.addEventListener('click',async(e)=>{
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act;
  if(a.indexOf('del')===0&&el.dataset.id){ (D.del=D.del||[]).push(el.dataset.id); }
  if(a==='back'){ history.back(); return; }
  if(a==='go'){ closeSheet(); go(el.dataset.to); return; }
  if(a==='setup'){ doSetup(); return; }
  if(a==='reload'){ location.href=location.pathname; return; }
  if(a==='useLink'){
    const m=($('#ilink').value||'').toLowerCase().match(/[0-9a-f]{24,}/);
    if(!m) return toast('الرابط مش مظبوط، انسخه كله');
    await joinWithCode(m[0]); return;
  }
  if(a==='pick'){ loginUser=D.users.find(u=>u.id===el.dataset.id); loginPin=''; renderAuth(); return; }
  if(a==='kp'){ if(loginPin.length<4){ loginPin+=el.dataset.n; renderAuth(); if(loginPin.length===4) doLogin(); } return; }
  if(a==='kdel'){ loginPin=loginPin.slice(0,-1); renderAuth(); return; }
  if(a==='login'){ doLogin(); return; }
  if(a==='forgot'){ toast('الرقم السري مع المدير'); return; }
  if(a==='filter'){ expFilter=el.dataset.c; render(); return; }
  if(a==='exp'){
    const m=month(mKey()), x=m.expenses.find(v=>v.id===el.dataset.id); if(!x) return;
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">${esc(x.note||x.cat)}</div>
      <div class="row"><span class="k">المبلغ</span><span class="v money">${nf(x.amt)}</span></div>
      <div class="row"><span class="k">التصنيف</span><span class="v">${esc(x.cat)}</span></div>
      <div class="row"><span class="k">التاريخ</span><span class="v">${dLabel(x.date)}</span></div>
      <div class="row"><span class="k">اللي سجّله</span><span class="v">${esc(userName(x.by))}</span></div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <button class="btn" style="height:44px" data-act="delExp" data-id="${x.id}">امسح</button>
        <button class="btn sec" style="height:44px" data-act="closeSheet">قفل</button></div>`);
    return;
  }
  if(a==='closeSheet'){ closeSheet(); return; }
  if(a==='delExp'){
    const m=month(mKey()); m.expenses=m.expenses.filter(v=>v.id!==el.dataset.id);
    save(); closeSheet(); toast('اتمسح'); render(); return;
  }
  if(a==='cat'){ form.cat=el.dataset.c; render(); return; }
  if(a==='saveExp'){ saveExp(); return; }
  if(a==='parse'){ doParse(); return; }
  if(a==='voice'){ doVoice(); return; }
  if(a==='smartSave'){ smartSave(); return; }
  if(a==='sheetSave'){
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">حوش مبلغ</div>
      <input id="sv" inputmode="decimal" placeholder="المبلغ">
      <button class="btn" style="margin-top:12px" data-act="doSave">حفظ</button>`); return;
  }
  if(a==='doSave'){
    const v=num($('#sv').value); if(!v) return toast('اكتب المبلغ');
    month(mKey()).savings.push({id:uid(),amt:v,date:todayISO(),by:me.id});
    save(); closeSheet(); toast('اتحفظ'); render(); return;
  }
  if(a==='sheetBuy'){
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">اشتريت حاجة من التحويش</div>
      <input id="bl" placeholder="اسم الحاجة">
      <input id="bv" inputmode="decimal" placeholder="المبلغ" style="margin-top:8px">
      <button class="btn" style="margin-top:12px" data-act="doBuy">حفظ</button>`); return;
  }
  if(a==='doBuy'){
    const l=$('#bl').value.trim(), v=num($('#bv').value);
    if(!l||!v) return toast('اكتب الاسم والمبلغ');
    month(mKey()).buys.push({id:uid(),label:l,amt:v,date:todayISO()});
    save(); closeSheet(); toast('اتحفظ'); render(); return;
  }
  if(a==='tto'){ tto=el.dataset.to; $('#tog').classList.toggle('on',tto==='gold'); $('#toi').classList.toggle('on',tto==='inv'); return; }
  if(a==='doTransfer'){
    const v=num($('#tv').value); if(!v) return toast('اكتب المبلغ');
    month(mKey()).transfers.push({id:uid(),amt:v,to:tto,date:todayISO()});
    save(); toast('اتحوّل'); go('vault'); render(); return;
  }
  if(a==='saveGoldPrice'){ D.settings.goldPrice21=num($('#gp').value); save(); toast('اتحفظ'); render(); return; }
  if(a==='karat'){ karatSel=+el.dataset.k; $('#k21').classList.toggle('on',karatSel===21); $('#k24').classList.toggle('on',karatSel===24); return; }
  if(a==='saveGold'){
    const g=num($('#gg').value), p=num($('#gpr').value);
    if(!g||!p) return toast('اكتب الوزن وسعر الجرام');
    D.gold.push({id:uid(),grams:g,karat:karatSel,price:p,date:$('#gd').value||todayISO()});
    save(); toast('اتضاف'); go('gold'); render(); return;
  }
  if(a==='delGold'){ D.gold=D.gold.filter(x=>x.id!==el.dataset.id); save(); render(); return; }
  if(a==='itype'){ itypeSel=el.dataset.t; $$('[data-act="itype"]').forEach(x=>x.classList.toggle('on',x.dataset.t===itypeSel)); return; }
  if(a==='saveInv'){
    const n=$('#ivn').value.trim(), p=num($('#ivp').value), c=num($('#ivc').value);
    if(!n||!p) return toast('اكتب الاسم والمدفوع');
    D.inv.push({id:uid(),name:n,type:itypeSel,paid:p,current:c||p,date:todayISO()});
    save(); toast('اتضاف'); go('invest'); render(); return;
  }
  if(a==='delInv'){ D.inv=D.inv.filter(x=>x.id!==el.dataset.id); save(); render(); return; }
  if(a==='sheetCard'){
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">ضيف كارت</div>
      <input id="cn" placeholder="اسم الكارت">
      <input id="cl" inputmode="decimal" placeholder="الحد" style="margin-top:8px">
      <button class="btn" style="margin-top:12px" data-act="doCard">حفظ</button>`); return;
  }
  if(a==='doCard'){
    const n=$('#cn').value.trim(), l=num($('#cl').value);
    if(!n||!l) return toast('اكتب الاسم والحد');
    D.cards.push({id:uid(),name:n,limit:l}); save(); closeSheet(); render(); return;
  }
  if(a==='sheetTx'){
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">معاملة جديدة</div>
      <input id="td" placeholder="اسم الحاجة (لابتوب، أكل…)">
      <input id="ta" inputmode="decimal" placeholder="المبلغ" style="margin-top:8px">
      <label class="f">النوع</label>
      <div class="grid2"><div class="chip on" id="tk1" data-act="tkind" data-k="cash" style="height:42px">كاش</div>
        <div class="chip" id="tk2" data-act="tkind" data-k="install" style="height:42px">تقسيط</div></div>
      <div id="ti" style="display:none"><label class="f">عدد الشهور</label><input id="tm" inputmode="numeric" placeholder="12"></div>
      <label class="f">تاريخ الشراء</label><input type="date" id="tdt" value="${todayISO()}">
      <label class="f">تاريخ التحصيل (يتسدد)</label><input type="date" id="tdu" value="${todayISO()}">
      <button class="btn" style="margin-top:14px" data-act="doTx">حفظ</button>`);
    return;
  }
  if(a==='tkind'){
    sheetKind=el.dataset.k;
    $('#tk1').classList.toggle('on',sheetKind==='cash'); $('#tk2').classList.toggle('on',sheetKind==='install');
    $('#ti').style.display=sheetKind==='install'?'block':'none'; return;
  }
  if(a==='doTx'){
    const d=$('#td').value.trim(), amt=num($('#ta').value);
    if(!d||!amt) return toast('اكتب الاسم والمبلغ');
    const cardId=ROUTE.param;
    const tx={id:uid(),cardId,desc:d,amt,date:$('#tdt').value,due:$('#tdu').value,kind:sheetKind,paid:false};
    if(sheetKind==='install'){ tx.months=num($('#tm').value)||12; tx.monthly=Math.round(amt/tx.months); tx.paidCount=0; }
    D.tx.push(tx); save(); closeSheet(); toast('اتحفظ'); render(); return;
  }
  if(a==='txOpen'){
    const t=D.tx.find(x=>x.id===el.dataset.id); if(!t) return;
    const inst=t.kind==='install', left=inst?num(t.months)-num(t.paidCount||0):0;
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">${esc(t.desc)}</div>
      <div class="row"><span class="k">المبلغ</span><span class="v money">${nf(t.amt)}</span></div>
      ${inst?`<div class="row"><span class="k">اتسدد</span><span class="v">${nf(t.paidCount||0)} من ${nf(t.months)} شهر</span></div>
      <div class="row"><span class="k">القسط الشهري</span><span class="v money">${nf(t.monthly)}</span></div>`:
      `<div class="row"><span class="k">يتسدد يوم</span><span class="v">${dLabel(t.due)}</span></div>`}
      <div class="row"><span class="k">الحالة</span><span class="v">${t.paid?'اتسدد خلاص':(inst?'فاضل '+nf(left)+' قسط':'لسه')}</span></div>
      <div style="display:flex;gap:8px;margin-top:14px">
        ${t.paid?'':`<button class="btn" style="height:44px;font-size:13px" data-act="txPay" data-id="${t.id}">${inst?'سدّدت قسط الشهر ده':'اتسدد'}</button>`}
        <button class="btn sec" style="height:44px;font-size:13px;width:auto;padding:0 14px" data-act="delTx" data-id="${t.id}">امسح</button></div>`);
    return;
  }
  if(a==='txPay'){
    const t=D.tx.find(x=>x.id===el.dataset.id); if(!t) return;
    if(t.kind==='install'){ t.paidCount=num(t.paidCount||0)+1; if(t.paidCount>=num(t.months)) t.paid=true; }
    else t.paid=true;
    save(); closeSheet(); toast('اتسجل السداد'); render(); return;
  }
  if(a==='delTx'){ closeSheet();  D.tx=D.tx.filter(x=>x.id!==el.dataset.id); save(); render(); return; }
  if(a==='saveSettings'){ saveSettings(); return; }
  if(a==='addIncome'){ month().incomes.push({id:uid(),label:'مصدر جديد',amt:0,variable:false}); save(); render(); return; }
  if(a==='delIncome'){ const m=month(); m.incomes=m.incomes.filter(x=>x.id!==el.dataset.id); save(); render(); return; }
  if(a==='addFixed'){ month().fixed.push({id:uid(),label:'مصروف ثابت',amt:0}); save(); render(); return; }
  if(a==='delFixed'){ const m=month(); m.fixed=m.fixed.filter(x=>x.id!==el.dataset.id); save(); render(); return; }
  if(a==='addCat'){ const c=prompt('اسم التصنيف الجديد'); if(c){ D.cats.push(c.trim()); save(); render(); } return; }
  if(a==='delCat'){ D.cats=D.cats.filter(c=>c!==el.dataset.c); save(); render(); return; }
  if(a==='invite'){
    const link=location.origin+location.pathname+'?join='+D.code;
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">رابط الدعوة</div>
      <div id="invlink" style="font-size:12px;direction:ltr;text-align:left;word-break:break-all;padding:12px;background:#F1F9F5;border-radius:12px;user-select:all">${link}</div>
      <div class="muted" style="margin-top:8px">ابعت الرابط ده للشخص. أول ما يفتحه يكتب اسمه ورقمه السري، وبعدها انت تحدد هو يشوف إيه من الأشخاص والصلاحيات. الرابط سري، ماتبعتوش لحد غريب.</div>
      <button class="btn" style="margin-top:12px" data-act="copyInv">انسخ الرابط</button>
      <button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>`);
    return;
  }
  if(a==='selfLink'){
    const link=location.origin+location.pathname+'?join='+D.code;
    sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">رابط البيت بتاعي</div>
      <div id="invlink" style="font-size:12px;direction:ltr;text-align:left;word-break:break-all;padding:12px;background:#F1F9F5;border-radius:12px;user-select:all">${link}</div>
      <div class="muted" style="margin-top:8px">ده المفتاح اللي بيفتح بيانات البيت. ابعته لنفسك على واتساب واحتفظ بيه: لو ضاع الموبايل أو اتمسح البرنامج بتفتحه منه وكل بياناتك ترجع. ماتبعتوش لحد غريب.</div>
      <button class="btn" style="margin-top:12px" data-act="copyInv">انسخ الرابط</button>
      <button class="btn sec" style="margin-top:8px" data-act="closeSheet">قفل</button>`);
    return;
  }
  if(a==='copyInv'){ const t=$('#invlink').textContent; try{ await navigator.clipboard.writeText(t); toast('اتنسخ'); }catch(err){ toast('اضغط على الرابط واستمر لحد ما تنسخه'); } return; }
  if(a==='permSet'){
    const u=D.users.find(x=>x.id===el.dataset.uid); if(!u) return;
    u.perms=u.perms||{}; u.perms[el.dataset.sc]=el.dataset.v; save(); render(); return;
  }
  if(a==='logout'){ sessionStorage.removeItem('beit.session'); me=null; loginPin=''; location.hash=''; render(); return; }
});
let sheetKind='cash';
/* ---------- invite join ---------- */
async function maybeJoin(){
  const code=(new URLSearchParams(location.search).get('join')||'').toLowerCase();
  if(!/^[0-9a-f]{24,}$/.test(code)) return false;
  if(me) return false;
  await joinWithCode(code); return true;
}
async function joinWithCode(code){
  D.code=code;
  $('#main').innerHTML='<div class="login"><div class="mark">'+svg('home',28)+'</div><h1>لحظة…</h1></div>';
  try{ await pull(); }catch(e){ $('#main').innerHTML='<div class="login"><div class="mark">'+svg('home',28)+'</div><h1>مفيش نت</h1><p class="s">اتأكد إن النت شغال وجرب تاني</p><button class="btn sec" style="margin-top:16px" data-act="reload">جرب تاني</button></div>'; D.code=undefined; return; }
  if(!D.users.length){ $('#main').innerHTML='<div class="login"><h1>الرابط ده مش شغال</h1><p class="s">اطلب رابط جديد من المدير</p><button class="btn sec" style="margin-top:16px" data-act="reload">رجوع</button></div>'; D.code=undefined; return; }
  $('#top').innerHTML=''; $('#tabbar').style.display='none';
  $('#main').innerHTML=`<div class="login"><div class="mark">${svg('home',28)}</div>
    <h1>انت مدعو</h1><p class="s">اكتب اسمك ورقم سري وهتبقى معاهم في نفس البرنامج</p>
    <label class="f">اسمك</label><input id="nm" placeholder="اكتب اسمك">
    <label class="f">الرقم السري (4 أرقام)</label><input id="pn" type="password" inputmode="numeric" maxlength="4">
    <button class="btn" style="margin-top:18px" data-act="join">دخول</button></div>`;
}
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act="join"]'); if(!el) return;
  const nm=$('#nm').value.trim(), pn=$('#pn').value.trim();
  if(!nm||!/^\d{4}$/.test(pn)) return toast('اكتب اسمك و4 أرقام');
  try{ await pull(); }catch(err){ return toast('مفيش نت'); }
  const u={id:uid(),name:nm,pin:pn,admin:false,perms:{}};
  D.users.push(u); me=u; sessionStorage.setItem('beit.session',u.id);
  save(); await push(); history.replaceState({},'',location.pathname); go('home'); render();
});
/* ---------- init ---------- */
load();
window.addEventListener('hashchange',render);
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
(async()=>{
  if(await maybeJoin()) return;
  if(D.code){ try{ await pull(); setState('ok'); }catch(e){ setState('off'); } }
  if(D.users.length===0) renderAuth(); else render();
})();

/* ---------- رصيدي (my balance) ---------- */
const ACC_KINDS=[['cash','كاش'],['bank','حساب بنك'],['wallet','محفظة'],['other','تاني']];
function accKindName(k){const x=ACC_KINDS.find(a=>a[0]===k);return x?x[1]:'تاني'}
function seedBalance(){
  let ch=false;
  if(!Array.isArray(D.acc)){ D.acc=[
    {id:'acc-plant',name:'حساب المصنع',bal:0,kind:'bank',upd:''},
    {id:'acc-bank',name:'حسابي في البنك',bal:0,kind:'bank',upd:''},
    {id:'acc-vodafone',name:'فودافون كاش',bal:0,kind:'wallet',upd:''},
    {id:'acc-wallet',name:'كاش في المحفظة',bal:0,kind:'cash',upd:''},
    {id:'acc-home',name:'كاش في البيت',bal:0,kind:'cash',upd:''}]; ch=true; }
  if(!Array.isArray(D.out)){ D.out=[]; ch=true; }
  const m=month(mKey());
  if(!Array.isArray(m.oblig)){ m.oblig=[]; ch=true; }
  if(ch){ try{localStorage.setItem(LSKEY,JSON.stringify(D))}catch(e){} }
}
function myMoney(){
  seedBalance();
  const k=mKey(), t=totals(k), m=month(k), ds=new Set(D.del||[]);
  const acc=(D.acc||[]).filter(x=>x&&!ds.has(x.id));
  const out=(D.out||[]).filter(x=>x&&!ds.has(x.id));
  const ob=(m.oblig||[]).filter(x=>x&&!ds.has(x.id));
  const accSum=acc.reduce((a,x)=>a+num(x.bal),0);
  const accMine=acc.filter(x=>x.mine!==false).reduce((a,x)=>a+num(x.bal),0);
  const notMine=acc.filter(x=>x.mine===false).reduce((a,x)=>a+num(x.bal),0);
  const outSum=out.reduce((a,x)=>a+num(x.amt),0);
  const fixedSum=m.fixed.reduce((a,f)=>a+num(f.amt),0);
  const insts=(D.tx||[]).filter(x=>x&&!x.paid&&x.kind==='install')
    .map(x=>({id:'tx-'+x.id,label:x.desc||'قسط',amt:num(x.monthly),note:'قسط شهري'}));
  const instSum=insts.reduce((a,x)=>a+x.amt,0);
  const obSum=ob.reduce((a,x)=>a+num(x.amt),0);
  return {k,acc,out,ob,insts,accSum,accMine,notMine,outSum,fixedSum,instSum,obSum,
    obligSum:fixedSum+instSum+obSum, after:accMine+outSum,
    rem:accMine+outSum-(fixedSum+instSum+obSum),
    goldValue:t.goldValue, goldGrams:t.goldGrams,
    total:accSum+t.goldValue+outSum};
}
function sBalance(){
  const x=myMoney(), m=month(x.k);
  const accRow=a=>`<div class="li" data-act="accEdit" data-id="${a.id}">
    <div class="ic" style="background:${a.kind==='cash'?'var(--greensoft)':'var(--bluesoft)'};color:${a.kind==='cash'?'#2F6A59':'#3C6E8F'}">${svg(a.kind==='cash'?'wallet':'card',17)}</div>
    <div><div class="nm">${esc(a.name||'حساب')}</div>
    <div class="sb"><span>${accKindName(a.kind)}</span>${a.upd?`·<span class="num">آخر تحديث ${dLabel(a.upd)}</span>`:''}${a.mine===false?'·<span style="color:#A9472E;font-weight:600">مش فلوسي</span>':''}</div></div>
    <span class="amt money">${nf(a.bal)}</span></div>`;
  const outRow=o=>`<div class="li" data-act="outEdit" data-id="${o.id}">
    <div class="ic" style="background:var(--goldsoft);color:#8C6A2C">${svg('clock',17)}</div>
    <div><div class="nm">${esc(o.name||'ليا بره')}</div><div class="sb"><span>ليا بره</span></div></div>
    <span class="amt money" style="color:#8C6A2C">${nf(o.amt)}</span></div>`;
  const obRow=(o,del)=>{const key=o.id;
    return `<div class="li" ${del?`data-act="obEdit" data-id="${key}"`:''}>
    <div class="ic" style="background:var(--redsoft);color:#A9472E">${svg('doc',17)}</div>
    <div><div class="nm">${esc(o.label)}</div><div class="sb"><span>${esc(o.note||'التزام شهري')}</span></div></div>
    <span class="amt money" style="color:#A9472E">${nf(o.amt)}</span></div>`};
  const html=`
   <div class="pot" style="background:linear-gradient(160deg,#126653,#0C4E42)">
     <div class="ph"><span>إجمالي فلوسي</span><span class="tag">${mLabel(x.k)}</span></div>
     <div class="big" style="margin-top:6px"><span class="money">${nf(x.total)}</span><span class="cur">ج.م</span></div>
     <div class="pf" style="border-top:1px solid rgba(255,255,255,.16);padding-top:10px;margin-top:12px">
       <span>حسابات <b>${nf(x.accSum)}</b></span><span>ذهب <b>${nf(x.goldValue)}</b></span><span>بره <b>${nf(x.outSum)}</b></span></div>
   </div>

   <div class="h2">فلوسي في كل حساب</div>
   <div class="card">
     ${x.acc.length?x.acc.map(accRow).join(''):'<div class="empty">مفيش حسابات. ضيف حسابك الأول.</div>'}
     <div class="li" data-act="go" data-to="gold">
       <div class="ic" style="background:var(--goldsoft);color:#8C6A2C">${svg('coin',17)}</div>
       <div><div class="nm">الذهب</div><div class="sb"><span>${nf(x.goldGrams)} جرام · بسعر النهاردة</span></div></div>
       <span class="amt money" style="color:#8C6A2C">${nf(x.goldValue)}</span></div>
     ${x.out.map(outRow).join('')}
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">الإجمالي</span>
       <span class="v" style="font-size:16px">${money(x.total)}</span></div>
   </div>
   ${x.notMine?`<div class="muted" style="margin:7px 4px 0">منهم ${nf(x.notMine)} ج.م مش فلوسي · مش داخلين في الجدول اللي تحت.</div>`:''}
   <div style="display:flex;gap:8px;margin-top:10px">
     <button class="btn ghost" data-act="accAdd">${svg('plus',15)} حساب</button>
     <button class="btn ghost" data-act="outAdd">${svg('plus',15)} ليا بره</button>
   </div>

   <div class="h2">لو غطيت الالتزامات وجالي اللي ليا بره</div>
   <div class="card">
     <div class="row"><span class="k">كاش في كل الحسابات</span><span class="v">${money(x.accMine)}</span></div>
     <div class="row"><span class="k">+ اللي ليا بره</span><span class="v">${money(x.outSum)}</span></div>
     <div class="row"><span class="k" style="font-weight:700;color:var(--ink)">= الكاش بعد ما الفلوس تيجي</span><span class="v">${money(x.after)}</span></div>
     <div class="row"><span class="k">− الالتزامات الشهر ده</span><span class="v" style="color:#A9472E">${money(x.obligSum)}</span></div>
     <div class="row" style="border-top:1px solid var(--line);padding-top:11px">
       <span class="k" style="font-weight:700;color:var(--ink)">= الفاضل</span>
       <span class="v" style="font-size:16px;color:${x.rem>=0?'#0E5344':'#A9472E'}">${money(x.rem)}</span></div>
   </div>
   <div class="card" style="margin-top:10px">
     <div class="li" style="background:#FCFAF4"><div class="ic" style="background:var(--goldsoft);color:#8C6A2C">${svg('coin',17)}</div>
       <div><div class="nm">الذهب ${nf(x.goldGrams)} جرام</div><div class="sb"><span>مش كاش · مش داخل في الفاضل فوق</span></div></div>
       <span class="amt money" style="color:#8C6A2C">${nf(x.goldValue)}</span></div>
   </div>
   <div class="h2">الالتزامات الشهر ده</div>
   <div class="card">
     ${m.fixed.map(f=>obRow({id:f.id,label:f.label,amt:f.amt,note:'مصروف ثابت'},false)).join('')}
     ${x.insts.map(i=>obRow({id:i.id,label:i.label,amt:i.amt,note:i.note},false)).join('')}
     ${x.ob.map(o=>obRow(o,true)).join('')}
     ${(m.fixed.length+x.insts.length+x.ob.length)?'':'<div class="empty">مفيش التزامات مسجلة الشهر ده.</div>'}
   </div>
   <button class="btn ghost" style="margin-top:10px" data-act="obAdd">${svg('plus',15)} التزام جديد</button>
   <div class="muted" style="text-align:center;padding:12px 4px 4px">اضغط على أي حساب أو حاجة ليا بره تعدّلها. المصاريف الثابتة والأقساط بتيجي لوحدها من البرنامج، واللي مش موجود ضيفه من هنا.</div>`;
  return {title:'رصيدي',sub:'فلوسي ولو غطيت الالتزامات',tab:'home',back:true,html};
}
let accKind='cash', accOwn=true;
function sheetAcc(a){
  const isNew=!a; a=a||{id:'',name:'',bal:0,kind:'cash'};
  sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">${isNew?'حساب جديد':'تعديل الحساب'}</div>
    <label class="f" style="margin-top:0">اسم الحساب</label>
    <input id="acn" value="${esc(a.name)}" placeholder="مثلاً حساب المصنع">
    <label class="f">الرصيد دلوقتي</label>
    <input id="acb" inputmode="decimal" value="${a.bal||0}" placeholder="0">
    <label class="f">النوع</label>
    <div class="grid2">${ACC_KINDS.map(([v,l])=>`<div class="chip ${a.kind===v?'on':''}" data-act="accKind" data-k="${v}" style="height:40px">${l}</div>`).join('')}</div>
    <label class="f">الفلوس دي فلوسي؟</label>
    <div class="grid2">
      <div class="chip ${a.mine!==false?'on':''}" data-act="accOwn" data-v="1" style="height:40px">داخل في رصيدي</div>
      <div class="chip ${a.mine===false?'on':''}" data-act="accOwn" data-v="0" style="height:40px">مش فلوسي</div></div>
    <div class="muted" style="margin-top:6px">"مش فلوسي" يعني حساب بتديره بس مش ملكك (زي حساب المصنع): يفضل ظاهر في الجدول الأول بالرصيد، ومش بيتحسب في الكاش اللي تحت.</div>
    <button class="btn" style="margin-top:14px" data-act="accSave" data-id="${a.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="delAcc" data-id="${a.id}">امسح الحساب</button>`}
    <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">قفل</button>`);
}
function accSave(id){
  const name=$('#acn').value.trim(), bal=num($('#acb').value);
  if(!name) return toast('اكتب اسم الحساب');
  if(!Array.isArray(D.acc)) D.acc=[];
  const a=D.acc.find(v=>v.id===id);
  if(a){ a.name=name; a.bal=bal; a.kind=accKind; a.mine=accOwn; a.upd=todayISO(); }
  else D.acc.push({id:uid(),name,bal,kind:accKind,mine:accOwn,upd:todayISO()});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function sheetOut(o){
  const isNew=!o; o=o||{id:'',name:'',amt:0};
  sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">${isNew?'حاجة ليا بره':'تعديل'}</div>
    <label class="f" style="margin-top:0">الاسم</label>
    <input id="oun" value="${esc(o.name)}" placeholder="مثلاً فلوس ليا عند المصنع">
    <label class="f">المبلغ</label>
    <input id="oua" inputmode="decimal" value="${o.amt||0}" placeholder="0">
    <button class="btn" style="margin-top:14px" data-act="outSave" data-id="${o.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="delOut" data-id="${o.id}">امسح</button>`}
    <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">قفل</button>`);
}
function outSave(id){
  const name=$('#oun').value.trim(), amt=num($('#oua').value);
  if(!name) return toast('اكتب الاسم');
  if(!Array.isArray(D.out)) D.out=[];
  const o=D.out.find(v=>v.id===id);
  if(o){ o.name=name; o.amt=amt; } else D.out.push({id:uid(),name,amt});
  save(); closeSheet(); toast('اتحفظ'); render();
}
function sheetObl(o){
  const isNew=!o; o=o||{id:'',label:'',amt:0};
  sheet(`<div style="font-size:15px;font-weight:700;margin-bottom:10px">${isNew?'التزام شهري':'تعديل الالتزام'}</div>
    <label class="f" style="margin-top:0">الاسم</label>
    <input id="obl" value="${esc(o.label)}" placeholder="مثلاً الغسالة">
    <label class="f">المبلغ الشهري</label>
    <input id="oba" inputmode="decimal" value="${o.amt||0}" placeholder="0">
    <button class="btn" style="margin-top:14px" data-act="obSave" data-id="${o.id}">حفظ</button>
    ${isNew?'':`<button class="btn sec" style="margin-top:8px" data-act="delObl" data-id="${o.id}">امسح الالتزام</button>`}
    <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">قفل</button>`);
}
function obSave(id){
  const label=$('#obl').value.trim(), amt=num($('#oba').value);
  if(!label||!amt) return toast('اكتب الاسم والمبلغ');
  const m=month(mKey()); if(!Array.isArray(m.oblig)) m.oblig=[];
  const o=m.oblig.find(v=>v.id===id);
  if(o){ o.label=label; o.amt=amt; } else m.oblig.push({id:uid(),label,amt});
  save(); closeSheet(); toast('اتحفظ'); render();
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act, id=el.dataset.id;
  if(a==='accAdd'){ accKind='cash'; accOwn=true; sheetAcc(null); return; }
  if(a==='accEdit'){ const x=(D.acc||[]).find(v=>v.id===id); if(x){ accKind=x.kind||'cash'; accOwn=x.mine!==false; sheetAcc(x); } return; }
  if(a==='accOwn'){ accOwn=el.dataset.v==='1'; $$('[data-act="accOwn"]').forEach(c=>c.classList.toggle('on',(c.dataset.v==='1')===accOwn)); return; }
  if(a==='accKind'){ accKind=el.dataset.k; $$('[data-act="accKind"]').forEach(c=>c.classList.toggle('on',c.dataset.k===accKind)); return; }
  if(a==='accSave'){ accSave(id); return; }
  if(a==='delAcc'){ D.acc=(D.acc||[]).filter(v=>v.id!==id); save(); closeSheet(); render(); return; }
  if(a==='outAdd'){ sheetOut(null); return; }
  if(a==='outEdit'){ const x=(D.out||[]).find(v=>v.id===id); if(x) sheetOut(x); return; }
  if(a==='outSave'){ outSave(id); return; }
  if(a==='delOut'){ D.out=(D.out||[]).filter(v=>v.id!==id); save(); closeSheet(); render(); return; }
  if(a==='obAdd'){ sheetObl(null); return; }
  if(a==='obEdit'){ const m0=month(mKey()); const x=(m0.oblig||[]).find(v=>v.id===id); if(x) sheetObl(x); return; }
  if(a==='obSave'){ obSave(id); return; }
  if(a==='delObl'){ const m=month(mKey()); m.oblig=(m.oblig||[]).filter(v=>v.id!==id); save(); render(); return; }
});

/* ---------- استيراد أرقام من لينك (#/import?d=…) ---------- */
let IMP=null, IMPDONE=false;

function b64uDecode(s){
  s=String(s||'').replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4) s+='=';
  const bin=atob(s), by=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) by[i]=bin.charCodeAt(i);
  return new TextDecoder('utf-8').decode(by);
}
const IMP_STOP=['في','على','من','مع','حساب','حسابي','عندي'];
const IMP_ALIAS={'خزنه':'بيت'};
function impNorm(s){
  return String(s==null?'':s).toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[^\p{L}\p{N}]+/gu,' ')
    .replace(/\s+/g,' ').trim();
}
function impTokens(s){
  return impNorm(s).split(' ').filter(Boolean)
    .map(t=>t.replace(/^ال/,'')).map(t=>IMP_ALIAS[t]||t)
    .filter(t=>t&&IMP_STOP.indexOf(t)<0);
}
function impScore(a,b){
  const A=impTokens(a), B=impTokens(b);
  if(!A.length||!B.length) return 0;
  const sa=new Set(A), sb=new Set(B);
  if(sa.size===sb.size&&A.every(t=>sb.has(t))) return 100;
  const small=sa.size<=sb.size?sa:sb, big=sa.size<=sb.size?sb:sa;
  let ok=true; small.forEach(t=>{ if(!big.has(t)) ok=false; });
  return ok?(40+20*(small.size/big.size)):0;
}
function impBest(name,list){
  let best=null, bs=0, tie=false;
  list.forEach(x=>{
    const s=impScore(name,x);
    if(s>bs){ bs=s; best=x; tie=false; }
    else if(s===bs&&s>0&&x!==best){ tie=true; }
  });
  return (best&&!tie&&bs>0)?best:null;
}
function impSub(a,b){
  const A=impTokens(a), B=impTokens(b);
  if(!A.length||!B.length) return false;
  const sa=new Set(A), sb=new Set(B);
  return A.every(t=>sb.has(t))||B.every(t=>sa.has(t));
}
function impParse(){
  const q=ROUTE.q||'';
  const m=/(?:^|&)d=([^&]+)/.exec(q);
  if(!m) return null;
  let obj;
  try{ obj=JSON.parse(b64uDecode(decodeURIComponent(m[1]))); }catch(e){ return null; }
  if(!obj||typeof obj!=='object'||obj.v!==1) return null;
  const isN=x=>typeof x==='number'&&isFinite(x);
  const isS=x=>typeof x==='string'&&x.trim()!=='';
  const p={a:[],o:[],b:[],g:null};
  if(obj.a!=null){
    if(!Array.isArray(obj.a)) return null;
    for(const x of obj.a){
      if(!Array.isArray(x)||!isS(x[0])||!isN(x[1])) return null;
      const kind=(typeof x[2]==='string'?x[2]:'cash');
      if(['cash','bank','wallet','other'].indexOf(kind)<0) return null;
      p.a.push({name:x[0].trim(),bal:x[1],kind});
    }
  }
  if(obj.o!=null){
    if(!Array.isArray(obj.o)) return null;
    for(const x of obj.o){
      if(!Array.isArray(x)||!isS(x[0])||!isN(x[1])) return null;
      p.o.push({name:x[0].trim(),amt:x[1]});
    }
  }
  if(obj.b!=null){
    if(!Array.isArray(obj.b)) return null;
    for(const x of obj.b){
      if(!Array.isArray(x)||!isS(x[0])||!isN(x[1])) return null;
      p.b.push({label:x[0].trim(),amt:x[1]});
    }
  }
  if(obj.g!=null){
    if(!Array.isArray(obj.g)||obj.g.length!==3) return null;
    if(!isN(obj.g[0])||!isN(obj.g[1])||!isN(obj.g[2])) return null;
    if(obj.g[0]<=0||obj.g[1]<=0||obj.g[2]<=0) return null;
    p.g={grams:obj.g[0],karat:obj.g[1],price:obj.g[2]};
  }
  if(!p.a.length&&!p.o.length&&!p.b.length&&!p.g) return null;
  return p;
}
function impPlan(p){
  seedBalance();
  const ds=new Set(D.del||[]);
  const accs=(D.acc||[]).filter(x=>x&&!ds.has(x.id));
  const outs=(D.out||[]).filter(x=>x&&!ds.has(x.id));
  const m=month(mKey());
  const obl=(m.oblig||[]).filter(x=>x&&!ds.has(x.id));
  const plan={accounts:[],outs:[],obls:[],gold:null};
  plan.accounts=p.a.map(it=>{
    const hit=impBest(it.name,accs.map(a=>a.name||''));
    const tgt=hit?accs.find(a=>(a.name||'')===hit):null;
    return {name:it.name,bal:it.bal,kind:it.kind,target:tgt,same:tgt?num(tgt.bal)===it.bal:false};
  });
  plan.outs=p.o.map(it=>{
    const hit=impBest(it.name,outs.map(a=>a.name||''));
    const tgt=hit?outs.find(a=>(a.name||'')===hit):null;
    return {name:it.name,amt:it.amt,target:tgt,same:tgt?num(tgt.amt)===it.amt:false};
  });
  if(p.g){
    const same=(D.gold||[]).filter(g=>g&&num(g.karat)===p.g.karat);
    const t=same.length===1?same[0]:null;
    plan.gold={grams:p.g.grams,karat:p.g.karat,price:p.g.price,target:t,multi:same.length>1,
      same:!!(t&&num(t.grams)===p.g.grams&&num(t.price)===p.g.price)};
  }
  const insts=(D.tx||[]).filter(t=>t&&!t.paid&&t.kind==='install');
  plan.obls=p.b.map(it=>{
    let hit=obl.find(o=>impSub(it.label,o.label));
    if(hit) return {label:it.label,amt:it.amt,state:'covered',why:'مسجل عندك كالتزام شهري: «'+(hit.label||'')+'» بـ '+nf(num(hit.amt))};
    hit=insts.find(t=>impSub(it.label,t.desc||''));
    if(hit) return {label:it.label,amt:it.amt,state:'covered',why:'البرنامج حاسبه من الأقساط: «'+(hit.desc||'قسط')+'» بـ '+nf(num(hit.monthly))+' في الشهر'};
    hit=(m.fixed||[]).find(f=>impSub(it.label,f.label));
    if(!hit){ const fs=(m.fixed||[]).filter(f=>num(f.amt)===it.amt); hit=fs.length===1?fs[0]:null; }
    if(hit) return {label:it.label,amt:it.amt,state:'covered',why:'محسوب في المصاريف الثابتة: «'+(hit.label||'')+'» بـ '+nf(num(hit.amt))};
    return {label:it.label,amt:it.amt,state:'add',why:'هيتضاف كالتزام شهري'};
  });
  return plan;
}
function impLine(k,v,note,color){
  return '<div class="row"><span class="k">'+k+'</span><span class="v">'+v+'</span></div>'+
    '<div class="muted" style="margin:-6px 2px 9px'+(color?';color:'+color:'')+'">'+note+'</div>';
}
function sImport(){
  if(IMPDONE){
    return {title:'تم',sub:'',tab:'home',notab:true,html:
      '<div class="card pad" style="text-align:center;padding:30px 18px;margin-top:10px">'+
      '<div style="width:54px;height:54px;border-radius:50%;background:var(--greensoft);color:#2F6A59;display:flex;align-items:center;justify-content:center;margin:0 auto 12px">'+svg('check',28)+'</div>'+
      '<div style="font-size:17px;font-weight:800">تم</div>'+
      '<div class="muted" style="margin-top:6px">الأرقام اتسجلت. بنرجعك على «رصيدي»…</div></div>'};
  }
  const p=impParse();
  if(!p){
    return {title:'لينك الأرقام',sub:'',tab:'home',notab:true,html:
      '<div class="card pad" style="text-align:center;padding:28px 18px;margin-top:10px">'+
      '<div style="width:52px;height:52px;border-radius:50%;background:var(--redsoft);color:#A9472E;display:flex;align-items:center;justify-content:center;margin:0 auto 12px">'+svg('x',24)+'</div>'+
      '<div style="font-size:16px;font-weight:800">اللينك مش سليم</div>'+
      '<div class="muted" style="margin-top:8px">مفيش أي حاجة اتغيرت في البرنامج. لو اللينك اتقطع وانت بتنقله، خليه يتبعت تاني كامل.</div>'+
      '<button class="btn sec" style="margin-top:16px" data-act="go" data-to="home">رجوع للرئيسية</button></div>'};
  }
  const plan=impPlan(p);
  IMP={p,plan};
  const nAdd=plan.accounts.filter(a=>!a.target).length+plan.outs.filter(o=>!o.target).length+
    (plan.gold&&!plan.gold.target?1:0)+plan.obls.filter(o=>o.state==='add').length;
  const nUpd=plan.accounts.filter(a=>a.target&&!a.same).length+plan.outs.filter(o=>o.target&&!o.same).length+
    (plan.gold&&plan.gold.target&&!plan.gold.same?1:0);
  let html='<div class="card pad" style="background:#F4FAF7;border-color:#D9E7E0;margin-top:4px">'+
    '<div style="font-size:13px;font-weight:700;color:var(--green);display:flex;gap:6px;align-items:center">'+svg('shield',15)+'أرقام جاية من لينك</div>'+
    '<div class="muted" style="margin-top:6px">دي الأرقام اللي هتتسجل. مفيش حاجة بتتغير غير لما تضغط «تمام، ضيفهم».</div></div>';
  if(plan.accounts.length){
    html+='<div class="h2">الحسابات</div><div class="card pad">'+
      plan.accounts.map(a=>impLine(esc(a.name)+(a.target&&a.target.name!==a.name?' <span class="muted" style="font-size:10.5px">(عندك: '+esc(a.target.name)+')</span>':''),
        money(a.bal),
        a.target?(a.same?'الرقم نفسه عندك، مش هيتغير':'هيتحدّث من '+nf(a.target.bal)+' لـ '+nf(a.bal)):'حساب جديد هيتضاف',
        a.target&&a.same?'#8A968F':'#0E5344')).join('')+'</div>';
  }
  if(plan.outs.length){
    html+='<div class="h2">ليا بره</div><div class="card pad">'+
      plan.outs.map(o=>impLine(esc(o.name)+(o.target&&o.target.name!==o.name?' <span class="muted" style="font-size:10.5px">(عندك: '+esc(o.target.name)+')</span>':''),
        money(o.amt),
        o.target?(o.same?'الرقم نفسه عندك، مش هيتغير':'هيتحدّث من '+nf(o.target.amt)+' لـ '+nf(o.amt)):'هيتضاف للي ليا بره',
        o.target&&o.same?'#8A968F':'#8C6A2C')).join('')+'</div>';
  }
  if(plan.gold){
    const g=plan.gold;
    html+='<div class="h2">الذهب</div><div class="card pad">'+
      impLine(nf(g.grams)+' جرام عيار '+g.karat, money(g.grams*g.price),
        (g.target?(g.same?'نفس اللي عندك':'هيتحدّث'):(g.multi?'قطعة جديدة هتتضاف':'هيتضاف'))+
        ' · سعر الجرام '+nf(g.price)+' · سعر جرام 21 هيبقى '+nf(Math.round(g.price*21/g.karat)),
        g.target&&g.same?'#8A968F':'#8C6A2C')+'</div>';
  }
  if(plan.obls.length){
    html+='<div class="h2">الالتزامات</div><div class="card pad">'+
      plan.obls.map(o=>impLine(esc(o.label), money(o.amt),
        (o.state==='add'?'هيتضاف كالتزام شهري':'✓ '+o.why),
        o.state==='add'?'#A9472E':'#2F6A59')).join('')+'</div>'+
      '<div class="muted" style="margin:7px 4px 0">اللي مكتوب جنبه ✓ البرنامج حاسبه خلاص، ومش هيتضاف تاني عشان مايتحسبش مرتين.</div>';
  }
  html+='<div class="muted" style="text-align:center;padding:12px 4px 0">'+
    (nAdd||nUpd?('هيتضاف '+nAdd+' · هيتحدّث '+nUpd):'كله عندك بنفس الأرقام، مفيش حاجة هتتغير')+'</div>'+
    '<button class="btn" style="margin-top:10px" data-act="impOk">تمام، ضيفهم</button>'+
    '<button class="btn sec" style="margin-top:8px" data-act="impCancel">إلغاء</button>';
  return {title:'أرقام من لينك',sub:'راجع قبل ما تتسجل',tab:'home',notab:true,html};
}
function impApply(){
  if(!IMP) return;
  const plan=IMP.plan;
  if(!Array.isArray(D.acc)) D.acc=[];
  if(!Array.isArray(D.out)) D.out=[];
  if(!Array.isArray(D.gold)) D.gold=[];
  const m=month(mKey()); if(!Array.isArray(m.oblig)) m.oblig=[];
  plan.accounts.forEach(a=>{
    if(a.target){ if(num(a.target.bal)!==a.bal){ a.target.bal=a.bal; a.target.upd=todayISO(); } }
    else D.acc.push({id:uid(),name:a.name,bal:a.bal,kind:a.kind,mine:true,upd:todayISO()});
  });
  plan.outs.forEach(o=>{
    if(o.target){ if(num(o.target.amt)!==o.amt) o.target.amt=o.amt; }
    else D.out.push({id:uid(),name:o.name,amt:o.amt});
  });
  if(plan.gold){
    const g=plan.gold;
    if(g.target){ g.target.grams=g.grams; g.target.karat=g.karat; g.target.price=g.price; if(!g.target.date) g.target.date=todayISO(); }
    else D.gold.push({id:uid(),grams:g.grams,karat:g.karat,price:g.price,date:todayISO()});
    const p21=Math.round(g.price*21/g.karat*1000)/1000;
    if(num(D.settings.goldPrice21)!==p21) D.settings.goldPrice21=p21;
  }
  plan.obls.filter(o=>o.state==='add').forEach(o=>{ m.oblig.push({id:uid(),label:o.label,amt:o.amt}); });
  save();
  IMPDONE=true; render();
  setTimeout(()=>{ IMPDONE=false; IMP=null; go('balance'); },1700);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]'); if(!el) return;
  const a=el.dataset.act;
  if(a==='impOk'){ impApply(); return; }
  if(a==='impCancel'){ IMP=null; IMPDONE=false; go('balance'); return; }
});
