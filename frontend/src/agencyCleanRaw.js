const $=(s,e=document)=>e.querySelector(s);
const IC={grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
box:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',flag:'<path d="M5 21V4M5 5h12l-2 4 2 4H5"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',check:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',users:'<circle cx="9" cy="9" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.200 6 5.500"/><path d="M16 6.500a3 3 0 010 5.600M18 14.800c2 .7 3 2.400 3 5.200"/>',user:'<circle cx="12" cy="8.500" r="3.500"/><path d="M5 20c0-3.800 3.100-6 7-6s7 2.200 7 6"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.500 2h-15z"/><path d="M10 21h4"/>',file:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>',bolt:'<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',link:'<path d="M10 14a4 4 0 005.600 0l3-3a4 4 0 00-5.600-5.600l-1 1M14 10a4 4 0 00-5.600 0l-3 3A4 4 0 0011 18.600l1-1"/>',search:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8 10V7a4 4 0 018 0v3"/>',clip:'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',logout:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[n]}</svg>`;
const T=['Brand Strategy & Growth','Creative & Motion Studio','Performance Ops','Social & Community','Editorial & Brand Voice'];
const ROLES={admin:'Admin',am:'Account Manager',cc:'Content Creator',emp:'Creative',client:'Client'};
const ME={admin:['Elena Vance','Workspace owner'],am:['Omar Haddad','Account Manager'],cc:['Lina Aziz','Content Creator'],emp:['Karim Fouad','Creative · Video Editor'],client:['Sara Nabil','Client · Lumen Skincare']};
const S={authed:false,role:'admin',p:{CREATE_CONTENT:true,MANAGE_CONTENT:true,REVIEW_CONTENT:false,PUBLISH_CONTENT:false},page:'dashboard',auth:'login',q:'',nf:'all',open:false,err:{},brand:null,clientBrand:null,sub:null,
 forgotEmail:'',otp:'',otpEmail:'',otpExpiresAt:0,otpLeft:0,resendAt:0,resendLeft:0,sent:0,busy:false,resetToken:'',resetEmail:'',newPassword:'',confirmPassword:'',loginNotice:'',
 mailCfg:{loaded:false,configured:false,provider:null,smtpUser:'',from:'',showSetup:false,tab:'resend'},
 theme:(()=>{try{return localStorage.getItem('orvia_theme')||'light'}catch{return 'light'}})()};
const STRENGTH_LABELS=['Very Weak','Weak','Fair','Good','Strong'];
function passwordChecks(value){
 const pw=String(value||'');
 return [
  {label:'At least 12 characters long',ok:pw.length>=12},
  {label:'Contains an uppercase letter (A-Z)',ok:/[A-Z]/.test(pw)},
  {label:'Contains a number (0-9)',ok:/\d/.test(pw)},
  {label:'Contains a special symbol (!@#$%^&*)',ok:/[^A-Za-z0-9]/.test(pw)}
 ];
}
function formatCountdown(total){
 const s=Math.max(0,Number(total)||0);
 return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
}
const PERM=Object.keys(S.p);
const N={dashboard:['Dashboard','grid'],brands:['Brands','box'],briefs:['Brand Briefs','doc'],campaigns:['Campaigns','flag'],plans:['Content Plans','cal'],items:['Content Items','layers'],tasks:['Tasks','check'],platform:['Platform Accounts','link'],teams:['Teams','users'],users:['Users','user'],files:['Files','file'],strategies:['Strategies','bolt'],notifications:['Notifications','bell'],meta:['Meta Settings','gear'],onboarding:['Onboarding','clip'],brief:['Brand Brief','doc'],strategy:['Strategy','bolt'],account:['Profile & Password','lock']};
const NAV={admin:['dashboard','brands','tasks','teams','users','account'],am:['dashboard','brands','tasks','teams','account'],cc:['brands','tasks','account'],emp:['tasks','account'],client:['onboarding','brief','strategy','plans','notifications','brands','account']};
const has=_c=>S.role!=='client';
const locked=k=>(S.role==='cc'&&['briefs','platform'].includes(k))||S.role==='client';
const can=k=>{if(D[k].ro||S.role==='client'||S.role==='emp'||locked(k))return false;if(S.role==='admin')return true;return S.role==='am'?['briefs','files','platform'].includes(k):['files'].includes(k)};
const BR=['Lumen Skincare','Nord Coffee','Atlas Fitness','Kiwa Kids','Bloom Florals','Sahara Travel','Pixel Pulse'];
const ST=['DRAFT','REVIEW','APPROVED','PUBLISHED'],PR=['LOW','MEDIUM','HIGH'],TS=['TODO','IN_PROGRESS','DONE'];
const D={
users:{t:'Users',n:'user',d:'Add people to the workspace and manage their role, job title and team.',api:['GET /users','POST /users','PATCH /users/:id','DELETE /users/:id'],
 cols:[['fullName','Name'],['email','Email'],['roleId','System role'],['jobTitleId','Job title'],['teamId','Team'],['isActive','Status']],
 f:[['fullName','text'],['email','email'],['roleId','role'],['jobTitleId','job'],['teamId','fk',T],['isActive','switch']],req:['fullName','email','roleId','jobTitleId'],
 rows:[{fullName:'Elena Vance',email:'elena@agency-clean.co',roleId:'Admin',jobTitleId:'Workspace Owner',teamId:'Brand Strategy & Growth',isActive:true},{fullName:'Omar Haddad',email:'omar@agency-clean.co',roleId:'Account Manager',jobTitleId:'Account Manager',teamId:'Performance Ops',isActive:true},{fullName:'Lina Aziz',email:'lina@agency-clean.co',roleId:'Content Creator',jobTitleId:'Content Creator',teamId:'Creative & Motion Studio',isActive:true},{fullName:'Tarek Mansour',email:'tarek@agency-clean.co',roleId:'Team Leader',jobTitleId:'Creative Team Leader',teamId:'Creative & Motion Studio',isActive:true},{fullName:'Karim Fouad',email:'karim@agency-clean.co',roleId:'Creative',jobTitleId:'Video Editor',teamId:'Social & Community',isActive:true},{fullName:'Mona Saeed',email:'mona@agency-clean.co',roleId:'Creative',jobTitleId:'Graphic Designer',teamId:'Editorial & Brand Voice',isActive:true},{fullName:'Youssef Adel',email:'youssef@agency-clean.co',roleId:'Creative',jobTitleId:'Motion Designer',teamId:'Creative & Motion Studio',isActive:true},{fullName:'Sara Nabil',email:'sara@lumen.com',roleId:'Client',jobTitleId:'Client',teamId:'—',isActive:true}],
 acts:r=>[[r.isActive?'Deactivate':'Reactivate','tog']],run(a,r){r.isActive=!r.isActive;toast(r.isActive?'Reactivated':'Deactivated')}},
brands:{t:'Brands',n:'brand',d:'Brands, their owners and everything linked to them.',api:['GET /brands','GET /brands/:id','POST /brands'],
 cols:[['name','Brand'],['industry','Industry'],['teamId','Team'],['accountManagerId','Account manager'],['status','Status']],
 f:[['name','text'],['industry','text'],['websiteUrl','text'],['description','textarea'],['status','select',['ACTIVE','PAUSED','ONBOARDING']],['email','email'],['password','password'],['accountManagerId','fk',['Omar Haddad']],['teamId','fk',T]],req:['name','status'],
 rows:BR.map((b,i)=>({name:b,industry:['Beauty','Food & Beverage','Fitness','Retail','Lifestyle','Travel','Tech'][i],teamId:T[[0,0,1,1,2,3,4][i]],accountManagerId:'Omar Haddad',status:i==5?'ONBOARDING':i==6?'PAUSED':'ACTIVE',email:i===0?'sara@lumen.com':'',clientId:i===0?'Sara Nabil':''}))},
briefs:{t:'Brand Briefs',n:'brief',d:'AI-generated briefs per brand, with version and approval status.',api:['GET /brand-briefs','GET /brand-briefs/:id','PATCH /brand-briefs/:id','POST /brand-briefs/:id/approve','POST /brand-briefs/:brandId/generate'],noCreate:true,noDelete:true,gen:true,
 cols:[['brandId','Brand'],['version','Version'],['status','Status'],['updatedAt','Updated']],f:[['status','select',['GENERATED','APPROVED','NEEDS_CHANGES','REJECTED']],['notes','textarea']],req:['status'],
 rows:[{brandId:'Lumen Skincare',version:'v3',status:'GENERATED',updatedAt:'2026-11-15',content:{targetAudience:'Women 25–40',toneOfVoice:'Warm, expert',objectives:['Clean ingredients','Skin education']}},{brandId:'Nord Coffee',version:'v2',status:'APPROVED',updatedAt:'2026-11-10',content:{targetAudience:'Urban professionals',toneOfVoice:'Calm, confident',objectives:['Craft','Ritual']}},{brandId:'Atlas Fitness',version:'v1',status:'FAILED',updatedAt:'2026-11-14',errorMessage:'Generation timed out',content:{}}],
 acts:r=>['GENERATED','READY','NEEDS_CHANGES'].includes(r.status)&&(S.role==='am'||S.role==='admin')?[['Approve','ap'],...(r.status!=='NEEDS_CHANGES'?[['Request changes','nc']]:[])]:[],
 run(a,r){if(a==='nc'){r.status='NEEDS_CHANGES';toast('Brief marked as needs changes')}else{r.status='APPROVED';toast('Brief approved')}}},
campaigns:{t:'Campaigns',n:'campaign',d:'Campaigns linked to monthly content plans.',api:['GET /campaigns','POST /campaigns','PATCH /campaigns/:id'],
 cols:[['name','Campaign'],['objective','Objective'],['startDate','Start'],['endDate','End'],['contentPlanId','Plan']],f:[['name','text'],['objective','textarea'],['startDate','date'],['endDate','date'],['contentPlanId','fk',['Nov · Lumen Skincare','Nov · Nord Coffee']]],req:['name','startDate','endDate'],
 rows:[{name:'Winter Glow',objective:'Drive holiday gift-set sales',startDate:'2026-11-20',endDate:'2026-12-24',contentPlanId:'Nov · Lumen Skincare'},{name:'Cold Brew Club',objective:'Grow subscription sign-ups',startDate:'2026-11-01',endDate:'2026-11-30',contentPlanId:'Nov · Nord Coffee'}]},
plans:{t:'Content Plans',n:'plan',d:'Monthly plans and their review workflow.',api:['GET /content-plans','POST /content-plans','PATCH /content-plans/:id/status'],
 cols:[['title','Plan'],['brandId','Brand'],['month','Period'],['status','Status'],['assignedToId','Assigned to']],f:[['brandId','fk',BR],['platformAccountId','fk',['@lumen.skin','@nordcoffee']],['title','text'],['year','number'],['month','number'],['monthlyGoals','textarea'],['notes','textarea'],['status','select',ST],['assignedToId','fk',['Lina Aziz','Karim Fouad']]],req:['title','brandId'],
 rows:[{title:'Nov · Lumen Skincare',brandId:'Lumen Skincare',month:'Nov 2026',status:'REVIEW',assignedToId:'Lina Aziz'},{title:'Nov · Nord Coffee',brandId:'Nord Coffee',month:'Nov 2026',status:'APPROVED',assignedToId:'Karim Fouad'},{title:'Dec · Lumen Skincare',brandId:'Lumen Skincare',month:'Dec 2026',status:'DRAFT',assignedToId:'Lina Aziz'}],
 acts:r=>[...(r.status==='DRAFT'&&(has('REVIEW_CONTENT')||has('MANAGE_CONTENT'))?[['Send to review','rv']]:[]),...(r.status==='APPROVED'&&has('PUBLISH_CONTENT')?[['Publish','pb']]:[])],run(a,r){r.status=a==='rv'?'REVIEW':'PUBLISHED';toast('Status updated')}},
items:{t:'Content Items',n:'content item',d:'Posts, reels and stories scheduled inside a plan or campaign.',api:['GET /content-items','POST /content-items','PATCH /content-items/:id'],
 cols:[['title','Title'],['type','Type'],['scheduledDate','Scheduled'],['toneOfVoice','Tone'],['contentPlanId','Plan']],f:[['contentPlanId','fk',['Nov · Lumen Skincare','Nov · Nord Coffee']],['campaignId','fk',['Winter Glow','Cold Brew Club']],['title','text'],['type','select',['POST','REEL','STORY','CAROUSEL']],['scheduledDate','date'],['reference','text'],['toneOfVoice','text'],['caption','textarea'],['notes','textarea']],req:['title','type'],
 rows:[{title:'Serum routine reel',type:'REEL',scheduledDate:'2026-11-21',toneOfVoice:'Warm, expert',contentPlanId:'Nov · Lumen Skincare'},{title:'Gift-set carousel',type:'CAROUSEL',scheduledDate:'2026-11-24',toneOfVoice:'Playful',contentPlanId:'Nov · Lumen Skincare'},{title:'Morning ritual story',type:'STORY',scheduledDate:'2026-11-18',toneOfVoice:'Calm',contentPlanId:'Nov · Nord Coffee'}]},
tasks:{t:'Tasks',n:'task',d:'Track work on content items, deadlines and progress.',api:['GET /tasks','POST /tasks','PATCH /tasks/:id/status'],
 cols:[['title','Task'],['priority','Priority'],['assignedToId','Assignee'],['plannedDeadline','Deadline'],['status','Status']],f:[['title','text'],['description','textarea'],['type','select',['DESIGN','COPY','REVIEW','PUBLISH']],['status','select',TS],['priority','select',PR],['assignedToId','fk',['Lina Aziz','Karim Fouad']],['plannedDeadline','date'],['effectiveDeadline','date'],['dependsOnTaskId','fk',['Write captions']],['contentItemId','fk',['Serum routine reel','Gift-set carousel']]],req:['title','priority'],
 rows:[{title:'Design serum reel cover',priority:'HIGH',assignedToId:'Lina Aziz',plannedDeadline:'2026-11-15',status:'IN_PROGRESS'},{title:'Write captions',priority:'MEDIUM',assignedToId:'Karim Fouad',plannedDeadline:'2026-11-19',status:'TODO'},{title:'Approve gift-set carousel',priority:'LOW',assignedToId:'Lina Aziz',plannedDeadline:'2026-11-12',status:'DONE'}],
 acts:r=>!can('tasks')?[]:r.status==='TODO'&&has('MANAGE_CONTENT')?[['Start','TODO']]:r.status==='IN_PROGRESS'&&has('MANAGE_CONTENT')?[['Complete','DONE']]:r.status==='DONE'&&has('REVIEW_CONTENT')?[['Reopen','RE']]:[],run(a,r){r.status=a==='TODO'?'IN_PROGRESS':a==='DONE'?'DONE':'TODO';toast('Task updated')}},
platform:{t:'Platform Accounts',n:'account',d:'Social accounts connected to each brand.',api:['GET /platform-accounts','POST /platform-accounts'],
 cols:[['brandId','Brand'],['platform','Platform'],['accountName','Account'],['accountUrl','URL'],['isActive','Status']],f:[['brandId','fk',BR],['platform','select',['INSTAGRAM','TIKTOK','FACEBOOK','LINKEDIN','YOUTUBE']],['accountName','text'],['accountUrl','text'],['isActive','switch']],req:['brandId','platform','accountName'],
 rows:[{brandId:'Lumen Skincare',platform:'INSTAGRAM',accountName:'@lumen.skin',accountUrl:'instagram.com/lumen.skin',isActive:true},{brandId:'Nord Coffee',platform:'TIKTOK',accountName:'@nordcoffee',accountUrl:'tiktok.com/@nordcoffee',isActive:true}]},
teams:{t:'Teams',n:'team',d:'Operational units and the brands they own.',api:['GET /teams','POST /teams','PATCH /teams/:id'],note:'Team fields are not detailed in the API reference, so only the name is editable for now.',
 cols:[['name','Team'],['brands','Brands']],f:[['name','text']],req:['name'],rows:T.map((t,i)=>({name:t,brands:[2,2,1,1,1][i]}))},
notifications:{t:'Notifications',n:'notification',d:'Updates for your account.',api:['GET /notifications'],ro:true,
 cols:[['title','Notification'],['createdAt','When'],['isRead','State']],f:[],rows:[]},
files:{t:'Files',n:'file record',d:'File metadata records.',api:['GET /files','POST /files','PATCH /files/:id'],note:'Only metadata is managed here. Binary upload and download are not defined in the backend.',
 cols:[['fileName','File'],['mimeType','Type'],['fileSize','Size']],f:[['fileName','text'],['mimeType','text'],['fileSize','number']],req:['fileName'],rows:[{brandId:'Lumen Skincare',fileName:'lumen-brand-guide.pdf',mimeType:'application/pdf',fileSize:'2.4 MB'},{brandId:'Lumen Skincare',fileName:'winter-glow-moodboard.png',mimeType:'image/png',fileSize:'860 KB'}]},
strategies:{t:'Strategies',n:'strategy',d:'Strategy records and their metadata.',api:['GET /strategies'],ro:true,upload:true,note:'Upload, download and version history are not defined in the backend yet.',
 cols:[['brandId','Brand'],['title','Strategy'],['updatedAt','Updated']],f:[],rows:[{brandId:'Lumen Skincare',title:'Q4 growth strategy',updatedAt:'2026-11-02'},{brandId:'Nord Coffee',title:'Subscription launch',updatedAt:'2026-10-21'}]},
meta:{t:'Meta Settings',n:'setting',d:'Application-wide key/value settings.',api:['GET /meta','POST /meta','PATCH /meta/:key'],note:'Request fields are not specified in the API reference; key and value are assumed.',
 cols:[['key','Key'],['value','Value']],f:[['key','text'],['value','text']],req:['key'],rows:[{key:'workspace.name',value:'ORVIA'},{key:'content.defaultTone',value:'Warm, expert'}]}};
/* helpers */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeUrl(u){
 const s=String(u??'').trim();
 if(!s||!/^https?:\/\//i.test(s))return '';
 try{const p=new URL(s);return p.protocol==='http:'||p.protocol==='https:'?s:''}catch{return ''}
}
function isAllowedPage(role,page){
 const allowed=NAV[role];
 // An unknown / missing role must never be treated as admin.
 if(!allowed)return false;
 return Boolean(page&&(allowed.includes(page)||page==='notifications'));
}
function enforceRoleRoute(){
 const allowed=NAV[S.role];
 if(!allowed){
  if(S.authed){S.authed=false;S.auth='login';S.page=null}
  return true;
 }
 if(!isAllowedPage(S.role,S.page)){
  S.page=allowed[0];S.brand=null;S.sub=null;S.det=null;return true;
 }
 return false;
}
let _searchTimer=null;
let _searchResults=[];
function hlMatch(text,q){
 const raw=String(text??'');
 if(!q)return esc(raw);
 const idx=raw.toLowerCase().indexOf(q);
 if(idx<0)return esc(raw);
 return esc(raw.slice(0,idx))+'<mark class="search-hl">'+esc(raw.slice(idx,idx+q.length))+'</mark>'+esc(raw.slice(idx+q.length));
}
function collectSearchResults(q){
 const out=[];
 if(!q)return out;
 const allowed=NAV[S.role]||NAV.admin;
 if(isAllowedPage(S.role,'users')){
  D.users.rows.forEach((u,i)=>{
   if([u.fullName,u.email,u.roleId,u.jobTitleId,u.teamId,u.isActive?'active':'inactive'].join(' ').toLowerCase().includes(q)){
    out.push({group:'Users',title:u.fullName||'User',sub:[u.email,u.roleId,u.jobTitleId].filter(Boolean).join(' · '),tag:u.isActive?'Active':'Inactive',run:()=>{S.page='users';S.q='';render(false);act('users',i,'view')}});
   }
  });
 }
 if(isAllowedPage(S.role,'brands')){
  D.brands.rows.forEach((b,i)=>{
   if(S.role==='client'&&b.name!==curClientBrand())return;
   if([b.name,b.industry,b.teamId,b.accountManagerId,b.status,b.email].join(' ').toLowerCase().includes(q)){
    out.push({group:'Brands',title:b.name,sub:[b.industry,b.teamId].filter(Boolean).join(' · '),tag:b.status||'',run:()=>{S.page='brands';S.q='';act('brands',i,'view')}});
   }
  });
 }
 if(isAllowedPage(S.role,'teams')){
  T.forEach(t=>{
   const info=typeof TX!=='undefined'&&TX[t]?TX[t]:{};
   if([t,info.desc,info.lead].join(' ').toLowerCase().includes(q)){
    out.push({group:'Teams',title:t,sub:info.lead?'Lead: '+info.lead:(info.desc||'Team'),tag:'Team',run:()=>{S.page='teams';S.q='';render(false);if(typeof teamView==='function')teamView(t)}});
   }
  });
 }
 if(isAllowedPage(S.role,'tasks')&&typeof TK!=='undefined'){
  const me=typeof MEN!=='undefined'?MEN[S.role]:'';
  TK.forEach(t=>{
   if((S.role==='emp'||S.role==='cc')&&t.assignee!==me)return;
   if([t.title,t.brand,t.assignee,t.status,t.priority].join(' ').toLowerCase().includes(q)){
    out.push({group:'Tasks',title:t.title,sub:[t.brand,t.assignee].filter(Boolean).join(' · '),tag:t.status||'',run:()=>{S.page='tasks';S.q='';render(false);if(typeof tdet==='function')tdet(t.id)}});
   }
  });
 }
 if(typeof PLANS!=='undefined'){
  PLANS.forEach(p=>{
   if(S.role==='client'&&p.brand!==curClientBrand())return;
   (p.items||[]).forEach(it=>{
    if([it.title,it.type,it.platform,it.assignee,it.stage,p.brand,p.title].join(' ').toLowerCase().includes(q)){
     out.push({group:'Content items',title:it.title,sub:[p.brand,it.platform,it.type].filter(Boolean).join(' · '),tag:it.stage||'DRAFT',run:()=>{S.q='';if(typeof openD==='function')openD({t:'item',id:it.id})}});
    }
   });
  });
 }
 if(isAllowedPage(S.role,'requests')&&typeof REQ!=='undefined'){
  REQ.forEach(r=>{
   if(S.role==='client'&&r.brand!==curClientBrand())return;
   if([r.text,r.brand,r.kind,r.st,r.team].join(' ').toLowerCase().includes(q)){
    out.push({group:'Requests',title:r.text,sub:[r.brand,r.kind].filter(Boolean).join(' · '),tag:r.st||'',run:()=>{S.page='requests';S.q='';render(false)}});
   }
  });
 }
 allowed.forEach(p=>{
  const label=N[p]?.[0]||p;
  if(label.toLowerCase().includes(q)||p.toLowerCase().includes(q)){
   out.push({group:'Pages',title:label,sub:'Go to '+label,tag:'Page',run:()=>go(p)});
  }
 });
 return out;
}
function renderSearchDropdown(){
 const dd=$('#search-dd');
 if(!dd)return;
 const q=(S.q||'').trim().toLowerCase();
 if(!q){dd.classList.remove('open');dd.innerHTML='';_searchResults=[];return}
 _searchResults=collectSearchResults(q);
 if(!_searchResults.length){
  dd.innerHTML=`<div class="search-dd-empty">No matches for “${esc(S.q.trim())}”</div>`;
  dd.classList.add('open');
  return;
 }
 const groups={};
 _searchResults.forEach((item,idx)=>{(groups[item.group]=groups[item.group]||[]).push({...item,idx})});
 dd.innerHTML=Object.entries(groups).map(([grp,items])=>`<div class="search-dd-grp">${esc(grp)} (${items.length})</div>`+items.slice(0,5).map(it=>`<button type="button" class="search-dd-item" onmousedown="event.preventDefault();pickSearchResult(${it.idx})"><div style="min-width:0;overflow:hidden"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${hlMatch(it.title,q)}</b>${it.sub?`<small style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${hlMatch(it.sub,q)}</small>`:''}</div>${it.tag?`<span class="tag" style="margin:0;flex:none">${esc(it.tag)}</span>`:''}</button>`).join('')).join('');
 dd.classList.add('open');
}
function openSearchDD(){if((S.q||'').trim())renderSearchDropdown()}
function closeSearchDD(){const dd=$('#search-dd');if(dd)dd.classList.remove('open')}
function pickSearchResult(idx){
 const item=_searchResults[idx];
 closeSearchDD();
 if(item&&typeof item.run==='function')item.run();
}
function onSearch(val,el){
 S.q=String(val??'');
 if(S.q.trim()&&S.det)S.det=null;
 const clr=$('.search-clr');
 if(clr)clr.style.display=S.q?'inline-flex':'none';
 renderSearchDropdown();
 if(_searchTimer)clearTimeout(_searchTimer);
 const ss=el&&typeof el.selectionStart==='number'?el.selectionStart:null;
 const se=el&&typeof el.selectionEnd==='number'?el.selectionEnd:null;
 _searchTimer=setTimeout(()=>{
  _searchTimer=null;
  view(false);
  const inp=$('.search input');
  if(inp&&el&&document.activeElement!==inp){
   try{inp.focus({preventScroll:true});if(ss!==null)inp.setSelectionRange(ss,se)}catch{/* ignore */}
  }
 },60);
}
function clearSearch(){
 S.q='';
 if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}
 const inp=$('.search input');
 if(inp){inp.value='';try{inp.focus({preventScroll:true})}catch{/* ignore */}}
 const clr=$('.search-clr');
 if(clr)clr.style.display='none';
 closeSearchDD();
 view(false);
}
const hum=s=>s.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()).replace(/ Id$/,'');
const PL={ok:['ACTIVE','READY','APPROVED','DONE','PUBLISHED'],wn:['REVIEW','IN_PROGRESS','GENERATING','MEDIUM','PAUSED','ONBOARDING','NEEDS_CHANGES'],er:['FAILED','HIGH','REJECTED'],lc:['DRAFT'],in:['TODO','SUBMITTED','GENERATED']};
const pill=v=>{if(typeof v==='boolean')return v?'<span class="pill ok">Active</span>':'<span class="pill er">Inactive</span>';const c=Object.keys(PL).find(k=>PL[k].includes(v))||'';const label=v==='NEEDS_CHANGES'?'Changes Requested':String(v??'').replace('_',' ').toLowerCase().replace(/^./,x=>x.toUpperCase());return `<span class="pill ${c}">${esc(label)}</span>`};
const PK=['status','priority','isActive'];
function cell(k,v,_E,first,_row){let h;if(k==='isRead')h=v?'<span class="pill">Read</span>':'<span class="pill in">Unread</span>';else if(PK.includes(k))h=pill(v);else if(/date|deadline|updatedAt/i.test(k))h=`<span class="mono">${esc(v||'—')}</span>`;else if((k==='accountUrl'||k==='websiteUrl')&&v){const su=safeUrl(v);h=su?`<a class="lk" href="${esc(su)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>`:esc(v)}else h=v==null||v===''?'—':esc(v);
 return first&&!['isRead'].includes(k)?`<b>${h}</b>`:h}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;t.setAttribute('role','status');document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
let _lastModalTrigger=null;
function closeModalEl(o){
 if(o)o.remove();
 if(!document.querySelector('.ov')&&_lastModalTrigger&&document.contains(_lastModalTrigger)){
  try{_lastModalTrigger.focus({preventScroll:true})}catch{/* ignore */}
  _lastModalTrigger=null;
 }
}
function modal(h){
 _lastModalTrigger=document.activeElement instanceof HTMLElement?document.activeElement:null;
 const o=document.createElement('div');o.className='ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.tabIndex=-1;o.innerHTML=h;
 const h2=o.querySelector('h2');if(h2){if(!h2.id)h2.id='dlg-h-'+Math.random().toString(36).slice(2,8);o.setAttribute('aria-labelledby',h2.id)}
 o.onclick=e=>{if(e.target===o)closeModalEl(o)};document.body.appendChild(o);
 const f=o.querySelector('input:not([type="hidden"]):not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),[tabindex]:not([tabindex="-1"])')||o.querySelector('.dlg')||o;
 if(f&&typeof f.focus==='function'){if(!f.matches('input,select,textarea,button,[tabindex]'))f.tabIndex=-1;try{f.focus({preventScroll:true})}catch{f.focus()}}
 return o;
}
const close=()=>{document.querySelectorAll('.ov').forEach(o=>o.remove());if(_lastModalTrigger&&document.contains(_lastModalTrigger)){try{_lastModalTrigger.focus({preventScroll:true})}catch{/* ignore */}}_lastModalTrigger=null};
function resolveActionBtn(preferredSelector){
 if(preferredSelector){const b=$(preferredSelector);if(b)return b}
 const ae=document.activeElement;
 if(ae&&ae instanceof HTMLElement&&ae.matches('button,.btn'))return ae;
 return $('.ov .dlg .ft .btn.p')||null;
}
function setBtnBusy(btn,busyText='Working…'){
 if(!btn||btn._orviaBusy)return ()=>{};
 const origDisabled=Boolean(btn.disabled);
 const origHtml=btn.innerHTML;
 btn._orviaBusy=true;
 btn.disabled=true;
 btn.textContent=busyText;
 return ()=>{
  btn._orviaBusy=false;
  if(document.contains(btn)){
   btn.disabled=origDisabled;
   btn.innerHTML=origHtml;
  }
 };
}
/* pages */
const BRIEF_CACHE_KEY='orvia_briefs_cache_v1';
function loadBriefCache(){
 try{
  const parsed=JSON.parse(localStorage.getItem(BRIEF_CACHE_KEY)||'{}');
  return parsed&&typeof parsed==='object'?parsed:{};
 }catch{return {}}
}
function saveBriefToCache(row){
 if(!row||(!row._id&&!row.brandId))return;
 const cache=loadBriefCache();
 const key=row._id?'id:'+row._id:('b:'+String(row.brandId||'').trim().toLowerCase()+'::'+String(row.version||'v1'));
 const merged=mergeBriefRow(cache[key],row);
 cache[key]=merged;
 try{localStorage.setItem(BRIEF_CACHE_KEY,JSON.stringify(cache))}catch{/* ignore */}
}
function getCachedBriefById(serverId){
 if(!serverId)return null;
 return loadBriefCache()['id:'+serverId]||null;
}
function mergeBriefRow(existing,incoming){
 if(!incoming)return existing||null;
 if(!existing)return incoming;
 const prevContent=existing.content&&typeof existing.content==='object'?existing.content:{};
 const nextContent=incoming.content&&typeof incoming.content==='object'?incoming.content:{};
 const mergedContent={...prevContent};
 Object.entries(nextContent).forEach(([k,v])=>{
  if(v===undefined||v===null||v==='')return;
  if(Array.isArray(v)&&v.length===0&&Array.isArray(mergedContent[k])&&mergedContent[k].length>0)return;
  if(typeof v==='string'&&mergedContent[k]&&typeof mergedContent[k]==='object'&&!Array.isArray(mergedContent[k]))return;
  mergedContent[k]=v;
 });
 const resolvedBrand=(incoming.brandId&&incoming.brandId!=='—')?incoming.brandId:existing.brandId;
 return {
  ...existing,
  ...incoming,
  ...(incoming._id||existing._id?{_id:incoming._id||existing._id}:{}),
  ...(incoming.brandServerId||existing.brandServerId?{brandServerId:incoming.brandServerId||existing.brandServerId}:{}),
  brandId:resolvedBrand||'—',
  sourceSnapshot:incoming.sourceSnapshot||existing.sourceSnapshot,
  content:mergedContent,
 };
}
function briefMatchesBrand(r,brandName){
 if(!brandName)return true;
 if(!r)return false;
 const targetNorm=String(brandName).trim().toLowerCase();
 if(r.brandId&&String(r.brandId).trim().toLowerCase()===targetNorm)return true;
 const bRow=D.brands.rows.find(b=>String(b.name||'').trim().toLowerCase()===targetNorm);
 if(bRow?._id&&r.brandServerId&&Number(r.brandServerId)===Number(bRow._id))return true;
 return false;
}
function getBrandBriefState(brandName){
 const target=brandName||S.brand||BR[0]||'';
 const list=D.briefs.rows.filter(r=>!target||briefMatchesBrand(r,target));
 const generating=Boolean(S.briefGenBusy)||list.some(r=>r.status==='GENERATING');
 const hasActiveBrief=list.some(r=>['GENERATING','GENERATED','READY','APPROVED','NEEDS_CHANGES','DRAFT'].includes(r.status));
 const hasFailedOnly=!hasActiveBrief&&list.some(r=>r.status==='FAILED'||r.status==='REJECTED');
 const brandRow=D.brands.rows.find(b=>b.name===target)||null;
 const obRec=typeof getBrandOnboarding==='function'?getBrandOnboarding(target):null;
 const serverObSubmitted=brandRow?.onboardingStatus==='SUBMITTED';
 const onboardingSubmitted=serverObSubmitted||Boolean(obRec?.submitted)||hasActiveBrief;
 return {target,list,generating,hasActiveBrief,hasFailedOnly,onboardingSubmitted,brandRow};
}
const BRIEF_SECTION_LABELS={
 brandOverview:'Brand Overview',
 targetAudience:'Target Audience',
 brandGoals:'Brand Goals',
 competitiveAdvantage:'Competitive Advantage',
 brandCommunication:'Brand Communication',
 marketingStrategy:'Marketing Strategy',
 contentDirection:'Content Direction',
};
function normalizeBriefRow(bf,fallbackBrand=''){
 if(!bf)return null;
 const src=bf.brief&&typeof bf.brief==='object'?bf.brief:bf;
 const rawId=src.serverId??src.id;
 const numId=typeof rawId==='number'?rawId:Number(String(rawId||'').replace(/^brief-/,''));
 const serverId=Number.isSafeInteger(numId)&&numId>0?numId:undefined;
 const cached=serverId?getCachedBriefById(serverId):null;
 const rawBrandServerId=src.onboarding?.brandId??src.onboarding?.brand?.id??(Number.isInteger(Number(src.brandId))&&Number(src.brandId)>0?Number(src.brandId):undefined)??cached?.brandServerId;
 const brandServerId=Number.isSafeInteger(Number(rawBrandServerId))&&Number(rawBrandServerId)>0?Number(rawBrandServerId):undefined;
 const brandByServerId=brandServerId?D.brands.rows.find(b=>Number(b._id)===brandServerId)?.name:'';
 const cleanName=v=>(typeof v==='string'&&v.trim()&&v.trim()!=='—'&&!/^\d+$/.test(v.trim()))?v.trim():'';
 const bName=cleanName(src.brandName)||cleanName(src.onboarding?.brand?.name)||cleanName(src.sourceSnapshot?.brand?.name)||cleanName(brandByServerId)||cleanName(fallbackBrand)||cleanName(cached?.brandId)||S.brand||BR[0]||'—';
 const statusRaw=src.backendStatus||src.status||'GENERATED';
 const status=String(statusRaw).toUpperCase();
 let content=src.content&&typeof src.content==='object'?{...src.content}:{};
 if(src.sections&&typeof src.sections==='object'){
  content={...content,...src.sections};
 }
 if(Array.isArray(src.objectives)&&src.objectives.length&&!content.objectives)content.objectives=src.objectives;
 if(src.targetAudience&&!content.targetAudience)content.targetAudience=src.targetAudience;
 if(src.competitors&&!content.competitors)content.competitors=src.competitors;
 if(src.toneOfVoice&&!content.toneOfVoice)content.toneOfVoice=src.toneOfVoice;
 if(Array.isArray(src.suggestedQuestions)&&src.suggestedQuestions.length&&!content.suggestedQuestions)content.suggestedQuestions=src.suggestedQuestions;
 if(src.notes&&!content.notes)content.notes=src.notes;
 if(src.approvedBy&&!content.approvedBy)content.approvedBy=src.approvedBy;
 if(src.approvedAt&&!content.approvedAt)content.approvedAt=src.approvedAt;
 const normalized={
  ...(serverId?{_id:serverId}:{}),
  ...(brandServerId?{brandServerId}:{}),
  brandId:bName,
  version:typeof src.version==='string'&&src.version.startsWith('v')?src.version:'v'+(src.version||1),
  status,
  updatedAt:src.generatedAt?String(src.generatedAt).slice(0,10):(src.updatedAt?String(src.updatedAt).slice(0,10):(typeof TODAY!=='undefined'?TODAY:'2026-11-18')),
  ...(src.errorMessage?{errorMessage:src.errorMessage}:{}),
  ...(src.modelName?{modelName:src.modelName}:{}),
  ...(src.generatedBy?{generatedBy:typeof src.generatedBy==='object'?src.generatedBy.fullName:src.generatedBy}:{}),
  ...(src.sourceSnapshot?{sourceSnapshot:src.sourceSnapshot}:{}),
  content,
 };
 return cached?mergeBriefRow(cached,normalized):normalized;
}
function buildDemoBriefContent(brandName){
 const b=D.brands.rows.find(x=>x.name===brandName)||{name:brandName,industry:'General',description:''};
 const obSnap=typeof getBrandOnboarding==='function'?getBrandOnboarding(brandName):null;
 const a=obSnap?.a||{};
 const ind=b.industry||obSnap?.cat||'General';
 const catAct=[obSnap?.cat,obSnap?.act].filter(Boolean).join(' · ');
 const pick=(...keys)=>keys.map(k=>a[k]).filter(v=>v&&String(v).trim()).map(v=>String(v).trim());
 const overviewInfo=[
  `${a.q0||b.name} operates in ${catAct||ind}.`,
  ...(a.q1?[`Founded: ${a.q1}`]:[]),
  ...(pick('q2')),
  ...(b.description&&b.description!==a.q2?[b.description]:[]),
  ...(a.q3?[`Main products: ${a.q3}`]:[]),
  ...(a.q4?[`Best seller: ${a.q4}`]:[]),
  ...(a.q5?[`Services: ${a.q5}`]:[]),
 ];
 const audienceInfo=[
  ...(a.q6?[`Target audience: ${a.q6}`]:[`Core customers interested in ${ind} solutions.`]),
  ...(a.q7?[`Age range: ${a.q7}`]:[]),
  ...(a.q8?[`Location: ${a.q8}`]:[]),
 ];
 const goalsInfo=[
  ...(a.q9?[`Top goals: ${a.q9}`]:['Increase brand awareness, engagement, and qualified conversions.']),
  ...(a.q10?[`12-month success: ${a.q10}`]:[]),
  ...(a.q11?[`Upcoming launches: ${a.q11}`]:[]),
 ];
 const compInfo=[
  ...(a.q14?[`Differentiator: ${a.q14}`]:[`${b.name} differentiates through quality, clarity, and customer experience.`]),
  ...(a.q12?[`Key competitors: ${a.q12}`]:[]),
  ...(a.q13?[`Competitor strengths to watch: ${a.q13}`]:[]),
 ];
 const commInfo=[
  ...(a.q15?[`Brand personality: ${a.q15}`]:['Clear, confident, and audience-first communication.']),
  ...(a.q16?[`Tone words: ${a.q16}`]:[]),
  ...(a.q17?[`Visual preferences: ${a.q17}`]:[]),
 ];
 const stratInfo=[
  ...(a.q18?[`Main marketing objective: ${a.q18}`]:['Full-funnel social growth and community engagement.']),
  ...(a.q19?[`Priority platforms: ${a.q19}`]:[]),
 ];
 const dirInfo=[
  ...(a.q20?[`Expected monthly content volume: ${a.q20}`]:['Consistent weekly mix of Reels, Carousels, and Stories.']),
  ...(catAct?[`Category focus: ${catAct}`]:[]),
 ];
 return {
  brandOverview:{
   clientInformation:overviewInfo,
   aiAnalysis:[
    `${a.q0||b.name} is positioned to build strong audience recognition in ${catAct||ind} by highlighting ${a.q4||a.q3||'its core offering'}.`,
   ],
   recommendations:[
    `Anchor monthly content pillars around ${a.q4||a.q3||'core product value'} and clear brand proof points.`,
    'Maintain a unified brand identity across every active social channel.',
   ],
  },
  targetAudience:{
   clientInformation:audienceInfo,
   aiAnalysis:[`Messaging tailored to ${a.q6||'the core audience'}${a.q8?' in '+a.q8:''} will maximize relevance and engagement.`],
   recommendations:['Segment content between first-time discovery reels and retention-focused carousels.'],
  },
  brandGoals:{
   clientInformation:goalsInfo,
   aiAnalysis:[`Aligning campaigns directly with "${a.q9||'awareness and conversion growth'}" keeps monthly output measurable.`],
   recommendations:['Track reach, saves, and conversion clicks per monthly content plan against the 12-month target.'],
  },
  competitiveAdvantage:{
   clientInformation:compInfo,
   aiAnalysis:[`Leading with "${a.q14||'core differentiators'}" positions ${a.q0||b.name} distinctly against ${a.q12||'market competitors'}.`],
   recommendations:['Feature proof points, comparisons, and behind-the-scenes craft regularly.'],
  },
  brandCommunication:{
   clientInformation:commInfo,
   aiAnalysis:[`A "${a.q16||'clear, confident'}" voice builds immediate brand recall across short-form video and captions.`],
   recommendations:['Use concise hooks in the first 3 seconds and consistent visual cues matching client style preferences.'],
  },
  marketingStrategy:{
   clientInformation:stratInfo,
   aiAnalysis:[`Prioritizing ${a.q19||'core social channels'} for "${a.q18||'growth'}" focuses budget and creative effort where ROI is highest.`],
   recommendations:['Run one hero campaign per month supported by weekly educational and community posts.'],
  },
  contentDirection:{
   clientInformation:dirInfo,
   aiAnalysis:['Short-form video drives discovery while carousels and stories deepen consideration and conversion.'],
   recommendations:['Plan 40% educational, 35% product/offer, and 25% community/behind-the-scenes content.'],
  },
  targetAudienceSummary:a.q6||`Core ${ind} audience`,
  toneOfVoice:a.q16||'Clear, warm, confident',
 };
}
function renderBriefContent(r){
 const c=r?.content&&typeof r.content==='object'?r.content:{};
 const secKeys=Object.keys(BRIEF_SECTION_LABELS).filter(k=>c[k]&&typeof c[k]==='object');
 const listHtml=arr=>Array.isArray(arr)&&arr.length?`<ul style="margin:6px 0 0 18px;padding:0;display:grid;gap:4px">${arr.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="mute" style="margin:4px 0 0">—</p>';
 const bObj=D.brands.rows.find(x=>x.name===r?.brandId)||{};
 const obSnap=typeof getBrandOnboarding==='function'?getBrandOnboarding(r?.brandId):null;
 const brandType=[r?.sourceSnapshot?.mainCategory||obSnap?.cat,r?.sourceSnapshot?.activityType||obSnap?.act].filter(Boolean).join(' / ')||bObj.industry||'—';
 const ccStrategyBanner=(S.role==='cc'&&r?.status==='APPROVED')?`<div class="note ok" style="margin-top:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px"><span><b>✓</b> Brief approved — review the details below and start building the Content Strategy for ${esc(r?.brandId||'this brand')}.</span><button class="btn sm p" onclick="S.det=null;S.sub='strategy';view(false)">Start Content Strategy →</button></div>`:'';
 const amApprovedBanner=((S.role==='am'||S.role==='admin')&&r?.status==='APPROVED')?`<div class="note ok" style="margin-top:16px"><b>✓</b><span>Brief approved — now visible to the Content Creator to start the Content Strategy.</span></div>`:'';
 const infoBar=ccStrategyBanner+amApprovedBanner+`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">Brand information &amp; brief metadata</h2><dl class="kv" style="margin:0"><dt>Brand</dt><dd>${esc(r?.brandId||'—')}</dd><dt>Industry</dt><dd>${esc(bObj.industry||'—')}</dd><dt>Brand type</dt><dd>${esc(brandType)}</dd><dt>Version</dt><dd><span class="tag">${esc(r?.version||'v1')}</span></dd><dt>Generation date</dt><dd class="mono">${esc(r?.updatedAt||'—')}</dd><dt>Status</dt><dd>${pill(r?.status||'GENERATED')}</dd></dl></div>`;
 let html='';
 if(r?.status==='GENERATING'){
  html+=`<div class="note" style="margin-top:16px"><b>⏳</b><span>Generating AI Brand Brief from the client’s onboarding answers… Please wait.</span></div><div class="card" style="margin-top:12px"><div class="sk" style="width:60%;height:18px;margin-bottom:10px"></div><div class="sk" style="width:90%;height:14px;margin-bottom:8px"></div><div class="sk" style="width:75%;height:14px"></div></div>`;
 }
 if(r?.status==='FAILED'||r?.errorMessage){
  html+=`<div class="note wn" style="margin-top:16px;background:var(--eb);color:var(--et)"><b>!</b><span><b>Brief generation failed:</b> ${esc(r?.errorMessage||'Could not generate brief. Please retry.')}</span></div>`;
 }
 if(secKeys.length){
  html+=`<div style="display:grid;gap:14px;margin-top:16px">${secKeys.map(k=>{
   const sec=c[k]||{};
   return `<div class="card" style="border-left:4px solid #7c6cf0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><h2 style="margin:0">${esc(BRIEF_SECTION_LABELS[k])}</h2><span class="tag lc">✨ AI-generated</span></div>
    <div style="display:grid;gap:12px">
     <div><div class="mono mute">Client information</div>${listHtml(sec.clientInformation)}</div>
     <div style="background:var(--lilac);padding:10px 12px;border-radius:12px"><div class="mono" style="font-weight:700">AI analysis</div>${listHtml(sec.aiAnalysis)}</div>
     <div><div class="mono mute">Recommendations</div>${listHtml(sec.recommendations)}</div>
    </div></div>`;
  }).join('')}</div>`;
 }
 const metaRows=[];
 if(typeof c.targetAudience==='string'&&c.targetAudience)metaRows.push(['Target audience',esc(c.targetAudience)]);
 if(typeof c.audience==='string'&&c.audience)metaRows.push(['Target audience',esc(c.audience)]);
 if(typeof c.toneOfVoice==='string'&&c.toneOfVoice)metaRows.push(['Tone of voice',esc(c.toneOfVoice)]);
 if(typeof c.tone==='string'&&c.tone)metaRows.push(['Tone of voice',esc(c.tone)]);
 if(typeof c.competitors==='string'&&c.competitors)metaRows.push(['Competitors',esc(c.competitors)]);
 if(Array.isArray(c.objectives)&&c.objectives.length)metaRows.push(['Objectives',esc(c.objectives.join(' · '))]);
 if(Array.isArray(c.pillars)&&c.pillars.length)metaRows.push(['Content pillars',esc(c.pillars.join(' · '))]);
 if(Array.isArray(c.suggestedQuestions)&&c.suggestedQuestions.length)metaRows.push(['Suggested questions',listHtml(c.suggestedQuestions)]);
 if(c.notes)metaRows.push(['Notes',esc(c.notes)]);
 if(c.approvedBy)metaRows.push(['Approved by',esc(c.approvedBy)+(c.approvedAt?' · '+esc(String(c.approvedAt).slice(0,10)):'')]);
 if(metaRows.length){
  html+=`<div class="card" style="margin-top:16px;border-left:4px solid #7c6cf0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><h2 style="margin:0">AI brief summary &amp; notes</h2><span class="tag lc">✨ AI-generated</span></div><dl class="kv" style="margin:0">${metaRows.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`;
 }
 if(!html){
  html=`<div class="card" style="margin-top:16px"><p class="mute" style="margin:0">No content generated for this brief yet.</p></div>`;
 }
 const qaList=Array.isArray(r?.sourceSnapshot?.questionsAndAnswers)&&r.sourceSnapshot.questionsAndAnswers.length
  ?r.sourceSnapshot.questionsAndAnswers
  :(()=>{
   const ansMap=obSnap?.a||{};
   const out=[];
   if(typeof OBS!=='undefined'){
    OBS.forEach(([secTitle,qs])=>{
     qs.forEach(([code,label])=>{
      const val=ansMap[code];
      if(val&&String(val).trim())out.push({section:secTitle,question:label,answer:val});
     });
    });
   }
   if(!out.length){
    if(bObj.name){
     out.push({section:'Brand Information',question:'Brand name',answer:bObj.name});
     if(bObj.industry)out.push({section:'Brand Information',question:'Industry',answer:bObj.industry});
     if(bObj.description)out.push({section:'Brand Information',question:'Description',answer:bObj.description});
    }
   }
   return out;
  })();
 const answersCard=`<div class="card" style="margin-top:16px;background:var(--canvas);border-left:4px solid #1F6B4A"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><h2 style="margin:0">Client’s original answers</h2><span class="tag" style="background:var(--mint)">📋 Client intake</span></div><p class="mute" style="margin:0 0 12px;font-size:13px">Original onboarding responses submitted for ${esc(r?.brandId||'this brand')} (${esc(brandType)}).</p>${qaList.length?`<dl class="kv" style="margin:0">${qaList.map(q=>`<dt>${esc(q.question)}${q.section?`<div class="mute" style="font-size:11px;font-weight:400">${esc(q.section)}</div>`:''}</dt><dd>${esc(Array.isArray(q.answer)?q.answer.join(', '):q.answer)}</dd>`).join('')}</dl>`:'<p class="mute" style="margin:0">No client onboarding answers recorded yet.</p>'}</div>`;
 return infoBar+`<div class="g2" style="grid-template-columns:1.35fr 1fr;align-items:start"><div>${html}</div><div>${answersCard}</div></div>`;
}
function head(E,w,k){const a=[];if(w&&!E.noCreate)a.push(`<button class="btn p" onclick="act('${k}',null,'new')">+ ${k==='users'?'Add user':'New '+esc(E.n)}</button>`);
 let briefWaitNote='';
 if(E.gen&&can(k)){
  const bs=getBrandBriefState(S.brand);
  if(bs.generating)a.push(`<button class="btn p" disabled>Generating brief…</button>`);
  else if(bs.hasActiveBrief)a.push(`<button class="btn" onclick="gen(true)">Regenerate brief</button>`);
  else if(!bs.onboardingSubmitted){
   a.push(`<button class="btn" disabled title="Waiting for the client to submit onboarding answers first">Waiting for client onboarding</button>`);
   briefWaitNote=`<div class="note wn"><b>ⓘ</b><span>The client must complete and submit their onboarding questions first. You’ll receive a notification as soon as they finish so you can generate the Brand Brief from their answers.</span></div>`;
  }
  else if(bs.hasFailedOnly)a.push(`<button class="btn p" onclick="gen()">Retry generate brief</button>`);
  else a.push(`<button class="btn p" onclick="gen()">Generate brief</button>`);
 }
 if(E.upload)a.push(`<button class="btn" disabled title="Not available in the backend yet">Upload strategy</button>`);
 const lk=locked(k)&&!E.ro;
 return `<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>${esc(E.t)}</h1><p>${esc(E.d)}</p></div><div style="display:flex;gap:8px">${a.join('')}</div></div>${briefWaitNote}${lk?`<div class="note wn"><b>🔒</b><span>View-only for your role. You can open and read these records, but not create, edit, delete or change them.</span></div>`:''}${E.note?`<div class="note"><b>ⓘ</b><span>${esc(E.note)}</span></div>`:''}`}
function canSeeBrandFilters(){return S.role==='admin'}
function isBrandVisibleToCurrentRole(r){
 if(!r)return false;
 if(S.role==='client')return r.name===curClientBrand();
 if(S.role==='am'){
  if(S.currentUserId!=null&&r.accountManagerServerId!=null){
   return Number(r.accountManagerServerId)===Number(S.currentUserId);
  }
  const myName=String(MEN.am||'').trim().toLowerCase();
  if(myName&&r.accountManagerId){
   return String(r.accountManagerId).trim().toLowerCase()===myName;
  }
  return false;
 }
 return true;
}
let listPage=function(k){const E=D[k],w=can(k),q=(S.q||'').trim().toLowerCase();let rows=E.rows.map((r,i)=>({r,i})).filter(({r})=>S.role==='client'?(r.brandId?briefMatchesBrand(r,curClientBrand()):(r.name?r.name===curClientBrand():true)):(!S.brand||!r.brandId||(k==='briefs'?briefMatchesBrand(r,S.brand):r.brandId===S.brand))).filter(({r})=>k!=='brands'||isBrandVisibleToCurrentRole(r)).filter(({r})=>k!=='notifications'||S.role!=='client'||(r.title.includes(curClientBrand())&&!r.internal)).filter(({r})=>{if(!q)return true;const txt=Object.entries(r).filter(([a])=>a!=='_id'&&a!=='password'&&a!=='sourceSnapshot'&&a!=='brandServerId'&&a!=='accountManagerServerId').map(([a,v])=>a==='isActive'?(v?'active':'inactive'):typeof v==='object'&&v!==null?JSON.stringify(v):String(v??'')).join(' ').toLowerCase();return txt.includes(q)});
 if(k==='briefs'&&S.role==='cc'&&getApiToken()&&!S.offlineMode){
  const approvedOnly=rows.filter(({r})=>r.status==='APPROVED');
  if(approvedOnly.length||rows.every(({r})=>r.status!=='APPROVED'))rows=approvedOnly;
 }
 if(k==='notifications'&&S.nf==='unread')rows=rows.filter(({r})=>!r.isRead);
 if(k==='brands'&&canSeeBrandFilters()){
  const bs=S.bf||'all',bt=S.btf||'all';
  if(bs!=='all')rows=rows.filter(({r})=>r.status===bs);
  if(bt!=='all')rows=rows.filter(({r})=>r.teamId===bt);
 }
 let h=head(E,w,k);
 if(k==='users'&&S.role==='admin'){
  h+=`<div style="display:flex;justify-content:flex-end;margin:-8px 0 14px"><button class="btn sm" onclick="openAddJobTitleModal()">+ Add job title</button></div>`;
 }
 if(k==='briefs'&&S.brand&&typeof ensureBrandOnboardingLoaded==='function'){
  ensureBrandOnboardingLoaded(S.brand);
 }
 if(k==='brands'&&canSeeBrandFilters()){
  const bs=S.bf||'all',bt=S.btf||'all';
  h+=`<div class="tb2" style="margin:0 0 16px"><select aria-label="Filter brands by status" onchange="S.bf=this.value;view(false)"><option value="all" ${bs==='all'?'selected':''}>All statuses</option>${['ACTIVE','ONBOARDING','ARCHIVED'].map(x=>`<option value="${x}" ${bs===x?'selected':''}>${lab(x)}</option>`).join('')}</select><select aria-label="Filter brands by team" onchange="S.btf=this.value;view(false)"><option value="all" ${bt==='all'?'selected':''}>All teams</option>${T.map(x=>`<option value="${esc(x)}" ${bt===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`;
 }
 if(k==='notifications')h+=`<div class="seg" role="group" aria-label="Filter notifications" style="width:max-content;margin:0 0 16px">${['all','unread'].map(x=>`<button class="${S.nf===x?'on':''}" aria-pressed="${S.nf===x}" onclick="S.nf='${x}';view()">${x==='all'?'All':'Unread'}</button>`).join('')}</div>`;
 if(!rows.length){
  if(k==='briefs'&&S.brand){
   const bs=getBrandBriefState(S.brand);
   const qa=Array.isArray(bs.brandRow?.onboardingQa)?bs.brandRow.onboardingQa:[];
   if(bs.onboardingSubmitted&&can(k)){
    const qaCard=qa.length?`<div class="card" style="margin-top:16px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><h2 style="margin:0">Client onboarding answers</h2><span class="pill ok">Submitted</span></div><dl class="kv" style="margin:0">${qa.map(item=>`<dt>${esc(item.question)}${item.section?`<div class="mute" style="font-size:11px;font-weight:400">${esc(item.section)}</div>`:''}</dt><dd>${esc(Array.isArray(item.answer)?item.answer.join(', '):typeof item.answer==='boolean'?(item.answer?'Yes':'No'):String(item.answer??''))}</dd>`).join('')}</dl></div>`:'';
    return h+`<div class="card empty"><span class="chip" style="background:var(--mint)">${ic('doc')}</span><h2>Onboarding submitted — ready to generate brief</h2><p class="mute">${esc(S.brand)} completed onboarding. Click Generate brief to create the Brand Brief from the client’s answers.</p><div style="margin-top:16px"><button class="btn p" ${bs.generating?'disabled':''} onclick="gen()">${bs.generating?'Generating brief…':'Generate brief'}</button></div></div>`+qaCard;
   }
  }
  return h+`<div class="card empty"><span class="chip">${ic(N[k][1])}</span><h2>Nothing here yet</h2><p class="mute">${S.q?'No results match your search. Try a different keyword.':(w?'Create your first '+esc(E.n)+' to get started.':'There are no records to show yet.')}</p></div>`;
 }
 const del=w&&!E.noDelete&&(k!=='users'||S.role==='admin');
 h+=`<div class="card" style="padding:20px 12px"><div class="tw"><table><thead><tr>${E.cols.map(c=>`<th scope="col">${esc(c[1])}</th>`).join('')}<th scope="col"></th></tr></thead><tbody>${rows.map(({r,i})=>`<tr>${E.cols.map((c,j)=>`<td>${j===0?`<span class="chip" style="background:${['var(--lilac)','var(--peach)','var(--sky)','var(--mint)'][i%4]}">${ic(N[k][1])}</span>`:''}${cell(c[0],r[c[0]],E,j===0,r)}</td>`).join('')}<td><div class="ra"><button class="btn sm t" onclick="act('${k}',${i},'view')">View</button>${(E.acts?E.acts(r):[]).map(a=>`<button class="btn sm" onclick="act('${k}',${i},'${a[1]}')">${esc(a[0])}</button>`).join('')}${w&&E.f.length?`<button class="btn sm" onclick="act('${k}',${i},'edit')">Edit</button>`:''}${del?`<button class="btn sm dg" onclick="act('${k}',${i},'del')">Delete</button>`:''}</div></td></tr>`).join('')}</tbody></table></div></div>`;
 if(k==='brands'&&S.role==='admin'&&typeof adminActivityQGroupsCard==='function')h+=adminActivityQGroupsCard();
 return h};
function dashboard(){const U=D.users.rows,B=D.brands.rows,act=U.filter(u=>u.isActive).length,q=(S.q||'').trim().toLowerCase();
 const ad=S.role==='admin'&&API_CACHE.adminDashboard?API_CACHE.adminDashboard:null;
 const totalUsersDisplay=ad&&typeof ad.totalEmployees==='number'?(ad.totalEmployees+(ad.totalClients||0)):U.length;
 const activeUsersDisplay=ad&&typeof ad.activeEmployees==='number'?ad.activeEmployees:act;
 const totalTeamsDisplay=ad&&typeof ad.totalTeams==='number'?ad.totalTeams:T.length;
 const per=T.map(t=>B.filter(b=>b.teamId===t).length),cov=per.filter(x=>x).length,un=B.filter(b=>!T.includes(b.teamId)).length;
 const TC=['#17171C','#6B5FC7','#E8806A','#1F6B4A','#2F7FB5'],TD=['#17171C','#DCD6FF','#FFD9CD','#D8F2E4','#D8EEF8'];
 const al=[];const f=D.briefs.rows.filter(b=>b.status==='FAILED'||b.status==='NEEDS_CHANGES'||b.status==='GENERATED').length,rv=PLANS.filter(p=>(p.status||'DRAFT')==='IN_REVIEW').length,od=(typeof TK!=='undefined'&&typeof isOd==='function')?TK.filter(isOd).length:D.tasks.rows.filter(t=>t.status!=='DONE'&&t.plannedDeadline<'2026-11-18').length;
 if(f)al.push(['er',`${f} brief${f===1?'':'s'} need action`,'Open Brands → Brand Brief to review or retry.']);if(rv)al.push(['wn',`${rv} content plan${rv===1?'':'s'} waiting for review`,'Review to unblock the team.']);if(od)al.push(['wn',`${od} overdue task${od===1?'':'s'}`,'Open Tasks to resolve overdue deadlines.']);
 const teamRows=T.map((t,i)=>({t,i})).filter(({t})=>!q||t.toLowerCase().includes(q)||B.some(b=>b.teamId===t&&b.name.toLowerCase().includes(q)));
 const alRows=al.filter(a=>!q||(a[1]+' '+a[2]).toLowerCase().includes(q));
 let searchBanner='';
 if(q){
  const mb=B.map((b,i)=>({b,i})).filter(({b})=>[b.name,b.industry,b.teamId,b.accountManagerId,b.status].join(' ').toLowerCase().includes(q));
  const mu=U.map((u,i)=>({u,i})).filter(({u})=>[u.fullName,u.email,u.roleId,u.jobTitleId,u.teamId].join(' ').toLowerCase().includes(q));
  const mt=T.filter(t=>t.toLowerCase().includes(q));
  const mtk=(typeof TK!=='undefined'?TK:[]).filter(t=>[t.title,t.brand,t.assignee,t.status].join(' ').toLowerCase().includes(q));
  const tot=mb.length+mu.length+mt.length+mtk.length;
  searchBanner=`<div class="card" style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2>Search results for “${esc(S.q.trim())}”</h2><span class="pill lc">${tot} match${tot===1?'':'es'}</span></div>${tot?`
   ${mb.length?`<div style="margin-bottom:8px"><span class="mono mute">BRANDS (${mb.length})</span><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">${mb.map(({b,i})=>`<button class="btn sm" onclick="S.q='';S.page='brands';act('brands',${i},'view')">${esc(b.name)}</button>`).join('')}</div></div>`:''}
   ${mu.length?`<div style="margin-bottom:8px"><span class="mono mute">USERS (${mu.length})</span><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">${mu.map(({u,i})=>`<button class="btn sm" onclick="act('users',${i},'view')">${esc(u.fullName)} · ${esc(u.roleId)}</button>`).join('')}</div></div>`:''}
   ${mt.length?`<div style="margin-bottom:8px"><span class="mono mute">TEAMS (${mt.length})</span><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">${mt.map(t=>`<button class="btn sm" onclick="teamView(decodeURIComponent('${encodeURIComponent(t)}'))">${esc(t)}</button>`).join('')}</div></div>`:''}
   ${mtk.length?`<div><span class="mono mute">TASKS (${mtk.length})</span><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">${mtk.slice(0,8).map(t=>`<button class="btn sm" onclick="tdet(${t.id})">${esc(t.title)}</button>`).join('')}</div></div>`:''}`:'<p class="mute" style="margin:0">No matching brands, users, teams, or tasks found.</p>'}</div>`;
 }
 return `<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>Dashboard</h1><p>Overview of brands, teams and workload.</p></div><span class="pill ${al.length?'wn':'ok'}">${al.length?al.length+' items need attention':'All systems operational'}</span></div>
${searchBanner}
<div class="g3"><div class="card"><span class="eb" style="background:none;padding:0">Cutout / Editorial</span><div style="font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:12px;margin-top:12px">Total brands</div><div class="big">${B.length}<small>Brands</small></div><div class="sep"><span class="tag pe">${B.length-un} assigned</span><span class="mute">${un} brands without a team</span></div></div>
<div class="card"><span class="eb" style="background:none;padding:0">Arch / Campaign</span><div style="font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:12px;margin-top:12px">Total users</div><div class="big">${totalUsersDisplay}<small>Studio seats</small></div><div class="sep"><span class="tag lc">${activeUsersDisplay} active</span><span class="mute">${Math.max(0,totalUsersDisplay-activeUsersDisplay)} deactivated account</span></div></div>
<div class="card tk" style="overflow:visible"><span class="eb" style="background:none;padding:0">Ticket / Modular</span><div style="font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:12px;margin-top:12px">Active teams</div><div class="big">${totalTeamsDisplay}<small>Operational units</small></div><div class="dash"></div><span class="tag" style="background:var(--mint)">${cov===T.length?'All covered':'Gaps found'}</span><span class="mute">${cov} of ${T.length} teams have assigned brands</span></div></div>
<div class="g2"><div><div class="card" style="min-height:420px"><div style="display:flex;justify-content:space-between;align-items:center"><div><h2 style="display:inline">Brands per team</h2> <span class="pill lc" style="margin-left:8px">${teamRows.length} teams</span></div><span class="mono mute">Radius 24px</span></div><p class="mute">Brands currently assigned to each team in the workspace.</p>
${teamRows.length?teamRows.map(({t,i})=>`<div class="tb"><span style="display:flex;gap:10px;align-items:center;font-weight:600"><i style="width:10px;height:10px;border-radius:50%;background:${TD[i%TD.length]};border:1px solid ${TC[i%TC.length]}"></i>${esc(t)}</span><div class="bar"><i style="width:${Math.min(100,per[i]/2*100)}%;background:${TC[i%TC.length]}"></i></div><span>${per[i]} brands</span><span class="mono mute">${Math.min(100,per[i]/2*100)}%</span></div>`).join(''):'<p class="mute">No teams match your search.</p>'}
<div class="sep" style="justify-content:space-between;margin-top:32px"><span class="mute">Total assigned brands: <b style="color:var(--ink)">${B.length-un}</b></span><span class="mute">Updated today</span></div></div></div>
<div><div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2>Attention required</h2><span class="pill ${alRows.length?'wn':'ok'}">${alRows.length} alerts</span></div>
${alRows.length?alRows.map(a=>`<div class="note ${a[0]==='er'?'':'wn'}" style="${a[0]==='er'?'background:var(--eb);color:var(--et)':''};flex-direction:column;gap:2px"><b>${esc(a[1])}</b><span style="font-weight:500">${esc(a[2])}</span></div>`).join(''):'<div class="note ok"><b>✓</b><span>'+(q?'No alerts match your search.':'Every brand has a team assigned.')+'</span></div>'}</div>
<div class="card dark"><div class="ring"></div><span class="tag">Agency shape DNA</span><span class="mono" style="display:block;color:#BDBCC4;margin-top:16px">A quick tip</span><h2>Make the silhouette do the branding.</h2><p>Balance workloads, not just seats. Spreading brand ownership evenly across teams keeps creative momentum high and avoids bottlenecks.</p></div></div></div>`}
function onboarding(){return `<div class="ph"><div><span class="eb">Client</span><h1>Client onboarding</h1><p>The onboarding details we have for your brand.</p></div></div>
<div class="note"><b>ⓘ</b><span>Submitting answers is not available yet. This page is view-only.</span></div>
<div class="g2" style="grid-template-columns:1.4fr 1fr"><div class="card tk" style="overflow:visible"><span class="eb" style="background:var(--lilac);color:var(--ink)">Lumen Skincare</span><h2 style="font-size:28px;margin:8px 0 4px">Onboarding summary</h2><div class="dash"></div>
<dl class="kv" style="margin:0"><dt>Main category</dt><dd>Beauty & Personal Care</dd><dt>Activity type</dt><dd>E-commerce</dd><dt>Template version</dt><dd class="mono" style="font-size:13px">v2.1</dd><dt>Status</dt><dd>${pill('SUBMITTED')}</dd><dt>Submitted at</dt><dd class="mono" style="font-size:13px">2026-10-28 14:20</dd></dl></div>
<div class="card" style="background:var(--lilac);border-color:var(--lilac);color:var(--ink)"><div class="arch" style="background:#F2EFFF"><i style="background:var(--lilac)"></i></div><h2 style="margin-top:100px">What happens next</h2><p style="max-width:260px">Your account manager reviews your answers and prepares your brand brief.</p><button class="btn" disabled style="margin-top:16px;background:var(--paper);color:var(--ink)">Submit answers</button></div></div>`}
const PROFILE_STORE_KEY='orvia_profiles_v1';
function loadProfilesMap(){try{return JSON.parse(localStorage.getItem(PROFILE_STORE_KEY)||'{}')||{}}catch{return{}}}
function saveProfileStore(email,patch){
 const em=String(email||'').trim().toLowerCase();
 if(!em)return;
 const map=loadProfilesMap();
 map[em]={...(map[em]||{}),...patch};
 try{localStorage.setItem(PROFILE_STORE_KEY,JSON.stringify(map))}catch{/* ignore */}
}
function getCurrentEmail(){
 const m=ME[S.role]||['User',''];
 return String(S.currentEmail||(m[0].split(' ')[0].toLowerCase()+'@agency-clean.co')).trim().toLowerCase();
}
function getCurrentProfile(){
 const m=ME[S.role]||['User',''];
 const em=getCurrentEmail();
 const stored=loadProfilesMap()[em]||{};
 const userRow=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===em)||{};
 return {
  fullName:stored.fullName||m[0],
  title:stored.title!==undefined?stored.title:m[1],
  email:em,
  phone:stored.phone!==undefined?stored.phone:(userRow.phone||''),
  photo:stored.photo||'',
 };
}
function applyStoredProfile(email){
 const em=String(email||'').trim().toLowerCase();
 if(!em)return;
 const stored=loadProfilesMap()[em];
 if(!stored)return;
 if(stored.fullName){
  ME[S.role]=[stored.fullName,stored.title!==undefined?stored.title:(ME[S.role]?.[1]||ROLES[S.role])];
  if(typeof MEN!=='undefined')MEN[S.role]=stored.fullName;
 }else if(stored.title!==undefined&&ME[S.role]){
  ME[S.role]=[ME[S.role][0],stored.title];
 }
}
function avatarHtml(name,photo,extraStyle=''){
 const ini=String(name||'U').split(' ').filter(Boolean).map(x=>x[0]).join('').slice(0,2).toUpperCase();
 if(photo&&/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(photo)){
  return `<div class="av" style="overflow:hidden;padding:0;${extraStyle}"><img src="${photo}" alt="${esc(name)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`;
 }
 return `<div class="av"${extraStyle?` style="${extraStyle}"`:''}>${esc(ini)}</div>`;
}
let _pendingPhoto=null;
function onProfilePhoto(inp){
 const f=inp?.files?.[0];
 if(!f)return;
 if(!f.type.startsWith('image/'))return toast('Please choose an image file.');
 if(f.size>4*1024*1024)return toast('Image must be smaller than 4 MB.');
 const reader=new FileReader();
 reader.onload=()=>{
  const img=new Image();
  img.onload=()=>{
   try{
    const max=240;
    const scale=Math.min(1,max/Math.max(img.width,img.height));
    const c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(img.width*scale));
    c.height=Math.max(1,Math.round(img.height*scale));
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    _pendingPhoto=c.toDataURL('image/jpeg',0.85);
   }catch{
    _pendingPhoto=String(reader.result||'');
   }
   const prev=document.getElementById('ep-avatar-preview');
   if(prev)prev.outerHTML=`<div id="ep-avatar-preview" class="av" style="width:68px;height:68px;font-size:22px;overflow:hidden;padding:0;flex-shrink:0"><img src="${_pendingPhoto}" alt="Preview" style="width:100%;height:100%;object-fit:cover;display:block"></div>`;
   const rmBtn=document.getElementById('ep-remove-photo');
   if(rmBtn)rmBtn.style.display='inline-flex';
  };
  img.src=String(reader.result||'');
 };
 reader.readAsDataURL(f);
}
function removeProfilePhoto(){
 _pendingPhoto='';
 const p=getCurrentProfile();
 const ini=String(p.fullName||'U').split(' ').filter(Boolean).map(x=>x[0]).join('').slice(0,2).toUpperCase();
 const prev=document.getElementById('ep-avatar-preview');
 if(prev)prev.outerHTML=`<div id="ep-avatar-preview" class="av" style="width:68px;height:68px;font-size:22px;flex-shrink:0">${esc(ini)}</div>`;
 const rmBtn=document.getElementById('ep-remove-photo');
 if(rmBtn)rmBtn.style.display='none';
 const fileInput=document.getElementById('ep-photo-file');
 if(fileInput)fileInput.value='';
}
function editProfile(){
 const p=getCurrentProfile();
 _pendingPhoto=null;
 const ini=String(p.fullName||'U').split(' ').filter(Boolean).map(x=>x[0]).join('').slice(0,2).toUpperCase();
 const avPrev=p.photo&&/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(p.photo)
  ?`<div id="ep-avatar-preview" class="av" style="width:68px;height:68px;font-size:22px;overflow:hidden;padding:0;flex-shrink:0"><img src="${p.photo}" alt="${esc(p.fullName)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`
  :`<div id="ep-avatar-preview" class="av" style="width:68px;height:68px;font-size:22px;flex-shrink:0">${esc(ini)}</div>`;
 modal(`<div class="dlg"><h2>Edit profile</h2><p class="mute" style="margin:0 0 20px">Update your photo, name, title, and phone number.</p>
  <div style="display:flex;gap:16px;align-items:center;margin-bottom:20px;flex-wrap:wrap">
   ${avPrev}
   <div style="display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;gap:8px;flex-wrap:wrap">
     <label class="btn sm" style="cursor:pointer">Upload photo<input id="ep-photo-file" type="file" accept="image/*" style="display:none" onchange="onProfilePhoto(this)"></label>
     <button id="ep-remove-photo" type="button" class="btn sm dg" style="display:${p.photo?'inline-flex':'none'}" onclick="removeProfilePhoto()">Remove photo</button>
    </div>
    <span class="mute" style="font-size:12px">PNG, JPG or WEBP · up to 4 MB</span>
   </div>
  </div>
  <div class="pg">
   <div class="fl"><label><b style="font-weight:600">Full Name <em style="color:var(--et);font-style:normal">*</em></b></label><input id="ep-name" type="text" value="${esc(p.fullName)}" placeholder="Your full name"></div>
   <div class="fl"><label>Phone Number</label><input id="ep-phone" type="tel" value="${esc(p.phone)}" placeholder="e.g. +20 100 000 0000"></div>
   <div class="fl"><label>Title / Subtitle</label><input id="ep-title" type="text" value="${esc(p.title)}" placeholder="e.g. Workspace owner"></div>
   <div class="fl"><label>Email</label><input type="email" value="${esc(p.email)}" readonly style="opacity:.75"></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveProfile()">Save changes</button></div>
 </div>`);
}
function saveProfile(){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const fullName=($('#ep-name')?.value||'').trim();
 const phone=($('#ep-phone')?.value||'').trim();
 const title=($('#ep-title')?.value||'').trim();
 if(fullName.length<2)return toast('Full name must be at least 2 characters.');
 if(phone.length>30)return toast('Phone number must not exceed 30 characters.');
 dlg._submitted=true;
 const p=getCurrentProfile();
 const nextPhoto=_pendingPhoto!==null?_pendingPhoto:p.photo;
 const nextTitle=title||p.title||ROLES[S.role];
 saveProfileStore(p.email,{fullName,phone,title:nextTitle,photo:nextPhoto});
 ME[S.role]=[fullName,nextTitle];
 if(typeof MEN!=='undefined')MEN[S.role]=fullName;
 const uRow=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===p.email);
 if(uRow){uRow.fullName=fullName;uRow.phone=phone}
 _pendingPhoto=null;
 closeM();
 toast('Profile updated');
 render(false);
 if(getApiToken()&&!S.offlineMode){
  apiCall('/auth/me',{method:'PATCH',body:{fullName,phone:phone||null}}).catch(()=>{});
 }
}
function account(){const p=getCurrentProfile();return `<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>Profile & password</h1><p>Your account details and sign-in security.</p></div><button class="btn" onclick="logout()">Log out</button></div>
<div class="g2" style="grid-template-columns:1fr 1fr"><div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap"><div style="display:flex;gap:16px;align-items:center">${avatarHtml(p.fullName,p.photo,'width:56px;height:56px;font-size:18px;flex-shrink:0')}<div><h2>${esc(p.fullName)}</h2><span class="mute">${esc(p.title)}</span></div></div><button type="button" class="btn sm" onclick="editProfile()">Edit profile</button></div>
<dl class="kv"><dt>Email</dt><dd>${esc(p.email)}</dd><dt>Phone</dt><dd>${esc(p.phone||'—')}</dd><dt>Role</dt><dd>${esc(ROLES[S.role])}</dd><dt>Access</dt><dd>${S.role==='admin'?'Full access (bypasses permission checks)':'Granted by role permissions'}</dd><dt>Session</dt><dd><span class="pill ok">Signed in</span></dd></dl></div>
<div class="card"><h2>Change password</h2><p class="mute" style="margin:4px 0 20px">Use at least 12 characters.</p>${F('currentPassword','Current password','password')}${F('newPassword','New password','password','At least 12 characters')}<button class="btn p" onclick="chg()">Update password</button></div></div>`}
const F=(n,l,t='text',h='',v='')=>`<div class="fl ${S.err[n]?'bad':''}"><label>${esc(l)}<span>${esc(n)}</span></label>${t==='password'?`<div class="pw-wrap"><input data-f="${esc(n)}" type="password" value="${esc(v)}" autocomplete="current-password"><button type="button" class="pw-btn" onclick="togPw(this)" aria-label="Show password" title="Show password">${ic('eye')}</button></div>`:`<input data-f="${esc(n)}" type="${esc(t)}" value="${esc(v)}" autocomplete="off">`}${S.err[n]?`<small>${esc(S.err[n])}</small>`:h?`<small>${esc(h)}</small>`:''}</div>`;
function togPw(b){const i=b.previousElementSibling,sh=i.type==='password';i.type=sh?'text':'password';b.innerHTML=ic(sh?'eyeOff':'eye');b.setAttribute('aria-label',sh?'Hide password':'Show password');b.title=sh?'Hide password':'Show password'}
const DEMO_PW_KEY='orvia_demo_pw_hashes_v2';
function hashDemoPw(email,pw){
 const s=String(email||'').trim().toLowerCase()+'::'+String(pw||'');
 let h1=0xdeadbeef^s.length,h2=0x41c6ce57^s.length;
 for(let i=0;i<s.length;i++){
  const ch=s.charCodeAt(i);
  h1=Math.imul(h1^ch,2654435761);
  h2=Math.imul(h2^ch,1597334677);
 }
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
 h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');
}
function loadDemoPwMap(){try{return JSON.parse(localStorage.getItem(DEMO_PW_KEY)||'{}')||{}}catch{return{}}}
function saveDemoPw(email,pw){
 const em=String(email||'').trim().toLowerCase();
 if(!em||!pw)return;
 const map=loadDemoPwMap();
 map[em]=hashDemoPw(em,pw);
 try{localStorage.setItem(DEMO_PW_KEY,JSON.stringify(map))}catch{/* ignore */}
}
function checkDemoPw(email,pw){
 const em=String(email||'').trim().toLowerCase();
 const map=loadDemoPwMap();
 return Boolean(map[em]&&map[em]===hashDemoPw(em,pw));
}
const DEMO_BRANDS_KEY='orvia_demo_brands_v1';
const DEMO_USERS_KEY='orvia_demo_users_v1';
function loadDemoUsers(){try{const a=JSON.parse(localStorage.getItem(DEMO_USERS_KEY)||'[]');return Array.isArray(a)?a:[]}catch{return[]}}
function saveDemoUser(user){
 if(!user||!user.email)return;
 const email=String(user.email||'').trim().toLowerCase();
 if(!email)return;
 const list=loadDemoUsers().filter(x=>String(x.email||'').trim().toLowerCase()!==email);
 list.unshift({fullName:user.fullName||email,email,roleId:user.roleId||'Creative',jobTitleId:user.jobTitleId||'',teamId:user.teamId||'—',isActive:user.isActive!==false,brandName:user.brandName||''});
 try{localStorage.setItem(DEMO_USERS_KEY,JSON.stringify(list))}catch{/* ignore */}
}
function removeDemoUser(email){
 const em=String(email||'').trim().toLowerCase();
 if(!em)return;
 const list=loadDemoUsers().filter(x=>String(x.email||'').trim().toLowerCase()!==em);
 try{localStorage.setItem(DEMO_USERS_KEY,JSON.stringify(list))}catch{/* ignore */}
}
function loadDemoBrands(){try{const a=JSON.parse(localStorage.getItem(DEMO_BRANDS_KEY)||'[]');return Array.isArray(a)?a:[]}catch{return[]}}
function saveDemoBrand(brand){
 if(!brand||!brand.name)return;
 const list=loadDemoBrands().filter(x=>String(x.name||'').toLowerCase()!==String(brand.name||'').toLowerCase());
 list.unshift({name:brand.name,industry:brand.industry||'',websiteUrl:brand.websiteUrl||'',description:brand.description||'',status:brand.status||'ACTIVE',email:String(brand.email||'').trim().toLowerCase(),clientId:brand.clientId||brand.name,accountManagerId:brand.accountManagerId||'',teamId:brand.teamId||'—'});
 try{localStorage.setItem(DEMO_BRANDS_KEY,JSON.stringify(list))}catch{/* ignore */}
}
(function hydrateDemoBrands(){
 const saved=loadDemoBrands();
 saved.slice().reverse().forEach(b=>{
  if(!b?.name)return;
  if(!D.brands.rows.some(x=>String(x.name||'').toLowerCase()===String(b.name||'').toLowerCase())){
   D.brands.rows.unshift({...b});
   if(!BR.includes(b.name))BR.push(b.name);
  }
  if(b.email&&!D.users.rows.some(u=>String(u.email||'').trim().toLowerCase()===b.email)){
   D.users.rows.push({fullName:b.name,email:b.email,roleId:'Client',jobTitleId:'Client',teamId:'—',isActive:true,brandName:b.name});
  }
 });
})();
(function hydrateDemoUsers(){
 // Members created from the Users screen used to live only in memory, so they
 // disappeared on refresh and their password looked "wrong" at sign-in.
 loadDemoUsers().slice().reverse().forEach(u=>{
  if(!u?.email)return;
  if(!D.users.rows.some(x=>String(x.email||'').trim().toLowerCase()===String(u.email||'').trim().toLowerCase())){
   D.users.rows.push({...u});
  }
 });
})();
/* Session persistence: keep the signed-in user (demo or brand) across a page
 * refresh instead of dropping back to the login screen. */
const SESSION_KEY='orvia_session_v1';
function saveSession(){
 try{
  if(!S.authed||!S.role||!NAV[S.role]){localStorage.removeItem(SESSION_KEY);return}
  const data={v:1,role:S.role,page:S.page||NAV[S.role][0],currentEmail:S.currentEmail||'',
   clientBrand:S.clientBrand||null,brand:S.brand||null,currentUserId:S.currentUserId??null,
   backendRole:S.backendRole||'',jobTitle:S.jobTitle||'',offlineMode:Boolean(S.offlineMode),
   me:Array.isArray(ME[S.role])?ME[S.role]:null,menu:(typeof MEN!=='undefined'?MEN[S.role]:'')||''};
  localStorage.setItem(SESSION_KEY,JSON.stringify(data));
 }catch{/* ignore */}
}
function clearSession(){
 try{localStorage.removeItem(SESSION_KEY)}catch{/* ignore */}
}
function restoreSession(){
 try{
  const raw=localStorage.getItem(SESSION_KEY);
  if(!raw)return false;
  const d=JSON.parse(raw);
  if(!d||!d.role||!NAV[d.role]||!d.currentEmail){clearSession();return false}
  const email=String(d.currentEmail||'').trim().toLowerCase();
  // Only restore accounts that still exist locally.
  const known=DEMO_ACCOUNTS[email]||loadDemoUsers().some(x=>String(x.email||'').trim().toLowerCase()===email)||loadDemoBrands().some(b=>String(b.email||'').trim().toLowerCase()===email);
  if(!known){clearSession();return false}
  S.role=d.role;
  S.currentEmail=email;
  S.clientBrand=d.clientBrand||null;
  S.brand=d.brand||null;
  S.currentUserId=d.currentUserId??null;
  S.backendRole=d.backendRole||'';
  S.jobTitle=d.jobTitle||'';
  S.offlineMode=Boolean(d.offlineMode);
  if(Array.isArray(d.me))ME[d.role]=d.me;
  if(typeof MEN!=='undefined'&&d.menu)MEN[d.role]=d.menu;
  if(d.role==='client'&&typeof switchClientOnboarding==='function')switchClientOnboarding(S.clientBrand);
  S.page=isAllowedPage(d.role,d.page)?d.page:NAV[d.role][0];
  S.auth='login';S.authed=true;S.sub=null;S.det=null;S.err={};S.busy=false;
  return true;
 }catch{return false}
}
let chg=function(){
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 const cur=String(v.currentPassword||'');
 const next=String(v.newPassword||'');
 if(!cur)S.err.currentPassword='Enter your current password.';
 if(next.length<12)S.err.newPassword='Use at least 12 characters.';
 else if(cur&&next===cur)S.err.newPassword='New password must differ from current password.';
 if(Object.keys(S.err).length)return view(false);
 const em=getCurrentEmail();
 const pwMap=loadDemoPwMap();
 const demo=DEMO_ACCOUNTS[em];
 const currentOk=pwMap[em]?checkDemoPw(em,cur):Boolean(demo&&cur===demo.password);
 if(!currentOk){
  S.err.currentPassword='Current password is incorrect.';
  toast('Current password is incorrect.');
  return view(false);
 }
 if(em)saveDemoPw(em,next);
 toast('Password updated');
 view(false);
};
const PAGES={dashboard,onboarding,account};
/* forms */
function field(n,t,o,v){const r=S.err[n];const c=`<div class="fl ${r?'bad':''}"><label>${esc(hum(n))}<span>${esc(n)}</span></label>`;const e=r?`<small>${esc(r)}</small>`:'';
 let i;if(t==='textarea')i=`<textarea data-f="${esc(n)}">${esc(v??'')}</textarea>`;else if(t==='select')i=`<select data-f="${esc(n)}"><option value="">Select…</option>${o.map(x=>`<option value="${esc(x)}" ${x===v?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
 else if(t==='fk')i=`<input data-f="${esc(n)}" list="dl-${esc(n)}" placeholder="Search…" value="${esc(v??'')}"><datalist id="dl-${esc(n)}">${o.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`;
 else if(t==='switch')return `<div class="fl"><label>${esc(hum(n))}<span>${esc(n)}</span></label><div class="sw"><input type="checkbox" data-f="${esc(n)}" data-b ${v!==false?'checked':''} id="sw"><label for="sw" style="font-weight:600">Active account</label></div></div>`;
 else if(t==='perms')return `<div class="fl" style="grid-column:1/-1"><label>Permissions<span>permissions[]</span></label><div style="display:flex;gap:8px;flex-wrap:wrap">${PERM.map(p=>`<label class="sw" style="font-weight:600"><input type="checkbox" data-pm="${esc(p)}" ${(v||[]).includes(p)?'checked':''}>${esc(p)}</label>`).join('')}</div><small>Only used for Employee accounts. Job title is never a permission.</small></div>`;
 else i=`<input data-f="${esc(n)}" type="${esc(t)}" value="${esc(v??'')}">`;return c+i+e+'</div>'}
function genAutoPassword(len=14){
 const U='ABCDEFGHJKLMNPQRSTUVWXYZ',L='abcdefghijkmnopqrstuvwxyz',Dg='23456789',Sp='!@#$%^&*',All=U+L+Dg+Sp;
 const pick=s=>s[Math.floor(Math.random()*s.length)];
 const arr=[pick(U),pick(L),pick(Dg),pick(Sp)];
 while(arr.length<len)arr.push(pick(All));
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr.join('');
}
function copyCredText(encoded,label='Copied'){
 const txt=decodeURIComponent(encoded||'');
 if(!txt)return;
 if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
  navigator.clipboard.writeText(txt).then(()=>toast(label+' copied')).catch(()=>toast('Copy failed — please copy manually'));
 }else{
  try{
   const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
   document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
   toast(label+' copied');
  }catch{toast('Copy failed — please copy manually')}
 }
}
function showCredentialsModal({kind,name,email,password,invitationSent}){
 if(!password)return;
 const title=kind==='brands'?'Brand account created':'User account created';
 const combined=`Email: ${email}\nPassword: ${password}`;
 const encEmail=encodeURIComponent(email||'');
 const encPw=encodeURIComponent(password||'');
 const encAll=encodeURIComponent(combined);
 modal(`<div class="dlg" data-credentials-modal="1">
  <h2>${esc(title)}</h2>
  <p class="mute" style="margin:4px 0 14px">Account created for <b>${esc(name||email)}</b>. The password was auto-generated by the server.</p>
  <div class="note ok" style="margin-bottom:14px"><b>✓</b><span>${invitationSent?'An invitation email was sent. You can also copy the credentials below.':'Copy and share these credentials securely — this auto-generated password is shown once.'}</span></div>
  <div class="fl">
   <label>Login Email</label>
   <div style="display:flex;gap:8px;align-items:center">
    <input type="text" readonly value="${esc(email||'')}" style="font-family:var(--mono,monospace);flex:1">
    <button type="button" class="btn sm" onclick="copyCredText('${encEmail}','Email')">Copy</button>
   </div>
  </div>
  <div class="fl">
   <label>Auto-generated Password</label>
   <div style="display:flex;gap:8px;align-items:center">
    <input type="text" readonly data-generated-password="1" value="${esc(password||'')}" style="font-family:var(--mono,monospace);font-weight:600;flex:1">
    <button type="button" class="btn sm p" onclick="copyCredText('${encPw}','Password')">Copy</button>
   </div>
  </div>
  <div class="ft">
   <button type="button" class="btn" onclick="copyCredText('${encAll}','Email & password')">Copy email &amp; password</button>
   <button type="button" class="btn p" onclick="closeM()">Done</button>
  </div>
 </div>`);
}
function brandForm(i){
 const E=D.brands,r=i==null?{status:'ACTIVE'}:E.rows[i];
 const bad=n=>S.err[n]?'bad':'',msg=n=>S.err[n]?`<small>${esc(S.err[n])}</small>`:'',lb=t=>`<label><b style="font-weight:600">${t} <em style="color:var(--et);font-style:normal">*</em></b></label>`;
 const ams=[...new Set(['Omar Haddad',...D.users.rows.filter(u=>u.roleId==='Account Manager').map(u=>u.fullName)])];
 const statuses=['ACTIVE','PAUSED','ONBOARDING'];
 return `<h2>${i==null?'New brand':'Edit brand'}</h2><p class="mute" style="margin:0 0 20px">${i==null?'Create the brand workspace and enter its login email. The password is auto-generated by the server.':'Update brand details.'}</p>
<div class="pg">
 <div class="fl ${bad('name')}">${lb('Brand Name')}<input data-f="name" value="${esc(r.name??'')}" placeholder="e.g. Nova Studio">${msg('name')}</div>
 <div class="fl ${bad('industry')}"><label>Industry</label><input data-f="industry" value="${esc(r.industry??'')}" placeholder="e.g. Beauty, Tech, Food">${msg('industry')}</div>
 <div class="fl ${bad('websiteUrl')}"><label>Website URL</label><input data-f="websiteUrl" type="url" value="${esc(r.websiteUrl??'')}" placeholder="https://example.com">${msg('websiteUrl')}</div>
 <div class="fl ${bad('status')}">${lb('Status')}<select data-f="status">${statuses.map(x=>`<option value="${esc(x)}" ${(r.status||'ACTIVE')===x?'selected':''}>${esc(x)}</option>`).join('')}</select>${msg('status')}</div>
 <div class="fl"><label>Account Manager</label><select data-f="accountManagerId"><option value="">Select…</option>${ams.map(x=>`<option value="${esc(x)}" ${x===r.accountManagerId?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
 <div class="fl"><label>Team</label><select data-f="teamId"><option value="—">—</option>${T.map(x=>`<option value="${esc(x)}" ${x===r.teamId?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
 <div class="fl" style="grid-column:1/-1"><label>Description</label><textarea data-f="description" placeholder="Short overview of the brand…">${esc(r.description??'')}</textarea></div>
</div>
<div style="border-top:1px solid var(--line);margin:4px 0 16px;padding-top:20px">
 <h2 style="font-size:17px">Brand account credentials</h2>
 <p class="mute" style="margin:2px 0 16px">${i==null?'Enter the brand’s login email only — a secure password will be auto-generated by the server and displayed once after creation.':'Dedicated login email linked to this brand.'}</p>
 <div class="pg">
  <div class="fl ${bad('email')}" style="grid-column:1/-1">${i==null?lb('Brand Email'):'<label>Brand Email</label>'}<input data-f="email" type="email" value="${esc(r.email??'')}" placeholder="brand@company.com"${i!=null?' readonly style="opacity:.75"':''}>${msg('email')||(i==null?'<small>A secure password will be auto-generated automatically by the backend.</small>':'')}</div>
 </div>
</div>
<div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="save('brands',${i})">${i==null?'Save brand':'Save changes'}</button></div>`;
}
function briefForm(i){
 const r=i==null?{}:D.briefs.rows[i];
 const c=r.content&&typeof r.content==='object'?r.content:{};
 const statuses=['GENERATED','APPROVED','NEEDS_CHANGES','REJECTED'];
 const curStatus=statuses.includes(r.status)?r.status:'GENERATED';
 return `<h2>Edit brief</h2><p class="mute" style="margin:0 0 20px">Update the brief status and notes for ${esc(r.brandId||'this brand')}.</p>
<div class="pg">
 <div class="fl"><label><b style="font-weight:600">Status <em style="color:var(--et);font-style:normal">*</em></b></label><select data-f="status">${statuses.map(x=>`<option value="${esc(x)}" ${x===curStatus?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
 <div class="fl"><label>Tone of Voice</label><input data-f="toneOfVoice" type="text" value="${esc(c.toneOfVoice||c.tone||'')}" placeholder="e.g. Warm, expert"></div>
 <div class="fl" style="grid-column:1/-1"><label>Target Audience</label><input data-f="targetAudience" type="text" value="${esc(typeof c.targetAudience==='string'?c.targetAudience:(c.audience||''))}" placeholder="e.g. Women 25–40"></div>
 <div class="fl" style="grid-column:1/-1"><label>Notes</label><textarea data-f="notes" placeholder="Review notes or revision guidance…">${esc(c.notes||'')}</textarea></div>
</div>
<div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="save('briefs',${i})">Save brief</button></div>`;
}
function form(k,i){if(k==='users')return userForm(i);if(k==='brands')return brandForm(i);if(k==='briefs')return briefForm(i);const E=D[k],r=i==null?{}:E.rows[i];return `<h2>${i==null?'New '+esc(E.n):'Edit '+esc(E.n)}</h2><p class="mute" style="margin:0 0 20px">Fields use the exact API names.</p><div class="pg">${E.f.filter(f=>!(f[0]==='password'&&i!=null)).map(f=>field(f[0],f[1],f[2],r[f[0]])).join('')}</div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="save('${k}',${i})">Save ${esc(E.n)}</button></div>`}
let save=function(k,i){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;const E=D[k],o=Object.fromEntries([...dlg.querySelectorAll('[data-f]')].map(x=>[x.dataset.f,x.dataset.b!==undefined?x.checked:x.value]));
 const pm=[...dlg.querySelectorAll('[data-pm]:checked')].map(x=>x.dataset.pm);if(E.f.some(f=>f[0]==='permissions'))o.permissions=pm;
 S.err={};(E.req||[]).forEach(n=>{if(o[n]===''||o[n]==null)S.err[n]='This field is required.'});
 if(k==='users'){
  o.email=(o.email||'').trim().toLowerCase();
  if(o.email&&!S.err.email&&!/^\S+@\S+\.\S+$/.test(o.email))S.err.email='Enter a valid work email.';
  if(o.email&&!S.err.email&&D.users.rows.some((u,idx)=>idx!==i&&String(u.email||'').trim().toLowerCase()===o.email)){
   S.err.email='This email is already assigned to another user. Each email can only have one role.';
  }
 }
 if(k==='brands'){
  o.name=(o.name||'').trim();
  o.email=(o.email||'').trim().toLowerCase();
  if(o.name&&D.brands.rows.some((b,idx)=>idx!==i&&String(b.name||'').trim().toLowerCase()===o.name.toLowerCase())){
   S.err.name='A brand with this name already exists.';
  }
  if(i==null){
   if(!o.email)S.err.email='Brand email is required.';
   else if(!/^\S+@\S+\.\S+$/.test(o.email))S.err.email='Enter a valid brand email.';
   else if(
    D.users.rows.some(u=>String(u.email||'').trim().toLowerCase()===o.email)||
    D.brands.rows.some(b=>String(b.email||'').trim().toLowerCase()===o.email)
   ){
    S.err.email='This email is already in use by another account.';
   }
  }
 }
 if(Object.keys(S.err).length){const ov=$('.ov');ov.innerHTML=`<div class="dlg">${form(k,i).replace(/value="[^"]*"/g,m=>m)}</div>`;{const rs=ov.querySelector('[data-f=roleId]');if(rs&&k==='users'){rs.value=o.roleId;roleCh(rs)}}ov.querySelectorAll('[data-f]').forEach(x=>{if(x.dataset.b!==undefined)x.checked=o[x.dataset.f];else x.value=o[x.dataset.f]??''});return}
 dlg._submitted=true;
 delete o.password;
 const inv=Boolean(o.sendInvite);delete o.sendInvite;
 const isOfflineDemo=!getApiToken()||Boolean(S.offlineMode);
 let offlineCreds=null;
 if(k==='users'&&i==null){
  S._pendingUserInvite=inv;
  o.isActive=true;o.teamId=o.teamId||'—';
  saveDemoUser(o);
  if(isOfflineDemo){
   const autoPw=genAutoPassword(14);
   saveDemoPw(o.email,autoPw);
   offlineCreds={kind:'users',name:o.fullName,email:o.email,password:autoPw,invitationSent:false};
   S._lastGeneratedCredentials=offlineCreds;
  }
 }
 if(k==='brands'&&i==null){
  o.clientId=o.name;
  o.teamId=o.teamId||'—';
  if(!BR.includes(o.name))BR.push(o.name);
  if(!D.users.rows.some(u=>String(u.email||'').trim().toLowerCase()===o.email)){
   D.users.rows.push({fullName:o.name,email:o.email,roleId:'Client',jobTitleId:'Client',teamId:'—',isActive:true,brandName:o.name});
  }
  saveDemoBrand(o);
  saveDemoUser({fullName:o.name,email:o.email,roleId:'Client',jobTitleId:'Client',teamId:'—',isActive:true,brandName:o.name});
  if(isOfflineDemo){
   const autoPw=genAutoPassword(14);
   saveDemoPw(o.email,autoPw);
   offlineCreds={kind:'brands',name:o.name,email:o.email,password:autoPw,invitationSent:false};
   S._lastGeneratedCredentials=offlineCreds;
  }
 }
 if(k==='briefs'&&i!=null){
  const curContent=E.rows[i]?.content&&typeof E.rows[i].content==='object'?{...E.rows[i].content}:{};
  if(o.notes!==undefined)curContent.notes=o.notes;
  if(o.toneOfVoice!==undefined&&o.toneOfVoice.trim())curContent.toneOfVoice=o.toneOfVoice.trim();
  if(o.targetAudience!==undefined&&o.targetAudience.trim())curContent.targetAudience=o.targetAudience.trim();
  delete o.notes;delete o.toneOfVoice;delete o.targetAudience;
  o.content=curContent;
 }
 if(i==null){if(S.brand&&!o.brandId&&['files','platform','briefs'].includes(k))o.brandId=S.brand;E.rows.unshift(o)}else Object.assign(E.rows[i],o);close();
 if(k==='users'&&i==null){
  if(isOfflineDemo){toast('User added · password auto-generated');if(offlineCreds)showCredentialsModal(offlineCreds)}
 }else if(k==='brands'&&i==null){
  if(isOfflineDemo){toast('Brand created · password auto-generated');if(offlineCreds)showCredentialsModal(offlineCreds)}
 }else{
  toast(i==null?'Saved':'Changes saved');
 }
 view(false)};
function detail(k,r){const E=D[k];return `<h2>${esc(E.t.replace(/s$/,''))} details</h2><dl class="kv">${Object.entries(r).filter(([a])=>a!=='content'&&a!=='_id'&&a!=='errorMessage').map(([a,v])=>`<dt>${esc(hum(a))}</dt><dd>${a==='status'||a==='isActive'?pill(v):(a==='accountUrl'||a==='websiteUrl')&&safeUrl(v)?`<a class="lk" href="${esc(safeUrl(v))}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>`:Array.isArray(v)?esc(v.join(', ')):esc(v)}</dd>`).join('')}</dl>${k==='briefs'?renderBriefContent(r):(r.content?`<div class="mono mute" style="margin-bottom:8px">content (JSON)</div><pre>${esc(JSON.stringify(r.content,null,2))}</pre>`:'')}<div class="ft"><button class="btn p" onclick="closeM()">Close</button></div>`}
let act=function(k,i,a){S.err={};const E=D[k];if(k==='brands'&&a==='view'){S.brand=E.rows[i].name;S.sub=null;S.q='';return render(false)}if(a==='new')return modal(`<div class="dlg">${form(k,null)}</div>`);const r=E.rows[i];
 if(a==='view')return modal(`<div class="dlg">${detail(k,r)}</div>`);if(a==='edit')return modal(`<div class="dlg">${form(k,i)}</div>`);
 if(a==='del')return modal(`<div class="dlg"><h2>Delete this ${esc(E.n)}?</h2><p class="mute">This can’t be undone.</p><div class="ft"><button class="btn" onclick="closeM()">Keep it</button><button class="btn p" style="background:var(--et);border-color:var(--et)" onclick="E_del('${k}',${i})">Delete ${esc(E.n)}</button></div></div>`);
 E.run(a,r);view(false)};
function cleanupDeletedBrand(brand){
 if(!brand)return;
 const bName=String(brand.name||'').trim().toLowerCase();
 const bEmail=String(brand.email||'').trim().toLowerCase();
 if(bName){
  const brIdx=BR.findIndex(x=>String(x||'').trim().toLowerCase()===bName);
  if(brIdx>=0)BR.splice(brIdx,1);
 }
 if(bEmail){
  for(let idx=D.users.rows.length-1;idx>=0;idx--){
   const u=D.users.rows[idx];
   if(String(u.email||'').trim().toLowerCase()===bEmail&&u.roleId==='Client'){
    D.users.rows.splice(idx,1);
   }
  }
  const pwMap=loadDemoPwMap();
  if(pwMap[bEmail]){
   delete pwMap[bEmail];
   try{localStorage.setItem(DEMO_PW_KEY,JSON.stringify(pwMap))}catch{/* ignore */}
  }
  removeDemoUser(bEmail);
 }
 const savedBrands=loadDemoBrands().filter(x=>{
  const sameName=bName&&String(x.name||'').trim().toLowerCase()===bName;
  const sameEmail=bEmail&&String(x.email||'').trim().toLowerCase()===bEmail;
  return !sameName&&!sameEmail;
 });
 try{localStorage.setItem(DEMO_BRANDS_KEY,JSON.stringify(savedBrands))}catch{/* ignore */}
}
function cleanupDeletedUser(user){
 if(!user)return;
 const uEmail=String(user.email||'').trim().toLowerCase();
 if(!uEmail)return;
 D.brands.rows.forEach(b=>{
  if(String(b.email||'').trim().toLowerCase()===uEmail){
   b.email='';
   b.clientId='';
  }
  if(user.fullName&&b.accountManagerId===user.fullName){
   b.accountManagerId='—';
   b.accountManagerServerId=null;
  }
 });
 if(user.fullName&&API_CACHE?.usersByName){
  const uid=API_CACHE.usersByName[user.fullName];
  delete API_CACHE.usersByName[user.fullName];
  if(uid&&API_CACHE.usersById)delete API_CACHE.usersById[uid];
 }
 const pwMap=loadDemoPwMap();
 if(pwMap[uEmail]){
  delete pwMap[uEmail];
  try{localStorage.setItem(DEMO_PW_KEY,JSON.stringify(pwMap))}catch{/* ignore */}
 }
 removeDemoUser(uEmail);
}
let E_del=function(k,i){const row=D[k]?.rows?.[i];D[k].rows.splice(i,1);if(k==='brands')cleanupDeletedBrand(row);if(k==='users')cleanupDeletedUser(row);close();toast('Deleted');view(false)};
let gen=function(regenerate=false){
 const bs=getBrandBriefState(S.brand);
 if(!bs.target)return toast('Open a brand first to generate its brief.');
 if(bs.generating)return toast('A brief is already being generated for this brand.');
 if(bs.hasActiveBrief&&!regenerate)return toast('A brief already exists for '+bs.target+'.');
 if(!bs.onboardingSubmitted)return toast('The client must submit onboarding before generating a Brand Brief.');
 S.briefGenBusy=true;
 const nextVer=bs.list.reduce((mx,r)=>Math.max(mx,parseInt(String(r.version||'0').replace(/\D/g,''),10)||0),0)+1;
 const todayStr=typeof TODAY!=='undefined'?TODAY:new Date().toISOString().slice(0,10);
 const obSnap=typeof getBrandOnboarding==='function'?getBrandOnboarding(bs.target):null;
 const qaSnap=[];
 if(obSnap?.a&&typeof OBS!=='undefined'){
  OBS.forEach(([secTitle,qs])=>{
   qs.forEach(([code,label])=>{
    const val=obSnap.a[code];
    if(val&&String(val).trim())qaSnap.push({section:secTitle,question:label,answer:val});
   });
  });
 }
 const row={
  brandId:bs.target,
  version:'v'+nextVer,
  status:'GENERATED',
  updatedAt:todayStr,
  generatedBy:typeof MEN!=='undefined'?MEN[S.role]:'',
  ...(qaSnap.length?{sourceSnapshot:{mainCategory:obSnap?.cat||'',activityType:obSnap?.act||'',questionsAndAnswers:qaSnap}}:{}),
  content:buildDemoBriefContent(bs.target),
 };
 D.briefs.rows.unshift(row);
 S.briefGenBusy=false;
 toast('Brand Brief generated from client answers.');
 view(false);
};
/* shell */
let go=function(p){const allowed=NAV[S.role];if(!allowed)return;S.page=isAllowedPage(S.role,p)?p:allowed[0];S.q='';if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}S.open=false;S.err={};render()};
let setRole=function(r){S.role=r;S.page=NAV[r][0];S.q='';if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}render()};
let logout=function(){const wasClient=S.role==='client'||S.portalMode==='portal';S.authed=false;S.auth='login';S.clientBrand=null;S.brand=null;S.portalMode=wasClient?'portal':'system';syncRoutePath(wasClient?'/portal/login':'/system/login');render()};
let view=function(sk=false){enforceRoleRoute();const v=$('#view');if(!v)return;if(S.role==='client')S.brand=curClientBrand();const k=S.page,f=()=>{v.innerHTML=PAGES[k]?PAGES[k]():listPage(k)};if(sk){v.innerHTML='<div class="sk" style="width:40%;height:34px"></div><div class="sk" style="width:60%"></div><div class="card"><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>';setTimeout(f,80)}else f()};
let render=function(){const a=$('#app');if(!a)return;if(!S.authed){a.innerHTML=authView();return}saveSession();enforceRoleRoute();
 const m=ME[S.role],nav=NAV[S.role];
 a.innerHTML=`<aside class="side ${S.open?'open':''}"><div class="logo"><i></i><div><b>ORVIA</b><small>${esc(ROLES[S.role])}</small></div></div><div class="nl">Workspace</div><nav class="nav">${nav.map(p=>`<button class="${S.page===p?'on':''}"${S.page===p?' aria-current="page"':''} onclick="go('${p}')">${ic(N[p][1])}${N[p][0]}${p==='notifications'?'<span class="dot"></span>':''}</button>`).join('')}</nav>
 <div class="sf">${S.role==='emp'?`<div class="mini"><div class="mono mute" style="margin-bottom:8px">UserPermission</div>${PERM.map(p=>`<label style="display:flex;gap:8px;align-items:center;font-size:12px;font-weight:600;padding:3px 0"><input type="checkbox" ${S.p[p]?'checked':''} onchange="S.p['${p}']=this.checked;render()" style="accent-color:#17171C">${p}</label>`).join('')}</div>`:S.role==='admin'?`<div class="mini"><div class="mono mute">SETUP PROGRESS</div><div style="display:flex;justify-content:space-between;margin:4px 0 8px"><b>43%</b><span class="mute">complete</span></div><div class="bar"><i style="width:43%"></i></div></div>`:''}
 <div class="me"><div class="av">${esc(m[0].split(' ').map(x=>x[0]).join(''))}</div><div style="min-width:0;flex:1"><b>${esc(m[0])}</b><div class="mute" style="font-size:12px">${esc(m[1])}</div></div><button type="button" class="btn sm t" onclick="logout()" title="Log out" aria-label="Log out" style="width:34px;height:34px;padding:0;justify-content:center;flex-shrink:0;border-radius:10px">${ic('logout')}</button></div></div></aside>
 <main><header class="top"><div class="crumb">Agency workspace / <b>${N[S.page][0]}</b></div><div class="search-wrap"><label class="search">${ic('search')}<input aria-label="Search this page" placeholder="Search this page…" value="${esc(S.q)}" oninput="onSearch(this.value,this)" onfocus="openSearchDD()" onblur="setTimeout(closeSearchDD,140)" onkeydown="if(event.key==='Escape'){if(S.q){event.preventDefault();clearSearch()}else closeSearchDD()}"><button type="button" class="search-clr" onclick="clearSearch()" aria-label="Clear search" title="Clear search" style="display:${S.q?'inline-flex':'none'};border:0;background:transparent;color:var(--mute);cursor:pointer;font-size:16px;line-height:1;padding:0 4px">×</button></label><div id="search-dd" class="search-dd" role="listbox" aria-label="Search results"></div></div></header><section id="view" aria-live="polite"></section></main>`;
 view()};
/* auth */
const LANDING_MSGS=[];
function syncRoutePath(path,replace=false){
 try{
  const cur=window.location.pathname||'/';
  if(cur!==path||(path!=='/'&&window.location.hash)){
   const fn=replace?'replaceState':'pushState';
   if(history&&typeof history[fn]==='function')history[fn](null,'',path);
  }
 }catch{/* ignore in restricted/test environments */}
}
function openLanding(replace=false){
 S.auth='landing';S.err={};S.landingSent=false;
 syncRoutePath('/',replace);
 render();
}
function goToPortal(){
 S.err={};
 S.portalMode='portal';
 if(S.authed&&S.role==='client'){
  S.auth='login';
  syncRoutePath('/portal');
  render();
  return;
 }
 S.auth='login';
 syncRoutePath('/portal/login');
 render();
}
function goToSystem(){
 S.err={};
 S.portalMode='system';
 if(S.authed&&S.role&&S.role!=='client'){
  S.auth='login';
  syncRoutePath('/system');
  render();
  return;
 }
 S.auth='login';
 syncRoutePath('/system/login');
 render();
}
function sendLandingContact(){
 const name=($('#lc-name')?.value||'').trim();
 const email=($('#lc-email')?.value||'').trim();
 const company=($('#lc-company')?.value||'').trim();
 const msg=($('#lc-msg')?.value||'').trim();
 S.err={};
 if(!name)S.err.lcName='Enter your name.';
 if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))S.err.lcEmail='Enter a valid email address.';
 if(!msg)S.err.lcMsg='Enter your message.';
 if(Object.keys(S.err).length)return render();
 LANDING_MSGS.unshift({id:++IDN,name,email,company,msg,at:now()});
 S.landingSent=true;
 toast('Message sent — our team will contact you soon.');
 render();
}
const LP_CASES=[
 {id:'skincare',title:'Skincare Launch Campaign',cat:'Beauty & E-commerce',metric:'+240% Organic Reach',desc:'End-to-end launch strategy, visual identity, and multi-channel content rollout.',note:'Case study content supplied by agency',deliverables:['Brand positioning & AI Brief','24 launch reels & carousels','Creator seeding & community playbook'],results:['+240% organic reach in 60 days','3.2× landing page conversion lift','18K new qualified followers']},
 {id:'roastery',title:'Specialty Roastery Rebrand',cat:'Food & Beverage',metric:'3.1× Engagement Lift',desc:'Brand voice refresh, monthly content system, and community growth playbooks.',note:'Case study content supplied by agency',deliverables:['Refreshed verbal & visual identity','Monthly editorial calendar','Short-form behind-the-scenes series'],results:['3.1× average engagement rate','+68% repeat online orders','42% lower paid acquisition cost']},
 {id:'fitness',title:'Fitness Studio Digital Growth',cat:'Health & Wellness',metric:'120+ Assets / Month',desc:'Always-on reels production and structured campaign execution across platforms.',note:'Case study content supplied by agency',deliverables:['Weekly studio shoot & editing pipeline','Multi-platform publishing calendar','Monthly executive performance reports'],results:['120+ high-performing assets/month','2.8× trial class bookings','94% on-time campaign delivery']}
];
function lpFilterCases(cat){
 S.lpCaseCat=cat||'All';
 render();
}
function lpOpenCase(id){
 const c=LP_CASES.find(x=>x.id===id);
 if(!c)return;
 modal(`<div class="dlg" style="max-width:600px">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
   <span class="tag lc">${esc(c.cat)}</span>
   <span class="lp-case-metric">${esc(c.metric)}</span>
  </div>
  <h2 style="margin:6px 0 8px">${esc(c.title)}</h2>
  <p class="mute" style="margin:0 0 18px;line-height:1.6">${esc(c.desc)}</p>
  <div class="g2" style="gap:14px;margin-bottom:18px">
   <div class="card" style="padding:16px;background:var(--canvas)"><b style="font-size:13px;display:block;margin-bottom:8px">Deliverables</b><ul class="lp-pkg-list">${c.deliverables.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></div>
   <div class="card" style="padding:16px;background:var(--canvas)"><b style="font-size:13px;display:block;margin-bottom:8px">Key Outcomes</b><ul class="lp-pkg-list">${c.results.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>
  </div>
  <div class="ft"><button type="button" class="btn" onclick="closeM()">Close</button><button type="button" class="btn p" onclick="closeM();lpPickPkg('Case study inquiry: ${esc(c.title)}')">Request similar campaign →</button></div>
 </div>`);
}
function lpPickPkg(label){
 S.landingSent=false;
 S.lpDraftMsg=`Hi ORVIA team, I'm interested in the ${label} package. Here are a few details about our brand:`;
 render();
 setTimeout(()=>{
  const el=document.getElementById('lp-contact');
  if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'start'});
  const msg=document.getElementById('lc-msg');
  if(msg){msg.value=S.lpDraftMsg;msg.focus()}
 },40);
}
function lpToggleFaq(idx){
 S.lpFaqOpen=S.lpFaqOpen===idx?-1:idx;
 render();
}
function landingView(){
 const svcs=[
  ['✦','Brand Strategy','Market positioning, audience architecture, and editorial voice tailored to each brand.','var(--lilac)'],
  ['▶','Content Production','Short-form video, reels, carousels, and visual storytelling built for modern feeds.','var(--peach)'],
  ['◎','Social & Community','Always-on publishing schedules, campaign management, and audience growth.','var(--sky)'],
  ['↗','Performance Insights','Monthly performance tracking, executive summaries, and continuous optimization.','var(--mint)']
 ];
 const steps=[
  ['01','Discovery & Brief','Structured onboarding and AI-assisted brand briefs align every stakeholder from day one.'],
  ['02','Strategy & Planning','Channel-specific monthly plans and campaign calendars approved in one place.'],
  ['03','Creative Execution','Assigned production tasks, live review loops, and seamless client sign-off.'],
  ['04','Measure & Scale','Monthly performance reports that turn insights into next month’s winning content.']
 ];
 const pkgs=[
  {name:'Launch',tag:'For emerging brands',desc:'Build your foundation with a sharp strategy and consistent monthly content.',items:['AI-assisted Brand Brief & Strategy','12–16 monthly social assets','1–2 managed platforms','Monthly performance summary'],pop:false},
  {name:'Growth',tag:'Most popular for scaling teams',desc:'Full-funnel creative production, multi-channel campaigns, and dedicated account management.',items:['Everything in Launch','30+ reels, carousels & campaign assets','Up to 4 managed platforms','Dedicated Account Manager & live client portal','Monthly AI-powered growth report'],pop:true},
  {name:'Enterprise',tag:'For multi-brand portfolios',desc:'Custom creative squads, high-volume production, and executive reporting across markets.',items:['Dedicated multi-role creative team','Unlimited campaign workflows & reviews','Multi-brand workspace & custom SLA','Bi-weekly strategy & executive reviews'],pop:false}
 ];
 const tests=[
  {quote:'ORVIA turned our scattered social presence into a structured growth engine. Having strategy, approvals, and reports in one workspace saved our team hours every week.',name:'Nadia Mansour',role:'Founder, Lumen Skincare'},
  {quote:'Their creative direction and monthly content system tripled our engagement in one quarter. Every deliverable arrives on time and on-brand.',name:'Karim El-Sayed',role:'Marketing Lead, Roastery Co.'},
  {quote:'The transparency inside ORVIA’s client portal is unmatched — we review calendars, request edits, and track results without endless email threads.',name:'Salma Tarek',role:'Co-Founder, Pulse Fitness'}
 ];
 const faqs=[
  ['How long does client onboarding take?','Onboarding takes less than 15 minutes through our structured questionnaire. Within 48 hours, your Account Manager generates your Brand Brief and kicks off strategy planning.'],
  ['How do clients review and approve content?','Every client gets access to the ORVIA Client Portal to review monthly plans, inspect individual content items, leave feedback, and approve posts with one click.'],
  ['Which social platforms do you manage?','We manage Instagram, TikTok, LinkedIn, YouTube Shorts, Facebook, and X — tailored to where your audience is most active.'],
  ['Can we upgrade or customize our monthly package?','Yes. You can start with Launch or Growth and scale deliverables, channels, or campaign support at any time as your brand grows.']
 ];
 const activeCat=S.lpCaseCat||'All';
 const cats=['All',...LP_CASES.map(c=>c.cat)];
 const visibleCases=activeCat==='All'?LP_CASES:LP_CASES.filter(c=>c.cat===activeCat);
 const openFaq=typeof S.lpFaqOpen==='number'?S.lpFaqOpen:0;
 return `<div class="lp-wrap">
  <div class="lp-nav-outer">
   <header class="lp-nav">
    <div class="logo" style="margin:0;cursor:pointer" onclick="window.scrollTo({top:0,behavior:'smooth'})"><i></i><div><b>ORVIA</b><small>Creative &amp; Digital Agency</small></div></div>
    <nav class="lp-nav-links" aria-label="Landing navigation">
     <a href="#lp-about">About</a>
     <a href="#lp-services">Services</a>
     <a href="#lp-portfolio">Case Studies</a>
     <a href="#lp-packages">Packages</a>
     <a href="#lp-faq">FAQ</a>
     <a href="#lp-contact">Contact</a>
     <button type="button" class="btn sm t" onclick="toggleTheme()" aria-label="${S.theme==='dark'?'Switch to light mode':'Switch to dark mode'}" title="${S.theme==='dark'?'Light mode':'Dark mode'}" style="width:36px;height:36px;padding:0;justify-content:center;border-radius:50%;font-size:15px">${S.theme==='dark'?'☀':'☾'}</button>
     <button type="button" class="btn p sm" onclick="goToPortal()">Client Portal →</button>
    </nav>
   </header>
  </div>
  <main class="lp-main">
   <section id="lp-about" class="lp-hero">
    <div class="lp-orb a"></div>
    <div class="lp-orb b"></div>
    <div style="position:relative;z-index:2">
     <span class="lp-badge"><span class="lp-dot"></span>Public Agency Showcase · No Login Required</span>
     <h1>Strategy, content, and <span class="lp-grad">creative execution</span> under one roof.</h1>
     <p class="lp-hero-sub">ORVIA partners with ambitious brands to build clear brand strategies, produce standout social content, and deliver measurable monthly growth.</p>
     <div class="lp-hero-ctas">
      <a class="btn p lp-cta-primary" href="#lp-contact" style="text-decoration:none">Get in touch</a>
      <a class="btn lp-cta-ghost" href="#lp-portfolio" style="text-decoration:none">Explore Case Studies</a>
     </div>
     <div class="lp-kpis">
      <div class="lp-kpi"><b>40+</b><span>Active Brands</span></div>
      <div class="lp-kpi"><b>3.4×</b><span>Avg. Reach Growth</span></div>
      <div class="lp-kpi"><b>98%</b><span>Client Retention</span></div>
     </div>
    </div>
    <div class="lp-stage" aria-hidden="true">
     <div class="lp-preview">
      <div class="lp-preview-top">
       <div class="lp-dots"><i></i><i></i><i></i></div>
       <span style="font-size:11px;color:#CFCED6;font-weight:600">ORVIA Workspace · Live Flow</span>
      </div>
      <div class="lp-flow">
       <div class="lp-flow-item"><span><b>01</b> Brand Strategy &amp; AI Brief</span><span class="lp-flow-pill" style="background:rgba(143,217,182,.18);color:#8FD9B6">Approved</span></div>
       <div class="lp-flow-item"><span><b>02</b> Monthly Content Calendar</span><span class="lp-flow-pill" style="background:rgba(220,214,255,.18);color:#DCD6FF">In Production</span></div>
       <div class="lp-flow-item"><span><b>03</b> Client Review &amp; Publishing</span><span class="lp-flow-pill" style="background:rgba(156,214,238,.18);color:#9CD6EE">Scheduled</span></div>
       <div class="lp-flow-item"><span><b>04</b> Monthly Growth Report</span><span class="lp-flow-pill" style="background:rgba(242,209,132,.18);color:#F2D184">AI Insights</span></div>
      </div>
      <div class="lp-prog"><i></i></div>
     </div>
    </div>
   </section>

   <section id="lp-services" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">What we do</span><h2>Services built for modern brands</h2></div>
     <span class="mute" style="font-size:13px">End-to-end creative &amp; strategic execution</span>
    </div>
    <div class="lp-grid-4">${svcs.map(([icon,t,d,bg])=>`<div class="lp-svc" style="background:${bg}"><div class="lp-svc-ic">${icon}</div><h3 style="margin:0 0 8px;font-size:18px;color:var(--ink)">${esc(t)}</h3><p style="margin:0;font-size:14px;line-height:1.55;color:var(--ink);opacity:.85">${esc(d)}</p></div>`).join('')}</div>
   </section>

   <section id="lp-process" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">How we work</span><h2>From brief to measurable growth</h2></div>
     <span class="mute" style="font-size:13px">One connected workflow for agency teams &amp; clients</span>
    </div>
    <div class="lp-steps">${steps.map(([num,t,d])=>`<div class="lp-step"><span class="lp-step-num">STEP ${num}</span><h3 style="margin:0 0 8px;font-size:16px">${esc(t)}</h3><p class="mute" style="margin:0;font-size:13px;line-height:1.55">${esc(d)}</p></div>`).join('')}</div>
   </section>

   <section id="lp-portfolio" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">Selected work</span><h2>Portfolio &amp; Case Studies</h2></div>
     <span class="mute" style="font-size:12px">Click any case study to view deliverables &amp; outcomes</span>
    </div>
    <div class="lp-filters" role="tablist" aria-label="Filter case studies">${cats.map(cat=>`<button type="button" class="lp-filter ${activeCat===cat?'on':''}" onclick="lpFilterCases('${esc(cat)}')">${esc(cat)}</button>`).join('')}</div>
    <div class="cards">${visibleCases.map(c=>`<div class="card lp-case" onclick="lpOpenCase('${c.id}')" role="button" tabindex="0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span class="tag lc">${esc(c.cat)}</span><span class="lp-case-metric">${esc(c.metric)}</span></div><h3 style="margin:4px 0 0;font-size:19px">${esc(c.title)}</h3><p class="mute" style="margin:0;font-size:14px;line-height:1.55;flex:1">${esc(c.desc)}</p><div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;border-top:1px solid var(--line);padding-top:10px;margin-top:4px"><span class="mute">${esc(c.note)}</span><b style="color:#6B5FC7">View details →</b></div></div>`).join('')}</div>
   </section>

   <section id="lp-packages" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">Engagement models</span><h2>Flexible packages for every stage</h2></div>
     <span class="mute" style="font-size:13px">Select a package to pre-fill your inquiry below</span>
    </div>
    <div class="lp-pkgs">${pkgs.map(p=>`<div class="lp-pkg ${p.pop?'pop':''}">${p.pop?'<span class="lp-pkg-badge">Most Popular</span>':''}<div><span class="mono mute" style="font-size:11px;text-transform:uppercase">${esc(p.tag)}</span><h3 style="margin:4px 0 6px;font-size:24px">${esc(p.name)}</h3><p class="mute" style="margin:0;font-size:13px;line-height:1.55">${esc(p.desc)}</p></div><ul class="lp-pkg-list">${p.items.map(it=>`<li>${esc(it)}</li>`).join('')}</ul><button type="button" class="btn ${p.pop?'p':''}" style="width:100%;justify-content:center" onclick="lpPickPkg('${esc(p.name)}')">Choose ${esc(p.name)} →</button></div>`).join('')}</div>
   </section>

   <section id="lp-testimonials" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">Client stories</span><h2>Trusted by ambitious teams</h2></div>
     <span class="mute" style="font-size:13px">4.9 / 5 average partner satisfaction</span>
    </div>
    <div class="lp-tests">${tests.map(t=>`<div class="lp-test"><div class="lp-stars" aria-label="5 out of 5 stars">★★★★★</div><p style="margin:0;font-size:14px;line-height:1.65;flex:1">“${esc(t.quote)}”</p><div style="border-top:1px solid var(--line);padding-top:12px"><b style="display:block;font-size:14px">${esc(t.name)}</b><span class="mute" style="font-size:12px">${esc(t.role)}</span></div></div>`).join('')}</div>
   </section>

   <section id="lp-faq" class="lp-sec">
    <div class="lp-sec-head">
     <div><span class="eb">Questions</span><h2>Frequently asked questions</h2></div>
     <span class="mute" style="font-size:13px">Everything you need to know before we start</span>
    </div>
    <div class="lp-faq">${faqs.map(([q,a],idx)=>`<div class="lp-faq-item ${openFaq===idx?'open':''}"><button type="button" class="lp-faq-q" aria-expanded="${openFaq===idx}" onclick="lpToggleFaq(${idx})"><span>${esc(q)}</span><span class="lp-faq-ic">+</span></button><div class="lp-faq-a">${esc(a)}</div></div>`).join('')}</div>
   </section>

   <section id="lp-contact" class="card lp-sec" style="padding:36px">
    <div class="lp-contact-grid">
     <div>
      <span class="eb">Contact us</span>
      <h2 style="font-size:28px;margin:8px 0 10px">Start a conversation</h2>
      <p class="mute" style="margin:0 0 22px;line-height:1.6">Tell us about your brand and goals — no account needed. Our account team will get back to you with a tailored plan.</p>
      <div style="display:grid;gap:10px">
       <div class="note ok" style="margin:0"><b>✓</b><span>Response within 24 business hours</span></div>
       <div class="note" style="margin:0"><b>✦</b><span>Dedicated Account Manager &amp; Creative Team</span></div>
      </div>
     </div>
     <div>
      ${S.landingSent?`<div class="note ok" role="status"><b>✓</b><span>Thank you! Your message has been received. Our team will reach out shortly.</span></div><button type="button" class="btn sm" style="margin-top:12px" onclick="S.landingSent=false;render()">Send another message</button>`:`
      <div class="pg">
       <div class="fl ${S.err.lcName?'bad':''}"><label>Full Name *</label><input id="lc-name" placeholder="Your name">${S.err.lcName?`<small>${esc(S.err.lcName)}</small>`:''}</div>
       <div class="fl ${S.err.lcEmail?'bad':''}"><label>Email *</label><input id="lc-email" type="email" placeholder="you@company.com">${S.err.lcEmail?`<small>${esc(S.err.lcEmail)}</small>`:''}</div>
       <div class="fl" style="grid-column:1/-1"><label>Company / Brand</label><input id="lc-company" placeholder="Optional"></div>
       <div class="fl ${S.err.lcMsg?'bad':''}" style="grid-column:1/-1"><label>Message *</label><textarea id="lc-msg" placeholder="Tell us what you are looking for…">${esc(S.lpDraftMsg||'')}</textarea>${S.err.lcMsg?`<small>${esc(S.err.lcMsg)}</small>`:''}</div>
      </div>
      <div class="ft" style="justify-content:flex-start"><button type="button" class="btn p" onclick="sendLandingContact()">Send message →</button></div>`}
     </div>
    </div>
   </section>
  </main>
  <footer class="lp-footer">
   <div style="display:flex;align-items:center;gap:10px"><b style="color:var(--ink)">ORVIA</b><span>· Creative &amp; Digital Agency</span></div>
   <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
    <a class="lk" href="#lp-services" style="text-decoration:none;color:var(--mute)">Services</a>
    <a class="lk" href="#lp-portfolio" style="text-decoration:none;color:var(--mute)">Case Studies</a>
    <a class="lk" href="#lp-packages" style="text-decoration:none;color:var(--mute)">Packages</a>
    <a class="lk" href="#lp-faq" style="text-decoration:none;color:var(--mute)">FAQ</a>
    <a class="lk" href="#lp-contact" style="text-decoration:none;color:var(--mute)">Contact</a>
    <button type="button" class="btn sm" onclick="goToSystem()">Agency Staff Login →</button>
   </div>
  </footer>
  <button type="button" class="lp-top-btn" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to top" title="Back to top">↑</button>
 </div>`;
}
function authView(){
 const a=S.auth;
 if(a==='landing')return landingView();
 const formError=S.err.form?`<div class="note wn" role="alert"><b>!</b><span>${esc(S.err.form)}</span></div>`:'';
 const loginNotice=S.loginNotice?`<div class="note ok" role="status"><b>✓</b><span>${esc(S.loginNotice)}</span></div>`:'';
 const themeBtn=`<div class="auth-top"><button type="button" class="btn sm t" onclick="toggleTheme()">${S.theme==='dark'?'☀ Light':'☾ Dark'}</button></div>`;
 const isLockedErr=/locked|too many failed attempts/i.test(S.err.password||'');
 const lockHelp=isLockedErr?`<div class="note wn" role="status" style="margin:8px 0 12px;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px"><span><b>🔒</b> Account locked? Resetting your password unlocks it immediately.</span><button type="button" class="btn sm p" onclick="S.forgotEmail=S.loginEmail||'';S.auth='forgot';S.loginNotice='';S.err={};render()">Reset &amp; unlock →</button></div>`:'';
 const isPortal=S.portalMode==='portal';
 const isSystem=S.portalMode==='system';
 const loginTitle=isPortal?'Client Portal':isSystem?'Agency System':'Welcome back';
 const loginSub=isPortal?'Sign in to review your brand strategy, content plans, and reports.':isSystem?'Sign in to your ORVIA Admin &amp; Staff workspace.':'Sign in to your ORVIA workspace.';
 const login=`<span class="eb" style="margin-bottom:6px;display:inline-block">${isPortal?'Client Portal':isSystem?'Staff &amp; Admin':'ORVIA'}</span><h1>${loginTitle}</h1><p class="mute" style="margin:8px 0 20px">${loginSub}</p>${formError}${loginNotice}${F('email','Email','email','',S.loginEmail||S.forgotEmail||'')}${F('password','Password','password')}${lockHelp}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><a class="lk" onclick="S.forgotEmail=S.loginEmail||S.forgotEmail||'';S.auth='forgot';S.loginNotice='';S.err={};render()">Forgot password?</a><button id="login-submit-btn" class="btn p" ${S.busy?'disabled':''} onclick="S._loginAttempt=true;doLogin()">${S.busy?'Signing in…':'Sign in'}</button></div>`;
 const forgot=`<h1>Reset your password</h1><p class="mute" style="margin:8px 0 20px">Enter the work email registered to your account and we’ll send a 6-digit verification code.</p>${formError}${F('email','Email','email','',S.forgotEmail||'')}<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn p" ${S.busy?'disabled':''} onclick="doForgot()">${S.busy?'Sending…':'Send verification code'}</button><a class="lk" onclick="S.auth='verify';S.sent=0;S.err={};render()">I have a code</a></div><div class="note" style="margin-top:14px"><b>i</b><span>For security, we never confirm whether an account exists with this email.</span></div><p><a class="lk" onclick="S.auth='login';S.sent=0;S.otp='';S.resetToken='';S.err={};render()">Back to sign in</a></p>`;
 const checks=passwordChecks(S.newPassword||'');
 const passed=checks.filter(c=>c.ok).length;
 const canReset=Boolean(S.resetToken)&&passed===checks.length&&S.confirmPassword===S.newPassword&&!S.busy;
 const otpDigits=Array.from({length:6},(_,idx)=>esc((S.otp||'')[idx]||''));
 const verify=`<h1>Enter verification code</h1><p class="mute" style="margin:8px 0 20px">We sent a 6-digit code to <b>${esc(S.otpEmail||S.forgotEmail||'your email')}</b>. Enter it below to continue.</p>${S.sent?`<div class="note ok" role="status"><b>✓</b><span>${S._demoOtp?`Demo mode (static preview): your verification code is <b class="mono" style="letter-spacing:2px">${esc(S._demoOtp)}</b>`:S.previewUrl&&safeUrl(S.previewUrl)?`Dev test inbox (SMTP not configured on this machine): <a class="lk" href="${esc(safeUrl(S.previewUrl))}" target="_blank" rel="noopener noreferrer">Open verification email →</a>`:'Verification code sent. Check your inbox and spam folder.'}</span></div>`:''}${S.mailError?`<div class="note wn" role="alert"><b>!</b><span>Email delivery warning: ${esc(S.mailError)}</span></div>`:''}${formError}<div class="fl ${S.err.otp?'bad':''}"><label>Verification code<span>6 digits</span></label><input type="hidden" data-f="otp" value="${esc(S.otp||'')}"><div class="otp-boxes" role="group" aria-label="6-digit verification code">${otpDigits.map((d,idx)=>`<input class="otp-box" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" data-otp-idx="${idx}" value="${d}" aria-label="Digit ${idx+1}" oninput="onOtpBoxInput(this,${idx})" onkeydown="onOtpBoxKey(event,${idx})" onpaste="onOtpBoxPaste(event)">`).join('')}</div>${S.err.otp?`<small>${esc(S.err.otp)}</small>`:'<small>Enter the 6-digit code from your email.</small>'}</div><div class="otp-meta"><span>Expires in <b id="otp-countdown">${formatCountdown(S.otpLeft)}</b></span><span>Max 5 attempts</span></div><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button id="otp-verify-btn" class="btn p" ${S.busy||S.otpLeft<=0?'disabled':''} onclick="doVerifyOtp()">${S.busy?'Verifying…':'Verify code'}</button><a id="otp-resend-link" class="lk" style="opacity:${S.resendLeft>0?'.5':'1'}" onclick="doResendOtp()">${S.resendLeft>0?`Resend in ${S.resendLeft}s`:'Resend code'}</a></div><p><a class="lk" onclick="S.auth='forgot';S.sent=0;S.err={};render()">Use a different email</a> · <a class="lk" onclick="S.auth='login';S.sent=0;S.otp='';S.resetToken='';S.err={};render()">Back to sign in</a></p>`;
 const resetPassword=`<h1>Choose a new password</h1><p class="mute" style="margin:8px 0 20px">Your code is verified. Set a new password for <b>${esc(S.resetEmail||S.otpEmail||'your account')}</b>.</p>${formError}<div class="fl ${S.err.newPassword?'bad':''}"><label>New password<span>min. 12 characters</span></label><div class="pw-wrap"><input id="new-password" data-f="newPassword" type="password" value="${esc(S.newPassword||'')}" autocomplete="new-password" oninput="S.newPassword=this.value;updatePwMeter()"><button type="button" class="pw-btn" onclick="togPw(this)" aria-label="Show password" title="Show password">${ic('eye')}</button></div>${S.err.newPassword?`<small>${esc(S.err.newPassword)}</small>`:''}</div><div class="pw-meter"><div class="pw-meter__head"><span>Password strength</span><b id="pw-strength-label">${S.newPassword?STRENGTH_LABELS[passed]:'—'} (${passed}/4)</b></div><div class="pw-meter__bar">${checks.map((c,i)=>`<i data-pw-seg class="${i<passed?'is-on':''}"></i>`).join('')}</div></div><ul class="pw-req">${checks.map((c,i)=>`<li id="pw-req-${i}" class="${c.ok?'is-ok':''}"><span>✓</span>${c.label}</li>`).join('')}</ul><div class="fl"><label>Confirm new password</label><div class="pw-wrap"><input id="confirm-password" data-f="confirmPassword" type="password" value="${esc(S.confirmPassword||'')}" autocomplete="new-password" oninput="S.confirmPassword=this.value;updatePwMeter()"><button type="button" class="pw-btn" onclick="togPw(this)" aria-label="Show password" title="Show password">${ic('eye')}</button></div><small id="pw-match" class="pw-match" style="display:${S.confirmPassword&&S.confirmPassword===S.newPassword?'inline-flex':'none'}">✓ Passwords match</small><small id="pw-mismatch" class="pw-mismatch" style="display:${S.confirmPassword&&S.confirmPassword!==S.newPassword?'block':'none'}">${esc(S.err.confirmPassword||'Passwords do not match.')}</small></div><button id="pw-submit" class="btn p" ${canReset?'':'disabled'} onclick="doResetPassword()">${S.busy?'Updating…':'Update password'}</button><p><a class="lk" onclick="S.auth='login';S.resetToken='';S.newPassword='';S.confirmPassword='';S.err={};render()">Back to sign in</a></p>`;
 return `<div class="auth"><div class="al">${themeBtn}<div class="logo"><i></i><div><b>ORVIA</b><small>Studio workspace</small></div></div>${{login,forgot,verify,resetPassword}[a]||login}</div><div class="ar"><div class="ring" style="position:absolute;right:-60px;top:-60px;width:260px;height:260px;border-radius:50%;border:1px solid #3A3A44"></div><span class="tag" style="background:transparent;color:#F4F3EF;border-color:#55555E;width:max-content">Agency shape DNA</span><div><h2>Make the silhouette do the branding.</h2><div class="shapes"><div style="width:64px;height:84px;background:var(--lilac);border-radius:32px 32px 0 0"></div><div style="width:84px;height:84px;border-radius:50%;border:1px solid #6E6D72;display:grid;place-items:center"><i style="width:22px;height:22px;border-radius:50%;background:var(--peach)"></i></div><div style="width:76px;height:84px;background:var(--mint);border-radius:0 38px 38px 0"></div><div class="burst" style="position:static;width:76px;height:76px;background:var(--peach)">12</div></div></div></div></div>`}
const DEMO_ACCOUNTS={
 'elena@agency-clean.co':{password:'Admin123456!',role:'admin',fullName:'Elena Vance',subtitle:'Workspace owner'},
 'elena@agency-clean.com':{password:'Admin123456!',role:'admin',fullName:'Elena Vance',subtitle:'Workspace owner'},
 'admin@orvia.com':{password:'Admin123456!',role:'admin',fullName:'Elena Vance',subtitle:'Workspace owner'},
 'admin@agency.local':{password:'Admin123456!',role:'admin',fullName:'Elena Vance',subtitle:'Workspace owner'},
 'mohamedabdelsamad057@gmail.com':{password:'Admin123456!',role:'admin',fullName:'Mohamed Abdelsamad',subtitle:'Workspace owner'},
 'omar@agency-clean.co':{password:'Manager123456!',role:'am',fullName:'Omar Haddad',subtitle:'Account Manager'},
 'omar@agency-clean.com':{password:'Manager123456!',role:'am',fullName:'Omar Haddad',subtitle:'Account Manager'},
 'am@orvia.com':{password:'Manager123456!',role:'am',fullName:'Omar Haddad',subtitle:'Account Manager'},
 'lina@agency-clean.co':{password:'Creator123456!',role:'cc',fullName:'Lina Aziz',subtitle:'Content Creator'},
 'lina@agency-clean.com':{password:'Creator123456!',role:'cc',fullName:'Lina Aziz',subtitle:'Content Creator'},
 'cc@orvia.com':{password:'Creator123456!',role:'cc',fullName:'Lina Aziz',subtitle:'Content Creator'},
 'tarek@agency-clean.co':{password:'Leader123456!',role:'cc',fullName:'Tarek Mansour',subtitle:'Team Leader · Creative Team Leader'},
 'leader@orvia.com':{password:'Leader123456!',role:'cc',fullName:'Tarek Mansour',subtitle:'Team Leader · Creative Team Leader'},
 'karim@agency-clean.co':{password:'Creative123456!',role:'emp',fullName:'Karim Fouad',subtitle:'Creative · Video Editor'},
 'karim@agency-clean.com':{password:'Creative123456!',role:'emp',fullName:'Karim Fouad',subtitle:'Creative · Video Editor'},
 'creative@orvia.com':{password:'Creative123456!',role:'emp',fullName:'Karim Fouad',subtitle:'Creative · Video Editor'},
 'employee@orvia.com':{password:'Creative123456!',role:'emp',fullName:'Karim Fouad',subtitle:'Creative · Video Editor'},
 'mona@agency-clean.co':{password:'Designer123456!',role:'emp',fullName:'Mona Saeed',subtitle:'Creative · Graphic Designer'},
 'designer@orvia.com':{password:'Designer123456!',role:'emp',fullName:'Mona Saeed',subtitle:'Creative · Graphic Designer'},
 'youssef@agency-clean.co':{password:'Motion123456!',role:'emp',fullName:'Youssef Adel',subtitle:'Creative · Motion Designer'},
 'motion@orvia.com':{password:'Motion123456!',role:'emp',fullName:'Youssef Adel',subtitle:'Creative · Motion Designer'},
 'sara@lumen.com':{password:'Client123456!',role:'client',fullName:'Sara Nabil',subtitle:'Client · Lumen Skincare'},
 'client@orvia.com':{password:'Client123456!',role:'client',fullName:'Sara Nabil',subtitle:'Client · Lumen Skincare'}
};
/* Demo accounts and locally-created users/brands have a password stored in
 * this browser. They should sign in instantly from local data instead of
 * waiting on a backend round-trip that may be down or slow. */
function hasLocalDemoPassword(email){
 const em=String(email||'').trim().toLowerCase();
 if(!em)return false;
 if(DEMO_ACCOUNTS[em])return true;
 return Boolean(loadDemoPwMap()[em]);
}
const UI_ROLE_KEY={Admin:'admin','Account Manager':'am','Content Creator':'cc','Team Leader':'cc',Creative:'emp',Client:'client'};
const AUTH_LOCKOUT={};
const AUTH_AUDIT=[];
const LOGIN_MAX_ATTEMPTS=5,LOGIN_WINDOW_MS=10*60*1000,LOGIN_LOCK_MS=10*60*1000;
function logAuthEvent(event,email,reason=''){AUTH_AUDIT.unshift({event,email,reason,at:now()})}
function checkLoginLock(email){
 const rec=AUTH_LOCKOUT[email];
 if(!rec)return false;
 if(rec.lockedUntil&&Date.now()<rec.lockedUntil)return true;
 if(rec.lockedUntil&&Date.now()>=rec.lockedUntil){delete AUTH_LOCKOUT[email]}
 return false;
}
function recordLoginFailure(email){
 const ts=Date.now();
 const rec=AUTH_LOCKOUT[email];
 const expired=!rec||(ts-rec.windowStart>LOGIN_WINDOW_MS);
 const attempts=expired?1:rec.attempts+1;
 const lockedUntil=attempts>=LOGIN_MAX_ATTEMPTS?ts+LOGIN_LOCK_MS:null;
 AUTH_LOCKOUT[email]={attempts,windowStart:expired?ts:rec.windowStart,lockedUntil};
 logAuthEvent(lockedUntil?'LOGIN_LOCKED':'LOGIN_FAILED',email,lockedUntil?'Account temporarily locked after 5 failed attempts':'Invalid credentials');
 return Boolean(lockedUntil);
}
function clearLoginFailures(email){delete AUTH_LOCKOUT[email]}
let doLogin=function(){
 if(S.busy)return;
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 const email=(v.email||'').trim().toLowerCase();
 const pw=String(v.password||'');
 S.loginEmail=(v.email||'').trim();
 if(!email)S.err.email='Enter your email.';
 else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))S.err.email='Please enter a valid email address.';
 if(!pw)S.err.password='Enter your password.';
 if(Object.keys(S.err).length)return render();
 if(checkLoginLock(email)){
  logAuthEvent('LOGIN_LOCKED',email,'Attempt while temporarily locked');
  S.err.password='Account temporarily locked due to too many failed attempts. Try again in 10 minutes.';
  return render();
 }
 const brandRow=D.brands.rows.find(b=>String(b.email||'').trim().toLowerCase()===email);
 // A brand account must win over any demo account that happens to share the
 // same email; otherwise a new brand could sign in as the demo admin.
 const demo=brandRow?null:DEMO_ACCOUNTS[email];
 if(demo){
  const pwMap=loadDemoPwMap();
  const pwOk=pwMap[email]?checkDemoPw(email,pw):(pw===demo.password);
  if(!pwOk){
   const locked=recordLoginFailure(email);
   S.err.password=locked?'Account temporarily locked due to too many failed attempts. Try again in 10 minutes.':'Invalid email or password.';
   return render();
  }
  const matchingUser=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===email||u.fullName===demo.fullName);
  if(matchingUser&&matchingUser.isActive===false){
   logAuthEvent('LOGIN_FAILED',email,'Deactivated account');
   S.err.password='This account is inactive.';
   toast('This account is inactive.');
   return render();
  }
  clearLoginFailures(email);
  logAuthEvent('LOGIN_SUCCESS',email,demo.role);
  S.role=demo.role;
  S.currentEmail=email;
  S.clientBrand=demo.role==='client'?CLIENT_BRAND:null;
  if(demo.role==='client'&&typeof switchClientOnboarding==='function')switchClientOnboarding(S.clientBrand);
  ME[S.role]=[demo.fullName,demo.subtitle];
  if(typeof MEN!=='undefined')MEN[S.role]=demo.fullName;
  applyStoredProfile(email);
  S.authed=true;S.page=demo.role==='client'&&!OB.act&&!OB.submitted?'onboarding':NAV[S.role][0];S.brand=demo.role==='client'?S.clientBrand:null;S.sub=null;S.det=null;
  return render(false);
 }
 if(brandRow&&checkDemoPw(email,pw)){
  const brandUser=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===email);
  if(brandUser&&brandUser.isActive===false){
   logAuthEvent('LOGIN_FAILED',email,'Deactivated account');
   S.err.password='This account is inactive.';
   toast('This account is inactive.');
   return render();
  }
  clearLoginFailures(email);
  logAuthEvent('LOGIN_SUCCESS',email,'client');
  S.role='client';
  S.currentEmail=email;
  S.clientBrand=brandRow.name;
  if(typeof switchClientOnboarding==='function')switchClientOnboarding(brandRow.name);
  ME.client=[brandRow.name,'Client · '+brandRow.name];
  if(typeof MEN!=='undefined')MEN.client=brandRow.name;
  applyStoredProfile(email);
  S.authed=true;S.page=!OB.act&&!OB.submitted?'onboarding':NAV.client[0];S.brand=brandRow.name;S.sub=null;S.det=null;
  return render(false);
 }
 const createdRow=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===email);
 if(createdRow&&checkDemoPw(email,pw)){
  if(createdRow.isActive===false){logAuthEvent('LOGIN_FAILED',email,'Deactivated account');S.err.password='This account is inactive.';return render()}
  clearLoginFailures(email);
  const rk=UI_ROLE_KEY[createdRow.roleId]||'emp';
  logAuthEvent('LOGIN_SUCCESS',email,rk);
  S.role=rk;
  S.currentEmail=email;
  if(rk==='client'){
   const linkedBrand=createdRow.brandName||D.brands.rows.find(b=>String(b.email||'').trim().toLowerCase()===email)?.name||CLIENT_BRAND;
   S.clientBrand=linkedBrand;
   if(typeof switchClientOnboarding==='function')switchClientOnboarding(linkedBrand);
   ME.client=[createdRow.fullName,'Client · '+linkedBrand];
   if(typeof MEN!=='undefined')MEN.client=createdRow.fullName;
   applyStoredProfile(email);
   S.authed=true;S.page=!OB.act&&!OB.submitted?'onboarding':NAV.client[0];S.brand=linkedBrand;S.sub=null;S.det=null;
   return render();
  }
  S.clientBrand=null;
  ME[rk]=[createdRow.fullName,createdRow.jobTitleId||ROLES[rk]];
  if(typeof MEN!=='undefined')MEN[rk]=createdRow.fullName;
  applyStoredProfile(email);
  S.authed=true;S.page=NAV[S.role][0];S.brand=null;S.sub=null;S.det=null;
  return render();
 }
 const locked=recordLoginFailure(email);
 S.err.password=locked?'Account temporarily locked due to too many failed attempts. Try again in 10 minutes.':'Invalid email or password.';
 render();
};
/* ===== v2: brand workspace, strategy flow, content plans, role-based tasks ===== */
const closeM=close;
const CLIENT_BRAND='Lumen Skincare',EMP=['Lina Aziz','Karim Fouad','Mona Saeed'],TS2=['TODO','IN_PROGRESS','REVIEW','DONE'];
function curClientBrand(){return S.clientBrand||CLIENT_BRAND}
const MEN={admin:'Elena Vance',am:'Omar Haddad',cc:'Lina Aziz',emp:'Karim Fouad',client:'Sara Nabil'};
let IDN=10;
const STR={'Lumen Skincare':{st:'client',v:1,file:'q4-growth-strategy-v1.pdf',reason:'',log:['v1 uploaded · Content Creator','Sent to the Account Manager · Content Creator','Sent to the client · Account Manager']},
'Nord Coffee':{st:'am',v:1,file:'subscription-launch-v1.pdf',reason:'',log:['v1 uploaded · Content Creator','Sent to the Account Manager · Content Creator']}};
const sg=b=>STR[b]||(STR[b]={st:'none',v:0,reason:'',log:[]});
const PLANS=[{id:1,brand:'Lumen Skincare',title:'Nov · Lumen Skincare',month:'Nov 2026',year:2026,monthNum:11,status:'DRAFT',monthlyGoals:'Increase holiday gift-set conversions by 25%',notes:'Coordinate reel drops with Meta ad bursts.',campaigns:[{name:'Winter Glow',objective:'Drive holiday gift-set sales',startDate:'2026-11-10',endDate:'2026-11-30'}],items:[
{id:2,title:'Serum routine reel',type:'REEL',campaign:'Winter Glow',date:'2026-11-21',assignee:'Lina Aziz',priority:'HIGH',status:'IN_PROGRESS'},
{id:3,title:'Gift-set carousel',type:'CAROUSEL',campaign:'Winter Glow',date:'2026-11-24',assignee:'Karim Fouad',priority:'MEDIUM',status:'TODO'},
{id:4,title:'Founder story',type:'STORY',campaign:'—',date:'2026-11-27',assignee:'',priority:'MEDIUM',status:'TODO'}]}];
const TASKS=[{title:'Design serum reel cover',brand:'Lumen Skincare',priority:'HIGH',assignee:'Lina Aziz',deadline:'2026-11-15',status:'IN_PROGRESS',by:'Omar Haddad'},
{title:'Write captions',brand:'Lumen Skincare',priority:'MEDIUM',assignee:'Karim Fouad',deadline:'2026-11-19',status:'TODO',by:'Omar Haddad'},
{title:'Media buying brief',brand:'Nord Coffee',priority:'LOW',assignee:'Omar Haddad',deadline:'2026-11-22',status:'TODO',by:'Elena Vance'}];
const lab=x=>x==='NEEDS_CHANGES'?'Changes Requested':x.replace('_',' ').toLowerCase().replace(/^./,c=>c.toUpperCase());
/* generic small form */
function ask(t,fs,cb){window._cb=cb;modal(`<div class="dlg"><h2>${esc(t)}</h2><div class="pg" style="margin-top:16px">${fs.map(([n,l,ty,o])=>ty==='select'?`<div class="fl"><label>${esc(l)}</label><select data-f="${esc(n)}">${o.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></div>`:ty==='textarea'?`<div class="fl" style="grid-column:1/-1"><label>${esc(l)}</label><textarea data-f="${esc(n)}"></textarea></div>`:`<div class="fl"><label>${esc(l)}</label><input data-f="${esc(n)}" type="${esc(ty||'text')}"></div>`).join('')}</div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="askOk()">Save</button></div></div>`)}
function clearDlgErrs(dlg){if(!dlg)return;dlg.querySelectorAll('.fl.bad').forEach(el=>el.classList.remove('bad'));dlg.querySelectorAll('.ferr').forEach(el=>el.remove())}
function setDlgErr(dlg,el,msg){const fl=el?.closest?.('.fl');if(fl){fl.classList.add('bad');const sm=document.createElement('small');sm.className='ferr';sm.setAttribute('role','alert');sm.textContent=msg;fl.appendChild(sm)}toast(msg)}
function askOk(){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;clearDlgErrs(dlg);const v=Object.fromEntries([...dlg.querySelectorAll('[data-f]')].map(x=>[x.dataset.f,x.value]));let bad=false;if('title' in v&&!(v.title||'').trim()){setDlgErr(dlg,dlg.querySelector('[data-f="title"]'),'Title is required.');bad=true}if('text' in v&&!(v.text||'').trim()){setDlgErr(dlg,dlg.querySelector('[data-f="text"]'),'Please describe what you need.');bad=true}if('year' in v){const yr=Number(v.year);if(!Number.isInteger(yr)||yr<2000||yr>2100){setDlgErr(dlg,dlg.querySelector('[data-f="year"]'),'Enter a valid 4-digit year (2000–2100).');bad=true}}if('monthNum' in v){const mo=Number(v.monthNum);if(!Number.isInteger(mo)||mo<1||mo>12){setDlgErr(dlg,dlg.querySelector('[data-f="monthNum"]'),'Month must be a number from 1 to 12.');bad=true}}if('startDate' in v&&!(v.startDate||'').trim()){setDlgErr(dlg,dlg.querySelector('[data-f="startDate"]'),'Start date is required.');bad=true}if('endDate' in v){if(!(v.endDate||'').trim()){setDlgErr(dlg,dlg.querySelector('[data-f="endDate"]'),'End date is required.');bad=true}else if(v.startDate&&v.endDate<=v.startDate){setDlgErr(dlg,dlg.querySelector('[data-f="endDate"]'),'End date must be after start date.');bad=true}}if(bad)return;dlg._submitted=true;const res=typeof window._cb==='function'?window._cb(v):undefined;if(res&&typeof res.then==='function'){const restore=setBtnBusy(resolveActionBtn(),'Saving…');res.then(ok=>{if(ok===false){dlg._submitted=false;restore();return}closeM();render(false)}).catch(err=>{dlg._submitted=false;restore();if(err?.message)toast(err.message)});return}closeM();toast('Saved');render(false)}
function isNotifVisible(n){
 if(!n)return false;
 if(n.to&&!n.to.includes(S.role))return false;
 if(S.role==='client'){
  if(n.internal)return false;
  if(n._id)return !n.brand||n.brand===curClientBrand();
  const cb=curClientBrand();
  return ((n.title||'')+' '+(n.message||'')+' '+(n.brand||'')).includes(cb);
 }
 return true;
}
window.isNotifVisible=isNotifVisible;
/* shell */
let _viewTimer=null;
go=function(p){const allowed=NAV[S.role]||NAV.admin;S.page=isAllowedPage(S.role,p)?p:allowed[0];S.q='';if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}S.open=false;S.err={};S.brand=null;S.sub=null;render(false)};
setRole=function(r){S.role=r;S.page=NAV[r][0];S.q='';if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}S.brand=null;S.sub=null;render(false)};
view=function(sk=false){if(_viewTimer){clearTimeout(_viewTimer);_viewTimer=null}const redirected=enforceRoleRoute();const v=$('#view');if(!v)return;if(redirected){document.querySelectorAll('.nav button').forEach(b=>{const on=b.getAttribute('onclick')===`go('${S.page}')`;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}if(S.role==='client')S.brand=curClientBrand();const f=()=>{v.innerHTML=S.page==='brands'&&S.brand?brandPage():PAGES[S.page]?PAGES[S.page]():listPage(S.page)};if(sk){v.innerHTML='<div class="sk" style="width:40%;height:34px"></div><div class="card"><div class="sk"></div><div class="sk"></div></div>';_viewTimer=setTimeout(()=>{_viewTimer=null;f()},80)}else f()};
render=function(sk=false){const a=$('#app');if(!a)return;applyTheme();if(S.auth==='landing'){a.innerHTML=landingView();return}if(!S.authed){a.innerHTML=authView();return}
 if(S.portalMode==='portal'&&S.role!=='client'){
  const showErr=Boolean(S._loginAttempt);
  S._loginAttempt=false;
  S.authed=false;S.auth='login';S.err=showErr?{form:'This portal is for Clients only.'}:{};
  clearSession();clearApiTokens();syncRoutePath('/portal/login',true);a.innerHTML=authView();return;
 }
 if(S.portalMode==='system'&&S.role==='client'){
  const showErr=Boolean(S._loginAttempt);
  S._loginAttempt=false;
  S.authed=false;S.auth='login';S.err=showErr?{form:'Client accounts must sign in through the Client Portal.'}:{};
  clearSession();clearApiTokens();syncRoutePath('/system/login',true);a.innerHTML=authView();return;
 }
 S._loginAttempt=false;
 const targetPath=S.role==='client'?'/portal':'/system';
 S.portalMode=S.role==='client'?'portal':'system';
 if(window.location.pathname!==targetPath)syncRoutePath(targetPath,true);
 saveSession();enforceRoleRoute();
 const p=getCurrentProfile(),nav=NAV[S.role],un=D.notifications.rows.filter(n=>!n.isRead&&isNotifVisible(n)).length;
a.innerHTML=`<aside class="side ${S.open?'open':''}"><div class="logo"><i></i><div><b>ORVIA</b><small>${esc(ROLES[S.role])}</small></div></div><nav class="nav">${nav.map(pg=>(pg==='tasks'?'<div class="nl" style="margin:18px 0 6px">Execution &amp; Review</div>':'')+`<button class="${S.page===pg?'on':''}"${S.page===pg?' aria-current="page"':''} onclick="go('${pg}')">${ic(N[pg][1])}${N[pg][0]}</button>`).join('')}</nav>
<div class="sf"><div class="me">${avatarHtml(p.fullName,p.photo)}<div style="min-width:0;flex:1"><b>${esc(p.fullName)}</b><div class="mute" style="font-size:12px">${esc(p.title)}</div></div><button type="button" class="btn sm t" onclick="logout()" title="Log out" aria-label="Log out" style="width:34px;height:34px;padding:0;justify-content:center;flex-shrink:0;border-radius:10px">${ic('logout')}</button></div></div></aside>
<main><header class="top"><div class="search-wrap"><label class="search">${ic('search')}<input aria-label="Search this page" placeholder="Search this page…" value="${esc(S.q)}" oninput="onSearch(this.value,this)" onfocus="openSearchDD()" onblur="setTimeout(closeSearchDD,140)" onkeydown="if(event.key==='Escape'){if(S.q){event.preventDefault();clearSearch()}else closeSearchDD()}"><button type="button" class="search-clr" onclick="clearSearch()" aria-label="Clear search" title="Clear search" style="display:${S.q?'inline-flex':'none'};border:0;background:transparent;color:var(--mute);cursor:pointer;font-size:16px;line-height:1;padding:0 4px">×</button></label><div id="search-dd" class="search-dd" role="listbox" aria-label="Search results"></div></div>
<button id="top-theme-btn" type="button" class="btn sm t" onclick="toggleTheme()" aria-label="${S.theme==='dark'?'Switch to light mode':'Switch to dark mode'}" title="${S.theme==='dark'?'Light mode':'Dark mode'}" style="margin-left:auto;width:38px;height:38px;padding:0;justify-content:center;border-radius:50%;font-size:16px">${S.theme==='dark'?'☀':'☾'}</button>
<button id="top-notif-btn" class="btn sm t" onclick="go('notifications')" aria-label="Notifications" style="position:relative;width:38px;height:38px;padding:0;justify-content:center;border-radius:50%">${ic('bell')}${un?`<span style="position:absolute;top:-5px;right:-5px;background:#6B5FC7;color:#fff;border-radius:99px;font-size:10px;min-width:18px;height:18px;display:grid;place-items:center">${un}</span>`:''}</button>
<div style="display:flex;gap:10px;align-items:center;cursor:pointer" onclick="go('account')" title="Profile &amp; password"><div style="text-align:right;line-height:1.25"><b>${esc(p.fullName)}</b><div class="mute" style="font-size:12px">${esc(ROLES[S.role])}</div></div>${avatarHtml(p.fullName,p.photo,'background:var(--lilac)')}</div></header><section id="view" aria-live="polite"></section></main>`;view(sk)};
/* brand workspace */
function brandPage(){if(S.role==='client')return clientBrand();const i=D.brands.rows.findIndex(x=>x.name===S.brand);if(i<0){S.brand=null;return listPage('brands')}
const b=D.brands.rows[i],R=S.role,s=sg(b.name),n=k=>D[k].rows.filter(r=>r.brandId===b.name).length,ps=PLANS.filter(p=>p.brand===b.name),it=ps.reduce((a,p)=>a+p.items.length,0);
if(S.sub)return subPage(b);
const np=n('platform'),T4=[['brief','Brand Brief','doc','Client data, the collected Q&A and every brief version.',n('briefs')+' versions','var(--peach)'],
['strategy','Content Strategy','bolt','The approved strategy file, review and approval workflow.',s.v+' version'+(s.v===1?'':'s'),'var(--lilac)'],
['content','Content Management','cal','Content plans, campaigns and content items.',ps.length+' plan'+(ps.length===1?'':'s')+' · '+it+' items','var(--sky)'],
['files','Files & Assets','file','Logo, visual identity, videos, designs and the rest of the library.',n('files')+' files','var(--peach)'],
['platforms','Social Media Platforms','link','Each channel with its content plans, campaigns and content items.',np+' platforms','var(--lilac)'],
['performance','Monthly Performance','bolt','Import monthly Meta CSV/Excel reports, run AI summary and share with client.',(typeof MR!=='undefined'?MR.filter(r=>r.brand===b.name).length:0)+' reports','var(--mint)']].filter(t=>!['content','files'].includes(t[0])&&(t[0]!=='performance'||R==='am'||R==='admin')&&(R!=='client'||t[0]==='strategy'));
const own=R==='admin'||R==='am';
const obRec=typeof getBrandOnboarding==='function'?getBrandOnboarding(b.name):null;
const obDoneCount=obRec?.done?.length||0;
const obSubmitted=Boolean(obRec?.submitted)||D.briefs.rows.some(br=>br.brandId===b.name&&['GENERATED','READY','APPROVED'].includes(br.status));
const obBadge=obSubmitted?`<span class="pill ok">Onboarding: Submitted</span>`:`<span class="pill wn">Onboarding: ${obDoneCount} of 7 sections</span>`;
const linkedPlats=D.platform.rows.map((r,pi)=>({r,pi})).filter(({r})=>b._id&&r.brandServerId?Number(r.brandServerId)===Number(b._id):r.brandId===b.name);
const linkedPlatsCard=`<div class="card" style="margin-top:20px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap"><h2 style="margin:0">Linked platform accounts (${linkedPlats.length})</h2><button class="btn sm t" onclick="S.sub='platforms';S.q='';view(false)">Manage platforms →</button></div>${linkedPlats.length?`<div class="tw"><table><thead><tr><th scope="col">Account</th><th scope="col">Platform</th><th scope="col">Content plans</th><th scope="col">Status</th><th scope="col"></th></tr></thead><tbody>${linkedPlats.map(({r,pi})=>{const pcnt=PLANS.filter(p=>(r._id&&p.platformAccountId)?Number(p.platformAccountId)===Number(r._id):(p.brand===b.name&&p.platform===r.accountName)).length;const openJs=r._id?`PLAT_UI.selectedAccountId=${Number(r._id)};S.sub='platforms';S.q='';view(false)`:`act('platform',${pi},'view')`;return `<tr><td><a class="lk" onclick="${openJs}">${esc(r.accountName)}</a></td><td><span class="tag">${esc(r.platform)}</span></td><td>${pcnt} plan${pcnt===1?'':'s'}</td><td>${pill(r.isActive)}</td><td><button class="btn sm t" onclick="${openJs}">Open platform</button></td></tr>`}).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No linked platform accounts yet.</p>'}</div>`;
const bTasks=typeof TK!=='undefined'?TK.filter(t=>t.brand===b.name):[];
const bDone=bTasks.filter(t=>typeof DONE4!=='undefined'&&DONE4.includes(t.status)).length;
const bOverdue=bTasks.filter(t=>typeof isOd==='function'&&isOd(t)).length;
const bOpen=bTasks.length-bDone;
const bTaskPct=bTasks.length?Math.round(bDone/bTasks.length*100):0;
const bItems=ps.flatMap(p=>p.items||[]);
const bApprovedItems=bItems.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length;
const bPlanPct=bItems.length?Math.round(bApprovedItems/bItems.length*100):0;
const brandProgCard=R!=='client'?`<div class="card" style="margin-top:20px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap"><h2 style="margin:0">Brand progress tracking</h2>${isAllowedPage(R,'reports')?`<button class="btn sm t" onclick="S.repBrand=decodeURIComponent('${encodeURIComponent(b.name)}');go('reports')">Full analytics →</button>`:''}</div><div class="stats" style="margin-bottom:12px"><div class="stat"><span class="mono mute">Task completion</span><b>${bTaskPct}%</b><span class="mute" style="font-size:12px">${bDone} of ${bTasks.length} tasks done</span></div><div class="stat"><span class="mono mute">In progress / open</span><b>${bOpen}</b></div><div class="stat ${bOverdue?'al':''}"><span class="mono mute">Overdue tasks</span><b>${bOverdue}</b></div><div class="stat"><span class="mono mute">Content approved / published</span><b>${bPlanPct}%</b><span class="mute" style="font-size:12px">${bApprovedItems} of ${bItems.length} items</span></div></div><div style="display:grid;gap:8px"><div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Task execution progress</span><b>${bTaskPct}%</b></div><div class="pbar" style="width:100%"><i style="width:${bTaskPct}%"></i></div></div><div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Content plan approval &amp; publishing</span><b>${bPlanPct}%</b></div><div class="pbar" style="width:100%"><i style="width:${bPlanPct}%"></i></div></div></div></div>`:'';
return `${bk("S.brand=null;S.sub=null;view(false)",b.name,'Brands',[['Brands',"S.brand=null;S.sub=null;view(false)"]])}
<div class="bh"><div class="lg">${esc(b.name.split(' ').map(x=>x[0]).join('').slice(0,2))}</div><div style="flex:1;min-width:220px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h1 style="font-size:26px">${esc(b.name)}</h1>${pill(b.status)}${own?obBadge:''}</div><div class="mute" style="font-size:13px">${esc(b.industry)} · ${esc(b.teamId)} · Account manager: ${esc(b.accountManagerId)}<br>${np?np+' social platform'+(np===1?'':'s')+' connected.':'No social platforms yet.'}${own&&obRec?.cat?` · Intake: ${esc(obRec.cat)}${obRec.act?' / '+esc(obRec.act):''}`:''}</div></div>
${R==='admin'?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" style="border-radius:99px;border-color:var(--ink)" onclick="act('brands',${i},'edit')">Edit Brand</button><button class="btn sm" style="border-radius:99px;border-color:var(--ink)" onclick="arch(${i})">Archive Brand</button><button class="btn sm" style="border-radius:99px;color:#B5391B;border-color:#E9A494" onclick="delB(${i})">Delete Brand</button></div>`:''}</div>
<div class="mono mute" style="text-transform:uppercase;margin-bottom:8px">Brand workspace</div><p style="margin:0 0 16px">Everything about ${esc(b.name)} in one place.</p>
<div class="tiles">${T4.map(t=>`<button class="tile" style="background:${t[5]}" onclick="S.sub='${t[0]}';S.q='';view(false)"><span class="ti">${ic(t[2])}</span><b>${t[1]}</b><span style="color:#45454d">${t[3]}</span><span class="cnt">${t[4]}</span></button>`).join('')}</div>${brandProgCard}${linkedPlatsCard}`}
let arch=function(i){D.brands.rows[i].status='ARCHIVED';toast('Brand archived');view(false)};
function delB(i){modal(`<div class="dlg"><h2>Delete this brand?</h2><p class="mute">This can’t be undone.</p><div class="ft"><button class="btn" onclick="closeM()">Keep it</button><button class="btn p" style="background:var(--et);border-color:var(--et)" onclick="S.brand=null;E_del('brands',${i})">Delete brand</button></div></div>`)}
let subPage=function(b){const k=S.sub,map={brief:'briefs',files:'files',platforms:'platform'},nm={brief:'Brand Brief',strategy:'Content Strategy',content:'Platforms',files:'Files & Assets',platforms:'Social Media Platforms',performance:'Monthly Performance Report'};
return `<div style="display:flex;gap:12px;align-items:center;margin-bottom:20px;flex-wrap:wrap"><button class="btn sm" onclick="S.sub=null;S.q='';view(false)">← ${esc(b.name)}</button><span class="mute">${esc(nm[k])}</span></div>`+(k==='strategy'?stratPage():k==='content'?contentPage():k==='performance'?brandPerfPage(b.name):listPage(map[k]))};
/* strategy flow: CC upload → AM → client → AM → CC */
const _stratRefreshTs={};
const _stratFileInFlight={};
function applyApiStrategies(stratsData){
 if(!stratsData)return false;
 const sList=Array.isArray(stratsData)?stratsData:(stratsData.strategies||[]);
 if(!sList.length)return false;
 D.strategies.rows=[];
 const bestByBrand={};
 sList.forEach(st=>{
  const bName=st.brand?.name||D.brands.rows.find(b=>Number(b._id)===Number(st.brandId))?.name||(S.role==='client'?curClientBrand():BR[0])||'—';
  D.strategies.rows.push({_id:st.id,brandId:bName,title:st.title,updatedAt:st.updatedAt?String(st.updatedAt).slice(0,10):TODAY});
  const cur=bestByBrand[bName];
  const hasVer=Array.isArray(st.versions)&&st.versions.length>0;
  const curHasVer=cur&&Array.isArray(cur.versions)&&cur.versions.length>0;
  if(!cur||(hasVer&&!curHasVer)){
   bestByBrand[bName]=st;
  }
 });
 const stMap={DRAFT:'uploaded',PENDING_ACCOUNT_MANAGER:'am',PENDING_CLIENT:'client',CHANGES_REQUESTED:'forwarded',APPROVED:'forwarded'};
 Object.entries(bestByBrand).forEach(([bName,st])=>{
  const versionsDesc=Array.isArray(st.versions)?st.versions:[];
  const latest=versionsDesc[0]||null;
  const prev=STR[bName]||{};
  const sameVer=Boolean(latest?.id&&prev._urlVersionId&&Number(prev._urlVersionId)===Number(latest.id)&&prev.url);
  API_CACHE.strategiesByBrand[bName]={id:st.id,versionId:latest?.id||null};
  STR[bName]={
   _id:st.id,
   _versionId:latest?.id||null,
   st:stMap[st.status]||'uploaded',
   out:st.status==='APPROVED'?'approved':st.status==='CHANGES_REQUESTED'?'rejected':null,
   sentToClient:['PENDING_CLIENT','APPROVED','CHANGES_REQUESTED'].includes(st.status),
   v:latest?.version||0,
   file:latest?.fileName||'',
   uploadedAt:latest?.createdAt?String(latest.createdAt).slice(0,10):(st.updatedAt?String(st.updatedAt).slice(0,10):TODAY),
   url:sameVer?prev.url:'',
   _urlVersionId:sameVer?prev._urlVersionId:null,
   _fileLoading:false,
   _fileError:'',
   versions:versionsDesc.slice().reverse().map(v=>({
    id:v.id,
    strategyId:st.id,
    v:v.version,
    file:v.fileName,
    uploadedAt:v.createdAt?String(v.createdAt).slice(0,10):TODAY,
    by:v.uploadedBy?.fullName||'Content Creator',
    url:latest&&v.id===latest.id&&sameVer?prev.url:'',
   })),
   reason:latest?.feedback?.[0]?.message||'',
   log:versionsDesc.slice().reverse().map(v=>`v${v.version} uploaded · ${v.uploadedBy?.fullName||'Content Creator'}`),
  };
 });
 return true;
}
function refreshBrandStrategy(brandName){
 if(!brandName||!getApiToken()||S.offlineMode)return;
 const nowMs=Date.now();
 if(_stratRefreshTs[brandName]&&nowMs-_stratRefreshTs[brandName]<4000)return;
 _stratRefreshTs[brandName]=nowMs;
 apiCall('/strategies').then(res=>{
  if(applyApiStrategies(res)){
   if((S.role==='client'&&S.page==='strategy')||(S.page==='brands'&&S.brand===brandName&&S.sub==='strategy')){
    view(false);
   }
  }
 }).catch(()=>{});
}
async function fetchStrategyFileUrl(brandName,versionIdOverride=null){
 const b=brandName||S.brand;
 const s=sg(b);
 const stratInfo=typeof API_CACHE!=='undefined'?API_CACHE.strategiesByBrand[b]:null;
 const stratId=s?._id||stratInfo?.id;
 const verId=versionIdOverride||s?._versionId||stratInfo?.versionId;
 if(!stratId||!verId||typeof getApiToken!=='function'||!getApiToken()||S.offlineMode)return s?.url||'';
 if(!versionIdOverride&&s.url&&Number(s._urlVersionId)===Number(verId))return s.url;
 const key=stratId+':'+verId;
 if(_stratFileInFlight[key])return _stratFileInFlight[key];
 s._fileLoading=true;
 s._fileError='';
 _stratFileInFlight[key]=(async()=>{
  try{
   const res=await fetch(`${API_BASE}/strategies/${stratId}/versions/${verId}/file`,{headers:{Authorization:'Bearer '+getApiToken()}});
   if(!res.ok)throw new Error('Could not load strategy file ('+res.status+')');
   const blob=await res.blob();
   const pdfBlob=blob.type?blob:new Blob([blob],{type:'application/pdf'});
   const blobUrl=typeof URL!=='undefined'&&typeof URL.createObjectURL==='function'?URL.createObjectURL(pdfBlob):'';
   if(!versionIdOverride&&blobUrl){
    s.url=blobUrl;
    s._urlVersionId=verId;
    if(Array.isArray(s.versions)){
     const vItem=s.versions.find(x=>Number(x.id)===Number(verId));
     if(vItem)vItem.url=blobUrl;
    }
   }
   s._fileLoading=false;
   s._fileError='';
   return blobUrl;
  }catch(err){
   s._fileLoading=false;
   s._fileError=err?.message||'Could not load strategy file';
   return '';
  }finally{
   delete _stratFileInFlight[key];
  }
 })();
 return _stratFileInFlight[key];
}
function ensureStrategyFileLoaded(brandName){
 const b=brandName||S.brand;
 const s=sg(b);
 if(!s||!s.file||!getApiToken()||S.offlineMode)return;
 const stratId=s._id||API_CACHE.strategiesByBrand[b]?.id;
 const verId=s._versionId||API_CACHE.strategiesByBrand[b]?.versionId;
 if(!stratId||!verId)return;
 if(s.url&&Number(s._urlVersionId)===Number(verId))return;
 if(s._fileLoading||s._fileError)return;
 fetchStrategyFileUrl(b).then(url=>{
  if((url||s._fileError)&&((S.role==='client'&&S.page==='strategy')||(S.page==='brands'&&S.brand===b&&S.sub==='strategy'))){
   view(false);
  }
 });
}
function stratPage(){const b=S.brand||(S.role==='client'?curClientBrand():''),s=sg(b),R=S.role,ap=s.out==='approved',cur={none:0,uploaded:0,am:1,client:2,answered:3,forwarded:ap?5:3}[s.st];
refreshBrandStrategy(b);
if(R==='client'&&(['none','uploaded','am'].includes(s.st)||(s.st==='forwarded'&&s.out==='rejected'&&!s.sentToClient)))return `<div class="card empty"><span class="chip">${ic('bolt')}</span><h2>Nothing to review yet</h2><p class="mute">Your account manager will share the strategy with you when it is ready.</p></div>`;
ensureStrategyFileLoaded(b);
const L={none:['No strategy uploaded yet','er'],uploaded:['Uploaded · pending internal review','lc'],am:['Pending Internal Review','wn'],client:['Sent to Client · waiting for decision','in'],answered:[(ap?'Client approved':'Client requested changes')+' · waiting for the Account Manager','wn'],forwarded:[ap?'Approved · content plan unlocked':'Requested Changes',ap?'ok':'er']}[s.st];
const nx={none:'The Content Creator uploads the strategy file.',uploaded:'The Content Creator sends it to the Account Manager or the Account Manager reviews it internally.',am:'The Account Manager previews/downloads it, then approves to send to the client or requests changes with comments.',client:'The client previews/downloads it, then approves or requests changes with a reason.',answered:'The Account Manager forwards the client’s answer to the Content Creator.',forwarded:ap?'The Content Creator can now build the content plan.':'Returned with requested changes — the Content Creator uploads a revised version.'}[s.st];
const B=(l,f,c='')=>`<button class="btn ${c}" onclick="${f}">${l}</button>`,up=l=>`<label class="btn ${l[0]==='U'?'p':''}" style="cursor:pointer">${l}<input type="file" hidden onchange="upS(this)"></label>`;
const linkedBrief=D.briefs.rows.find(x=>briefMatchesBrand(x,b)&&x.status==='APPROVED')||D.briefs.rows.find(x=>briefMatchesBrand(x,b));
const amCanReview=R==='am'&&(s.st==='am'||s.st==='uploaded');
const a=[];if(R==='cc'){if(s.st==='none'||(s.st==='forwarded'&&!ap))a.push(up('Upload strategy'));if(s.st==='uploaded')a.push(B('Send to Account Manager',"sgo('send')",'p'),up('Replace file'));if(s.st==='forwarded'&&ap)a.push(B('Open content plan',"S.sub='platforms';view(false)",'p'))}
if(R==='am'){if(amCanReview)a.push(B('Approve & send to client',"sgo('client')",'p'));if(s.st==='answered')a.push(B('Send response to Content Creator',"sgo('fwd')",'p'))}
if(R==='client'&&s.st==='client')a.push(B('Approve',"sgo('approve')",'p'));
const dl=s.file&&((R==='cc')||(R==='am')||(R==='client'));
if(dl){a.unshift(B('Preview',"pvS()",'t'),B('Download',"dlS()",'t'))}
if(s.st!=='none'&&(R==='cc'||R==='am'||R==='admin')){
 a.push(B('Edit title',`editStrat(decodeURIComponent('${encodeURIComponent(b||'')}'))`,'t'));
 a.push(B('Delete strategy',`delStrat(decodeURIComponent('${encodeURIComponent(b||'')}'))`,'dg'));
}
const prevVers=(s.versions||[]).slice(0,-1).reverse();
const metaCard=`<dl class="kv" style="margin:14px 0 0"><dt>Brand</dt><dd>${esc(b)}</dd><dt>Linked brief</dt><dd>${linkedBrief?`${esc(linkedBrief.version)} (${esc(linkedBrief.status)})`:'None yet'}</dd><dt>File</dt><dd>${esc(s.file||'No file yet')}</dd><dt>Upload date</dt><dd class="mono">${esc(s.uploadedAt||TODAY)}</dd><dt>Version</dt><dd><span class="tag">v${esc(s.v||0)}</span></dd><dt>Status</dt><dd><span class="pill ${L[1]}">${esc(L[0])}</span></dd></dl>`;
const encB=encodeURIComponent(b||'');
const inlineFileUrl=s.url&&(/^blob:/i.test(s.url)||safeUrl(s.url))?s.url:'';
const isPdfFile=/\.pdf$/i.test(s.file||'');
const isImgFile=/\.(png|jpe?g|webp|gif)$/i.test(s.file||'');
const filePreviewCard=dl?`<div class="card" style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><div><h2 style="margin:0">Strategy document</h2><div class="mute" style="font-size:13px">${esc(s.file)} · v${esc(s.v||1)}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap">${inlineFileUrl?`<a class="btn sm" href="${esc(inlineFileUrl)}" target="_blank" rel="noopener noreferrer">Open in new tab</a>`:''}<button class="btn sm t" onclick="pvS(decodeURIComponent('${encB}'))">Full preview</button><button class="btn sm p" onclick="dlS(decodeURIComponent('${encB}'))">Download PDF</button></div></div>${inlineFileUrl?(isImgFile?`<img src="${esc(inlineFileUrl)}" alt="${esc(s.file)}" style="max-width:100%;border-radius:12px;border:1px solid var(--line)">`:isPdfFile?`<iframe src="${esc(inlineFileUrl)}" title="${esc(s.file)}" style="width:100%;height:500px;border:1px solid var(--line);border-radius:12px"></iframe>`:`<p class="mute" style="margin:0">File ready: <b>${esc(s.file)}</b>. Use Download PDF to open it locally.</p>`):s._fileLoading?`<p class="mute" style="margin:0">Loading strategy file…</p>`:s._fileError?`<div class="note wn" style="margin:0;align-items:center;justify-content:space-between"><span><b>!</b> ${esc(s._fileError)}</span><button class="btn sm" onclick="STR[decodeURIComponent('${encB}')]._fileError='';ensureStrategyFileLoaded(decodeURIComponent('${encB}'));view(false)">Retry</button></div>`:`<p class="mute" style="margin:0">Click <b>Full preview</b> or <b>Download PDF</b> to view <b>${esc(s.file)}</b>.</p>`}</div>`:'';
return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Content Strategy</h1><p>${esc(b)} · ${esc(nx)}</p></div>${linkedBrief&&R!=='client'?`<button class="btn sm" onclick="S.sub='brief';view(false)">Linked brief: ${esc(linkedBrief.version)} · ${esc(linkedBrief.status)}</button>`:''}</div>
${R==='admin'?'<div class="note wn"><b>🔒</b><span>View-only for your role.</span></div>':''}
<div class="card" style="margin-bottom:16px"><div style="display:flex;gap:8px;flex-wrap:wrap">${['Upload','Account Manager','Client review','Decision','Content plan'].map((x,i)=>`<span class="pill" style="background:${i<cur?'var(--ink)':i===cur?'var(--lilac)':'var(--mist)'};color:${i<cur?'var(--canvas)':'var(--ink)'}">${x}</span>`).join('')}</div>
<div class="dash"></div>${metaCard}
${s.reason&&s.out==='rejected'?`<div class="note wn" style="margin:16px 0 0;flex-direction:column;gap:2px"><b>Revision feedback</b><span style="font-weight:500">${esc(s.reason)}</span></div>`:''}
${(R==='client'&&s.st==='client')||amCanReview?`<div class="fl" style="margin:16px 0 0"><label>${R==='am'?'Internal review — request changes before sending to client (comments required)':'If you request changes, tell us why'}</label><textarea id="rs" placeholder="${R==='am'?'Write feedback for the Content Creator…':'What needs to change in this strategy?'}"></textarea><div>${B(R==='am'?'Request changes':'Reject with reason',R==='am'?"sgo('am_reject')":"sgo('reject')",'dg')}</div></div>`:''}
${a.length?`<div class="sep">${a.join('')}</div>`:''}</div>
${filePreviewCard}
${prevVers.length?`<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:8px">Previous versions (${prevVers.length})</h2>${prevVers.map(pv=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line);flex-wrap:wrap"><div><b>v${esc(pv.v)}</b> · ${esc(pv.file)} <span class="mute">(${esc(pv.uploadedAt||'—')} · ${esc(pv.by||'Content Creator')})</span></div>${pv.id?`<button class="btn sm t" onclick="dlS(decodeURIComponent('${encB}'),${Number(pv.id)},decodeURIComponent('${encodeURIComponent(pv.file||'strategy.pdf')}'))">Download</button>`:(pv.url?`<a class="btn sm t" href="${esc(pv.url)}" download="${esc(pv.file)}">Download</a>`:'')}</div>`).join('')}</div>`:''}
<div class="card"><h2 style="margin-bottom:8px">History</h2>${s.log.length?s.log.map(x=>`<div style="padding:8px 0;border-top:1px solid var(--line)">${esc(x)}</div>`).join(''):'<p class="mute">No activity yet.</p>'}</div>`}
let upS=function(inp){const f=inp.files[0];if(!f)return;const s=sg(S.brand);s.versions=s.versions||[];if(s.v&&s.file&&!s.versions.some(x=>x.v===s.v)){s.versions.push({v:s.v,file:s.file,url:s.url||'',uploadedAt:s.uploadedAt||TODAY,by:'Content Creator'})}s.v++;s.file=f.name;s.url=URL.createObjectURL(f);s.uploadedAt=now();s.st='uploaded';s.out=null;s.reason='';s.versions.push({v:s.v,file:s.file,url:s.url,uploadedAt:s.uploadedAt,by:ME[S.role]?.[0]||ROLES[S.role]});s.log.push('v'+s.v+' uploaded · '+ROLES[S.role]);toast('Strategy uploaded');render(false)};
function editStrat(brandName){
 const b=brandName||S.brand;if(!b)return;
 const s=sg(b);const curTitle=s.title||(b+' Strategy');
 modal(`<div class="dlg"><h2>Edit strategy title</h2><p class="mute" style="margin:0 0 14px">${esc(b)}</p><div class="fl"><label>Title</label><input id="strat-title-inp" value="${esc(curTitle)}" placeholder="Strategy title"></div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveStratTitle(decodeURIComponent('${encodeURIComponent(b)}'))">Save</button></div></div>`);
}
async function saveStratTitle(b){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const inp=$('#strat-title-inp');const title=(inp?.value||'').trim();
 if(!title)return toast('Enter a strategy title');
 dlg._submitted=true;
 const s=sg(b);s.title=title;
 const stratId=s._id||API_CACHE.strategiesByBrand[b]?.id;
 closeM();toast('Strategy title updated');view(false);
 if(stratId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{await apiCall('/strategies/'+stratId,{method:'PATCH',body:{title}});}catch(err){toast('Saved locally, but server sync failed: '+(err?.message||'error'));}
 }
}
function delStrat(brandName){
 const b=brandName||S.brand;if(!b)return;
 modal(`<div class="dlg"><h2>Delete strategy?</h2><p class="mute">This removes the strategy for <b>${esc(b)}</b>. You can upload a new one afterwards.</p><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn dg" onclick="confirmDelStrat(decodeURIComponent('${encodeURIComponent(b)}'))">Delete</button></div></div>`);
}
async function confirmDelStrat(b){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;dlg._submitted=true;
 const s=sg(b);const stratId=s._id||API_CACHE.strategiesByBrand[b]?.id;
 closeM();
 if(stratId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{await apiCall('/strategies/'+stratId,{method:'DELETE'});}catch(err){return toast(err?.message||'Could not delete strategy on server.');}
 }
 delete STR[b];if(API_CACHE.strategiesByBrand[b])delete API_CACHE.strategiesByBrand[b];
 toast('Strategy deleted');view(false);
}
function openAddJobTitleModal(){
 modal(`<div class="dlg"><h2>Add job title</h2><p class="mute" style="margin:0 0 14px">Create a new job title available when assigning users.</p><div class="fl"><label>Job title name</label><input id="new-jt-inp" placeholder="e.g. Senior Copywriter"></div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveNewJobTitle()">Create</button></div></div>`);
}
async function saveNewJobTitle(){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const name=($('#new-jt-inp')?.value||'').trim();
 if(!name)return toast('Enter a job title name');
 dlg._submitted=true;
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   const res=await apiCall('/meta/job-titles',{method:'POST',body:{name}});
   const jt=res?.jobTitle||res;
   if(jt?.id)API_CACHE.jobTitles[jt.name||name]=jt.id;
  }catch(err){dlg._submitted=false;return toast(err?.message||'Could not create job title');}
 }
 if(!JOBS.Creative.includes(name))JOBS.Creative.push(name);
 closeM();toast('Job title added');view(false);
}
window.editStrat=editStrat;window.saveStratTitle=saveStratTitle;window.delStrat=delStrat;window.confirmDelStrat=confirmDelStrat;window.openAddJobTitleModal=openAddJobTitleModal;window.saveNewJobTitle=saveNewJobTitle;
function pvS(brandName){
 const b=brandName||S.brand||(S.role==='client'?curClientBrand():'');
 const s=sg(b);
 if(!s||!s.file)return toast('No strategy file to preview');
 const renderBody=u=>{
  const isImg=/\.(png|jpe?g|webp|gif)$/i.test(s.file);
  const isPdf=/\.pdf$/i.test(s.file);
  if(u){
   return isImg?`<img src="${esc(u)}" alt="${esc(s.file)}" style="max-width:100%;border-radius:12px;border:1px solid var(--line)">`:isPdf?`<iframe src="${esc(u)}" title="${esc(s.file)}" style="width:100%;height:460px;border:1px solid var(--line);border-radius:12px"></iframe>`:`<p class="mute">File ready: <b>${esc(s.file)}</b>. Click Download to open it locally.</p>`;
  }
  return `<div class="card" style="background:var(--canvas)"><b>${esc(s.file)}</b><p class="mute" style="margin:6px 0 0">Version v${esc(s.v||1)} · Uploaded ${esc(s.uploadedAt||TODAY)} · Brand: ${esc(b)}</p><p class="mute" style="margin:8px 0 0">Preview is shown inline for uploaded PDF/image files. Use Download to save a local copy.</p></div>`;
 };
 const existingUrl=s.url&&(/^blob:/i.test(s.url)||safeUrl(s.url))?s.url:'';
 const stratId=s._id||API_CACHE.strategiesByBrand[b]?.id;
 const verId=s._versionId||API_CACHE.strategiesByBrand[b]?.versionId;
 const needsFetch=!existingUrl&&Boolean(stratId&&verId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode);
 const ov=modal(`<div class="dlg" style="max-width:760px"><h2>Strategy preview — ${esc(s.file)}</h2><p class="mute" style="margin:0 0 14px">${esc(b)} · v${esc(s.v||1)}</p><div data-pv-body="1">${needsFetch?'<p class="mute">Loading strategy file…</p>':renderBody(existingUrl)}</div><div class="ft"><button class="btn" onclick="closeM()">Close</button><button class="btn p" onclick="dlS(decodeURIComponent('${encodeURIComponent(b)}'))">Download</button></div></div>`);
 if(needsFetch){
  fetchStrategyFileUrl(b).then(url=>{
   const slot=ov?.querySelector?.('[data-pv-body]');
   if(slot)slot.innerHTML=renderBody(url);
  });
 }
}
function dlS(brandName,versionIdOverride=null,fileNameOverride=''){
 const b=brandName||S.brand||(S.role==='client'?curClientBrand():'');
 const s=sg(b);
 const stratInfo=typeof API_CACHE!=='undefined'?API_CACHE.strategiesByBrand[b]:null;
 const stratId=s?._id||stratInfo?.id;
 const verId=versionIdOverride||s?._versionId||stratInfo?.versionId;
 const targetFile=fileNameOverride||s?.file||'strategy.pdf';
 if(stratId&&verId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  fetch(`${API_BASE}/strategies/${stratId}/versions/${verId}/file`,{headers:{Authorization:'Bearer '+getApiToken()}})
   .then(res=>{if(!res.ok)throw new Error('Could not download strategy file');return res.blob()})
   .then(blob=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=targetFile;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Downloading '+targetFile)})
   .catch(err=>toast(err?.message||'Download failed'));
  return;
 }
 const a=document.createElement('a'),u=s.url&&(/^blob:/i.test(s.url)||safeUrl(s.url))?s.url:'';a.href=u||URL.createObjectURL(new Blob(['Demo placeholder for '+targetFile+' ('+b+')'],{type:'text/plain'}));a.download=u?targetFile:targetFile+'.txt';a.click();toast('Downloading '+targetFile);
}
let sgo=function(a){const s=sg(S.brand);let m;
if(a==='send'){s.st='am';m='Sent to the Account Manager'}else if(a==='client'){s.st='client';s.sentToClient=true;m='Approved internally · moved to client sending'}
else if(a==='am_reject'){const r=($('#rs')||{}).value||'';if(!r.trim())return toast('Please write revision feedback for the Content Creator');s.st='forwarded';s.out='rejected';s.reason=r.trim();m='Requested Changes · returned to Content Creator'}
else if(a==='approve'){s.st='answered';s.out='approved';s.reason='';m='Client approved · Account Manager notified'}
else if(a==='reject'){const r=($('#rs')||{}).value||'';if(!r.trim())return toast('Please write why you requested changes');s.st='answered';s.out='rejected';s.reason=r.trim();m='Client requested changes · Account Manager notified'}
else{s.st='forwarded';m='Response sent to the Content Creator'}
s.log.push(m+' · '+ROLES[S.role]);D.notifications.rows.unshift({title:S.brand+': '+m,createdAt:'just now',isRead:false,internal:['send','am_reject','approve','reject'].includes(a),to:({send:['am','admin'],am_reject:['cc','admin'],client:['client','cc','admin'],approve:['am','admin'],reject:['am','admin']}[a]||['cc','admin'])});toast(m);render(false)};
/* content management: plans → campaigns → items */
function contentPage(){const b=S.brand,s=sg(b);
if(!(s.st==='forwarded'&&s.out==='approved'))return `<div class="card empty"><span class="chip">${ic('lock')}</span><h2>Content plans are locked</h2><p class="mute">They open once the client approves the strategy and the Account Manager shares the decision with the Content Creator.</p></div>`;
const R=S.role,cc=R==='cc',am=R==='am',ps=PLANS.filter(p=>p.brand===b);
const sel=(id,k,o,v)=>`<select style="border:1px solid var(--line);border-radius:10px;padding:5px 8px;background:#fff" onchange="setIt(${id},'${k}',this.value)">${o.map(x=>`<option value="${esc(x)}" ${x===v?'selected':''}>${esc(k==='status'?lab(x):x)}</option>`).join('')}</select>`;
return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Content Management</h1><p>${cc?'Build the plan: campaigns and content items.':am?'Assign each content item to someone, set its priority and status.':'View-only for your role.'}</p></div>${cc?`<button class="btn p" onclick="newPlan()">+ New plan</button>`:''}</div>`+
(ps.length?ps.map(p=>`<div class="card" style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div><h2>${esc(p.title)}</h2><span class="mute">${esc(p.month)}</span></div>${cc?`<div style="display:flex;gap:8px"><button class="btn sm" onclick="newCamp(${p.id})">+ Campaign</button><button class="btn sm p" onclick="newItem(${p.id})">+ Content item</button></div>`:''}</div>
<div style="margin:14px 0">${p.campaigns.length?p.campaigns.map((c,ci)=>`<span class="tag lc" style="cursor:pointer" onclick="openD({t:'camp',p:${p.id},n:${ci}})" title="${esc(c.objective||'')}">${esc(c.name)}</span>`).join(''):'<span class="mute">No campaigns yet.</span>'}</div>
${p.items.length?`<div class="tw"><table><thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Platform</th><th scope="col">Campaign</th><th scope="col">Date</th><th scope="col">Assigned to</th><th scope="col">Priority</th><th scope="col">Status</th></tr></thead><tbody>${p.items.map(i=>`<tr><td><b><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a></b></td><td><span class="tag">${esc(i.type)}</span></td><td>${i.platform?esc(i.platform):'—'}</td><td>${esc(i.campaign||'—')}</td><td><span class="mono">${esc(i.date||'—')}</span></td><td>${am?sel(i.id,'assignee',['Unassigned',...EMP],i.assignee||'Unassigned'):esc(i.assignee||'—')}</td><td>${am?sel(i.id,'priority',PR,i.priority):pill(i.priority)}</td><td>${am?sel(i.id,'status',TS2,i.status):pill(i.status)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">No content items yet.</p>'}</div>`).join(''):`<div class="card empty"><span class="chip">${ic('cal')}</span><h2>No plan yet</h2><p class="mute">${cc?'Create the first content plan for this brand.':'The Content Creator has not started the plan.'}</p></div>`)}
const pl=id=>PLANS.find(p=>p.id===id);
function newPlan(){ask('New content plan',[['title','Plan title'],['month','Month']],v=>PLANS.push({id:++IDN,brand:S.brand,title:v.title,month:v.month||'',campaigns:[],items:[]}))}
let newCamp=function(id){ask('New campaign',[['title','Campaign name *'],['objective','Objective','textarea'],['startDate','Start date *','date'],['endDate','End date *','date']],v=>pl(id).campaigns.push({name:v.title.trim(),objective:(v.objective||'').trim(),startDate:v.startDate||'',endDate:v.endDate||''}))};
function editCamp(pid,n){
 if(S.role!=='cc')return toast('Only the Content Creator can edit a campaign.');
 const p=pl(pid),c=p&&p.campaigns[n];if(!c)return;
 modal(`<div class="dlg"><h2>Edit campaign</h2><p class="mute" style="margin:0 0 16px">${esc(p.title)} · ${esc(p.brand)}</p>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1"><label>Campaign name *</label><input id="ec-name" value="${esc(c.name)}"></div>
   <div class="fl"><label>Start date *</label><input id="ec-start" type="date" value="${esc(c.startDate||'')}"></div>
   <div class="fl"><label>End date *</label><input id="ec-end" type="date" value="${esc(c.endDate||'')}"></div>
   <div class="fl" style="grid-column:1/-1"><label>Objective</label><textarea id="ec-obj">${esc(c.objective||'')}</textarea></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveEditCamp(${pid},${n})">Save campaign</button></div>
 </div>`);
}
async function saveEditCamp(pid,n){
 if(S.role!=='cc')return toast('Only the Content Creator can edit a campaign.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 clearDlgErrs(dlg);
 const p=pl(pid),c=p&&p.campaigns[n];if(!c)return;
 const name=($('#ec-name')?.value||'').trim();
 const startDate=($('#ec-start')?.value||'').trim();
 const endDate=($('#ec-end')?.value||'').trim();
 const objective=($('#ec-obj')?.value||'').trim();
 let bad=false;
 if(!name){setDlgErr(dlg,$('#ec-name'),'Campaign name is required.');bad=true}
 if(!startDate){setDlgErr(dlg,$('#ec-start'),'Start date is required.');bad=true}
 if(!endDate){setDlgErr(dlg,$('#ec-end'),'End date is required.');bad=true}
 else if(startDate&&endDate<=startDate){setDlgErr(dlg,$('#ec-end'),'End date must be after start date.');bad=true}
 if(bad)return;
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
 const campId=Number(c._id||c.id||0);
 if(campId&&typeof isLiveApi==='function'&&isLiveApi()){
  try{
   await apiCall(`/campaigns/${encodeURIComponent(campId)}`,{
    method:'PATCH',
    body:{name,objective:objective||null,startDate,endDate},
   });
  }catch(err){
   dlg._submitted=false;
   restoreBtn();
   toast(err?.message||'Could not update campaign.');
   return;
  }
 }
 const oldName=c.name;
 c.name=name;c.startDate=startDate;c.endDate=endDate;c.objective=objective;
 if(oldName!==name){p.items.forEach(it=>{if(it.campaign===oldName)it.campaign=name})}
 if(typeof PLAT_UI!=='undefined'&&PLAT_UI.campaignsByPlanId&&PLAT_UI.campaignsByPlanId[p.id]){
  const hit=PLAT_UI.campaignsByPlanId[p.id].find(x=>Number(x.id||x._id)===campId||x.name===oldName);
  if(hit){hit.name=name;hit.startDate=startDate;hit.endDate=endDate;hit.objective=objective}
 }
 if(typeof API_CACHE!=='undefined'&&API_CACHE.campaignsByName&&campId){
  if(oldName!==name)delete API_CACHE.campaignsByName[oldName];
  API_CACHE.campaignsByName[name]=campId;
 }
 closeM();
 toast('Campaign updated');
 view(false);
}
function delCamp(pid,n){
 if(S.role!=='cc')return toast('Only the Content Creator can delete a campaign.');
 const p=pl(pid),c=p&&p.campaigns[n];if(!c)return;
 const linked=p.items.filter(i=>i.campaign===c.name).length;
 const warn=linked?`<div class="note wn" role="alert" style="margin:12px 0"><b>⚠</b><span>Warning: This campaign has ${linked} linked content item${linked===1?'':'s'}. Confirm what should happen to them before deleting.</span></div>
  <div class="fl" style="margin:12px 0"><label>Linked items action *</label><select id="dc-mode"><option value="">Choose an option…</option><option value="unassign">Move linked items to Unassigned to a campaign</option><option value="delete">Also delete linked content items</option></select></div>`:'';
 modal(`<div class="dlg"><h2>Delete campaign “${esc(c.name)}”?</h2>${warn}<p class="mute">This can’t be undone.</p><div class="ft"><button class="btn" onclick="closeM()">Keep it</button><button class="btn p" style="background:var(--et);border-color:var(--et)" onclick="doDelCamp(${pid},${n})">Delete campaign</button></div></div>`);
}
async function doDelCamp(pid,n){
 if(S.role!=='cc')return toast('Only the Content Creator can delete a campaign.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 clearDlgErrs(dlg);
 const p=pl(pid),c=p&&p.campaigns[n];if(!c)return;
 const linked=p.items.filter(i=>i.campaign===c.name).length;
 let mode='unassign';
 if(linked){
  const sel=$('#dc-mode');
  mode=(sel?.value||'').trim();
  if(!mode){setDlgErr(dlg,sel,'Please confirm whether linked items should become unassigned or be deleted.');return}
 }
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Deleting…');
 const campId=Number(c._id||c.id||0);
 if(campId&&typeof isLiveApi==='function'&&isLiveApi()){
  try{
   const linkedItems=p.items.filter(i=>i.campaign===c.name&&Number(i._id||i.id||0)>0);
   if(mode==='delete'){
    await Promise.all(linkedItems.map(i=>apiCall(`/content-items/${encodeURIComponent(Number(i._id||i.id))}`,{method:'DELETE'})));
   }else{
    await Promise.all(linkedItems.map(i=>apiCall(`/content-items/${encodeURIComponent(Number(i._id||i.id))}`,{method:'PATCH',body:{campaignId:null}})));
   }
   await apiCall(`/campaigns/${encodeURIComponent(campId)}`,{method:'DELETE'});
  }catch(err){
   dlg._submitted=false;
   restoreBtn();
   toast(err?.message||'Could not delete campaign.');
   return;
  }
 }
 if(mode==='delete'){p.items=p.items.filter(i=>i.campaign!==c.name)}
 else{p.items.forEach(i=>{if(i.campaign===c.name){i.campaign='—';i.campaignId=null}})}
 p.campaigns.splice(n,1);
 if(typeof PLAT_UI!=='undefined'&&PLAT_UI.campaignsByPlanId&&PLAT_UI.campaignsByPlanId[p.id]){
  PLAT_UI.campaignsByPlanId[p.id]=PLAT_UI.campaignsByPlanId[p.id].filter(x=>Number(x.id||x._id)!==campId&&x.name!==c.name);
 }
 if(typeof PLAT_UI!=='undefined'&&PLAT_UI.itemsByPlanId&&PLAT_UI.itemsByPlanId[p.id]){
  if(mode==='delete')PLAT_UI.itemsByPlanId[p.id]=PLAT_UI.itemsByPlanId[p.id].filter(x=>Number(x.campaignId)!==campId);
  else PLAT_UI.itemsByPlanId[p.id].forEach(x=>{if(Number(x.campaignId)===campId){x.campaignId=null;if(x.campaign)x.campaign=null}});
 }
 closeM();
 toast(linked&&mode==='unassign'?'Campaign deleted · linked items moved to Unassigned':'Campaign deleted');
 S.det={t:'plan',id:p.id};
 view(false);
}
let newItem=function(id){const p=pl(id);ask('New content item',[['title','Title'],['type','Type','select',['POST','REEL','STORY','CAROUSEL']],['campaign','Campaign','select',['—',...p.campaigns.map(c=>c.name)]],['platform','Platform','select',['Unassigned',...D.platform.rows.filter(r=>r.brandId===p.brand).map(r=>r.accountName)]],['date','Scheduled date','date']],v=>p.items.push({id:++IDN,title:v.title,type:v.type,campaign:v.campaign,platform:v.platform==='Unassigned'?'':v.platform,date:v.date,assignee:'',priority:'MEDIUM',status:'TODO'}))};
function setIt(id,k,v){PLANS.forEach(p=>p.items.forEach(i=>{if(i.id===id)i[k]=v==='Unassigned'?'':v}));toast('Updated');view(false)}
/* tasks: everyone sees the page, each role sees/does different things */
let _tv=[];
const allT=()=>[...TASKS,...PLANS.flatMap(p=>p.items.filter(i=>i.assignee).map(i=>({title:i.title,brand:p.brand,priority:i.priority,assignee:i.assignee,deadline:i.date,status:i.status,by:MEN.am,ref:i})))];
let tasksPage=function(){const R=S.role,me=MEN[R],a=allT();_tv=R==='admin'?a:R==='am'?a.filter(t=>t.assignee===me||t.by===me):a.filter(t=>t.assignee===me);
const q=S.q.toLowerCase(),ed=R!=='admin',rows=_tv.map((t,i)=>({t,i})).filter(({t})=>[t.title,t.brand,t.assignee].join(' ').toLowerCase().includes(q));
const sub=R==='admin'?'Every task and its details. You can read them and create new ones, nothing else.':R==='am'?'Your tasks, plus the ones you assigned. You can create new tasks.':'Only the tasks assigned to you. You can update their status.';
return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Tasks</h1><p>${sub}</p></div>${R==='admin'||R==='am'?`<button class="btn p" onclick="newTask()">+ New task</button>`:''}</div>`+
(rows.length?`<div class="card" style="padding:20px 12px"><div class="tw"><table><thead><tr><th scope="col">Task</th><th scope="col">Brand</th><th scope="col">Assigned to</th><th scope="col">Priority</th><th scope="col">Deadline</th><th scope="col">Status</th></tr></thead><tbody>${rows.map(({t,i})=>`<tr><td><b>${esc(t.title)}</b></td><td>${esc(t.brand)}</td><td>${esc(t.assignee)}</td><td>${pill(t.priority)}</td><td><span class="mono">${esc(t.deadline||'—')}</span></td><td>${ed?`<select style="border:1px solid var(--line);border-radius:10px;padding:5px 8px;background:#fff" onchange="setTS(${i},this.value)">${TS2.map(x=>`<option value="${esc(x)}" ${x===t.status?'selected':''}>${esc(lab(x))}</option>`).join('')}</select>`:pill(t.status)}</td></tr>`).join('')}</tbody></table></div></div>`:`<div class="card empty"><span class="chip">${ic('check')}</span><h2>No tasks</h2><p class="mute">Nothing is assigned to you right now.</p></div>`)};
function setTS(i,v){const t=_tv[i];t.status=v;if(t.ref)t.ref.status=v;toast('Status updated');view(false)}
let newTask=function(){ask('New task',[['title','Title'],['brand','Brand','select',BR],['assignee','Assign to','select',[...EMP,'Omar Haddad']],['priority','Priority','select',PR],['deadline','Deadline','date']],v=>TASKS.unshift({...v,status:'TODO',by:MEN[S.role]}))};
PAGES.tasks=tasksPage;

/* ===== v3: add-user, client onboarding, client views ===== */
const ROLE_OPTS=['Account Manager','Content Creator','Creative','Team Leader','Client'];
const JOBS={'Account Manager':['Account Manager'],'Content Creator':['Content Creator'],'Creative':['Graphic Designer','Video Editor','Motion Designer'],'Team Leader':['Creative Team Leader','Content Team Leader','Accounts Team Leader'],'Client':['Client'],'Admin':['Workspace Owner']};
const RDESC={'Account Manager':'Own the client relationship, send strategies to the client and assign content work.','Content Creator':'Upload strategies, build content plans and create content items.','Creative':'Work on assigned tasks such as design, video and motion, and update their status.','Team Leader':'Supervise assigned team members, track deadlines, review work and manage team content.','Client':'View their own brand, complete onboarding and approve or reject the strategy.','Admin':'Full access to the workspace.'};
const rdHtml=r=>r?`<b>${esc(r)}</b><span style="font-weight:500">${esc(RDESC[r]||'')}</span>`:'';
function roleCh(el){const r=el.value,j=document.querySelector('.dlg [data-f=jobTitleId]'),o=JOBS[r]||[];j.innerHTML='<option value="">'+(r?'Select a Job Title':'Select a role first')+'</option>'+o.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');if(o.length===1)j.value=o[0];const d=document.getElementById('rd');if(d)d.innerHTML=rdHtml(r)}
function userForm(i){const E=D.users,r=i==null?{}:E.rows[i],rl=r.roleId||'',liveNoTL=typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode&&!(typeof API_CACHE!=='undefined'&&API_CACHE.roles&&API_CACHE.roles.TEAM_LEADER),baseOpts=liveNoTL?ROLE_OPTS.filter(x=>x!=='Team Leader'):ROLE_OPTS,opts=!rl||baseOpts.includes(rl)?baseOpts:[...baseOpts,rl];
const bad=n=>S.err[n]?'bad':'',msg=n=>S.err[n]?`<small>${esc(S.err[n])}</small>`:'',lb=t=>`<label><b style="font-weight:600">${t} <em style="color:var(--et);font-style:normal">*</em></b></label>`;
return `<h2>${i==null?'Add user':'Edit user'}</h2><p class="mute" style="margin:0 0 20px">${i==null?'Enter the user’s details and email — a secure password will be auto-generated by the server.':'Update this account.'}</p>
<div class="pg"><div class="fl ${bad('fullName')}">${lb('Full Name')}<input data-f="fullName" value="${esc(r.fullName)}" placeholder="e.g. Maya Lin">${msg('fullName')}</div><div class="fl ${bad('email')}">${lb('Work Email')}<input data-f="email" type="email" value="${esc(r.email)}" placeholder="name@agency-clean.co">${msg('email')||(i==null?'<small>A secure password will be auto-generated automatically by the backend.</small>':'')}</div></div>
<div style="border-top:1px solid var(--line);margin:4px 0 16px;padding-top:20px"><h2 style="font-size:17px">Access &amp; role assignment</h2><p class="mute" style="margin:2px 0 16px">Set the user’s role, job title and team.</p>
<div class="pg"><div class="fl ${bad('roleId')}">${lb('Workspace Role')}<select data-f="roleId" onchange="roleCh(this)"><option value="">Select a role</option>${opts.map(x=>`<option value="${esc(x)}" ${x===rl?'selected':''}>${esc(x)}</option>`).join('')}</select>${msg('roleId')}</div>
<div class="fl ${bad('jobTitleId')}">${lb('Job Title')}<select data-f="jobTitleId"><option value="">${rl?'Select a Job Title':'Select a role first'}</option>${(JOBS[rl]||[]).map(x=>`<option value="${esc(x)}" ${x===r.jobTitleId?'selected':''}>${esc(x)}</option>`).join('')}</select>${msg('jobTitleId')}</div>
<div class="fl"><label>Team</label><select data-f="teamId"><option value="—">—</option>${T.map(x=>`<option value="${esc(x)}" ${x===r.teamId?'selected':''}>${esc(x)}</option>`).join('')}</select></div></div>
<div class="rd" id="rd">${rdHtml(rl)}</div>
${i==null?`<label class="sw" style="align-items:flex-start;background:#FFEFE8;border-color:var(--peach)"><input type="checkbox" data-f="sendInvite" data-b checked style="margin-top:3px"><span><b>Send onboarding invitation email immediately</b><br><span class="mute" style="font-size:12px">The user receives a secure link, valid for 48 hours, to set up their account.</span></span></label>`:`<div class="sw"><input type="checkbox" data-f="isActive" data-b ${r.isActive!==false?'checked':''} id="sw"><label for="sw" style="font-weight:600">Active account</label></div>`}</div>
<div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="save('users',${i})">${i==null?'Add user':'Save changes'}</button></div>`}

/* client onboarding */
const CATS={'Food':['Cafe','Restaurant','Bakery'],'Beauty & Personal Care':['E-commerce','Salon','Clinic'],'Fitness':['Gym','Studio','Online coaching'],'Retail':['Fashion','Home goods','Grocery'],'Travel':['Agency','Hotel','Tour operator'],'Tech':['SaaS','Hardware','App']};
const OBS=[['Brand Information',[['q0','What is your brand name?',1],['q1','When was the brand founded?',1],['q2','Brand description',0,1]]],
['Products & Services',[['q3','What are your main products?',1],['q4','Which is your best seller?',1],['q5','Do you offer any services?',0,1]]],
['Target Audience',[['q6','Who is your target audience?',1],['q7','What age range do they fall in?',1],['q8','Where are your customers located?',0,1]]],
['Brand Goals',[['q9','What are your top 3 brand goals?',1],['q10','What does success look like in 12 months?',1],['q11','Any launch dates to plan for?',0,1]]],
['Competitors',[['q12','Who are your top competitors?',1],['q13','What do they do better than you?',1],['q14','What makes you different?',0,1]]],
['Brand Personality',[['q15','Describe your brand personality',1],['q16','Which 3 words describe your tone?',1],['q17','Any colors or styles you prefer?',0,1]]],
['Marketing Objectives',[['q18','What is your main marketing objective?',1],['q19','Which platforms matter most?',1],['q20','Monthly content volume you expect?',0,1]]]];
const OB={step:'category',cat:'',act:'',sec:0,a:{},done:[],err:{},submitted:false};
const OB_STORE_KEY='orvia_onboarding_v2';
const OB_BY_BRAND=(()=>{try{const m=JSON.parse(localStorage.getItem(OB_STORE_KEY)||'{}');return m&&typeof m==='object'?m:{}}catch{return{}}})();
let _obBrand=CLIENT_BRAND;
function buildLocalObTemplate(mainCategory,activityType){
 const bundle=typeof window!=='undefined'?window.__ORVIA_ONBOARDING_BUNDLE__:null;
 if(!bundle||!bundle.templates||!bundle.onboarding_flow)return null;
 const cats=bundle.onboarding_flow.main_categories||[];
 const cat=cats.find(c=>c.code===mainCategory);
 if(!cat)return null;
 let selSub=null;
 if(cat.requires_subtype&&activityType){
  selSub=(cat.subtypes||[]).find(s=>s.code===activityType)||null;
 }
 const compKey=selSub?selSub.composition:cat.template_code;
 const codes=(bundle.compositions&&bundle.compositions[compKey])||(bundle.compositions&&bundle.compositions[cat.code])||(bundle.templates[compKey]?[compKey]:[]);
 const uniqueCodes=[...new Set(codes)];
 const sections=[];
 uniqueCodes.forEach(tc=>{
  const tpl=bundle.templates[tc];
  if(tpl&&Array.isArray(tpl.sections)){
   tpl.sections.forEach(sec=>sections.push({...sec,templateCode:tc}));
  }
 });
 return sections.length?{mainCategory,activityType:selSub?selSub.code:cat.code,sections}:null;
}
function persistOnboarding(brandName){
 const key=brandName||_obBrand||CLIENT_BRAND;
 if(key===_obBrand){
  OB_BY_BRAND[key]={step:OB.step,cat:OB.cat,act:OB.act,sec:OB.sec,a:{...OB.a},done:[...OB.done],err:{},submitted:Boolean(OB.submitted)};
 }
 try{localStorage.setItem(OB_STORE_KEY,JSON.stringify(OB_BY_BRAND))}catch{/* ignore */}
}
function hasObAnswer(val){
 if(Array.isArray(val))return val.length>0;
 if(typeof val==='boolean')return true;
 return Boolean(String(val??'').trim());
}
function formatObAnswer(val){
 if(Array.isArray(val))return val.join(', ');
 if(typeof val==='boolean')return val?'Yes':'No';
 return String(val??'').trim();
}
function toggleObMulti(code,opt,checked){
 const cur=Array.isArray(OB.a[code])?[...OB.a[code]]:[];
 if(checked){if(!cur.includes(opt))cur.push(opt)}
 else{const idx=cur.indexOf(opt);if(idx>=0)cur.splice(idx,1)}
 OB.a[code]=cur;
}
function setObBool(code,val){
 OB.a[code]=val==='true'?true:(val==='false'?false:undefined);
}
function applyApiObTemplate(tpl){
 if(!tpl||!Array.isArray(tpl.sections)||!tpl.sections.length)return false;
 OBS.length=0;
 tpl.sections.forEach(sec=>{
  OBS.push([sec.title,(sec.questions||[]).map(q=>[q.code,q.label,q.required?1:0,q.type==='textarea'?1:0,q.type||'text',Array.isArray(q.options)?q.options:null])]);
 });
 return true;
}
function getBrandOnboarding(brandName){
 const key=brandName||_obBrand||CLIENT_BRAND;
 const bRow=D.brands.rows.find(b=>b.name===key)||null;
 const localRec=key===_obBrand
  ?{step:OB.step,cat:OB.cat,act:OB.act,sec:OB.sec,a:{...OB.a},done:[...OB.done],submitted:Boolean(OB.submitted)}
  :(OB_BY_BRAND[key]||null);
 if(bRow?.onboardingStatus){
  return {
   ...(localRec||{step:'category',sec:0,a:{},done:[]}),
   cat:bRow.onboardingCategory||localRec?.cat||'',
   act:bRow.onboardingActivity||localRec?.act||'',
   submitted:bRow.onboardingStatus==='SUBMITTED'||Boolean(localRec?.submitted),
  };
 }
 return localRec;
}
function switchClientOnboarding(brandName){
 const next=brandName||CLIENT_BRAND;
 persistOnboarding(_obBrand);
 if(_obBrand===next)return;
 const saved=OB_BY_BRAND[next]||{step:'category',cat:'',act:'',sec:0,a:{},done:[],err:{},submitted:false};
 OB.step=saved.step;OB.cat=saved.cat;OB.act=saved.act;OB.sec=saved.sec;OB.a={...saved.a};OB.done=[...saved.done];OB.err={};OB.submitted=Boolean(saved.submitted);OB._serverSyncedSelection=false;
 _obBrand=next;
}
const secSt=i=>OB.done.includes(i)?'done':(getActiveObSections()[i]?.[1]||[]).some(q=>hasObAnswer(OB.a[q[0]]))?'inc':'none';
const obTop=(t,sub)=>`<div class="ph"><div><span class="eb">Client</span><h1>${esc(t)}</h1><p>${esc(sub)}</p></div></div>`,obCrumb=()=>curClientBrand()+' / Onboarding';
let OB_API_CATS=(typeof window!=='undefined'&&Array.isArray(window.__ORVIA_ONBOARDING_BUNDLE__?.onboarding_flow?.main_categories))?window.__ORVIA_ONBOARDING_BUNDLE__.onboarding_flow.main_categories:null;
if(typeof window!=='undefined'&&window.__ORVIA_ONBOARDING_BUNDLE__){
 const initTpl=buildLocalObTemplate('GENERAL','GENERAL');
 if(initTpl)applyApiObTemplate(initTpl);
}
function obCat(){
 if(Array.isArray(OB_API_CATS)&&OB_API_CATS.length){
  const curCat=OB_API_CATS.find(c=>c.code===OB.cat)||null;
  const reqSub=Boolean(curCat&&(curCat.requires_subtype??curCat.requiresSubtype));
  const subs=curCat&&reqSub&&Array.isArray(curCat.subtypes)?curCat.subtypes:[];
  if(subs.length&&!subs.some(s=>s.code===OB.act))OB.act='';
  if(!curCat||!subs.length)OB.act='';
  const canContinue=Boolean(curCat&&(!subs.length||OB.act));
  return obTop('Select category',obCrumb())+`<div class="card"><div class="pg"><div class="fl"><label>Main category <em style="color:var(--et);font-style:normal">*</em></label><select onchange="OB.cat=this.value;OB.act='';view(false)"><option value="">Select a main category</option>${OB_API_CATS.map(c=>`<option value="${esc(c.code)}" ${c.code===OB.cat?'selected':''}>${esc(c.label||c.name||c.code)}</option>`).join('')}</select></div>${subs.length?`<div class="fl"><label>Activity type <em style="color:var(--et);font-style:normal">*</em></label><select onchange="OB.act=this.value;view(false)"><option value="">Select an activity type</option>${subs.map(a=>`<option value="${esc(a.code)}" ${a.code===OB.act?'selected':''}>${esc(a.label||a.name||a.code)}</option>`).join('')}</select></div>`:''}</div><div class="ft"><button class="btn p" ${canContinue?'':'disabled title="Select both Main Category and Activity Type to continue"'} onclick="obSelectCategory()">Continue</button></div>${canContinue?'':'<p class="mute" style="text-align:right;margin:8px 0 0">'+(subs.length?'Select both Main Category and Activity Type to continue.':'Select a Main Category to continue.')+'</p>'}</div>`;
 }
 const acts=OB.cat&&CATS[OB.cat]?CATS[OB.cat]:[];
 if(!acts.includes(OB.act))OB.act='';
 const canContinue=Boolean(OB.cat&&OB.act);
 return obTop('Select category',obCrumb())+`<div class="card"><div class="pg"><div class="fl"><label>Main category <em style="color:var(--et);font-style:normal">*</em></label><select onchange="OB.cat=this.value;OB.act='';view(false)"><option value="">Select a main category</option>${Object.keys(CATS).map(c=>`<option value="${esc(c)}" ${c===OB.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></div><div class="fl"><label>Activity type <em style="color:var(--et);font-style:normal">*</em></label><select ${acts.length?'':'disabled'} onchange="OB.act=this.value;view(false)"><option value="">${acts.length?'Select an activity type':'Select a main category first'}</option>${acts.map(a=>`<option value="${esc(a)}" ${a===OB.act?'selected':''}>${esc(a)}</option>`).join('')}</select></div></div><div class="ft"><button class="btn p" ${canContinue?'':'disabled title="Select both Main Category and Activity Type to continue"'} onclick="obSelectCategory()">Continue</button></div>${canContinue?'':'<p class="mute" style="text-align:right;margin:8px 0 0">Select both Main Category and Activity Type to continue.</p>'}</div>`;
}
async function obSelectCategory(){
 if(OB._catBusy)return;
 const apiCat=Array.isArray(OB_API_CATS)?OB_API_CATS.find(c=>c.code===OB.cat):null;
 const reqSub=apiCat?Boolean(apiCat.requires_subtype??apiCat.requiresSubtype):true;
 const needsSub=apiCat?Boolean(reqSub&&Array.isArray(apiCat.subtypes)&&apiCat.subtypes.length):true;
 if(!OB.cat||(needsSub&&!OB.act))return toast('Please select both Main Category and Activity Type to continue.');
 persistOnboarding(curClientBrand());
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  OB._catBusy=true;
  const restoreBtn=setBtnBusy(resolveActionBtn(),'Continuing…');
  try{
   const body={mainCategory:OB.cat,...(OB.act&&needsSub?{activityType:OB.act}:{})};
   await apiCall('/client-onboarding/selection',{method:'PUT',body});
   OB._serverSyncedSelection=true;
   const qs=new URLSearchParams({mainCategory:OB.cat,...(OB.act&&needsSub?{activityType:OB.act}:{})});
   const tpl=await apiCall('/client-onboarding/template?'+qs.toString()).catch(()=>null);
   if(applyApiObTemplate(tpl)){
    OB.sec=0;OB.done=[];
   }
  }catch(err){
   OB._catBusy=false;
   restoreBtn();
   toast(err?.message||'Could not save onboarding category. Please try again.');
   return;
  }
  OB._catBusy=false;
 }else{
  const localTpl=buildLocalObTemplate(OB.cat,OB.act);
  if(localTpl&&applyApiObTemplate(localTpl)){
   OB.sec=0;OB.done=[];
  }
 }
 OB.step='form';
 persistOnboarding(curClientBrand());
 view(false);
}
const ACT_QG_STORE_KEY='orvia_activity_qgroups_v1';
const ACTIVITY_QGROUPS=(()=>{try{const m=JSON.parse(localStorage.getItem(ACT_QG_STORE_KEY)||'{}');return m&&typeof m==='object'?m:{}}catch{return{}}})();
function persistActivityQGroups(){try{localStorage.setItem(ACT_QG_STORE_KEY,JSON.stringify(ACTIVITY_QGROUPS))}catch{/* ignore */}}
Object.keys(ACTIVITY_QGROUPS).forEach(k=>{const [cat,act]=k.split('::');if(cat&&act){if(!CATS[cat])CATS[cat]=[];if(!CATS[cat].includes(act))CATS[cat].push(act)}});
function getActiveObSections(){
 const extra=ACTIVITY_QGROUPS[OB.cat+'::'+OB.act];
 return extra&&extra.length?[...OBS,['Activity Questions · '+OB.act,extra]]:OBS;
}
function addActivityQGroup(){
 if(S.role!=='admin')return toast('Admin access required.');
 const cat=($('#aq-cat')?.value||'').trim();
 const act=($('#aq-act')?.value||'').trim();
 const raw=($('#aq-qs')?.value||'').trim();
 if(!cat||!act||!raw)return toast('Select a Main Category, enter an Activity Type, and add at least one question.');
 const slug=act.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'act';
 const qs=raw.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map((l,idx)=>{
  const req=l.startsWith('*')?1:0;
  const label=req?l.slice(1).trim():l;
  return ['act_'+slug+'_'+(idx+1),label,req,0];
 });
 if(!qs.length)return toast('Add at least one question.');
 if(!CATS[cat])CATS[cat]=[];
 if(!CATS[cat].includes(act))CATS[cat].push(act);
 ACTIVITY_QGROUPS[cat+'::'+act]=qs;
 persistActivityQGroups();
 toast('Activity question group added for '+cat+' / '+act);
 view(false);
}
function adminActivityQGroupsCard(){
 const entries=Object.entries(ACTIVITY_QGROUPS);
 return `<div class="card" style="margin-top:20px"><h2 style="margin:0 0 6px">Onboarding Activity Question Groups</h2><p class="mute" style="margin:0 0 14px">Add a new Activity Type and its custom question group under a Main Category. Clients choosing that activity will see only the questions relevant to their selection.</p>
  <div class="pg">
   <div class="fl"><label>Main Category *</label><select id="aq-cat">${Object.keys(CATS).map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></div>
   <div class="fl"><label>Activity Type *</label><input id="aq-act" placeholder="e.g. Dental Clinic"></div>
   <div class="fl" style="grid-column:1/-1"><label>Questions (one per line; prefix * for required) *</label><textarea id="aq-qs" placeholder="*What medical specialties do you offer?&#10;Do you accept insurance?"></textarea></div>
  </div>
  <div class="ft" style="justify-content:flex-start"><button class="btn p" onclick="addActivityQGroup()">+ Add activity question group</button></div>
  ${entries.length?`<div class="dash"></div>${entries.map(([k,qs])=>`<div style="padding:8px 0;border-top:1px solid var(--line)"><b>${esc(k.replace('::',' / '))}</b> <span class="tag lc">${qs.length} question${qs.length===1?'':'s'}</span></div>`).join('')}`:''}
 </div>`;
}
function obForm(){const secs=getActiveObSections(),tot=secs.length,i=Math.min(OB.sec,tot-1),[t,qs]=secs[i],pct=Math.round((i+1)/tot*100),isAr=/[\u0600-\u06FF]/.test(t+(qs[0]?.[1]||''));
return obTop('Onboarding form',obCrumb())+`<div class="obh"><div class="ban"><b>${esc(t)}</b><div class="mono mute">Section ${i+1} of ${tot}</div></div><div style="text-align:right"><div class="mono mute" style="margin-bottom:6px">Progress: ${pct}%</div><div class="pbar"><i style="width:${pct}%"></i></div></div></div>
<div class="card"><div${isAr?' dir="rtl" style="text-align:right"':''}>${qs.map(q=>{const e=OB.err[q[0]],qType=q[4]||(q[3]?'textarea':'text'),qOpts=Array.isArray(q[5])?q[5]:[];let inputHtml='';
 if(qType==='single_select'&&qOpts.length){
  inputHtml=`<select onchange="OB.a['${q[0]}']=this.value"><option value="">${isAr?'اختر إجابة':'Select an option'}</option>${qOpts.map(o=>`<option value="${esc(o)}" ${OB.a[q[0]]===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
 }else if(qType==='multi_select'&&qOpts.length){
  const curArr=Array.isArray(OB.a[q[0]])?OB.a[q[0]]:[];
  inputHtml=`<div class="ck">${qOpts.map(o=>`<label><input type="checkbox" ${curArr.includes(o)?'checked':''} onchange="toggleObMulti('${q[0]}',decodeURIComponent('${encodeURIComponent(o)}'),this.checked)"> ${esc(o)}</label>`).join('')}</div>`;
 }else if(qType==='boolean'){
  inputHtml=`<select onchange="setObBool('${q[0]}',this.value)"><option value="">${isAr?'اختر':'Select'}</option><option value="true" ${OB.a[q[0]]===true?'selected':''}>نعم / Yes</option><option value="false" ${OB.a[q[0]]===false?'selected':''}>لا / No</option></select>`;
 }else if(qType==='textarea'||q[3]){
  inputHtml=`<textarea placeholder="${isAr?'اكتب إجابتك هنا…':'Your answer'}" oninput="OB.a['${q[0]}']=this.value">${esc(typeof OB.a[q[0]]==='string'?OB.a[q[0]]:'')}</textarea>`;
 }else{
  inputHtml=`<input placeholder="${isAr?'اكتب إجابتك هنا…':'Your answer'}" value="${esc(typeof OB.a[q[0]]==='string'?OB.a[q[0]]:'')}" oninput="OB.a['${q[0]}']=this.value">`;
 }
 return `<div class="fl ${e?'bad':''}"><label><b style="font-weight:600">${esc(q[1])}</b></label>${q[2]?'<span class="mono" style="color:var(--et)">Required</span>':''}${inputHtml}${e?'<small>This field is required.</small>':''}</div>`}).join('')}</div>
<div class="ft"><button class="btn" onclick="OB.err={};OB.step='sections';view(false)">Form sections</button><button class="btn" onclick="saveObDraft()">Save draft</button><button class="btn p" onclick="obSubmit()">${i<tot-1?'Save and continue':'Save section'}</button></div></div>`}
let obSubmit=function(){const secs=getActiveObSections(),tot=secs.length,i=Math.min(OB.sec,tot-1);OB.err={};secs[i][1].forEach(q=>{if(q[2]&&!hasObAnswer(OB.a[q[0]]))OB.err[q[0]]=1});
if(Object.keys(OB.err).length){toast('Answer the required questions');return view(false)}
if(!OB.done.includes(i))OB.done.push(i);if(i<tot-1){OB.sec=i+1;toast('Section saved')}else{OB.step='sections';toast('Last section saved')}persistOnboarding(curClientBrand());view(false);window.scrollTo(0,0)};
function obSecs(){const secs=getActiveObSections(),tot=secs.length,d=OB.done.filter(x=>x<tot).length,pct=Math.round(d/tot*100),B={done:['ok','Done'],inc:['wn','Incomplete'],none:['','Not started']};
return obTop('Form sections',obCrumb())+`<div class="obh"><span class="mute">Progress: ${d} of ${tot} sections complete · ${pct}%</span><div class="pbar" style="width:240px"><i style="width:${pct}%"></i></div></div>
<div class="secg">${secs.map((x,i)=>{const b=B[secSt(i)];return `<button class="secbtn" onclick="OB.sec=${i};OB.step='form';view(false)"><span>${esc(x[0])}</span><span class="pill ${b[0]}">${b[1]}</span></button>`}).join('')}</div>
<div class="ft" style="margin-top:20px"><button class="btn" onclick="saveObDraft()">Save draft</button><button class="btn p" ${d<tot?'disabled title="Complete all sections first"':''} onclick="obFinish()">Submit onboarding</button></div>${d<tot?'<p class="mute" style="text-align:right;margin:8px 0 0">Complete every section to submit.</p>':''}`}
const NOTIF_STORE_KEY='orvia_custom_notifs_v2';
function loadStoredNotifs(){try{const a=JSON.parse(localStorage.getItem(NOTIF_STORE_KEY)||'[]');return Array.isArray(a)?a:[]}catch{return[]}}
function saveStoredNotif(item){
 if(!item||!item.title)return;
 const list=loadStoredNotifs().filter(x=>x.title!==item.title);
 list.unshift(item);
 try{localStorage.setItem(NOTIF_STORE_KEY,JSON.stringify(list.slice(0,30)))}catch{/* ignore */}
}
function syncStoredNotifRead(title,all=false){
 const list=loadStoredNotifs();
 if(!list.length)return;
 list.forEach(x=>{if(all||x.title===title)x.isRead=true});
 try{localStorage.setItem(NOTIF_STORE_KEY,JSON.stringify(list))}catch{/* ignore */}
}
let obFinish=function(){
 const cb=curClientBrand();
 OB.submitted=true;
 persistOnboarding(cb);
 const notif={
  title:cb+': Client completed onboarding — please generate the Brand Brief',
  createdAt:'just now',
  isRead:false,
  internal:true,
  to:['am','admin'],
  link:{k:'onboarding',brand:cb},
 };
 D.notifications.rows.unshift(notif);
 saveStoredNotif(notif);
 toast('Onboarding submitted · Account Manager notified');
 render(false);
};
function obDone(){const secs=getActiveObSections();const catObj=Array.isArray(OB_API_CATS)?OB_API_CATS.find(c=>c.code===OB.cat):null;const subObj=catObj&&Array.isArray(catObj.subtypes)?catObj.subtypes.find(s=>s.code===OB.act):null;return obTop('Onboarding',obCrumb())+`<div class="note ok"><b>✓</b><span>Submitted. Your account manager has been notified and will prepare your brand brief.</span></div><div class="card"><div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><h2>Your answers</h2><span class="pill ok">Submitted</span></div><dl class="kv" style="margin:0 0 8px"><dt>Main category</dt><dd>${esc(catObj?.label||OB.cat)}</dd><dt>Activity type</dt><dd>${esc(subObj?.label||OB.act||'—')}</dd></dl>${secs.map(x=>`<div class="dash"></div><h2 style="font-size:16px">${esc(x[0])}</h2><dl class="kv" style="margin:12px 0 0">${x[1].map(q=>`<dt>${esc(q[1])}</dt><dd>${esc(formatObAnswer(OB.a[q[0]]))||'—'}</dd>`).join('')}</dl>`).join('')}</div>`}
function obPage(){return OB.submitted?obDone():OB.step==='category'?obCat():OB.step==='sections'?obSecs():obForm()}
function clientBrand(){const cb=curClientBrand(),b=D.brands.rows.find(x=>x.name===cb)||D.brands.rows[0]||{name:cb,status:'ACTIVE',industry:'—',accountManagerId:'—'},s=sg(b.name),SL={none:'Not started',uploaded:'Being prepared',am:'Being prepared',client:'Waiting for your decision',answered:'Your answer was sent',forwarded:s.out==='approved'?'Approved':'Revision in progress'}[s.st];
return `<div class="ph"><div><span class="eb">Client</span><h1>Brands</h1><p>Your brand at a glance. This page is view-only.</p></div></div><div class="bh"><div class="lg">${esc(b.name.split(' ').map(x=>x[0]).join('').slice(0,2))}</div><div style="flex:1"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h1 style="font-size:26px">${esc(b.name)}</h1>${pill(b.status)}</div><div class="mute">${esc(b.industry||'—')}</div></div></div>
<div class="card"><dl class="kv" style="margin:0"><dt>Industry</dt><dd>${esc(b.industry||'—')}</dd><dt>Account manager</dt><dd>${esc(b.accountManagerId||'—')}</dd>${b.email?`<dt>Brand email</dt><dd>${esc(b.email)}</dd>`:''}<dt>Onboarding</dt><dd>${OB.submitted?pill('SUBMITTED'):OB.done.length+' of 7 sections done'}</dd><dt>Strategy</dt><dd>${esc(SL)}</dd></dl></div>`}
function clientPlansPage(){
 const cb=curClientBrand(),q=(S.q||'').trim().toLowerCase();
 const ps=PLANS.filter(p=>p.brand===cb&&(!q||[p.title,p.platform,p.month,...(p.items||[]).map(i=>i.title)].join(' ').toLowerCase().includes(q)));
 return `<div class="ph"><div><span class="eb">Client</span><h1>Content Plans</h1><p>Monthly content plans shared with ${esc(cb)}. Click any item to review, comment, or check its history.</p></div></div>`+
  (ps.length?ps.map(p=>{
   const items=(p.items||[]).filter(i=>!q||[i.title,i.type,i.campaign,i.stage,STG[i.stage]].join(' ').toLowerCase().includes(q));
   const done=items.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length;
   const pct=items.length?Math.round(done/items.length*100):0;
   return `<div class="card" style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div><h2><a class="lk" onclick="openD({t:'plan',id:${p.id}})">${esc(p.title)}</a></h2><div class="mute" style="font-size:13px">${esc(p.platform||'—')} · ${esc(p.month||'')} · ${done}/${items.length} approved/published (${pct}%)</div></div><button class="btn sm t" onclick="openD({t:'plan',id:${p.id}})">Open full plan</button></div>${items.length?`<div class="tw" style="margin-top:12px"><table><thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Campaign</th><th scope="col">Date</th><th scope="col">Stage</th><th scope="col"></th></tr></thead><tbody>${items.map(i=>`<tr><td><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a> <span class="mute">v${esc(i.v||1)}</span></td><td><span class="tag">${esc(i.type)}</span></td><td>${esc(i.campaign||'—')}</td><td><span class="mono">${esc(i.date||'—')}</span></td><td>${SP(i.stage||'DRAFT')}</td><td><div class="ra">${can2(i,'APPROVED')?`<button class="btn sm p" onclick="mvAsk(${i.id},'APPROVED')">Approve</button>`:''}${can2(i,'CHANGES_REQUESTED')?`<button class="btn sm dg" onclick="mvAsk(${i.id},'CHANGES_REQUESTED')">Request changes</button>`:''}<button class="btn sm t" onclick="openD({t:'item',id:${i.id}})">Review details</button></div></td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:12px 0 0">No content items shared in this plan yet.</p>'}</div>`;
  }).join(''):'<div class="card empty"><span class="chip">'+ic('cal')+'</span><h2>No content plans shared yet</h2><p class="mute">Your account manager will share your monthly content plan here once ready.</p></div>');
}
PAGES.onboarding=obPage;PAGES.brief=()=>listPage('briefs');PAGES.strategy=()=>stratPage();PAGES.plans=()=>S.role==='client'?clientPlansPage():contentPage();

/* ===== v4: Tasks / My Work, Teams, Notifications, role dashboards ===== */
const TODAY='2026-11-18',TY={CREATION:'Content Creation',REVIEW:'Review',PUBLISH:'Publish',DIRECT:'Direct'},DONE4=['COMPLETED','CANCELLED'],ini2=n=>String(n||'').split(' ').map(x=>x[0]).join('');
NAV.cc=['dashboard','brands','tasks','account'];NAV.emp=['dashboard','tasks','account'];NAV.client.unshift('dashboard');
Object.defineProperty(N,'tasks',{get:()=>[S.role==='cc'||S.role==='emp'?'My Work':'Tasks','check']});
PL.ok.push('COMPLETED');PL.er.push('NEEDS_CHANGES','URGENT');PL.wn.push('IN_REVIEW');PL.lc.push('CANCELLED');
S.tw='team';S.tv='rows';S.ts='all';
const C1=['Instagram','Nov plan','Winter Glow','Serum routine reel'],C2=['Instagram','Nov plan','Winter Glow','Gift-set carousel'];
const mk=(id,title,kind,status,priority,assignee,by,brand,ctx,planned,eff,desc,after)=>({
 id:Number(id),
 _id:Number(id),
 title,
 kind,
 status,
 priority,
 assignee,
 assignedTo:null,
 assigneeId:null,
 by,
 brand,
 ctx:Array.isArray(ctx)?[...ctx]:[],
 planned,
 eff,
 desc,
 after:after!=null?Number(after):undefined,
 contentItemId:null,
 submissionUrl:'',
 workLink:'',
 submissionNotes:'',
});
const TK=[mk(1,'Design serum reel cover','CREATION','IN_PROGRESS','HIGH','Lina Aziz','Omar Haddad','Lumen Skincare',C1,'2026-11-17','2026-11-17','Cover and first frame for the serum reel.'),
mk(2,'Review: Serum routine reel','REVIEW','TODO','HIGH','Omar Haddad','Omar Haddad','Lumen Skincare',C1,'2026-11-18','2026-11-19','Starts when the creator submits.',1),
mk(3,'Write captions','CREATION','NEEDS_CHANGES','MEDIUM','Karim Fouad','Omar Haddad','Lumen Skincare',C2,'2026-11-19','2026-11-19','Reviewer asked for a warmer tone.'),
mk(4,'Competitor research · Nord Coffee','DIRECT','TODO','URGENT','Karim Fouad','Omar Haddad','Nord Coffee',[],'2026-11-20','2026-11-20','Top 5 competitors and their posting cadence.'),
mk(5,'Media buying brief','DIRECT','IN_PROGRESS','LOW','Omar Haddad','Elena Vance','Nord Coffee',[],'2026-11-22','2026-11-22','Draft the budget split per platform.'),
mk(6,'Gift-set carousel','CREATION','SUBMITTED','MEDIUM','Lina Aziz','Omar Haddad','Lumen Skincare',C2,'2026-11-17','2026-11-17','Submitted for review.'),
mk(7,'Review: Gift-set carousel','REVIEW','IN_REVIEW','MEDIUM','Omar Haddad','Omar Haddad','Lumen Skincare',C2,'2026-11-18','2026-11-18','Approve or ask for changes.',6),
mk(8,'Update brand guide','DIRECT','COMPLETED','LOW','Lina Aziz','Omar Haddad','Lumen Skincare',[],'2026-11-12','2026-11-12','Done.')];
function shiftDays(isoDate,days){
 const base=/^\d{4}-\d{2}-\d{2}$/.test(String(isoDate||''))?isoDate:TODAY;
 const d=new Date(base+'T00:00:00Z');
 d.setUTCDate(d.getUTCDate()+days);
 return d.toISOString().slice(0,10);
}
function diffDays(a,b){
 if(!a||!b)return 0;
 return Math.round((new Date(a+'T00:00:00Z')-new Date(b+'T00:00:00Z'))/86400000);
}
const isOd=t=>!DONE4.includes(t.status)&&t.eff<TODAY;
const dl=t=>{
 const delta=t.eff&&t.planned&&t.eff!==t.planned?diffDays(t.eff,t.planned):0;
 const dTag=delta?` (${delta>0?'+':''}${delta}d shifted)`:'';
 return `<span class="mono" style="${isOd(t)?'color:var(--et);font-weight:700':''}">${esc(t.eff)}</span>${t.eff!==t.planned?`<div class="mute" style="font-size:11px">planned ${esc(t.planned)}${esc(dTag)}</div>`:''}`;
};
function showModalBannerError(elId,msg){
 const el=document.getElementById(elId);
 if(!el)return;
 if(msg){el.textContent=msg;el.style.display='flex'}
 else{el.textContent='';el.style.display='none'}
}
function findTaskById(id){
 const num=Number(id);
 if(!Number.isSafeInteger(num)||num<=0)return null;
 return TK.find(x=>Number(x._id||x.id)===num)||null;
}
function isValidWorkUrl(u){
 const s=String(u||'').trim();
 if(!s||/\s/.test(s))return false;
 try{
  const parsed=new URL(s);
  if(parsed.protocol!=='http:'&&parsed.protocol!=='https:')return false;
  return Boolean(parsed.hostname&&(parsed.hostname==='localhost'||parsed.hostname.includes('.')));
 }catch{return false}
}
function syncSingleTaskCache(t){
 if(!t)return;
 const tid=Number(t._id||t.id||0);
 if(!tid)return;
 t.id=tid;
 t._id=tid;
 const uid=Number(t.assignedTo||t.assigneeId||0)||null;
 t.assignedTo=uid;
 t.assigneeId=uid;
 const wl=String(t.workLink||t.submissionUrl||'').trim();
 t.workLink=wl;
 t.submissionUrl=wl;
 API_CACHE.tasksById=API_CACHE.tasksById||{};
 API_CACHE.tasksById[tid]=t;
 const itemId=Number(t.contentItemId||0);
 if(itemId&&typeof PLAT_UI!=='undefined'){
  PLAT_UI.tasksByItemId=PLAT_UI.tasksByItemId||{};
  const entry=PLAT_UI.tasksByItemId[itemId]||(PLAT_UI.tasksByItemId[itemId]={creationTask:null,reviewTask:null});
  const slotData={
   id:tid,
   contentItemId:itemId,
   assignedTo:uid,
   assigneeName:t.assignee||(uid?API_CACHE.usersById[uid]:'')||'Unassigned',
   status:t.status||'TODO',
   workLink:wl,
   submissionUrl:wl,
  };
  if(t.kind==='CREATION'){
   if(!entry.creationTask||Number(entry.creationTask.id)===tid)entry.creationTask=slotData;
  }else if(t.kind==='REVIEW'){
   if(!entry.reviewTask||Number(entry.reviewTask.id)===tid)entry.reviewTask=slotData;
  }
 }
}
function isTaskAssignee(t){
 if(!t)return false;
 const tAssigneeId=t.assignedTo!=null?Number(t.assignedTo):(t.assigneeId!=null?Number(t.assigneeId):null);
 if(S.currentUserId!=null&&tAssigneeId!=null&&tAssigneeId>0){
  return tAssigneeId===Number(S.currentUserId);
 }
 if(typeof isLiveApi==='function'&&isLiveApi()&&S.currentUserId!=null&&tAssigneeId!=null){
  return false;
 }
 const meName=String(MEN[S.role]||'').trim().toLowerCase();
 return Boolean(meName&&String(t.assignee||'').trim().toLowerCase()===meName);
}
function findPairedCreationTask(t){
 if(!t)return null;
 if(t.kind==='CREATION')return t;
 if(t.after){const byAfter=findTaskById(t.after);if(byAfter)return byAfter}
 if(t.contentItemId)return TK.find(x=>x.kind==='CREATION'&&Number(x.contentItemId)===Number(t.contentItemId))||null;
 return null;
}
function findPairedReviewTask(t){
 if(!t)return null;
 if(t.kind==='REVIEW')return t;
 const byAfter=TK.find(x=>x.kind==='REVIEW'&&Number(x.after)===Number(t.id)&&x.status!=='CANCELLED');
 if(byAfter)return byAfter;
 if(t.contentItemId)return TK.find(x=>x.kind==='REVIEW'&&Number(x.contentItemId)===Number(t.contentItemId)&&!DONE4.includes(x.status))||null;
 return null;
}
function canReviewTask(t){
 if(!t||(S.role!=='am'&&S.role!=='admin')||DONE4.includes(t.status))return false;
 if(t.kind==='REVIEW'){
  if(t.status==='IN_REVIEW')return true;
  const cr=findPairedCreationTask(t);
  return Boolean(cr&&cr.status==='SUBMITTED');
 }
 if(t.kind==='CREATION'&&t.status==='SUBMITTED'){
  return Boolean(findPairedReviewTask(t));
 }
 if(t.kind==='DIRECT'&&t.status==='SUBMITTED')return true;
 return false;
}
function tact(t){
 const R=S.role,mine=isTaskAssignee(t),a=[],seen=new Set();
 const pushAct=(label,st)=>{if(!seen.has(st)){seen.add(st);a.push([label,st])}};
 if(mine){
  if(t.status==='TODO'&&t.kind!=='REVIEW')pushAct('Start','IN_PROGRESS');
  if(t.status==='NEEDS_CHANGES'&&t.kind!=='REVIEW')pushAct('Resume','RESUME');
  if((t.kind==='CREATION'||t.kind==='DIRECT')&&['TODO','IN_PROGRESS','NEEDS_CHANGES'].includes(t.status)){
   pushAct('Submit for review','SUBMITTED');
  }
 }
 if(canReviewTask(t)){
  pushAct('Approve','COMPLETED');
  pushAct('Request changes','NEEDS_CHANGES');
 }
 if(R==='am'&&!DONE4.includes(t.status))pushAct('Cancel','CANCELLED');
 return a;
}
const TASK_TRANSITIONS={TODO:['IN_PROGRESS','SUBMITTED','CANCELLED'],IN_PROGRESS:['SUBMITTED','COMPLETED','CANCELLED'],SUBMITTED:['IN_REVIEW','COMPLETED','NEEDS_CHANGES','CANCELLED'],IN_REVIEW:['COMPLETED','NEEDS_CHANGES','CANCELLED'],NEEDS_CHANGES:['IN_PROGRESS','SUBMITTED','CANCELLED'],COMPLETED:[],CANCELLED:[]};
function isValidTaskTransition(t,to){
 if(!t||!TASK_TRANSITIONS[t.status])return false;
 if(!TASK_TRANSITIONS[t.status].includes(to))return false;
 if(t.kind==='CREATION'&&t.status==='IN_PROGRESS'&&to==='COMPLETED')return false;
 if(t.kind!=='CREATION'&&t.status==='IN_PROGRESS'&&to==='SUBMITTED')return false;
 if(t.kind==='REVIEW'&&t.status==='TODO'&&to==='IN_PROGRESS')return false;
 return true;
}
function recordTaskAudit(t,from,to,notes=''){
 if(!t||from===to)return;
 t.auditLog=t.auditLog||[];
 t.auditLog.unshift({from,to,by:MEN[S.role]||ROLES[S.role],role:ROLES[S.role],at:now(),notes});
}
function taskAuditHtml(t){
 const log=t?.auditLog||[];
 return `<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">Status audit log (${log.length})</h2>${log.length?log.map(e=>`<div style="padding:8px 0;border-top:1px solid var(--line);font-size:13px"><b>${esc(e.from)} → ${esc(e.to)}</b> <span class="mute">· ${esc(e.by)} (${esc(e.role)}) · ${esc(e.at)}</span>${e.notes?`<div class="mute" style="margin-top:2px">${esc(e.notes)}</div>`:''}</div>`).join(''):'<p class="mute" style="margin:0">No status changes recorded yet.</p>'}</div>`;
}
let tset=function(id,s,notes=''){
 const t=TK.find(x=>x.id===id);if(!t)return;
 if(!isValidTaskTransition(t,s)){toast('Invalid status transition: '+t.status+' → '+s);return false}
 const prevStatus=t.status;
 const rv=TK.find(x=>x.after===id),c=t.after&&TK.find(x=>x.id===t.after);
 if(s==='SUBMITTED'&&rv){const rvPrev=rv.status;rv.status='IN_REVIEW';rv.receivedAt=now();rv.eff=shiftDays(TODAY,1);recordTaskAudit(rv,rvPrev,'IN_REVIEW','Triggered by creation task submission · effective deadline recalculated')}
 if(c&&s==='COMPLETED'){const cPrev=c.status;c.status='COMPLETED';c.completedAt=now();recordTaskAudit(c,cPrev,'COMPLETED','Approved via linked review task')}
 if(t.kind==='REVIEW'&&s==='COMPLETED'){
  const alreadyPub=TK.some(x=>x.kind==='PUBLISH'&&x.after===t.id);
  if(!alreadyPub){
   const baseTitle=String(t.title||'').replace(/^Review:\s*/i,'');
   TK.unshift(mk(++IDN,'Publish: '+baseTitle,'PUBLISH','TODO',t.priority||'MEDIUM',MEN.am,MEN[S.role],t.brand,[...(t.ctx||[])],t.planned,shiftDays(TODAY,1),'Publish approved content: '+baseTitle,t.id));
  }
 }
 if(c&&s==='NEEDS_CHANGES'){const cPrev=c.status;c.status='NEEDS_CHANGES';c.eff=shiftDays(TODAY,1);if(notes)c.reviewFeedback=notes;recordTaskAudit(c,cPrev,'NEEDS_CHANGES',notes||'Reviewer requested changes');s='TODO'}
 t.status=s;
 if(s==='COMPLETED')t.completedAt=now();
 recordTaskAudit(t,prevStatus,s,notes);
 toast(t.kind==='REVIEW'&&s==='COMPLETED'?'Approved · Publish task created':'Task updated');
 closeM();
 view(false);
 return true;
};
function submitTaskModal(id,mode='submit'){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 if(!isTaskAssignee(t)){toast('You can only submit tasks assigned to you.');return false}
 if(DONE4.includes(t.status)){toast('This task is already completed or cancelled.');return false}
 const isResume=mode==='resume';
 const isUpdate=mode==='update';
 const curUrl=t.workLink||t.submissionUrl||'';
 const feedback=getTaskFeedback(t);
 const heading=isResume?'Resume task — Update deliverable':isUpdate?'Update work link & notes':'Submit for review';
 const subtext=isResume
  ?`Review the feedback, update your Work Link or note for “${esc(t.title)}”, then resume or submit for review.`
  :isUpdate
   ?`Update your Work Link or notes for “${esc(t.title)}” before submitting for review.`
   :`Attach your deliverable link so the Account Manager can review “${esc(t.title)}”.`;
 modal(`<div class="dlg" data-submit-task-id="${t.id}" data-task-modal-mode="${esc(mode)}">
  <h2>${heading}</h2>
  <p class="mute" style="margin:0 0 12px">${subtext}</p>
  ${feedback?`<div class="note wn" style="margin:0 0 12px"><b>💬 Requested changes:</b> <span>${esc(feedback)}</span></div>`:''}
  <div id="st-modal-err" class="note er" role="alert" style="display:none;margin-bottom:12px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1">
    <label for="st-url">Work Link <em style="color:var(--et);font-style:normal">${isResume||isUpdate?'':'*'}</em></label>
    <input id="st-url" type="url" data-task-id="${t.id}" value="${esc(curUrl)}" placeholder="https://www.figma.com/… or https://drive.google.com/…">
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label for="st-notes">Message / Notes (optional)</label>
    <textarea id="st-notes" data-task-id="${t.id}" placeholder="Add a message or explanation for the Account Manager…">${esc(t.submissionNotes||'')}</textarea>
   </div>
  </div>
  <div class="ft">
   <button class="btn" type="button" onclick="closeM()">Cancel</button>
   ${(isResume||isUpdate)?`<button id="st-save-btn" class="btn" type="button" onclick="saveTaskWorkUpdate(${t.id},${isResume})">${isResume?'Save &amp; Resume':'Save link &amp; note'}</button>`:''}
   <button id="st-submit-btn" class="btn p" type="button" onclick="confirmSubmitTask(${t.id})">Submit for review</button>
  </div>
 </div>`);
 return true;
}
function resumeTaskModal(id){
 return submitTaskModal(id,'resume');
}
function updateTaskLinkModal(id){
 return submitTaskModal(id,'update');
}
async function submitTaskDetailEdit(id,submitForReview=false){
 const urlEl=$('#td-url');
 const notesEl=$('#td-notes');
 const url=String(urlEl?.value||'').trim();
 const notes=String(notesEl?.value||'').trim();
 if(typeof showModalBannerError==='function')showModalBannerError('td-edit-err','');
 if(submitForReview){
  if(!url){
   const msg='Work Link is required.';
   if(typeof showModalBannerError==='function')showModalBannerError('td-edit-err',msg);
   toast(msg);
   return false;
  }
  if(!isValidWorkUrl(url)){
   const msg='Enter a valid http:// or https:// submission URL.';
   if(typeof showModalBannerError==='function')showModalBannerError('td-edit-err',msg);
   toast(msg);
   return false;
  }
  return await confirmSubmitTask(id,url,notes);
 }
 if(url&&!isValidWorkUrl(url)){
  const msg='Enter a valid http:// or https:// submission URL.';
  if(typeof showModalBannerError==='function')showModalBannerError('td-edit-err',msg);
  toast(msg);
  return false;
 }
 return await saveTaskWorkUpdate(id,true,url,notes);
}
async function saveTaskWorkUpdate(id,moveToInProgress=false,directUrl,directNotes){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 const dlg=$('.ov .dlg');
 if(dlg){
  if(dlg._busy||dlg._submitted)return false;
  clearDlgErrs(dlg);
 }
 if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err','');
 if(!isTaskAssignee(t)){
  const msg='You can only update tasks assigned to you.';
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 if(DONE4.includes(t.status)){
  const msg='This task is already completed or cancelled.';
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 const urlEl=dlg?$('#st-url'):null;
 const notesEl=dlg?$('#st-notes'):null;
 const url=(directUrl!==undefined?String(directUrl||''):String(urlEl?.value||'')).trim();
 const notes=(directNotes!==undefined?String(directNotes||''):String(notesEl?.value||'')).trim();
 if(url&&!isValidWorkUrl(url)){
  const msg='Enter a valid http:// or https:// submission URL.';
  if(dlg&&urlEl)setDlgErr(dlg,urlEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 const saveBtn=dlg?$('#st-save-btn'):null;
 if(dlg)dlg._busy=true;
 if(saveBtn){saveBtn.disabled=true;saveBtn.textContent='Saving…'}
 const targetId=Number(t._id||t.id);
 const shouldMoveToInProgress=Boolean(moveToInProgress)||t.status==='NEEDS_CHANGES'||t.status==='TODO';
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/attach`,{
    method:'PATCH',
    body:{submissionUrl:url||null,submissionNotes:notes||null},
   });
   if(shouldMoveToInProgress&&t.status!=='IN_PROGRESS'){
    apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/status`,{
     method:'PATCH',
     body:{status:'IN_PROGRESS'},
    });
   }
  }catch(err){
   if(dlg)dlg._busy=false;
   if(saveBtn){saveBtn.disabled=false;saveBtn.textContent=moveToInProgress?'Save & Resume':'Save link & note'}
   const msg=err?.message||'Could not update task deliverable.';
   if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
   toast(msg);
   return false;
  }
 }
 const targetTask=findTaskById(targetId)||t;
 const prevStatus=targetTask.status;
 const savedUrl=apiRes?.submissionUrl!==undefined?String(apiRes.submissionUrl||''):url;
 const savedNotes=apiRes?.submissionNotes!==undefined?String(apiRes.submissionNotes||''):notes;
 targetTask.workLink=savedUrl;
 targetTask.submissionUrl=savedUrl;
 targetTask.submissionNotes=savedNotes;
 if(shouldMoveToInProgress&&targetTask.status!=='IN_PROGRESS'){
  targetTask.status='IN_PROGRESS';
  recordTaskAudit(targetTask,prevStatus,'IN_PROGRESS',savedNotes||(savedUrl?'Updated Work Link: '+savedUrl:'Resumed task'));
 }
 syncSingleTaskCache(targetTask);
 if(dlg)closeM();
 toast(shouldMoveToInProgress&&prevStatus==='NEEDS_CHANGES'?'Task resumed · link & note updated':'Work link & notes updated');
 view(false);
 return true;
}
async function confirmSubmitTask(id,directUrl,directNotes){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 const dlg=$('.ov .dlg');
 if(dlg){
  if(dlg._busy||dlg._submitted)return false;
  clearDlgErrs(dlg);
 }
 if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err','');
 if(!isTaskAssignee(t)){
  const msg='You can only submit tasks assigned to you.';
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 if(DONE4.includes(t.status)){
  const msg='This task is already completed or cancelled.';
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 const urlEl=dlg?$('#st-url'):null;
 const notesEl=dlg?$('#st-notes'):null;
 const rawUrl=directUrl!==undefined?String(directUrl||''):String(urlEl?.value||'');
 const url=rawUrl.trim();
 const notes=directNotes!==undefined?String(directNotes||''):String(notesEl?.value||'').trim();
 if(!url){
  const msg='Work Link is required.';
  if(dlg&&urlEl)setDlgErr(dlg,urlEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 if(!isValidWorkUrl(url)){
  const msg='Enter a valid http:// or https:// submission URL.';
  if(dlg&&urlEl)setDlgErr(dlg,urlEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
  toast(msg);
  return false;
 }
 const btn=dlg?$('#st-submit-btn'):null;
 if(dlg){dlg._busy=true;dlg._submitted=true}
 if(btn){btn.disabled=true;btn.textContent='Submitting…'}
 const targetId=Number(t._id||t.id);
 const canUseSubmitEndpoint=()=>{
  const br=String(S.backendRole||'').trim().toUpperCase();
  const jt=String(S.jobTitle||ME[S.role]?.[1]||'').trim().toLowerCase();
  if(!br)return S.role==='emp'||S.role==='cc';
  if(br==='CREATIVE'||br==='CONTENT_CREATOR'||br==='CREATOR')return true;
  return br==='EMPLOYEE'&&jt==='content creator';
 };
 const submitViaAttachAndStatus=async()=>{
  await apiCall(`/tasks/${encodeURIComponent(targetId)}/attach`,{
   method:'PATCH',
   body:{submissionUrl:url,submissionNotes:notes||null},
  });
  return apiCall(`/tasks/${encodeURIComponent(targetId)}/status`,{
   method:'PATCH',
   body:{status:'SUBMITTED'},
  });
 };
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   if(t.kind==='CREATION'&&canUseSubmitEndpoint()){
    try{
     apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/submit`,{
      method:'POST',
      body:{submissionUrl:url,submissionNotes:notes||null},
     });
    }catch(submitErr){
     if(Number(submitErr?.status)===403&&/only creative users or content creators/i.test(String(submitErr?.message||''))){
      apiRes=await submitViaAttachAndStatus();
     }else{
      throw submitErr;
     }
    }
   }else{
    apiRes=await submitViaAttachAndStatus();
   }
  }catch(err){
   if(dlg){dlg._busy=false;dlg._submitted=false}
   if(btn){btn.disabled=false;btn.textContent='Submit for review'}
   const msg=err?.message||'Could not submit task for review.';
   if(typeof showModalBannerError==='function')showModalBannerError('st-modal-err',msg);
   toast(msg);
   return false;
  }
 }
 const targetTask=findTaskById(targetId)||t;
 const prevStatus=targetTask.status;
 const savedUrl=String(apiRes?.submissionUrl||apiRes?.workLink||url).trim();
 const savedNotes=apiRes?.submissionNotes!==undefined?String(apiRes.submissionNotes||''):notes;
 targetTask.workLink=savedUrl;
 targetTask.submissionUrl=savedUrl;
 targetTask.submissionNotes=savedNotes;
 targetTask.status='SUBMITTED';
 targetTask.reviewFeedback='';
 recordTaskAudit(targetTask,prevStatus,'SUBMITTED',savedNotes||('Work Link: '+savedUrl));
 syncSingleTaskCache(targetTask);
 if(targetTask.kind==='CREATION'){
  const rv=findPairedReviewTask(targetTask);
  if(rv){
   const rvPrev=rv.status;
   rv.status='IN_REVIEW';
   rv.receivedAt=now();
   rv.eff=shiftDays(TODAY,1);
   if(!rv.workLink)rv.workLink=savedUrl;
   if(!rv.submissionUrl)rv.submissionUrl=savedUrl;
   recordTaskAudit(rv,rvPrev,'IN_REVIEW','Triggered by task submission for review');
   syncSingleTaskCache(rv);
  }
  const linkedIt=typeof findItemForTask==='function'?findItemForTask(targetTask):null;
  if(linkedIt){
   const [it,plObj]=linkedIt;
   if(it.stage==='CHANGES_REQUESTED'){snapV(it);it.v=(it.v||1)+1}
   it.stage='IN_REVIEW';
   it.link=savedUrl;it.materialUrl=savedUrl;
   logH(it,'Submitted v'+(it.v||1)+' for internal review',savedNotes||'');
   note('“'+it.title+'” submitted for internal review',plObj.brand,true,['am','admin']);
  }
 }
 if(dlg)closeM();
 toast('Task submitted for review');
 view(false);
 return true;
}
async function submitTaskReviewDecision(id,decision,notes=''){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 if(S.role!=='am'&&S.role!=='admin'){
  toast('Only admins and account managers can review tasks.');
  return false;
 }
 if(!canReviewTask(t)){
  toast('This task is not ready for review.');
  return false;
 }
 const cleanDecision=decision==='COMPLETED'?'COMPLETED':'NEEDS_CHANGES';
 const cleanNotes=String(notes||'').trim();
 if(cleanDecision==='NEEDS_CHANGES'&&!cleanNotes){
  toast('Please describe the requested changes.');
  return false;
 }
 const targetId=Number(t._id||t.id);
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  if(t._reviewBusy)return false;
  t._reviewBusy=true;
  const restoreBtn=setBtnBusy(resolveActionBtn(),cleanDecision==='COMPLETED'?'Approving…':'Updating…');
  try{
   if(t.kind==='REVIEW'||t.kind==='CREATION'){
    apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/review`,{
     method:'PATCH',
     body:{decision:cleanDecision,notes:cleanNotes||null},
    });
   }else{
    apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/status`,{
     method:'PATCH',
     body:{status:cleanDecision},
    });
   }
  }catch(err){
   t._reviewBusy=false;
   restoreBtn();
   const msg=err?.message||'Could not submit review decision.';
   if(typeof showModalBannerError==='function')showModalBannerError('rc-modal-err',msg);
   toast(msg);
   return false;
  }
  t._reviewBusy=false;
 }
 const doneStamp=now();
 const isApproved=cleanDecision==='COMPLETED';
 if(t.kind==='REVIEW'||t.kind==='CREATION'){
  const creationTask=(apiRes?.creationTask?.id&&findTaskById(apiRes.creationTask.id))||findPairedCreationTask(t);
  const reviewTask=(apiRes?.reviewTask?.id&&findTaskById(apiRes.reviewTask.id))||findPairedReviewTask(t);
  if(creationTask){
   const cPrev=creationTask.status;
   creationTask.status=cleanDecision;
   creationTask.completedAt=isApproved?(apiRes?.creationTask?.completedAt?String(apiRes.creationTask.completedAt).slice(0,16).replace('T',' '):doneStamp):null;
   if(!isApproved&&cleanNotes)creationTask.reviewFeedback=cleanNotes;
   recordTaskAudit(creationTask,cPrev,cleanDecision,cleanNotes||(isApproved?'Approved by Account Manager':'Changes requested by Account Manager'));
   syncSingleTaskCache(creationTask);
  }
  if(reviewTask){
   const rPrev=reviewTask.status;
   reviewTask.status=cleanDecision;
   reviewTask.completedAt=isApproved?(apiRes?.reviewTask?.completedAt?String(apiRes.reviewTask.completedAt).slice(0,16).replace('T',' '):doneStamp):null;
   if(!isApproved&&cleanNotes)reviewTask.desc=cleanNotes;
   recordTaskAudit(reviewTask,rPrev,cleanDecision,cleanNotes||(isApproved?'Approved by Account Manager':'Changes requested by Account Manager'));
   syncSingleTaskCache(reviewTask);
  }
  const linkedIt=typeof findItemForTask==='function'?findItemForTask(creationTask||reviewTask||t):null;
  if(linkedIt){
   const [it,plObj]=linkedIt;
   const from=it.stage;
   if(isApproved){
    it.stage='CLIENT_REVIEW';
    it.clientReviewStatus='PENDING_CLIENT_REVIEW';
    const subUrl=creationTask?.workLink||creationTask?.submissionUrl||'';
    if(subUrl){it.link=subUrl;it.materialUrl=subUrl}
    if(!it.notes&&creationTask?.submissionNotes)it.notes=creationTask.submissionNotes;
    logH(it,STG[from]+' → '+STG.CLIENT_REVIEW,cleanNotes||'Approved in internal review');
    note('“'+it.title+'” approved for client review',plObj.brand,false,['client','cc','emp','admin']);
   }else{
    it.stage='CHANGES_REQUESTED';
    it.clientReviewStatus='CHANGES_REQUESTED';
    if(cleanNotes){
     it.comments.push({at:now(),by:ME[S.role][0],role:ROLES[S.role],v:it.v||1,t:cleanNotes});
    }
    logH(it,STG[from]+' → '+STG.CHANGES_REQUESTED,cleanNotes||'');
    note('“'+it.title+'” returned with requested changes',plObj.brand,true,['cc','emp','am','admin'],{k:'tasks'});
   }
  }
  if(typeof PLAT_UI!=='undefined'&&PLAT_UI.itemsByPlanId&&(creationTask?.contentItemId||t.contentItemId)){
   const cid=Number(creationTask?.contentItemId||t.contentItemId);
   Object.values(PLAT_UI.itemsByPlanId).forEach(arr=>{
    const hit=(arr||[]).find(x=>Number(x.id)===cid);
    if(hit)hit.clientReviewStatus=isApproved?'PENDING_CLIENT_REVIEW':'CHANGES_REQUESTED';
   });
  }
 }else{
  const prevStatus=t.status;
  t.status=cleanDecision;
  t.completedAt=isApproved?(apiRes?.completedAt?String(apiRes.completedAt).slice(0,16).replace('T',' '):doneStamp):null;
  if(!isApproved&&cleanNotes)t.reviewFeedback=cleanNotes;
  recordTaskAudit(t,prevStatus,cleanDecision,cleanNotes||(isApproved?'Approved by Account Manager':'Changes requested by Account Manager'));
  syncSingleTaskCache(t);
 }
 closeM();
 toast(isApproved?'Approved · Task completed':'Changes requested · Returned to assignee');
 view(false);
 return true;
}
function approveTaskReview(id){
 return submitTaskReviewDecision(id,'COMPLETED','');
}
function reviewChangesModal(id){
 const t=findTaskById(id);if(!t)return false;
 modal(`<div class="dlg" data-review-changes-id="${t.id}">
  <h2>Request changes on “${esc(t.title)}”</h2>
  <p class="mute" style="margin:0 0 12px">Describe what needs to be updated so the assignee can revise and resubmit.</p>
  <div id="rc-modal-err" class="note er" role="alert" style="display:none;margin-bottom:12px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1">
    <label for="rc-notes">Comments &amp; requested changes <em style="color:var(--et);font-style:normal">*</em></label>
    <textarea id="rc-notes" placeholder="Explain the requested changes…"></textarea>
   </div>
  </div>
  <div class="ft">
   <button class="btn" type="button" onclick="closeM()">Cancel</button>
   <button id="rc-submit-btn" class="btn dg" type="button" onclick="confirmReviewChanges(${t.id})">Request changes</button>
  </div>
 </div>`);
 return true;
}
async function confirmReviewChanges(id,directNotes){
 const dlg=$('.ov .dlg');
 if(dlg){
  if(dlg._busy)return false;
  clearDlgErrs(dlg);
 }
 if(typeof showModalBannerError==='function')showModalBannerError('rc-modal-err','');
 const notesEl=dlg?$('#rc-notes'):null;
 const notes=directNotes!==undefined?String(directNotes||''):String(notesEl?.value||'').trim();
 if(!notes){
  const msg='Please describe the requested changes.';
  if(dlg&&notesEl)setDlgErr(dlg,notesEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('rc-modal-err',msg);
  toast(msg);
  return false;
 }
 const btn=dlg?$('#rc-submit-btn'):null;
 if(dlg)dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Sending…'}
 const ok=await submitTaskReviewDecision(id,'NEEDS_CHANGES',notes);
 if(!ok){
  if(dlg)dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent='Request changes'}
 }
 return ok;
}
const tbtn=t=>tact(t).map(a=>`<button class="btn sm ${a[1]==='CANCELLED'||a[1]==='NEEDS_CHANGES'?'dg':a[1]==='SUBMITTED'||a[1]==='COMPLETED'?'p':''}" onclick="${a[1]==='SUBMITTED'?(t.kind==='CREATION'||t.kind==='DIRECT'?`submitTaskModal(${t.id})`:`tset(${t.id},'SUBMITTED')`):a[1]==='RESUME'?`resumeTaskModal(${t.id})`:a[1]==='COMPLETED'&&canReviewTask(t)?`approveTaskReview(${t.id})`:a[1]==='NEEDS_CHANGES'&&canReviewTask(t)?`reviewChangesModal(${t.id})`:`tset(${t.id},'${a[1]}')`}">${a[0]}</button>`).join('');
function getTaskFeedback(t){
 if(!t)return '';
 const direct=String(t.reviewFeedback||'').trim();
 if(direct)return direct;
 if(t.kind==='CREATION'&&t.status==='NEEDS_CHANGES'){
  const rv=findPairedReviewTask(t);
  const rvDesc=String(rv?.desc||rv?.description||'').trim();
  if(rvDesc)return rvDesc;
 }
 return t.status==='NEEDS_CHANGES'?String(t.desc||'').trim():'';
}
function getTaskWorkLink(t){
 if(!t)return '';
 const direct=t.workLink||t.submissionUrl||'';
 if(direct)return direct;
 if(t.kind==='REVIEW'){
  const cr=findPairedCreationTask(t);
  return cr?(cr.workLink||cr.submissionUrl||''):'';
 }
 return '';
}
function getTaskSubmissionNotes(t){
 if(!t)return '';
 const direct=String(t.submissionNotes||'').trim();
 if(direct)return direct;
 if(t.kind==='REVIEW'){
  const cr=findPairedCreationTask(t);
  return cr?String(cr.submissionNotes||'').trim():'';
 }
 return '';
}
async function openTaskWorkLink(url){
 const target=String(url||'').trim();
 if(!target)return false;
 let parsed;
 try{parsed=new URL(target,window.location.origin)}catch{return false}
 const isUploadedFile=parsed.origin===window.location.origin&&/^\/api(?:\/v1)?\/files\//.test(parsed.pathname);
 if(!isUploadedFile){window.open(target,'_blank','noopener,noreferrer');return true}
 const tab=window.open('about:blank','_blank');
 if(!tab){toast('Allow pop-ups to view this uploaded file.');return false}
 try{
  const response=await fetch(target,{headers:{Authorization:'Bearer '+getApiToken()}});
  if(!response.ok)throw new Error('Could not open the uploaded work file.');
  const blob=await response.blob();
  tab.location.href=URL.createObjectURL(blob);
  return true;
 }catch(err){
  tab.close();
  toast(err?.message||'Could not open the uploaded work file.');
  return false;
 }
}
window.openTaskWorkLink=openTaskWorkLink;
function completeTaskBtn(t){
 if(!t)return '';
 const wl=getTaskWorkLink(t);
 const su=wl&&safeUrl(wl);
 if(t.status==='COMPLETED'){
  return `<span class="pill ok" data-task-completed="${t.id}">Completed</span>`+(su?`<button class="btn sm" onclick="openTaskWorkLink('${esc(su)}')">View Work</button>`:'');
 }
 if(t.kind==='REVIEW'&&su){
  return `<button class="btn sm" onclick="openTaskWorkLink('${esc(su)}')">View Work</button>`;
 }
 if(t.kind!=='CREATION'&&t.kind!=='REVIEW'&&isTaskAssignee(t)&&!DONE4.includes(t.status)){
  return `<button class="btn sm p" data-complete-btn="${t.id}" onclick="openCompleteTaskModal(${t.id})">Complete Task</button>`;
 }
 return '';
}
const abtn=t=>(isTaskAssignee(t)&&t.kind!=='REVIEW'&&!DONE4.includes(t.status))?`<button class="btn sm" onclick="attachTaskModal(${t.id})" title="Attach a link to a file stored outside the system">📎 Attach link</button>`:'';
function openCompleteTaskModal(id){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 if(!isTaskAssignee(t)){toast('You can only complete tasks assigned to you.');return false}
 if(DONE4.includes(t.status)){toast('This task is already completed or cancelled.');return false}
 const curUrl=t.workLink||t.submissionUrl||'';
 modal(`<div class="dlg" data-complete-task-id="${t.id}">
  <h2>Complete Task</h2>
  <p class="mute" style="margin:0 0 12px">Add your Work Link and submit to complete “${esc(t.title)}”.</p>
  <div id="ct-modal-err" class="note er" role="alert" style="display:none;margin-bottom:12px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1">
    <label for="ct-work-link">Work Link <em style="color:var(--et);font-style:normal">*</em></label>
    <input id="ct-work-link" type="url" data-task-id="${t.id}" value="${esc(curUrl)}" placeholder="https://drive.google.com/…">
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label for="ct-work-notes">Notes (optional)</label>
    <textarea id="ct-work-notes" data-task-id="${t.id}" placeholder="Any notes about the completed work…">${esc(t.submissionNotes||'')}</textarea>
   </div>
  </div>
  <div class="ft">
   <button class="btn" type="button" onclick="closeM()">Cancel</button>
   <button id="ct-submit-btn" class="btn p" type="button" onclick="confirmCompleteTask(${t.id})">Submit Work</button>
  </div>
 </div>`);
 return true;
}
const completeTaskModal=openCompleteTaskModal;
async function confirmCompleteTask(id,directWorkLink,directNotes){
 const t=findTaskById(id);
 if(!t){toast('Task not found.');return false}
 const dlg=$('.ov .dlg');
 if(dlg){
  if(dlg._busy)return false;
  clearDlgErrs(dlg);
 }
 if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err','');
 if(!isTaskAssignee(t)){
  const msg='You can only complete tasks assigned to you.';
  if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err',msg);
  toast(msg);
  return false;
 }
 if(DONE4.includes(t.status)){
  const msg='This task is already completed or cancelled.';
  if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err',msg);
  toast(msg);
  return false;
 }
 const urlEl=dlg?$('#ct-work-link'):null;
 const notesEl=dlg?$('#ct-work-notes'):null;
 const rawUrl=directWorkLink!==undefined?String(directWorkLink||''):String(urlEl?.value||'');
 const url=rawUrl.trim();
 const notes=directNotes!==undefined?String(directNotes||''):String(notesEl?.value||'').trim();
 if(!url){
  const msg='Work Link is required.';
  if(dlg&&urlEl)setDlgErr(dlg,urlEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err',msg);
  toast(msg);
  return false;
 }
 if(!isValidWorkUrl(url)){
  const msg='Please enter a valid URL starting with http:// or https://.';
  if(dlg&&urlEl)setDlgErr(dlg,urlEl,msg);
  if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err',msg);
  toast(msg);
  return false;
 }
 const btn=dlg?$('#ct-submit-btn'):null;
 if(dlg)dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Submitting…'}
 const targetId=Number(t._id||t.id);
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}/complete`,{
    method:'POST',
    body:{
     workLink:url,
     submissionUrl:url,
     submissionNotes:notes||null,
    },
   });
  }catch(err){
   if(dlg)dlg._busy=false;
   if(btn){btn.disabled=false;btn.textContent='Submit Work'}
   const status=Number(err?.status||0);
   const msg=status===403
    ?(err?.message||'You do not have permission to complete this task.')
    :status===404
     ?(err?.message||'Task not found.')
     :status===400
      ?(err?.message||'Invalid work link or task state.')
      :(err?.message||'Could not complete task. Please try again.');
   if(typeof showModalBannerError==='function')showModalBannerError('ct-modal-err',msg);
   toast(msg);
   return false;
  }
 }
 const targetTask=findTaskById(targetId);
 if(!targetTask)return false;
 const prevStatus=targetTask.status;
 const savedUrl=String(apiRes?.workLink||apiRes?.submissionUrl||url).trim();
 const savedNotes=apiRes?.submissionNotes!==undefined?String(apiRes.submissionNotes||''):notes;
 targetTask.status='COMPLETED';
 targetTask.workLink=savedUrl;
 targetTask.submissionUrl=savedUrl;
 targetTask.submissionNotes=savedNotes;
 targetTask.completedAt=apiRes?.completedAt?String(apiRes.completedAt).slice(0,16).replace('T',' '):now();
 recordTaskAudit(targetTask,prevStatus,'COMPLETED',savedNotes||('Work Link: '+savedUrl));
 syncSingleTaskCache(targetTask);
 if(dlg)closeM();
 toast('Task completed');
 view(false);
 return true;
}
function attachTaskModal(id){
 const t=findTaskById(id);if(!t)return;
 if(!isTaskAssignee(t))return toast('Only the assigned task owner can attach work links to this task.');
 modal(`<div class="dlg"><h2>Attach work files link</h2><p class="mute" style="margin:0 0 16px">Paste a link to a file hosted outside the system (Google Drive, Figma, Dropbox…) for “${esc(t.title)}”. Nothing gets uploaded — only the link is saved.</p>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1"><label>File link <em style="color:var(--et);font-style:normal">*</em></label><input id="at-url" type="url" value="${esc(t.submissionUrl||'')}" placeholder="https://drive.google.com/…"></div>
   <div class="fl" style="grid-column:1/-1"><label>Text &amp; Notes</label><textarea id="at-notes" placeholder="What is this file? Anything the reviewer should know…">${esc(t.submissionNotes||'')}</textarea></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="confirmAttachTask(${t.id})">Save link</button></div>
 </div>`);
}
async function confirmAttachTask(id){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const t=findTaskById(id);if(!t)return;
 if(!isTaskAssignee(t))return toast('Only the assigned task owner can attach work links to this task.');
 const url=($('#at-url')?.value||'').trim();
 const notes=($('#at-notes')?.value||'').trim();
 if(!url||!isValidWorkUrl(url))return toast('Enter a valid http:// or https:// link.');
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
 const targetId=Number(t._id||t.id);
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   await apiCall('/tasks/'+targetId+'/attach',{method:'PATCH',body:{submissionUrl:url,submissionNotes:notes||null}});
  }catch(err){
   dlg._submitted=false;
   restoreBtn();
   return toast(err?.message||'Could not save the link');
  }
 }
 t.workLink=url;
 t.submissionUrl=url;
 t.submissionNotes=notes;
 syncSingleTaskCache(t);
 closeM();
 toast('Link saved to the task');
 view(false);
}
const ctxL=t=>(t.kind==='DIRECT'||!(t.ctx&&t.ctx.length))?'':([t.brand,...t.ctx,t.title].filter(Boolean).join(' > '));
function ctxPathHtml(t,inDet=false){
 if(!t||t.kind==='DIRECT'||!(t.ctx&&t.ctx.length))return '<span class="mute">—</span>';
 const canBrands=isAllowedPage(S.role,'brands');
 const [plat,planName,campName,itemName]=t.ctx;
 const foundPlan=PLANS.find(p=>p.brand===t.brand&&(p.title===planName||p.items.some(it=>it.title===itemName)))||PLANS.find(p=>p.brand===t.brand);
 const campIdx=foundPlan&&campName?foundPlan.campaigns.findIndex(c=>c.name===campName):-1;
 const foundItem=foundPlan&&itemName?foundPlan.items.find(it=>it.title===itemName):null;
 const encB=encodeURIComponent(t.brand||'');
 const seg=(lbl,js)=>!lbl?'':js?`<a class="lk" onclick="${js}">${esc(lbl)}</a>`:`<span>${esc(lbl)}</span>`;
 const parts=[
  seg(t.brand,canBrands?`S.det=null;S.page='brands';S.brand=decodeURIComponent('${encB}');S.sub=null;render(false)`:''),
  seg(plat,canBrands?`S.det=null;S.page='brands';S.brand=decodeURIComponent('${encB}');S.sub='platforms';render(false)`:''),
  seg(planName,canBrands&&foundPlan?`openD({t:'plan',id:${foundPlan.id}})`:''),
  seg(campName&&campName!=='—'?campName:'',canBrands&&foundPlan&&campIdx>=0?`openD({t:'camp',p:${foundPlan.id},n:${campIdx}})`:''),
  seg(itemName,foundItem?`openD({t:'item',id:${foundItem.id}})`:''),
  inDet?`<b>${esc(t.title)}</b>`:seg(t.title,`tdet(${t.id})`)
 ].filter(Boolean);
 return `<span class="ctx-path" style="font-size:12px">${parts.join(' <span class="mute">&gt;</span> ')}</span>`;
}
function taskReqAction(t){
 const w=t?.after&&TK.find(x=>x.id===t.after);
 if(w&&!DONE4.includes(w.status)&&t.status==='TODO'&&t.kind==='REVIEW')return 'Waiting for “'+w.title+'” to be submitted';
 if(t.status==='TODO')return t.kind==='REVIEW'?'Wait for submission, then review':'Start working on this task';
 if(t.status==='IN_PROGRESS')return t.kind==='CREATION'?'Submit deliverable link for review':'Complete this task when finished';
 if(t.status==='SUBMITTED')return 'Submitted — waiting for reviewer decision';
 if(t.status==='IN_REVIEW')return 'Review the deliverable and Approve or Request changes';
 if(t.status==='NEEDS_CHANGES')return 'Resume work and address the requested changes';
 if(t.status==='COMPLETED')return 'Completed — no further action required';
 if(t.status==='CANCELLED')return 'Cancelled — no further action required';
 return '—';
}
let tdet=function(id){const t=findTaskById(id),w=t?.after&&findTaskById(t.after);if(!t)return;
 const wl=getTaskWorkLink(t);
 const su=wl&&safeUrl(wl);
 const fb=getTaskFeedback(t);
 const sn=getTaskSubmissionNotes(t);
 const needsChangesBanner=t.status==='NEEDS_CHANGES'?`<div class="note er" role="alert" style="margin:10px 0 12px"><b>!</b><span><b>Changes Requested — Action required:</b> ${fb?esc(fb):'Update your Work Link and message, then resubmit for review.'}</span></div>`:'';
 modal(`<div class="dlg"><h2>${esc(t.title)}</h2><div style="margin:8px 0">${pill(t.status)} ${pill(t.priority)} <span class="tag">${esc(TY[t.kind]||t.kind)}</span></div>${needsChangesBanner}<dl class="kv"><dt>Context</dt><dd>${ctxPathHtml(t,true)}</dd><dt>Required action</dt><dd><b>${esc(taskReqAction(t))}</b></dd><dt>Description</dt><dd>${esc(t.desc)||'—'}</dd><dt>Assigned to</dt><dd>${esc(t.assignee)}</dd><dt>Created by</dt><dd>${esc(t.by)}</dd><dt>Planned deadline</dt><dd>${esc(t.planned)}</dd><dt>Effective deadline</dt><dd>${dl(t)}</dd><dt>Waiting on</dt><dd>${w?esc(w.title)+' · '+esc(lab(w.status)):'Nothing'}</dd>${fb?`<dt>Requested changes</dt><dd style="color:var(--et);font-weight:600">${esc(fb)}</dd>`:''}${su?`<dt>Work Link</dt><dd><button class="lk" type="button" style="border:0;background:none;padding:0;cursor:pointer" onclick="openTaskWorkLink('${esc(su)}')">${esc(wl)}</button>${sn?`<div class="mute" style="font-size:12px;margin-top:4px"><b>Message:</b> ${esc(sn)}</div>`:''}</dd>`:sn?`<dt>Message / Notes</dt><dd>${esc(sn)}</dd>`:''}</dl><div class="ft"><button class="btn" onclick="closeM()">Close</button>${abtn(t)}${tbtn(t)}${completeTaskBtn(t)}</div></div>`)};
function editTask(id){
 const t=findTaskById(id);if(!t)return;
 const brandMembers=(t.brand&&t.brand!=='—')?getBrandTeamMembers(t.brand):[];
 const staff=brandMembers.length
  ?brandMembers.map(m=>({id:m.id,fullName:m.fullName}))
  :[...new Set([...EMP,MEN.am,...D.users.rows.filter(u=>u.roleId!=='Client'&&u.isActive!==false).map(u=>u.fullName)])].map(name=>({id:API_CACHE.usersByName[name]||null,fullName:name}));
 modal(`<div class="dlg" data-edit-task-id="${t.id}"><h2>Edit / Re-assign task</h2><p class="mute" style="margin:0 0 16px">Update owner, priority, or deadline for this task.</p>
  <div id="et-modal-err" class="note er" role="alert" style="display:none;margin-bottom:12px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1"><label>Title *</label><input id="et-title" value="${esc(t.title)}"></div>
   <div class="fl"><label>Assigned to *</label><select id="et-assignee">${staff.map(u=>{const sel=(t.assignedTo&&u.id&&Number(t.assignedTo)===Number(u.id))||u.fullName===t.assignee;return `<option value="${esc(u.fullName)}" data-user-id="${u.id||''}" ${sel?'selected':''}>${esc(u.fullName)}</option>`}).join('')}</select></div>
   <div class="fl"><label>Priority</label><select id="et-priority">${['LOW','MEDIUM','HIGH','URGENT'].map(p=>`<option value="${p}" ${p===t.priority?'selected':''}>${p}</option>`).join('')}</select></div>
   <div class="fl"><label>Planned deadline *</label><input id="et-deadline" type="date" value="${esc(t.planned||'')}"></div>
   <div class="fl" style="grid-column:1/-1"><label>Description</label><textarea id="et-desc">${esc(t.desc||'')}</textarea></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveEditTask(${t.id})">Save changes</button></div>
 </div>`);
}
async function assignTask(id,newAssigneeIdOrName){
 const t=findTaskById(id);
 if(!t)return false;
 const targetId=Number(t._id||t.id);
 let resolvedId=null;
 let resolvedName='';
 const numVal=Number(newAssigneeIdOrName);
 if(Number.isSafeInteger(numVal)&&numVal>0){
  resolvedId=numVal;
  resolvedName=API_CACHE.usersById?.[numVal]||API_CACHE.usersByIdObj?.[numVal]?.fullName||('User #'+numVal);
 }else{
  resolvedName=String(newAssigneeIdOrName||'').trim();
  resolvedId=Number(API_CACHE.usersByName?.[resolvedName]||0)||null;
 }
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const body={};
  if(resolvedId)body.assignedTo=resolvedId;
  try{
   apiRes=await apiCall(`/tasks/${encodeURIComponent(targetId)}`,{method:'PATCH',body});
  }catch(err){
   toast(err?.message||'Could not assign task');
   return false;
  }
 }
 const targetTask=findTaskById(targetId);
 if(!targetTask)return false;
 const finalId=Number(apiRes?.assignedTo||apiRes?.assignee?.id||resolvedId||0)||null;
 const finalName=apiRes?.assignee?.fullName||resolvedName||(finalId?API_CACHE.usersById?.[finalId]:'')||targetTask.assignee;
 targetTask.assignedTo=finalId;
 targetTask.assigneeId=finalId;
 targetTask.assignee=finalName;
 syncSingleTaskCache(targetTask);
 view(false);
 return true;
}
async function saveEditTask(id){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 clearDlgErrs(dlg);
 const t=findTaskById(id);if(!t)return;
 const titleEl=$('#et-title'),dlEl=$('#et-deadline'),selEl=$('#et-assignee');
 const title=(titleEl?.value||'').trim();
 const assignee=selEl?.value||t.assignee;
 const selectedOpt=selEl?.selectedOptions?.[0];
 const optUid=Number(selectedOpt?.getAttribute('data-user-id')||0)||null;
 const assigneeId=optUid||Number(API_CACHE.usersByName[assignee]||0)||null;
 const priority=$('#et-priority')?.value||t.priority;
 const planned=(dlEl?.value||'').trim();
 const desc=($('#et-desc')?.value||'').trim();
 let bad=false;
 if(!title){setDlgErr(dlg,titleEl,'Title is required.');bad=true}
 if(!planned){setDlgErr(dlg,dlEl,'Planned deadline is required.');bad=true}
 if(bad)return;
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
 const targetId=Number(t._id||t.id);
 let apiRes=null;
 if(targetId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const body={title,priority,plannedDeadline:planned,description:desc||null};
  if(assigneeId)body.assignedTo=assigneeId;
  try{
   apiRes=await apiCall('/tasks/'+targetId,{method:'PATCH',body});
  }catch(err){
   dlg._submitted=false;
   restoreBtn();
   if(typeof showModalBannerError==='function')showModalBannerError('et-modal-err',err?.message||'Could not update task');
   toast(err?.message||'Could not update task');
   return;
  }
 }
 const targetTask=findTaskById(targetId);
 if(!targetTask)return;
 const finalUid=Number(apiRes?.assignedTo||apiRes?.assignee?.id||assigneeId||targetTask.assignedTo||0)||null;
 const finalName=apiRes?.assignee?.fullName||assignee;
 targetTask.title=title;
 targetTask.assignee=finalName;
 targetTask.assignedTo=finalUid;
 targetTask.assigneeId=finalUid;
 targetTask.priority=priority;
 targetTask.planned=planned;
 targetTask.eff=planned;
 targetTask.desc=desc;
 syncSingleTaskCache(targetTask);
 closeM();
 toast('Task updated');
 note('Task updated: “'+title+'” ('+priority+' · due '+planned+')',targetTask.brand,true,[rl(finalName),'am','admin'].filter(Boolean),{k:'tasks'});
 view(false);
}
const isDueSoon=t=>{if(DONE4.includes(t.status)||!t.eff||t.eff<TODAY)return false;const d0=new Date(TODAY+'T00:00:00Z'),d1=new Date(t.eff+'T00:00:00Z');const diff=(d1-d0)/86400000;return diff>=0&&diff<=3};
tasksPage=function(){const R=S.role,me=MEN[R],mgr=R==='admin'||R==='am',team=mgr&&S.tw==='team',q=S.q.toLowerCase(),
 tp=S.tp||'all',tkf=S.tk||'all',tdf=S.td||'all',
 base=TK.filter(t=>team?(R==='admin'||isLiveApi()||t.by===me||isTaskAssignee(t)):isTaskAssignee(t)),n=f=>base.filter(f).length,
 matchDeadline=t=>{if(tdf==='all')return true;if(tdf==='overdue')return isOd(t);if(tdf==='due_soon')return isDueSoon(t);if(tdf==='upcoming')return !DONE4.includes(t.status)&&t.eff>=TODAY;return true},
 L=base.filter(t=>(S.ts==='all'||t.status===S.ts)&&(tp==='all'||t.priority===tp)&&(tkf==='all'||t.kind===tkf)&&matchDeadline(t)&&[t.title,t.brand,t.assignee,...(t.ctx||[])].join(' ').toLowerCase().includes(q)),
 st=[['Total tasks',base.length],['Overdue',n(isOd),1],['Due soon',n(isDueSoon)],['In progress',n(t=>t.status==='IN_PROGRESS')],['Completed',n(t=>t.status==='COMPLETED')]],
 sg2=(k,_v,l)=>`<div class="seg" role="group" style="margin:0">${l.map(x=>`<button class="${S[k]===x[0]?'on':''}" aria-pressed="${S[k]===x[0]}" onclick="S.${k}='${x[0]}';view(false)">${x[1]}</button>`).join('')}</div>`;
 const hlStyle=()=>'';
 const hlAttr=t=>{const od=isOd(t),nc=t.status==='NEEDS_CHANGES';return od?' data-highlight="overdue"':nc?' data-highlight="needs-changes"':''};
 const workLinkHtml=t=>{const wl=getTaskWorkLink(t);const su=wl&&safeUrl(wl);const sn=getTaskSubmissionNotes(t);return (su?`<div style="font-size:12px;margin-top:4px" data-work-link-for="${t.id}"><b>Work Link:</b> <button class="lk" type="button" style="border:0;background:none;padding:0;cursor:pointer" onclick="openTaskWorkLink('${esc(su)}')">${esc(wl)}</button></div>`:'')+(sn?`<div style="font-size:12px;margin-top:2px" class="mute" data-work-notes-for="${t.id}"><b>Message:</b> ${esc(sn)}</div>`:'')};
 const changesCalloutHtml=t=>{if(t.status!=='NEEDS_CHANGES')return '';const fb=getTaskFeedback(t);return `<div style="font-size:12px;color:var(--et);margin-top:6px;padding:6px 8px;border-radius:8px;background:var(--eb);border:1px solid var(--et)" data-changes-callout="${t.id}"><b>Changes Requested — Action required</b>${fb?`<div style="margin-top:2px">💬 ${esc(fb)}</div>`:'<div style="margin-top:2px">Update your Work Link and message, then resubmit for review.</div>'}</div>`};
 const row=t=>`<tr data-task-row="${t.id}" style="${hlStyle(t)}"${hlAttr(t)}><td><b>${esc(t.title)}</b>${isOd(t)?' <span class="pill er" style="font-size:10px">Overdue</span>':''}${changesCalloutHtml(t)}${workLinkHtml(t)}</td><td><span class="tag">${esc(TY[t.kind]||t.kind)}</span></td><td>${ctxPathHtml(t)}</td>${team?`<td>${esc(t.assignee)}</td>`:''}<td>${dl(t)}</td><td>${pill(t.priority)}</td><td>${pill(t.status)}</td><td><div class="ra">${abtn(t)}${tbtn(t)}<button class="btn sm t" onclick="tdet(${t.id})">Details</button>${mgr&&!DONE4.includes(t.status)?`<button class="btn sm" onclick="editTask(${t.id})">Edit</button>`:''}${completeTaskBtn(t)}</div></td></tr>`,
 card=t=>`<div class="card tc" data-task-card="${t.id}" style="${hlStyle(t)}"${hlAttr(t)}><div style="display:flex;justify-content:space-between;gap:8px"><span class="tag lc">${esc(TY[t.kind]||t.kind)}</span><div style="display:flex;gap:4px;flex-wrap:wrap">${isOd(t)?'<span class="pill er">Overdue</span>':''}${pill(t.status)}</div></div><b style="font-size:16px">${esc(t.title)}</b>${changesCalloutHtml(t)}<div>${ctxPathHtml(t)}</div>${workLinkHtml(t)}<div style="display:flex;justify-content:space-between;align-items:end;gap:8px"><div>${dl(t)}<div class="mute" style="font-size:12px">${esc(t.assignee)}</div></div>${pill(t.priority)}</div><div class="dash" style="margin:2px 0"></div><div class="ra" style="justify-content:flex-start;flex-wrap:wrap">${abtn(t)}${tbtn(t)}<button class="btn sm t" onclick="tdet(${t.id})">Details</button>${mgr&&!DONE4.includes(t.status)?`<button class="btn sm" onclick="editTask(${t.id})">Edit</button>`:''}${completeTaskBtn(t)}</div></div>`;
 const errCard=S.taskErr?`<div class="note wn" role="alert" style="margin-bottom:16px;align-items:center;justify-content:space-between"><span><b>!</b> ${esc(S.taskErr)}</span><button class="btn sm p" onclick="S.taskErr='';view(false)">Retry</button></div>`:'';
 return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>${team?'Tasks':'My Work'}</h1><p>${team?'Who does what: assign, follow and re-assign your team’s work.':'What is required from me: only the tasks assigned to you.'}</p></div>${mgr&&team?`<button class="btn p" onclick="newTask()">+ Direct task</button>`:''}</div>
${errCard}<div class="tb2">${mgr?sg2('tw',0,[['mine','My Work'],['team','Tasks']]):''}${sg2('tv',0,[['rows','☰ Rows'],['cards','▦ Cards']])}<select aria-label="Status" onchange="S.ts=this.value;view(false)"><option value="all">All statuses</option>${['TODO','IN_PROGRESS','SUBMITTED','IN_REVIEW','NEEDS_CHANGES','COMPLETED','CANCELLED'].map(x=>`<option value="${x}" ${S.ts===x?'selected':''}>${lab(x)}</option>`).join('')}</select><select aria-label="Priority" onchange="S.tp=this.value;view(false)"><option value="all">All priorities</option>${['LOW','MEDIUM','HIGH','URGENT'].map(x=>`<option value="${x}" ${tp===x?'selected':''}>${lab(x)}</option>`).join('')}</select><select aria-label="Task type" onchange="S.tk=this.value;view(false)"><option value="all">All types</option>${Object.entries(TY).map(([k,v])=>`<option value="${k}" ${tkf===k?'selected':''}>${esc(v)}</option>`).join('')}</select><select aria-label="Deadline" onchange="S.td=this.value;view(false)"><option value="all" ${tdf==='all'?'selected':''}>All deadlines</option><option value="overdue" ${tdf==='overdue'?'selected':''}>Overdue</option><option value="due_soon" ${tdf==='due_soon'?'selected':''}>Due soon (≤3d)</option><option value="upcoming" ${tdf==='upcoming'?'selected':''}>Upcoming</option></select></div>
<div class="stats">${st.map(s=>`<div class="stat ${s[2]&&s[1]?'al':''}"><span class="mono mute">${s[0]}</span><b>${s[1]}</b></div>`).join('')}</div>`+
 (!L.length?`<div class="card empty"><span class="chip">${ic('check')}</span><h2>No tasks</h2><p class="mute">${team?'No tasks match your current filters.':'No tasks assigned to you right now.'}</p></div>`:S.tv==='cards'?`<div class="cards">${L.map(card).join('')}</div>`:`<div class="card" style="padding:20px 12px"><div class="tw"><table><thead><tr><th scope="col">Title</th><th scope="col">Type</th><th scope="col">Related content</th>${team?'<th scope="col">Assignee</th>':''}<th scope="col">Effective deadline</th><th scope="col">Priority</th><th scope="col">Status</th><th scope="col"></th></tr></thead><tbody>${L.map(row).join('')}</tbody></table></div></div>`)};
newTask=function(){const o=x=>x.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');modal(`<div class="dlg"><h2>New direct task</h2><p class="mute" style="margin:0 0 16px">Not linked to a content item. It starts as TODO and appears in the assignee’s My Work.</p><div class="pg"><div class="fl" style="grid-column:1/-1"><label>Title *</label><input id="dt1"></div><div class="fl" style="grid-column:1/-1"><label>Description</label><textarea id="dt2"></textarea></div><div class="fl"><label>Assigned to *</label><select id="dt3">${o(EMP)}</select></div><div class="fl"><label>Priority</label><select id="dt4">${o(['LOW','MEDIUM','HIGH','URGENT'])}</select></div><div class="fl"><label>Planned deadline *</label><input id="dt5" type="date"></div></div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="saveTask()">Create task</button></div></div>`)};
let saveTask=function(){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted||!document.getElementById('dt1'))return;clearDlgErrs(dlg);const g=i=>(document.getElementById('dt'+i)?.value||'').trim();const title=g(1),desc=g(2),assignee=g(3),priority=g(4),deadline=g(5);let bad=false;if(!title){setDlgErr(dlg,document.getElementById('dt1'),'Title is required.');bad=true}if(!deadline){setDlgErr(dlg,document.getElementById('dt5'),'Planned deadline is required.');bad=true}if(bad)return;
 dlg._submitted=true;TK.unshift(mk(++IDN,title,'DIRECT','TODO',priority,assignee,MEN[S.role],'—',[],deadline,deadline,desc));closeM();note('New task assigned to '+assignee+': “'+title+'” (due '+deadline+')','',true,[rl(assignee),'am','admin'].filter(Boolean),{k:'tasks'});toast('Task created · TODO');S.tw='team';view(false)};
PAGES.tasks=tasksPage;
/* teams */
const TX={};T.forEach((t,i)=>TX[t]={lead:['Elena Vance','Lina Aziz','Omar Haddad','Karim Fouad','Mona Saeed'][i],desc:['Plans brand strategy and long-term growth.','Produces video, motion and visual content.','Runs paid media and performance reporting.','Manages social channels and community.','Owns copy, tone of voice and editorial quality.'][i]});
const tinfo=n=>{const m=D.users.rows.filter(u=>u.teamId===n),b=D.brands.rows.filter(x=>x.teamId===n);return{m,b,o:TK.filter(t=>m.some(u=>u.fullName===t.assignee)&&!DONE4.includes(t.status)).length}};
function teamsPage(){const q=S.q.toLowerCase(),L=T.filter(t=>(t+TX[t].desc+TX[t].lead).toLowerCase().includes(q));
 return `<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>Teams</h1><p>Operational units: who leads them, who is in them, which brands they own and how loaded they are.</p></div>${S.role==='admin'?`<button class="btn p" onclick="teamNew()">+ New team</button>`:''}</div>
<div class="cards">${L.map(n=>{const i=tinfo(n),x=TX[n];return `<div class="card tc"><div style="display:flex;justify-content:space-between;gap:8px;align-items:start"><h2>${esc(n)}</h2><span class="pill ${i.o>2?'wn':'ok'}">${i.o} open tasks</span></div><span class="mute">${esc(x.desc)}</span><div class="mute" style="font-size:12px">Lead: <b style="color:var(--ink)">${esc(x.lead)}</b></div><div class="avs">${i.m.slice(0,5).map(u=>`<div class="av" title="${esc(u.fullName)}">${esc(ini2(u.fullName))}</div>`).join('')||'<span class="mute">No members</span>'}</div><div>${i.b.map(b=>`<span class="tag">${esc(b.name)}</span>`).join('')||'<span class="mute">No brands</span>'}</div><div class="dash" style="margin:2px 0"></div><div style="display:flex;justify-content:space-between;align-items:center"><span class="mute">${i.m.length} members · ${i.b.length} brands</span><button class="btn sm t" onclick="teamView(decodeURIComponent('${encodeURIComponent(n)}'))">Details</button></div></div>`}).join('')}</div>`}
let teamView=function(n){const i=tinfo(n),x=TX[n];const perfHtml=typeof calcMemberPerf==='function'&&i.m.length?`<div style="margin-top:14px"><b style="font-size:13px;display:block;margin-bottom:6px">Team member performance</b><div class="tw"><table><thead><tr><th scope="col">Member</th><th scope="col">Open</th><th scope="col">Done</th><th scope="col">Delays</th><th scope="col">On-time %</th></tr></thead><tbody>${i.m.map(u=>{const pf=calcMemberPerf(u.fullName);return `<tr><td><b>${esc(u.fullName)}</b> <span class="mute">· ${esc(u.jobTitleId)}</span></td><td>${pf.open}</td><td>${pf.done}</td><td>${pf.delays}</td><td><b>${pf.onTime===null?'—':pf.onTime+'%'}</b></td></tr>`}).join('')}</tbody></table></div></div>`:'';modal(`<div class="dlg"><h2>${esc(n)}</h2><p class="mute" style="margin:4px 0 12px">${esc(x.desc)}</p><dl class="kv"><dt>Team lead</dt><dd>${esc(x.lead)}</dd><dt>Members (${i.m.length})</dt><dd>${i.m.map(u=>`${esc(u.fullName)} <span class="mute">· ${esc(u.jobTitleId)}</span>`).join('<br>')||'—'}</dd><dt>Brands (${i.b.length})</dt><dd>${i.b.map(b=>esc(b.name)+' '+pill(b.status)).join('<br>')||'—'}</dd><dt>Open tasks</dt><dd>${TK.filter(t=>i.m.some(u=>u.fullName===t.assignee)&&!DONE4.includes(t.status)).map(t=>esc(t.title)+' '+pill(t.status)).join('<br>')||'None'}</dd></dl>${perfHtml}<div class="ft">${isAllowedPage(S.role,'reports')?`<button class="btn" onclick="closeM();S.repTeam=decodeURIComponent('${encodeURIComponent(n)}');go('reports')">Team performance →</button>`:''}<button class="btn p" onclick="closeM()">Close</button></div></div>`)};
function teamNew(){const U=D.users.rows.filter(u=>u.roleId!=='Client'),ck=(c,a)=>`<div class="ck">${a.map(v=>`<label><input type="checkbox" data-${c}="${esc(v)}">${esc(v)}</label>`).join('')}</div>`;
 modal(`<div class="dlg"><h2>New team</h2><p class="mute" style="margin:0 0 16px">Name it, pick a lead, then add members and brands.</p><div class="fl"><label>Team name *</label><input id="tn1"></div><div class="fl"><label>Description</label><textarea id="tn2"></textarea></div><div class="fl"><label>Team lead</label><select id="tn3">${U.map(u=>`<option value="${esc(u.fullName)}">${esc(u.fullName)}</option>`).join('')}</select></div><div class="fl"><label>Members</label>${ck('tm',U.map(u=>u.fullName))}</div><div class="fl"><label>Brands</label>${ck('tb',D.brands.rows.map(b=>b.name))}</div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="teamSave()">Create team</button></div></div>`)}
let teamSave=function(){const dlg=$('.ov .dlg'),el1=document.getElementById('tn1');if(!dlg||!el1||dlg._submitted)return;const n=el1.value.trim();if(!n)return toast('Team name is required');if(T.includes(n))return toast('That team already exists');
 dlg._submitted=true;T.push(n);TX[n]={lead:document.getElementById('tn3').value,desc:document.getElementById('tn2').value.trim()||'—'};
 document.querySelectorAll('[data-tm]:checked').forEach(c=>{const u=D.users.rows.find(x=>x.fullName===c.dataset.tm);if(u)u.teamId=n});document.querySelectorAll('[data-tb]:checked').forEach(c=>{const b=D.brands.rows.find(x=>x.name===c.dataset.tb);if(b)b.teamId=n});
 closeM();toast('Team created');view(false)};
PAGES.teams=teamsPage;
/* notifications → go to where the work is */
const DEST={strategy:'Content Strategy',content:'Platforms',brief:'Brand Brief',tasks:'Tasks',onboarding:'Brand Brief',review:'Review',requests:'Requests'};
let goTo=function(l){const R=S.role,cl=R==='client',m={strategy:['strategy','strategy'],content:['strategy','platforms'],brief:['brief','brief'],onboarding:['onboarding','brief']}[l.k];let p='tasks',b=null,s=null;
 if(l.k==='review'||l.k==='requests'){p=isAllowedPage(R,l.k)?l.k:(R==='admin'?'workflow':'tasks')}
 else if(l.k!=='tasks'&&m){if(cl)p=m[0];else if(NAV[R].includes('brands')){p='brands';b=l.brand;s=m[1]}}
 const allowed=NAV[R]||NAV.admin;S.page=isAllowedPage(R,p)?p:allowed[0];S.brand=b;S.sub=s;S.q='';if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}S.open=false;S.err={};render()};
(function hydrateStoredNotifs(){
 const saved=loadStoredNotifs();
 saved.slice().reverse().forEach(n=>{
  if(n?.title&&!D.notifications.rows.some(x=>x.title===n.title)){
   D.notifications.rows.unshift(n);
  }
 });
})();
let nview=function(i){const r=D.notifications.rows[i];r.isRead=true;syncStoredNotifRead(r.title,false);goTo(r.link||{k:'tasks'})};
function markRead(i){
 const r=D.notifications.rows[i];
 if(!r||r.isRead)return;
 r.isRead=true;
 syncStoredNotifRead(r.title,false);
 if(r._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  apiCall('/notifications/'+r._id+'/read',{method:'PATCH'}).catch(()=>{});
 }
 render(false);
}
function markAllRead(){
 D.notifications.rows.forEach(r=>{r.isRead=true});
 syncStoredNotifRead('',true);
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  apiCall('/notifications/read-all',{method:'PATCH'}).catch(()=>{});
 }
 toast('All notifications marked as read');
 render(false);
}
function notifPage(){const R=S.role,q=S.q.toLowerCase();let L=D.notifications.rows.map((r,i)=>({r,i})).filter(({r})=>isNotifVisible(r)).filter(({r})=>((r.title||'')+' '+(r.message||'')).toLowerCase().includes(q)&&(S.nf!=='unread'||!r.isRead));
 return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Notifications</h1><p>Press View to jump to the screen where you handle it. <span class="tag" style="margin-left:6px">Channel: In-app notifications</span> <span class="tag lc" style="margin-left:4px">Auto-refreshes every 30s</span></p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode?`<button class="btn" onclick="refreshNotifications().then(()=>toast('Notifications refreshed'))">Refresh</button>`:''}<button class="btn" onclick="markAllRead()">Mark all as read</button></div></div><div class="seg" role="group" aria-label="Filter notifications" style="width:max-content;margin:0 0 16px">${['all','unread'].map(x=>`<button class="${S.nf===x?'on':''}" aria-pressed="${S.nf===x}" onclick="S.nf='${x}';view(false)">${x==='all'?'All':'Unread'}</button>`).join('')}</div>`+
 (L.length?`<div class="card" style="padding:8px 20px">${L.map(({r,i})=>`<div style="display:flex;gap:14px;align-items:center;justify-content:space-between;padding:14px 0;border-top:1px solid var(--line);flex-wrap:wrap"><div style="min-width:220px;flex:1"><div style="font-weight:${r.isRead?500:700}">${esc(r.title)}</div>${r.message&&r.message!==r.title?`<div style="font-size:13px;margin-top:2px">${esc(r.message)}</div>`:''}<div class="mute" style="font-size:12px;margin-top:2px">${esc(r.createdAt)} · opens ${esc(DEST[(r.link||{k:'tasks'}).k]||'Tasks')}</div></div>${r.isRead?'<span class="pill">Read</span>':'<span class="pill in">Unread</span>'}${!r.isRead?`<button class="btn sm" onclick="markRead(${i})">Mark read</button>`:''}<button class="btn sm p" onclick="nview(${i})">View →</button></div>`).join('')}</div>`:`<div class="card empty"><span class="chip">${ic('bell')}</span><h2>All caught up</h2></div>`)}
PAGES.notifications=notifPage;
const _sgo=sgo;sgo=function(a){const n=D.notifications.rows.length;_sgo(a);const r=D.notifications.rows[0];if(D.notifications.rows.length>n){r.link={k:'strategy',brand:S.brand};saveStoredNotif(r);if(typeof updateNotifBadgeDom==='function')updateNotifBadgeDom()}};
const _obf=obFinish;obFinish=function(){_obf();D.notifications.rows[0].link={k:'onboarding',brand:curClientBrand()}};
/* dashboards for Content Creator, Creative and Client */
function roleDash(){const R=S.role,me=MEN[R],mine=TK.filter(t=>t.assignee===me),open=mine.filter(t=>!DONE4.includes(t.status)).sort((a,b)=>a.eff<b.eff?-1:1),od=open.filter(isOd).length,
 S4=(a)=>`<div class="stats">${a.map(s=>`<div class="stat ${s[2]?'al':''}"><span class="mono mute">${s[0]}</span><b>${s[1]}</b></div>`).join('')}</div>`,
 hd=(_t,p)=>`<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Dashboard</h1><p>${esc(p)}</p></div></div>`;
 if(R==='client'){const cb=curClientBrand(),s=sg(cb),un=D.notifications.rows.filter(r=>!r.isRead&&isNotifVisible(r)),SL={none:'Not started',uploaded:'Being prepared',am:'Being prepared',client:'Waiting for your decision',answered:'Your answer was sent',forwarded:s.out==='approved'?'Approved':'Revision in progress'}[s.st],p=Math.round(OB.done.length/7*100);
  return hd(0,cb+' at a glance.')+S4([['Onboarding',p+'%'],['Strategy',SL.split(' ')[0]],['Unread updates',un.length]])+`<div class="g2" style="grid-template-columns:1fr 1fr"><div class="card"><h2>Onboarding</h2><p class="mute">${OB.submitted?'Submitted. Your account manager is preparing the brief.':OB.done.length+' of 7 sections done.'}</p><div class="pbar" style="width:100%;margin:12px 0"><i style="width:${p}%"></i></div><button class="btn p" onclick="goTo({k:'onboarding'})">${OB.submitted?'View answers':'Continue onboarding'}</button></div><div class="card"><h2>Strategy</h2><p class="mute">${esc(SL)}</p><div class="dash"></div><button class="btn ${s.st==='client'?'p':''}" onclick="goTo({k:'strategy'})">${s.st==='client'?'Review & decide':'Open strategy'}</button></div></div>`}
 const extra=R==='cc'?`<div class="card"><h2>Strategy per brand</h2>${D.brands.rows.slice(0,3).map(b=>{const s=sg(b.name);return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--line)"><b>${esc(b.name)}</b><span class="pill ${s.st==='forwarded'&&s.out==='approved'?'ok':'wn'}">${s.st==='none'?'No strategy':s.st==='forwarded'&&s.out==='approved'?'Approved':'In flow'}</span><button class="btn sm t" onclick="goTo({k:'strategy',brand:decodeURIComponent('${encodeURIComponent(b.name)}')})">Open</button></div>`}).join('')}</div>`:`<div class="card"><h2>By status</h2>${['TODO','IN_PROGRESS','SUBMITTED','NEEDS_CHANGES','COMPLETED'].map(x=>{const c=mine.filter(t=>t.status===x).length;return `<div class="tb" style="grid-template-columns:130px 1fr 30px"><span>${lab(x)}</span><div class="bar"><i style="width:${mine.length?c/mine.length*100:0}%"></i></div><b>${c}</b></div>`}).join('')}</div>`;
 return hd(0,R==='cc'?'Your work, strategies and deadlines.':'Your tasks and deadlines.')+S4([['Open tasks',open.length],['Overdue',od,1],['Needs changes',mine.filter(t=>t.status==='NEEDS_CHANGES').length],['Completed',mine.filter(t=>t.status==='COMPLETED').length]])+`<div class="g2" style="grid-template-columns:1.3fr 1fr"><div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h2>Up next</h2><button class="btn sm t" onclick="go('tasks')">Open My Work</button></div>${open.slice(0,4).map(t=>`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;padding:12px 0;border-top:1px solid var(--line)"><div><b>${esc(t.title)}</b><div class="mute" style="font-size:12px">${dl(t)}</div></div>${pill(t.status)}<button class="btn sm" onclick="tdet(${t.id})">Details</button></div>`).join('')||'<p class="mute">Nothing pending.</p>'}</div>${extra}</div>`}
const _d=dashboard;PAGES.dashboard=()=>S.role==='admin'||S.role==='am'?_d():roleDash();

/* ===== v5: content items under their platform + detail pages ===== */
/* breadcrumb + compact back arrow (crumbs are clickable; Esc and the browser Back button also go back) */
function whr(){const p=N[S.page]?N[S.page][0]:'Back',x="S.det=null;view(false)";if(S.page==='brands'&&S.brand){const sb=S.sub?lab(S.sub):'';return{back:S.brand+(sb?' · '+sb:''),trail:[['Brands',"S.det=null;S.brand=null;S.sub=null;view(false)"],[S.brand,"S.det=null;S.sub=null;view(false)"]].concat(sb?[[sb,x]]:[])}}return{back:p,trail:[[p,x]]}}
const bk=(js,cur,back,trail)=>{const w=whr(),tr=trail||w.trail,bl=back||w.back,sep=' <span style="opacity:.4">/</span> ';return `<div style="display:flex;align-items:center;gap:12px;margin-bottom:22px;flex-wrap:wrap"><button onclick="${js}" title="Back to ${esc(bl)}" aria-label="Back to ${esc(bl)}" style="width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:#fff;cursor:pointer;font-size:18px;line-height:1;display:inline-flex;align-items:center;justify-content:center">←</button><nav aria-label="Breadcrumb" style="font-size:14px;display:flex;flex-wrap:wrap;align-items:center;gap:2px">${tr.map(x=>Array.isArray(x)?`<a class="lk" style="text-decoration:none;color:var(--mute,#6b6b76)" onclick="${x[1]}">${esc(x[0])}</a>`:`<span class="mute">${esc(x)}</span>`).join(sep)}${sep}<b>${esc(String(cur||'').replace(/<[^>]*>/g,''))}</b></nav></div>`};
D.platform.rows.push({brandId:'Lumen Skincare',platform:'TIKTOK',accountName:'@lumen.skin.tt',accountUrl:'tiktok.com/@lumen.skin.tt',isActive:true});
PLANS[0].platform='@lumen.skin';PLANS[0].items.forEach(i=>i.platform='@lumen.skin');
{const f=PLANS[0].items.pop();f.type='REEL';f.platform='@lumen.skin.tt';f.hook='Founder looks to camera: "Why I started Lumen"';f.duration='30s';PLANS.push({id:++IDN,brand:'Lumen Skincare',platform:'@lumen.skin.tt',title:'Nov · Lumen TikTok',month:'Nov 2026',campaigns:[],items:[f]})}
Object.assign(PLANS[0].items[0],{duration:'30s',hook:'Skin before/after in 3 seconds',script:'1. Bare-face close-up\n2. 3-step serum routine\n3. Glow result + product shot',audio:'Trending soft-pop track',cta:'Shop the Winter Glow set',hashtags:'#skincare #winterglow'});
S.det=null;
const kvh=o=>o.map(([a,b])=>`<dt>${a}</dt><dd>${b??'—'}</dd>`).join('');
const fItem=id=>{for(const p of PLANS){const x=p.items.find(i=>i.id===id);if(x)return[x,p]}};
const brItems=b=>PLANS.filter(p=>p.brand===b).flatMap(p=>p.items.map(i=>[i,p]));
let openD=function(o){S.det=o;S.err={};window.scrollTo(0,0);view(false)};
const itTable=l=>l.length?`<div class="tw"><table><thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Plan</th><th scope="col">Date</th><th scope="col">Stage</th></tr></thead><tbody>${l.map(([i,p])=>`<tr><td><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a></td><td><span class="tag">${esc(i.type)}</span></td><td>${esc(p.title)}</td><td><span class="mono">${esc(i.date||'—')}</span></td><td>${SP(i.stage||'DRAFT')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:8px 0 0">No content items yet.</p>';
const dp=(t,pl,kv,ex='',bt='')=>`${bk('S.det=null;view(false)',t)}<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>${t}</h1><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${pl}</div></div>${bt}</div>${kv===null?'':`<div class="card"><dl class="kv" style="margin:0">${kv}</dl></div>`}${ex}`;
/* detail pages */
function rowDet(k,i){const E=D[k],r=E.rows[i];if(!r)return null;const w=can(k),del=w&&!E.noDelete&&(k!=='users'||S.role==='admin'),ac=E.acts?E.acts(r):[];
 const ent=Object.entries(r).filter(([a])=>a!=='content'&&a!=='_id'&&a!=='sourceSnapshot'&&a!=='brandServerId'&&a!=='errorMessage').map(([a,v])=>[esc(hum(a)),a==='status'||a==='isActive'?pill(v):(a==='accountUrl'||a==='websiteUrl')&&safeUrl(v)?`<a class="lk" href="${esc(safeUrl(v))}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>`:Array.isArray(v)?esc(v.join(', ')):esc(v)]);
 const platPlans=k==='platform'?PLANS.filter(p=>p.brand===r.brandId&&p.platform===r.accountName):[];
 const platPlansCard=k==='platform'?`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">Content plans on this platform (${platPlans.length})</h2>${platPlans.length?`<div class="tw"><table><thead><tr><th scope="col">Plan</th><th scope="col">Month</th><th scope="col">Campaigns</th><th scope="col">Items</th><th scope="col">Status</th></tr></thead><tbody>${platPlans.map(p=>`<tr><td><a class="lk" onclick="openD({t:'plan',id:${p.id}})">${esc(p.title)}</a></td><td>${esc(p.month||'—')}</td><td>${p.campaigns.length}</td><td>${p.items.length}</td><td>${pill(p.status||'DRAFT')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No content plans for this platform account yet.</p>'}</div>`:'';
 const ex=(k==='briefs'?renderBriefContent(r):(r.content?`<div class="card" style="margin-top:16px"><div class="mono mute" style="margin-bottom:8px">content (JSON)</div><pre>${esc(JSON.stringify(r.content,null,2))}</pre></div>`:''))+platPlansCard+(k==='platform'?`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">Content items on this platform</h2>${itTable(brItems(r.brandId).filter(([x])=>x.platform===r.accountName))}</div>`:'');
 const bt=`<div style="display:flex;gap:8px;flex-wrap:wrap">${ac.map(a=>`<button class="btn" onclick="act('${k}',${i},'${a[1]}')">${esc(a[0])}</button>`).join('')}${w?`<button class="btn" onclick="act('${k}',${i},'edit')">Edit</button>`:''}${del?`<button class="btn dg" onclick="act('${k}',${i},'del')">Delete</button>`:''}</div>`;
 return dp(esc(r.name||r.title||r.fullName||r.accountName||r.fileName||r.key||r[E.cols[0][0]]),`<span class="tag lc">${esc(E.n)}</span>`+(r.status!==undefined?pill(r.status):''),kvh(ent),ex,bt)}
function campDet(pid,n){const p=PLANS.find(x=>x.id===pid),c=p&&p.campaigns[n];if(!c)return null;const tf=S.itf||'all',l=p.items.filter(i=>i.campaign===c.name&&(tf==='all'||i.type===tf)).map(i=>[i,p]);
 const cc=canManageItems();
 const dates=c.startDate||c.endDate?`${c.startDate||'—'} → ${c.endDate||'—'}`:'—';
 const typeBar=`<div class="seg" role="group" aria-label="Filter by type" style="width:max-content;margin:0 0 12px">${['all','POST','REEL','STORY'].map(x=>`<button class="${tf===x?'on':''}" onclick="S.itf='${x}';view(false)">${x==='all'?'All types':x}</button>`).join('')}</div>`;
 const acts=cc?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p" onclick="newItem(${p.id},decodeURIComponent('${encodeURIComponent(c.name)}'))">+ Content item</button><button class="btn" onclick="editCamp(${p.id},${n})">Edit campaign</button><button class="btn dg" onclick="delCamp(${p.id},${n})">Delete campaign</button></div>`:'';
 return dp(esc(c.name),'<span class="tag lc">Campaign</span>',kvh([['Dates',esc(dates)],['Objective',esc(c.objective)||'—'],['Brand',esc(p.brand)],['Content plan',esc(p.title)],['Content items',l.length]]),`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">Content items</h2>${typeBar}${itTable(l)}</div>`,acts)}
let taskDet=function(id){const t=findTaskById(id);if(!t)return null;const w=t.after&&findTaskById(t.after);
 const wl=getTaskWorkLink(t);
 const su=wl&&safeUrl(wl);
 const fb=getTaskFeedback(t);
 const sn=getTaskSubmissionNotes(t);
 const subLink=su?`<button class="lk" type="button" style="border:0;background:none;padding:0;cursor:pointer" onclick="openTaskWorkLink('${esc(su)}')">${esc(wl)}</button>`:'—';
 const rows=[['Context',ctxPathHtml(t,true)],['Required action',`<b>${esc(taskReqAction(t))}</b>`],['Description',esc(t.desc)||'—'],['Assigned to',esc(t.assignee)],['Created by',esc(t.by)],['Planned deadline',esc(t.planned)],['Effective deadline',dl(t)],['Waiting on',w?esc(w.title)+' · '+esc(lab(w.status)):'Nothing']];
 if(t.completedAt)rows.push(['Completed at',`<span class="mono">${esc(t.completedAt)}</span>`]);
 if(fb)rows.push(['Requested changes',`<span style="color:var(--et);font-weight:600">${esc(fb)}</span>`]);
 if(wl)rows.push(['Work Link',subLink]);
 if(sn)rows.push(['Message / Notes',esc(sn)]);
 const banner=t.status==='NEEDS_CHANGES'?`<div class="note er" role="alert" style="margin-bottom:16px"><b>!</b><span><b>Changes Requested — Action required:</b> ${fb?esc(fb):'Update your Work Link and message, then resubmit for review.'}</span></div>`:'';
 const revisionEditor=(isTaskAssignee(t)&&t.status==='NEEDS_CHANGES'&&t.kind!=='REVIEW')
  ?`<div class="card" data-task-revision-editor="${t.id}" style="margin-bottom:16px"><h2 style="margin-bottom:6px">Update your submission</h2><p class="mute" style="margin:0 0 12px">Edit your Work Link and Message / Notes below, then save or resubmit for review.</p><div id="td-edit-err" class="note er" role="alert" style="display:none;margin-bottom:12px"></div><div class="pg"><div class="fl" style="grid-column:1/-1"><label for="td-url">Work Link</label><input id="td-url" type="url" data-task-id="${t.id}" value="${esc(wl)}" placeholder="https://www.figma.com/… or https://drive.google.com/…"></div><div class="fl" style="grid-column:1/-1"><label for="td-notes">Message / Notes (optional)</label><textarea id="td-notes" data-task-id="${t.id}" placeholder="Add a message or explanation for the Account Manager…">${esc(sn)}</textarea></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button id="td-save-btn" class="btn" type="button" onclick="submitTaskDetailEdit(${t.id},false)">Save &amp; Resume</button><button id="td-submit-btn" class="btn p" type="button" onclick="submitTaskDetailEdit(${t.id},true)">Submit for review</button></div></div>`
  :'';
 return dp(esc(t.title),pill(t.status)+pill(t.priority)+`<span class="tag">${esc(TY[t.kind]||t.kind)}</span>`,kvh(rows),banner+revisionEditor+taskAuditHtml(t),`<div style="display:flex;gap:8px;flex-wrap:wrap">${tbtn(t)}${completeTaskBtn(t)}</div>`)};
function planDet(pid){
 const p=pl(pid);if(!p)return null;
 const cc=canManageItems(),tf=S.itf||'all';
 const moNum=planMonthNum(p),yrNum=planYear(p),moLbl=`${PLAN_MONTHS[moNum-1]||p.month||'—'} (${moNum})`;
 const typeBar=`<div class="seg" role="group" aria-label="Filter by type" style="width:max-content;margin:16px 0 0">${['all','POST','REEL','STORY'].map(x=>`<button class="${tf===x?'on':''}" onclick="S.itf='${x}';view(false)">${x==='all'?'All types':x}</button>`).join('')}</div>`;
 const campCards=p.campaigns.length?p.campaigns.map((c,ci)=>{
  const items=p.items.filter(i=>i.campaign===c.name&&(tf==='all'||i.type===tf)).map(i=>[i,p]);
  const dates=c.startDate||c.endDate?`${c.startDate||'—'} → ${c.endDate||'—'}`:'No dates set';
  return `<div class="card" style="margin-top:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px"><div><h2 style="margin:0"><a class="lk" onclick="openD({t:'camp',p:${p.id},n:${ci}})">${esc(c.name)}</a></h2><div class="mute mono" style="font-size:12px;margin-top:4px">Dates: ${esc(dates)}</div>${c.objective?`<p class="mute" style="margin:4px 0 0">Objective: ${esc(c.objective)}</p>`:''}</div><div style="display:flex;gap:8px;align-items:center"><span class="tag lc">${items.length} item${items.length===1?'':'s'}</span>${cc?`<button class="btn sm p" onclick="newItem(${p.id},decodeURIComponent('${encodeURIComponent(c.name)}'))">+ Item</button>`:''}</div></div>${itTable(items)}</div>`;
 }).join(''):`<div class="card empty" style="margin-top:16px"><span class="chip">${ic('cal')}</span><h2>No campaigns yet</h2><p class="mute">There are no campaigns in this monthly plan yet.</p></div>`;
 const unassigned=p.items.filter(i=>(!i.campaign||i.campaign==='—'||!p.campaigns.some(c=>c.name===i.campaign))&&(tf==='all'||i.type===tf)).map(i=>[i,p]);
 const unassignedCard=`<div class="card" style="margin-top:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px"><h2 style="margin:0">Unassigned to a campaign</h2><span class="tag">${unassigned.length} item${unassigned.length===1?'':'s'}</span></div>${itTable(unassigned)}</div>`;
 const acts= [
  ...allowedNextPlanStatuses(p.status,S.role).map(ns=>`<button class="btn ${ns==='APPROVED'?'p':ns==='NEEDS_CHANGES'?'dg':''}" onclick="transitionMonthlyPlanStatus(${Number(p.id)},'${ns}')">${esc(planStatusActionLabel(ns))}</button>`),
  ...(cc?[`<button class="btn" onclick="newCamp(${p.id})">+ Campaign</button>`,`<button class="btn p" onclick="newItem(${p.id})">+ Content item</button>`]:[]),
 ].join('');
 return dp(esc(p.title),`<span class="tag lc">${esc(moLbl)}</span><span class="tag">${esc(yrNum)}</span>`+pill(p.status||'DRAFT'),kvh([['Brand',esc(p.brand)],['Platform',esc(p.platform||'—')],['Month',esc(moLbl)],['Year',esc(yrNum)],['Status',pill(p.status||'DRAFT')],['Monthly goals',esc(p.monthlyGoals||'—')],['Notes',esc(p.notes||'—')],['Campaigns',p.campaigns.length],['Total items',p.items.length]]),typeBar+campCards+unassignedCard,acts?`<div style="display:flex;gap:8px;flex-wrap:wrap">${acts}</div>`:'');
}
function teamDet(n){const x=TX[n];if(!x)return null;const i=tinfo(n),ad=S.role==='admin',ix=T.indexOf(n),openT=TK.filter(t=>i.m.some(u=>u.fullName===t.assignee)&&!DONE4.includes(t.status)),
 L=(h,b,js)=>`<div class="card" style="margin-top:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px"><h2>${h}</h2>${ad&&js?`<button class="btn sm" onclick="${js}">Edit</button>`:''}</div>${b}</div>`,e0='<p class="mute" style="margin:0">Nothing here yet.</p>',
 row=(m,s,js)=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line)"><div>${m}<div class="mute" style="font-size:12px">${s}</div></div><button class="btn sm t" onclick="${js}">View</button></div>`,
 ui=nm=>D.users.rows.findIndex(u=>u.fullName===nm),bi=nm=>D.brands.rows.findIndex(b=>b.name===nm);
 return dp(esc(n),`<span class="pill ${i.o>2?'wn':'ok'}">${i.o} open tasks</span>`,null,
  L('About',`<dl class="kv" style="margin:0">${kvh([['Description',esc(x.desc)],['Team lead',esc(x.lead)],['Members',i.m.length],['Brands',i.b.length]])}</dl>`,`teamEditAbout(${ix})`)
  +L('Members ('+i.m.length+')',i.m.map(u=>row(esc(u.fullName)+(u.fullName===x.lead?' <span class="pill ok">Lead</span>':''),esc(u.jobTitleId||''),`act('users',${ui(u.fullName)},'view')`)).join('')||e0,`teamEditMem(${ix})`)
  +L('Brands ('+i.b.length+')',i.b.map(b=>row(esc(b.name)+' '+pill(b.status),esc(b.industry||''),`S.det=null;S.page='brands';act('brands',${bi(b.name)},'view')`)).join('')||e0,`teamEditBr(${ix})`)
  +L('Open tasks ('+openT.length+')',openT.map(t=>row(esc(t.title)+' '+pill(t.status),esc(t.assignee)+' · '+(dl(t)||'—'),`openD({t:'task',id:${t.id}})`)).join('')||e0),
  ad?`<div style="display:flex;gap:8px"><button class="btn" onclick="teamEdit(${ix})">Rename / edit all</button><button class="btn dg" onclick="teamDel(${ix})">Delete team</button></div>`:'')}
const detPage=()=>{
 const d=S.det;
 if(S.role==='client'){
  const cb=curClientBrand();
  if(d.t==='task'||d.t==='team'||d.t==='sub')return null;
  if(d.t==='item'){const f=fItem(d.id);if(!f||f[1].brand!==cb)return null}
  if(d.t==='plan'){const p=pl(d.id);if(!p||p.brand!==cb)return null}
  if(d.t==='camp'){const p=PLANS.find(x=>x.id===d.p);if(!p||p.brand!==cb)return null}
  if(d.t==='row'){const r=D[d.k]?.rows?.[d.i];if(!r)return null;const owner=r.brandId||r.name;if(owner&&owner!==cb)return null}
 }
 if((S.role==='emp'||S.role==='cc')&&d.t==='task'){
  const t=TK.find(x=>x.id===d.id);
  if(t&&!isTaskAssignee(t)){
   return `<div class="card empty" role="alert"><span class="chip">${ic('lock')}</span><h2>Access denied</h2><p class="mute">You do not have permission to view another user’s task.</p><button class="btn p" onclick="S.det=null;go('tasks')">Back to My Work</button></div>`;
  }
 }
 return d.t==='row'?rowDet(d.k,d.i):d.t==='item'?itemDet(d.id):d.t==='plan'?planDet(d.id):d.t==='camp'?campDet(d.p,d.n):d.t==='sub'?subHtml(d):d.t==='task'?taskDet(d.id):d.t==='mperf'?memberPerfDet(d.n):teamDet(d.n);
};
const _v=view,_go=go,_sr=setRole,_gt=goTo,_act=act,_ed=E_del,_sp=subPage;
view=function(sk=false){enforceRoleRoute();const v=$('#view');if(S.det&&v){let h=null;try{h=detPage()}catch{/* ignore */}if(h){v.innerHTML=h;return}S.det=null}_v(sk)};
go=p=>{S.det=null;_go(p)};setRole=r=>{S.det=null;_sr(r)};goTo=l=>{S.det=null;_gt(l)};
act=(k,i,a)=>{if(a==='view'&&k!=='brands'&&D[k].rows[i]){const r=D[k].rows[i];openD({t:'row',k,i});if(k==='briefs'&&r?._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){apiCall('/brand-briefs/'+r._id).then(fresh=>{const mapped=normalizeBriefRow(fresh,r.brandId);if(mapped){const merged=mergeBriefRow(r,mapped);Object.assign(r,merged);saveBriefToCache(r);if(S.det?.t==='row'&&S.det?.k==='briefs'&&S.det?.i===i)view(false)}}).catch(()=>{})}return}return _act(k,i,a)};
E_del=(k,i)=>{S.det=null;_ed(k,i)};
tdet=id=>openD({t:'task',id});teamView=n=>openD({t:'team',n});
subPage=b=>S.sub==='platforms'?bk("S.sub=null;S.q='';view(false)",'Social media platforms',b.name,[['Brands',"S.sub=null;S.q='';S.brand=null;view(false)"],[b.name,"S.sub=null;S.q='';view(false)"]])+platformsPage(b):_sp(b);

/* ===== v6: brand-scoped Social Media Platforms → Monthly Content Plans → Content Items ===== */
const FS={
 POST:[['caption','Caption','textarea']],
 REEL:[['caption','Caption','textarea']],
 STORY:[['caption','Caption','textarea']],
};
const CONTENT_TYPES=['POST','REEL','STORY'];
const PLATFORM_PRESETS=[
 {value:'INSTAGRAM',label:'Instagram'},
 {value:'FACEBOOK',label:'Facebook'},
 {value:'TIKTOK',label:'TikTok'},
 {value:'LINKEDIN',label:'LinkedIn'},
 {value:'YOUTUBE',label:'YouTube'},
 {value:'X',label:'X (Twitter)'},
 {value:'SNAPCHAT',label:'Snapchat'},
];
const PLAN_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PLAN_MONTHS_FULL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const PLAN_STATUSES=['DRAFT','IN_REVIEW','NEEDS_CHANGES','APPROVED'];

const PLAT_UI={
 brandId:null,
 brandName:'',
 accounts:[],
 accountsLoading:false,
 accountsLoaded:false,
 accountsError:'',
 selectedAccountId:null,
 plans:[],
 plansLoading:false,
 plansLoaded:false,
 plansError:'',
 itemsByPlanId:{},
 campaignsByPlanId:{},
 tasksByItemId:{},
 itemsLoading:false,
 _loadSeq:0,
 _planSeq:0,
};

function canAddPlatform(){return S.role==='admin'||S.role==='am'||S.role==='cc'}
function canManagePlatforms(){return S.role==='admin'||S.role==='am'}
function canManagePlans(){return S.role==='admin'||S.role==='am'||S.role==='cc'}
function canManageItems(){return S.role==='cc'}
function canAssignItems(){return S.role==='am'||S.role==='admin'}
function isLiveApi(){return Boolean(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode)}
function formatPlatformLabel(raw){
 const up=String(raw||'').trim().toUpperCase();
 const hit=PLATFORM_PRESETS.find(p=>p.value===up);
 if(hit)return hit.label;
 const s=String(raw||'').trim();
 return s?s.charAt(0).toUpperCase()+s.slice(1).toLowerCase():'Platform';
}
function isValidHttpUrl(val){
 const s=String(val||'').trim();
 if(!s)return true;
 if(!/^https?:\/\//i.test(s))return false;
 try{const u=new URL(s);return u.protocol==='http:'||u.protocol==='https:'}catch{return false}
}
function allowedNextPlanStatuses(curStatus,role){
 const st=String(curStatus||'DRAFT').toUpperCase();
 if(role==='cc')return (st==='DRAFT'||st==='NEEDS_CHANGES')?['IN_REVIEW']:[];
 if(role==='am')return st==='IN_REVIEW'?['APPROVED','NEEDS_CHANGES']:[];
 if(role==='admin'){
  if(st==='DRAFT'||st==='NEEDS_CHANGES')return ['IN_REVIEW'];
  if(st==='IN_REVIEW')return ['APPROVED','NEEDS_CHANGES'];
 }
 return [];
}
function planStatusActionLabel(nextStatus){
 if(nextStatus==='IN_REVIEW')return 'Submit to Review';
 if(nextStatus==='APPROVED')return 'Approve';
 if(nextStatus==='NEEDS_CHANGES')return 'Request Changes';
 return lab(nextStatus);
}
function ingestTeamsList(tList){
 if(!Array.isArray(tList))return;
 API_CACHE.teamMembersById=API_CACHE.teamMembersById||{};
 API_CACHE.teamMembersByName=API_CACHE.teamMembersByName||{};
 API_CACHE.usersByIdObj=API_CACHE.usersByIdObj||{};
 tList.forEach(tm=>{
  if(!tm||!tm.name)return;
  if(tm.id!=null)API_CACHE.teamsByName[tm.name]=Number(tm.id);
  const rawUsers=[];
  if(Array.isArray(tm.memberships)){
   tm.memberships.forEach(m=>{const u=m?.user||m;if(u)rawUsers.push(u)});
  }
  if(Array.isArray(tm.members)){
   tm.members.forEach(m=>{const u=m?.user||m;if(u)rawUsers.push(u)});
  }
  if(tm.teamLead&&tm.teamLead.id)rawUsers.push(tm.teamLead);
  const seen=new Set();
  const members=[];
  rawUsers.forEach(u=>{
   const uid=Number(u?.id||u?._id||0);
   const fullName=String(u?.fullName||u?.name||'').trim();
   if(!fullName)return;
   const roleName=String(u?.role?.name||u?.role||'').trim().toUpperCase();
   if(roleName==='CLIENT'||u?.isActive===false)return;
   const key=uid?`id:${uid}`:`name:${fullName.toLowerCase()}`;
   if(seen.has(key))return;
   seen.add(key);
   const norm={id:uid||null,fullName,email:u?.email||'',roleName,jobTitle:u?.jobTitle?.name||u?.jobTitle||''};
   members.push(norm);
   if(uid){
    API_CACHE.usersByName[fullName]=uid;
    API_CACHE.usersById[uid]=fullName;
    API_CACHE.usersByIdObj[uid]=norm;
   }
  });
  if(tm.id!=null)API_CACHE.teamMembersById[Number(tm.id)]=members;
  API_CACHE.teamMembersByName[tm.name]=members;
  if(TX[tm.name])TX[tm.name].members=members;
 });
}
function ingestTasksForAssignments(tkList,resetAll=false){
 if(!Array.isArray(tkList))return;
 if(resetAll){
  PLAT_UI.tasksByItemId={};
  API_CACHE.tasksById={};
 }else{
  PLAT_UI.tasksByItemId=PLAT_UI.tasksByItemId||{};
  API_CACHE.tasksById=API_CACHE.tasksById||{};
 }
 tkList.forEach(t=>{
  if(!t||String(t.status||'').toUpperCase()==='CANCELLED')return;
  const tid=Number(t.id||t._id||0);
  const itemId=Number(t.contentItemId||t.contentItem?.id||0);
  const assignedTo=Number(t.assignedTo||t.assignee?.id||0)||null;
  const assigneeName=t.assignee?.fullName||(assignedTo?API_CACHE.usersById[assignedTo]:'')||(typeof t.assignee==='string'?t.assignee:'')||(assignedTo?'User #'+assignedTo:'');
  if(assignedTo&&t.assignee?.fullName){
   API_CACHE.usersById[assignedTo]=t.assignee.fullName;
   API_CACHE.usersByName[t.assignee.fullName]=assignedTo;
  }
  const wl=String(t.workLink||t.submissionUrl||'').trim();
  if(!itemId)return;
  const entry=PLAT_UI.tasksByItemId[itemId]||(PLAT_UI.tasksByItemId[itemId]={creationTask:null,reviewTask:null});
  const tType=String(t.type||t.kind||'').toUpperCase();
  if(tType==='CONTENT_CREATION'||tType==='CONTENT_MODIFICATION'||tType==='CREATION'){
   entry.creationTask={id:tid||null,contentItemId:itemId,assignedTo,assigneeName,status:t.status||'TODO',workLink:wl,submissionUrl:wl};
  }else if(tType==='REVIEW'){
   entry.reviewTask={id:tid||null,contentItemId:itemId,assignedTo,assigneeName,status:t.status||'TODO',workLink:wl,submissionUrl:wl};
  }
 });
}
function getBrandRecord(brandNameOrId){
 if(brandNameOrId&&typeof brandNameOrId==='object')return brandNameOrId;
 const byId=Number(brandNameOrId);
 if(Number.isSafeInteger(byId)&&byId>0){
  const hit=D.brands.rows.find(b=>Number(b._id)===byId);
  if(hit)return hit;
 }
 const name=String(brandNameOrId||PLAT_UI.brandName||S.brand||'').trim();
 return D.brands.rows.find(b=>b.name===name)||null;
}
function getBrandTeamMembers(brandNameOrId){
 const b=getBrandRecord(brandNameOrId);
 if(!b)return [];
 API_CACHE.teamMembersById=API_CACHE.teamMembersById||{};
 API_CACHE.teamMembersByName=API_CACHE.teamMembersByName||{};
 const tId=Number(b.teamServerId||API_CACHE.teamsByName[b.teamId]||0);
 if(tId&&Array.isArray(API_CACHE.teamMembersById[tId])){
  return API_CACHE.teamMembersById[tId];
 }
 if(b.teamId&&b.teamId!=='—'&&Array.isArray(API_CACHE.teamMembersByName[b.teamId])){
  return API_CACHE.teamMembersByName[b.teamId];
 }
 if(!isLiveApi()&&b.teamId&&b.teamId!=='—'){
  return D.users.rows
   .filter(u=>u.teamId===b.teamId&&u.roleId!=='Client'&&u.isActive!==false)
   .map(u=>({id:u._id||API_CACHE.usersByName[u.fullName]||null,fullName:u.fullName,roleName:String(u.roleId||'').toUpperCase()}));
 }
 return [];
}
function getItemAssignmentInfo(item){
 const itemId=Number(item?._id||item?.id||0);
 const cached=itemId&&PLAT_UI.tasksByItemId?PLAT_UI.tasksByItemId[itemId]:null;
 const tkCreation=itemId?TK.find(t=>t.kind==='CREATION'&&Number(t.contentItemId)===itemId&&t.status!=='CANCELLED'):null;
 const tkReview=itemId?TK.find(t=>t.kind==='REVIEW'&&Number(t.contentItemId)===itemId&&t.status!=='CANCELLED'):null;
 const cTask=cached?.creationTask||(tkCreation?{id:Number(tkCreation._id||tkCreation.id),assignedTo:Number(tkCreation.assignedTo||tkCreation.assigneeId||API_CACHE.usersByName[tkCreation.assignee]||0)||null,assigneeName:tkCreation.assignee}:null);
 const rTask=cached?.reviewTask||(tkReview?{id:Number(tkReview._id||tkReview.id),assignedTo:Number(tkReview.assignedTo||tkReview.assigneeId||API_CACHE.usersByName[tkReview.assignee]||0)||null,assigneeName:tkReview.assignee}:null);
 const productionName=cTask?.assigneeName||(item?.productionAssignee)||'Unassigned';
 const reviewerName=rTask?.assigneeName||(item?.reviewerAssignee)||'Unassigned';
 return {
  productionName:productionName||'Unassigned',
  productionUserId:cTask?.assignedTo||null,
  creationTaskId:cTask?.id||null,
  reviewerName:reviewerName||'Unassigned',
  reviewerUserId:rTask?.assignedTo||null,
  reviewTaskId:rTask?.id||null,
 };
}
function formatShortDate(iso){
 if(!iso)return '—';
 const s=String(iso).slice(0,10);
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
 if(!m)return s;
 const mo=PLAN_MONTHS[Number(m[2])-1]||m[2];
 return `${Number(m[3])} ${mo} ${m[1]}`;
}
function mapBackendItemToUi(it,platAccName,campaignsList,brandName){
 const pubSt=String(it.publishStatus||'NOT_PUBLISHED').toUpperCase();
 const revSt=String(it.clientReviewStatus||'NOT_READY').toUpperCase();
 let stage='DRAFT';
 if(pubSt==='PUBLISHED')stage='PUBLISHED';
 else if(revSt==='APPROVED')stage='APPROVED';
 else if(revSt==='PENDING_CLIENT_REVIEW')stage='CLIENT_REVIEW';
 else if(revSt==='CHANGES_REQUESTED'||revSt==='IN_MODIFICATION')stage='CHANGES_REQUESTED';
 const pub=pubSt!=='NOT_PUBLISHED'?{status:pubSt,d:it.publishedAt?String(it.publishedAt).slice(0,10):'',u:it.publishUrl||'',n:it.publishNotes||'',by:it.publisher?.fullName||''}:null;
 const campName=it.campaign?.name||(campaignsList||[]).find(c=>Number(c.id||c._id)===Number(it.campaignId))?.name||'—';
 return {
  id:it.id,_id:it.id,contentPlanId:it.contentPlanId,campaignId:it.campaignId??null,
  title:it.title,type:(it.type||'POST').toUpperCase(),platform:platAccName||'',
  campaign:campName,date:it.scheduledDate?String(it.scheduledDate).slice(0,10):'',
  scheduledDate:it.scheduledDate||null,
  caption:it.caption||'',notes:it.notes||'',reference:it.reference||'',
  materialUrl:it.materialUrl||'',link:it.materialUrl||it.reference||'',
  toneOfVoice:it.toneOfVoice||'',assignee:it.creator?.fullName||'',
  priority:'MEDIUM',status:'TODO',
  stage,clientReviewStatus:revSt,publishStatus:pubSt,pub,
  approvedAt:it.clientApprovedAt?String(it.clientApprovedAt).slice(0,16).replace('T',' '):'',
  approvedBy:revSt==='APPROVED'?(D.brands.rows.find(b=>b.name===brandName)?.clientId||'Client'):'',
  v:1,comments:[],hist:[],vers:[],
 };
}
function syncGlobalPlatformsForBrand(brandName,brandId,accounts){
 const keep=D.platform.rows.filter(r=>brandId&&r.brandServerId?Number(r.brandServerId)!==Number(brandId):r.brandId!==brandName);
 const mapped=accounts.map(a=>{
  API_CACHE.platformsByAccount[a.accountName]=a.id;
  return {_id:a.id,brandServerId:a.brandId,brandId:brandName,platform:(a.platform||'').toUpperCase(),accountName:a.accountName,accountUrl:a.accountUrl||'',isActive:a.isActive!==false};
 });
 D.platform.rows=[...mapped,...keep];
}
function syncGlobalPlansForPlatform(brandName,platformAccount,plans,itemsByPlanId,campaignsByPlanId){
 const accId=Number(platformAccount.id);
 for(let idx=PLANS.length-1;idx>=0;idx--){
  if(Number(PLANS[idx].platformAccountId)===accId){PLANS.splice(idx,1)}
 }
 plans.forEach(p=>{
  const camps=(campaignsByPlanId[p.id]||[]).map(c=>{
   API_CACHE.campaignsByName[c.name]=c.id;
   return {id:c.id,_id:c.id,name:c.name,objective:c.objective||'',startDate:c.startDate?String(c.startDate).slice(0,10):'',endDate:c.endDate?String(c.endDate).slice(0,10):''};
  });
  const items=(itemsByPlanId[p.id]||[]).map(it=>mapBackendItemToUi(it,platformAccount.accountName,camps,brandName));
  const mLabel=`${PLAN_MONTHS[(Number(p.month)||1)-1]||'Jan'} ${p.year}`;
  API_CACHE.plansByTitle[p.title]=p.id;
  PLANS.push({
   id:p.id,_id:p.id,brandId:p.brandId,brand:brandName,
   platformAccountId:p.platformAccountId,platform:platformAccount.accountName,
   title:p.title,month:mLabel,year:Number(p.year),monthNum:Number(p.month),
   monthlyGoals:p.monthlyGoals||'',notes:p.notes||'',
   status:(p.status||'DRAFT').toUpperCase(),
   createdAt:p.createdAt||null,updatedAt:p.updatedAt||null,
   campaigns:camps,items,
  });
 });
}
function rerenderIfOnPlatforms(brandName){
 if(S.page==='brands'&&S.brand===brandName&&S.sub==='platforms'&&!S.det){view(false)}
}
async function loadBrandPlatforms(brandObj,preferredAccountId=null){
 const brandName=brandObj.name;
 const brandId=brandObj._id||API_CACHE.brandsByName[brandName]||null;
 const seq=++PLAT_UI._loadSeq;
 PLAT_UI.brandId=brandId;
 PLAT_UI.brandName=brandName;
 PLAT_UI.accountsLoading=true;
 PLAT_UI.accountsError='';
 if(!isLiveApi()||!brandId){
  PLAT_UI.accountsLoading=false;
  PLAT_UI.accountsLoaded=true;
  PLAT_UI.accounts=[];
  PLAT_UI.selectedAccountId=null;
  PLAT_UI.plans=[];
  PLAT_UI.plansLoaded=true;
  rerenderIfOnPlatforms(brandName);
  return;
 }
 try{
  const res=await apiCall(`/platform-accounts?brandId=${encodeURIComponent(brandId)}`);
  if(seq!==PLAT_UI._loadSeq)return;
  const accounts=Array.isArray(res)?res:(res?.accounts||res?.platformAccounts||[]);
  PLAT_UI.accounts=accounts;
  PLAT_UI.accountsLoaded=true;
  PLAT_UI.accountsLoading=false;
  syncGlobalPlatformsForBrand(brandName,brandId,accounts);
  const desiredId=preferredAccountId!=null?Number(preferredAccountId):PLAT_UI.selectedAccountId;
  const exists=desiredId!=null&&accounts.some(a=>Number(a.id)===Number(desiredId));
  PLAT_UI.selectedAccountId=exists?Number(desiredId):(accounts[0]?Number(accounts[0].id):null);
  if(PLAT_UI.selectedAccountId!=null){
   rerenderIfOnPlatforms(brandName);
   await loadPlatformPlans(brandId,PLAT_UI.selectedAccountId,brandName);
  }else{
   PLAT_UI.plans=[];
   PLAT_UI.plansLoaded=true;
   PLAT_UI.plansLoading=false;
   PLAT_UI.itemsByPlanId={};
   PLAT_UI.campaignsByPlanId={};
   rerenderIfOnPlatforms(brandName);
  }
 }catch(err){
  if(seq!==PLAT_UI._loadSeq)return;
  PLAT_UI.accountsLoading=false;
  PLAT_UI.accountsLoaded=true;
  PLAT_UI.accountsError=err?.message||'Could not load platform accounts.';
  toast(PLAT_UI.accountsError);
  rerenderIfOnPlatforms(brandName);
 }
}
async function loadPlatformPlans(brandId,platformAccountId,brandName=PLAT_UI.brandName,{skipTasks=false}={}){
 const seq=++PLAT_UI._planSeq;
 PLAT_UI.plansLoading=true;
 PLAT_UI.plansError='';
 PLAT_UI.itemsLoading=false;
 if(!isLiveApi()||!brandId||!platformAccountId){
  PLAT_UI.plansLoading=false;
  PLAT_UI.plansLoaded=true;
  PLAT_UI.plans=[];
  PLAT_UI.itemsByPlanId={};
  PLAT_UI.campaignsByPlanId={};
  rerenderIfOnPlatforms(brandName);
  return;
 }
 try{
  const [res,tasksRes,teamsRes]=await Promise.all([
   apiCall(`/content-plans?brandId=${encodeURIComponent(brandId)}&platformAccountId=${encodeURIComponent(platformAccountId)}&includeChildren=true`),
   (!skipTasks&&S.role!=='client')?apiCall('/tasks').catch(()=>null):Promise.resolve(null),
   (!API_CACHE.teamMembersById||!Object.keys(API_CACHE.teamMembersById).length)?apiCall('/teams').catch(()=>null):Promise.resolve(null),
  ]);
  if(seq!==PLAT_UI._planSeq)return;
  if(teamsRes){
   const tList=Array.isArray(teamsRes)?teamsRes:(teamsRes.teams||[]);
   ingestTeamsList(tList);
  }
  if(tasksRes){
   const tkList=Array.isArray(tasksRes)?tasksRes:(tasksRes.tasks||[]);
   ingestTasksForAssignments(tkList);
  }
  const plans=Array.isArray(res)?res:(res?.plans||res?.contentPlans||[]);
  PLAT_UI.plans=plans;
  PLAT_UI.plansLoading=false;
  PLAT_UI.plansLoaded=true;
  PLAT_UI.itemsByPlanId={};
  PLAT_UI.campaignsByPlanId={};
  if(plans.length){
   const plansNeedingFetch=[];
   plans.forEach(plan=>{
    const hasEmbeddedItems=Array.isArray(plan.contentItems);
    const hasEmbeddedCamps=Array.isArray(plan.campaigns);
    if(hasEmbeddedItems)PLAT_UI.itemsByPlanId[plan.id]=plan.contentItems;
    if(hasEmbeddedCamps)PLAT_UI.campaignsByPlanId[plan.id]=plan.campaigns;
    if(!hasEmbeddedItems||!hasEmbeddedCamps)plansNeedingFetch.push(plan);
   });
   if(plansNeedingFetch.length){
    PLAT_UI.itemsLoading=true;
    rerenderIfOnPlatforms(brandName);
    await Promise.all(plansNeedingFetch.map(async plan=>{
     const [itemsRes,campsRes]=await Promise.all([
      !Array.isArray(plan.contentItems)?apiCall(`/content-items?contentPlanId=${encodeURIComponent(plan.id)}`).catch(()=>null):Promise.resolve(plan.contentItems),
      !Array.isArray(plan.campaigns)?apiCall(`/campaigns?contentPlanId=${encodeURIComponent(plan.id)}`).catch(()=>null):Promise.resolve(plan.campaigns),
     ]);
     if(seq!==PLAT_UI._planSeq)return;
     PLAT_UI.itemsByPlanId[plan.id]=Array.isArray(itemsRes)?itemsRes:(itemsRes?.items||itemsRes?.contentItems||[]);
     PLAT_UI.campaignsByPlanId[plan.id]=Array.isArray(campsRes)?campsRes:(campsRes?.campaigns||[]);
    }));
    if(seq!==PLAT_UI._planSeq)return;
    PLAT_UI.itemsLoading=false;
   }
  }
  const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(platformAccountId));
  if(acc)syncGlobalPlansForPlatform(brandName,acc,plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
  rerenderIfOnPlatforms(brandName);
 }catch(err){
  if(seq!==PLAT_UI._planSeq)return;
  PLAT_UI.plansLoading=false;
  PLAT_UI.plansLoaded=true;
  PLAT_UI.itemsLoading=false;
  PLAT_UI.plansError=err?.message||'Could not load monthly content plans.';
  toast(PLAT_UI.plansError);
  rerenderIfOnPlatforms(brandName);
 }
}
function selectPlatformAccount(accountId){
 const id=Number(accountId);
 if(Number(PLAT_UI.selectedAccountId)===id&&PLAT_UI.plansLoaded)return;
 PLAT_UI.selectedAccountId=id;
 PLAT_UI.plans=[];
 PLAT_UI.plansLoaded=false;
 PLAT_UI.itemsByPlanId={};
 PLAT_UI.campaignsByPlanId={};
 view(false);
 const hasTasksCached=Boolean(PLAT_UI.tasksByItemId&&Object.keys(PLAT_UI.tasksByItemId).length);
 loadPlatformPlans(PLAT_UI.brandId,id,PLAT_UI.brandName,{skipTasks:hasTasksCached});
}

/* --- Platform Account Modals & Server-First Mutations --- */
function openAddPlatformModal(editId=null){
 const editing=editId!=null;
 if(editing?!canManagePlatforms():!canAddPlatform())return toast(editing?'Only Admins and Account Managers can edit platform accounts.':'You do not have permission to add platform accounts.');
 const acc=editing?PLAT_UI.accounts.find(a=>Number(a.id)===Number(editId)):null;
 if(editing&&!acc)return;
 const existingPlat=acc?String(acc.platform||'').toUpperCase():PLATFORM_PRESETS[0].value;
 const isPreset=PLATFORM_PRESETS.some(p=>p.value===existingPlat);
 const presetVal=isPreset?existingPlat:'__CUSTOM__';
 modal(`<div class="dlg">
  <h2>${editing?'Edit Platform':'Add Platform'}</h2>
  <p class="mute" style="margin:0 0 16px">Brand: <b>${esc(PLAT_UI.brandName)}</b></p>
  <div id="plat-modal-err" class="note er" style="display:none;margin:0 0 14px"></div>
  <div class="pg">
   <div class="fl">
    <label>Platform *</label>
    <select id="pm-preset" onchange="onPlatformPresetChange(this.value)">
     ${PLATFORM_PRESETS.map(p=>`<option value="${esc(p.value)}" ${presetVal===p.value?'selected':''}>${esc(p.label)}</option>`).join('')}
     <option value="__CUSTOM__" ${presetVal==='__CUSTOM__'?'selected':''}>Other platform…</option>
    </select>
   </div>
   <div class="fl" id="pm-custom-wrap" style="display:${presetVal==='__CUSTOM__'?'flex':'none'}">
    <label>Custom platform name *</label>
    <input id="pm-custom" maxlength="30" value="${esc(isPreset?'':(acc?.platform||''))}" placeholder="e.g. TELEGRAM">
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label>Account name / handle *</label>
    <input id="pm-name" maxlength="200" value="${esc(acc?.accountName||'')}" placeholder="e.g. @${esc((PLAT_UI.brandName||'brand').toLowerCase().replace(/\s+/g,''))}">
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label>Account URL (optional, must start with https:// or http://)</label>
    <input id="pm-url" type="url" value="${esc(acc?.accountUrl||'')}" placeholder="https://instagram.com/example">
   </div>
  </div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Cancel</button>
   <button class="btn p" id="pm-submit" onclick="submitPlatformModal(${editing?Number(acc.id):'null'})">${editing?'Save changes':'Add Platform'}</button>
  </div>
 </div>`);
}
function onPlatformPresetChange(val){
 const w=$('#pm-custom-wrap');
 if(w)w.style.display=val==='__CUSTOM__'?'flex':'none';
}
function showModalBannerError(id,msg){
 const el=document.getElementById(id);
 if(el){el.style.display='flex';el.innerHTML=`<b>!</b><span>${esc(msg)}</span>`}
 toast(msg);
}
async function submitPlatformModal(editId=null){
 const editing=editId!=null;
 if(editing?!canManagePlatforms():!canAddPlatform())return toast(editing?'Only Admins and Account Managers can edit platform accounts.':'You do not have permission to add platform accounts.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 clearDlgErrs(dlg);
 const errBox=document.getElementById('plat-modal-err');
 if(errBox)errBox.style.display='none';
 const preset=$('#pm-preset')?.value||'';
 const customVal=($('#pm-custom')?.value||'').trim();
 const platform=(preset==='__CUSTOM__'?customVal:preset).trim();
 const accountName=($('#pm-name')?.value||'').trim();
 const accountUrl=($('#pm-url')?.value||'').trim();
 let bad=false;
 if(!platform){setDlgErr(dlg,preset==='__CUSTOM__'?$('#pm-custom'):$('#pm-preset'),'Platform is required.');bad=true}
 else if(platform.length>30){setDlgErr(dlg,$('#pm-custom'),'Platform must be 30 characters or fewer.');bad=true}
 if(!accountName){setDlgErr(dlg,$('#pm-name'),'Account name is required.');bad=true}
 else if(accountName.length>200){setDlgErr(dlg,$('#pm-name'),'Account name must be 200 characters or fewer.');bad=true}
 if(accountUrl&&!isValidHttpUrl(accountUrl)){
  setDlgErr(dlg,$('#pm-url'),'Enter a valid URL starting with https:// or http:// (e.g. https://instagram.com/example).');
  bad=true;
 }
 if(bad)return;
 if(!PLAT_UI.brandId)return showModalBannerError('plat-modal-err','Current brand ID is unavailable. Please refresh.');
 const btn=$('#pm-submit');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent=editId!=null?'Saving…':'Adding…'}
 try{
  if(editId!=null){
   const updated=await apiCall(`/platform-accounts/${encodeURIComponent(editId)}`,{
    method:'PATCH',
    body:{platform,accountName,accountUrl:accountUrl||null},
   });
   const idx=PLAT_UI.accounts.findIndex(a=>Number(a.id)===Number(editId));
   if(idx>=0&&updated)PLAT_UI.accounts[idx]=updated;
   syncGlobalPlatformsForBrand(PLAT_UI.brandName,PLAT_UI.brandId,PLAT_UI.accounts);
   closeM();
   toast('Platform updated');
   view(false);
  }else{
   const created=await apiCall('/platform-accounts',{
    method:'POST',
    body:{brandId:Number(PLAT_UI.brandId),platform,accountName,accountUrl:accountUrl||null},
   });
   if(created?.id){
    PLAT_UI.accounts=[created,...PLAT_UI.accounts];
    PLAT_UI.selectedAccountId=Number(created.id);
    PLAT_UI.plans=[];
    PLAT_UI.plansLoaded=true;
    PLAT_UI.plansLoading=false;
    PLAT_UI.itemsByPlanId={};
    PLAT_UI.campaignsByPlanId={};
    syncGlobalPlatformsForBrand(PLAT_UI.brandName,PLAT_UI.brandId,PLAT_UI.accounts);
   }
   closeM();
   toast('Platform added');
   view(false);
  }
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent=editId!=null?'Save changes':'Add Platform'}
  showModalBannerError('plat-modal-err',err?.message||'Could not save platform account.');
 }
}
async function togglePlatformAccountStatus(accountId,nextIsActive){
 if(!canManagePlatforms())return toast('Only Admins and Account Managers can update platform account status.');
 const restoreBtn=setBtnBusy(resolveActionBtn(),nextIsActive?'Activating…':'Deactivating…');
 try{
  const updated=await apiCall(`/platform-accounts/${encodeURIComponent(accountId)}/status`,{
   method:'PATCH',
   body:{isActive:Boolean(nextIsActive)},
  });
  const idx=PLAT_UI.accounts.findIndex(a=>Number(a.id)===Number(accountId));
  if(idx>=0&&updated)PLAT_UI.accounts[idx]=updated;
  syncGlobalPlatformsForBrand(PLAT_UI.brandName,PLAT_UI.brandId,PLAT_UI.accounts);
  toast(nextIsActive?'Platform activated':'Platform deactivated');
  view(false);
 }catch(err){
  restoreBtn();
  toast(err?.message||'Could not update platform status.');
 }
}
function confirmDeletePlatformAccount(accountId){
 if(!canManagePlatforms())return toast('Only Admins and Account Managers can delete platform accounts.');
 const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(accountId));
 if(!acc)return;
 modal(`<div class="dlg">
  <h2>Delete “${esc(acc.accountName)}”?</h2>
  <p class="mute">This permanently removes the ${esc(formatPlatformLabel(acc.platform))} account from ${esc(PLAT_UI.brandName)}. Accounts with existing monthly content plans cannot be deleted.</p>
  <div id="del-plat-err" class="note er" style="display:none;margin:12px 0"></div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Keep it</button>
   <button class="btn p" id="del-plat-btn" style="background:var(--et);border-color:var(--et)" onclick="doDeletePlatformAccount(${Number(acc.id)})">Delete platform</button>
  </div>
 </div>`);
}
async function doDeletePlatformAccount(accountId){
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 const btn=$('#del-plat-btn');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Deleting…'}
 try{
  await apiCall(`/platform-accounts/${encodeURIComponent(accountId)}`,{method:'DELETE'});
  PLAT_UI.accounts=PLAT_UI.accounts.filter(a=>Number(a.id)!==Number(accountId));
  syncGlobalPlatformsForBrand(PLAT_UI.brandName,PLAT_UI.brandId,PLAT_UI.accounts);
  if(Number(PLAT_UI.selectedAccountId)===Number(accountId)){
   PLAT_UI.selectedAccountId=PLAT_UI.accounts[0]?Number(PLAT_UI.accounts[0].id):null;
   PLAT_UI.plans=[];
   PLAT_UI.plansLoaded=false;
   PLAT_UI.itemsByPlanId={};
   PLAT_UI.campaignsByPlanId={};
  }
  closeM();
  toast('Platform deleted');
  view(false);
  if(PLAT_UI.selectedAccountId!=null){
   await loadPlatformPlans(PLAT_UI.brandId,PLAT_UI.selectedAccountId,PLAT_UI.brandName);
  }
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent='Delete platform'}
  showModalBannerError('del-plat-err',err?.message||'Could not delete platform account.');
 }
}

/* --- Monthly Content Plan Modals & Server-First Mutations --- */
function openCreateMonthlyPlanModal(editPlanId=null){
 if(!canManagePlans())return toast('You do not have permission to manage monthly content plans.');
 const editing=editPlanId!=null;
 const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
 if(!acc)return toast('Select a platform first.');
 if(!editing&&!acc.isActive)return toast('This platform account is inactive. Activate it before creating a monthly plan.');
 const plan=editing?PLAT_UI.plans.find(p=>Number(p.id)===Number(editPlanId)):null;
 if(editing&&!plan)return;
 const nowDate=new Date();
 const defaultMonth=plan?Number(plan.month):(nowDate.getMonth()+1);
 const defaultYear=plan?Number(plan.year):nowDate.getFullYear();
 modal(`<div class="dlg">
  <h2>${editing?'Edit Monthly Content Plan':'Create Monthly Content Plan'}</h2>
  <p class="mute" style="margin:0 0 16px">${esc(PLAT_UI.brandName)} · ${esc(formatPlatformLabel(acc.platform))} (${esc(acc.accountName)})</p>
  <div id="plan-modal-err" class="note er" style="display:none;margin:0 0 14px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1">
    <label>Plan title *</label>
    <input id="mp-title" maxlength="200" value="${esc(plan?.title||'')}" placeholder="e.g. ${esc(PLAN_MONTHS_FULL[defaultMonth-1])} ${defaultYear} Content Plan">
   </div>
   <div class="fl">
    <label>Month *</label>
    <select id="mp-month">
     ${PLAN_MONTHS_FULL.map((m,idx)=>`<option value="${idx+1}" ${defaultMonth===idx+1?'selected':''}>${idx+1} — ${m}</option>`).join('')}
    </select>
   </div>
   <div class="fl">
    <label>Year *</label>
    <input id="mp-year" type="number" min="2000" max="2100" value="${defaultYear}">
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label>Monthly goals</label>
    <textarea id="mp-goals" placeholder="Key objectives for this month…">${esc(plan?.monthlyGoals||'')}</textarea>
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label>Notes</label>
    <textarea id="mp-notes" placeholder="Additional planning notes…">${esc(plan?.notes||'')}</textarea>
   </div>
  </div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Cancel</button>
   <button class="btn p" id="mp-submit" onclick="submitMonthlyPlanModal(${editing?Number(plan.id):'null'})">${editing?'Save plan':'Create Monthly Plan'}</button>
  </div>
 </div>`);
}
async function submitMonthlyPlanModal(editPlanId=null){
 if(!canManagePlans())return toast('You do not have permission to manage monthly content plans.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 clearDlgErrs(dlg);
 const errBox=document.getElementById('plan-modal-err');
 if(errBox)errBox.style.display='none';
 const title=($('#mp-title')?.value||'').trim();
 const month=Number($('#mp-month')?.value);
 const year=Number($('#mp-year')?.value);
 const monthlyGoals=($('#mp-goals')?.value||'').trim();
 const notes=($('#mp-notes')?.value||'').trim();
 let bad=false;
 if(!title){setDlgErr(dlg,$('#mp-title'),'Plan title is required.');bad=true}
 else if(title.length>200){setDlgErr(dlg,$('#mp-title'),'Plan title must be 200 characters or fewer.');bad=true}
 if(!Number.isInteger(month)||month<1||month>12){setDlgErr(dlg,$('#mp-month'),'Month must be between 1 and 12.');bad=true}
 if(!Number.isInteger(year)||year<2000||year>2100){setDlgErr(dlg,$('#mp-year'),'Year must be between 2000 and 2100.');bad=true}
 if(bad)return;
 const btn=$('#mp-submit');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent=editPlanId!=null?'Saving…':'Creating…'}
 try{
  if(editPlanId!=null){
   const parsedPlanId=Number(editPlanId);
   const updated=await apiCall(`/content-plans/${encodeURIComponent(editPlanId)}`,{
    method:'PATCH',
    body:{title,year,month,monthlyGoals:monthlyGoals||null,notes:notes||null},
   });
   const idx=PLAT_UI.plans.findIndex(p=>Number(p.id)===parsedPlanId);
   if(idx>=0&&updated)PLAT_UI.plans[idx]=updated;
   PLAT_UI.plans.sort((a,b)=>(Number(b.year)-Number(a.year))||(Number(b.month)-Number(a.month)));
   const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
   if(acc&&PLAT_UI.plans.some(p=>Number(p.id)===parsedPlanId)){
    syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
   }else{
    const gPlan=pl(parsedPlanId);
    const latestList=PLAT_UI.itemsByPlanId[parsedPlanId]||[];
    if(gPlan&&latestList.length){
     const prevById=new Map((gPlan.items||[]).map(x=>[Number(x._id||x.id),x]));
     gPlan.items=latestList.map(raw=>{
      const mapped=mapBackendItemToUi(raw,gPlan.platform||'',gPlan.campaigns||[],gPlan.brand||'');
      const prev=prevById.get(Number(raw.id));
      return prev?{...prev,...mapped,v:prev.v||mapped.v,comments:prev.comments||[],hist:prev.hist||[],vers:prev.vers||[],atts:prev.atts||[]}:mapped;
     });
    }
   }
   closeM();
   toast('Monthly plan updated');
   view(false);
  }else{
   const created=await apiCall('/content-plans',{
    method:'POST',
    body:{
     brandId:Number(PLAT_UI.brandId),
     platformAccountId:Number(PLAT_UI.selectedAccountId),
     title,
     year,
     month,
     monthlyGoals:monthlyGoals||null,
     notes:notes||null,
    },
   });
   if(created?.id){
    PLAT_UI.plans=[created,...PLAT_UI.plans];
    PLAT_UI.plans.sort((a,b)=>(Number(b.year)-Number(a.year))||(Number(b.month)-Number(a.month)));
    PLAT_UI.itemsByPlanId[created.id]=[];
    PLAT_UI.campaignsByPlanId[created.id]=[];
    const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
    if(acc)syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
   }
   closeM();
   toast('Monthly content plan created');
   view(false);
  }
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent=editPlanId!=null?'Save plan':'Create Monthly Plan'}
  showModalBannerError('plan-modal-err',err?.message||'Could not save monthly content plan.');
 }
}
async function transitionMonthlyPlanStatus(planId,nextStatus){
 const plan=PLAT_UI.plans.find(p=>Number(p.id)===Number(planId))||pl(planId);
 if(!plan||plan._statusBusy)return;
 const allowed=allowedNextPlanStatuses(plan.status,S.role);
 if(!allowed.includes(nextStatus))return toast(`Cannot transition plan from ${plan.status} to ${nextStatus}.`);
 plan._statusBusy=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Updating…');
 try{
  const updated=await apiCall(`/content-plans/${encodeURIComponent(planId)}/status`,{
   method:'PATCH',
   body:{status:nextStatus},
  });
  plan._statusBusy=false;
  const nextSt=String(updated?.status||nextStatus).toUpperCase();
  const idx=PLAT_UI.plans.findIndex(p=>Number(p.id)===Number(planId));
  if(idx>=0&&updated)PLAT_UI.plans[idx]=updated;
  else if(idx>=0)PLAT_UI.plans[idx].status=nextSt;
  const gPlan=pl(planId);
  if(gPlan)gPlan.status=nextSt;
  const dRow=D.plans?.rows?.find(r=>Number(r._id)===Number(planId));
  if(dRow)dRow.status=nextSt;
  const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
  if(acc&&idx>=0)syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
  toast(`Plan status updated to ${lab(nextStatus)}`);
  view(false);
 }catch(err){
  plan._statusBusy=false;
  restoreBtn();
  toast(err?.message||'Could not update plan status.');
 }
}
function confirmDeleteMonthlyPlan(planId){
 if(!canManagePlans())return toast('You do not have permission to delete this plan.');
 const plan=PLAT_UI.plans.find(p=>Number(p.id)===Number(planId));
 if(!plan)return;
 const itemCount=(PLAT_UI.itemsByPlanId[plan.id]||[]).length;
 const warn=itemCount?`<div class="note wn" role="alert" style="margin:12px 0"><b>⚠</b><span>This plan contains ${itemCount} content item${itemCount===1?'':'s'}. Deleting it will permanently remove them.</span></div>`:'';
 modal(`<div class="dlg">
  <h2>Delete “${esc(plan.title)}”?</h2>
  ${warn}
  <p class="mute">This can’t be undone.</p>
  <div id="del-plan-err" class="note er" style="display:none;margin:12px 0"></div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Keep it</button>
   <button class="btn p" id="del-plan-btn" style="background:var(--et);border-color:var(--et)" onclick="doDeleteMonthlyPlan(${Number(plan.id)})">Delete plan</button>
  </div>
 </div>`);
}
async function doDeleteMonthlyPlan(planId){
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 const btn=$('#del-plan-btn');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Deleting…'}
 try{
  await apiCall(`/content-plans/${encodeURIComponent(planId)}`,{method:'DELETE'});
  PLAT_UI.plans=PLAT_UI.plans.filter(p=>Number(p.id)!==Number(planId));
  delete PLAT_UI.itemsByPlanId[planId];
  delete PLAT_UI.campaignsByPlanId[planId];
  const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
  if(acc)syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
  closeM();
  toast('Monthly content plan deleted');
  view(false);
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent='Delete plan'}
  showModalBannerError('del-plan-err',err?.message||'Could not delete monthly content plan.');
 }
}

/* --- Content Item Modals & Server-First Mutations (Backend-aligned fields only) --- */
function normalizeIsoDateString(raw){
 const s=String(raw||'').trim();
 if(!s)return '';
 const isoMatch=/^(\d{4})-(\d{2})-(\d{2})/.exec(s);
 if(isoMatch){
  const y=Number(isoMatch[1]),m=Number(isoMatch[2]),d=Number(isoMatch[3]);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(dt.getUTCFullYear()===y&&dt.getUTCMonth()+1===m&&dt.getUTCDate()===d){
   return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }
  return '';
 }
 const dmyMatch=/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(s);
 if(dmyMatch){
  const d=Number(dmyMatch[1]),m=Number(dmyMatch[2]),y=Number(dmyMatch[3]);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(dt.getUTCFullYear()===y&&dt.getUTCMonth()+1===m&&dt.getUTCDate()===d){
   return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  }
  return '';
 }
 return '';
}
function getPlanCampaignsList(planId){
 const fromPlat=PLAT_UI.campaignsByPlanId[planId];
 if(Array.isArray(fromPlat)&&fromPlat.length)return fromPlat;
 const gPlan=pl(planId);
 return Array.isArray(gPlan?.campaigns)?gPlan.campaigns:[];
}
function onContentItemCampaignChange(planId,campVal){
 const dateEl=$('#ci-date');
 if(!dateEl||!campVal)return;
 const camps=getPlanCampaignsList(planId);
 const c=camps.find(x=>Number(x.id||x._id)===Number(campVal));
 if(!c)return;
 const start=c.startDate?String(c.startDate).slice(0,10):'';
 const end=c.endDate?String(c.endDate).slice(0,10):'';
 const cur=normalizeIsoDateString(dateEl.value||'');
 if(start&&(!cur||cur<start))dateEl.value=start;
 else if(end&&cur>end)dateEl.value=end;
}
function openContentItemModal(planId,editItemId=null,preselectedCampaign=null){
 if(!canManageItems())return toast('Only Content Creators can create or edit content items.');
 const plan=PLAT_UI.plans.find(p=>Number(p.id)===Number(planId))||pl(planId);
 if(!plan)return;
 const editing=editItemId!=null;
 const list=PLAT_UI.itemsByPlanId[planId]||[];
 const item=editing?(list.find(x=>Number(x.id)===Number(editItemId))||fItem(editItemId)?.[0]):null;
 if(editing&&!item)return;
 const camps=getPlanCampaignsList(planId);
 const preCampId=(!editing&&preselectedCampaign)?(camps.find(c=>c.name===preselectedCampaign||(Number(c.id||c._id)===Number(preselectedCampaign)))?.id||camps.find(c=>c.name===preselectedCampaign)?._id||null):null;
 const selectedCampId=item?.campaignId??preCampId??null;
 const curType=CONTENT_TYPES.includes(String(item?.type||'').toUpperCase())?String(item.type).toUpperCase():'POST';
 const pYr=planYear(plan);
 const pMo=planMonthNum(plan);
 const rawExistingDate=item?.scheduledDate||item?.date||'';
 let defaultDate=normalizeIsoDateString(rawExistingDate)||`${pYr}-${String(pMo).padStart(2,'0')}-01`;
 if(!editing&&selectedCampId){
  const sc=camps.find(c=>Number(c.id||c._id)===Number(selectedCampId));
  const cs=sc?.startDate?String(sc.startDate).slice(0,10):'';
  const ce=sc?.endDate?String(sc.endDate).slice(0,10):'';
  if(cs&&defaultDate<cs)defaultDate=cs;
  else if(ce&&defaultDate>ce)defaultDate=ce;
 }
 modal(`<div class="dlg">
  <h2>${editing?'Edit Content Item':'Add Content Item'}</h2>
  <p class="mute" style="margin:0 0 16px">${esc(plan.title)} · Supported types: POST, REEL, STORY.</p>
  <div id="item-modal-err" class="note er" style="display:none;margin:0 0 14px"></div>
  <div class="pg">
   <div class="fl" style="grid-column:1/-1">
    <label>Title *</label>
    <input id="ci-title" maxlength="200" value="${esc(item?.title||'')}" placeholder="e.g. Product Launch Reel">
   </div>
   <div class="fl">
    <label>Content type *</label>
    <select id="ci-type">
     ${CONTENT_TYPES.map(t=>`<option value="${t}" ${curType===t?'selected':''}>${t}</option>`).join('')}
    </select>
   </div>
   <div class="fl">
    <label>Scheduled date *</label>
    <input id="ci-date" type="date" value="${esc(defaultDate)}">
   </div>
   ${camps.length?`<div class="fl" style="grid-column:1/-1">
    <label>Campaign (optional)</label>
    <select id="ci-campaign" onchange="onContentItemCampaignChange(${Number(planId)},this.value)">
     <option value="">None</option>
     ${camps.map(c=>{const cid=Number(c.id||c._id);return `<option value="${cid}" ${Number(selectedCampId)===cid?'selected':''}>${esc(c.name)}</option>`}).join('')}
    </select>
   </div>`:''}
   <div class="fl">
    <label>Reference</label>
    <input id="ci-ref" maxlength="5000" value="${esc(item?.reference||'')}" placeholder="Reference link or idea">
   </div>
   <div class="fl">
    <label>Tone of voice</label>
    <input id="ci-tov" maxlength="5000" value="${esc(item?.toneOfVoice||'')}" placeholder="e.g. Warm, expert">
   </div>
   ${editing?`<div class="fl" style="grid-column:1/-1">
    <label>Material URL (optional, http:// or https://)</label>
    <input id="ci-mat" type="url" maxlength="2000" value="${esc(item?.materialUrl||'')}" placeholder="https://drive.google.com/...">
   </div>`:''}
   <div class="fl" style="grid-column:1/-1">
    <label>Caption</label>
    <textarea id="ci-caption" maxlength="10000" placeholder="Write the post/reel/story caption…">${esc(item?.caption||'')}</textarea>
   </div>
   <div class="fl" style="grid-column:1/-1">
    <label>Notes</label>
    <textarea id="ci-notes" maxlength="5000" placeholder="Production or publishing notes…">${esc(item?.notes||'')}</textarea>
   </div>
  </div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Cancel</button>
   <button class="btn p" id="ci-submit" onclick="submitContentItemModal(${Number(planId)},${editing?Number(item.id):'null'})">${editing?'Save item':'Add Content Item'}</button>
  </div>
 </div>`);
}
async function submitContentItemModal(planId,editItemId=null){
 if(!canManageItems())return toast('Only Content Creators can create or edit content items.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 clearDlgErrs(dlg);
 const errBox=document.getElementById('item-modal-err');
 if(errBox)errBox.style.display='none';
 const title=($('#ci-title')?.value||'').trim();
 const type=($('#ci-type')?.value||'').trim().toUpperCase();
 const rawDate=($('#ci-date')?.value||'').trim();
 const scheduledDate=normalizeIsoDateString(rawDate);
 const campVal=($('#ci-campaign')?.value||'').trim();
 const reference=($('#ci-ref')?.value||'').trim();
 const toneOfVoice=($('#ci-tov')?.value||'').trim();
 const caption=($('#ci-caption')?.value||'').trim();
 const notes=($('#ci-notes')?.value||'').trim();
 const materialUrl=editItemId!=null?($('#ci-mat')?.value||'').trim():'';
 const parsedPlanId=Number(planId);
 let bad=false;
 if(!Number.isSafeInteger(parsedPlanId)||parsedPlanId<=0){
  showModalBannerError('item-modal-err','Invalid content plan ID. Please reload the page.');
  return;
 }
 if(!title){setDlgErr(dlg,$('#ci-title'),'Title is required.');bad=true}
 if(!CONTENT_TYPES.includes(type)){setDlgErr(dlg,$('#ci-type'),'Type must be POST, REEL, or STORY.');bad=true}
 if(!rawDate){setDlgErr(dlg,$('#ci-date'),'Scheduled date is required.');bad=true}
 else if(!scheduledDate){setDlgErr(dlg,$('#ci-date'),'Enter a valid date in YYYY-MM-DD format.');bad=true}
 if(editItemId!=null&&materialUrl&&!isValidHttpUrl(materialUrl)){
  setDlgErr(dlg,$('#ci-mat'),'Material URL must be a valid http:// or https:// URL.');
  bad=true;
 }
 if(bad)return;
 const btn=$('#ci-submit');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent=editItemId!=null?'Saving…':'Adding…'}
 try{
  if(editItemId!=null){
   const patchBody={
    campaignId:campVal?Number(campVal):null,
    scheduledDate,
    type,
    title,
    reference:reference||null,
    materialUrl:materialUrl||null,
    toneOfVoice:toneOfVoice||null,
    caption:caption||null,
    notes:notes||null,
   };
   const updated=await apiCall(`/content-items/${encodeURIComponent(editItemId)}`,{
    method:'PATCH',
    body:patchBody,
   });
   const arr=PLAT_UI.itemsByPlanId[planId]||[];
   const idx=arr.findIndex(x=>Number(x.id)===Number(editItemId));
   if(idx>=0&&updated)arr[idx]=updated;
   PLAT_UI.itemsByPlanId[planId]=arr;
  }else{
   const postBody={
    contentPlanId:Number(planId),
    campaignId:campVal?Number(campVal):null,
    scheduledDate,
    type,
    title,
    reference:reference||null,
    toneOfVoice:toneOfVoice||null,
    caption:caption||null,
    notes:notes||null,
   };
   const created=await apiCall('/content-items',{
    method:'POST',
    body:postBody,
   });
   if(created?.id){
    const arr=PLAT_UI.itemsByPlanId[planId]||[];
    arr.push(created);
    arr.sort((a,b)=>String(a.scheduledDate||'').localeCompare(String(b.scheduledDate||'')));
    PLAT_UI.itemsByPlanId[planId]=arr;
   }
  }
  const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
  if(acc)syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
  closeM();
  toast(editItemId!=null?'Content item updated':'Content item added');
  view(false);
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent=editItemId!=null?'Save item':'Add Content Item'}
  showModalBannerError('item-modal-err',err?.message||'Could not save content item.');
 }
}
function confirmDeleteContentItem(planId,itemId){
 if(!canManageItems())return toast('Only Content Creators can delete content items.');
 const item=(PLAT_UI.itemsByPlanId[planId]||[]).find(x=>Number(x.id)===Number(itemId));
 modal(`<div class="dlg">
  <h2>Delete “${esc(item?.title||'this content item')}”?</h2>
  <p class="mute">This can’t be undone.</p>
  <div id="del-item-err" class="note er" style="display:none;margin:12px 0"></div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Keep it</button>
   <button class="btn p" id="del-item-btn" style="background:var(--et);border-color:var(--et)" onclick="doDeleteContentItem(${Number(planId)},${Number(itemId)})">Delete item</button>
  </div>
 </div>`);
}
async function doDeleteContentItem(planId,itemId){
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 const btn=$('#del-item-btn');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Deleting…'}
 try{
  await apiCall(`/content-items/${encodeURIComponent(itemId)}`,{method:'DELETE'});
  PLAT_UI.itemsByPlanId[planId]=(PLAT_UI.itemsByPlanId[planId]||[]).filter(x=>Number(x.id)!==Number(itemId));
  const gPlan=pl(Number(planId));
  if(gPlan)gPlan.items=gPlan.items.filter(x=>Number(x._id||x.id)!==Number(itemId));
  const acc=PLAT_UI.accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId));
  if(acc&&PLAT_UI.plans.some(p=>Number(p.id)===Number(planId))){
   syncGlobalPlansForPlatform(PLAT_UI.brandName,acc,PLAT_UI.plans,PLAT_UI.itemsByPlanId,PLAT_UI.campaignsByPlanId);
  }
  closeM();
  toast('Content item deleted');
  view(false);
 }catch(err){
  dlg._busy=false;
  if(btn){btn.disabled=false;btn.textContent='Delete item'}
  showModalBannerError('del-item-err',err?.message||'Could not delete content item.');
 }
}

/* Legacy hooks kept aligned for planDet / itemDet detail views */
function itModal(pid,v,eid){openContentItemModal(pid,eid??null);return ''}
function itType(){}
let itSave=function(pid,eid){submitContentItemModal(pid,eid??null)};
function editItem(id){const f=fItem(id);if(f)openContentItemModal(f[1].id,id)}
const cfm=(t,js)=>modal(`<div class="dlg"><h2>${t}</h2><p class="mute">This can’t be undone.</p><div class="ft"><button class="btn" onclick="closeM()">Keep it</button><button class="btn p" style="background:var(--et);border-color:var(--et)" onclick="${js}">Delete</button></div></div>`);
function doDelItem(id){
 if(!canManageItems())return toast('Only the Content Creator can edit or delete content items.');
 const found=fItem(id);
 const item=found?.[0];
 const plan=found?.[1];
 if(item?._id&&isLiveApi()){
  apiCall('/content-items/'+item._id,{method:'DELETE'}).then(()=>{
   PLANS.forEach(p=>{p.items=p.items.filter(i=>i.id!==id)});
   if(plan&&PLAT_UI.itemsByPlanId[plan.id]){
    PLAT_UI.itemsByPlanId[plan.id]=PLAT_UI.itemsByPlanId[plan.id].filter(x=>Number(x.id)!==Number(item._id));
   }
   closeM();toast('Deleted');S.det=null;view(false);
  }).catch(err=>{toast(err?.message||'Could not delete content item.')});
  return;
 }
 PLANS.forEach(p=>{p.items=p.items.filter(i=>i.id!==id)});
 closeM();toast('Deleted');S.det=null;view(false);
}
const delItem=id=>{if(!canManageItems())return toast('Only the Content Creator can edit or delete content items.');cfm('Delete this content item?',`doDelItem(${id})`)};
function planYear(p){if(p?.year)return Number(p.year);const m=/\b(20\d{2})\b/.exec(String(p?.month||''));return m?Number(m[1]):new Date().getFullYear()}
function planMonthNum(p){if(p?.monthNum)return Number(p.monthNum);if(typeof p?.month==='number')return Number(p.month);const txt=String(p?.month||'');const idx=PLAN_MONTHS.findIndex(m=>txt.toLowerCase().includes(m.toLowerCase()));return idx>=0?idx+1:1}
function doDelPlan(id){doDeleteMonthlyPlan(id)}
function delPlan(id){confirmDeleteMonthlyPlan(id)}
function editPlan(id){openCreateMonthlyPlanModal(id)}
async function saveEditPlan(id){return submitMonthlyPlanModal(id)}
async function setPlanStatus(id,status){return transitionMonthlyPlanStatus(id,status)}
newItem=(id,preselectedCampaign=null)=>openContentItemModal(id,null,preselectedCampaign);
let newPlanP=function(){openCreateMonthlyPlanModal(null)};

function platformsPage(b){
 const brandServerId=b._id||API_CACHE.brandsByName[b.name]||null;
 if(PLAT_UI.brandName!==b.name||Number(PLAT_UI.brandId)!==Number(brandServerId)){
  PLAT_UI.brandName=b.name;
  PLAT_UI.brandId=brandServerId;
  PLAT_UI.accounts=[];
  PLAT_UI.accountsLoaded=false;
  PLAT_UI.accountsLoading=false;
  PLAT_UI.accountsError='';
  PLAT_UI.plans=[];
  PLAT_UI.plansLoaded=false;
  PLAT_UI.plansLoading=false;
  PLAT_UI.plansError='';
  PLAT_UI.itemsByPlanId={};
  PLAT_UI.campaignsByPlanId={};
  const preselected=PLAT_UI.selectedAccountId;
  PLAT_UI.selectedAccountId=null;
  loadBrandPlatforms(b,preselected);
 }else if(!PLAT_UI.accountsLoaded&&!PLAT_UI.accountsLoading){
  loadBrandPlatforms(b,PLAT_UI.selectedAccountId);
 }

 const canAddPlat=canAddPlatform();
 const canPlat=canManagePlatforms();
 const canPlan=canManagePlans();
 const canItem=canManageItems();
 const canAssign=canAssignItems();
 const q=(S.q||'').trim().toLowerCase();
 const tf=S.itf||'all';
 const accounts=PLAT_UI.accounts;

 // Count occurrences per platform name so duplicate platforms show handle disambiguation
 const platCounts={};
 accounts.forEach(a=>{const k=String(a.platform||'').toUpperCase();platCounts[k]=(platCounts[k]||0)+1});

 const selectedAcc=accounts.find(a=>Number(a.id)===Number(PLAT_UI.selectedAccountId))||null;

 const headerHtml=`<div class="ph">
  <div>
   <span class="eb">${esc(ROLES[S.role])} · ${esc(b.name)}</span>
   <h1>Social Media Platforms</h1>
   <p>Manage ${esc(b.name)}’s connected social platforms, monthly content plans, and content items.</p>
  </div>
 </div>`;

 if(PLAT_UI.accountsLoading&&!PLAT_UI.accountsLoaded){
  return headerHtml+`<div class="card"><div class="sk" style="width:45%"></div><div class="sk" style="width:80%"></div></div>`;
 }

 if(PLAT_UI.accountsError&&!accounts.length){
  return headerHtml+`<div class="note er"><b>!</b><span>${esc(PLAT_UI.accountsError)}</span></div>`;
 }

 if(!accounts.length){
  return headerHtml+`<div class="card empty">
   <span class="chip" style="background:var(--lilac)">${ic('link')}</span>
   <h2>No platforms connected yet</h2>
   <p class="mute">${canAddPlat?`Connect ${esc(b.name)}’s first social media platform to start creating monthly content plans.`:`No social platforms have been connected for ${esc(b.name)} yet.`}</p>
   ${canAddPlat?`<button class="btn p" onclick="openAddPlatformModal()">+ Add Platform</button>`:''}
  </div>`;
 }

 const selectorBar=`<div class="plat-bar">
  <div class="plat-tabs" role="tablist" aria-label="Connected social platforms for ${esc(b.name)}">
   ${accounts.map(acc=>{
    const isSelected=selectedAcc&&Number(acc.id)===Number(selectedAcc.id);
    const up=String(acc.platform||'').toUpperCase();
    const showHandle=platCounts[up]>1;
    return `<button type="button" role="tab" aria-selected="${isSelected?'true':'false'}" class="plat-tab${isSelected?' on':''}${!acc.isActive?' is-inactive':''}" onclick="selectPlatformAccount(${Number(acc.id)})">
     <span>${esc(formatPlatformLabel(acc.platform))}</span>
     ${showHandle?`<small>${esc(acc.accountName)}</small>`:''}
     ${!acc.isActive?`<span class="plat-tab__badge">Inactive</span>`:''}
    </button>`;
   }).join('')}
  </div>
  ${canAddPlat?`<button type="button" class="btn p plat-add-btn" onclick="openAddPlatformModal()">+ Add Platform</button>`:''}
 </div>`;

 let bodyHtml='';
 if(selectedAcc){
  const safeAccUrl=safeUrl(selectedAcc.accountUrl);
  const platformSummary=`<div class="card plat-summary">
   <div class="plat-summary__info">
    <span class="chip" style="background:var(--lilac);margin:0">${ic('link')}</span>
    <div>
     <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <h2 style="margin:0">${esc(formatPlatformLabel(selectedAcc.platform))}</h2>
      ${pill(selectedAcc.isActive)}
     </div>
     <div class="mute" style="font-size:13px;margin-top:3px">
      <b>${esc(selectedAcc.accountName)}</b>
      ${safeAccUrl?` · <a class="lk" href="${esc(safeAccUrl)}" target="_blank" rel="noopener noreferrer">${esc(selectedAcc.accountUrl)}</a>`:''}
     </div>
    </div>
   </div>
   ${canPlat?`<div class="ra">
    <button type="button" class="btn sm" onclick="openAddPlatformModal(${Number(selectedAcc.id)})">Edit</button>
    <button type="button" class="btn sm" onclick="togglePlatformAccountStatus(${Number(selectedAcc.id)},${!selectedAcc.isActive})">${selectedAcc.isActive?'Deactivate':'Activate'}</button>
    <button type="button" class="btn sm dg" onclick="confirmDeletePlatformAccount(${Number(selectedAcc.id)})">Delete</button>
   </div>`:''}
  </div>`;

  const inactiveNotice=!selectedAcc.isActive?`<div class="note wn" style="margin-bottom:14px"><b>ⓘ</b><span>This platform account is inactive. Activate it before creating a new monthly content plan.</span></div>`:'';

  const plansHeader=`<div class="plat-plans-head">
   <div>
    <h2 style="margin:0">Monthly Content Plans</h2>
    <p class="mute" style="margin:2px 0 0;font-size:13px">${esc(formatPlatformLabel(selectedAcc.platform))} (${esc(selectedAcc.accountName)}) · ${PLAT_UI.plans.length} plan${PLAT_UI.plans.length===1?'':'s'}</p>
   </div>
   <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
    <div class="seg" role="group" aria-label="Filter content items by type" style="width:max-content">
     ${['all',...CONTENT_TYPES].map(x=>`<button type="button" class="${tf===x?'on':''}" onclick="S.itf='${x}';view(false)">${x==='all'?'All types':x}</button>`).join('')}
    </div>
    ${canPlan?`<button type="button" class="btn p" ${!selectedAcc.isActive?'disabled title="Activate platform first"':''} onclick="openCreateMonthlyPlanModal()">+ Create Monthly Plan</button>`:''}
   </div>
  </div>`;

  let plansContent='';
  if(PLAT_UI.plansLoading&&!PLAT_UI.plansLoaded){
   plansContent=`<div class="card"><div class="sk" style="width:35%"></div><div class="sk" style="width:90%"></div></div>`;
  }else if(PLAT_UI.plansError){
   plansContent=`<div class="note er"><b>!</b><span>${esc(PLAT_UI.plansError)}</span></div>`;
  }else if(!PLAT_UI.plans.length){
   plansContent=`<div class="card empty">
    <span class="chip">${ic('cal')}</span>
    <h2>No monthly content plans yet</h2>
    <p class="mute">${canPlan&&selectedAcc.isActive?`Create the first monthly content plan for ${esc(selectedAcc.accountName)}.`:`No monthly content plans have been created for ${esc(selectedAcc.accountName)} yet.`}</p>
    ${canPlan&&selectedAcc.isActive?`<button type="button" class="btn p" onclick="openCreateMonthlyPlanModal()">+ Create Monthly Plan</button>`:''}
   </div>`;
  }else{
   plansContent=PLAT_UI.plans.map(plan=>{
    const monthName=PLAN_MONTHS_FULL[(Number(plan.month)||1)-1]||`Month ${plan.month}`;
    const rawItems=PLAT_UI.itemsByPlanId[plan.id]||[];
    const filteredItems=rawItems.filter(it=>{
     const tUp=String(it.type||'').toUpperCase();
     if(tf!=='all'&&tUp!==tf)return false;
     if(q&&!`${it.title||''} ${it.type||''} ${it.caption||''} ${it.notes||''}`.toLowerCase().includes(q))return false;
     return true;
    });
    const planCamps=getPlanCampaignsList(plan.id);
    const nextStatuses=allowedNextPlanStatuses(plan.status,S.role);
    return `<div class="card plat-plan-card">
     <div class="plat-plan-head">
      <div>
       <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="tag lc">${esc(monthName)} ${esc(plan.year)}</span>
        ${pill(plan.status||'DRAFT')}
        <span class="mute" style="font-size:12px">${rawItems.length} item${rawItems.length===1?'':'s'}</span>
       </div>
       <h3 style="margin:8px 0 2px;font-size:18px"><a class="lk" onclick="openD({t:'plan',id:${Number(plan.id)}})">${esc(plan.title)}</a></h3>
       ${plan.monthlyGoals?`<p class="mute" style="margin:4px 0 0;font-size:13px"><b>Goals:</b> ${esc(plan.monthlyGoals)}</p>`:''}
       ${plan.notes?`<p class="mute" style="margin:4px 0 0;font-size:13px"><b>Notes:</b> ${esc(plan.notes)}</p>`:''}
       ${planCamps.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${planCamps.map((c,ci)=>`<span class="tag lc" style="cursor:pointer" onclick="openD({t:'camp',p:${Number(plan.id)},n:${ci}})">${esc(c.name)}</span>`).join('')}</div>`:''}
      </div>
      <div class="ra" style="align-items:center;flex-wrap:wrap">
       ${nextStatuses.map(ns=>`<button type="button" class="btn sm ${ns==='APPROVED'?'p':ns==='NEEDS_CHANGES'?'dg':''}" onclick="transitionMonthlyPlanStatus(${Number(plan.id)},'${ns}')">${esc(planStatusActionLabel(ns))}</button>`).join('')}
       ${canPlan?`<button type="button" class="btn sm" onclick="openCreateMonthlyPlanModal(${Number(plan.id)})">Edit plan</button><button type="button" class="btn sm dg" onclick="confirmDeleteMonthlyPlan(${Number(plan.id)})">Delete</button>`:''}
      </div>
     </div>
     <div class="plat-items-head">
      <b>Content Items (${filteredItems.length}${filteredItems.length!==rawItems.length?` of ${rawItems.length}`:''})</b>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
       ${canItem?`<button type="button" class="btn sm" onclick="newCamp(${Number(plan.id)})">+ Campaign</button><button type="button" class="btn sm p" onclick="openContentItemModal(${Number(plan.id)})">+ Add Content Item</button>`:''}
      </div>
     </div>
     ${PLAT_UI.itemsLoading&&!rawItems.length?`<div class="sk" style="width:70%"></div>`:filteredItems.length?`<div class="tw"><table>
      <thead><tr>
       <th scope="col">Scheduled</th>
       <th scope="col">Type</th>
       <th scope="col">Title</th>
       <th scope="col">Caption / Tone</th>
       <th scope="col">Assignment</th>
       <th scope="col">Review</th>
       <th scope="col">Publishing</th>
       ${(canItem||canAssign)?'<th scope="col"></th>':''}
      </tr></thead>
      <tbody>${filteredItems.map(it=>{
       const assignInfo=getItemAssignmentInfo(it);
       return `<tr>
       <td><span class="mono">${esc(formatShortDate(it.scheduledDate))}</span></td>
       <td><span class="tag">${esc(String(it.type||'POST').toUpperCase())}</span></td>
       <td><b><a class="lk" onclick="openD({t:'item',id:${Number(it.id)}})">${esc(it.title)}</a></b>${it.campaign?.name?`<div class="mute" style="font-size:11px">${esc(it.campaign.name)}</div>`:''}</td>
       <td class="mute" style="max-width:240px;font-size:12px">${esc(it.caption||it.toneOfVoice||'—')}</td>
       <td>
        <div class="plat-assign-summary">
         <div><span class="mute">Production:</span> <b>${esc(assignInfo.productionName)}</b></div>
         <div><span class="mute">Reviewer:</span> <b>${esc(assignInfo.reviewerName)}</b></div>
        </div>
       </td>
       <td>${pill(it.clientReviewStatus||'NOT_READY')}</td>
       <td>${pill(it.publishStatus||'NOT_PUBLISHED')}</td>
       ${(canItem||canAssign)?`<td><div class="ra">${canAssign?`<button type="button" class="btn sm" onclick="assignItemTasks(${Number(it.id)})">Assign to</button>`:''}${canItem?`<button type="button" class="btn sm" onclick="openContentItemModal(${Number(plan.id)},${Number(it.id)})">Edit</button><button type="button" class="btn sm dg" onclick="confirmDeleteContentItem(${Number(plan.id)},${Number(it.id)})">Delete</button>`:''}</div></td>`:''}
      </tr>`;
      }).join('')}</tbody>
     </table></div>`:`<p class="mute" style="margin:6px 0 0;font-size:13px">${rawItems.length?'No content items match the selected filter.':'No content items in this monthly plan yet.'}</p>`}
    </div>`;
   }).join('');
  }
  bodyHtml=platformSummary+inactiveNotice+plansHeader+plansContent;
 }

 return headerHtml+selectorBar+bodyHtml;
}
const FL={reference:'Reference',toneOfVoice:'Tone of voice',caption:'Caption',notes:'Notes'};
function resolveItemAndBrand(itemId){
 const numId=Number(itemId);
 for(const plan of (PLAT_UI.plans||[])){
  const list=PLAT_UI.itemsByPlanId[plan.id]||[];
  const hit=list.find(x=>Number(x.id)===numId);
  if(hit)return {item:hit,plan,brandName:PLAT_UI.brandName||plan.brand?.name||S.brand||'',brandId:PLAT_UI.brandId||plan.brandId||null};
 }
 const f=fItem(numId);
 if(f){
  const [it,p]=f;
  return {item:it,plan:p,brandName:p.brand||PLAT_UI.brandName||S.brand||'',brandId:p.brandId||PLAT_UI.brandId||null};
 }
 return null;
}
function assignItemTasks(id){
 if(!canAssignItems())return toast('Only Admins and Account Managers can assign content items.');
 const ctx=resolveItemAndBrand(id);
 if(!ctx)return;
 const {item,brandName,brandId}=ctx;
 const bRec=getBrandRecord(brandId||brandName);
 const teamName=bRec?.teamId&&bRec.teamId!=='—'?bRec.teamId:'';
 const teamMembers=getBrandTeamMembers(bRec||brandId||brandName);
 const reviewerMembers=[...teamMembers];
 if(bRec?.accountManagerServerId&&bRec?.accountManagerId&&bRec.accountManagerId!=='—'){
  const amUid=Number(bRec.accountManagerServerId);
  if(!reviewerMembers.some(m=>Number(m.id)===amUid)){
   reviewerMembers.unshift({id:amUid,fullName:bRec.accountManagerId,roleName:'ACCOUNT_MANAGER'});
  }
 }
 const assignInfo=getItemAssignmentInfo(item);
 const isSelectedMember=(m,targetId,targetName)=>{
  if(targetId&&m.id&&Number(m.id)===Number(targetId))return true;
  if(targetName&&targetName!=='Unassigned'&&String(m.fullName).toLowerCase()===String(targetName).toLowerCase())return true;
  return false;
 };
 modal(`<div class="dlg">
  <h2>Assign Content Item</h2>
  <p class="mute" style="margin:0 0 16px">“${esc(item.title)}” · ${esc(brandName)}${teamName?` (${esc(teamName)})`:''}</p>
  <div id="assign-modal-err" class="note er" style="display:none;margin:0 0 14px"></div>
  ${!teamMembers.length?`<div class="note wn" style="margin:0 0 14px"><b>ⓘ</b><span>No active team members found for ${esc(teamName||brandName)}. Assign a team with members to this brand first.</span></div>`:''}
  <div class="pg">
   <div class="fl">
    <label>Production</label>
    <select id="at-creator">
     <option value="">Select team member…</option>
     ${teamMembers.map(m=>`<option value="${esc(m.id??m.fullName)}" data-name="${esc(m.fullName)}" ${isSelectedMember(m,assignInfo.productionUserId,assignInfo.productionName)?'selected':''}>${esc(m.fullName)}</option>`).join('')}
    </select>
   </div>
   <div class="fl">
    <label>Reviewer</label>
    <select id="at-reviewer">
     <option value="">Select team member…</option>
     ${reviewerMembers.map(m=>`<option value="${esc(m.id??m.fullName)}" data-name="${esc(m.fullName)}" ${isSelectedMember(m,assignInfo.reviewerUserId,assignInfo.reviewerName)?'selected':''}>${esc(m.fullName)}</option>`).join('')}
    </select>
   </div>
  </div>
  <div class="ft">
   <button class="btn" onclick="closeM()">Cancel</button>
   <button class="btn p" id="at-submit" onclick="saveItemTasks(${Number(item.id||item._id)})">Save Assignment</button>
  </div>
 </div>`);
}
async function saveItemTasks(id){
 if(!canAssignItems())return toast('Only Admins and Account Managers can assign content items.');
 const dlg=$('.ov .dlg');if(!dlg||dlg._busy)return;
 const errBox=document.getElementById('assign-modal-err');
 if(errBox)errBox.style.display='none';
 const creatorSel=$('#at-creator');
 const reviewerSel=$('#at-reviewer');
 const creatorVal=(creatorSel?.value||'').trim();
 const reviewerVal=(reviewerSel?.value||'').trim();
 if(!creatorVal&&!reviewerVal){
  showModalBannerError('assign-modal-err','Select at least a Production or Reviewer team member.');
  return;
 }
 const ctx=resolveItemAndBrand(id);
 if(!ctx)return;
 const {item,plan,brandName,brandId}=ctx;
 const bRec=getBrandRecord(brandId||brandName);
 const teamMembers=getBrandTeamMembers(bRec||brandId||brandName);
 const resolveMember=val=>{
  if(!val)return null;
  const num=Number(val);
  if(Number.isSafeInteger(num)&&num>0){
   return teamMembers.find(m=>Number(m.id)===num)||API_CACHE.usersByIdObj?.[num]||{id:num,fullName:API_CACHE.usersById[num]||String(val),roleName:''};
  }
  return teamMembers.find(m=>m.fullName===val)||{id:API_CACHE.usersByName[val]||null,fullName:val,roleName:''};
 };
 const creatorMember=resolveMember(creatorVal);
 const reviewerMember=resolveMember(reviewerVal);
 const itemId=Number(item._id||item.id);
 const assignInfo=getItemAssignmentInfo(item);
 const btn=$('#at-submit');
 dlg._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Saving…'}

 if(isLiveApi()&&itemId){
  try{
   const cId=creatorMember?.id?Number(creatorMember.id):null;
   const rId=reviewerMember?.id?Number(reviewerMember.id):null;
   let cTaskResult=null;
   let rTaskResult=null;
   const hasExistingTasks=Boolean(assignInfo.creationTaskId||assignInfo.reviewTaskId);

   if(!hasExistingTasks){
    const reviewerIsAmOrAdmin=reviewerMember&&['ACCOUNT_MANAGER','ADMIN'].includes(String(reviewerMember.roleName||'').toUpperCase());
    const postBody={};
    if(cId)postBody.creationAssigneeId=cId;
    if(rId&&reviewerIsAmOrAdmin)postBody.reviewerId=rId;
    const assigned=await apiCall(`/tasks/content-items/${encodeURIComponent(itemId)}/assign`,{
     method:'POST',
     body:postBody,
    });
    cTaskResult=assigned?.creationTask||null;
    rTaskResult=assigned?.reviewTask||null;
    if(rId&&!reviewerIsAmOrAdmin&&rTaskResult?.id){
     rTaskResult=await apiCall(`/tasks/${encodeURIComponent(rTaskResult.id)}`,{
      method:'PATCH',
      body:{assignedTo:rId},
     });
    }
   }else{
    const [cRes,rRes]=await Promise.all([
     (cId&&assignInfo.creationTaskId)?apiCall(`/tasks/${encodeURIComponent(assignInfo.creationTaskId)}`,{method:'PATCH',body:{assignedTo:cId}}):Promise.resolve(null),
     (rId&&assignInfo.reviewTaskId)?apiCall(`/tasks/${encodeURIComponent(assignInfo.reviewTaskId)}`,{method:'PATCH',body:{assignedTo:rId}}):Promise.resolve(null),
    ]);
    cTaskResult=cRes;
    rTaskResult=rRes;
   }

   PLAT_UI.tasksByItemId=PLAT_UI.tasksByItemId||{};
   const entry=PLAT_UI.tasksByItemId[itemId]||(PLAT_UI.tasksByItemId[itemId]={creationTask:null,reviewTask:null});
   if(cTaskResult||cId){
    const finalCId=Number(cTaskResult?.assignedTo||cId||0)||null;
    const finalCName=cTaskResult?.assignee?.fullName||creatorMember?.fullName||API_CACHE.usersById[finalCId]||entry.creationTask?.assigneeName||'Unassigned';
    entry.creationTask={id:Number(cTaskResult?.id||assignInfo.creationTaskId||0)||null,assignedTo:finalCId,assigneeName:finalCName,status:cTaskResult?.status||entry.creationTask?.status||'TODO'};
   }
   if(rTaskResult||rId){
    const finalRId=Number(rTaskResult?.assignedTo||rId||0)||null;
    const finalRName=rTaskResult?.assignee?.fullName||reviewerMember?.fullName||API_CACHE.usersById[finalRId]||entry.reviewTask?.assigneeName||'Unassigned';
    entry.reviewTask={id:Number(rTaskResult?.id||assignInfo.reviewTaskId||0)||null,assignedTo:finalRId,assigneeName:finalRName,status:rTaskResult?.status||entry.reviewTask?.status||'TODO'};
   }
  }catch(err){
   dlg._busy=false;
   if(btn){btn.disabled=false;btn.textContent='Save Assignment'}
   showModalBannerError('assign-modal-err',err?.message||'Could not save assignment.');
   return;
  }
 }else{
  PLAT_UI.tasksByItemId=PLAT_UI.tasksByItemId||{};
  const entry=PLAT_UI.tasksByItemId[itemId]||(PLAT_UI.tasksByItemId[itemId]={creationTask:null,reviewTask:null});
  if(creatorMember){
   entry.creationTask={id:assignInfo.creationTaskId||(++IDN),assignedTo:creatorMember.id,assigneeName:creatorMember.fullName,status:'TODO'};
  }
  if(reviewerMember){
   entry.reviewTask={id:assignInfo.reviewTaskId||(++IDN),assignedTo:reviewerMember.id,assigneeName:reviewerMember.fullName,status:'TODO'};
  }
 }

 const updatedEntry=PLAT_UI.tasksByItemId[itemId]||{};
 if(updatedEntry.creationTask?.assigneeName){
  item.assignee=updatedEntry.creationTask.assigneeName;
  item.productionAssignee=updatedEntry.creationTask.assigneeName;
 }
 if(updatedEntry.reviewTask?.assigneeName){
  item.reviewerAssignee=updatedEntry.reviewTask.assigneeName;
 }
 const f=fItem(itemId);
 if(f?.[0]){
  if(updatedEntry.creationTask?.assigneeName){
   f[0].assignee=updatedEntry.creationTask.assigneeName;
   f[0].productionAssignee=updatedEntry.creationTask.assigneeName;
  }
  if(updatedEntry.reviewTask?.assigneeName){
   f[0].reviewerAssignee=updatedEntry.reviewTask.assigneeName;
  }
 }
 const schedDate=item.date||(item.scheduledDate?String(item.scheduledDate).slice(0,10):TODAY);
 const creationPlanned=schedDate?shiftDays(schedDate,-2):TODAY;
 const reviewPlanned=schedDate?shiftDays(schedDate,-1):shiftDays(TODAY,1);
 const taskCtx=[item.platform||'—',plan?.title||'—',item.campaign||'—',item.title];
 if(updatedEntry.creationTask?.assigneeName){
  const cTaskId=Number(updatedEntry.creationTask.id||0);
  const cUid=Number(updatedEntry.creationTask.assignedTo||0)||null;
  const existingTk=TK.find(t=>t.kind==='CREATION'&&((cTaskId&&Number(t._id||t.id)===cTaskId)||Number(t.contentItemId)===itemId));
  if(existingTk){
   existingTk.assignee=updatedEntry.creationTask.assigneeName;
   existingTk.assignedTo=cUid;
   existingTk.assigneeId=cUid;
   existingTk.contentItemId=itemId;
   syncSingleTaskCache(existingTk);
  }else{
   const newTk=mk(cTaskId||(++IDN),'Create: '+item.title,'CREATION','TODO',item.priority||'MEDIUM',updatedEntry.creationTask.assigneeName,MEN[S.role],brandName,taskCtx,creationPlanned,creationPlanned,'Content creation task for '+item.title);
   newTk.contentItemId=itemId;
   newTk.assignedTo=cUid;
   newTk.assigneeId=cUid;
   TK.unshift(newTk);
   syncSingleTaskCache(newTk);
  }
 }
 if(updatedEntry.reviewTask?.assigneeName){
  const rTaskId=Number(updatedEntry.reviewTask.id||0);
  const rUid=Number(updatedEntry.reviewTask.assignedTo||0)||null;
  const existingRev=TK.find(t=>t.kind==='REVIEW'&&((rTaskId&&Number(t._id||t.id)===rTaskId)||Number(t.contentItemId)===itemId));
  if(existingRev){
   existingRev.assignee=updatedEntry.reviewTask.assigneeName;
   existingRev.assignedTo=rUid;
   existingRev.assigneeId=rUid;
   existingRev.contentItemId=itemId;
   syncSingleTaskCache(existingRev);
  }else{
   const newRev=mk(rTaskId||(++IDN),'Review: '+item.title,'REVIEW','TODO',item.priority||'MEDIUM',updatedEntry.reviewTask.assigneeName,MEN[S.role],brandName,taskCtx,reviewPlanned,reviewPlanned,'Review task for '+item.title,updatedEntry.creationTask?.id||null);
   newRev.contentItemId=itemId;
   newRev.assignedTo=rUid;
   newRev.assigneeId=rUid;
   TK.unshift(newRev);
   syncSingleTaskCache(newRev);
  }
 }
 closeM();
 toast('Assignment saved');
 view(false);
}
let itemDet=function(id){const f=fItem(id);if(!f)return null;const[i,p]=f,
 pi=D.platform.rows.findIndex(r=>r.brandId===p.brand&&r.accountName===i.platform),c=p.campaigns.findIndex(x=>x.name===i.campaign),
 det=['reference','toneOfVoice',...(FS[i.type]||[]).map(x=>x[0]),'notes'].filter(k=>i[k]).map(k=>[esc(FL[k]||k),esc(i[k]).replace(/\n/g,'<br>')]);
 const assignInfo=getItemAssignmentInfo(i);
 const canAssign=canAssignItems();
 const topAct=canAssign?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn p" onclick="assignItemTasks(${i.id})">Assign to</button></div>`:'';
 return dp(esc(i.title),`<span class="tag">${esc(i.type)}</span>`+SP(i.stage||'DRAFT')+pill(i.priority),kvh([['Brand',esc(p.brand)],['Platform',pi>=0?`<a class="lk" onclick="openD({t:'row',k:'platform',i:${pi}})">${esc(i.platform)}</a>`:'—'],['Content plan',esc(p.title)],['Campaign',c>=0?`<a class="lk" onclick="openD({t:'camp',p:${p.id},n:${c}})">${esc(i.campaign)}</a>`:'—'],['Scheduled',`<span class="mono">${esc(i.date||'—')}</span>`],['Production',esc(assignInfo.productionName)],['Reviewer',esc(assignInfo.reviewerName)],['Priority',pill(i.priority)]]),
 `<div class="card" style="margin-top:16px"><h2 style="margin-bottom:8px">${esc(lab(i.type))} details</h2>${det.length?`<dl class="kv" style="margin:12px 0 0">${kvh(det)}</dl>`:'<p class="mute" style="margin:0">No details filled in yet.</p>'}</div>`,topAct)};

/* ===== v7: brands as cards, richer Creative dashboard ===== */
S.bv='rows';
const _lp=listPage;
listPage=function(k){if(k!=='brands'||S.role==='client')return _lp(k);
 const tg=`<div class="seg" role="group" aria-label="View layout" style="width:max-content;margin:0 0 16px">${[['rows','☰ Rows'],['cards','▦ Cards']].map(x=>`<button class="${S.bv===x[0]?'on':''}" aria-pressed="${S.bv===x[0]}" onclick="S.bv='${x[0]}';view(false)">${x[1]}</button>`).join('')}</div>`,h=_lp(k);
 if(S.bv==='rows'){const n=h.indexOf('<div class="card"');return n<0?h+tg:h.slice(0,n)+tg+h.slice(n)}
 const E=D.brands,q=S.q.toLowerCase(),bg=['var(--lilac)','var(--peach)','var(--sky)','var(--mint)'],
 bs=canSeeBrandFilters()?(S.bf||'all'):'all',bt=canSeeBrandFilters()?(S.btf||'all'):'all',
 L=E.rows.map((r,i)=>({r,i})).filter(({r})=>isBrandVisibleToCurrentRole(r)).filter(({r})=>(bs==='all'||r.status===bs)&&(bt==='all'||r.teamId===bt)).filter(({r})=>JSON.stringify(Object.values(r)).toLowerCase().includes(q));
 const filterHtml=canSeeBrandFilters()?`<div class="tb2" style="margin:0 0 16px"><select aria-label="Filter brands by status" onchange="S.bf=this.value;view(false)"><option value="all" ${bs==='all'?'selected':''}>All statuses</option>${['ACTIVE','ONBOARDING','ARCHIVED'].map(x=>`<option value="${x}" ${bs===x?'selected':''}>${lab(x)}</option>`).join('')}</select><select aria-label="Filter brands by team" onchange="S.btf=this.value;view(false)"><option value="all" ${bt==='all'?'selected':''}>All teams</option>${T.map(x=>`<option value="${esc(x)}" ${bt===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`:'';
 return head(E,can(k),k)+filterHtml+tg+(L.length?`<div class="cards">${L.map(({r,i})=>{const np=D.platform.rows.filter(x=>x.brandId===r.name).length,pc=PLANS.filter(p=>p.brand===r.name).length;
 return `<div class="card tc" style="cursor:pointer" onclick="act('brands',${i},'view')"><div style="display:flex;gap:12px;align-items:center"><div class="av" style="width:48px;height:48px;border-radius:14px;background:${bg[i%4]};font-size:15px">${esc(r.name.split(' ').map(x=>x[0]).join('').slice(0,2))}</div><div style="min-width:0;flex:1"><b style="font-size:16px">${esc(r.name)}</b><div class="mute" style="font-size:12px">${esc(r.industry)}</div></div>${pill(r.status)}</div><div class="mute" style="font-size:12px">Team: <b style="color:var(--ink)">${esc(r.teamId)}</b><br>Account manager: <b style="color:var(--ink)">${esc(r.accountManagerId)}</b></div><div class="dash" style="margin:2px 0"></div><div><span class="tag">${np} platform${np===1?'':'s'}</span><span class="tag">${pc} plan${pc===1?'':'s'}</span></div></div>`}).join('')}</div>`:'<div class="card empty"><h2>No brands match</h2></div>')};
function empExtra(){const me=MEN[S.role],cc=S.role==='cc',u=D.users.rows.find(x=>x.fullName===me)||{},ts=[...new Set([u.teamId,...T.filter(t=>TX[t]&&TX[t].lead===me)])].filter(t=>t&&TX[t]),
 mine=TK.filter(t=>t.assignee===me&&!DONE4.includes(t.status)),
 bl=D.brands.rows.map(b=>({b,tb:ts.includes(b.teamId),n:mine.filter(t=>t.brand===b.name).length})).filter(x=>x.tb||x.n);
 return `<div class="g2" style="grid-template-columns:1fr 1.4fr;margin-top:20px"><div class="card"><h2 style="margin-bottom:8px">My teams</h2>${ts.map(n=>{const i=tinfo(n),x=TX[n];return `<div style="padding:14px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${esc(n)}</b><span class="pill ${i.o>2?'wn':'ok'}">${i.o} open tasks</span></div><div class="mute" style="font-size:12px;margin:4px 0 8px">${esc(x.desc)} · Lead: ${esc(x.lead)}</div><div class="avs">${i.m.slice(0,6).map(m=>`<div class="av" title="${esc(m.fullName)}">${esc(ini2(m.fullName))}</div>`).join('')}</div><button class="btn sm t" style="margin-top:10px" onclick="openD({t:'team',n:decodeURIComponent('${encodeURIComponent(n)}')})">View team</button></div>`}).join('')||'<p class="mute">You are not in a team yet.</p>'}</div>
 <div class="card"><h2 style="margin-bottom:12px">My brands</h2>${bl.length?`<div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${bl.map(({b,tb,n})=>`<div style="border:1px solid var(--line);border-radius:16px;padding:14px;${cc?'cursor:pointer':''}" ${cc?`onclick="S.det=null;S.page='brands';S.brand=decodeURIComponent('${encodeURIComponent(b.name)}');S.sub=null;S.q='';render(false)"`:''}><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${esc(b.name)}</b>${pill(b.status)}</div><div class="mute" style="font-size:12px">${esc(b.industry)}</div><div style="margin-top:10px"><span class="tag ${tb?'lc':'pe'}">${tb?'Team brand':'Assigned to you'}</span></div><div class="mute" style="font-size:12px;margin-top:6px">${n} open task${n===1?'':'s'} for you</div></div>`).join('')}</div>`:'<p class="mute">No brands yet.</p>'}</div></div>`}
const _pd=PAGES.dashboard;PAGES.dashboard=()=>{const h=_pd();if(S.role!=='emp'&&S.role!=='cc')return h;const m='</p></div></div>',n=h.indexOf(m)+m.length;return n<m.length?h:h.slice(0,n)+empExtra().replace('margin-top:20px','margin:0 0 20px')+h.slice(n)};

/* ===== v8: admin can edit / delete teams ===== */
function teamEdit(i){const n=T[i],x=TX[n],inf=tinfo(n),U=D.users.rows.filter(u=>u.roleId!=='Client').map(u=>u.fullName),
 ck=(c,l,on)=>`<div class="ck">${l.map(v=>`<label><input type="checkbox" data-${c}="${esc(v)}" ${on.includes(v)?'checked':''}>${esc(v)}</label>`).join('')}</div>`;
 modal(`<div class="dlg"><h2>Edit team</h2><p class="mute" style="margin:0 0 16px">Update the name, lead, members and brands.</p><div class="fl"><label>Team name *</label><input id="te1" value="${esc(n)}"></div><div class="fl"><label>Description</label><textarea id="te2">${esc(x.desc==='—'?'':x.desc)}</textarea></div><div class="fl"><label>Team lead</label><select id="te3">${[...new Set([x.lead,...U])].map(u=>`<option value="${esc(u)}" ${u===x.lead?'selected':''}>${esc(u)}</option>`).join('')}</select></div><div class="fl"><label>Members</label>${ck('em',U,inf.m.map(u=>u.fullName))}</div><div class="fl"><label>Brands</label>${ck('eb',D.brands.rows.map(b=>b.name),inf.b.map(b=>b.name))}</div><div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="teamUpd(${i})">Save changes</button></div></div>`)}
let teamUpd=function(i){const dlg=$('.ov .dlg'),el1=$('#te1');if(!dlg||!el1||dlg._submitted)return;const o=T[i],n=el1.value.trim();if(!n)return toast('Team name is required');if(n!==o&&T.includes(n))return toast('That team already exists');
 dlg._submitted=true;const x=TX[o],ms=[...document.querySelectorAll('[data-em]:checked')].map(c=>c.dataset.em),bs=[...document.querySelectorAll('[data-eb]:checked')].map(c=>c.dataset.eb);
 x.lead=$('#te3').value;x.desc=$('#te2').value.trim()||'—';
 D.users.rows.forEach(u=>{if(ms.includes(u.fullName))u.teamId=n;else if(u.teamId===o)u.teamId='—'});
 D.brands.rows.forEach(b=>{if(bs.includes(b.name))b.teamId=n;else if(b.teamId===o)b.teamId='—'});
 if(n!==o){T[i]=n;TX[n]=x;delete TX[o]}
 if(S.det&&S.det.t==='team')S.det.n=n;closeM();toast('Team updated');view(false)};
const teamDel=i=>cfm('Delete the team “'+esc(T[i])+'”?',`teamRm(${i})`);
let teamRm=function(i){const n=T[i];D.users.rows.forEach(u=>{if(u.teamId===n)u.teamId='—'});D.brands.rows.forEach(b=>{if(b.teamId===n)b.teamId='—'});T.splice(i,1);delete TX[n];S.det=null;closeM();toast('Team deleted');view(false)};

/* ===== v9: workflow, review, client portal, requests, calendar, reports ===== */
const CLB='Lumen Skincare';
const STG={DRAFT:'Draft',IN_REVIEW:'Internal review',CHANGES_REQUESTED:'Changes requested',CLIENT_REVIEW:'Client review',APPROVED:'Approved',PUBLISHED:'Published'};
const TRN={DRAFT:['IN_REVIEW'],IN_REVIEW:['CLIENT_REVIEW','CHANGES_REQUESTED'],CHANGES_REQUESTED:['IN_REVIEW'],CLIENT_REVIEW:['APPROVED','CHANGES_REQUESTED'],APPROVED:['PUBLISHED'],PUBLISHED:[]};
const WHO={'DRAFT>IN_REVIEW':'cc,emp','IN_REVIEW>CLIENT_REVIEW':'am,admin','IN_REVIEW>CHANGES_REQUESTED':'am,admin','CHANGES_REQUESTED>IN_REVIEW':'cc,emp','CLIENT_REVIEW>APPROVED':'client','CLIENT_REVIEW>CHANGES_REQUESTED':'client','APPROVED>PUBLISHED':'am,admin'};
const BTN={IN_REVIEW:'Send to internal review',CLIENT_REVIEW:'Approve for client',APPROVED:'Approve',CHANGES_REQUESTED:'Request changes',PUBLISHED:'Record publishing'};
const SP=s=>`<span class="pill ${{APPROVED:'ok',PUBLISHED:'ok',IN_REVIEW:'wn',CLIENT_REVIEW:'wn',CHANGES_REQUESTED:'er',DRAFT:'lc'}[s]||''}">${esc(STG[s]||s)}</span>`;
const now=()=>new Date().toISOString().slice(0,16).replace('T',' ');
function findLinkedTasks(item){
 if(!item)return{creation:null,review:null};
 const itemId=Number(item._id||item.id||0);
 const match=t=>{
  const tItemId=Number(t.contentItemId||0);
  if(tItemId&&itemId)return tItemId===itemId;
  if(tItemId&&!itemId)return false;
  if(typeof isLiveApi==='function'&&isLiveApi())return false;
  const cleanTaskTitle=String(t.title||'').replace(/^(Create|Review|Modify|Publish):\s*/i,'').trim().toLowerCase();
  const cleanItemTitle=String(item.title||'').trim().toLowerCase();
  return ((t.ctx||[]).includes(item.title))||Boolean(cleanItemTitle&&cleanTaskTitle===cleanItemTitle);
 };
 const creation=TK.find(t=>t.kind==='CREATION'&&match(t))||null;
 const review=TK.find(t=>t.kind==='REVIEW'&&(match(t)||(creation&&t.after===creation.id)))||null;
 return{creation,review};
}
function findItemForTask(task){
 if(!task)return null;
 const all=PLANS.flatMap(p=>p.items.map(i=>[i,p]));
 const tItemId=Number(task.contentItemId||0);
 if(tItemId){
  return all.find(([i])=>Number(i._id||i.id)===tItemId)||null;
 }
 if(typeof isLiveApi==='function'&&isLiveApi())return null;
 const cleanTitle=String(task.title||'').replace(/^(Create|Review|Modify|Publish):\s*/i,'').trim().toLowerCase();
 return all.find(([i])=>(task.ctx||[]).includes(i.title)||(cleanTitle&&String(i.title||'').trim().toLowerCase()===cleanTitle))||null;
}
const isAuthorizedReviewer=i=>{
 const {review}=findLinkedTasks(i);
 return Boolean(review&&review.assignee===MEN[S.role]);
};
const can2=(i,t)=>{
 if(!(TRN[i.stage]||[]).includes(t))return false;
 if((WHO[i.stage+'>'+t]||'').split(',').includes(S.role))return true;
 if(i.stage==='IN_REVIEW'&&(t==='CLIENT_REVIEW'||t==='CHANGES_REQUESTED')&&isAuthorizedReviewer(i))return true;
 return false;
};
let ens=function(){PLANS.forEach(p=>p.items.forEach(i=>{i.stage=i.stage||({REVIEW:'IN_REVIEW',APPROVED:'APPROVED'}[i.status])||'DRAFT';i.v=i.v||1;i.comments=i.comments||[];i.hist=i.hist||[]}))};
ens();PLANS[0].items[0].stage='IN_REVIEW';PLANS[0].items[1].stage='CLIENT_REVIEW';
function logH(i,a,r){i.hist.push({at:now(),by:ME[S.role][0],role:ROLES[S.role],a,r:r||'',v:i.v})}
const note=(t,b,int,to,link)=>{const item={title:t+(b?' · '+b:''),brand:b||'',createdAt:'Just now',isRead:false,internal:!!int,to,link:link||{k:'tasks'}};D.notifications.rows.unshift(item);saveStoredNotif(item);if(typeof updateNotifBadgeDom==='function')updateNotifBadgeDom()};const rl=n=>Object.keys(MEN).find(k=>MEN[k]===n);
let CHANGE_REQS=[];
function loadItemRevisions(id){
 const f=fItem(id);if(!f)return;
 const [it]=f;
 if(!it?._id||it._revsLoading||!getApiToken()||S.offlineMode)return;
 it._revsLoading=true;
 apiCall('/content-items/'+it._id+'/revisions').then(res=>{
  const list=Array.isArray(res)?res:(res?.revisions||[]);
  if(list.length){
   const mapped=list.map(r=>({
    _id:r.id,
    v:r.revisionNumber||1,
    at:r.createdAt?String(r.createdAt).slice(0,16).replace('T',' '):now(),
    by:r.creator?.fullName||'',
    reason:r.changeReason||r.source||'',
    s:{title:r.title,type:r.type,date:r.scheduledDate?String(r.scheduledDate).slice(0,10):'',caption:r.caption||'',notes:r.notes||r.submissionNotes||'',reference:r.reference||'',materialUrl:r.materialUrl||r.submissionUrl||'',toneOfVoice:r.toneOfVoice||''}
   }));
   it.vers=mapped;
   const latestUrl=mapped[0]?.s?.materialUrl||'';
   if(latestUrl&&!it.link&&!it.materialUrl){it.link=latestUrl;it.materialUrl=latestUrl}
   const maxV=Math.max(it.v||1,...mapped.map(x=>x.v||1));
   it.v=maxV;
   it._revsLoaded=true;
   if(S.det&&S.det.t==='item'&&S.det.id===id)view(false);
  }
 }).catch(()=>{}).finally(()=>{it._revsLoading=false});
}
async function viewRevisionSnapshot(itemId,revId){
 const f=fItem(itemId);if(!f)return;
 const [it]=f;
 let snap=(it.vers||[]).find(x=>String(x._id)===String(revId)||String(x.v)===String(revId));
 if(it._id&&revId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const restoreBtn=setBtnBusy(resolveActionBtn(),'Loading…');
  try{
   const res=await apiCall(`/content-items/${it._id}/revisions/${revId}`);
   const r=res?.revision||res;
   if(r){
    snap={_id:r.id,v:r.revisionNumber||snap?.v||1,at:r.createdAt?String(r.createdAt).slice(0,16).replace('T',' '):now(),by:r.creator?.fullName||'',reason:r.changeReason||r.source||'',s:{title:r.title,type:r.type,date:r.scheduledDate?String(r.scheduledDate).slice(0,10):'',caption:r.caption||'',notes:r.notes||'',reference:r.reference||'',materialUrl:r.materialUrl||'',toneOfVoice:r.toneOfVoice||''}};
   }
  }catch(err){if(err?.message)toast(err.message)}
  finally{restoreBtn()}
 }
 if(!snap)return toast('Revision snapshot not found');
 modal(`<div class="dlg" style="max-width:620px"><h2>Revision snapshot — Version ${esc(snap.v)}</h2><p class="mute" style="margin:0 0 14px">${esc(snap.at)}${snap.by?' · '+esc(snap.by):''}${snap.reason?' · '+esc(snap.reason):''}</p><dl class="kv" style="margin:0">${kvh(Object.entries(snap.s||{}).filter(([,v])=>v&&typeof v!=='object').map(([k,v])=>[esc(FL[k]||k),esc(v).replace(/\n/g,'<br>')]))}</dl><div class="ft"><button class="btn p" onclick="closeM()">Close</button></div></div>`);
}
function loadItemPublishing(id){
 const f=fItem(id);if(!f)return;
 const [it]=f;
 if(!it?._id||it._pubLoading||!getApiToken()||S.offlineMode)return;
 it._pubLoading=true;
 apiCall('/content-items/'+it._id+'/publishing').then(res=>{
  const p=res?.publishing||res;
  if(!p||!p.publishStatus)return;
  const st=String(p.publishStatus).toUpperCase();
  it.publishStatus=st;
  if(st!=='NOT_PUBLISHED'||p.publishUrl||p.publishNotes||p.publishedAt){
   it.pub={status:st,d:p.publishedAt?String(p.publishedAt).slice(0,10):'',u:p.publishUrl||'',n:p.publishNotes||'',by:p.publisher?.fullName||''};
  }
  if(st==='PUBLISHED')it.stage='PUBLISHED';
  it._pubLoaded=true;
  if(S.det&&S.det.t==='item'&&S.det.id===id)view(false);
 }).catch(()=>{}).finally(()=>{it._pubLoading=false});
}
async function mv(id,to,reason){
 const f=fItem(id);if(!f)return;
 const [i,p]=f;
 if(i._mvBusy)return;
 if(!can2(i,to))return toast('That transition isn’t allowed');
 const prevStage=i.stage;
 const isClientReview=S.role==='client'&&prevStage==='CLIENT_REVIEW'&&(to==='APPROVED'||to==='CHANGES_REQUESTED');
 const isInternalReviewDecision=prevStage==='IN_REVIEW'&&(to==='CLIENT_REVIEW'||to==='CHANGES_REQUESTED');
 const isSendToInternal=(prevStage==='DRAFT'||prevStage==='CHANGES_REQUESTED')&&to==='IN_REVIEW';
 const linked=findLinkedTasks(i);
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Updating…');
 i._mvBusy=true;

 if(isClientReview&&i._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   const res=await apiCall('/content-items/'+i._id+'/client-review',{
    method:'POST',
    body:{decision:to==='APPROVED'?'APPROVE':'REQUEST_CHANGES',notes:to==='CHANGES_REQUESTED'?(reason||''):null}
   });
   if(res?.changeRequest){
    const cr=res.changeRequest;
    CHANGE_REQS.unshift({
     _id:cr.id,id:cr.id,contentItemId:cr.contentItemId,itemTitle:cr.contentItem?.title||i.title,
     brand:cr.brand?.name||p.brand,status:cr.status||'PENDING',
     clientNotes:cr.clientNotes||reason||'',accountManagerNotes:cr.accountManagerNotes||'',
     createdAt:cr.createdAt?String(cr.createdAt).slice(0,16).replace('T',' '):now()
    });
   }
  }catch(err){
   i._mvBusy=false;
   restoreBtn();
   toast(err?.message||'Could not submit review decision');
   return;
  }
 }

 if(isInternalReviewDecision&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const targetTask=linked.review||linked.creation;
  if(targetTask?._id){
   try{
    await apiCall('/tasks/'+targetTask._id+'/review',{
     method:'PATCH',
     body:{decision:to==='CLIENT_REVIEW'?'COMPLETED':'NEEDS_CHANGES',notes:to==='CHANGES_REQUESTED'?(reason||null):null}
    });
   }catch(err){
    i._mvBusy=false;
    restoreBtn();
    toast(err?.message||'Could not submit internal review decision');
    return;
   }
  }
 }

 if(isSendToInternal&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  if(linked.creation?._id){
   const subUrl=safeUrl(i.link||i.materialUrl||linked.creation.submissionUrl||'');
   if(subUrl){
    try{
     await apiCall('/tasks/'+linked.creation._id+'/submit',{
      method:'POST',
      body:{submissionUrl:subUrl,submissionNotes:reason||i.notes||null}
     });
    }catch(err){
     i._mvBusy=false;
     restoreBtn();
     toast(err?.message||'Could not submit content for internal review');
     return;
    }
   }
  }
 }
 i._mvBusy=false;

 if(prevStage==='CHANGES_REQUESTED'&&to==='IN_REVIEW'){snapV(i);i.v=(i.v||1)+1}
 i.stage=to;
 if(isClientReview){
  i.clientReviewStatus=to==='APPROVED'?'APPROVED':'CHANGES_REQUESTED';
 }
 if(isInternalReviewDecision){
  if(to==='CLIENT_REVIEW'){
   i.clientReviewStatus='PENDING_CLIENT_REVIEW';
   const subUrl=linked.creation?.workLink||linked.creation?.submissionUrl||'';
   if(subUrl){i.link=subUrl;i.materialUrl=subUrl}
   if(!i.notes&&linked.creation?.submissionNotes)i.notes=linked.creation.submissionNotes;
   if(linked.creation)linked.creation.status='COMPLETED';
   if(linked.review)linked.review.status='COMPLETED';
  }else if(to==='CHANGES_REQUESTED'){
   i.clientReviewStatus='CHANGES_REQUESTED';
   if(linked.creation)linked.creation.status='NEEDS_CHANGES';
   if(linked.review){linked.review.status='NEEDS_CHANGES';if(reason)linked.review.desc=reason}
  }
 }
 if(isSendToInternal){
  if(linked.creation)linked.creation.status='SUBMITTED';
  if(linked.review){linked.review.status='IN_REVIEW';linked.review.eff=TODAY}
 }
 if(to==='APPROVED'){
  i.approvedAt=now();
  i.approvedBy=ME[S.role][0]+' ('+ROLES[S.role]+')';
 }else if(to==='CHANGES_REQUESTED'){
  i.approvedAt='';i.approvedBy='';
  if(reason)i.comments.push({at:now(),by:ME[S.role][0],role:ROLES[S.role],v:i.v,t:reason});
 }
 logH(i,STG[prevStage]+' → '+STG[to],reason);
 const notifyRoles=isClientReview&&to==='CHANGES_REQUESTED'?['am','admin']:{IN_REVIEW:['am','admin'],CLIENT_REVIEW:['client','cc','admin'],CHANGES_REQUESTED:['cc','emp','am','admin'],APPROVED:['am','cc','admin'],PUBLISHED:['client','cc','admin']}[to];
 note('“'+i.title+'” moved to '+STG[to].toLowerCase(),p.brand,!['CLIENT_REVIEW','APPROVED','PUBLISHED'].includes(to),notifyRoles,{k:'review',brand:p.brand});
 toast(prevStage==='CHANGES_REQUESTED'&&to==='IN_REVIEW'?'Submitted v'+i.v+' for internal review':'Moved to '+STG[to]);
 view(false);
}
function mvAsk(id,to){if(to!=='CHANGES_REQUESTED')return mv(id,to);const title=S.role==='client'?'Request changes from Account Manager':'Request changes';ask(title,[['reason','What needs to change? *','textarea']],v=>(v.reason||'').trim()?mv(id,to,v.reason.trim()):toast('A reason is required'))}
function cmt(id){ask('Add a comment',[['t','Comment','textarea']],v=>{if(!(v.t||'').trim())return;const[i]=fItem(id);i.comments.push({at:now(),by:ME[S.role][0],role:ROLES[S.role],v:i.v,t:v.t.trim()});view(false)})}
function setLink(id){ask('Attach external file link',[['u','File URL (Drive, Figma, Dropbox…)'],['notes','Text & Notes (optional)','textarea']],async v=>{const u=(v.u||'').trim(),n=(v.notes||'').trim();if(u&&!safeUrl(u))return toast('Use an http:// or https:// URL');const [i]=fItem(id);const prev={link:i.link,materialUrl:i.materialUrl,notes:i.notes};i.link=u;i.materialUrl=u;if(n)i.notes=n;if(i._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){try{await apiCall('/content-items/'+i._id,{method:'PATCH',body:{materialUrl:u||null,...(n?{notes:n}:{})}})}catch(err){Object.assign(i,prev);toast(err?.message||'Could not save link');return view(false)}}toast('External link saved (link only, file stays external)');view(false)})}
function pubRec(id){
 const f=fItem(id);if(!f)return;
 const [it]=f;
 if(it.stage!=='APPROVED'&&it.stage!=='PUBLISHED')return toast('Only client-approved content can have publishing recorded.');
 const curPub=it.pub||{};
 modal(`<div class="dlg"><h2>Record publishing (manual tracking)</h2><p class="mute" style="margin:0 0 14px">Manual publishing record for “${esc(it.title)}” — does not auto-post to social media.</p>
  <div class="pg">
   <div class="fl"><label>Publish status *</label><select id="pb-st">${['PUBLISHED','SCHEDULED','FAILED','NOT_PUBLISHED'].map(s=>`<option value="${s}" ${(curPub.status||'PUBLISHED')===s?'selected':''}>${lab(s)}</option>`).join('')}</select></div>
   <div class="fl"><label>Publish date</label><input id="pb-d" type="date" value="${esc(curPub.d||it.date||TODAY)}"></div>
   <div class="fl" style="grid-column:1/-1"><label>Post link (required when Published)</label><input id="pb-u" type="url" value="${esc(curPub.u||'')}" placeholder="https://instagram.com/p/…"></div>
   <div class="fl" style="grid-column:1/-1"><label>Notes</label><textarea id="pb-n" placeholder="Publishing notes…">${esc(curPub.n||'')}</textarea></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="confirmPubRec(${id})">Save publishing record</button></div>
 </div>`);
}
async function confirmPubRec(id){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const f=fItem(id);if(!f)return;
 const [i,p]=f;
 if(i.stage!=='APPROVED'&&i.stage!=='PUBLISHED')return toast('Content must be approved by the client before publishing.');
 const status=$('#pb-st')?.value||'PUBLISHED';
 const d=($('#pb-d')?.value||'').trim();
 const u=($('#pb-u')?.value||'').trim();
 const n=($('#pb-n')?.value||'').trim();
 if((i.publishStatus==='PUBLISHED'||i.pub?.status==='PUBLISHED')&&status!=='PUBLISHED')return toast('Published content cannot be reverted to an earlier status.');
 if(status==='PUBLISHED'&&(!u||!safeUrl(u)))return toast('Enter a valid http:// or https:// post link');
 if(u&&!safeUrl(u))return toast('Post link must start with http:// or https://');
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
 if(i._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   await apiCall('/content-items/'+i._id+'/publishing',{
    method:'PATCH',
    body:{publishStatus:status,publishUrl:u||null,publishedAt:status==='PUBLISHED'?(d?new Date(d).toISOString():new Date().toISOString()):null,publishNotes:n||null}
   });
  }catch(err){dlg._submitted=false;restoreBtn();return toast(err?.message||'Could not save publishing record')}
 }
 i.pub={status,d:d||'',u,n,by:MEN[S.role]||ROLES[S.role]};
 i.publishStatus=status;
 if(d)i.date=d;
 closeM();
 if(status==='PUBLISHED'&&i.stage!=='PUBLISHED'){
  await mv(id,'PUBLISHED');
 }else{
  logH(i,'Publishing status updated: '+lab(status),n||'');
  toast('Publishing status saved: '+lab(status));
  view(false);
 }
}
function resolveChangeReq(crId){
 const cr=CHANGE_REQS.find(x=>x.id===crId||x._id===crId);if(!cr)return;
 ask('Resolve change request & send back to client',[['notes','Account manager notes','textarea']],async v=>{
  const notes=(v.notes||'').trim();
  if(cr._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
   try{await apiCall('/client-change-requests/'+cr._id+'/resolve',{method:'PATCH',body:{notes:notes||null}})}
   catch(err){return toast(err?.message||'Could not resolve change request')}
  }
  cr.status='RESOLVED';cr.accountManagerNotes=notes;
  const f=allI().find(([it])=>it._id===cr.contentItemId||it.id===cr.contentItemId||it.title===cr.itemTitle);
  if(f){const[it]=f;it.stage='CLIENT_REVIEW';it.clientReviewStatus='PENDING_CLIENT_REVIEW';logH(it,'Change request resolved → Client review',notes);note('“'+it.title+'” is ready for your review again',f[1].brand,false,['client'],{k:'review'})}
  toast('Change request resolved · sent back to client');
  view(false);
 });
}
function forwardChangeReq(crId){
 const cr=CHANGE_REQS.find(x=>x.id===crId||x._id===crId);if(!cr)return;
 const brandMembers=(cr.brand&&cr.brand!=='—')?getBrandTeamMembers(cr.brand):[];
 const staffList=brandMembers.length
  ?brandMembers.map(m=>({id:m.id,fullName:m.fullName}))
  :[...new Set([...EMP,...D.users.rows.filter(u=>u.roleId!=='Client'&&u.isActive!==false).map(u=>u.fullName)])].map(name=>({id:API_CACHE.usersByName[name]||null,fullName:name}));
 const fItemMatch=allI().find(([it])=>it._id===cr.contentItemId||it.id===cr.contentItemId||it.title===cr.itemTitle);
 const linked=fItemMatch?findLinkedTasks(fItemMatch[0]):{creation:null};
 const defaultAssigneeId=linked.creation?.assignedTo||null;
 const defaultAssigneeName=linked.creation?.assignee||'';
 const defDate=new Date(Date.now()+3*864e5).toISOString().slice(0,10);
 modal(`<div class="dlg" data-forward-cr-id="${cr.id}"><h2>Forward change request to team</h2><p class="mute" style="margin:0 0 14px">“${esc(cr.itemTitle)}” — ${esc(cr.clientNotes)}</p>
  <div class="pg">
   <div class="fl"><label>Assign to</label><select id="fcr-to">${staffList.map(u=>{const sel=(defaultAssigneeId&&u.id&&Number(defaultAssigneeId)===Number(u.id))||(defaultAssigneeName&&u.fullName===defaultAssigneeName);return `<option value="${esc(u.fullName)}" data-user-id="${u.id||''}" ${sel?'selected':''}>${esc(u.fullName)}</option>`}).join('')}</select></div>
   <div class="fl"><label>Priority</label><select id="fcr-pr">${['LOW','MEDIUM','HIGH','URGENT'].map(p=>`<option value="${p}" ${p==='HIGH'?'selected':''}>${p}</option>`).join('')}</select></div>
   <div class="fl"><label>Planned deadline</label><input id="fcr-dl" type="date" value="${defDate}"></div>
   <div class="fl" style="grid-column:1/-1"><label>Instructions for team</label><textarea id="fcr-notes" placeholder="Additional guidance…"></textarea></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="confirmForwardChangeReq(${cr.id})">Forward &amp; create task</button></div>
 </div>`);
}
async function confirmForwardChangeReq(crId){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const cr=CHANGE_REQS.find(x=>x.id===crId||x._id===crId);if(!cr)return;
 const selEl=$('#fcr-to');
 const assignee=selEl?.value||EMP[0]||'';
 const selectedOpt=selEl?.selectedOptions?.[0];
 const optUid=Number(selectedOpt?.getAttribute('data-user-id')||0)||null;
 const priority=$('#fcr-pr')?.value||'HIGH';
 const planned=$('#fcr-dl')?.value||TODAY;
 const notes=($('#fcr-notes')?.value||'').trim();
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Forwarding…');
 let apiRes=null;
 if(cr._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const body={notes:notes||null,priority,plannedDeadline:new Date(planned).toISOString()};
  const uid=optUid||API_CACHE.usersByName[assignee];
  if(uid)body.assignedTo=uid;
  try{apiRes=await apiCall('/client-change-requests/'+cr._id+'/forward',{method:'PATCH',body})}
  catch(err){dlg._submitted=false;restoreBtn();return toast(err?.message||'Could not forward change request')}
 }
 cr.status='ACCEPTED';cr.accountManagerNotes=notes;
 const f=allI().find(([it])=>it._id===cr.contentItemId||it.id===cr.contentItemId||it.title===cr.itemTitle);
 const itemObj=f?f[0]:null;
 const planObj=f?f[1]:null;
 if(itemObj){itemObj.stage='CHANGES_REQUESTED';itemObj.clientReviewStatus='IN_MODIFICATION';logH(itemObj,'Forwarded change request to '+assignee,notes||cr.clientNotes)}
 const modApi=apiRes?.modificationTask;
 const revApi=apiRes?.reviewTask;
 const modId=Number(modApi?.id||++IDN);
 const uid=Number(modApi?.assignedTo||optUid||API_CACHE.usersByName[assignee]||0)||null;
 const ctx=[planObj?.platform,planObj?.title,itemObj?.title||cr.itemTitle].filter(Boolean);
 const modTask=mk(modId,modApi?.title||('Modify: '+cr.itemTitle),'CREATION',(modApi?.status||'TODO').toUpperCase(),(modApi?.priority||priority).toUpperCase(),assignee,MEN[S.role],cr.brand,ctx,modApi?.plannedDeadline?String(modApi.plannedDeadline).slice(0,10):planned,modApi?.effectiveDeadline?String(modApi.effectiveDeadline).slice(0,10):planned,modApi?.description||(cr.clientNotes+(notes?'\n\nAM: '+notes:'')));
 modTask._id=modId;
 modTask.assignedTo=uid;
 modTask.assigneeId=uid;
 modTask.contentItemId=Number(modApi?.contentItemId||itemObj?._id||itemObj?.id||cr.contentItemId||0)||null;
 syncSingleTaskCache(modTask);
 TK.unshift(modTask);
 if(revApi){
  const revId=Number(revApi.id||++IDN);
  const revUid=Number(revApi.assignedTo||S.currentUserId||0)||null;
  const revName=(revUid&&API_CACHE.usersById?.[revUid])||MEN[S.role];
  const revTask=mk(revId,revApi.title||('Review: '+cr.itemTitle),'REVIEW',(revApi.status||'TODO').toUpperCase(),(revApi.priority||'HIGH').toUpperCase(),revName,MEN[S.role],cr.brand,ctx,revApi.plannedDeadline?String(revApi.plannedDeadline).slice(0,10):planned,revApi.effectiveDeadline?String(revApi.effectiveDeadline).slice(0,10):planned,revApi.description||'',modId);
  revTask._id=revId;
  revTask.assignedTo=revUid;
  revTask.assigneeId=revUid;
  revTask.contentItemId=modTask.contentItemId;
  syncSingleTaskCache(revTask);
  TK.unshift(revTask);
 }
 closeM();
 toast('Forwarded to '+assignee+' · modification task created');
 view(false);
}
const _id=itemDet;
itemDet=function(id){const b=_id(id);if(!b)return b;const[i]=fItem(id),R=S.role,cd=(h,x)=>`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:10px">${h}</h2>${x}</div>`,lk=u=>{if(!u)return '—';const su=safeUrl(u);return su?`<a class="lk" href="${esc(su)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a>`:esc(u)},
 bt=(TRN[i.stage]||[]).filter(t=>can2(i,t)).map(t=>`<button class="btn ${t==='CHANGES_REQUESTED'?'dg':'p'}" onclick="${t==='PUBLISHED'?`pubRec(${id})`:`mvAsk(${id},'${t}')`}">${BTN[t]}</button>`).join('');
 if(i._id&&!i._revsLoaded&&!i._revsLoading)loadItemRevisions(id);
 if(i._id&&!i._pubLoaded&&!i._pubLoading)loadItemPublishing(id);
 const pendingCr=(R==='am'||R==='admin')?CHANGE_REQS.filter(cr=>cr.status==='PENDING'&&(cr.contentItemId===i._id||cr.contentItemId===i.id||cr.itemTitle===i.title)):[];
 const lnkTasks=findLinkedTasks(i);
 const taskDoneNotApproved=lnkTasks.creation?.status==='COMPLETED'&&!['APPROVED','PUBLISHED'].includes(i.stage);
 const visibleComments=R==='client'?i.comments.filter(c=>c.role==='Client'||c.role==='Account Manager'):i.comments;
 const visibleHistory=R==='client'?i.hist.filter(h=>h.role==='Client'||h.role==='Account Manager'):i.hist;
 const lastChangeReq=[...visibleHistory].reverse().find(h=>String(h.a||'').includes('Changes requested'));
 const auditSummary=`<dl class="kv" style="margin:12px 0 0">${kvh([['Current version','Version '+esc(i.v)],['Approved by',esc(i.approvedBy||'Not approved by client yet')],['Approved at',esc(i.approvedAt||'—')],['Last changes requested by',lastChangeReq?`${esc(lastChangeReq.by)} (${esc(lastChangeReq.role)}) · v${esc(lastChangeReq.v)} · ${esc(lastChangeReq.at)}${lastChangeReq.r?' — '+esc(lastChangeReq.r):''}`:'None']])}</dl>`;
 const extLink=i.link||i.materialUrl||(R!=='client'?(lnkTasks.creation?.workLink||lnkTasks.creation?.submissionUrl||''):'');
 const extNotes=i.notes||(R!=='client'?(lnkTasks.creation?.submissionNotes||''):'');
 return b+cd('Workflow',`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${SP(i.stage)}<span class="tag">Version ${esc(i.v)}</span>${bt||'<span class="mute">No action needed from your role right now.</span>'}${(R==='cc'||R==='emp')&&i.stage==='CHANGES_REQUESTED'?`<button class="btn sm" onclick="editItem(${id})">Edit content</button>`:''}</div>`+ow(i)+auditSummary+(taskDoneNotApproved?'<div class="note" style="margin-top:12px"><b>ℹ</b><span>Internal task is completed, but this content is not approved by the client yet.</span></div>':'')+(pendingCr.length?`<div class="note wn" style="margin-top:12px;flex-direction:column;align-items:flex-start;gap:8px"><b>Client change request pending</b>${pendingCr.map(cr=>`<div>${esc(cr.clientNotes)} <span class="mute">(${esc(cr.createdAt)})</span></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm p" onclick="resolveChangeReq(${cr.id})">Resolve &amp; resend to client</button><button class="btn sm" onclick="forwardChangeReq(${cr.id})">Forward to team</button></div>`).join('')}</div>`:''))
 +cd('External file',`<p class="mute" style="margin:0 0 8px;font-size:12px">Stores the external link only — the file itself stays hosted outside the system.</p><dl class="kv" style="margin:0">${kvh([['Link',lk(extLink)],['Text & Notes',esc(extNotes||'—')]])}</dl>${R==='cc'||R==='emp'?`<button class="btn sm" style="margin-top:10px" onclick="setLink(${id})">${extLink?'Change':'Attach'} link &amp; notes</button>`:''}`)
 +(i.pub?cd('Publishing tracking',`<p class="mute" style="margin:0 0 10px;font-size:12px">Manual publishing record (not automatic social media posting).</p><dl class="kv" style="margin:0">${kvh([['Publish status',pill(i.pub.status||'PUBLISHED')],['Publish date',esc(i.pub.d)||'—'],['Post link',lk(i.pub.u)],['Published by',esc(i.pub.by||'—')],['Notes',esc(i.pub.n)||'—']])}</dl>`+(R!=='client'&&can2(i,'PUBLISHED')&&i.pub.status!=='PUBLISHED'?`<button class="btn sm" style="margin-top:10px" onclick="pubRec(${id})">Update publishing</button>`:'')):i.stage==='APPROVED'?cd('Publishing tracking','<p class="mute" style="margin:0">Approved by client — waiting for manual publishing record.</p>'):'')
 +cd('Comments ('+visibleComments.length+')',(visibleComments.map(c=>`<div style="padding:10px 0;border-top:1px solid var(--line)"><b>${esc(c.by)}</b> <span class="mute" style="font-size:12px">${esc(c.role)} · v${esc(c.v)} · ${esc(c.at)}</span><div>${esc(c.t)}</div></div>`).join('')||(R==='client'?'<p class="mute" style="margin:0">No client messages yet. Use “Request changes” to send notes to your Account Manager.</p>':'<p class="mute" style="margin:0">No comments yet.</p>'))+(R==='client'?'':`<button class="btn sm" style="margin-top:12px" onclick="cmt(${id})">+ Add comment</button>`))
 +cd('Previous versions ('+(i.vers||[]).length+')',(i.vers||[]).slice().reverse().map(x=>`<details style="padding:8px 0;border-top:1px solid var(--line)"><summary><b>Version ${esc(x.v)}</b> <span class="mute">${esc(x.at)}${R!=='client'&&x.by?' · '+esc(x.by):''}${R!=='client'&&x.reason?' · '+esc(x.reason):''}</span> <button type="button" class="btn sm t" style="margin-left:8px" onclick="event.preventDefault();viewRevisionSnapshot(${id},'${esc(x._id||x.v)}')">View snapshot</button></summary><dl class="kv" style="margin:8px 0 0">${kvh(Object.entries(x.s||{}).filter(([k,v])=>v&&typeof v!=='object'&&!['id','_id','platform','assignee','priority','status'].includes(k)).map(([k,v])=>[esc(FL[k]||k),esc(v).replace(/\n/g,'<br>')]))}</dl></details>`).join('')||'<p class="mute" style="margin:0">No earlier versions yet.</p>')+cd('Decision history',visibleHistory.slice().reverse().map(h=>`<div style="padding:10px 0;border-top:1px solid var(--line)"><b>${esc(h.a)}</b> <span class="mute" style="font-size:12px">${esc(h.by)} · ${esc(h.role)} · v${esc(h.v)} · ${esc(h.at)}</span>${h.r?`<div>${esc(h.r)}</div>`:''}</div>`).join('')||'<p class="mute" style="margin:0">No decisions yet. Earlier versions and comments are always kept.</p>')};
/* shared helpers */
const allI=()=>PLANS.flatMap(p=>p.items.map(i=>[i,p]));
const myBrands=()=>{if(S.role==='client')return[curClientBrand()];const m=S.role==='am'?D.brands.rows.filter(b=>b.accountManagerId===MEN.am).map(b=>b.name):[];return m.length?m:D.brands.rows.map(b=>b.name)};
const vis=([,p])=>myBrands().includes(p.brand);
const hdr=(t,s)=>`<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>${t}</h1><p class="mute">${s}</p></div></div>`;
const crd=(t,x)=>`<div class="card" style="margin-bottom:16px"><h2 style="margin-bottom:10px">${t}</h2>${x}</div>`;
const sec=(t,l)=>crd(t+' <span class="mute">('+l.length+')</span>',l.length?`<div class="tw"><table><thead><tr><th scope="col">Item</th><th scope="col">Brand</th><th scope="col">Platform</th><th scope="col">Type</th><th scope="col">Stage</th><th scope="col">Date</th><th scope="col"></th></tr></thead><tbody>${l.map(([i,p])=>`<tr><td><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a> <span class="mute">v${esc(i.v)}</span></td><td>${esc(p.brand)}</td><td>${esc(i.platform||'—')}</td><td><span class="tag">${esc(i.type)}</span></td><td>${SP(i.stage)}</td><td><span class="mono">${esc(i.date||'—')}</span></td><td>${(TRN[i.stage]||[]).filter(t=>can2(i,t)&&t!=='PUBLISHED').map(t=>`<button class="btn sm ${t==='CHANGES_REQUESTED'?'dg':'p'}" onclick="mvAsk(${i.id},'${t}')">${BTN[t]}</button>`).join(' ')}${can2(i,'PUBLISHED')?`<button class="btn sm p" onclick="pubRec(${i.id})">Record publishing</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">Nothing here.</p>');
const by=s=>{const q=(S.q||'').trim().toLowerCase();return allI().filter(vis).filter(([i])=>i.stage===s).filter(([i,p])=>!q||[i.title,i.type,i.platform,i.assignee,i.stage,STG[i.stage],p.brand,p.title].join(' ').toLowerCase().includes(q))};
/* review pages */
PAGES.review=()=>{const R=S.role;
 if(R==='client'){const cb=curClientBrand(),d=allI().filter(vis).flatMap(([i])=>i.hist.filter(h=>h.role==='Client').map(h=>[i,h])),myCrs=CHANGE_REQS.filter(cr=>cr.brand===cb),crStatusLbl=s=>s==='PENDING'?'Pending with Account Manager':s==='ACCEPTED'?'In modification (with Account Manager)':s==='RESOLVED'?'Resolved — ready for review':s;
  return hdr('Content review','Content delivered to you by your Account Manager for approval.')+crd('Content plan shared with you',PLANS.filter(p=>p.brand===cb).map(p=>bar(p.platform+' · '+p.title,p.items.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length,p.items.length)).join('')||'<p class="mute" style="margin:0">No plan shared yet.</p>')+sec('Awaiting your review',by('CLIENT_REVIEW'))+sec('Changes requested (with Account Manager)',by('CHANGES_REQUESTED'))+(myCrs.length?crd('Your change requests ('+myCrs.length+')',`<div class="tw"><table><thead><tr><th scope="col">Item</th><th scope="col">Your request</th><th scope="col">Account Manager notes</th><th scope="col">Status</th><th scope="col">Date</th></tr></thead><tbody>${myCrs.map(cr=>`<tr><td><b>${esc(cr.itemTitle)}</b></td><td>${esc(cr.clientNotes)}</td><td>${esc(cr.accountManagerNotes||'—')}</td><td>${pill(crStatusLbl(cr.status))}</td><td><span class="mono">${esc(cr.createdAt)}</span></td></tr>`).join('')}</tbody></table></div>`):'')+sec('Approved',by('APPROVED'))+sec('Published',by('PUBLISHED'))+crd('Your review history',d.map(([i,h])=>`<div style="padding:8px 0;border-top:1px solid var(--line)"><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a> · ${esc(h.a)} <span class="mute">${esc(h.at)}</span>${h.r?`<div class="mute">${esc(h.r)}</div>`:''}</div>`).join('')||'<p class="mute" style="margin:0">No decisions yet.</p>')}
 if(R==='cc'||R==='emp'){
  const assignedToReview=by('IN_REVIEW').filter(([i])=>isAuthorizedReviewer(i));
  const revSec=assignedToReview.length?sec('Assigned to me for internal review',assignedToReview):'';
  return hdr('My review queue','Drafts to send, content returned with changes, and items assigned to you for review.')+revSec+sec('Returned with changes',by('CHANGES_REQUESTED'))+sec('Drafts ready to send',by('DRAFT'))+sec('In internal review',by('IN_REVIEW'));
 }
 const pCrs=CHANGE_REQS.filter(cr=>cr.status==='PENDING'&&myBrands().includes(cr.brand));
 const crCard=pCrs.length?crd('Client change requests pending ('+pCrs.length+')',`<div class="tw"><table><thead><tr><th scope="col">Item</th><th scope="col">Brand</th><th scope="col">Client notes</th><th scope="col">Date</th><th scope="col"></th></tr></thead><tbody>${pCrs.map(cr=>`<tr><td><b>${esc(cr.itemTitle)}</b></td><td>${esc(cr.brand)}</td><td>${esc(cr.clientNotes)}</td><td><span class="mono">${esc(cr.createdAt)}</span></td><td><div class="ra"><button class="btn sm p" onclick="resolveChangeReq(${cr.id})">Resolve</button><button class="btn sm" onclick="forwardChangeReq(${cr.id})">Forward to team</button></div></td></tr>`).join('')}</tbody></table></div>`):'';
 const stratRows=myBrands().map(bn=>({bn,s:sg(bn)})).filter(({s})=>s.file&&s.st!=='none');
 const stratStatusBadge=s=>{
  if(s.st==='am'||s.st==='uploaded')return `<span class="pill wn">Pending Internal Review</span>`;
  if(s.st==='client')return `<span class="pill in">Sent to Client</span>`;
  if(s.st==='answered')return `<span class="pill wn">${s.out==='approved'?'Client Approved':'Client Requested Changes'}</span>`;
  if(s.st==='forwarded')return s.out==='approved'?`<span class="pill ok">Approved</span>`:`<span class="pill er">Requested Changes</span>`;
  return `<span class="pill">${esc(s.st)}</span>`;
 };
 const stratCard=crd('Uploaded strategies for internal review <span class="mute">('+stratRows.length+')</span>',stratRows.length?`<div class="tw"><table><thead><tr><th scope="col">Brand</th><th scope="col">File</th><th scope="col">Version</th><th scope="col">Upload date</th><th scope="col">Status</th><th scope="col"></th></tr></thead><tbody>${stratRows.map(({bn,s})=>{const enc=encodeURIComponent(bn);return `<tr><td><b>${esc(bn)}</b></td><td>${esc(s.file)}</td><td><span class="tag">v${esc(s.v||1)}</span></td><td><span class="mono">${esc(s.uploadedAt||TODAY)}</span></td><td>${stratStatusBadge(s)}</td><td><div class="ra"><button class="btn sm t" onclick="pvS(decodeURIComponent('${enc}'))">Preview</button><button class="btn sm t" onclick="dlS(decodeURIComponent('${enc}'))">Download</button><button class="btn sm p" onclick="goTo({k:'strategy',brand:decodeURIComponent('${enc}')})">Review</button></div></td></tr>`}).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No uploaded strategies yet.</p>');
 return hdr('Internal review','Review uploaded strategies and content, approve them for the client or return them with comments.')+stratCard+crCard+sec('Waiting for internal review',by('IN_REVIEW'))+sec('Waiting for the client',by('CLIENT_REVIEW'))+sec('Returned with changes',by('CHANGES_REQUESTED'))+sec('Approved — ready to publish',by('APPROVED'))+sec('Published',by('PUBLISHED'))};
/* calendar */
S.cm='2026-11';
S.cb='';
const CAL_LOADED={};
function loadCalendarMonth(ym){
 if(!ym||CAL_LOADED[ym]||typeof getApiToken!=='function'||!getApiToken()||S.offlineMode)return;
 const [y,m]=ym.split('-').map(Number);
 const lastDay=new Date(y,m,0).getDate();
 const from=`${ym}-01`,to=`${ym}-${String(lastDay).padStart(2,'0')}`;
 CAL_LOADED[ym]=true;
 apiCall(`/content-items/calendar?from=${from}&to=${to}`).then(res=>{
  const list=Array.isArray(res)?res:(res?.items||[]);
  if(!list.length)return;
  let changed=false;
  list.forEach(ci=>{
   const found=allI().find(([it])=>it._id===ci.id||it.id===ci.id);
   if(found){
    const [it]=found;
    const d=ci.publishedAt?String(ci.publishedAt).slice(0,10):(ci.scheduledDate?String(ci.scheduledDate).slice(0,10):'');
    if(d&&it.date!==d){it.date=d;changed=true}
    if(ci.publishStatus==='PUBLISHED'&&it.stage!=='PUBLISHED'){it.stage='PUBLISHED';it.pub={status:'PUBLISHED',d,u:ci.publishUrl||'',n:''};changed=true}
   }
  });
  if(changed&&S.page==='calendar')view(false);
 }).catch(()=>{CAL_LOADED[ym]=false});
}
function cmv(d){const[y,m]=S.cm.split('-').map(Number),x=new Date(y,m-1+d,1);S.cm=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0');loadCalendarMonth(S.cm);view(false)}
PAGES.calendar=()=>{
 loadCalendarMonth(S.cm);
 const q=(S.q||'').trim().toLowerCase(),[y,m]=S.cm.split('-').map(Number),dn=new Date(y,m,0).getDate(),off=(new Date(y,m-1,1).getDay()+6)%7;
 const allowedBrands=myBrands();
 const L=allI().filter(vis).filter(([,p])=>!S.cb||p.brand===S.cb).filter(([i,p])=>!q||[i.title,i.platform,i.assignee,i.stage,STG[i.stage],p.brand,p.title].join(' ').toLowerCase().includes(q));
 const pubDateOf=i=>(i.pub&&i.pub.d)||i.date||'';
 const on=L.filter(([i])=>pubDateOf(i)&&pubDateOf(i).startsWith(S.cm)),un=L.filter(([i])=>!pubDateOf(i)).length;
 let c='';
 ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d=>c+=`<div class="mono mute" style="text-align:center">${d}</div>`);for(let k=0;k<off;k++)c+='<div></div>';
 for(let d=1;d<=dn;d++){const ds=S.cm+'-'+String(d).padStart(2,'0');c+=`<div style="min-height:92px;border:1px solid var(--line);border-radius:12px;padding:6px;background:${ds===TODAY?'var(--lilac)':'#fff'}"><div class="mono mute">${d}</div>${on.filter(([i])=>pubDateOf(i)===ds).map(([i])=>`<div class="tag" title="${esc(i.title)} · ${esc(i.platform||'')} · ${esc(i.assignee||'Unassigned')} · ${esc(STG[i.stage]||i.stage)}" style="display:block;cursor:pointer;margin:3px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}<br><small>${esc(i.platform||'—')} · ${esc(i.assignee||'Unassigned')} · ${esc(STG[i.stage]||i.stage)}</small></div>`).join('')}</div>`}
 const brandFilter=allowedBrands.length>1?`<select aria-label="Filter by brand" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:#fff" onchange="S.cb=this.value;view(false)"><option value="">All ${S.role==='am'?'my':'workspace'} brands (${allowedBrands.length})</option>${allowedBrands.map(b=>`<option value="${esc(b)}" ${S.cb===b?'selected':''}>${esc(b)}</option>`).join('')}</select>`:'';
 return hdr('Calendar',S.role==='am'?'Monthly publish schedule for your assigned brands.':'Monthly publish schedule across all brands.')+`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><div style="display:flex;gap:8px;align-items:center"><button class="btn sm" onclick="cmv(-1)">← Prev</button><h2 style="margin:0">${new Date(y,m-1,1).toLocaleString('en',{month:'long',year:'numeric'})}</h2><button class="btn sm" onclick="cmv(1)">Next →</button></div>${brandFilter}</div><div style="overflow-x:auto"><div style="display:grid;grid-template-columns:repeat(7,minmax(110px,1fr));gap:6px;min-width:790px">${c}</div></div><p class="mute" style="margin:12px 0 0">${un} item${un===1?'':'s'} without a publish date are kept off the calendar.</p></div>`};
/* client requests */
const REQ_KIND_TO_API={'Extra content':'EXTRA_CONTENT','Plan change':'PLAN_CHANGE','New idea':'NEW_IDEA'};
const REQ_API_TO_KIND={EXTRA_CONTENT:'Extra content',PLAN_CHANGE:'Plan change',NEW_IDEA:'New idea'};
let REQ=[{id:1,brand:CLB,kind:'Extra content',text:'Two extra stories for the winter launch week.',st:'SUBMITTED',team:'',assignee:'',reason:'',at:'2026-11-18'}];
const RQP=s=>`<span class="pill ${{UNDER_REVIEW:'wn',ASSIGNED:'ok',ACCEPTED:'ok',REJECTED:'er',SUBMITTED:'in'}[s]}">${esc(lab(s))}</span>`;
let _reqRefreshAt=0;
function applyApiClientRequests(clientReqsData){
 if(!clientReqsData)return false;
 const hasList=Array.isArray(clientReqsData)||Array.isArray(clientReqsData.requests)||Array.isArray(clientReqsData.clientRequests)||Array.isArray(clientReqsData.data);
 if(!hasList)return false;
 const rList=Array.isArray(clientReqsData)?clientReqsData:(clientReqsData.requests||clientReqsData.clientRequests||clientReqsData.data||[]);
 const stMap={PENDING:'SUBMITTED',ACCEPTED:'ASSIGNED',REJECTED:'REJECTED'};
 const prevById=new Map(REQ.filter(x=>x._id||x.id).map(x=>[Number(x._id||x.id),x]));
 REQ.length=0;
 REQ.push(...rList.map(r=>{
  const prev=prevById.get(Number(r.id));
  const bMatch=D.brands.rows.find(b=>Number(b._id)===Number(r.brandId));
  const bName=r.brand?.name||bMatch?.name||prev?.brand||(S.role==='client'?curClientBrand():(BR[0]||'—'));
  const empName=r.employee?.fullName||API_CACHE.usersById[r.employeeId]||prev?.assignee||'';
  const bTeam=bMatch?.teamId||prev?.team||'';
  let mappedSt=stMap[r.status]||r.status||'SUBMITTED';
  if(mappedSt==='SUBMITTED'&&prev?.st==='UNDER_REVIEW')mappedSt='UNDER_REVIEW';
  return {
   _id:r.id,id:r.id,brandId:r.brandId??null,clientId:r.clientId??null,accountManagerId:r.accountManagerId??null,
   brand:bName,kind:REQ_API_TO_KIND[r.type]||r.type||'Extra content',
   text:r.description||'',st:mappedSt,
   team:r.status==='ACCEPTED'?bTeam:'',assignee:empName,reason:r.rejectionReason||'',
   at:r.createdAt?String(r.createdAt).slice(0,10):TODAY
  };
 }));
 window.REQ=REQ;
 return true;
}
async function refreshClientRequests(force=false){
 if(!S.authed||S.offlineMode||typeof getApiToken!=='function'||!getApiToken())return false;
 const nowTs=Date.now();
 if(!force&&nowTs-_reqRefreshAt<8000)return false;
 _reqRefreshAt=nowTs;
 const prevSig=REQ.map(r=>`${r._id||r.id}:${r.st}:${r.text}`).join('|');
 const data=await apiCall('/client-requests').catch(()=>null);
 if(!applyApiClientRequests(data))return false;
 const nextSig=REQ.map(r=>`${r._id||r.id}:${r.st}:${r.text}`).join('|');
 if(prevSig!==nextSig&&S.page==='requests'&&!document.querySelector('.ov'))view(false);
 return true;
}
window.refreshClientRequests=refreshClientRequests;
function getAssignableTeamEmps(teamName){
 const fromApi=API_CACHE.teamMembersByName?.[teamName];
 if(Array.isArray(fromApi)&&fromApi.length){
  const emps=fromApi.filter(m=>!['ADMIN','ACCOUNT_MANAGER','CLIENT'].includes(String(m.roleName||'').toUpperCase())).map(m=>m.fullName);
  if(emps.length)return [...new Set(emps)];
 }
 const teamRows=D.users.rows.filter(u=>!['Client','Admin','Account Manager'].includes(u.roleId)&&u.isActive!==false&&(!teamName||u.teamId===teamName)).map(u=>u.fullName);
 if(teamRows.length)return [...new Set(teamRows)];
 const fallback=D.users.rows.filter(u=>!['Client','Admin','Account Manager'].includes(u.roleId)&&u.isActive!==false).map(u=>u.fullName);
 return [...new Set(fallback.length?fallback:EMP)];
}
function onReqTeamChange(teamName){
 const sel=$('#rq-emp');
 if(!sel)return;
 const list=getAssignableTeamEmps(teamName);
 sel.innerHTML=list.map(u=>`<option value="${esc(u)}">${esc(u)}</option>`).join('');
}
window.onReqTeamChange=onReqTeamChange;
function reqNew(){ask('New request',[['kind','Request type','select',['Extra content','Plan change','New idea']],['text','Describe what you need','textarea']],v=>{const txt=(v.text||'').trim();if(!txt){toast('Please describe the request');return false}const cb=curClientBrand();const item={id:++IDN,brand:cb,kind:v.kind,text:txt,st:'SUBMITTED',team:'',assignee:'',reason:'',at:TODAY};if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){return (async()=>{try{const res=await apiCall('/client-requests',{method:'POST',body:{type:REQ_KIND_TO_API[v.kind]||'EXTRA_CONTENT',description:txt}});if(res?.id){item._id=res.id;item.id=res.id;item.brandId=res.brandId??null;item.clientId=res.clientId??S.currentUserId??null;item.accountManagerId=res.accountManagerId??null}}catch(err){const dlg=$('.ov .dlg');setDlgErr(dlg,dlg?.querySelector('[data-f="text"]'),err?.message||'Could not submit request');return false}REQ.unshift(item);window.REQ=REQ;note('New client request: '+v.kind,cb,true,['am','admin'],{k:'requests'});toast('Request submitted');return true})()}REQ.unshift(item);window.REQ=REQ;note('New client request: '+v.kind,cb,true,['am','admin'],{k:'requests'});toast('Request submitted');view(false)})}
function reqReview(id){
 const r=REQ.find(x=>x.id===id||x._id===id);if(!r||r.st!=='SUBMITTED')return;
 r.st='UNDER_REVIEW';
 note('Your request is now under review by your Account Manager',r.brand,false,['client','am','admin'],{k:'requests'});
 toast('Request marked as Under Review');
 view(false);
}
function reqOk(id){
 const r=REQ.find(x=>x.id===id||x._id===id);if(!r)return;
 const bObj=D.brands.rows.find(b=>b.name===r.brand||Number(b._id)===Number(r.brandId));
 const defTeam=(bObj&&bObj.teamId&&T.includes(bObj.teamId))?bObj.teamId:(T[0]||'');
 const allEmps=getAssignableTeamEmps(defTeam);
 const defDate=new Date(Date.now()+7*864e5).toISOString().slice(0,10);
 modal(`<div class="dlg"><h2>Accept &amp; assign client request</h2><p class="mute" style="margin:0 0 14px">${esc(r.brand)} · ${esc(r.kind)}</p>
  <div class="pg">
   <div class="fl"><label>Responsible team</label><select id="rq-team" onchange="onReqTeamChange(this.value)">${T.map(t=>`<option value="${esc(t)}" ${t===defTeam?'selected':''}>${esc(t)}</option>`).join('')}</select></div>
   <div class="fl"><label>Assign to employee *</label><select id="rq-emp">${allEmps.map(u=>`<option value="${esc(u)}">${esc(u)}</option>`).join('')}</select></div>
   <div class="fl"><label>Priority</label><select id="rq-pr">${['LOW','MEDIUM','HIGH','URGENT'].map(p=>`<option value="${p}" ${p==='MEDIUM'?'selected':''}>${p}</option>`).join('')}</select></div>
   <div class="fl"><label>Planned deadline *</label><input id="rq-dl" type="date" value="${defDate}"></div>
  </div>
  <div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="confirmReqOk(${r.id})">Accept &amp; assign</button></div>
 </div>`);
}
async function confirmReqOk(id){
 const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;
 const r=REQ.find(x=>x.id===id||x._id===id);if(!r)return;
 const team=$('#rq-team')?.value||T[0]||'';
 const emp=$('#rq-emp')?.value||EMP[0]||'';
 const priority=$('#rq-pr')?.value||'MEDIUM';
 const planned=$('#rq-dl')?.value||'';
 if(!planned)return toast('Planned deadline is required');
 dlg._submitted=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Assigning…');
 if(r._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const assignedTo=API_CACHE.usersByName[emp];
  if(!assignedTo){dlg._submitted=false;restoreBtn();return toast('Select a valid employee to assign')}
  try{
   const res=await apiCall('/client-requests/'+r._id+'/accept',{method:'PATCH',body:{assignedTo,plannedDeadline:new Date(planned).toISOString(),priority}});
   if(res?.task){
    const tk=res.task;
    const item=mk(tk.id,tk.title,'DIRECT',(tk.status||'TODO').toUpperCase(),(tk.priority||priority).toUpperCase(),emp,MEN[S.role],r.brand,[],planned,planned,tk.description||r.text);
    item._id=tk.id;
    TK.unshift(item);
   }
  }catch(err){dlg._submitted=false;restoreBtn();return toast(err?.message||'Could not accept request')}
 }else{
  TK.unshift(mk(++IDN,'Client Request: '+r.kind,'DIRECT','TODO',priority,emp,MEN[S.role],r.brand,[],planned,planned,r.text));
 }
 r.st='ASSIGNED';r.team=team;r.assignee=emp;
 closeM();
 note('Your request was accepted and assigned to '+team+(emp?' ('+emp+')':''),r.brand,false,['client','am','admin'],{k:'requests'});
 toast('Request accepted · assigned to '+team);
 view(false);
}
function reqNo(id){ask('Reject request',[['r','Reason *','textarea']],async v=>{if(!(v.r||'').trim())return toast('A reason is required');const r=REQ.find(x=>x.id===id||x._id===id);if(!r)return;if(r._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){try{await apiCall('/client-requests/'+r._id+'/reject',{method:'PATCH',body:{reason:v.r.trim()}})}catch(err){return toast(err?.message||'Could not reject request')}}r.st='REJECTED';r.reason=v.r.trim();note('Your request could not be executed: '+r.reason,r.brand,false,['client','am','admin'],{k:'requests'});toast('Request rejected');view(false)})}
function reqTask(id){
 const r=REQ.find(x=>x.id===id||x._id===id);if(!r)return;
 const title=r.kind+': '+r.text.slice(0,50);
 const deadline=new Date(Date.now()+7*864e5).toISOString().slice(0,10);
 const assignee=r.assignee||MEN[S.role];
 const newTk=mk(++IDN,title,'DIRECT','TODO','MEDIUM',assignee,MEN.am,r.brand,[],deadline,deadline,r.text);
 TK.unshift(newTk);
 r.st='ACCEPTED';
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  const uid=API_CACHE.usersByName[assignee];
  if(uid)apiCall('/tasks/direct',{method:'POST',body:{title,description:r.text,assignedTo:uid,priority:'MEDIUM',plannedDeadline:new Date(deadline).toISOString()}}).then(res=>{if(res?.id)newTk._id=res.id}).catch(()=>{});
 }
 note('Task created from client request: “'+title+'”',r.brand,true,[rl(assignee),'am','admin'].filter(Boolean),{k:'tasks'});
 toast('Task created from the request');
 view(false);
}
PAGES.requests=()=>{refreshClientRequests();const R=S.role,q=(S.q||'').trim().toLowerCase(),mq=r=>!q||[r.text,r.brand,r.kind,r.st,r.team,r.assignee,r.reason,r.at].join(' ').toLowerCase().includes(q),u=D.users.rows.find(x=>x.fullName===MEN[R])||{},mt=[u.teamId,...T.filter(t=>TX[t]&&TX[t].lead===MEN[R])],
 isLive=typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode,
 refBtn=isLive?`<button class="btn" onclick="refreshClientRequests(true).then(()=>toast('Requests refreshed'))">Refresh</button>`:'',
 tb=(l,ac)=>l.length?`<div class="tw"><table><thead><tr><th scope="col">Request</th><th scope="col">Brand</th><th scope="col">Type</th><th scope="col">Status</th><th scope="col">Team / assignee / reason</th><th scope="col"></th></tr></thead><tbody>${l.map(r=>`<tr><td>${esc(r.text)}<div class="mute" style="font-size:12px">${esc(r.at)}</div></td><td>${esc(r.brand)}</td><td><span class="tag">${esc(r.kind)}</span></td><td>${RQP(r.st)}</td><td>${esc(r.reason||(r.team&&r.assignee?r.team+' · '+r.assignee:r.team||r.assignee))||'—'}</td><td>${ac(r)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">'+(q?'No matching requests.':'Nothing here.')+'</p>';
 if(R==='client'){const myReqs=REQ.filter(r=>(r._id?(!r.clientId||!S.currentUserId||Number(r.clientId)===Number(S.currentUserId)):r.brand===curClientBrand())&&mq(r));return hdr('Requests','Ask for extra content, a plan change or a new idea, and track where it stands.')+`<div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap"><button class="btn p" onclick="reqNew()">+ New request</button>${refBtn}</div>`+crd('My requests',tb(myReqs,()=>''))}
 if(R==='am'||R==='admin'){const mb=myBrands(),amReqs=REQ.filter(r=>(R==='admin'||r._id?(!r.accountManagerId||!S.currentUserId||Number(r.accountManagerId)===Number(S.currentUserId)||mb.includes(r.brand)):mb.includes(r.brand))&&mq(r));return hdr('Client requests','Review each request, assign accepted requests to the right team, or reject with a reason.')+(refBtn?`<div style="margin-bottom:16px">${refBtn}</div>`:'')+crd('To review',tb(amReqs.filter(r=>r.st==='SUBMITTED'||r.st==='UNDER_REVIEW'),r=>!(R==='am'||R==='admin')?'':`<div class="ra">${!isLive&&r.st==='SUBMITTED'?`<button class="btn sm" onclick="reqReview(${r.id})">Start review</button>`:''}<button class="btn sm p" onclick="reqOk(${r.id})">Accept &amp; assign</button><button class="btn sm dg" onclick="reqNo(${r.id})">Reject</button></div>`))+crd('Decided',tb(amReqs.filter(r=>r.st!=='SUBMITTED'&&r.st!=='UNDER_REVIEW'),()=>''))}
 return hdr('Requests','Work requested from you, and client requests assigned to your team.')+crd('Client requests assigned to my team',tb(REQ.filter(r=>(mt.includes(r.team)||r.assignee===MEN[R])&&mq(r)),r=>r.st==='ASSIGNED'?`<div class="ra"><button class="btn sm p" onclick="reqTask(${r.id})">Turn into task</button><button class="btn sm" onclick="reqItem(${r.id})">Turn into content item</button></div>`:''))};
/* reports */
const REP_PLATS=['INSTAGRAM','FACEBOOK','TIKTOK','LINKEDIN','YOUTUBE'];
let MR=[{id:1,brand:CLB,platform:'INSTAGRAM',month:'2026-09',m:{Followers:12400,Reach:42000,Impressions:98000,Engagement:3100,Conversions:210},ai:'Baseline month recorded: Followers 12,400, Reach 42,000, Impressions 98,000, Engagement 3,100, Conversions 210.',ok:true,sh:true},{id:2,brand:CLB,platform:'INSTAGRAM',month:'2026-10',m:{Followers:13650,Reach:51500,Impressions:120400,Engagement:4020,Conversions:265},ai:'Improved vs 2026-09: Followers (+10% to 13,650), Reach (+23% to 51,500), Impressions (+23% to 120,400), Engagement (+30% to 4,020), Conversions (+26% to 265).',ok:true,sh:true}];
const MET=['Followers','Reach','Impressions','Engagement','Conversions'],pmo=s=>{const[y,m]=s.split('-').map(Number),d=new Date(y,m-2,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const bar=(n,v,t)=>`<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><span style="width:170px;font-size:13px">${esc(n)}</span><div style="flex:1;height:10px;background:var(--line);border-radius:6px;overflow:hidden"><div style="height:100%;width:${t?Math.round(v/t*100):0}%;background:#7c6cf0"></div></div><b style="width:34px;text-align:right">${v}</b></div>`;
function repUp(f,defBrand){if(!f)return;const isXls=/\.(xlsx|xls)$/i.test(f.name||'');const mapRows=rw=>{const clean=rw.map(row=>Array.isArray(row)?row.map(x=>String(x??'').trim().replace(/^"|"$/g,'')):[]).filter(row=>row.some(Boolean));const m={};if(clean.length>=2&&clean[0].length>2)clean[0].forEach((h,k)=>{if(h)m[h]=clean[1][k]??''});else clean.forEach(a=>{if(a.length>=2&&a[0])m[a[0]]=a[1]});return m};const r=new FileReader();if(isXls&&window.__XLSX){r.onload=()=>{try{const wb=window.__XLSX.read(new Uint8Array(r.result),{type:'array'});const sheet=wb.Sheets[wb.SheetNames[0]];const rw=sheet?window.__XLSX.utils.sheet_to_json(sheet,{header:1,raw:false}):[];repRev(mapRows(rw),defBrand)}catch{repRev({},defBrand)}};r.readAsArrayBuffer(f);return}r.onload=()=>{const txt=String(r.result||'');const sep=txt.includes('\t')?'\t':(txt.includes(';')&&!txt.includes(',')?';':',');const rw=txt.split(/\r?\n/).filter(Boolean).map(l=>l.split(sep));repRev(mapRows(rw),defBrand)};r.readAsText(f)}
function repRev(m,defBrand){const g=k=>{const x=Object.keys(m).find(y=>y.toLowerCase()===k.toLowerCase());return x===undefined?'':m[x]},ex=Object.keys(m).filter(x=>!MET.some(k=>k.toLowerCase()===x.toLowerCase()));
 const brands=myBrands(),selBrand=defBrand&&brands.includes(defBrand)?defBrand:(brands[0]||'');
 modal(`<div class="dlg"><h2>Review the numbers we read</h2><p class="mute" style="margin:0 0 14px">Verify every metric before saving. Missing fields are highlighted — nothing is guessed.</p><div class="pg"><div class="fl"><label>Brand</label><select data-r="brand">${brands.map(b=>`<option value="${esc(b)}" ${b===selBrand?'selected':''}>${esc(b)}</option>`).join('')}</select></div><div class="fl"><label>Platform</label><select data-r="platform">${REP_PLATS.map(p=>`<option value="${p}">${p}</option>`).join('')}</select></div><div class="fl"><label>Month</label><input data-r="month" type="month" value="2026-11"></div>${MET.map(k=>`<div class="fl ${g(k)===''?'bad':''}"><label>${k}</label><input data-r="${k}" type="number" value="${esc(g(k))}">${g(k)===''?'<small>Missing in the file</small>':''}</div>`).join('')}</div>${ex.length?`<p class="mute">Not matched and ignored: ${ex.map(esc).join(', ')}</p>`:''}<div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="repSave()">Save report</button></div></div>`)}
function repSave(){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;const v=Object.fromEntries([...dlg.querySelectorAll('[data-r]')].map(x=>[x.dataset.r,x.value]));if(!v.month||MET.some(k=>v[k]===''))return toast('Fill in the month and every metric first');
 const plat=v.platform||'INSTAGRAM';
 dlg._submitted=true;window._rp=()=>{const exIdx=MR.findIndex(r=>r.brand===v.brand&&(r.platform||'INSTAGRAM')===plat&&r.month===v.month);if(exIdx>=0)MR.splice(exIdx,1);MR.push({id:++IDN,brand:v.brand,platform:plat,month:v.month,m:Object.fromEntries(MET.map(k=>[k,+v[k]])),ai:'',ok:false,sh:false});closeM();toast('Report saved');view(false)};
 MR.some(r=>r.brand===v.brand&&(r.platform||'INSTAGRAM')===plat&&r.month===v.month)?modal(`<div class="dlg"><h2>Replace the ${esc(v.month)} (${esc(plat)}) report?</h2><p class="mute">A report for this brand, platform and month already exists. Replacing it overwrites its numbers and analysis.</p><div class="ft"><button class="btn" onclick="dlg_cancel_rp()">Cancel</button><button class="btn p" onclick="window._rp()">Replace</button></div></div>`):window._rp()}
window.dlg_cancel_rp=()=>{const ovs=document.querySelectorAll('.ov');if(ovs.length){const top=ovs[ovs.length-1];top.remove();const prev=$('.ov .dlg');if(prev)prev._submitted=false}};
const dlt=(r,k)=>{const plat=r.platform||'INSTAGRAM',p=MR.find(x=>x.brand===r.brand&&(x.platform||'INSTAGRAM')===plat&&x.month===pmo(r.month));return p&&p.m[k]?Math.round((r.m[k]-p.m[k])/p.m[k]*100):null};
function repAi(id){
 const r=MR.find(x=>x.id===id);if(!r)return;
 const up=[],down=[],flat=[],base=[];
 MET.forEach(k=>{
  const val=Number(r.m[k]||0),d=dlt(r,k);
  if(d===null)base.push(`${k}: ${val.toLocaleString()}`);
  else if(d>0)up.push(`${k} (+${d}% to ${val.toLocaleString()})`);
  else if(d<0)down.push(`${k} (${d}% to ${val.toLocaleString()})`);
  else flat.push(`${k} (0% at ${val.toLocaleString()})`);
 });
 const parts=[];
 if(up.length)parts.push(`Improved vs ${pmo(r.month)}: ${up.join(', ')}.`);
 if(down.length)parts.push(`Declined vs ${pmo(r.month)}: ${down.join(', ')}.`);
 if(flat.length)parts.push(`Unchanged vs ${pmo(r.month)}: ${flat.join(', ')}.`);
 if(base.length)parts.push(`Recorded metrics (no previous month to compare): ${base.join(', ')}.`);
 r.ai=parts.join(' ');
 r.ok=false;
 toast('AI summary generated from imported numbers');
 view(false);
}
const repTxt=(id,t)=>{const r=MR.find(x=>x.id===id);r.ai=t;r.ok=false};
const repOk=id=>{const r=MR.find(x=>x.id===id);if(!r.ai.trim())return toast('Add or run AI analysis first');r.ok=!r.ok;if(!r.ok)r.sh=false;toast(r.ok?'Report approved':'Approval removed');view(false)};
const repSh=id=>{const r=MR.find(x=>x.id===id);if(!r.ok)return toast('Approve the report before sharing');r.sh=!r.sh;if(r.sh)note('Monthly performance report shared for '+r.month+' ('+(r.platform||'INSTAGRAM')+')',r.brand,false,['client','am','admin'],{k:'reports'});toast(r.sh?'Report shared with client':'Stopped sharing with client');view(false)};
const repHistoryTable=list=>list.length?crd('Previous months history ('+list.length+')',`<div class="tw"><table><thead><tr><th scope="col">Month</th><th scope="col">Brand</th><th scope="col">Platform</th>${MET.map(k=>`<th scope="col">${k}</th>`).join('')}<th scope="col">Status</th></tr></thead><tbody>${list.map(r=>`<tr><td><span class="mono">${esc(r.month)}</span></td><td>${esc(r.brand)}</td><td><span class="tag">${esc(r.platform||'INSTAGRAM')}</span></td>${MET.map(k=>`<td>${Number(r.m[k]||0).toLocaleString()}</td>`).join('')}<td>${r.sh?'<span class="pill in">Shared</span>':r.ok?'<span class="pill ok">Approved</span>':'<span class="pill lc">Draft</span>'}</td></tr>`).join('')}</tbody></table></div>`):'';
const repCard=(r,w)=>crd(esc(r.brand)+' · <span class="tag">'+esc(r.platform||'INSTAGRAM')+'</span> · '+esc(r.month)+' '+(r.ok?'<span class="pill ok">Approved</span>':'<span class="pill lc">Draft</span>')+(r.sh?' <span class="pill in">Shared</span>':''),`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">${MET.map(k=>{const d=dlt(r,k);return `<div style="border:1px solid var(--line);border-radius:14px;padding:12px"><div class="mono mute">${k}</div><b style="font-size:20px">${Number(r.m[k]||0).toLocaleString()}</b><div class="mute" style="font-size:12px">${d===null?'No previous month':(d>=0?'▲ +':'▼ ')+d+'% vs '+esc(pmo(r.month))}</div></div>`}).join('')}</div>${w?`<textarea style="width:100%;margin-top:12px;min-height:70px" oninput="repTxt(${r.id},this.value)" placeholder="AI analysis (strictly based on imported numbers)">${esc(r.ai)}</textarea><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" onclick="repAi(${r.id})">Run AI analysis</button><button class="btn sm p" onclick="repOk(${r.id})">${r.ok?'Unapprove':'Approve'}</button><button class="btn sm" onclick="repSh(${r.id})">${r.sh?'Stop sharing':'Share with client'}</button></div>`:`<p style="margin:12px 0 0">${esc(r.ai)}</p>`}`);
function brandPerfPage(brandName){
 const R=S.role,list=MR.filter(r=>r.brand===brandName).sort((a,b)=>b.month.localeCompare(a.month));
 return `<div class="ph"><div><span class="eb">${esc(ROLES[R])}</span><h1>Monthly Performance Report</h1><p>${esc(brandName)} — import monthly Meta CSV/Excel export, review numbers, run AI summary, approve and share with the client.</p></div></div>`
  +(R==='am'?`<div class="card" style="margin-bottom:16px"><b>Upload monthly Meta performance file (CSV / Excel)</b><p class="mute" style="margin:4px 0 10px">No automatic Meta sync. Review parsed metrics (${MET.join(', ')}) before saving.</p><input type="file" accept=".csv,.xlsx,.xls,.tsv,.txt" onchange="repUp(this.files[0],decodeURIComponent('${encodeURIComponent(brandName)}'))"></div>`:'')
  +repHistoryTable(list)
  +(list.length?list.map(r=>repCard(r,R==='am')).join(''):'<div class="card empty"><h2>No monthly reports yet</h2><p class="mute">Upload a monthly Meta CSV/Excel export to generate the first report.</p></div>');
}
function calcMemberPerf(name){
 const apiM=API_CACHE.teamPerformance&&Array.isArray(API_CACHE.teamPerformance.members)?API_CACHE.teamPerformance.members.find(m=>m.user?.fullName===name):null;
 const allT=TK.filter(t=>t.assignee===name);
 const delivered=allT.filter(t=>t.status==='SUBMITTED'||t.status==='COMPLETED');
 const delays=apiM?apiM.overdueTasks:allT.filter(t=>!['SUBMITTED','COMPLETED','CANCELLED'].includes(t.status)&&t.eff&&t.eff<TODAY).length;
 const open=apiM?(apiM.totalAssignedTasks-apiM.completedTasks):allT.filter(t=>!DONE4.includes(t.status)).length;
 const done=apiM?apiM.completedTasks:delivered.length;
 const returned=allT.filter(t=>t.status==='NEEDS_CHANGES').length+allI().filter(([it])=>it.assignee===name&&it.stage==='CHANGES_REQUESTED').length;
 const onTime=apiM&&apiM.completedTasks>0?apiM.onTimeRate:(done+delays?Math.round(done/(done+delays)*100):null);
 const u=D.users.rows.find(x=>x.fullName===name)||{};
 return {name,role:u.jobTitleId||u.roleId||apiM?.user?.jobTitle||apiM?.user?.role||'Team member',sysRole:u.roleId||'—',team:u.teamId||'—',email:u.email||'—',open,done,delays,returned,onTime,tasks:allT};
}
function memberPerfDet(name){
 const p=calcMemberPerf(name);
 if(S.role!=='admin'&&S.role!=='am'&&name!==MEN[S.role])return null;
 return dp(esc(p.name),`<span class="tag lc">${esc(p.role)}</span><span class="tag">${esc(p.team)}</span>`,kvh([['Email',esc(p.email)],['Role',esc(p.sysRole)],['Job title',esc(p.role)],['Team',esc(p.team)],['On-time delivery (at submission)',p.onTime===null?'—':p.onTime+'%'],['Submitted / Completed',p.done],['Delays (overdue)',p.delays],['Returned with changes (separate indicator)',p.returned]]),
  `<div class="note" style="margin-top:14px"><b>ℹ</b><span>Delivery is measured when the employee submits for review — reviewer delays do not count against the employee, and returned-with-changes is tracked separately without reducing on-time %.</span></div>`+
  `<div class="card" style="margin-top:16px"><h2 style="margin-bottom:10px">Assigned tasks (${p.tasks.length})</h2>${p.tasks.length?`<div class="tw"><table><thead><tr><th scope="col">Task</th><th scope="col">Brand</th><th scope="col">Deadline</th><th scope="col">Status</th></tr></thead><tbody>${p.tasks.map(t=>`<tr><td><a class="lk" onclick="tdet(${t.id})">${esc(t.title)}</a></td><td>${esc(t.brand)}</td><td>${dl(t)}</td><td>${pill(t.status)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No tasks assigned.</p>'}</div>`);
}
function workflowTrackerCard(items){
 if(!items.length)return crd('Workflow tracking','<p class="mute" style="margin:0">No content items in workflow.</p>');
 const rows=items.map(([i,p])=>{
  const owner={DRAFT:i.assignee||'Content Creator',CHANGES_REQUESTED:i.assignee||'Content Creator',IN_REVIEW:'Account Manager / Reviewer',CLIENT_REVIEW:'Client ('+p.brand+')',APPROVED:'Account Manager (to publish)',PUBLISHED:'Published'}[i.stage]||'—';
  const h=(i.hist||[])[(i.hist||[]).length-1],since=h?h.at:(i.date||'Not started');
  const days=h?Math.max(0,Math.floor((Date.now()-new Date(h.at.replace(' ','T')))/864e5)):0;
  const delayed=i.stage!=='PUBLISHED'&&((i.date&&i.date<TODAY)||days>=3);
  return `<tr><td><a class="lk" onclick="openD({t:'item',id:${i.id}})">${esc(i.title)}</a></td><td>${esc(p.brand)}</td><td>${SP(i.stage)}</td><td><b>${esc(owner)}</b></td><td><span class="mono">${esc(since)}</span></td><td>${delayed?`<span class="pill er">Delayed${days?` (${days}d)`:''}</span>`:'<span class="pill ok">On track</span>'}</td></tr>`;
 }).join('');
 return crd('Workflow tracking — current owner, duration & delays ('+items.length+')',`<div class="tw"><table><thead><tr><th scope="col">Content</th><th scope="col">Brand</th><th scope="col">Stage</th><th scope="col">Waiting on</th><th scope="col">Since</th><th scope="col">Delay</th></tr></thead><tbody>${rows}</tbody></table></div>`);
}
async function setRepFilter(kind,val){
 if(kind==='brand')S.repBrand=val||'';
 if(kind==='team')S.repTeam=val||'';
 view(false);
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode&&(S.role==='admin'||S.role==='am')){
  const bId=S.repBrand?(API_CACHE.brandsByName[S.repBrand]||D.brands.rows.find(b=>b.name===S.repBrand)?._id||null):null;
  const tId=S.repTeam?(API_CACHE.teamsByName[S.repTeam]||D.teams.rows.find(t=>t.name===S.repTeam)?._id||null):null;
  const pQs=new URLSearchParams();if(bId)pQs.set('brandId',String(bId));
  const tpQs=new URLSearchParams();if(bId)tpQs.set('brandId',String(bId));if(tId)tpQs.set('teamId',String(tId));
  const [pData,tpData]=await Promise.all([
   apiCall('/dashboard/progress'+(pQs.toString()?'?'+pQs.toString():'')).catch(()=>null),
   apiCall('/dashboard/team-performance'+(tpQs.toString()?'?'+tpQs.toString():'')).catch(()=>null)
  ]);
  if(pData&&typeof pData==='object')API_CACHE.progress=pData;
  if(tpData&&typeof tpData==='object')API_CACHE.teamPerformance=tpData;
  if(S.page==='reports')view(false);
 }
}
window.setRepFilter=setRepFilter;
PAGES.reports=()=>{const R=S.role,q=(S.q||'').trim().toLowerCase(),mgr=R==='am'||R==='admin',mbAll=myBrands(),
 selBrand=(mgr&&S.repBrand&&mbAll.includes(S.repBrand))?S.repBrand:'',
 selTeam=(mgr&&S.repTeam&&T.includes(S.repTeam))?S.repTeam:'',
 mb=selBrand?[selBrand]:mbAll,
 L=allI().filter(([,p])=>mb.includes(p.brand)),
 tkAll=TK.filter(t=>R==='admin'?true:R==='am'?(mbAll.includes(t.brand)||t.by===MEN.am||t.assignee===MEN.am):t.assignee===MEN[R]),
 tk=tkAll.filter(t=>(!selBrand||t.brand===selBrand)&&(!selTeam||(D.users.rows.find(u=>u.fullName===t.assignee)?.teamId===selTeam))),
 dn=t=>DONE4.includes(t.status),od=isOd;
 const useApiProg=API_CACHE.progress&&!selTeam&&(!selBrand||Number(API_CACHE.progress.filters?.brandId||0)===Number(API_CACHE.brandsByName[selBrand]||0));
 const apiProg=useApiProg?API_CACHE.progress:null;
 const teamMem=()=>{
  const ts=new Set(D.brands.rows.filter(b=>mb.includes(b.name)).map(b=>b.teamId));
  const names=new Set(D.users.rows.filter(u=>u.roleId!=='Client'&&(!selTeam||u.teamId===selTeam)&&(R==='admin'||ts.has(u.teamId)||tk.some(t=>t.assignee===u.fullName))).filter(u=>!q||[u.fullName,u.email,u.roleId,u.jobTitleId,u.teamId].join(' ').toLowerCase().includes(q)).map(u=>u.fullName));
  if(API_CACHE.teamPerformance&&Array.isArray(API_CACHE.teamPerformance.members)){
   API_CACHE.teamPerformance.members.forEach(m=>{
    const fn=m?.user?.fullName;
    if(!fn)return;
    const uRow=D.users.rows.find(u=>u.fullName===fn);
    if(selTeam&&uRow&&uRow.teamId&&uRow.teamId!=='—'&&uRow.teamId!==selTeam)return;
    if(q&&![fn,m.user?.email,m.user?.role,m.user?.jobTitle,uRow?.teamId].join(' ').toLowerCase().includes(q))return;
    names.add(fn);
   });
  }
  return [...names];
 };
 const memNames=mgr?teamMem():[MEN[R]];
 const byRole={};
 memNames.forEach(n=>{const p=calcMemberPerf(n);(byRole[p.role]=byRole[p.role]||[]).push(p)});
 const perfRows=Object.entries(byRole).sort(([a],[b])=>a.localeCompare(b)).map(([roleLbl,list])=>`<tr style="background:var(--canvas)"><td colspan="7"><b style="font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--mute)">${esc(roleLbl)} (${list.length})</b></td></tr>`+list.map(p=>`<tr><td><a class="lk" onclick="openD({t:'mperf',n:decodeURIComponent('${encodeURIComponent(p.name)}')})">${esc(p.name)}</a></td><td>${esc(p.role)}</td><td>${esc(p.team)}</td><td>${p.open}</td><td>${p.done}</td><td>${p.delays}</td><td><b>${p.onTime===null?'—':p.onTime+'%'}</b>${p.returned?` <span class="tag" title="Tracked separately — does not reduce on-time %">${p.returned} returned</span>`:''}</td></tr>`).join('')).join('');
 const perfT=crd(mgr?'Team performance (per individual, grouped by role)':'My performance',`<p class="mute" style="margin:0 0 10px;font-size:12px">Calculated per individual (no team aggregate score). Delivery is measured at submission; reviewer delays are excluded and returned-with-changes is tracked separately.</p><div class="tw"><table><thead><tr><th scope="col">Member</th><th scope="col">Role</th><th scope="col">Team</th><th scope="col">Open</th><th scope="col">Submitted / Done</th><th scope="col">Delays</th><th scope="col">On-time % · Returned</th></tr></thead><tbody>${perfRows||'<tr><td colspan="7" class="mute">No matching members.</td></tr>'}</tbody></table></div>`);
 const prog=crd('Client plan execution progress',PLANS.filter(p=>mb.includes(p.brand)&&(!q||(p.brand+' '+p.title).toLowerCase().includes(q))).map(p=>{const doneCount=p.items.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length,pct=p.items.length?Math.round(doneCount/p.items.length*100):0;return bar(`${p.brand} · ${p.title} (${pct}%)`,doneCount,p.items.length)}).join('')||'<p class="mute" style="margin:0">No matching plans.</p>');
 const brandProgRows=mb.filter(bn=>!q||bn.toLowerCase().includes(q)).map(bn=>{
  const bt=tkAll.filter(t=>t.brand===bn),bd=bt.filter(dn).length,bo=bt.filter(od).length,bpct=bt.length?Math.round(bd/bt.length*100):0;
  const bps=PLANS.filter(p=>p.brand===bn),bit=bps.flatMap(p=>p.items||[]),bap=bit.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length,cpct=bit.length?Math.round(bap/bit.length*100):0;
  const bObj=D.brands.rows.find(b=>b.name===bn)||{};
  return `<tr><td><a class="lk" onclick="S.page='brands';S.brand=decodeURIComponent('${encodeURIComponent(bn)}');S.sub=null;render(false)"><b>${esc(bn)}</b></a></td><td>${esc(bObj.teamId||'—')}</td><td>${bd} / ${bt.length} <span class="tag">${bpct}%</span></td><td>${bt.length-bd}</td><td>${bo?`<span class="pill er">${bo}</span>`:'0'}</td><td>${bap} / ${bit.length} <span class="tag">${cpct}%</span></td></tr>`;
 }).join('');
 const brandProgCard=crd('Brand progress tracking',`<div class="tw"><table><thead><tr><th scope="col">Brand</th><th scope="col">Team</th><th scope="col">Tasks completed</th><th scope="col">In progress / open</th><th scope="col">Overdue</th><th scope="col">Content approved / published</th></tr></thead><tbody>${brandProgRows||'<tr><td colspan="6" class="mute">No matching brands.</td></tr>'}</tbody></table></div>`);
 if(R==='emp')return hdr('My performance','Your own on-time delivery, delays and workflow status.')+perfT+workflowTrackerCard(L.filter(([i])=>i.assignee===MEN[R]));
 if(R==='cc')return hdr('Reports','Your content, performance and workflow status.')+prog+perfT+workflowTrackerCard(L.filter(([i])=>i.assignee===MEN[R]));
 const rep=MR.filter(r=>(mgr?mb.includes(r.brand):r.brand===curClientBrand()&&r.ok&&r.sh)&&(!q||(r.brand+' '+r.month+' '+(r.ai||'')).toLowerCase().includes(q))).sort((a,b)=>b.month.localeCompare(a.month));
 if(R==='client')return hdr('Reports','Plan progress, approved & published content for '+curClientBrand()+'.')+prog+sec('Approved and published content',L.filter(([i])=>['APPROVED','PUBLISHED'].includes(i.stage)))+(rep.length?'<h2 style="margin:24px 0 12px">Monthly performance reports (shared with you)</h2>'+repHistoryTable(rep)+rep.map(r=>repCard(r,false)).join(''):'');
 const filterBar=`<div class="card" style="margin-bottom:16px;padding:14px 18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b style="font-size:13px">Filter analytics:</b><select aria-label="Filter reports by brand" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:#fff" onchange="setRepFilter('brand',this.value)"><option value="">All ${R==='am'?'assigned':'workspace'} brands (${mbAll.length})</option>${mbAll.map(b=>`<option value="${esc(b)}" ${selBrand===b?'selected':''}>${esc(b)}</option>`).join('')}</select><select aria-label="Filter reports by team" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:#fff" onchange="setRepFilter('team',this.value)"><option value="">All teams (${T.length})</option>${T.map(t=>`<option value="${esc(t)}" ${selTeam===t?'selected':''}>${esc(t)}</option>`).join('')}</select>${selBrand||selTeam?`<button class="btn sm t" onclick="S.repBrand='';setRepFilter('team','')">Reset filters</button>`:''}</div>`;
 const totalTasks=apiProg?apiProg.totalTasks:tk.length;
 const completedCount=apiProg?apiProg.completedTasks:tk.filter(dn).length;
 const inProgCount=apiProg?(apiProg.inProgressTasks+apiProg.todoTasks+apiProg.submittedTasks+apiProg.inReviewTasks+apiProg.needsChangesTasks):tk.filter(t=>!dn(t)).length;
 const overdueCount=apiProg?apiProg.overdueTasks:tk.filter(od).length;
 const compRate=apiProg?apiProg.completionRate:(totalTasks?Math.round(completedCount/totalTasks*100):0);
 const avgHours=apiProg&&apiProg.averageCompletionTime!=null?`${apiProg.averageCompletionTime}h`:null;
 const awaitReviewCount=L.filter(([i])=>i.stage==='IN_REVIEW'||i.stage==='CLIENT_REVIEW').length;
 const approvedPubItems=L.filter(([i])=>['APPROVED','PUBLISHED'].includes(i.stage));
 const scopedCrs=CHANGE_REQS.filter(cr=>mb.includes(cr.brand));
 const summaryCards=`<div class="stats" style="margin-bottom:16px"><div class="stat"><span class="mono mute">Completed tasks</span><b>${completedCount}</b></div><div class="stat"><span class="mono mute">In progress / open</span><b>${inProgCount}</b></div><div class="stat ${overdueCount?'al':''}"><span class="mono mute">Overdue tasks</span><b>${overdueCount}</b></div><div class="stat"><span class="mono mute">Awaiting review</span><b>${awaitReviewCount}</b></div><div class="stat"><span class="mono mute">Approved / published</span><b>${approvedPubItems.length}</b></div><div class="stat"><span class="mono mute">Completion rate</span><b>${compRate}%</b>${avgHours?`<span class="mute" style="font-size:11px">Avg time: ${esc(avgHours)}</span>`:''}</div></div>`;
 const st={};if(apiProg){[['TODO',apiProg.todoTasks],['IN_PROGRESS',apiProg.inProgressTasks],['SUBMITTED',apiProg.submittedTasks],['IN_REVIEW',apiProg.inReviewTasks],['NEEDS_CHANGES',apiProg.needsChangesTasks],['COMPLETED',apiProg.completedTasks],['CANCELLED',apiProg.cancelledTasks]].forEach(([k,v])=>{if(v>0)st[k]=v})}else{tk.forEach(t=>st[t.status]=(st[t.status]||0)+1)}
 const odList=tk.filter(od);
 const odCard=crd('Overdue tasks ('+overdueCount+')',odList.length?`<div class="tw"><table><thead><tr><th scope="col">Task</th><th scope="col">Brand</th><th scope="col">Assignee</th><th scope="col">Deadline</th><th scope="col">Status</th></tr></thead><tbody>${odList.map(t=>`<tr><td><a class="lk" onclick="tdet(${t.id})">${esc(t.title)}</a></td><td>${esc(t.brand)}</td><td>${esc(t.assignee)}</td><td>${dl(t)}</td><td>${pill(t.status)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No overdue tasks right now.</p>');
 const wl={};tk.filter(t=>!dn(t)).forEach(t=>wl[t.assignee]=(wl[t.assignee]||0)+1);const ac={};L.forEach(([i])=>i.hist.forEach(h=>ac[h.a]=(ac[h.a]||0)+1));
 if(scopedCrs.length){ac['Client change requests (total)']=scopedCrs.length;const pCrCnt=scopedCrs.filter(c=>c.status==='PENDING').length;if(pCrCnt)ac['Client change requests (pending)']=pCrCnt}
 return hdr('Reports & analytics',R==='am'?'Live workspace analytics for your assigned brands (tasks, content plans, approvals, change requests & workload).':'Live workspace analytics across all brands (tasks, content plans, approvals, change requests & workload).')+filterBar+summaryCards+brandProgCard+prog+crd('Tasks by status · '+completedCount+' completed · '+overdueCount+' overdue',Object.entries(st).map(([k,v])=>bar(lab(k),v,totalTasks)).join('')||'<p class="mute" style="margin:0">No tasks.</p>')+odCard+crd('Content awaiting review & workflow stages',Object.keys(STG).map(s=>bar(STG[s],L.filter(([i])=>i.stage===s).length,L.length)).join(''))+sec('Approved and published content',approvedPubItems)+crd('Approval & change-request activity',Object.entries(ac).map(([k,v])=>bar(k,v,Math.max(L.length,scopedCrs.length,1))).join('')||'<p class="mute" style="margin:0">No decisions yet.</p>')+crd('Workload by employee (open tasks)',Object.entries(wl).map(([k,v])=>bar(k,v,tk.length)).join('')||'<p class="mute" style="margin:0">No open tasks.</p>')+crd('Workload by team',(()=>{const w={};tk.filter(t=>!dn(t)).forEach(t=>{const u=D.users.rows.find(x=>x.fullName===t.assignee),k=(u&&u.teamId)||'No team';w[k]=(w[k]||0)+1});return Object.entries(w).map(([k,v])=>bar(k,v,tk.length)).join('')||'<p class="mute" style="margin:0">No open tasks.</p>'})())+perfT+workflowTrackerCard(L)
 +`<h2 style="margin:24px 0 12px">Monthly performance reports <span class="mute" style="font-size:13px;font-weight:400">(separate CSV/Excel import — social metrics)</span></h2>${R==='am'?`<div class="card" style="margin-bottom:16px"><b>Upload the monthly Meta performance file (CSV / Excel)</b><p class="mute" style="margin:4px 0 10px">Social performance metrics (${MET.join(', ')}) come only from this monthly export — no automatic Meta sync. You review the numbers before anything is saved.</p><input type="file" accept=".csv,.xlsx,.xls,.tsv,.txt" onchange="repUp(this.files[0])"></div>`:''}`+repHistoryTable(rep)+rep.map(r=>repCard(r,R==='am')).join('')};
Object.assign(N,{workflow:['Workflow','check'],review:['Review','check'],calendar:['Calendar','cal'],requests:['Requests','clip'],reports:['Reports','bolt']});
{const add=(r,l)=>{const a=NAV[r];a.splice(a.indexOf('account'),0,...l)};add('admin',['workflow','calendar','reports']);add('am',['review','calendar','requests','reports']);add('cc',['reports']);add('emp',['reports']);add('client',['review','requests','reports'])}
const _v3=view;view=function(sk=true){enforceRoleRoute();ens();return _v3(sk)};

/* ===== v10: gaps found on re-check ===== */
function snapV(i){(i.vers=i.vers||[]).push({v:i.v,at:now(),s:Object.fromEntries(Object.entries(i).filter(([k])=>!['hist','comments','vers','pub','stage','v'].includes(k)))})}
function ow(i){const isCl=S.role==='client',o={DRAFT:isCl?'Account Manager':'Content Creator',CHANGES_REQUESTED:isCl?'Account Manager':'Content Creator',IN_REVIEW:'Account Manager',CLIENT_REVIEW:'Client',APPROVED:'Account Manager (to publish)',PUBLISHED:'—'}[i.stage];if(!isCl&&(i.stage==='DRAFT'||i.stage==='CHANGES_REQUESTED')&&i.assignee)return `<dl class="kv" style="margin:14px 0 0">${kvh([['Current owner',esc(i.assignee)],['Since',i.hist[i.hist.length-1]?esc(i.hist[i.hist.length-1].at):'Not started'],['Delay',(i.stage!=='PUBLISHED'&&((i.date&&i.date<TODAY)||(i.hist[i.hist.length-1]&&Math.floor((Date.now()-new Date(i.hist[i.hist.length-1].at.replace(' ','T')))/864e5)>=3)))?'<span class="pill er">Delayed</span>':'<span class="pill ok">On track</span>']])}</dl>`;const h=i.hist[i.hist.length-1],since=h?esc(h.at):'Not started',days=h?Math.floor((Date.now()-new Date(h.at.replace(' ','T')))/864e5):0,dly=i.stage!=='PUBLISHED'&&((i.date&&i.date<TODAY)||days>=3);
 return `<dl class="kv" style="margin:14px 0 0">${kvh([['Current owner',esc(o)],['Since',since],['Delay',dly?'<span class="pill er">Delayed</span>':'<span class="pill ok">On track</span>']])}</dl>`}
function reqItem(id){
 const r=REQ.find(x=>x.id===id||x._id===id),p=r&&PLANS.find(x=>x.brand===r.brand);
 if(!p)return toast('No content plan exists for this brand yet');
 const title=r.kind+': '+r.text.slice(0,50);
 const newIt={id:++IDN,title,type:'POST',campaign:'',platform:p.platform,date:TODAY,notes:r.text,assignee:r.assignee||'',priority:'MEDIUM',status:'TODO',stage:'DRAFT',v:1,comments:[],hist:[{at:now(),by:ME[S.role][0],role:ROLES[S.role],a:'Created from client request',r:r.text,v:1}],vers:[]};
 p.items.push(newIt);
 r.st='ACCEPTED';
 if(p._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  apiCall('/content-items',{method:'POST',body:{contentPlanId:p._id,title,type:'POST',scheduledDate:TODAY,notes:r.text}}).then(res=>{if(res?.id)newIt._id=res.id}).catch(()=>{});
 }
 toast('Content item created in “'+p.title+'”');
 view(false);
}
/* reminders for approaching / missed due dates */
function remind(){TK.forEach(t=>{if(t._rem||DONE4.includes(t.status)||!t.eff)return;const d=String(t.eff),diff=Math.round((new Date(d)-new Date(TODAY))/864e5);if(diff<0){t._rem=1;note('Task “'+t.title+'” is overdue',t.brand,true,[rl(t.assignee),'am','admin'].filter(Boolean))}else if(diff<=2){t._rem=1;note('Task “'+t.title+'” is due soon ('+d+')',t.brand,true,[rl(t.assignee),'am','admin'].filter(Boolean))}})}
{const _e=ens;ens=function(){_e();try{remind()}catch{/* ignore */}}}
/* dashboards: final overview per role — every card is live data and opens its source list */
function kp(){const R=S.role,cb=curClientBrand(),mb=myBrands(),L=allI().filter(vis).filter(([i])=>R!=='emp'||i.assignee===MEN[R]),n=s=>L.filter(([i])=>i.stage===s).length,all=R==='admin'||R==='am',tk=TK.filter(t=>R==='admin'?true:R==='am'?(mb.includes(t.brand)||t.by===MEN.am||t.assignee===MEN.am):(R==='client'?t.brand===cb:t.assignee===MEN[R])),dn=t=>DONE4.includes(t.status),
 od=tk.filter(isOd),up=tk.filter(t=>!dn(t)&&t.eff&&t.eff>=TODAY).sort((p,q)=>String(p.eff).localeCompare(String(q.eff))),
 apiProg=all?API_CACHE.progress:null,
 odCnt=apiProg?apiProg.overdueTasks:od.length,
 pr=PLANS.filter(p=>mb.includes(p.brand)),g=pr.reduce((s,p)=>s+p.items.filter(i=>['APPROVED','PUBLISHED'].includes(i.stage)).length,0),tot=pr.reduce((s,p)=>s+p.items.length,0),pc=tot?Math.round(g/tot*100)+'%':'—',
 rq=REQ.filter(r=>(r.st==='SUBMITTED'||r.st==='UNDER_REVIEW')&&mb.includes(r.brand)).length,
 cd=apiProg?apiProg.completedTasks:tk.filter(dn).length,
 briefsNeed=D.briefs.rows.filter(b=>mb.includes(b.brandId)&&['GENERATED','NEEDS_CHANGES','FAILED'].includes(b.status)).length,
 plansNeed=pr.filter(p=>(p.status||'DRAFT')==='IN_REVIEW').length,
 clRepCnt=MR.filter(r=>r.brand===cb&&r.ok&&r.sh).length,
 clNotifCnt=D.notifications.rows.filter(x=>!x.isRead&&isNotifVisible(x)).length,
 empPerf=calcMemberPerf(MEN[R]),
 t=R==='admin'?[
  ['Content awaiting review',n('IN_REVIEW')+n('CLIENT_REVIEW'),"go('workflow')"],
  ['Approved / published',n('APPROVED')+n('PUBLISHED'),"go('workflow')"],
  ['Overdue tasks',odCnt,"S.ts='all';go('tasks')"],
  ['Plan completion',pc,"go('reports')"]
 ]
 :R==='am'?[
  ['Briefs needing action',briefsNeed,"go('brands')"],
  ['Plans needing action',plansNeed,"go('brands')"],
  ['Waiting for my review',n('IN_REVIEW'),"go('review')"],
  ['Waiting for the client',n('CLIENT_REVIEW'),"go('review')"],
  ['Client change requests',CHANGE_REQS.filter(cr=>cr.status==='PENDING'&&mb.includes(cr.brand)).length,"go('review')"],
  ['Plan completion',pc,"go('reports')"],
  ['Overdue tasks',odCnt,"S.tw='team';go('tasks')"]
 ]
 :R==='client'?[
  ['Plan progress',pc,"go('plans')"],
  ['Awaiting my approval',n('CLIENT_REVIEW'),"go('review')"],
  ['Approved & published',n('APPROVED')+n('PUBLISHED'),"go('review')"],
  ['Shared reports',clRepCnt,"go('reports')"],
  ['Unread notifications',clNotifCnt,"go('notifications')"]
 ]
 :[
  ['My open tasks',tk.filter(x=>!dn(x)).length,"S.tw='mine';go('tasks')"],
  ['Upcoming deadlines',up.length,"S.tw='mine';go('tasks')"],
  ['Overdue',od.length,"S.tw='mine';go('tasks')"],
  ['Returned with changes',n('CHANGES_REQUESTED')+tk.filter(x=>x.status==='NEEDS_CHANGES').length,"S.tw='mine';S.ts='NEEDS_CHANGES';go('tasks')"],
  ['Completed',cd,"S.tw='mine';S.ts='COMPLETED';go('tasks')"],
  ['On-time delivery',empPerf.onTime===null?'—':empPerf.onTime+'%',"go('reports')"]
 ];
 return `<div style="margin-top:24px"><h2 style="margin-bottom:12px">Content &amp; delivery overview</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:16px">${t.map(x=>`<button type="button" onclick="${x[2]}" style="text-align:left;cursor:pointer;border:1px solid var(--line);border-radius:16px;padding:14px;background:#fff;font:inherit"><div class="mono mute">${x[0]}</div><b style="font-size:26px;display:block;margin-top:4px">${x[1]}</b><span class="mute" style="font-size:11px">Open list →</span></button>`).join('')}</div>${R==='client'?'':crd('Upcoming deadlines',up.slice(0,5).map(x=>`<div style="padding:6px 0;border-top:1px solid var(--line)"><a class="lk" onclick="tdet(${x.id})">${esc(x.title)}</a> <span class="mute">· ${esc(x.assignee)} · ${dl(x)}</span></div>`).join('')||'<p class="mute" style="margin:0">Nothing due soon.</p>')}</div>`}
{const _pd2=PAGES.dashboard;PAGES.dashboard=()=>_pd2()+kp()}
/* error state */
{const _v4=view;view=function(sk=true){enforceRoleRoute();try{return _v4(sk)}catch{const v=$('#view');if(v)v.innerHTML='<div class="card empty"><h2>Something went wrong</h2><p class="mute">This page could not be loaded.</p><button class="btn p" onclick="view(false)">Try again</button></div>'}}}

/* ===== v10b: work requested from team members (strategy, content plan…) ===== */
let WRK=[{id:1,brand:'Nord Coffee',kind:'Strategy',note:'Draft the content strategy for the seasonal menu launch.',to:MEN.cc,by:'Omar Haddad',deadline:'2026-11-27',st:'REQUESTED'},{id:2,brand:'Lumen Skincare',kind:'Content plan',note:'Build the December content plan for TikTok.',to:MEN.cc,by:'Omar Haddad',deadline:'2026-11-30',st:'REQUESTED'}];
const WSP=s=>`<span class="pill ${{REQUESTED:'wn',STARTED:'in',DONE:'ok'}[s]}">${esc(lab(s))}</span>`;
const wst=w=>w.st==='STARTED'&&w.task&&DONE4.includes((TK.find(t=>t.id===w.task)||{}).status)?'DONE':w.st;
function startWork(id){const w=WRK.find(x=>x.id===id);if(!w||w.st!=='REQUESTED')return;const tid=Math.max(0,...TK.map(t=>t.id))+1;TK.unshift(mk(tid,w.kind+': '+w.brand,'CREATION','IN_PROGRESS','HIGH',w.to,w.by,w.brand,[],w.deadline,w.deadline,w.note));w.st='STARTED';w.task=tid;note(w.to+' started the '+w.kind.toLowerCase(),w.brand,true,['am','admin']);toast('Moved to My Work');view(false)}
function wrkOpen(id){const w=WRK.find(x=>x.id===id);S.det=null;S.page='brands';S.brand=w.brand;S.sub=w.kind==='Strategy'?'strategy':'platforms';S.q='';render(false)}
function wrkNew(){ask('Request work from a team member',[['brand','Brand','select',D.brands.rows.map(b=>b.name)],['kind','What is needed','select',['Strategy','Content plan','Other']],['to','Assign to','select',D.users.rows.filter(u=>u.roleId!=='Client').map(u=>u.fullName)],['deadline','Deadline','date'],['note','Details','textarea']],v=>{WRK.unshift({id:++IDN,brand:v.brand,kind:v.kind,note:(v.note||'').trim(),to:v.to,by:MEN[S.role],deadline:v.deadline||'',st:'REQUESTED'});note('New work request: '+v.kind+' for '+v.brand,v.brand,true,[rl(v.to),'admin'].filter(Boolean));view(false)})}
function wTable(l,mine){return l.length?`<div class="tw"><table><thead><tr><th scope="col">Brand</th><th scope="col">Request</th><th scope="col">Details</th><th scope="col">${mine?'From':'To'}</th><th scope="col">Deadline</th><th scope="col">Status</th><th scope="col"></th></tr></thead><tbody>${l.map(w=>{const s=wst(w);return `<tr><td>${esc(w.brand)}</td><td><span class="tag">${esc(w.kind)}</span></td><td>${esc(w.note)||'—'}</td><td>${esc(mine?w.by:w.to)}</td><td><span class="mono">${esc(w.deadline||'—')}</span></td><td>${WSP(s)}</td><td>${mine?`<div class="ra">${s==='REQUESTED'?`<button class="btn sm p" onclick="startWork(${w.id})">Start work</button>`:s==='STARTED'?`<button class="btn sm p" onclick="S.tw='mine';go('tasks')">Open in My Work</button>`:''}${S.role==='cc'?`<button class="btn sm" onclick="wrkOpen(${w.id})">Open ${w.kind==='Strategy'?'strategy':'platforms'}</button>`:''}</div>`:''}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">Nothing requested yet.</p>'}
{const _rq=PAGES.requests;PAGES.requests=()=>{const h=_rq(),m='</p></div></div>',n=h.indexOf(m)+m.length,R=S.role,q=(S.q||'').trim().toLowerCase(),mw=w=>!q||[w.brand,w.kind,w.note,w.to,w.by,w.deadline,wst(w)].join(' ').toLowerCase().includes(q);if(n<m.length||R==='client')return h;
 return h.slice(0,n)+(R==='cc'||R==='emp'?crd('Requested from me',wTable(WRK.filter(w=>w.to===MEN[R]&&mw(w)),true)):crd('Work requested from the team',(R==='am'?`<button class="btn sm p" style="margin-bottom:10px" onclick="wrkNew()">+ Request work</button>`:'')+wTable(WRK.filter(mw),false)))+h.slice(n)}}
/* ===== v10c: "Add your work" page — links and files for tasks and content items ===== */
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const attList=l=>(l||[]).map(x=>{const su=safeUrl(x.url);return `<div style="padding:8px 0;border-top:1px solid var(--line);overflow:hidden;text-overflow:ellipsis">${x.kind==='link'?`🔗 <a class="lk" href="${esc(su||'#')}" target="_blank" rel="noopener noreferrer">${esc(x.name)}</a>`:`📄 <a class="lk" href="${esc(su||'#')}" download="${esc(x.name)}" rel="noopener noreferrer">${esc(x.name)}</a> <span class="mute">${kb(x.size||0)}</span>`}${x.by?`<div class="mute" style="font-size:12px">${esc(x.by)} · ${esc(x.at)}</div>`:''}</div>`}).join('');
function openSub(kind,id){S.sd={a:[],note:''};openD({t:'sub',kind,id})}
function subBack(){const d=S.det;S.sd=null;S.det={t:d.kind,id:d.id};view(false)}
function subLink(){const el=$('#sl'),u=((el&&el.value)||'').trim(),er=$('#sle'),su=safeUrl(u);if(!su||!/^https?:\/\/\S+\.\S+/i.test(su)){if(er)er.textContent='Paste a full link starting with http:// or https://';return}S.sd.a.push({kind:'link',name:su,url:su});view(false)}
function subFiles(fs){const L=[...fs];Promise.all(L.map(f=>new Promise(r=>{if(f.size>800*1024){toast(f.name+' is over 800 KB — paste a link to it instead');return r()}const x=new FileReader();x.onload=()=>{S.sd.a.push({kind:'file',name:f.name,url:x.result,size:f.size,type:f.type});r()};x.readAsDataURL(f)}))).then(()=>view(false))}
const subRm=i=>{S.sd.a.splice(i,1);view(false)};
function subHtml(d){const k=d.kind,f=k==='item'?fItem(d.id):null,o=k==='task'?TK.find(x=>x.id===d.id):f&&f[0];if(!o)return null;const A=S.sd||(S.sd={a:[],note:''}),ctx=k==='task'?esc(ctxL(o)):esc(f[1].brand)+' · '+esc(o.platform||'—')+' · '+esc(f[1].title),
 bx=(h,x)=>`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:10px">${h}</h2>${x}</div>`,inp='style="flex:1;border:1px solid var(--line);border-radius:12px;padding:12px;font:inherit"';
 return `${bk('subBack()',k==='task'?'Submit your work':'Add files & links',String(o.title||'').slice(0,40),[...whr().trail,String(o.title||'').slice(0,40)])}<div class="ph"><div><span class="eb">${esc(ROLES[S.role])}</span><h1>${k==='task'?'Submit your work':'Add files & links'}</h1><p class="mute">${esc(o.title)} · ${ctx}</p></div></div>`
 +bx('1 · Paste a link',`<div style="display:flex;gap:8px"><input id="sl" ${inp} placeholder="https://drive.google.com/…"><button class="btn p" onclick="subLink()">Add link</button></div><small id="sle" style="color:var(--et);display:block;min-height:16px"></small>`)
 +bx('2 · Upload files',`<input type="file" multiple onchange="subFiles(this.files)"><p class="mute" style="margin:8px 0 0;font-size:12px">Any file type. Up to 800 KB each in this demo — for bigger files paste a link.</p>`)
 +bx('Added ('+A.a.length+')',A.a.length?A.a.map((x,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)"><span style="overflow:hidden;text-overflow:ellipsis">${x.kind==='link'?'🔗':'📄'} ${esc(x.name)} ${x.size?`<span class="mute">${kb(x.size)}</span>`:''}</span><button class="btn sm dg" onclick="subRm(${i})">Remove</button></div>`).join(''):'<p class="mute" style="margin:0">Nothing added yet.</p>')
 +bx('Notes',`<textarea ${inp.replace('flex:1;','width:100%;box-sizing:border-box;min-height:90px;')} oninput="S.sd.note=this.value" placeholder="Anything the reviewer should know">${esc(A.note)}</textarea>`)
 +`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">${k==='task'?`<button class="btn p" onclick="subDone(true)">Submit for review</button>`:`<button class="btn p" onclick="subDone(false)">Save</button>${can2(o,'IN_REVIEW')?`<button class="btn" onclick="subDone(true)">Save & send to internal review</button>`:''}`}<button class="btn" onclick="subBack()">${k==='task'?'Cancel':'Skip for now'}</button></div>`}
async function subDone(send){const d=S.det,A=S.sd;if(!d||!A||A._submitted)return;if(d.kind==='task'&&!A.a.length)return toast('Add at least one link or file first');if(d.kind==='item'&&!A.a.length&&!(A.note||'').trim())return toast('Add a link, a file or a note first');
 A._submitted=true;const restoreBtn=setBtnBusy(resolveActionBtn(),send?'Submitting…':'Saving…');const at=now(),by=ME[S.role][0],add=A.a.map(x=>({...x,at,by}));
 if(d.kind==='task'){
  const t=TK.find(x=>x.id===d.id);
  const link=add.find(x=>x.kind==='link'&&safeUrl(x.url));
  let submissionUrl=link?safeUrl(link.url):'';
  // If only local files were attached, upload first file to backend to get a persistent URL.
  if(!submissionUrl){
   const file=add.find(x=>x.kind==='file'&&x.url&&String(x.url).startsWith('data:'));
   if(file&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
    try{
     const res=await fetch(String(file.url));
     const blob=await res.blob();
     const fd=new FormData();
     fd.append('file', new File([blob], file.name||'attachment', {type:file.type||blob.type||'application/octet-stream'}));
     const up=await apiCall('/files/upload',{method:'POST',body:fd,isForm:true});
     submissionUrl=up?.url||up?.data?.url||up?.fileUrl||up?.data?.fileUrl||'';
     if(submissionUrl&&!/^https?:\/\//i.test(submissionUrl))submissionUrl=new URL(submissionUrl,location.origin).href;
    }catch(err){A._submitted=false;restoreBtn();toast(err?.message||'Could not upload file. Please add an external link instead.');return}
   }
  }
  if(!submissionUrl){A._submitted=false;restoreBtn();return toast('Add an external http/https link (file hosted outside the system) before submitting.')}
  t.atts=(t.atts||[]).concat(add);
  if(A.note)t.sub=A.note;
  const notes=(A.note||'').trim();
  // Persist to backend when task is linked to DB
  if(t._id&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
   try{
    await apiCall('/tasks/'+t._id+'/submit',{method:'POST',body:{submissionUrl,submissionNotes:notes||null}});
   }catch(err){A._submitted=false;restoreBtn();toast(err?.message||'Could not submit task to server');return}
  }
  t.submissionUrl=submissionUrl;
  t.submissionNotes=notes;
  S.sd=null;S.det=null;window._pass=1;return tset(d.id,'SUBMITTED')
 }
 const i=fItem(d.id)[0];
 const link=add.find(x=>x.kind==='link'&&safeUrl(x.url));
 const noteText=(A.note||'').trim();
 i.atts=(i.atts||[]).concat(add.map(x=>({...x,v:i.v})));
 if(noteText)i.notes=(i.notes?i.notes+'\n':'')+noteText;
 if(link&&safeUrl(link.url))i.reference=safeUrl(link.url);
 if(add.length||noteText)logH(i,'Added '+(add.length?add.length+' file'+(add.length===1?'':'s')+'/link'+(add.length===1?'':'s'):'a note'),noteText||'');
 // Persist content item text/link to backend (DB), not only localStorage
 if(typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){
  try{
   if(!i._id){
    const plan=PLANS.find(pp=>(pp.items||[]).some(x=>x.id===i.id));
    if(plan&&plan._id){
     const list=await apiCall('/content-items?contentPlanId='+plan._id).catch(()=>null);
     const arr=Array.isArray(list)?list:(list?.contentItems||list?.items||list?.data||[]);
     const match=arr.find(x=>String(x.title||'').trim()===String(i.title||'').trim()&&String(x.type||'').toUpperCase()===String(i.type||'').toUpperCase());
     if(match&&match.id)i._id=match.id;
    }
   }
   if(i._id){
    const payload={};
    if(noteText||i.notes)payload.notes=i.notes||noteText;
    if(i.reference)payload.reference=i.reference;
    if(link&&safeUrl(link.url))payload.materialUrl=safeUrl(link.url);
    if(Object.keys(payload).length)await apiCall('/content-items/'+i._id,{method:'PATCH',body:payload});
   }else{
    console.warn('Content item has no server id; attachment saved locally only');
    toast('Saved locally. Open item again after sync to persist link to DB.');
   }
  }catch(err){console.warn('Content item attachment save failed',err);toast('Saved locally, but server sync failed: '+(err?.message||'unknown error'))}
 }
 S.sd=null;S.det={t:'item',id:d.id};
 if(send&&can2(i,'IN_REVIEW'))mv(d.id,'IN_REVIEW');
 else{toast('Saved');view(false)}}
{const _ts=tset;tset=function(id,s,notes=''){if(s==='SUBMITTED'&&!window._pass&&S.role==='emp'){const t=TK.find(x=>x.id===id);if(t&&t.kind==='CREATION')return submitTaskModal(id);return openSub('task',id)}window._pass=0;return _ts(id,s,notes)}}
{const _td=taskDet;taskDet=function(id){const b=_td(id);if(!b)return b;const t=TK.find(x=>x.id===id),p=t.after&&TK.find(x=>x.id===t.after),s=t.atts&&t.atts.length?t:p&&p.atts&&p.atts.length?p:null;
 return b+(s?`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:6px">Submitted work</h2>${s.sub?`<p style="margin:0 0 6px">${esc(s.sub)}</p>`:''}${attList(s.atts)}</div>`:'')}}
{const _i3=itemDet;itemDet=function(id){const b=_i3(id);if(!b)return b;const i=fItem(id)[0],ed=['cc','am','admin'].includes(S.role)&&i.stage!=='PUBLISHED';
 return b+`<div class="card" style="margin-top:16px"><h2 style="margin-bottom:6px">Files & links (${(i.atts||[]).length})</h2>${attList(i.atts)||'<p class="mute" style="margin:0">Nothing attached yet.</p>'}${ed?`<button class="btn sm p" style="margin-top:12px" onclick="openSub('item',${id})">+ Add files or links</button>`:''}</div>`}}
/* ===== v11: demo data survives a refresh ===== */
const SK='agency-clean-demo-2026-12-10';
function sv(){try{localStorage.setItem(SK,JSON.stringify({rows:Object.fromEntries(Object.keys(D).filter(k=>D[k]&&Array.isArray(D[k].rows)).map(k=>[k,D[k].rows])),PLANS,REQ,MR,WRK,TK,TASKS,T,TX,IDN}))}catch{if(!window._qw){window._qw=1;toast('Browser storage is full — remove large files to keep saving')}}}
function ld(){try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(!o)return;const rp=(x,y)=>{x.length=0;x.push(...y)};Object.keys(o.rows).forEach(k=>{if(D[k])D[k].rows=o.rows[k]});rp(PLANS,o.PLANS);rp(TK,o.TK);rp(TASKS,o.TASKS);rp(T,o.T);Object.keys(TX).forEach(k=>delete TX[k]);Object.assign(TX,o.TX);REQ=o.REQ;MR=o.MR;if(o.WRK)WRK=o.WRK;IDN=o.IDN}catch{/* ignore */}}
ld();
{const _v5=view;view=function(sk=true){enforceRoleRoute();const r=_v5(sk);sv();return r}}

/* ===== v12: admin Workflow page, split by brand ===== */
S.wf='';
const wfGo=i=>{S.wf=i<0?'':D.brands.rows[i].name;view(false)};
PAGES.workflow=()=>{const q=(S.q||'').trim().toLowerCase(),B=D.brands.rows,bi=B.findIndex(b=>b.name===S.wf),dn=t=>DONE4.includes(t.status),od=isOd,
 inf=b=>({L:allI().filter(([,p])=>p.brand===b.name),tk:TK.filter(t=>t.brand===b.name),rq:REQ.filter(r=>r.brand===b.name),s:sg(b.name)});
 if(bi<0){const bf=B.map((b,i)=>({b,i})).filter(({b})=>!q||[b.name,b.industry,b.teamId,b.accountManagerId,b.status].join(' ').toLowerCase().includes(q));return hdr('Workflow','Everything happening in each brand. Pick a brand to see the detail.')+(bf.length?`<div class="cards">${bf.map(({b,i})=>{const f=inf(b);return `<div class="card tc" style="cursor:pointer" onclick="wfGo(${i})"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font-size:16px">${esc(b.name)}</b>${pill(b.status)}</div><div class="mute" style="font-size:12px">${esc(b.teamId)} · ${esc(b.accountManagerId)}</div><div>${Object.keys(STG).filter(s=>f.L.some(([x])=>x.stage===s)).map(s=>`${SP(s)}<span class="mute">×${f.L.filter(([x])=>x.stage===s).length}</span> `).join('')||'<span class="mute">No content yet</span>'}</div><div class="dash" style="margin:2px 0"></div><div><span class="tag">${f.tk.filter(t=>!dn(t)).length} open tasks</span><span class="tag">${f.tk.filter(od).length} overdue</span><span class="tag">${f.rq.filter(r=>['SUBMITTED','ASSIGNED'].includes(r.st)).length} requests</span></div></div>`}).join('')}</div>`:`<div class="card empty"><h2>Nothing here yet</h2><p class="mute">No brands match your search.</p></div>`)}
 const b=B[bi],f=inf(b),ev=f.L.flatMap(([i])=>i.hist.map(h=>({...h,t:i.title}))).sort((p,q)=>q.at.localeCompare(p.at)).slice(0,10),em=t=>`<p class="mute" style="margin:0">${t}</p>`;
 return `${bk('wfGo(-1)',esc(b.name),'All brands',[['Workflow','wfGo(-1)']])}`+hdr(esc(b.name),esc(b.industry||'')+' · '+esc(b.teamId)+' · Account manager: '+esc(b.accountManagerId))
 +crd('Strategy',`<dl class="kv" style="margin:0">${kvh([['Brand status',pill(b.status)],['Strategy',esc(f.s.st)+' / '+(esc(f.s.out)||'—')]])}</dl>`)
 +(PLANS.filter(p=>p.brand===b.name).map(p=>sec(esc(p.platform||'—')+' · '+esc(p.title),p.items.map(i=>[i,p]))).join('')||crd('Content',em('No content plans yet.')))
 +crd('Tasks ('+f.tk.length+')',f.tk.length?`<div class="tw"><table><thead><tr><th scope="col">Task</th><th scope="col">Assigned to</th><th scope="col">Status</th><th scope="col">Deadline</th></tr></thead><tbody>${f.tk.map(t=>`<tr><td><a class="lk" onclick="openD({t:'task',id:${t.id}})">${esc(t.title)}</a></td><td>${esc(t.assignee)}</td><td>${pill(t.status)}</td><td><span class="mono">${dl(t)||'—'}</span></td></tr>`).join('')}</tbody></table></div>`:em('No tasks.'))
 +crd('Client requests ('+f.rq.length+')',f.rq.map(r=>`<div style="padding:8px 0;border-top:1px solid var(--line)">${RQP(r.st)} ${esc(r.text)} <span class="mute">· ${esc(r.kind)} · ${esc(r.at)}</span></div>`).join('')||em('No requests.'))
 +crd('Recent activity',ev.map(h=>`<div style="padding:8px 0;border-top:1px solid var(--line)"><b>${esc(h.t)}</b> · ${esc(h.a)} <span class="mute">${esc(h.by)} · ${esc(h.at)}</span></div>`).join('')||em('No activity yet.'))};

/* ===== v13: edit each part of a team on its own ===== */
const tck=(c,l,on,nt)=>`<div class="ck">${l.map(v=>`<label><input type="checkbox" data-${c}="${esc(v)}" ${on.includes(v)?'checked':''}>${esc(v)}${nt&&nt(v)?` <span class="mute">· ${esc(nt(v))}</span>`:''}</label>`).join('')}</div>`;
const tdlg=(h,n,body,js)=>modal(`<div class="dlg"><h2>${h}</h2><p class="mute" style="margin:0 0 16px">${esc(n)}</p>${body}<div class="ft"><button class="btn" onclick="closeM()">Cancel</button><button class="btn p" onclick="${js}">Save</button></div></div>`);
function teamEditAbout(i){const n=T[i],x=TX[n],U=[...new Set([x.lead,...D.users.rows.filter(u=>u.roleId!=='Client').map(u=>u.fullName)])];
 tdlg('Edit description & lead',n,`<div class="fl"><label>Description</label><textarea id="ta1">${esc(x.desc==='—'?'':x.desc)}</textarea></div><div class="fl"><label>Team lead</label><select id="ta2">${U.map(u=>`<option value="${esc(u)}" ${u===x.lead?'selected':''}>${esc(u)}</option>`).join('')}</select></div>`,`teamSaveAbout(${i})`)}
function teamSaveAbout(i){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted||!$('#ta1'))return;dlg._submitted=true;const n=T[i],x=TX[n];const desc=$('#ta1').value.trim(),lead=$('#ta2').value;x.desc=desc||'—';x.lead=lead;closeM();toast('Team updated');view(false);const teamId=API_CACHE.teamsByName[n];if(teamId&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){const leadUser=D.users.rows.find(u=>u.fullName===lead);const leadId=leadUser?._id||API_CACHE.usersByName[lead]||null;apiCall('/teams/'+teamId,{method:'PATCH',body:{description:desc||null,teamLeadId:leadId}}).catch(err=>{toast('Saved locally, but server sync failed: '+(err?.message||'error'));});}}
function teamEditMem(i){const n=T[i],U=D.users.rows.filter(u=>u.roleId!=='Client');tdlg('Edit members',n,`<div class="fl"><label>Members</label>${tck('tm',U.map(u=>u.fullName),U.filter(u=>u.teamId===n).map(u=>u.fullName),v=>{const u=U.find(y=>y.fullName===v);return u.teamId&&u.teamId!==n&&u.teamId!=='—'?'now in '+u.teamId:''})}</div><p class="mute" style="font-size:12px;margin:0">Choosing someone who is in another team moves them here.</p>`,`teamSaveMem(${i})`)}
function teamSaveMem(i){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;dlg._submitted=true;const n=T[i],on=[...document.querySelectorAll('[data-tm]:checked')].map(c=>c.dataset.tm);const changes=[];D.users.rows.forEach(u=>{const prevTeam=u.teamId;if(on.includes(u.fullName)){if(prevTeam!==n)changes.push({u,action:(prevTeam&&prevTeam!=='—'&&API_CACHE.teamsByName[prevTeam])?'move':'add',fromTeam:prevTeam});u.teamId=n}else if(prevTeam===n){changes.push({u,action:'remove',fromTeam:n});u.teamId='—'}});closeM();toast('Members updated');view(false);const teamId=API_CACHE.teamsByName[n];if(teamId&&changes.length&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){(async()=>{try{for(const ch of changes){const uid=ch.u._id||API_CACHE.usersByName[ch.u.fullName];if(!uid)continue;if(ch.action==='move'){const oldId=API_CACHE.teamsByName[ch.fromTeam];if(oldId)await apiCall('/teams/'+oldId+'/members/'+uid+'/move',{method:'POST',body:{targetTeamId:teamId}});else await apiCall('/teams/'+teamId+'/members',{method:'POST',body:{userId:uid}});}else if(ch.action==='add'){await apiCall('/teams/'+teamId+'/members',{method:'POST',body:{userId:uid}});}else if(ch.action==='remove'){await apiCall('/teams/'+teamId+'/members/'+uid,{method:'DELETE'});}}}catch(err){toast('Saved locally, but server sync failed: '+(err?.message||'error'));}})();}}
function teamEditBr(i){const n=T[i],B=D.brands.rows;tdlg('Edit brands',n,`<div class="fl"><label>Brands</label>${tck('tb',B.map(b=>b.name),B.filter(b=>b.teamId===n).map(b=>b.name),v=>{const b=B.find(y=>y.name===v);return b.teamId&&b.teamId!==n&&b.teamId!=='—'?'now with '+b.teamId:''})}</div><p class="mute" style="font-size:12px;margin:0">Choosing a brand that belongs to another team moves it here.</p>`,`teamSaveBr(${i})`)}
function teamSaveBr(i){const dlg=$('.ov .dlg');if(!dlg||dlg._submitted)return;dlg._submitted=true;const n=T[i],on=[...document.querySelectorAll('[data-tb]:checked')].map(c=>c.dataset.tb);const changes=[];D.brands.rows.forEach(b=>{const prevTeam=b.teamId;if(on.includes(b.name)){if(prevTeam!==n)changes.push({b,assign:true});b.teamId=n}else if(prevTeam===n){changes.push({b,assign:false});b.teamId='—'}});closeM();toast('Brands updated');view(false);const teamId=API_CACHE.teamsByName[n];if(teamId&&changes.length&&typeof getApiToken==='function'&&getApiToken()&&!S.offlineMode){(async()=>{try{for(const ch of changes){const bid=ch.b._id||API_CACHE.brandsByName[ch.b.name];if(!bid)continue;await apiCall('/brands/'+bid,{method:'PATCH',body:{teamId:ch.assign?teamId:null}});}}catch(err){toast('Saved locally, but server sync failed: '+(err?.message||'error'));}})();}}

/* ===== v13b: Esc closes modal or leaves detail page; browser Back leaves detail page ===== */
{const _od=openD;openD=function(o){try{history.pushState({d:1},'')}catch{/* ignore */}return _od(o)}}
const leaveDet=()=>{if(S.det){if(S.det.t==='sub')subBack();else{S.det=null;view(false)}}};
function onKeyDown(e){
 if(e.key==='Escape'){
  const ovs=document.querySelectorAll('.ov');
  if(ovs.length){e.preventDefault();closeModalEl(ovs[ovs.length-1]);return}
  if(S.det)leaveDet();
 }
}

/* ===== v9: Express / Prisma Backend API Integration Bridge ===== */
const API_BASE=(window.__ORVIA_API_BASE__||'/api/v1').replace(/\/+$/,'');
const API_CACHE={roles:{},jobTitles:{},usersByName:{},usersById:{},teamsByName:{},brandsByName:{},platformsByAccount:{},plansByTitle:{},campaignsByName:{},strategiesByBrand:{},progress:null,teamPerformance:null};
const ROLE_API_TO_UI={ADMIN:'admin',ACCOUNT_MANAGER:'am',TEAM_LEADER:'cc',CONTENT_CREATOR:'cc',CREATIVE:'emp',EMPLOYEE:'emp',CLIENT:'client'};
function resolveUiRole(apiRole,apiTitle){
 const r=String(apiRole||'').trim().toUpperCase();
 const jt=String(apiTitle||'').trim().toLowerCase();
 if(r==='EMPLOYEE'&&/content\s*creator/i.test(jt))return 'cc';
 return ROLE_API_TO_UI[r]||'';
}
const ROLE_UI_TO_API={Admin:'ADMIN','Account Manager':'ACCOUNT_MANAGER','Content Creator':'CONTENT_CREATOR',Creative:'CREATIVE','Team Leader':'TEAM_LEADER',Client:'CLIENT'};
const ROLE_API_TO_LABEL={ADMIN:'Admin',ACCOUNT_MANAGER:'Account Manager',TEAM_LEADER:'Team Leader',CONTENT_CREATOR:'Content Creator',CREATIVE:'Creative',EMPLOYEE:'Creative',CLIENT:'Client'};

const LEGACY_TOKEN_KEYS=['orvia_access_token','orvia_refresh_token','orvia_user','accessToken','refreshToken'];
function purgeLegacyLocalTokens(){
 try{LEGACY_TOKEN_KEYS.forEach(k=>localStorage.removeItem(k))}catch{/* ignore */}
}
function safeUser(u){
 if(!u||typeof u!=='object')return null;
 const roleVal=typeof u.role==='object'&&u.role!==null?(u.role.name||''):u.role;
 return {id:u.id??null,fullName:String(u.fullName??''),email:String(u.email??''),role:String(roleVal??'')};
}
purgeLegacyLocalTokens();
function getApiToken(){
 purgeLegacyLocalTokens();
 try{return sessionStorage.getItem('orvia_access_token')||''}catch{return ''}
}
function setApiTokens(at,rt,u){
 purgeLegacyLocalTokens();
 try{
  if(at)sessionStorage.setItem('orvia_access_token',String(at));
  if(rt)sessionStorage.setItem('orvia_refresh_token',String(rt));
  if(u){const su=safeUser(u);if(su)sessionStorage.setItem('orvia_user',JSON.stringify(su))}
 }catch{/* ignore */}
}
function clearApiTokens(){
 purgeLegacyLocalTokens();
 try{
  ['orvia_access_token','orvia_refresh_token','orvia_user'].forEach(k=>sessionStorage.removeItem(k));
 }catch{/* ignore */}
}

let _refreshInFlight=null;

/*
 * Network resilience: a dead/slow backend used to make every sign-in and
 * account creation wait ~4s before the local demo fallback kicked in.
 * - Abort any request after API_TIMEOUT_MS instead of hanging.
 * - Trip a short circuit breaker after a 5xx / timeout / network error so the
 *   following requests fail instantly instead of waiting again.
 * - Reset the breaker as soon as any request succeeds.
 */
const API_TIMEOUT_MS=6000;
let _apiDownUntil=0;
function apiIsDown(){return Date.now()<_apiDownUntil}
function markApiDown(){_apiDownUntil=Date.now()+20000}
function apiDownError(){const e=new Error('API is temporarily unavailable. Working offline.');e.status=503;e.circuit=true;return e}
async function fetchWithTimeout(url,opts={},ms=API_TIMEOUT_MS){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),ms);
 try{return await fetch(url,{...opts,signal:controller.signal})}
 finally{clearTimeout(timer)}
}

async function apiCall(path,{method='GET',body,auth=true,isForm=false}={}){
 if(apiIsDown())throw apiDownError();
 const headers={};
 if(!isForm&&body!==undefined)headers['Content-Type']='application/json';
 const tok=getApiToken();
 if(auth&&tok)headers['Authorization']='Bearer '+tok;
 let res;
 try{
  res=await fetchWithTimeout(API_BASE+path,{method,headers,body:isForm?body:(body!==undefined?JSON.stringify(body):undefined)});
 }catch{
  markApiDown();
  throw apiDownError();
 }
 if(res.status===401&&auth){
  purgeLegacyLocalTokens();
  let rt='';
  try{rt=sessionStorage.getItem('orvia_refresh_token')||''}catch{/* ignore */}
  if(rt){
   if(!_refreshInFlight){
    _refreshInFlight=(async()=>{
     const rRes=await fetchWithTimeout(API_BASE+'/auth/refresh',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refreshToken:rt})}).catch(()=>null);
     if(!rRes||!rRes.ok)return null;
     const rJson=await rRes.json().catch(()=>null);
     const newAt=rJson?.data?.accessToken;
     if(!newAt)return null;
     setApiTokens(newAt,rJson?.data?.refreshToken||rt);
     return newAt;
    })().finally(()=>{_refreshInFlight=null});
   }
   const refreshedAt=await _refreshInFlight;
   if(refreshedAt){
    headers['Authorization']='Bearer '+refreshedAt;
    const retry=await fetchWithTimeout(API_BASE+path,{method,headers,body:isForm?body:(body!==undefined?JSON.stringify(body):undefined)});
    const retryJson=await retry.json().catch(()=>null);
    if(!retry.ok){if(retry.status>=500)markApiDown();throw new Error(retryJson?.message||'API request failed')}
    return retryJson?.data??retryJson;
   }
  }
  clearApiTokens();
 }
 const json=await res.json().catch(()=>null);
 if(!res.ok||json?.success===false){
  if(res.status>=500)markApiDown();
  let msg=json?.message||`${method} ${path} failed (${res.status})`;
  if(Array.isArray(json?.errors)&&json.errors.length){
   const details=json.errors.map(e=>(e?.field?`${e.field}: `:'')+(e?.message||'Invalid value')).join('; ');
   msg=`${msg} — ${details}`;
  }
  const err=new Error(msg);
  err.status=res.status;
  err.errors=json?.errors||null;
  err.body=json;
  throw err;
 }
 _apiDownUntil=0;
 return json?.data??json;
}

async function hydrateFromBackend(prefetchedMe){
 if((!S.authed&&!prefetchedMe)||S.offlineMode||!getApiToken())return;
 try{
  const meRaw=prefetchedMe||await apiCall('/auth/me').catch(()=>null);
  const me=meRaw?.user||meRaw;
  if(!me){clearApiTokens();return}
  S.currentUserId=me.id??null;
  const meRole=me.role?.name||me.role;
  const meTitle=me.jobTitle?.name||'';
  S.backendRole=meRole?String(meRole).trim().toUpperCase():'';
  S.jobTitle=meTitle||'';
  const resolvedRole=resolveUiRole(meRole,meTitle);
  if(resolvedRole&&S.role!==resolvedRole){
   S.role=resolvedRole;
   if(me.fullName){ME[resolvedRole]=[me.fullName,meTitle||ROLES[resolvedRole]];MEN[resolvedRole]=me.fullName}
   if(S.authed)render(false);
  }
  if(me.email){
   const stored=loadProfilesMap()[String(me.email).trim().toLowerCase()]||{};
   if(me.phone&&stored.phone===undefined)saveProfileStore(me.email,{phone:me.phone});
  }
  const isClient=S.role==='client';
  const [rolesData,jobsData,teamsData,usersData,brandsData,platformsData,plansData,campaignsData,itemsData,briefsData,stratsData,tasksData,notifsData,clientReqsData,changeReqsData,progressData,teamPerfData,adminDashData,catData,obData]=await Promise.all([
   !isClient?apiCall('/meta/roles').catch(()=>null):Promise.resolve(null),
   !isClient?apiCall('/meta/job-titles').catch(()=>null):Promise.resolve(null),
   !isClient?apiCall('/teams').catch(()=>null):Promise.resolve(null),
   S.role==='admin'?apiCall('/users').catch(()=>null):Promise.resolve(null),
   apiCall('/brands').catch(()=>null),
   apiCall('/platform-accounts').catch(()=>null),
   apiCall('/content-plans').catch(()=>null),
   apiCall('/campaigns').catch(()=>null),
   apiCall('/content-items').catch(()=>null),
   !isClient?apiCall('/brand-briefs').catch(()=>null):Promise.resolve(null),
   apiCall('/strategies').catch(()=>null),
   !isClient?apiCall('/tasks').catch(()=>null):Promise.resolve(null),
   apiCall('/notifications').catch(()=>null),
   apiCall('/client-requests').catch(()=>null),
   apiCall('/client-change-requests').catch(()=>null),
   !isClient?apiCall('/dashboard/progress').catch(()=>null):Promise.resolve(null),
   !isClient?apiCall('/dashboard/team-performance').catch(()=>null):Promise.resolve(null),
   S.role==='admin'?apiCall('/dashboard').catch(()=>null):Promise.resolve(null),
   isClient?apiCall('/client-onboarding/categories').catch(()=>null):Promise.resolve(null),
   isClient?apiCall('/client-onboarding/me').catch(()=>null):Promise.resolve(null)
  ]);
  API_CACHE.adminDashboard=adminDashData||null;

  if(rolesData){
   const rList=Array.isArray(rolesData)?rolesData:(rolesData.roles||[]);
   rList.forEach(r=>{API_CACHE.roles[r.name]=r.id});
  }
  if(jobsData){
   const jList=Array.isArray(jobsData)?jobsData:(jobsData.jobTitles||[]);
   jList.forEach(j=>{API_CACHE.jobTitles[j.name]=j.id});
  }
  if(teamsData){
   const tList=Array.isArray(teamsData)?teamsData:(teamsData.teams||[]);
   if(tList.length){
    T.length=0;
    Object.keys(TX).forEach(k=>delete TX[k]);
    D.teams.rows=[];
    tList.forEach(tm=>{
     API_CACHE.teamsByName[tm.name]=tm.id;
     T.push(tm.name);
     TX[tm.name]={_id:tm.id,lead:tm.teamLead?.fullName||ME.admin[0],desc:tm.description||'—'};
     D.teams.rows.push({_id:tm.id,name:tm.name,brands:(tm.brands||[]).length});
    });
    ingestTeamsList(tList);
   }
  }
  if(usersData){
   const uList=Array.isArray(usersData)?usersData:(usersData.users||[]);
   if(uList.length){
    D.users.rows=[];
    EMP.length=0;
    uList.forEach(u=>{
     const rName=u.role?.name||u.role||'CREATIVE';
     const rawTitle=u.jobTitle?.name||'';
     const rLabel=(rName==='EMPLOYEE'&&/content\s*creator/i.test(rawTitle))?'Content Creator':(ROLE_API_TO_LABEL[rName]||rName);
     const jLabel=rawTitle||(rLabel==='Admin'?'Workspace Owner':rLabel);
     const tName=u.teamMemberships?.[0]?.team?.name||u.team?.name||'—';
     API_CACHE.usersByName[u.fullName]=u.id;
     API_CACHE.usersById[u.id]=u.fullName;
     D.users.rows.push({_id:u.id,fullName:u.fullName,email:u.email,roleId:rLabel,jobTitleId:jLabel,teamId:tName,isActive:u.isActive!==false});
     if(rName!=='CLIENT'&&rName!=='ADMIN')EMP.push(u.fullName);
    });
   }
  }else if(teamsData||teamPerfData){
   const seenUsers=new Map();
   Object.entries(API_CACHE.teamMembersByName||{}).forEach(([tName,list])=>{
    (list||[]).forEach(m=>{
     if(!m?.fullName)return;
     const rName=String(m.roleName||'EMPLOYEE').toUpperCase();
     const rLabel=(rName==='EMPLOYEE'&&/content\s*creator/i.test(m.jobTitle||''))?'Content Creator':(ROLE_API_TO_LABEL[rName]||rName);
     seenUsers.set(m.fullName,{_id:m.id||null,fullName:m.fullName,email:m.email||'',roleId:rLabel,jobTitleId:m.jobTitle||rLabel,teamId:tName,isActive:true});
    });
   });
   if(Array.isArray(teamPerfData?.members)){
    teamPerfData.members.forEach(pm=>{
     const u=pm?.user;
     if(!u?.fullName||seenUsers.has(u.fullName))return;
     const rName=String(u.role||'EMPLOYEE').toUpperCase();
     const rLabel=(rName==='EMPLOYEE'&&/content\s*creator/i.test(u.jobTitle||''))?'Content Creator':(ROLE_API_TO_LABEL[rName]||rName);
     if(u.id){API_CACHE.usersByName[u.fullName]=u.id;API_CACHE.usersById[u.id]=u.fullName}
     seenUsers.set(u.fullName,{_id:u.id||null,fullName:u.fullName,email:u.email||'',roleId:rLabel,jobTitleId:u.jobTitle||rLabel,teamId:'—',isActive:true});
    });
   }
   if(seenUsers.size){
    D.users.rows=[...seenUsers.values()];
    EMP.length=0;
    D.users.rows.forEach(u=>{if(!['Client','Admin','Account Manager'].includes(u.roleId))EMP.push(u.fullName)});
   }
  }
  if(brandsData){
   const bList=Array.isArray(brandsData)?brandsData:(brandsData.brands||[]);
   BR.length=0;
   D.brands.rows=[];
   bList.forEach(b=>{
    API_CACHE.brandsByName[b.name]=b.id;
    if(b.accountManager?.id&&b.accountManager?.fullName){
     const amId=Number(b.accountManager.id);
     API_CACHE.usersById[amId]=b.accountManager.fullName;
     API_CACHE.usersByName[b.accountManager.fullName]=amId;
     API_CACHE.usersByIdObj=API_CACHE.usersByIdObj||{};
     API_CACHE.usersByIdObj[amId]={id:amId,fullName:b.accountManager.fullName,roleName:'ACCOUNT_MANAGER',email:b.accountManager.email||''};
    }
    BR.push(b.name);
    const obStatus=b.onboarding?.status?String(b.onboarding.status).toUpperCase():null;
    D.brands.rows.push({
     _id:b.id,name:b.name,industry:b.industry||'General',websiteUrl:b.websiteUrl||'',description:b.description||'',
     teamId:b.team?.name||'—',teamServerId:b.teamId??b.team?.id??null,accountManagerId:b.accountManager?.fullName||'—',
     accountManagerServerId:b.accountManagerId??b.accountManager?.id??null,
     clientServerId:b.clientId??b.client?.id??null,
     status:(b.status||'ACTIVE').toUpperCase(),email:b.client?.email||'',clientId:b.client?.fullName||'',
     onboardingStatus:obStatus,
     onboardingCategory:b.onboarding?.mainCategory||'',
     onboardingActivity:b.onboarding?.activityType||'',
     onboardingSubmittedAt:b.onboarding?.submittedAt||null,
    });
    if(obStatus){
     const prev=OB_BY_BRAND[b.name]||{step:'category',cat:'',act:'',sec:0,a:{},done:[],err:{},submitted:false};
     OB_BY_BRAND[b.name]={...prev,cat:b.onboarding.mainCategory||prev.cat,act:b.onboarding.activityType||prev.act,submitted:obStatus==='SUBMITTED'};
    }else if(S.role!=='client'&&OB_BY_BRAND[b.name]){
     OB_BY_BRAND[b.name].submitted=false;
    }
   });
   if(S.role==='client'&&bList.length){
    S.clientBrand=bList[0].name;
    S.brand=bList[0].name;
    switchClientOnboarding(bList[0].name);
    ME.client=[me?.fullName||bList[0].name,'Client · '+bList[0].name];
    MEN.client=me?.fullName||bList[0].name;
   }
  }
  if(!brandsData&&(platformsData||plansData)){
   const discovered=new Map();
   const pList=Array.isArray(platformsData)?platformsData:(platformsData?.platformAccounts||platformsData?.accounts||[]);
   const plList=Array.isArray(plansData)?plansData:(plansData?.plans||plansData?.contentPlans||[]);
   [...pList,...plList].forEach(rec=>{
    if(rec?.brand?.id&&rec?.brand?.name&&!discovered.has(Number(rec.brand.id))){
     discovered.set(Number(rec.brand.id),{id:Number(rec.brand.id),name:rec.brand.name});
    }
   });
   if(discovered.size){
    BR.length=0;
    D.brands.rows=[];
    discovered.forEach(br=>{
     API_CACHE.brandsByName[br.name]=br.id;
     BR.push(br.name);
     D.brands.rows.push({_id:br.id,name:br.name,industry:'General',websiteUrl:'',description:'',teamId:'—',accountManagerId:'—',status:'ACTIVE',email:'',clientId:''});
    });
   }
  }
  if(platformsData){
   const pList=Array.isArray(platformsData)?platformsData:(platformsData.platformAccounts||platformsData.accounts||[]);
   D.platform.rows=pList.map(p=>{
    const bName=p.brand?.name||D.brands.rows.find(b=>Number(b._id)===Number(p.brandId))?.name||'—';
    API_CACHE.platformsByAccount[p.accountName]=p.id;
    return {_id:p.id,brandServerId:p.brandId,brandId:bName,platform:(p.platform||'').toUpperCase(),accountName:p.accountName,accountUrl:p.accountUrl||'',isActive:p.isActive!==false};
   });
  }
  if(plansData){
   const plList=Array.isArray(plansData)?plansData:(plansData.plans||plansData.contentPlans||[]);
   D.plans.rows=[];
   PLANS.length=0;
   const cList=Array.isArray(campaignsData)?campaignsData:(campaignsData?.campaigns||[]);
   const iList=Array.isArray(itemsData)?itemsData:(itemsData?.contentItems||itemsData?.items||[]);
   plList.forEach(p=>{
    const bName=p.brand?.name||D.brands.rows.find(b=>Number(b._id)===Number(p.brandId))?.name||'—';
    const platAcc=p.platformAccount?.accountName||D.platform.rows.find(x=>Number(x._id)===Number(p.platformAccountId))?.accountName||'—';
    const mLabel=`${PLAN_MONTHS[(Number(p.month)||1)-1]||'Jan'} ${p.year}`;
    API_CACHE.plansByTitle[p.title]=p.id;
    D.plans.rows.push({_id:p.id,title:p.title,brandId:bName,platformAccountId:p.platformAccountId,month:mLabel,year:Number(p.year),monthNum:Number(p.month),status:(p.status||'DRAFT').toUpperCase(),assignedToId:p.assignedTo?.fullName||MEN.cc});
    const pCamps=cList.filter(c=>Number(c.contentPlanId)===Number(p.id)).map(c=>{API_CACHE.campaignsByName[c.name]=c.id;return {id:c.id,_id:c.id,name:c.name,objective:c.objective||'',startDate:c.startDate?String(c.startDate).slice(0,10):'',endDate:c.endDate?String(c.endDate).slice(0,10):''}});
    const pItems=iList.filter(it=>Number(it.contentPlanId)===Number(p.id)).map(it=>mapBackendItemToUi(it,platAcc,pCamps,bName));
    PLANS.push({
     id:p.id,_id:p.id,brandId:p.brandId,brand:bName,
     platformAccountId:p.platformAccountId,platform:platAcc,
     title:p.title,month:mLabel,year:Number(p.year),monthNum:Number(p.month),
     monthlyGoals:p.monthlyGoals||'',notes:p.notes||'',
     status:(p.status||'DRAFT').toUpperCase(),
     createdAt:p.createdAt||null,updatedAt:p.updatedAt||null,
     campaigns:pCamps,items:pItems,
    });
   });
  }
  if(briefsData){
   const brfList=Array.isArray(briefsData)?briefsData:(briefsData.briefs||[]);
   D.briefs.rows=brfList.map(bf=>normalizeBriefRow(bf)).filter(Boolean);
   D.briefs.rows.forEach(saveBriefToCache);
  }else if(S.role==='cc'||S.role==='emp'){
   // Backend GET /brand-briefs is restricted from EMPLOYEE while GET /brand-briefs/:id allows EMPLOYEE.
   // Hydrate cached briefs belonging to this user's accessible brands and verify live status via GET /brand-briefs/:id.
   const cachedEntries=Object.values(loadBriefCache()).filter(cb=>
    cb&&D.brands.rows.some(b=>briefMatchesBrand(cb,b.name))
   );
   if(cachedEntries.length){
    const verified=await Promise.all(cachedEntries.map(async cb=>{
     if(!cb._id)return cb;
     const fresh=await apiCall('/brand-briefs/'+cb._id).catch(()=>null);
     if(!fresh)return cb;
     const mapped=normalizeBriefRow(fresh,cb.brandId);
     const merged=mergeBriefRow(cb,mapped);
     saveBriefToCache(merged);
     return merged;
    }));
    D.briefs.rows=verified.filter(Boolean);
   }else{
    D.briefs.rows=[];
   }
  }
  if(stratsData){
   applyApiStrategies(stratsData);
  }
  if(tasksData){
   const tkList=Array.isArray(tasksData)?tasksData:(tasksData.tasks||[]);
   ingestTasksForAssignments(tkList,true);
   if(tkList.length){
    TK.length=0;
    D.tasks.rows=[];
    API_CACHE.tasksById={};
    tkList.forEach(t=>{
     const tid=Number(t.id||t._id);
     const assignedTo=Number(t.assignedTo||t.assignee?.id||0)||null;
     const bName=t.contentItem?.contentPlan?.brand?.name||t.brand||'—';
     const aName=t.assignee?.fullName||(assignedTo?API_CACHE.usersById[assignedTo]:'')||(typeof t.assignee==='string'?t.assignee:'')||(assignedTo?'User #'+assignedTo:'Unassigned');
     const byName=t.creator?.fullName||(t.createdBy?API_CACHE.usersById[t.createdBy]:'')||MEN.am;
     const pDate=t.plannedDeadline?String(t.plannedDeadline).slice(0,10):TODAY;
     const eDate=t.effectiveDeadline?String(t.effectiveDeadline).slice(0,10):pDate;
     const kindMap={CONTENT_CREATION:'CREATION',CONTENT_MODIFICATION:'CREATION',REVIEW:'REVIEW',PUBLISH:'PUBLISH',DIRECT:'DIRECT'};
     const ctx=[
      t.contentItem?.contentPlan?.platformAccount?.accountName,
      t.contentItem?.contentPlan?.title,
      t.contentItem?.title,
     ].filter(Boolean);
     const item=mk(t.id,t.title,kindMap[t.type]||'DIRECT',(t.status||'TODO').toUpperCase(),(t.priority||'MEDIUM').toUpperCase(),aName,byName,bName,ctx,pDate,eDate,t.description||'',t.dependsOnTaskId);
     item._id=t.id;
     item.assignedTo=t.assignedTo??t.assignee?.id??null;
     item.assigneeId=item.assignedTo;
     item.contentItemId=t.contentItemId||t.contentItem?.id||null;
     item.workLink=t.workLink||t.submissionUrl||'';
     item.submissionUrl=item.workLink;
     item.submissionNotes=t.submissionNotes||'';
     syncSingleTaskCache(item);
     TK.push(item);
     API_CACHE.tasksById[tid]=item;
     D.tasks.rows.push({_id:tid,title:item.title,priority:item.priority,assignedToId:aName,plannedDeadline:pDate,status:item.status});
    });
    PLANS.forEach(p=>p.items.forEach(it=>{
     if(it.stage!=='DRAFT')return;
     const lnk=findLinkedTasks(it);
     if(lnk.review?.status==='IN_REVIEW'||lnk.creation?.status==='SUBMITTED')it.stage='IN_REVIEW';
     else if(lnk.creation?.status==='NEEDS_CHANGES'||lnk.review?.status==='NEEDS_CHANGES')it.stage='CHANGES_REQUESTED';
    }));
   }
  }
  if(notifsData){
   applyApiNotifications(notifsData);
  }
  startNotificationPolling();
  if(progressData&&typeof progressData==='object'){
   API_CACHE.progress=progressData;
  }
  if(teamPerfData&&typeof teamPerfData==='object'){
   API_CACHE.teamPerformance=teamPerfData;
  }
  if(clientReqsData){
   applyApiClientRequests(clientReqsData);
  }
  if(changeReqsData){
   const crList=Array.isArray(changeReqsData)?changeReqsData:(changeReqsData.changeRequests||changeReqsData.data||[]);
   CHANGE_REQS.length=0;
   CHANGE_REQS.push(...crList.map(cr=>({
    _id:cr.id,id:cr.id,contentItemId:cr.contentItemId,
    itemTitle:cr.contentItem?.title||('Content #'+cr.contentItemId),
    brand:cr.brand?.name||D.brands.rows.find(b=>b._id===cr.brandId)?.name||BR[0]||'—',
    status:cr.status||'PENDING',clientNotes:cr.clientNotes||'',accountManagerNotes:cr.accountManagerNotes||'',
    createdAt:cr.createdAt?String(cr.createdAt).slice(0,16).replace('T',' '):TODAY
   })));
   window.CHANGE_REQS=CHANGE_REQS;
  }
  if(S.role==='client'){
   const apiCats=catData?.categories||catData?.mainCategories;
   if(Array.isArray(apiCats)&&apiCats.length){
    OB_API_CATS=apiCats;
   }
   const obObj=obData&&(Object.prototype.hasOwnProperty.call(obData,'onboarding')?obData.onboarding:obData);
   if(obObj&&typeof obObj==='object'&&obObj.mainCategory){
    OB.cat=obObj.mainCategory;
    OB.act=obObj.activityType||'';
    OB.submitted=obObj.status==='SUBMITTED';
    OB._serverSyncedSelection=true;
    OB.a={};
    if(Array.isArray(obObj.answers)){
     obObj.answers.forEach(ans=>{OB.a[ans.questionCode]=ans.answer});
    }
    const apiCat=Array.isArray(OB_API_CATS)?OB_API_CATS.find(c=>c.code===OB.cat):null;
    const reqSub=apiCat?Boolean(apiCat.requires_subtype??apiCat.requiresSubtype):false;
    const qs=new URLSearchParams({mainCategory:OB.cat,...(OB.act&&reqSub?{activityType:OB.act}:{})});
    const tpl=await apiCall('/client-onboarding/template?'+qs.toString()).catch(()=>null);
    if(applyApiObTemplate(tpl)){
     OB.done=OBS.map(([,qsList],idx)=>qsList.some(q=>hasObAnswer(OB.a[q[0]]))?idx:-1).filter(idx=>idx>=0);
    }
    OB.step=OB.submitted?'sections':(OB.done.length?'sections':'form');
    persistOnboarding(curClientBrand());
   }else if(obData&&obData.onboarding===null){
    OB.step='category';OB.cat='';OB.act='';OB.sec=0;OB.a={};OB.done=[];OB.err={};OB.submitted=false;OB._serverSyncedSelection=false;
    persistOnboarding(curClientBrand());
   }
  }
  if(S.authed){updateNotifBadgeDom();view(false)}
 }catch{/* ignore */}
}

/* Override doLogin to authenticate against POST /api/auth/login with instant fallback */
const _origDoLogin=doLogin;
doLogin=async function(){
 if(S.busy)return;
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 const rawEmail=(v.email||'').trim();
 S.loginEmail=rawEmail;
 if(!rawEmail)S.err.email='Enter your email.';
 else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail))S.err.email='Please enter a valid email address.';
 if(!v.password)S.err.password='Enter your password.';
 if(Object.keys(S.err).length)return render();
 S.busy=true;
 const _lbtn=document.getElementById('login-submit-btn');
 if(_lbtn){_lbtn.disabled=true;_lbtn.textContent='Signing in…';}
 // Demo / locally-created accounts (including new brands and users) sign in
 // instantly from local data — no backend round-trip.
 if(hasLocalDemoPassword(rawEmail)){
  S.busy=false;
  S.offlineMode=true;
  clearApiTokens();
  return _origDoLogin();
 }
 try{
  const data=await apiCall('/auth/login',{method:'POST',body:{email:rawEmail,password:v.password},auth:false});
  if(data?.accessToken){
   if(data.user?.isActive===false){
    clearApiTokens();
    S.busy=false;
    S.err.password='This account is inactive.';
    toast('This account is inactive.');
    return render();
   }
   S.offlineMode=Boolean(data.offlineMode);
   if(S.offlineMode){clearApiTokens()}
   else{setApiTokens(data.accessToken,data.refreshToken,data.user)}
   const apiRole=data.user?.role?.name||data.user?.role;
   const apiTitle=data.user?.jobTitle?.name||'';
   S.backendRole=apiRole?String(apiRole).trim().toUpperCase():'';
   S.jobTitle=apiTitle||'';
   let resolvedRole=resolveUiRole(apiRole,apiTitle);
   if(!resolvedRole&&data.user?.clientBrand?.name)resolvedRole='client';
   if(!resolvedRole){
    const em=String(data.user?.email||v.email||'').trim().toLowerCase();
    const brandRow=D.brands.rows.find(b=>String(b.email||'').trim().toLowerCase()===em);
    if(brandRow)resolvedRole='client';
    else{
     const localUser=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===em);
     if(localUser)resolvedRole=UI_ROLE_KEY[localUser.roleId]||'';
    }
   }
   if(!resolvedRole){
    clearApiTokens();
    S.busy=false;
    S.err.password='Signed in, but your role could not be determined. Ask an admin to check your account.';
    toast('Your account role is missing.');
    return render();
   }
   S.role=resolvedRole;
   S.currentUserId=data.user?.id??null;
   S.currentEmail=data.user?.email||v.email.trim().toLowerCase();
   if(S.role==='client'){
    const cBrand=data.user?.clientBrand?.name||D.brands.rows.find(b=>String(b.email||'').trim().toLowerCase()===S.currentEmail)?.name||CLIENT_BRAND;
    S.clientBrand=cBrand;
    S.brand=cBrand;
    switchClientOnboarding(cBrand);
    ME.client=[data.user?.fullName||cBrand,'Client · '+cBrand];
    MEN.client=data.user?.fullName||cBrand;
   }else{
    S.clientBrand=null;
    S.brand=null;
    if(data.user?.fullName){
     ME[S.role]=[data.user.fullName,apiTitle||ROLES[S.role]];
     MEN[S.role]=data.user.fullName;
    }
   }
   applyStoredProfile(S.currentEmail);
   S.busy=false;
   S.authed=true;
   S.page=NAV[S.role][0];
   render(false);
   if(!S.offlineMode)await hydrateFromBackend(data.user);
   return;
  }
 }catch(err){
  if(err?.status===403){
   S.busy=false;
   S.err.password=err.message||'This account is inactive.';
   toast(err.message||'This account is inactive.');
   return render();
  }
  if(err?.status===401||err?.status===423){
   const em=v.email.trim().toLowerCase();
   const hasLocalUser=Boolean(DEMO_ACCOUNTS[em]||D.brands.rows.some(b=>String(b.email||'').trim().toLowerCase()===em)||D.users.rows.some(u=>String(u.email||'').trim().toLowerCase()===em));
   if(hasLocalUser&&checkDemoPw(em,v.password)){
    clearLoginFailures(em);
    S.busy=false;
    S.offlineMode=true;
    clearApiTokens();
    return _origDoLogin();
   }
   S.busy=false;
   S.err.password=err.message||'Invalid email or password.';
   toast(err.message||'Invalid credentials');
   return render();
  }
 }finally{
  S.busy=false;
 }
 S.offlineMode=true;
 clearApiTokens();
 _origDoLogin();
};

const NOTIF_POLL_MS=30000;
let _notifPollTimer=null;
function applyApiNotifications(notifsData){
 if(!notifsData)return false;
 const hasExplicitList=Array.isArray(notifsData)||Array.isArray(notifsData.notifications);
 if(!hasExplicitList)return false;
 const nList=Array.isArray(notifsData)?notifsData:notifsData.notifications;
 D.notifications.rows=nList.map(n=>{
  const title=n.title||n.message||'Notification';
  const message=n.message&&n.message!==title?n.message:'';
  const low=(String(n.type||'')+' '+title+' '+message).toLowerCase();
  const brandFromId=n.data?.brandId?D.brands.rows.find(b=>Number(b._id)===Number(n.data.brandId))?.name:'';
  const brandFromData=n.data?.brandName||brandFromId||D.brands.rows.find(b=>(title+' '+message).includes(b.name))?.name||'';
  if((String(n.type||'').toUpperCase()==='ONBOARDING_SUBMITTED'||low.includes('onboarding'))&&brandFromData){
   const bRow=D.brands.rows.find(b=>b.name===brandFromData);
   if(bRow&&bRow.onboardingStatus!=='SUBMITTED')bRow.onboardingStatus='SUBMITTED';
  }
  const link=low.includes('onboarding')||low.includes('brief')
   ?{k:'onboarding',brand:brandFromData||BR[0]||''}
   :low.includes('strategy')
    ?{k:'strategy',brand:brandFromData||BR[0]||''}
    :low.includes('client_request')||low.includes('client request')
     ?{k:'requests'}
     :low.includes('review')||low.includes('approved')||low.includes('published')||low.includes('change_request')
      ?{k:'review',brand:brandFromData||BR[0]||''}
      :{k:'tasks'};
  return {
   _id:n.id,title,message,type:n.type||'',brand:brandFromData||'',
   createdAt:n.createdAt?String(n.createdAt).slice(0,16).replace('T',' '):'just now',
   isRead:Boolean(n.isRead),link
  };
 });
 if(!getApiToken()||S.offlineMode){
  loadStoredNotifs().slice().reverse().forEach(sn=>{
   if(sn?.title&&!D.notifications.rows.some(x=>x.title===sn.title))D.notifications.rows.unshift(sn);
  });
 }
 return true;
}
function updateNotifBadgeDom(){
 const btn=document.getElementById('top-notif-btn');
 if(!btn)return;
 const un=D.notifications.rows.filter(n=>!n.isRead&&isNotifVisible(n)).length;
 btn.innerHTML=ic('bell')+(un?`<span style="position:absolute;top:-5px;right:-5px;background:#6B5FC7;color:#fff;border-radius:99px;font-size:10px;min-width:18px;height:18px;display:grid;place-items:center">${un}</span>`:'');
}
async function refreshNotifications(){
 if(!S.authed||S.offlineMode||!getApiToken())return false;
 const prevSig=D.notifications.rows.map(n=>`${n._id||''}:${n.isRead?1:0}:${n.title||''}`).join('|');
 const notifsData=await apiCall('/notifications').catch(()=>null);
 if(!applyApiNotifications(notifsData))return false;
 const nextSig=D.notifications.rows.map(n=>`${n._id||''}:${n.isRead?1:0}:${n.title||''}`).join('|');
 if(prevSig===nextSig)return true;
 updateNotifBadgeDom();
 if(S.page==='notifications'&&!document.querySelector('.ov'))view(false);
 return true;
}
function stopNotificationPolling(){
 if(_notifPollTimer){clearInterval(_notifPollTimer);_notifPollTimer=null}
}
function startNotificationPolling(){
 stopNotificationPolling();
 if(!S.authed||S.offlineMode||!getApiToken())return;
 _notifPollTimer=setInterval(()=>{refreshNotifications().catch(()=>{})},NOTIF_POLL_MS);
}

const _origLogout=logout;
logout=function(){
 stopNotificationPolling();
 if(getApiToken()&&!S.offlineMode){
  apiCall('/auth/logout',{method:'POST'}).catch(()=>{});
 }
 S.offlineMode=false;
 S.currentUserId=null;S.backendRole='';S.jobTitle='';S.bf='all';S.btf='all';
 D.notifications.rows=[];
 // Do not let the previous session's role leak into the next login.
 S.role=null;S.currentEmail=null;S.page=null;S.err={};S.busy=false;
 clearSession();
 clearApiTokens();
 _origLogout();
};

const _origChg=chg;
chg=async function(){
 if(S._chgBusy)return;
 if(!getApiToken()||S.offlineMode)return _origChg();
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 const cur=String(v.currentPassword||'');
 const next=String(v.newPassword||'');
 if(!cur)S.err.currentPassword='Enter your current password.';
 if(next.length<12)S.err.newPassword='Use at least 12 characters.';
 else if(cur&&next===cur)S.err.newPassword='New password must differ from current password.';
 if(Object.keys(S.err).length)return view(false);
 S._chgBusy=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Updating password…');
 try{
  await apiCall('/auth/change-password',{method:'POST',body:{currentPassword:cur,newPassword:next}});
  const em=getCurrentEmail();
  if(em)saveDemoPw(em,next);
  S.err={};
  toast('Password updated');
  view(false);
 }catch(err){
  const msg=err?.message||'Current password is incorrect.';
  if(/current/i.test(msg))S.err.currentPassword=msg;
  else S.err.newPassword=msg;
  toast(msg);
  view(false);
 }finally{
  S._chgBusy=false;
  restoreBtn();
 }
};

/* Wire CRUD save / delete / status transitions to Express API */
const _origSave=save;
save=function(k,i){
 const hadModal=Boolean($('.ov .dlg'));
 if(!hadModal)return;
 const E=D[k],prevRow=i!=null?{...E.rows[i]}:null;
 const beforeLen=E.rows.length;
 _origSave(k,i);
 if($('.ov .dlg')||Object.keys(S.err).length||!getApiToken())return;
 const row=i==null?E.rows[0]:E.rows[i];
 if(!row)return;
 (async()=>{
  try{
   if(k==='users'){
    const roleNameMap={Admin:'ADMIN','Account Manager':'ACCOUNT_MANAGER','Team Leader':(API_CACHE.roles.TEAM_LEADER?'TEAM_LEADER':(API_CACHE.roles.CONTENT_CREATOR?'CONTENT_CREATOR':'EMPLOYEE')),'Content Creator':(API_CACHE.roles.CONTENT_CREATOR?'CONTENT_CREATOR':'EMPLOYEE'),Creative:(API_CACHE.roles.CREATIVE?'CREATIVE':'EMPLOYEE')};
    const roleName=roleNameMap[row.roleId]||'EMPLOYEE';
    const effectiveTitle=row.jobTitleId||(row.roleId==='Content Creator'?'Content Creator':row.roleId==='Team Leader'?'Team Leader':'');
    const jobTitleId=effectiveTitle?(API_CACHE.jobTitles[effectiveTitle]||null):null;
    const teamId=API_CACHE.teamsByName[row.teamId]||null;
    if(i==null&&beforeLen<E.rows.length){
     const sendInvite=S._pendingUserInvite!==false;
     delete S._pendingUserInvite;
     if(row.roleId==='Client'){
      let bName=String(row.fullName||'').trim()||row.email.split('@')[0];
      if(D.brands.rows.some(b=>String(b.name||'').trim().toLowerCase()===bName.toLowerCase())){
       bName=`${bName} (${row.email.split('@')[0]})`;
      }
      const created=await apiCall('/brands',{method:'POST',body:{name:bName,industry:'General',status:'active',teamId:teamId||null,client:{fullName:row.fullName,email:row.email}}});
      const createdBrand=created?.brand||created;
      const createdClientId=createdBrand?.client?.id||createdBrand?.clientId||null;
      if(createdClientId){row._id=createdClientId;API_CACHE.usersByName[row.fullName]=createdClientId}
      row.jobTitleId=row.jobTitleId||'Client';
      row.brandName=bName;
      if(createdBrand?.id&&!D.brands.rows.some(b=>Number(b._id)===Number(createdBrand.id))){
       API_CACHE.brandsByName[bName]=createdBrand.id;
       if(!BR.includes(bName))BR.push(bName);
       D.brands.rows.unshift({_id:createdBrand.id,name:bName,industry:'General',websiteUrl:'',description:'',teamId:row.teamId||'—',teamServerId:teamId||null,accountManagerId:'—',accountManagerServerId:null,clientServerId:createdClientId,status:'ACTIVE',email:row.email,clientId:row.fullName});
      }
      const tempPw=created?.clientTemporaryPassword||created?.temporaryPassword||'';
      if(tempPw){
       S._lastGeneratedCredentials={kind:'users',name:row.fullName,email:row.email,password:tempPw,invitationSent:Boolean(created?.invitationSent)};
       showCredentialsModal(S._lastGeneratedCredentials);
      }
      toast(created?.invitationSent?'Client added · password generated & email sent':'Client added · password auto-generated');
      view(false);
     }else{
      const autoPw=genAutoPassword(14);
      const body={fullName:row.fullName,email:row.email,password:autoPw,roleName,sendInvite};
      if(jobTitleId)body.jobTitleId=jobTitleId;else if(effectiveTitle&&roleName!=='ADMIN')body.customJobTitle=effectiveTitle;
      if(teamId)body.teamId=teamId;
      const created=await apiCall('/users',{method:'POST',body});
      if(created?.id){row._id=created.id;API_CACHE.usersByName[row.fullName]=created.id}
      const tempPw=created?.temporaryPassword||created?.generatedPassword||created?.password||autoPw;
      if(tempPw){
       S._lastGeneratedCredentials={kind:'users',name:row.fullName,email:row.email,password:tempPw,invitationSent:Boolean(created?.invitationSent)};
       showCredentialsModal(S._lastGeneratedCredentials);
      }
      toast(created?.invitationSent?'User added · password generated & email sent':'User added · password auto-generated');
     }
    }else if(prevRow?._id){
     const body={fullName:row.fullName,email:row.email};
     if(row.roleId!=='Client'){
      body.roleName=roleName;
      if(jobTitleId)body.jobTitleId=jobTitleId;else if(effectiveTitle&&roleName!=='ADMIN')body.customJobTitle=effectiveTitle;
      if(teamId)body.teamId=teamId;
     }
     await apiCall('/users/'+prevRow._id,{method:'PATCH',body});
    }
   }else if(k==='brands'){
    const teamId=API_CACHE.teamsByName[row.teamId];
    const accountManagerId=API_CACHE.usersByName[row.accountManagerId];
    if(i==null&&beforeLen<E.rows.length){
     const body={
      name:row.name,
      industry:row.industry||null,
      websiteUrl:row.websiteUrl||null,
      description:row.description||null,
      status:(row.status||'ACTIVE').toLowerCase(),
      teamId:teamId||null,
      accountManagerId:accountManagerId||null,
      client:{fullName:row.name,email:row.email},
     };
     const created=await apiCall('/brands',{method:'POST',body});
     const createdBrand=created?.brand||created;
     if(createdBrand?.id){row._id=createdBrand.id;API_CACHE.brandsByName[row.name]=createdBrand.id}
     const createdClientId=createdBrand?.client?.id||createdBrand?.clientId;
     if(createdClientId){
      row.clientServerId=createdClientId;
      if(row.email){
       const cRow=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===String(row.email).trim().toLowerCase());
       if(cRow)cRow._id=createdClientId;
      }
     }
     const tempPw=created?.clientTemporaryPassword||created?.temporaryPassword||'';
     if(tempPw){
      S._lastGeneratedCredentials={kind:'brands',name:row.name,email:row.email,password:tempPw,invitationSent:Boolean(created?.invitationSent)};
      showCredentialsModal(S._lastGeneratedCredentials);
     }
     toast(created?.invitationSent?'Brand created · password generated & email sent':'Brand created · password auto-generated');
    }else if(prevRow?._id){
     await apiCall('/brands/'+prevRow._id,{method:'PATCH',body:{name:row.name,industry:row.industry||null,websiteUrl:row.websiteUrl||null,description:row.description||null,status:(row.status||'ACTIVE').toLowerCase(),teamId:teamId||null,accountManagerId:accountManagerId||null}});
    }
   }else if(k==='briefs'){
    if(prevRow?._id){
     const validStatuses=['GENERATED','APPROVED','NEEDS_CHANGES','REJECTED'];
     const body={};
     if(validStatuses.includes(row.status))body.status=row.status;
     if(row.content&&typeof row.content==='object')body.content=row.content;
     if(Object.keys(body).length){
      try{
       const updated=await apiCall('/brand-briefs/'+prevRow._id,{method:'PATCH',body});
       const mapped=normalizeBriefRow(updated,row.brandId);
       if(mapped){Object.assign(row,mergeBriefRow(row,mapped));saveBriefToCache(row)}
       view(false);
      }catch(briefErr){
       Object.assign(row,prevRow);
       view(false);
       throw briefErr;
      }
     }
    }
   }else if(k==='platform'){
    const brandId=API_CACHE.brandsByName[row.brandId];
    if(i==null&&beforeLen<E.rows.length&&brandId){
     const created=await apiCall('/platform-accounts',{method:'POST',body:{brandId,platform:row.platform,accountName:row.accountName,accountUrl:row.accountUrl||null}});
     if(created?.id){row._id=created.id;row.brandServerId=brandId;API_CACHE.platformsByAccount[row.accountName]=created.id}
    }else if(prevRow?._id){
     await apiCall('/platform-accounts/'+prevRow._id,{method:'PATCH',body:{platform:row.platform,accountName:row.accountName,accountUrl:row.accountUrl||null}});
     if(prevRow.isActive!==(row.isActive!==false)){
      await apiCall('/platform-accounts/'+prevRow._id+'/status',{method:'PATCH',body:{isActive:row.isActive!==false}});
     }
    }
   }
  }catch(err){
   if((k==='users'||k==='brands')&&i==null&&E.rows[0]===row){
    E.rows.shift();
    if(k==='brands')cleanupDeletedBrand(row);
    view(false);
   }
   if(err?.message)toast(err.message);
  }
 })();
};

const _origEDel=E_del;
async function deleteBrandCascadeOnServer(brandServerId){
 const plansRes=await apiCall('/content-plans?brandId='+brandServerId).catch(()=>null);
 const plList=Array.isArray(plansRes)?plansRes:(plansRes?.plans||plansRes?.contentPlans||[]);
 const brandPlans=plList.filter(p=>Number(p?.brandId??p?.brand?.id)===Number(brandServerId));
 for(const p of brandPlans){
  if(p?.id)await apiCall('/content-plans/'+p.id,{method:'DELETE'}).catch(()=>{});
 }
 await apiCall('/brands/'+brandServerId,{method:'DELETE'});
}
E_del=async function(k,i){
 const row=D[k]?.rows?.[i];
 if(!row)return;
 const ep={users:'/users/',brands:'/brands/',platform:'/platform-accounts/',plans:'/content-plans/',campaigns:'/campaigns/',items:'/content-items/',tasks:'/tasks/',teams:'/teams/',strategies:'/strategies/'}[k];
 const live=Boolean(ep&&getApiToken()&&!S.offlineMode);
 const restoreBtn=live?setBtnBusy(resolveActionBtn(),'Deleting…'):()=>{};
 let targetId=row._id;
 try{
  if(!targetId&&live){
   if(k==='users'&&row.email){
    const usersRes=S.role==='admin'?await apiCall('/users').catch(()=>null):null;
    const uList=Array.isArray(usersRes)?usersRes:(usersRes?.users||[]);
    const matched=uList.find(u=>String(u.email||'').trim().toLowerCase()===String(row.email).trim().toLowerCase());
    if(matched?.id)targetId=matched.id;
   }else if(k==='brands'&&row.name){
    targetId=API_CACHE.brandsByName[row.name]||null;
    if(!targetId){
     const brandsRes=await apiCall('/brands').catch(()=>null);
     const bList=Array.isArray(brandsRes)?brandsRes:(brandsRes?.brands||[]);
     const matched=bList.find(b=>String(b.name||'').trim().toLowerCase()===String(row.name).trim().toLowerCase());
     if(matched?.id)targetId=matched.id;
    }
   }
  }
  if(live&&targetId){
   if(k==='users'){
    const rowEmail=String(row.email||'').trim().toLowerCase();
    const brandsRes=await apiCall('/brands').catch(()=>null);
    const bList=Array.isArray(brandsRes)?brandsRes:(brandsRes?.brands||[]);
    const managed=bList.filter(b=>Number(b.accountManagerId??b.accountManager?.id)===Number(targetId));
    if(managed.length){
     await Promise.all(managed.map(b=>apiCall('/brands/'+b.id,{method:'PATCH',body:{accountManagerId:null}})));
    }
    const owned=bList.filter(b=>Number(b.clientId??b.client?.id)===Number(targetId)||(rowEmail&&String(b.client?.email||'').trim().toLowerCase()===rowEmail));
    for(const ob of owned){
     await deleteBrandCascadeOnServer(ob.id);
     const bi=D.brands.rows.findIndex(x=>Number(x._id)===Number(ob.id)||String(x.name||'').trim().toLowerCase()===String(ob.name||'').trim().toLowerCase());
     if(bi>=0){const [rmB]=D.brands.rows.splice(bi,1);cleanupDeletedBrand(rmB)}
    }
    try{
     await apiCall('/users/'+targetId,{method:'DELETE'});
    }catch(delErr){
     if(delErr?.status===409){
      const tasksRes=await apiCall('/tasks').catch(()=>null);
      const tList=Array.isArray(tasksRes)?tasksRes:(tasksRes?.tasks||[]);
      const linkedTasks=tList.filter(t=>Number(t.assignedTo??t.assignee?.id)===Number(targetId)||Number(t.createdBy??t.creator?.id)===Number(targetId));
      for(const tk of linkedTasks){
       if(tk?.id)await apiCall('/tasks/'+tk.id,{method:'DELETE'}).catch(()=>{});
      }
      await apiCall('/users/'+targetId,{method:'DELETE'});
     }else throw delErr;
    }
   }else if(k==='brands'){
    const rowEmail=String(row.email||'').trim().toLowerCase();
    let clientUid=row.clientServerId||null;
    if(!clientUid&&rowEmail){
     const cRow=D.users.rows.find(u=>String(u.email||'').trim().toLowerCase()===rowEmail);
     if(cRow?._id)clientUid=cRow._id;
    }
    if(!clientUid){
     const bDet=await apiCall('/brands/'+targetId).catch(()=>null);
     clientUid=bDet?.clientId??bDet?.client?.id??null;
    }
    await deleteBrandCascadeOnServer(targetId);
    if(clientUid){
     await apiCall('/users/'+clientUid,{method:'DELETE'}).catch(()=>{});
    }
   }else{
    await apiCall(ep+targetId,{method:'DELETE'});
   }
  }
 }catch(err){
  restoreBtn();
  toast(err?.message||'Could not delete record.');
  return;
 }
 const curIdx=D[k]?.rows?.indexOf(row);
 _origEDel(k,curIdx>=0?curIdx:i);
};

const _origNewCamp=newCamp;
newCamp=function(id){
 _origNewCamp(id);
 const origCb=window._cb;
 if(origCb){
  window._cb=function(v){
   origCb(v);
   const p=pl(id);
   const createdCamp=p?.campaigns?.[p.campaigns.length-1];
   if(!getApiToken()||!p?._id||!createdCamp)return;
   apiCall('/campaigns',{method:'POST',body:{contentPlanId:p._id,name:createdCamp.name,objective:createdCamp.objective||null,startDate:createdCamp.startDate||TODAY,endDate:createdCamp.endDate||TODAY}}).then(res=>{
    if(res?.id){
     createdCamp._id=res.id;
     createdCamp.id=res.id;
     API_CACHE.campaignsByName[createdCamp.name]=res.id;
     if(typeof PLAT_UI!=='undefined'&&PLAT_UI.campaignsByPlanId){
      const list=PLAT_UI.campaignsByPlanId[p._id]||(PLAT_UI.campaignsByPlanId[p._id]=[]);
      if(!list.some(x=>Number(x.id||x._id)===Number(res.id))){
       list.push({id:res.id,_id:res.id,contentPlanId:p._id,name:createdCamp.name,objective:createdCamp.objective||null,startDate:createdCamp.startDate||TODAY,endDate:createdCamp.endDate||TODAY});
      }
     }
     view(false);
    }
   }).catch(err=>{
    const idx=p.campaigns.indexOf(createdCamp);
    if(idx>=0)p.campaigns.splice(idx,1);
    if(err?.message)toast(err.message);
    view(false);
   });
  };
 }
};

const _origSaveTask=saveTask;
saveTask=function(){
 const beforeLen=TK.length;
 _origSaveTask();
 if(TK.length>beforeLen&&getApiToken()){
  const t=TK[0];
  const assignedTo=API_CACHE.usersByName[t.assignee];
  if(assignedTo){
   apiCall('/tasks/direct',{method:'POST',body:{title:t.title,description:t.desc||null,assignedTo,priority:t.priority,plannedDeadline:t.planned}}).then(res=>{if(res?.id)t._id=res.id}).catch(()=>{});
  }
 }
};

const _origTset=tset;
tset=function(id,s,notes){
 const t=TK.find(x=>x.id===id);
 if(t&&canReviewTask(t)&&(s==='COMPLETED'||s==='NEEDS_CHANGES')){
  return submitTaskReviewDecision(id,s,notes||'');
 }
 const prevStatus=t?.status;
 const res=_origTset(id,s,notes);
 if(t&&prevStatus&&prevStatus!==t.status){
  note('Task “'+t.title+'” status changed to '+lab(t.status),t.brand!=='—'?t.brand:'',true,[rl(t.assignee),'am','admin'].filter(Boolean),{k:'tasks'});
 }
 if(t?._id&&getApiToken()&&!S.offlineMode){
  apiCall('/tasks/'+t._id+'/status',{method:'PATCH',body:{status:t.status}}).catch(err=>{if(prevStatus)t.status=prevStatus;if(err?.message)toast(err.message);view(false)});
 }
 return res;
};

const _origUpS=upS;
upS=function(inp){
 const f=inp.files?.[0];
 _origUpS(inp);
 if(!f||!getApiToken()||S.offlineMode)return;
 const bName=S.brand;
 const brandId=API_CACHE.brandsByName[bName]||D.brands.rows.find(b=>b.name===bName)?._id;
 if(!brandId)return;
 (async()=>{
  try{
   let stratInfo=API_CACHE.strategiesByBrand[bName];
   const curS=sg(bName);
   if(!stratInfo?.id&&curS?._id)stratInfo={id:curS._id,versionId:curS._versionId};
   if(!stratInfo?.id){
    const created=await apiCall('/strategies',{method:'POST',body:{brandId,title:bName+' Strategy'}});
    if(created?.id)stratInfo={id:created.id};
   }
   if(stratInfo?.id){
    const fd=new FormData();
    fd.append('file',f);
    const ver=await apiCall('/strategies/'+stratInfo.id+'/versions',{method:'POST',body:fd,isForm:true});
    API_CACHE.strategiesByBrand[bName]={id:stratInfo.id,versionId:ver?.id||null};
    curS._id=stratInfo.id;
    curS._versionId=ver?.id||null;
    curS._urlVersionId=ver?.id||null;
    if(ver?.fileName)curS.file=ver.fileName;
    if(ver?.version)curS.v=ver.version;
    if(Array.isArray(curS.versions)&&curS.versions.length&&ver?.id){
     curS.versions[curS.versions.length-1].id=ver.id;
     curS.versions[curS.versions.length-1].strategyId=stratInfo.id;
    }
    view(false);
   }
  }catch(err){
   if(err?.message)toast(err.message);
  }
 })();
};

const _origSgo=sgo;
sgo=function(a){
 const bName=S.brand||(S.role==='client'?curClientBrand():'');
 const reason=($('#rs')||{}).value||'';
 _origSgo(a);
 if(!getApiToken()||S.offlineMode)return;
 const curS=sg(bName);
 const stratInfo=API_CACHE.strategiesByBrand[bName];
 const stratId=curS?._id||stratInfo?.id;
 const verId=curS?._versionId||stratInfo?.versionId;
 if(!stratId||!verId)return;
 if(a==='client'||a==='approve'){
  apiCall(`/strategies/${stratId}/versions/${verId}/approve`,{method:'POST',body:{comment:null}}).then(res=>{
   if(res?.strategyStatus==='APPROVED'){curS.st='forwarded';curS.out='approved';curS.sentToClient=true;view(false)}
   else if(res?.strategyStatus==='PENDING_CLIENT'){curS.st='client';curS.sentToClient=true;view(false)}
  }).catch(err=>{if(err?.message)toast(err.message)});
 }else if(a==='reject'||a==='am_reject'){
  apiCall(`/strategies/${stratId}/versions/${verId}/feedback`,{method:'POST',body:{message:reason}}).catch(err=>{if(err?.message)toast(err.message)});
 }
};

const _obFetchTs={};
function ensureBrandOnboardingLoaded(brandName){
 if(!brandName||!getApiToken()||S.offlineMode)return;
 const bRow=D.brands.rows.find(b=>b.name===brandName);
 if(!bRow)return;
 // Backend does not expose GET /client-onboarding/brand/:brandId;
 // onboarding status/category/activity come from GET /brands and Q&A from GET /brand-briefs.
 if(bRow.onboardingStatus==='SUBMITTED'){
  const prev=OB_BY_BRAND[brandName]||{step:'category',cat:'',act:'',sec:0,a:{},done:[],err:{},submitted:false};
  if(!prev.submitted||!prev.cat){
   OB_BY_BRAND[brandName]={...prev,cat:bRow.onboardingCategory||prev.cat,act:bRow.onboardingActivity||prev.act,submitted:true};
  }
 }
}

function collectObAnswersPayload(sectionIdx=null){
 const secs=getActiveObSections();
 const targetSecs=sectionIdx===null?secs:(secs[sectionIdx]?[secs[sectionIdx]]:[]);
 const seen=new Set();
 const answers=[];
 targetSecs.forEach(([,qs])=>{
  (qs||[]).forEach(q=>{
   const code=q[0];
   if(seen.has(code))return;
   const val=OB.a[code];
   if(!hasObAnswer(val))return;
   seen.add(code);
   answers.push({questionCode:code,answer:val});
  });
 });
 return answers;
}

async function syncOnboardingSelectionAndAnswers(sectionIdx=null){
 if(!getApiToken()||S.offlineMode)return;
 const apiCat=Array.isArray(OB_API_CATS)?OB_API_CATS.find(c=>c.code===OB.cat):null;
 const reqSub=apiCat?Boolean(apiCat.requires_subtype??apiCat.requiresSubtype):false;
 const selBody={mainCategory:OB.cat,...(OB.act&&(reqSub||!apiCat)?{activityType:OB.act}:{})};
 if(!OB._serverSyncedSelection&&OB.cat){
  await apiCall('/client-onboarding/selection',{method:'PUT',body:selBody});
  OB._serverSyncedSelection=true;
 }
 const answers=collectObAnswersPayload(sectionIdx);
 if(answers.length){
  await apiCall('/client-onboarding/answers',{method:'PUT',body:{answers}});
 }
}

async function saveObDraft(){
 if(OB._draftBusy)return;
 persistOnboarding(curClientBrand());
 if(getApiToken()&&!S.offlineMode){
  OB._draftBusy=true;
  const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
  try{
   await syncOnboardingSelectionAndAnswers(null);
   toast('Draft saved');
  }catch(err){
   toast(err?.message||'Could not save draft to server.');
  }finally{
   OB._draftBusy=false;
   restoreBtn();
  }
  return;
 }
 toast('Draft saved');
}

const _origObSubmit=obSubmit;
obSubmit=async function(){
 const secIdx=OB.sec;
 _origObSubmit();
 if(Object.keys(OB.err||{}).length)return;
 if(!getApiToken()||S.offlineMode)return;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Saving…');
 try{
  await syncOnboardingSelectionAndAnswers(secIdx);
 }catch(err){
  toast(err?.message||'Could not save onboarding answers.');
 }finally{
  restoreBtn();
 }
};

const _origObFinish=obFinish;
obFinish=async function(){
 if(OB._finishBusy)return;
 if(!getApiToken()||S.offlineMode){
  return _origObFinish();
 }
 const cb=curClientBrand();
 OB._finishBusy=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),'Submitting…');
 try{
  await syncOnboardingSelectionAndAnswers(null);
  await apiCall('/client-onboarding/submit',{method:'POST'});
  OB.submitted=true;
  persistOnboarding(cb);
  const bRow=D.brands.rows.find(b=>b.name===cb);
  if(bRow){
   bRow.onboardingStatus='SUBMITTED';
   bRow.onboardingCategory=OB.cat;
   bRow.onboardingActivity=OB.act;
  }
  toast('Onboarding submitted · Account Manager notified');
  render(false);
 }catch(err){
  toast(err?.message||'Could not submit onboarding. Please try again.');
 }finally{
  OB._finishBusy=false;
  restoreBtn();
 }
};

const _origNview=nview;
nview=function(i){
 const r=D.notifications.rows[i];
 if(r?._id&&getApiToken()){
  apiCall('/notifications/'+r._id+'/read',{method:'PATCH'}).catch(()=>{});
 }
 _origNview(i);
};

const _origTeamSave=teamSave;
teamSave=function(){
 const beforeLen=T.length;
 _origTeamSave();
 if(T.length>beforeLen&&getApiToken()){
  const newName=T[T.length-1];
  const info=TX[newName];
  const teamLeadId=API_CACHE.usersByName[info?.lead];
  apiCall('/teams',{method:'POST',body:{name:newName,description:info?.desc!=='—'?info?.desc:null,teamLeadId}}).then(res=>{if(res?.id){API_CACHE.teamsByName[newName]=res.id;if(TX[newName])TX[newName]._id=res.id}}).catch(()=>{});
 }
};

const _origTeamUpd=teamUpd;
teamUpd=function(i){
 const oldName=T[i];
 const teamId=TX[oldName]?._id||API_CACHE.teamsByName[oldName];
 _origTeamUpd(i);
 const newName=T[i];
 const info=TX[newName];
 if(teamId&&getApiToken()){
  const teamLeadId=API_CACHE.usersByName[info?.lead];
  apiCall('/teams/'+teamId,{method:'PATCH',body:{name:newName,description:info?.desc!=='—'?info?.desc:null,teamLeadId}}).catch(()=>{});
 }
};

const _origTeamRm=teamRm;
teamRm=function(i){
 const oldName=T[i];
 const teamId=TX[oldName]?._id||API_CACHE.teamsByName[oldName];
 _origTeamRm(i);
 if(teamId&&getApiToken()){
  apiCall('/teams/'+teamId,{method:'DELETE'}).catch(()=>{});
 }
};

const _origArch=arch;
arch=function(i){
 const b=D.brands.rows[i];
 _origArch(i);
 if(b?._id&&getApiToken()){
  apiCall('/brands/'+b._id,{method:'PATCH',body:{status:'archived'}}).catch(()=>{});
 }
};

const _origGen=gen;
let _briefPollTimer=null;
function pollBriefUntilReady(serverId,brandName,numericBrandId){
 if(_briefPollTimer){clearInterval(_briefPollTimer);_briefPollTimer=null}
 let attempts=0;
 _briefPollTimer=setInterval(async()=>{
  attempts++;
  if(!S.authed||!getApiToken()||attempts>40){
   clearInterval(_briefPollTimer);_briefPollTimer=null;
   S.briefGenBusy=false;
   view(false);
   return;
  }
  const fresh=await apiCall('/brand-briefs/'+serverId).catch(()=>null);
  if(!fresh)return;
  const mapped=normalizeBriefRow(fresh,brandName);
  if(!mapped||mapped.status==='GENERATING')return;
  clearInterval(_briefPollTimer);_briefPollTimer=null;
  if(Number(numericBrandId)>0)mapped.brandServerId=Number(numericBrandId);
  const idx=D.briefs.rows.findIndex(r=>r._id&&Number(r._id)===Number(serverId));
  if(idx>=0)D.briefs.rows[idx]=mergeBriefRow(D.briefs.rows[idx],mapped);
  else D.briefs.rows.unshift(mapped);
  saveBriefToCache(idx>=0?D.briefs.rows[idx]:mapped);
  S.briefGenBusy=false;
  toast(mapped.status==='FAILED'?(mapped.errorMessage||'Brand Brief generation failed.'):'Brand Brief generated successfully.');
  view(false);
 },900);
}
gen=async function(regenerate=false){
 const bs=getBrandBriefState(S.brand);
 if(!bs.target)return toast('Open a brand first to generate its brief.');
 if(bs.generating)return toast('A brief is already being generated for this brand.');
 if(bs.hasActiveBrief&&!regenerate)return toast('A brief already exists for '+bs.target+'.');
 if(!getApiToken()||S.offlineMode){
  if(!bs.onboardingSubmitted)return toast('The client must submit onboarding before generating a Brand Brief.');
  return _origGen(regenerate);
 }
 const brandId=API_CACHE.brandsByName[bs.target]||D.brands.rows.find(b=>b.name===bs.target)?._id;
 if(!brandId)return toast('Could not find this brand on the server.');
 S.briefGenBusy=true;
 toast('Generating Brand Brief…');
 view(false);
 try{
  const res=await apiCall('/brand-briefs/'+brandId+'/generate',{method:'POST'});
  const mapped=normalizeBriefRow(res,bs.target);
  if(mapped){
   if(Number(brandId)>0)mapped.brandServerId=Number(brandId);
   const existingIdx=D.briefs.rows.findIndex(r=>r._id&&mapped._id&&r._id===mapped._id);
   if(existingIdx>=0)D.briefs.rows[existingIdx]=mergeBriefRow(D.briefs.rows[existingIdx],mapped);
   else D.briefs.rows.unshift(mapped);
   saveBriefToCache(existingIdx>=0?D.briefs.rows[existingIdx]:mapped);
  }
  if(mapped?.status==='GENERATING'&&mapped?._id){
   view(false);
   pollBriefUntilReady(mapped._id,bs.target,brandId);
   return;
  }
  S.briefGenBusy=false;
  toast('Brand Brief generated successfully.');
  view(false);
 }catch(err){
  S.briefGenBusy=false;
  toast(err?.message||'Brand Brief generation failed. Please try again.');
  view(false);
 }
};

const _origUsersRun=D.users.run;
D.users.run=function(a,r){
 const prev=r?.isActive;
 _origUsersRun.call(D.users,a,r);
 if(r?._id&&getApiToken()){
  apiCall('/users/'+r._id+'/'+(r.isActive?'reactivate':'deactivate'),{method:'POST'}).catch(err=>{
   r.isActive=prev;
   if(err?.message)toast(err.message);
   view(false);
  });
 }
};

const _origBriefsRun=D.briefs.run;
D.briefs.run=async function(a,r){
 if(!r||r._briefBusy)return;
 if(!getApiToken()||S.offlineMode||!r._id){
  _origBriefsRun.call(D.briefs,a,r);
  saveBriefToCache(r);
  return;
 }
 r._briefBusy=true;
 const restoreBtn=setBtnBusy(resolveActionBtn(),a==='nc'?'Updating…':'Approving…');
 const prevStatus=r.status;
 const prevBrandId=r.brandId;
 const prevBrandServerId=r.brandServerId||API_CACHE.brandsByName[r.brandId]||D.brands.rows.find(b=>b.name===r.brandId)?._id;
 const targetStatus=a==='nc'?'NEEDS_CHANGES':'APPROVED';
 try{
  let updated;
  if(a==='nc'){
   updated=await apiCall('/brand-briefs/'+r._id,{method:'PATCH',body:{status:'NEEDS_CHANGES'}});
   toast('Brief marked as needs changes');
  }else{
   updated=await apiCall('/brand-briefs/'+r._id+'/approve',{method:'POST',body:{comment:null}});
   toast('Brand Brief approved successfully.');
  }
  const mapped=normalizeBriefRow(updated,prevBrandId);
  const merged=mergeBriefRow(r,mapped);
  Object.assign(r,merged,{
   status:merged?.status&&['APPROVED','NEEDS_CHANGES','GENERATED','REJECTED'].includes(merged.status)?merged.status:targetStatus,
   brandId:(prevBrandId&&prevBrandId!=='—')?prevBrandId:(merged?.brandId||S.brand||'—'),
   ...(prevBrandServerId?{brandServerId:prevBrandServerId}:{}),
  });
  saveBriefToCache(r);
  r._briefBusy=false;
  view(false);
 }catch(err){
  r._briefBusy=false;
  restoreBtn();
  r.status=prevStatus;
  toast(err?.message||'Could not update Brand Brief.');
  view(false);
 }
};

const _origPlansRun=D.plans.run;
D.plans.run=function(a,r){
 _origPlansRun.call(D.plans,a,r);
 if(r?._id&&getApiToken()){
  const apiStatus=r.status==='REVIEW'?'IN_REVIEW':r.status;
  apiCall('/content-plans/'+r._id+'/status',{method:'PATCH',body:{status:apiStatus}}).catch(()=>{});
 }
};

let resetTimer=null;

function applyTheme(){
 try{
  document.documentElement.dataset.theme=S.theme==='dark'?'dark':'light';
 }catch{/* ignore */}
}
function toggleTheme(){
 S.theme=S.theme==='dark'?'light':'dark';
 try{localStorage.setItem('orvia_theme',S.theme)}catch{/* ignore */}
 applyTheme();
 render();
}

function startResetTimers({otpExpiresAt,resendAt}={}){
 if(otpExpiresAt)S.otpExpiresAt=otpExpiresAt;
 if(!S.otpExpiresAt)S.otpExpiresAt=Date.now()+10*60*1000;
 S.resendAt=resendAt||Date.now()+60*1000;
 if(resetTimer)clearInterval(resetTimer);
 const tick=()=>{
  S.otpLeft=Math.max(0,Math.ceil((S.otpExpiresAt-Date.now())/1000));
  S.resendLeft=Math.max(0,Math.ceil((S.resendAt-Date.now())/1000));
  const c=document.getElementById('otp-countdown');
  if(c)c.textContent=formatCountdown(S.otpLeft);
  const r=document.getElementById('otp-resend-link');
  if(r){r.textContent=S.resendLeft>0?`Resend in ${S.resendLeft}s`:'Resend code';r.style.opacity=S.resendLeft>0?'.5':'1'}
  const b=document.getElementById('otp-verify-btn');
  if(b)b.disabled=Boolean(S.busy||S.otpLeft<=0);
  if(S.otpLeft<=0&&S.resendLeft<=0){clearInterval(resetTimer);resetTimer=null}
 };
 tick();
 resetTimer=setInterval(tick,1000);
}
function stopResetTimers(){
 if(resetTimer)clearInterval(resetTimer);
 resetTimer=null;
}

function updatePwMeter(){
 const checks=passwordChecks(S.newPassword||'');
 const passed=checks.filter(c=>c.ok).length;
 document.querySelectorAll('[data-pw-seg]').forEach((el,i)=>el.classList.toggle('is-on',i<passed));
 const label=document.getElementById('pw-strength-label');
 if(label)label.textContent=`${S.newPassword?STRENGTH_LABELS[passed]:'—'} (${passed}/4)`;
 checks.forEach((c,i)=>{const li=document.getElementById(`pw-req-${i}`);if(li)li.classList.toggle('is-ok',c.ok)});
 const match=document.getElementById('pw-match');
 if(match)match.style.display=S.confirmPassword&&S.confirmPassword===S.newPassword?'inline-flex':'none';
 const mismatch=document.getElementById('pw-mismatch');
 if(mismatch)mismatch.style.display=S.confirmPassword&&S.confirmPassword!==S.newPassword?'block':'none';
 const btn=document.getElementById('pw-submit');
 if(btn)btn.disabled=!(S.resetToken&&passed===checks.length&&S.confirmPassword===S.newPassword&&!S.busy);
}

function syncOtpBoxes(){
 const boxes=[...document.querySelectorAll('.otp-box')];
 S.otp=boxes.map(b=>b.value.replace(/[^0-9]/g,'')).join('').slice(0,6);
 const hid=document.querySelector('[data-f="otp"]');
 if(hid)hid.value=S.otp;
}
function onOtpBoxInput(el,idx){
 const d=el.value.replace(/[^0-9]/g,'').slice(-1);
 el.value=d;
 syncOtpBoxes();
 if(d&&idx<5){
  const next=document.querySelector(`.otp-box[data-otp-idx="${idx+1}"]`);
  if(next)next.focus();
 }
}
function onOtpBoxKey(e,idx){
 if(e.key==='Backspace'&&!e.target.value&&idx>0){
  const prev=document.querySelector(`.otp-box[data-otp-idx="${idx-1}"]`);
  if(prev){prev.value='';prev.focus();syncOtpBoxes()}
 }else if(e.key==='ArrowLeft'&&idx>0){
  document.querySelector(`.otp-box[data-otp-idx="${idx-1}"]`)?.focus();
 }else if(e.key==='ArrowRight'&&idx<5){
  document.querySelector(`.otp-box[data-otp-idx="${idx+1}"]`)?.focus();
 }else if(e.key==='Enter'){
  doVerifyOtp();
 }
}
function onOtpBoxPaste(e){
 e.preventDefault();
 const digits=(e.clipboardData?.getData('text')||'').replace(/[^0-9]/g,'').slice(0,6);
 if(!digits)return;
 S.otp=digits;
 const boxes=[...document.querySelectorAll('.otp-box')];
 boxes.forEach((b,i)=>{b.value=digits[i]||''});
 const hid=document.querySelector('[data-f="otp"]');
 if(hid)hid.value=S.otp;
 boxes[Math.min(digits.length,5)]?.focus();
}

async function loadMailStatus(){
 try{
  const res=await apiCall('/auth/mail-status',{auth:false});
  if(res){
   S.mailCfg={...S.mailCfg,loaded:true,configured:Boolean(res.configured),provider:res.provider,smtpUser:res.smtpUser||S.mailCfg.smtpUser,from:res.from||S.mailCfg.from};
   if(!S.authed&&S.auth==='forgot')render();
  }
 }catch{/* ignore */}
}

async function saveMailCfg(){
 const tab=S.mailCfg.tab==='smtp'?'smtp':'resend';
 const resendApiKey=document.getElementById('cfg-resend-key')?.value?.trim()||'';
 const mailFrom=document.getElementById('cfg-mail-from')?.value?.trim()||'';
 const email=document.getElementById('cfg-smtp-user')?.value?.trim()||'';
 const appPassword=document.getElementById('cfg-smtp-pass')?.value?.trim()||'';
 if(tab==='resend'&&!/^re_[A-Za-z0-9_-]{8,}$/.test(resendApiKey)){toast('Paste a valid Resend API key (starts with re_)');return}
 if(tab!=='resend'&&(!email||!appPassword)){toast('Enter your Gmail address and 16-character app password');return}
 S.busy=true;
 render();
 try{
  const res=await apiCall('/auth/mail-config',{method:'POST',body:{email,appPassword,resendApiKey,mailFrom},auth:false});
  S.busy=false;
  S.mailCfg={...S.mailCfg,loaded:true,configured:Boolean(res?.configured),provider:res?.provider,smtpUser:res?.smtpUser||email,from:res?.from||mailFrom,showSetup:false};
  toast(res?.message||'Email delivery settings saved.');
  render();
 }catch(err){
  S.busy=false;
  toast(err?.message||'Could not save mail settings');
  render();
 }
}

const isStaticHostErr=err=>!err?.status||err.status===404||err.status===405||err.status>=500;

async function doForgot(){
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 S.loginNotice='';
 const email=(v.email||'').trim();
 if(!email){S.err.email='Enter your email.';return render()}
 if(!/^\S+@\S+\.\S+$/.test(email)){S.err.email='Enter a valid email address.';return render()}
 S.forgotEmail=email;
 S.otp='';
 S.otpEmail=email;
 S.resetToken='';
 S.previewUrl='';
 S.mailError='';
 S._demoOtp='';
 S.busy=true;
 S.sent=0;
 render();
 try{
  const res=await apiCall('/auth/forgot-password',{method:'POST',body:{email},auth:false});
  S.busy=false;
  S.sent=1;
  S.auth='verify';
  S.otpEmail=res?.email||email;
  S.previewUrl=res?.previewUrl||'';
  S.mailError=res?.mailError||'';
  S.otpExpiresAt=res?.expiresAt?Date.parse(res.expiresAt):Date.now()+10*60*1000;
  S.otpLeft=Math.max(1,Math.ceil((S.otpExpiresAt-Date.now())/1000));
  S.resendLeft=60;
  S.err={};
  render();
  startResetTimers({otpExpiresAt:S.otpExpiresAt,resendAt:Date.now()+60*1000});
  toast('6-digit verification code sent to your email');
 }catch(err){
  if(isStaticHostErr(err)){
   const demoCode=String(Math.floor(100000+Math.random()*900000));
   S._demoOtp=demoCode;
   S.busy=false;
   S.sent=1;
   S.auth='verify';
   S.otpEmail=email;
   S.otpExpiresAt=Date.now()+10*60*1000;
   S.otpLeft=600;
   S.resendLeft=60;
   S.err={};
   render();
   startResetTimers({otpExpiresAt:S.otpExpiresAt,resendAt:Date.now()+60*1000});
   toast('Demo verification code generated: '+demoCode);
   return;
  }
  S.busy=false;
  S.err.form=err?.message||'Could not send a verification code. Please try again.';
  render();
 }
}

async function doVerifyOtp(){
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 S.err={};
 const code=String(v.otp??S.otp??'').replace(/[^0-9]/g,'').slice(0,6);
 S.otp=code;
 if(!/^\d{6}$/.test(code)){S.err.otp='Enter the 6-digit verification code.';return render()}
 if(S.otpLeft<=0){S.err.form='This verification code has expired. Request a new one.';return render()}
 if(S._demoOtp){
  if(code!==S._demoOtp){S.err.otp='Incorrect verification code. Please try again.';return render()}
  stopResetTimers();
  S.sent=0;
  S.resetToken='demo-reset-token-'+Date.now();
  S.resetEmail=S.otpEmail||S.forgotEmail;
  S.newPassword='';
  S.confirmPassword='';
  S.auth='resetPassword';
  S.err={};
  render();
  toast('Code verified. Choose a new password.');
  return;
 }
 S.busy=true;
 render();
 try{
  const res=await apiCall('/auth/verify-otp',{method:'POST',body:{email:S.otpEmail||S.forgotEmail,otp:code},auth:false});
  if(!res?.resetToken)throw new Error('The server did not return a reset authorization.');
  stopResetTimers();
  S.busy=false;
  S.sent=0;
  S.resetToken=res.resetToken;
  S.resetEmail=res.email||S.otpEmail;
  S.newPassword='';
  S.confirmPassword='';
  S.auth='resetPassword';
  S.err={};
  render();
  toast('Code verified. Choose a new password.');
 }catch(err){
  S.busy=false;
  if(err?.status===429)S.err.form=err.message||'Too many incorrect attempts. Request a new code.';
  else S.err.otp=err?.message||'Invalid or expired verification code.';
  render();
 }
}

async function doResendOtp(){
 if(S.resendLeft>0){toast(`Please wait ${S.resendLeft}s before resending.`);return}
 const email=S.otpEmail||S.forgotEmail;
 if(!email){S.err.form='Enter your email again to request a new code.';S.auth='forgot';return render()}
 S.err={};
 S.busy=true;
 render();
 try{
  const res=await apiCall('/auth/resend-otp',{method:'POST',body:{email},auth:false});
  S.busy=false;
  S.sent=1;
  S.otp='';
  S.previewUrl=res?.previewUrl||S.previewUrl||'';
  S.otpExpiresAt=res?.expiresAt?Date.parse(res.expiresAt):Date.now()+10*60*1000;
  S.otpLeft=Math.max(1,Math.ceil((S.otpExpiresAt-Date.now())/1000));
  S.resendLeft=60;
  render();
  startResetTimers({otpExpiresAt:S.otpExpiresAt,resendAt:Date.now()+60*1000});
  toast('A new 6-digit verification code is on its way.');
 }catch(err){
  if(isStaticHostErr(err)){
   const demoCode=String(Math.floor(100000+Math.random()*900000));
   S._demoOtp=demoCode;
   S.busy=false;
   S.sent=1;
   S.otp='';
   S.otpExpiresAt=Date.now()+10*60*1000;
   S.otpLeft=600;
   S.resendLeft=60;
   render();
   startResetTimers({otpExpiresAt:S.otpExpiresAt,resendAt:Date.now()+60*1000});
   toast('New demo verification code: '+demoCode);
   return;
  }
  S.busy=false;
  if(err?.status===429)S.err.form=err.message;
  else S.err.form=err?.message||'Could not resend the verification code.';
  render();
 }
}

async function doResetPassword(){
 const v=Object.fromEntries([...document.querySelectorAll('[data-f]')].map(i=>[i.dataset.f,i.value]));
 if(v.newPassword!==undefined)S.newPassword=v.newPassword;
 if(v.confirmPassword!==undefined)S.confirmPassword=v.confirmPassword;
 S.err={};
 const checks=passwordChecks(S.newPassword);
 if(checks.some(c=>!c.ok))S.err.newPassword='Use a password that meets all four requirements.';
 if(S.newPassword!==S.confirmPassword)S.err.confirmPassword='Passwords do not match.';
 if(!S.resetToken)S.err.form='Your reset authorization is missing or expired. Verify your email code again.';
 if(Object.keys(S.err).length)return render();
 if(S._demoOtp||String(S.resetToken).startsWith('demo-reset-token-')){
  const targetEmail=String(S.resetEmail||S.otpEmail||S.forgotEmail||'').trim().toLowerCase();
  saveDemoPw(targetEmail,S.newPassword);
  clearLoginFailures(targetEmail);
  logAuthEvent('PASSWORD_RESET_UNLOCK',targetEmail,'Password reset and login lockout cleared');
  S._demoOtp='';
  S.loginEmail=targetEmail;
  S.loginNotice='Your password has been reset and your account has been unlocked. Please log in with your new password.';
  S.authed=false;
  S.auth='login';
  S.forgotEmail=targetEmail;
  S.otp='';
  S.sent=0;
  S.resetToken='';
  S.resetEmail='';
  S.newPassword='';
  S.confirmPassword='';
  S.err={};
  render();
  toast('Password updated! Sign in with your new password.');
  return;
 }
 S.busy=true;
 render();
 try{
  await apiCall('/auth/reset-password',{method:'POST',body:{resetToken:S.resetToken,newPassword:S.newPassword},auth:false});
  const targetEmail=String(S.resetEmail||S.otpEmail||S.forgotEmail||'').trim().toLowerCase();
  saveDemoPw(targetEmail,S.newPassword);
  clearLoginFailures(targetEmail);
  logAuthEvent('PASSWORD_RESET_UNLOCK',targetEmail,'Password reset and login lockout cleared');
  document.querySelectorAll('.orvia-mail-pop').forEach(e=>e.remove());
  S.busy=false;
  S.loginEmail=targetEmail;
  S.loginNotice='Your password has been reset and your account has been unlocked. Please log in with your new password.';
  S.authed=false;
  S.auth='login';
  S.forgotEmail=targetEmail;
  S.otp='';
  S.sent=0;
  S.resetToken='';
  S.resetEmail='';
  S.newPassword='';
  S.confirmPassword='';
  S.err={};
  if(window.location.hash.startsWith('#reset'))history.replaceState(null,'',window.location.pathname);
  render();
  toast('Password updated! Sign in with your new password.');
 }catch(err){
  S.busy=false;
  S.err.form=err?.message||'Could not update your password. Verify your code again.';
  render();
 }
}

function applyResetHash(){
 if(!window.location.hash.startsWith('#reset'))return;
 const q=new URLSearchParams(window.location.hash.split('?')[1]||'');
 const tk=q.get('token');
 if(!tk)return;
 S.authed=false;
 S.err={};
 if(/^\d{6}$/.test(tk)){
  S.otp=tk;
  S.otpEmail=q.get('email')||S.forgotEmail||'';
  S.otpExpiresAt=Date.now()+10*60*1000;
  S.auth='verify';
  render();
  startResetTimers({otpExpiresAt:S.otpExpiresAt,resendAt:Date.now()+60*1000});
 }else{
  S.resetToken=tk;
  S.resetEmail=q.get('email')||'';
  S.auth='resetPassword';
  render();
 }
}

function handleRoutePopState(){
 const p=(window.location.pathname||'/').replace(/\/+$/,'')||'/';
 if(p==='/'){S.auth='landing';S.err={};render();return}
 if(p==='/portal'||p==='/portal/login'){
  S.portalMode='portal';
  if(S.authed&&S.role==='client'){S.auth='login';syncRoutePath('/portal',true);render();return}
  S.auth='login';S.err={};syncRoutePath('/portal/login',true);render();return;
 }
 if(p==='/system'||p==='/system/login'||p==='/dashboard'||p==='/login'){
  S.portalMode='system';
  if(S.authed&&S.role&&S.role!=='client'){S.auth='login';syncRoutePath('/system',true);render();return}
  if(S.authed&&S.role==='client'){S.portalMode='portal';S.auth='login';syncRoutePath('/portal',true);render();return}
  S.auth='login';S.err={};syncRoutePath('/system/login',true);render();return;
 }
 leaveDet();
}
function applyInitialRoute(){
 if(window.location.hash.startsWith('#reset')){applyResetHash();return}
 const p=(window.location.pathname||'/').replace(/\/+$/,'')||'/';
 const h=(window.location.hash||'').toLowerCase();
 if(p==='/portal'||p==='/portal/login'||h==='#portal'){
  S.portalMode='portal';
  if(S.authed&&S.role==='client'){S.auth='login';syncRoutePath('/portal',true)}
  else{S.auth='login';syncRoutePath('/portal/login',true)}
  return;
 }
 if(p==='/system'||p==='/system/login'||p==='/login'||p==='/dashboard'||h==='#login'||h==='#signin'||h==='#dashboard'||h==='#system'){
  S.portalMode='system';
  if(S.authed&&S.role&&S.role!=='client'){S.auth='login';syncRoutePath('/system',true)}
  else if(S.authed&&S.role==='client'){S.portalMode='portal';S.auth='login';syncRoutePath('/portal',true)}
  else{S.auth='login';syncRoutePath('/system/login',true)}
  return;
 }
 // Default entry point (/) is the Landing Page.
 S.auth='landing';
}
function cleanupOrviaListeners(){
 window.__orviaListenersBound=false;
 if(window.removeEventListener){
  window.removeEventListener('popstate',handleRoutePopState);
  window.removeEventListener('hashchange',applyResetHash);
 }
 document.removeEventListener('keydown',onKeyDown);
 stopResetTimers();
 stopNotificationPolling();
 if(_briefPollTimer){clearInterval(_briefPollTimer);_briefPollTimer=null}
 if(_searchTimer){clearTimeout(_searchTimer);_searchTimer=null}
}
function bindOrviaListeners(){
 if(window.__orviaListenersBound)return;
 window.__orviaListenersBound=true;
 if(window.addEventListener){
  window.addEventListener('popstate',handleRoutePopState);
  window.addEventListener('hashchange',applyResetHash);
 }
 document.addEventListener('keydown',onKeyDown);
}
if(typeof window.__orviaCleanup==='function')window.__orviaCleanup();
window.__orviaCleanup=cleanupOrviaListeners;
window.__orviaBindListeners=bindOrviaListeners;
bindOrviaListeners();

applyTheme();
// Restore the previous signed-in session (survives page refresh).
if(restoreSession())bindOrviaListeners();
applyInitialRoute();
render();
Object.assign(window,{S,D,OB,PLANS,TASKS,TK,T,TX,CATS,OBS,ROLES,ME,MEN,N,NAV,PAGES,CLIENT_BRAND,EMP,BR,PR,ST,TS,TS2,DONE4,STR,REQ,CHANGE_REQS,MR,WRK,STG,SP,LANDING_MSGS,AUTH_LOCKOUT,AUTH_AUDIT,esc,safeUrl,isAllowedPage,onSearch,clearSearch,pickSearchResult,openSearchDD,closeSearchDD,getApiToken,setApiTokens,clearApiTokens,toast,go,setRole,logout,view,render,act,E_del,gen,chg,editProfile,saveProfile,onProfilePhoto,removeProfilePhoto,togPw,openLanding,goToPortal,goToSystem,syncRoutePath,lpFilterCases,lpOpenCase,lpPickPkg,lpToggleFaq,sendLandingContact,doLogin,doForgot,doVerifyOtp,doResendOtp,doResetPassword,updatePwMeter,syncOtpBoxes,onOtpBoxInput,onOtpBoxKey,onOtpBoxPaste,loadMailStatus,saveMailCfg,toggleTheme,closeM,ask,askOk,arch,delB,upS,pvS,dlS,sgo,ensureStrategyFileLoaded,newPlan,newCamp,editCamp,saveEditCamp,delCamp,doDelCamp,newItem,setIt,setTS,newTask,saveTask,editTask,saveEditTask,findTaskById,isTaskAssignee,isValidWorkUrl,openCompleteTaskModal,completeTaskModal,confirmCompleteTask,submitTaskModal,resumeTaskModal,updateTaskLinkModal,submitTaskDetailEdit,saveTaskWorkUpdate,confirmSubmitTask,submitTaskReviewDecision,approveTaskReview,reviewChangesModal,confirmReviewChanges,canReviewTask,attachTaskModal,confirmAttachTask,hydrateFromBackend,roleCh,save,copyCredText,showCredentialsModal,obSelectCategory,obSubmit,obFinish,toggleObMulti,setObBool,saveObDraft,addActivityQGroup,ACTIVITY_QGROUPS,tset,tdet,teamView,teamNew,teamSave,teamEdit,teamUpd,teamDel,teamRm,teamEditAbout,teamSaveAbout,teamEditMem,teamSaveMem,teamEditBr,teamSaveBr,nview,markRead,markAllRead,refreshNotifications,startNotificationPolling,stopNotificationPolling,goTo,openD,itType,itSave,editItem,delItem,doDelItem,delPlan,doDelPlan,editPlan,saveEditPlan,setPlanStatus,newPlanP,assignItemTasks,saveItemTasks,mv,mvAsk,cmt,setLink,pubRec,confirmPubRec,loadItemRevisions,loadItemPublishing,viewRevisionSnapshot,resolveChangeReq,forwardChangeReq,confirmForwardChangeReq,cmv,loadCalendarMonth,reqNew,reqReview,reqOk,confirmReqOk,reqNo,reqTask,reqItem,repUp,repRev,repSave,repAi,repTxt,repOk,repSh,calcMemberPerf,memberPerfDet,startWork,wrkOpen,wrkNew,openSub,subBack,subLink,subFiles,subRm,subDone,wfGo,leaveDet,applyResetHash});
