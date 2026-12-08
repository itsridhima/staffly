
(function(){
"use strict";
var CFG=window.STAFFLY||{};
var sb=window.supabase?window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true}}):null;
/* ------------ icons (Lucide-style, 2px outline) ------------ */
var P={
back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',next:'<path d="m9 18 6-6-6-6"/>',down:'<path d="m6 9 6 6 6-6"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
check:'<path d="M20 6 9 17l-5-5"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
calc:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 15l2.5 2.5L16 13"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',
pct:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
phone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
bank:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
store:'<path d="M3 9l1-5h16l1 5M3 9h18M3 9v11h18V9M9 20v-6h6v6"/>',
bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0"/>',
coffee:'<path d="M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
chef:'<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1ZM6 17h12"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M9 13h6M9 17h6"/>',
edit:'<path d="M12 20h9M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'
};
function ic(n,s){s=s||22;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});}
function rs(n){return '₹'+Number(n).toLocaleString('en-IN');}

/* ------------ data ------------ */
var ROLES=[
 {id:'cm',name:'Counter Manager',icon:'store',live:true},
 {id:'sh',name:'Store Helper',icon:'bag'},
 {id:'ca',name:'Cashier',icon:'card'},
 {id:'cf',name:'Café Helper',icon:'coffee'},
 {id:'wa',name:'Waiter',icon:'utensils'},
 {id:'kh',name:'Kitchen Helper',icon:'chef'}];
var QS=[
 {k:'shift',t:'Shift',q:'Which shift do you need covered?',o:['Morning','Evening','Full day','Rotational']},
 {k:'cashier',t:'Cashier skills',q:'Do they need cashier skills?',o:['Yes','No']},
 {k:'billing',t:'Billing setup',q:'What billing setup do you use?',o:['POS machine','Billing software','Manual billing','Not sure yet']},
 {k:'langs',t:'Languages',q:'Which languages should they speak?',m:true,o:['Kannada','Hindi','English','Tamil','Telugu']},
 {k:'exp',t:'Experience',q:'How much experience should they have?',o:['Fresher','1 to 3 years','3+ years']}];
var SKILLS=[
 ['calc','Billing and cash handling','Counter billing, cash and change, day-end tally'],
 ['user','Customer handling','Greeting, queries, complaints and returns'],
 ['phone','POS and billing tools','Basic use of a billing machine or software'],
 ['list','Stock and shelf basics','Counting, restocking and keeping the counter tidy'],
 ['clock','Opening and closing routine','Store set-up, shutdown and handover'],
 ['shield','Reliability','Punctual, in uniform and follows the owner’s instructions']];
var SLOTS=['09:00 AM','11:00 AM','02:00 PM','04:00 PM'];
var PRICE={charges:10000,wage:20000,coupon:500}; /* SAMPLE figures only. Fee structure is under review. */
var SLOT_OFF='11:00 AM';
var METHODS=[['UPI','phone'],['Card','card'],['Net banking','bank']];

/* ------------ state ------------ */
var S={stack:[{n:'splash'}],user:null,ans:{langs:[]},qi:0,fix:false,date:null,time:null,gender:'No preference',
  addr:{name:'Sample Café',line:'12th Main Road, Bengaluru'},coupon:false,tc:false,bookings:[],failPay:false,method:'UPI',cur:null,notify:{},mode:'login',email:'',uid:null,dir:'fwd'};
var app=document.getElementById('app'),layer=document.getElementById('layer'),toastEl=document.getElementById('toast'),timer=null;

function ymd(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x;}
function rowToBooking(r){return {id:r.booking_code,role:r.role,ans:r.answers,date:new Date(r.start_date+'T00:00:00'),time:r.time_slot,gender:r.gender_pref,addr:r.address,total:r.total,method:r.payment_method};}
function code(){var a=new Uint32Array(1);crypto.getRandomValues(a);return 'STB-'+a[0].toString(36).toUpperCase().padStart(6,'0').slice(0,6);}
function friendly(e){var m=(e&&e.message)||'Something went wrong.';
  if(/invalid login/i.test(m))return 'Email or password is not right.';
  if(/already registered|already been registered/i.test(m))return 'That email already has an account. Log in instead.';
  if(/not confirmed/i.test(m))return 'Confirm your email first. Check your inbox.';
  if(/rate limit|too many/i.test(m))return 'Too many tries. Wait a minute and try again.';
  if(/password/i.test(m)&&/short|least|weak/i.test(m))return 'Use a stronger password with at least 8 characters.';
  return m;}
function enter(user,isNew){
  return Promise.all([sb.from('profiles').select('staffly_id,address').eq('id',user.id).single(),sb.from('bookings').select('*').order('created_at',{ascending:false})]).then(function(r){
    if(r[0].error)throw r[0].error;
    S.uid=user.id;S.user=r[0].data.staffly_id;if(r[0].data.address)S.addr=r[0].data.address;
    S.bookings=(r[1].data||[]).map(rowToBooking);
    if(isNew)reset('welcome');else reset('home');});}
/* ------------ helpers ------------ */
function cur(){return S.stack[S.stack.length-1];}
function go(n,p){S.dir='fwd';S.stack.push({n:n,p:p||{}});try{history.pushState(null,'')}catch(e){}render();}
function rep(n,p){S.dir='fwd';S.stack[S.stack.length-1]={n:n,p:p||{}};render();}
function reset(n,p){S.dir='fwd';S.stack=[{n:n,p:p||{}}];render();}
function pop(){if(S.stack.length>1){S.stack.pop();S.dir='back';render();}}
function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){toastEl.classList.remove('on')},1900);}
function closeSheet(){layer.innerHTML='';}
function sheet(h){layer.innerHTML='<div class="sbd" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>'+h+'</div>';}
function top(t,right){return '<div class="top"><button class="ib glass" data-act="back" aria-label="Back">'+ic('back')+'</button><div class="tt">'+t+'</div>'+(right||'<div class="ib ghost"></div>')+'</div>';}
function nav(a){var items=[['home','home','Home'],['bookings','list','Bookings'],['profile','user','Profile']];
  return '<nav class="nav glass" aria-label="Main">'+items.map(function(i){return '<button data-act="tab" data-v="'+i[0]+'" aria-label="'+i[2]+'" '+(a===i[0]?'aria-current="page"':'')+'>'+ic(i[1],22)+'<span>'+i[2]+'</span></button>'}).join('')+'</nav>';}
function mkId(){return 'STF-'+String(Math.floor(10000+Math.random()*89999));}
function fmtDate(d){return d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});}
function dates(){var a=[],t=new Date();for(var i=1;i<=7;i++){var d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);a.push(d);}return a;}
function ansText(k){var v=S.ans[k];if(k==='langs')return v&&v.length?v.join(', '):'';return v||'';}
function missing(){var m=[];QS.forEach(function(q,i){if(!ansText(q.k))m.push({id:'q'+i,l:q.t,d:'Requirement question '+(i+1)});});
  if(!S.date)m.push({id:'date',l:'Start date',d:'Pick a date on the summary'});
  if(!S.time)m.push({id:'time',l:'Time slot',d:'Pick a slot on the summary'});
  if(!S.tc)m.push({id:'tc',l:'Terms and conditions',d:'Tick the checkbox to continue'});
  if(!S.addr.line)m.push({id:'loc',l:'Location',d:'Add your store address'});
  return m;}
function total(){return PRICE.charges-(S.coupon?PRICE.coupon:0);}
function demoFill(all){S.ans={shift:'Full day',cashier:'Yes',billing:'POS machine',langs:['Kannada','English'],exp:'1 to 3 years'};
  if(all){S.date=dates()[1];S.time='02:00 PM';S.tc=true;}}

/* ------------ screens ------------ */
var SC={};
SC.splash=function(){return '<div class="scr splash"><div class="wm">staffly</div><p>Verified frontline staff</p></div>';};
SC.login=function(){var su=S.mode==='signup';
  return '<div class="scr"><div class="aura"></div><div class="body foot" style="padding-top:calc(env(safe-area-inset-top) + 56px);gap:22px"><div class="wm" style="font-size:30px">staffly</div>'
  +'<div style="display:grid;gap:8px;margin-top:14px"><h1 class="big">'+(su?'Create your account.':'Hello again.')+'</h1><p class="sub">'+(su?'Sign up to find, verify and place frontline staff for your store.':'Log in to find, verify and place frontline staff for your store.')+'</p></div>'
  +'<div class="seg" role="group" aria-label="Log in or sign up" style="align-self:flex-start"><button data-act="mode" data-v="login" aria-pressed="'+!su+'">Log in</button><button data-act="mode" data-v="signup" aria-pressed="'+su+'">Sign up</button></div>'
  +'<div style="display:grid;gap:14px"><div class="fld"><label for="em" class="lbl">Email</label><div class="in"><input id="em" type="email" autocomplete="email" inputmode="email" placeholder="you@yourstore.com" value="'+esc(S.email||'')+'"></div></div>'
  +'<div class="fld"><label for="pw" class="lbl">Password</label><div class="in"><input id="pw" type="password" autocomplete="'+(su?'new-password':'current-password')+'" placeholder="'+(su?'At least 8 characters':'Your password')+'"></div></div>'
  +'<div class="err" id="lerr" style="visibility:hidden">'+ic('alert',18)+'<span>.</span></div></div>'
  +'<button class="btn" id="go" data-act="auth">'+(su?'Create account':'Log in')+'</button>'
  +'<p class="sub" style="margin-top:auto;font-size:12.5px;text-align:center">By continuing you agree to the Staffly terms. [VERIFY wording]</p></div></div>';};
SC.welcome=function(){return '<div class="scr"><div class="aura"></div><div class="body foot" style="justify-content:center;gap:22px;padding-top:40px">'
  +'<div class="done">'+ic('check',46)+'</div><div style="text-align:center;display:grid;gap:8px"><h1 class="big">You are in.</h1><p class="sub">Your account is ready.</p></div>'
  +'<div class="card g" style="text-align:center;padding:22px"><span class="lbl">Your Staffly ID</span><div style="font-size:34px;font-weight:800;letter-spacing:-.03em;color:var(--ink);font-variant-numeric:tabular-nums">'+S.user+'</div><p class="sub" style="font-size:13px">Shown on every booking you make.</p></div>'
  +'</div><div class="footer"><button class="btn" data-act="toHome">Continue</button></div></div>';};
SC.home=function(){return '<div class="scr"><div class="aura"></div><div class="body wnav">'
  +'<div class="row sb"><button class="loc glass" data-act="toast" data-v="Bengaluru is our launch city">'+ic('pin',18)+'<span><small>Location</small>Bengaluru</span>'+ic('down',16)+'</button><button class="ib glass" data-act="toast" data-v="No new notifications" aria-label="Notifications">'+ic('bell')+'</button></div>'
  +'<div class="hero"><b>Reliable staff for your store.</b><p>We find, verify and train them. If one leaves, we replace them.</p><div class="chips"><span class="chip">'+ic('shield',15)+'Verified</span><span class="chip">'+ic('check',15)+'Trained</span></div></div>'
  +'<h2>Choose a service</h2><div class="svcs">'
  +'<button class="svc glass" data-act="instant"><span class="ico">'+ic('zap',22)+'</span><span><b>Instant Service</b><small>Short-notice staff</small></span><span class="pill out">Coming soon</span></button>'
  +'<button class="svc dark" data-act="sched"><span class="ico">'+ic('cal',22)+'</span><span><b>Scheduled Service</b><small>Pick a role and a date</small></span><span class="pill" style="background:var(--on-ink);color:var(--ink)">Book now</span></button></div>'
  +'<h2>How it works</h2><div class="steps"><div><span class="sq">1</span><span><b>Find</b><small>We source candidates for your role</small></span></div><div><span class="sq">2</span><span><b>Verify and train</b><small>ID checks and basic counter training</small></span></div><div><span class="sq">3</span><span><b>Replace</b><small>Free replacement while you are covered</small></span></div></div>'
  +'</div>'+nav('home')+'</div>';};
SC.roles=function(){return '<div class="scr"><div class="aura"></div>'+top('Choose a role')+'<div class="body"><p class="sub">Scheduled Service. Pick the role you want to hire.</p><div class="roles">'
  +ROLES.map(function(r){return '<button class="role '+(r.live?'live':'soon')+'" data-act="role" data-v="'+r.id+'"><span class="ico">'+ic(r.icon,24)+'</span><span><b>'+r.name+'</b>'+(r.live?'<span class="pill fill">Available</span>':'<span class="pill out">Coming soon</span>')+'</span></button>'}).join('')
  +'</div></div></div>';};
SC.soon=function(p){var k=p.name,on=S.notify[k];return '<div class="scr"><div class="aura"></div>'+top('')+'<div class="cs"><div class="rings"><i class="glass">'+ic(p.icon||'clock',44)+'</i></div><span class="pill soft">Coming soon</span><h1 style="font-size:30px">'+esc(k)+'</h1><p class="sub">We are still building this. It is not available yet.</p></div>'
  +'<div class="footer" style="padding-bottom:30px"><button class="btn '+(on?'sec':'')+'" data-act="notify" data-v="'+esc(k)+'">'+(on?ic('check',20)+' We will let you know':'Notify me')+'</button><button class="btn line" data-act="back">Go back</button></div></div>';};
SC.cm=function(){return '<div class="scr"><div class="aura"></div>'+top('Counter Manager')+'<div class="body foot">'
  +'<div class="card g" style="padding:22px;gap:14px"><div class="row"><span class="ico" style="width:60px;height:60px;border-radius:18px;background:var(--ink);color:var(--on-ink);display:grid;place-items:center">'+ic('store',30)+'</span><div><h2 style="font-size:22px;letter-spacing:-.03em">Counter Manager</h2><span class="pill fill" style="margin-top:6px">'+ic('shield',14)+'Experience verified</span></div></div>'
  +'<p>Runs your billing counter. Handles cash, customers and the daily close, so you can step away from the shop floor.</p></div>'
  +'<h2>What is included</h2><div class="card">'
  +[['user','Sourcing','We find candidates through the channels owners already use'],['shield','ID and background checks','Checked before they are placed [VERIFY scope]'],['calc','Basic training','Billing, cash handling and customer handling'],['help','Free replacement','If they leave while you are covered, we replace them']].map(function(i){return '<div class="li"><span class="ico">'+ic(i[0],20)+'</span><span><b>'+i[1]+'</b><small>'+i[2]+'</small></span></div>'}).join('')
  +'</div></div><div class="footer glassbar"><button class="btn" data-act="addRole">'+ic('plus',20)+' Add role</button></div></div>';};
SC.quest=function(){var q=QS[S.qi],last=S.qi===QS.length-1,v=S.ans[q.k];
  var ok=q.m?(v&&v.length):v;
  return '<div class="scr"><div class="aura"></div>'+top('Your requirements','<span class="sub" style="width:42px;text-align:right;font-weight:600">'+(S.qi+1)+'/'+QS.length+'</span>')
  +'<div class="prog" style="margin-top:6px">'+QS.map(function(_,i){return '<i class="'+(i<=S.qi?'on':'')+'"></i>'}).join('')+'</div>'
  +'<div class="body foot" style="padding-top:22px"><h1 style="font-size:28px">'+q.q+'</h1>'+(q.m?'<p class="sub" style="margin-top:-8px">Select all that apply.</p>':'')
  +'<div style="display:grid;gap:10px">'+q.o.map(function(o){var on=q.m?(v||[]).indexOf(o)>-1:v===o;return '<button class="opt '+(q.m?'m':'')+'" data-act="opt" data-v="'+esc(o)+'" aria-pressed="'+on+'"><span class="mk">'+ic('check',14)+'</span>'+o+'</button>'}).join('')+'</div></div>'
  +'<div class="footer"><button class="btn" data-act="qnext" '+(ok?'':'disabled')+'>'+(last?(S.fix?'Back to summary':'Review skills'):'Next')+'</button><button class="link" data-act="qskip" style="text-align:center">Skip for now</button></div></div>';};
SC.skills=function(){return '<div class="scr"><div class="aura"></div>'+top('Skills and specs')+'<div class="body foot"><div style="display:grid;gap:6px"><h1 style="font-size:28px">What to expect.</h1><p class="sub">Standard skills for a Counter Manager. Every candidate is trained on the basics before they start.</p></div>'
  +'<div class="card">'+SKILLS.map(function(s){return '<div class="li"><span class="ico">'+ic(s[0],20)+'</span><span><b>'+s[1]+'</b><small>'+s[2]+'</small></span></div>'}).join('')+'</div>'
  +'<div class="card g"><span class="lbl">Your requirements</span><div class="chips">'+QS.map(function(q){var t=ansText(q.k);return t?'<span class="tag">'+esc(q.t)+': '+esc(t)+'</span>':'<span class="tag req">'+esc(q.t)+': Required</span>'}).join('')+'</div></div></div>'
  +'<div class="footer glassbar"><button class="btn" data-act="toSummary">Continue to summary</button></div></div>';};
SC.summary=function(){var m=missing();
  return '<div class="scr"><div class="aura"></div>'+top('Booking summary')+'<div class="body foot">'
  +'<div class="note">'+ic('alert',18)+'<span>Sample figures for this prototype. Fees are under review.</span></div>'
  +'<div class="card g"><div class="row sb"><div class="row"><span class="ico" style="width:44px;height:44px;border-radius:14px;background:var(--ink);color:var(--on-ink);display:grid;place-items:center">'+ic('store',22)+'</span><div><b style="color:var(--ink);font-size:16px">Counter Manager</b><div class="sub" style="font-size:12.5px">Scheduled Service</div></div></div><button class="link" data-act="editReq">Edit</button></div>'
  +'<div class="chips">'+QS.map(function(q){var t=ansText(q.k);return t?'<span class="tag">'+esc(t)+'</span>':'<button class="tag req" data-act="fix" data-v="q'+QS.indexOf(q)+'">'+esc(q.t)+': Required</button>'}).join('')+'</div></div>'
  +'<div class="card"><div class="kv"><span>Estimated salary</span><b>'+rs(PRICE.wage)+' / month</b></div><p class="sub" style="font-size:12.5px;margin-top:-6px">Paid by you directly to the worker. Staffly takes none of it.</p></div>'
  +'<div class="card" id="f-loc"><div class="row sb"><div class="li"><span class="ico">'+ic('pin',20)+'</span><span><b>'+(S.addr.line?esc(S.addr.name):'Add store address')+'</b><small>'+(S.addr.line?esc(S.addr.line):'A location is needed to place staff')+'</small></span></div><button class="link" data-act="editAddr">'+(S.addr.line?'Edit':'Add')+'</button></div></div>'
  +'<div class="card" id="f-date"><span class="lbl">Start date</span><div class="dates">'+dates().map(function(d,i){var on=S.date&&S.date.getTime()===d.getTime();return '<button class="date" data-act="date" data-v="'+i+'" aria-pressed="'+on+'"><small>'+d.toLocaleDateString('en-IN',{weekday:'short'})+'</small><b>'+d.getDate()+'</b><small>'+d.toLocaleDateString('en-IN',{month:'short'})+'</small></button>'}).join('')+'</div></div>'
  +'<div class="card" id="f-time"><span class="lbl">Time slot</span><div class="slots">'+SLOTS.map(function(t){return '<button class="slot" data-act="time" data-v="'+t+'" aria-pressed="'+(S.time===t)+'" '+(t===SLOT_OFF?'disabled':'')+'>'+t+'</button>'}).join('')+'</div></div>'
  +'<div class="card"><span class="lbl">Gender preference</span><div class="slots">'+['No preference','Male','Female'].map(function(g){return '<button class="slot" data-act="gender" data-v="'+g+'" aria-pressed="'+(S.gender===g)+'">'+g+'</button>'}).join('')+'</div></div>'
  +'<div class="card"><span class="lbl">Coupon code</span>'+(S.coupon?'<div class="row sb"><div class="li"><span class="ico">'+ic('pct',20)+'</span><span><b>STAFFLY applied</b><small>Sample discount '+rs(PRICE.coupon)+'</small></span></div><button class="link" data-act="rmCoupon">Remove</button></div>'
    :'<div class="cp"><input id="cpi" placeholder="Enter code" aria-label="Coupon code" maxlength="12"><button data-act="applyCoupon">Apply</button></div><span class="sub" style="font-size:12.5px" id="cpm">Try STAFFLY</span>')+'</div>'
  +'<div class="card"><div class="kv"><span>Booking charges</span><b>'+rs(PRICE.charges)+'</b></div>'+(S.coupon?'<div class="kv"><span>Coupon</span><b>− '+rs(PRICE.coupon)+'</b></div>':'')+'<div class="hr"></div><div class="total"><span>Total</span><b>'+rs(total())+'</b></div></div>'
  +'<div id="f-tc"><button class="chk" data-act="tc" aria-pressed="'+S.tc+'"><span class="bx">'+ic('check',15)+'</span><span>I agree to the <span class="link" data-act="terms" style="font-size:14px">terms and conditions</span> and the replacement policy.</span></button></div>'
  +'</div><div class="footer glassbar"><button class="btn" data-act="payNow">Pay Now · '+rs(total())+'</button></div></div>';};
SC.pay=function(){return '<div class="scr"><div class="aura"></div>'+top('Payment')+'<div class="body foot"><div style="display:grid;gap:8px"><span class="lbl">Amount to pay</span><div class="amt">'+rs(total())+'</div><p class="sub">Counter Manager · '+(S.date?fmtDate(S.date):'')+'</p></div>'
  +'<span class="lbl" style="margin-top:6px">Pay with</span><div style="display:grid;gap:10px">'+METHODS.map(function(m){return '<button class="meth" data-act="method" data-v="'+m[0]+'" aria-pressed="'+(S.method===m[0])+'">'+ic(m[1],22)+m[0]+'<span class="mk">'+ic('check',13)+'</span></button>'}).join('')+'</div>'
  
  +'<p class="sub" style="font-size:12.5px;display:flex;gap:8px;align-items:center">'+ic('lock',16)+'Demo payment. No real money moves.</p></div><div class="footer glassbar"><button class="btn" data-act="doPay">Pay '+rs(total())+'</button></div></div>';};
SC.payfail=function(){return '<div class="scr"><div class="aura"></div><div class="body foot" style="justify-content:center;gap:20px;text-align:center"><div class="done" style="background:var(--fog);color:var(--ink)">'+ic('x',46)+'</div><h1 class="big">Payment failed.</h1><p class="sub">No money was taken. Try again or choose a different method.</p></div>'
  +'<div class="footer"><button class="btn" data-act="retry">Try again</button><button class="btn line" data-act="retry">Change method</button></div></div>';};
SC.paid=function(){var b=S.cur;return '<div class="scr"><div class="aura"></div><div class="body foot" style="justify-content:center;gap:20px;text-align:center"><div class="done">'+ic('check',46)+'</div><h1 class="big">Booking confirmed.</h1><p class="sub">We have started sourcing your Counter Manager.</p>'
  +'<div class="card g" style="padding:20px"><span class="lbl">Booking ID</span><div style="font-size:30px;font-weight:800;letter-spacing:-.03em;color:var(--ink)">'+b.id+'</div></div></div>'
  +'<div class="footer"><button class="btn" data-act="toBookings">Go to Bookings</button></div></div>';};
SC.bookings=function(){var L=S.bookings;return '<div class="scr"><div class="aura"></div><div class="body wnav"><h1 style="font-size:30px;margin-top:6px">Bookings</h1>'
  +(L.length?L.map(function(b){return '<button class="bk" data-act="detail" data-v="'+b.id+'"><div class="row sb"><b>'+esc(b.role)+'</b><span class="pill fill">Confirmed</span></div><small>'+b.id+' · '+fmtDate(b.date)+', '+b.time+'</small><div class="row sb"><small>'+esc(b.addr.name)+'</small><b style="font-size:15px">'+rs(b.total)+'</b></div></button>'}).join('')
   :'<div class="cs" style="padding-bottom:0"><div class="rings" style="width:110px;height:110px"><i class="glass" style="width:76px;height:76px">'+ic('list',32)+'</i></div><h2 style="font-size:22px">No bookings yet</h2><p class="sub">Your confirmed bookings will show up here.</p><button class="btn" style="width:auto;padding:0 28px" data-act="tab" data-v="home">Book a role</button></div>')
  +'</div>'+nav('bookings')+'</div>';};
SC.details=function(){var b=S.bookings.filter(function(x){return x.id===cur().p.id})[0]||S.cur;
  return '<div class="scr"><div class="aura"></div>'+top('Booking details')+'<div class="body foot">'
  +'<div class="card g" style="padding:20px"><div class="row sb"><span class="lbl">Booking ID</span><span class="pill fill">Confirmed</span></div><div style="font-size:32px;font-weight:800;letter-spacing:-.035em;color:var(--ink)">'+b.id+'</div><div class="sub">'+esc(b.role)+' · Scheduled Service</div></div>'
  +'<div class="card"><span class="lbl">Requirements</span><div class="chips">'+QS.map(function(q){return '<span class="tag">'+esc(Array.isArray(b.ans[q.k])?b.ans[q.k].join(', '):b.ans[q.k])+'</span>'}).join('')+'</div></div>'
  +'<div class="card"><div class="kv"><span>Start date</span><b>'+fmtDate(b.date)+'</b></div><div class="kv"><span>Time slot</span><b>'+b.time+'</b></div><div class="kv"><span>Gender preference</span><b>'+esc(b.gender)+'</b></div><div class="kv"><span>Location</span><b>'+esc(b.addr.name)+'<br><span style="font-weight:400;color:var(--mut);font-size:13px">'+esc(b.addr.line)+'</span></b></div></div>'
  +'<div class="card"><div class="kv"><span>Estimated salary</span><b>'+rs(PRICE.wage)+' / month</b></div><div class="kv"><span>Paid via '+esc(b.method)+'</span><b>'+rs(b.total)+'</b></div></div>'
  +'<div class="card"><span class="lbl">Progress</span><div class="tl"><div class="ok"><i>'+ic('check',13)+'</i><span><b>Booked</b><small>Payment received</small></span></div><div><i></i><span><b>Sourcing</b><small>Finding candidates</small></span></div><div><i></i><span><b>Verification and training</b><small>ID checks and basic training</small></span></div><div><i></i><span><b>Worker starts</b><small>On '+fmtDate(b.date)+'</small></span></div></div></div>'
  +'<button class="btn sec" data-act="toast" data-v="Support is coming soon">'+ic('help',20)+' Need help with this booking</button></div></div>';};
SC.profile=function(){var dark=document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  return '<div class="scr"><div class="aura"></div><div class="body wnav"><h1 style="font-size:30px;margin-top:6px">Profile</h1>'
  +'<div class="card g" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:16px;padding:18px"><div class="avatar">s.</div><div><span class="lbl">Staffly ID</span><div style="font-size:22px;font-weight:800;letter-spacing:-.03em;color:var(--ink)">'+S.user+'</div></div></div>'
  +'<div class="card"><div class="row sb"><div class="li"><span class="ico">'+ic(dark?'moon':'sun',20)+'</span><span><b>Appearance</b><small>'+(dark?'Dark':'Light')+' mode</small></span></div><div class="seg"><button data-theme-set="light" aria-pressed="'+!dark+'">Light</button><button data-theme-set="dark" aria-pressed="'+dark+'">Dark</button></div></div></div>'
  +'<div class="card"><button class="li" data-act="editAddr" style="width:100%"><span class="ico">'+ic('pin',20)+'</span><span style="flex:1"><b>Store address</b><small>'+esc(S.addr.line||'Not added')+'</small></span>'+ic('next',18)+'</button><div class="hr"></div>'
  +'<button class="li" data-act="toast" data-v="Support is coming soon" style="width:100%"><span class="ico">'+ic('help',20)+'</span><span style="flex:1"><b>Help</b><small>Talk to the Staffly team</small></span>'+ic('next',18)+'</button></div>'
  +'<button class="btn line" data-act="logout">'+ic('out',20)+' Log out</button></div>'+nav('profile')+'</div>';};

/* ------------ render ------------ */
function render(){closeSheet();var c=cur();clearTimeout(timer);
  var h=SC[c.n](c.p||{});if(S.dir==='back')h=h.replace('class="scr','class="scr back');app.innerHTML=h;
  document.getElementById('phone').classList.toggle('sp',c.n==='splash');
  if(c.n==='login')bindLogin();
}
function lerr(m){var e=document.getElementById('lerr');if(!e)return;e.querySelector('span').textContent=m||'.';e.style.visibility=m?'visible':'hidden';}
function bindLogin(){var em=document.getElementById('em'),pw=document.getElementById('pw');if(!em)return;
  em.addEventListener('input',function(){S.email=em.value;lerr('');});pw.addEventListener('input',function(){lerr('');});
  [em,pw].forEach(function(el){el.addEventListener('keydown',function(e){if(e.key==='Enter')A.auth();});});}
/* ------------ actions ------------ */
var A={
 closeSheet:closeSheet,back:function(){var c=cur();if(c.n==='quest'&&!S.fix&&S.qi>0){S.qi--;S.dir='back';render();return;}if(c.n==='quest')S.fix=false;pop();},
 toast:function(v){toast(v);},
 mode:function(v){S.mode=v;render();},
 auth:function(){var em=document.getElementById('em').value.trim(),pw=document.getElementById('pw').value,su=S.mode==='signup',btn=document.getElementById('go');S.email=em;
   if(!sb){lerr('Could not load the sign-in service. Check your connection and reload.');return;}
   if(!/^\S+@\S+\.\S+$/.test(em)){lerr('Enter a valid email address.');return;}
   if(pw.length<8){lerr(su?'Use at least 8 characters for your password.':'Enter your password. It has at least 8 characters.');return;}
   btn.disabled=true;btn.textContent=su?'Creating account...':'Logging in...';lerr('');
   var p=su?sb.auth.signUp({email:em,password:pw}):sb.auth.signInWithPassword({email:em,password:pw});
   p.then(function(r){
     if(r.error)throw r.error;
     if(!r.data.session){S.mode='login';render();toast('Account created. Confirm your email, then log in.');return;}
     return enter(r.data.user,su);
   }).catch(function(e){var b=document.getElementById('go');if(b){b.disabled=false;b.textContent=su?'Create account':'Log in';}lerr(friendly(e));});},
 toHome:function(){reset('home');},
 tab:function(v){reset(v);},
 instant:function(){go('soon',{name:'Instant Service',icon:'zap'});},
 sched:function(){go('roles');},
 role:function(v){var r=ROLES.filter(function(x){return x.id===v})[0];if(r.live)go('cm');else go('soon',{name:r.name,icon:r.icon});},
 notify:function(v){S.notify[v]=!S.notify[v];keep();},
 addRole:function(){S.fix=false;S.qi=0;go('quest');},
 opt:function(v){var q=QS[S.qi];if(q.m){var a=S.ans[q.k]||[],i=a.indexOf(v);if(i>-1)a.splice(i,1);else a.push(v);S.ans[q.k]=a;}else S.ans[q.k]=v;keep();},
 qnext:function(){if(S.qi<QS.length-1){S.qi++;render();}else{if(S.fix){S.fix=false;pop();}else go('skills');}},
 qskip:function(){A.qnext();},
 toSummary:function(){go('summary');},
 editReq:function(){S.fix=true;S.qi=0;go('quest');},
 fix:function(v){closeSheet();if(v.charAt(0)==='q'){S.fix=true;S.qi=+v.slice(1);go('quest');return;}
   var id={date:'f-date',time:'f-time',tc:'f-tc',loc:'f-loc'}[v],el=document.getElementById(id);if(v==='loc'){A.editAddr();return;}
   if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}},
 date:function(v){S.date=dates()[+v];keep();},time:function(v){S.time=v;keep();},gender:function(v){S.gender=v;keep();},
 tc:function(){S.tc=!S.tc;keep();},
 terms:function(){sheet('<h2>Terms and conditions</h2><p class="sub">[VERIFY] The terms, the replacement policy and the employer structure are still to be finalised with a lawyer. This is placeholder text for the prototype.</p><button class="btn" data-act="closeSheet">Got it</button>');},
 applyCoupon:function(){var v=document.getElementById('cpi').value.trim().toUpperCase();if(v==='STAFFLY'){S.coupon=true;keep();}else{var m=document.getElementById('cpm');m.textContent=v?'That code is not valid. Check it and try again.':'Enter a code first.';m.style.color='var(--ink)';m.style.fontWeight='600';}},
 rmCoupon:function(){S.coupon=false;keep();},
 editAddr:function(){sheet('<h2>Store location</h2><div class="fld"><label for="an">Store name</label><input id="an" value="'+esc(S.addr.name)+'" placeholder="e.g. Sample Café"></div><div class="fld"><label for="al">Address</label><input id="al" value="'+esc(S.addr.line)+'" placeholder="Street, area, Bengaluru"></div><p class="sub" style="font-size:12.5px">Sample address shown. Replace it with your own.</p><button class="btn" data-act="saveAddr">Save location</button>');},
 saveAddr:function(){var n=document.getElementById('an').value.trim(),l=document.getElementById('al').value.trim();if(!l){document.getElementById('al').focus();toast('Add an address to continue');return;}S.addr={name:n||'My store',line:l};if(sb&&S.uid)sb.from('profiles').update({address:S.addr}).eq('id',S.uid).then(function(){});closeSheet();keep();},
 payNow:function(){var m=missing();if(!m.length){go('pay');return;}
   sheet('<div style="display:flex;gap:12px;align-items:center"><span class="ico" style="width:44px;height:44px;border-radius:14px;background:var(--ink);color:var(--on-ink);display:grid;place-items:center">'+ic('alert',22)+'</span><div><h2>Finish these first</h2><p class="sub" style="font-size:13px">'+m.length+' required '+(m.length>1?'items are':'item is')+' missing.</p></div></div>'
   +'<div class="card" style="background:transparent;padding:0;gap:0">'+m.map(function(x,i){return '<button class="li" data-act="fix" data-v="'+x.id+'" style="width:100%;padding:13px 0;'+(i?'border-top:1px solid var(--line)':'')+';align-items:center"><span class="ico">'+ic('edit',18)+'</span><span style="flex:1"><b>'+x.l+'</b><small>'+x.d+'</small></span>'+ic('next',18)+'</button>'}).join('')+'</div>'
   +'<button class="btn" data-act="fix" data-v="'+m[0].id+'">Complete now</button>');},
 method:function(v){S.method=v;keep();},failToggle:function(){S.failPay=!S.failPay;keep();},
 doPay:function(){layer.innerHTML='<div class="ov"><div class="spin"></div><div>Processing payment</div><div class="sub" style="font-weight:500">Please do not close the app</div></div>';
   setTimeout(function(){if(cur().n!=='pay')return;if(S.failPay){rep('payfail');return;}
     var row={booking_code:code(),role:'Counter Manager',answers:S.ans,start_date:ymd(S.date),time_slot:S.time,gender_pref:S.gender,address:S.addr,total:total(),payment_method:S.method};
     sb.from('bookings').insert(row).select().single().then(function(r){if(cur().n!=='pay')return;
       if(r.error){toast('Could not save the booking. Try again.');rep('payfail');return;}
       var b=rowToBooking(r.data);S.bookings.unshift(b);S.cur=b;rep('paid');});},1700);},
 retry:function(){rep('pay');},
 toBookings:function(){reset('bookings');},
 detail:function(v){go('details',{id:v});},
 logout:function(){if(sb)sb.auth.signOut();S.user=null;S.uid=null;S.bookings=[];S.ans={langs:[]};S.date=null;S.time=null;S.tc=false;S.coupon=false;S.mode='login';reset('login');}
};
function keep(){var c=cur(),y=0,b=app.querySelector('.body');if(b)y=b.scrollTop;var d=S.dir;render();var nb=app.querySelector('.body');if(nb)nb.scrollTop=y;var sc=app.querySelector('.scr');if(sc)sc.style.animation='none';}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-theme-set]');if(t){setTheme(t.getAttribute('data-theme-set'));return;}
  var el=e.target.closest('[data-act]');if(!el)return;var a=el.getAttribute('data-act');if(A[a]){e.stopPropagation();A[a](el.getAttribute('data-v'));}
});
/* ------------ theme ------------ */
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('stf-theme',t)}catch(e){}syncTheme();if(cur().n==='profile')keep();}
function syncTheme(){return;var d=document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  ['tl','tl2'].forEach(function(i){document.getElementById(i).setAttribute('aria-pressed',String(!d))});['td','td2'].forEach(function(i){document.getElementById(i).setAttribute('aria-pressed',String(d))});}
try{var th=localStorage.getItem('stf-theme');if(th)document.documentElement.dataset.theme=th;}catch(e){}
syncTheme();
/* ------------ history ------------ */
window.addEventListener('popstate',function(){if(S.stack.length>1){if(cur().n==='quest'&&!S.fix&&S.qi>0){S.qi--;S.dir='back';render();history.pushState(null,'');return;}if(cur().n==='quest')S.fix=false;S.stack.pop();S.dir='back';render();}});
if(sb){Promise.all([sb.auth.getSession(),new Promise(function(r){setTimeout(r,1200)})]).then(function(x){var ses=x[0].data&&x[0].data.session;if(ses)return enter(ses.user,false);reset('login');}).catch(function(){reset('login');});}
else{setTimeout(function(){reset('login');},1200);}
render();
})();
