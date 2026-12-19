/* SKILLO - DEMO MODE. All data is fictional sample data stored in localStorage. */
const LS='skillo_v1';
if(document.documentElement)document.documentElement.setAttribute('data-theme',localStorage.getItem(LS+'_theme')||'light');
function toggleTheme(ev){haptic('soft');const el=document.documentElement,n=el.getAttribute('data-theme')=='dark'?'light':'dark';
const apply=()=>{el.setAttribute('data-theme',n);localStorage.setItem(LS+'_theme',n)};
let rm=false;try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
if(document.startViewTransition&&!rm){let x=window.innerWidth-60,y=30;
try{const b=(ev&&ev.currentTarget&&ev.currentTarget.getBoundingClientRect)?ev.currentTarget:document.querySelector('.themebtn');const r=b.getBoundingClientRect();if(r.width){x=r.left+r.width/2;y=r.top+r.height/2}}catch(e){}
const rad=Math.hypot(Math.max(x,window.innerWidth-x),Math.max(y,window.innerHeight-y));
const t=document.startViewTransition(apply);
t.ready.then(()=>el.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:800,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}
else{el.classList.add('theming');apply();setTimeout(()=>el.classList.remove('theming'),600)}
toast(n=='dark'?'Dark mode on':'Light mode on')}
let HAP=localStorage.getItem(LS+'_hap')!=='off';
const HP={tap:8,soft:5,up:[12,45,18],err:[35,50,35]};
function haptic(k){if(!HAP||typeof navigator==='undefined'||!navigator.vibrate)return;try{navigator.vibrate(HP[k||'tap'])}catch(e){}}
function setHap(v){HAP=v;localStorage.setItem(LS+'_hap',v?'on':'off');if(v)haptic('up');toast(v?'Haptic feedback on':'Haptic feedback off')}
let SND=localStorage.getItem(LS+'_snd')!=='off',AC=null;
if(document.documentElement)document.documentElement.setAttribute('data-sound',SND?'on':'off');
function playClick(kind){if(!SND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();
const t=AC.currentTime,base=kind=='up'?880:640,o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();
o.type='sine';o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*.55,t+.09);f.type='lowpass';f.frequency.value=3200;
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.14);
o.connect(f);f.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.16);
const o2=AC.createOscillator(),g2=AC.createGain();o2.type='triangle';o2.frequency.setValueAtTime(base*2.01,t);
g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(.025,t+.004);g2.gain.exponentialRampToValueAtTime(.0001,t+.07);
o2.connect(g2);g2.connect(AC.destination);o2.start(t);o2.stop(t+.08)}catch(e){}}
function toggleSound(){SND=!SND;localStorage.setItem(LS+'_snd',SND?'on':'off');document.documentElement.setAttribute('data-sound',SND?'on':'off');if(SND)playClick('up');toast(SND?'Sound effects on':'Sound effects off')}
const soundBtn=cls=>`<button class="btn ${cls} sm soundbtn" onclick="toggleSound()" aria-label="Toggle sound effects" title="Toggle sound effects (press M)"><span class="ti s-on">${ico('vol')}</span><span class="ti s-off">${ico('mute')}</span></button>`;
const themeBtn=cls=>`<button class="btn ${cls} sm themebtn" onclick="toggleTheme(event)" aria-label="Toggle dark mode" title="Toggle dark mode (press D)"><span class="ti sun">${ico('sun')}</span><span class="ti moon">${ico('moon')}</span></button>`;

const ICONS={'dash': '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>', 'profile': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', 'assess': '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9"/>', 'gap': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', 'portfolio': '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>', 'market': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>', 'track': '<path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01"/>', 'account': '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>', 'company': '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>', 'search': '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', 'monitor': '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', 'fdp': '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>', 'train': '<path d="M3 21V9l6 3V9l6 3V5h6v16z"/>', 'research': '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>', 'reports': '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>', 'analytics': '<path d="M5 21V10M12 21V4M19 21v-7"/>', 'demand': '<path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>', 'data': '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', 'star': '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 'alert': '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>', 'inbox': '<path d="M4 13l3-8h10l3 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>', 'users': '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M17 4.5a3.5 3.5 0 010 7M22 20c0-2.5-1.5-4-4-5"/>', 'arrow':'<path d="M5 12h14M13 6l6 6-6 6"/>','moon':'<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>','sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>','vol':'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>','mute':'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>','home':'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>','logout':'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>','dot': '<circle cx="12" cy="12" r="4"/>', 'check': '<path d="M5 12l5 5 9-10"/>', 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', 'shield': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'};
const ico=n=>'<svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||ICONS.dot)+'</svg>';
const LOGO='<i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M3 17h18M5 17V9M19 17V9M5 9c4 6 10 6 14 0"/></svg></i>';
const BRANCHES=['CSE','IT','ECE','Mech','AI/ML','AI/DS','Quantum Computing'];

const TECH=['Python','JavaScript','React','SQL','Data Structures','Machine Learning','Cloud','Java'];

const SOFT=['Communication','Teamwork','Problem Solving','Leadership'];

const BENCH={'Full-Stack Developer':{JavaScript:75,React:70,SQL:65,'Data Structures':65,Cloud:50,Communication:65,'Problem Solving':70,Teamwork:65},
'Data Analyst / ML':{Python:80,SQL:75,'Machine Learning':65,'Data Structures':55,Communication:65,'Problem Solving':70,Teamwork:60}};

function rnd(seed){let s=seed;return()=>(s=(s*9301+49297)%233280)/233280}

function hashPw(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(16)}
const pwHash=(email,pw)=>hashPw(email.toLowerCase()+':'+pw);
function makeUsers(S){const mk=(id,role,email,name,ref)=>({id,role,email,name,ref,ph:pwHash(email,'Demo@123')});
return [...S.map(s=>mk('u_'+s.id,'student',s.email,s.name,s.id)),mk('u_rec','recruiter','recruiter@novatech.demo','Neha Kapoor','c1'),mk('u_fac','faculty','faculty@demo-college.edu','Dr. Rajesh Menon',''),mk('u_adm','admin','admin@demo-college.edu','Dean Anita Desai','')]}
function seed(){

const N=[['Aarav Sharma','CSE',3,8.4],['Priya Nair','IT',3,8.9],['Rohan Mehta','CSE',4,7.6],['Ananya Iyer','ECE',3,8.1],['Kabir Singh','CSE',4,9.1],['Meera Patel','IT',2,7.9],['Vikram Rao','Mech',4,7.2],['Sneha Kulkarni','CSE',3,8.6],['Arjun Verma','IT',4,8.0],['Diya Banerjee','ECE',2,8.3],['Imran Khan','CSE',4,7.8],['Lakshmi Menon','IT',3,9.0],['Nikhil Reddy','AI/ML',3,8.8],['Fatima Sheikh','AI/ML',2,8.5],['Tanvi Joshi','AI/DS',4,8.2],['Rahul Chopra','AI/DS',3,8.7],['Ishaan Bose','Quantum Computing',3,9.2],['Zoya Ahmed','Quantum Computing',2,8.6]];

const S=N.map((n,i)=>{const r=rnd(i+7),sk={};[...TECH,...SOFT].forEach(k=>{if(r()>.25)sk[k]=Math.round(25+r()*65)});
if(i==0)Object.assign(sk,{Python:72,JavaScript:68,React:55,SQL:48,'Data Structures':60,Cloud:30,Communication:62,Teamwork:78,'Problem Solving':70,Leadership:50});

const base=40+r()*20;
return{id:'s'+(i+1),name:n[0],branch:n[1],year:n[2],cgpa:n[3],email:n[0].split(' ')[0].toLowerCase()+'@demo-college.edu',college:'Demo Institute of Technology',skills:sk,
projects:[{t:['Campus Event App','Sales Dashboard','Chatbot for FAQs','IoT Plant Monitor'][i%4],d:'Team project built with '+(Object.keys(sk)[0]||'core tools')+'.'}],certs:[{t:['Python Essentials','SQL Fundamentals','Cloud Basics','Web Dev Bootcamp'][i%4],by:'Sample Academy (demo)'}],
hist:[0,1,2,3,4,5].map(j=>Math.round(base+j*(2+r()*3))),goal:i%2?'Data Analyst / ML':'Full-Stack Developer',notes:'',assessed:false}});

const R=(a,b)=>({JavaScript:a,React:b});

const I=[['i1','Frontend Developer Intern','NovaTech Labs','c1','Bengaluru','South',15000,{JavaScript:65,React:55,Communication:50},'Build UI components for a SaaS dashboard.'],
['i2','Data Analyst Intern','NovaTech Labs','c1','Bengaluru','South',18000,{Python:60,SQL:60,'Problem Solving':55},'Analyse product usage data and build reports.'],
['i3','Cloud Support Intern','NovaTech Labs','c1','Remote','Remote',12000,{Cloud:45,Python:40,Teamwork:55},'Assist with cloud monitoring and tickets.'],
['i4','ML Research Intern','Quantum Leaf AI','c2','Hyderabad','South',22000,{Python:70,'Machine Learning':60,'Data Structures':50},'Prototype ML models with research mentors.'],
['i5','Backend Java Intern','Orbit Fintech','c3','Pune','West',20000,{Java:60,SQL:55,'Data Structures':60},'Develop REST services for payments sandbox.'],
['i6','Full-Stack Intern','BlueHarbor Systems','c4','Delhi NCR','North',17000,{JavaScript:60,SQL:50,React:50,Teamwork:55},'Work across the stack on internal tools.'],
['i7','Embedded Systems Intern','Helix Devices','c5','Chennai','South',14000,{'Data Structures':50,Python:45,'Problem Solving':60},'Firmware testing and automation scripts.'],
['i8','Business Analyst Intern','Meridian Consulting','c6','Kolkata','East',13000,{SQL:50,Communication:70,Leadership:50},'Requirement gathering and reporting.']].map(x=>({id:x[0],title:x[1],company:x[2],cid:x[3],loc:x[4],region:x[5],stipend:x[6],req:x[7],desc:x[8],open:true,posted:'2026-1'+(1+(+x[0][1]%2))+'-0'+(1+(+x[0][1]%8))}));

const A=[['s1','i1','Under Review'],['s1','i4','Applied'],['s1','i6','Shortlisted'],['s2','i1','Shortlisted'],['s3','i2','Applied'],['s5','i1','Applied'],['s5','i4','Shortlisted'],['s8','i2','Under Review'],['s9','i3','Applied'],['s11','i1','Rejected'],['s12','i2','Applied'],['s4','i3','Applied'],['s6','i6','Applied'],['s7','i5','Rejected']].map((a,i)=>({id:'a'+(i+1),sid:a[0],iid:a[1],status:a[2]}));
return{v:3,users:makeUsers(S),students:S,interns:I,apps:A,companies:{c1:{name:'NovaTech Labs',industry:'SaaS & Analytics',size:'200–500',loc:'Bengaluru, India',web:'novatech.example (fictional)',about:'A fictional demo company used for presentation purposes.'}},
fdp:[['AI in Pedagogy','5 days','2027-01-12','Online'],['Industry-Aligned Curriculum Design','3 days','2027-01-25','Demo Institute'],['Cloud & DevOps for Educators','4 days','2027-02-08','Online'],['Outcome-Based Education Workshop','2 days','2027-02-20','Hybrid']].map((x,i)=>({id:'f'+i,title:x[0],dur:x[1],date:x[2],mode:x[3],reg:i==1})),
train:[['Summer Industry Immersion — Cloud','NovaTech Labs (sample)','4 weeks','Bengaluru'],['Faculty Attachment — Data Engineering','Quantum Leaf AI (sample)','2 weeks','Hyderabad'],['Industrial Visit — Embedded Systems','Helix Devices (sample)','3 days','Chennai']].map((x,i)=>({id:'t'+i,title:x[0],org:x[1],dur:x[2],loc:x[3],applied:false})),
research:[['AI-driven Skill Gap Forecasting','Quantum Leaf AI (sample)','₹6.0L','Open'],['Low-cost IoT for Smart Agriculture','Helix Devices (sample)','₹4.5L','Open'],['Secure Payments Sandbox Study','Orbit Fintech (sample)','₹8.0L','Open']].map((x,i)=>({id:'r'+i,title:x[0],partner:x[1],fund:x[2],status:x[3],joined:false})),
demand:[['North',420],['South',780],['East',260],['West',590],['Remote',350]],rid:0}}
let DB=JSON.parse(localStorage.getItem(LS)||'null')||seed();
if(DB.v!==3){DB=seed();localStorage.setItem(LS,JSON.stringify(DB))}
let ROLE='';let SID='s1';let LASTI={r:0,m:0};
let SESSION=JSON.parse(localStorage.getItem(LS+'_session')||'null');
let fails={n:0,until:0};
const DEMO_PW='Demo@123';
const USER=()=>SESSION&&DB.users.find(u=>u.id==SESSION.uid);
const CID=()=>USER().ref;
const CO=()=>DB.companies[CID()]||{name:'Your Company',industry:'-',size:'-',loc:'-',web:'-',about:''};

const save=()=>localStorage.setItem(LS,JSON.stringify(DB));
const $=s=>document.querySelector(s);const stu=id=>DB.students.find(s=>s.id==id);const job=id=>DB.interns.find(i=>i.id==id);

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function toast(m){if(/✓|→/.test(m)){playClick('up');haptic('up')}const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2400)}

function modal(h){const m=document.createElement('div');m.className='modal';m.innerHTML='<div>'+h+'<div style="text-align:right;margin-top:16px"><button class="btn sec" onclick="this.closest(\'.modal\').remove()">Close</button></div></div>';m.onclick=e=>{if(e.target==m)m.remove()};document.body.append(m)}

const closeM=()=>document.querySelectorAll('.modal').forEach(m=>m.remove());
// logic

function match(s,j){const k=Object.keys(j.req);return Math.round(k.reduce((a,x)=>a+Math.min((s.skills[x]||0)/j.req[x],1),0)/k.length*100)}

function missing(s,j){return Object.keys(j.req).filter(x=>(s.skills[x]||0)<j.req[x])}

const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;

function readiness(s){const v=Object.values(s.skills);const sk=avg(v);const pf=Math.min(100,s.projects.length*25+s.certs.length*20);return Math.round(sk*.6+s.cgpa*10*.2+pf*.2)}

function gaps(s){const b=BENCH[s.goal];return Object.keys(b).map(k=>({k,cur:s.skills[k]||0,t:b[k],gap:Math.max(0,b[k]-(s.skills[k]||0))})).sort((a,b)=>b.gap-a.gap)}

const stTag=s=>'<span class="tag '+({Applied:'',  'Under Review':'warn',Shortlisted:'ok',Rejected:'bad'}[s]||'gray')+'">'+s+'</span>';
// charts

function bars(d,max,h=190){max=max||Math.max(...d.map(x=>x.v))*1.15;const w=420,bw=w/d.length;return `<svg viewBox="0 0 ${w} ${h+30}" width="100%"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#0EA5E9"/></linearGradient></defs>${[0,.5,1].map(f=>`<line x1="0" x2="${w}" y1="${h-f*h}" y2="${h-f*h}" stroke="#E2E8F0"/>`).join('')}${d.map((x,i)=>{const bh=x.v/max*h;return `<rect x="${i*bw+bw*.2}" y="${h-bh}" width="${bw*.6}" height="${bh}" rx="6" fill="url(#bg)"><animate attributeName="height" from="0" to="${bh}" dur=".8s"/><animate attributeName="y" from="${h}" to="${h-bh}" dur=".8s"/></rect><text x="${i*bw+bw/2}" y="${h-bh-5}" text-anchor="middle" font-size="11" fill="#0F172A" font-weight="700">${x.v}</text><text x="${i*bw+bw/2}" y="${h+16}" text-anchor="middle" font-size="10.5" fill="#64748B">${x.l}</text>`}).join('')}</svg>`}

function lines(labels,series,h=190){const w=420,all=series.flatMap(s=>s.v),mx=Math.max(...all)*1.1,mn=Math.min(...all)*.8,col=['#2563EB','#0EA5E9','#0F172A','#64748B','#60A5FA','#1E40AF','#94A3B8'];const X=i=>30+i*(w-50)/(labels.length-1),Y=v=>h-(v-mn)/(mx-mn)*h+10;
return `<svg viewBox="0 0 ${w} ${h+40}" width="100%">${[0,.5,1].map(f=>`<line x1="30" x2="${w}" y1="${Y(mn+f*(mx-mn))}" y2="${Y(mn+f*(mx-mn))}" stroke="#E2E8F0"/><text x="0" y="${Y(mn+f*(mx-mn))+4}" font-size="10" fill="#64748B">${Math.round(mn+f*(mx-mn))}</text>`).join('')}${series.map((s,k)=>`<polyline fill="none" stroke="${col[k]}" stroke-width="3" stroke-linecap="round" points="${s.v.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>${s.v.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="${col[k]}"/>`).join('')}<text x="${w-4}" y="${h+36}" text-anchor="end" font-size="11" fill="${col[k]}" dy="${-k*0}"></text>`).join('')}${labels.map((l,i)=>`<text x="${X(i)}" y="${h+28}" text-anchor="middle" font-size="10.5" fill="#64748B">${l}</text>`).join('')}</svg><div style="font-size:12px">${series.map((s,k)=>`<span style="color:${col[k]};font-weight:700;margin-right:12px">● ${s.n}</span>`).join('')}</div>`}

function donut(parts){const col=['#2563EB','#0EA5E9','#0F172A','#64748B','#60A5FA','#94A3B8'],t=parts.reduce((a,p)=>a+p.v,0)||1;let off=0;const r=52,C=2*Math.PI*r;
return `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 140 140" width="150"><g transform="rotate(-90 70 70)">${parts.map((p,i)=>{const L=p.v/t*C,e=`<circle cx="70" cy="70" r="${r}" fill="none" stroke="${col[i]}" stroke-width="20" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-off}"/>`;off+=L;return e}).join('')}</g><text x="70" y="76" text-anchor="middle" font-size="20" font-weight="800" fill="#0F172A">${t}</text></svg><div style="font-size:13px">${parts.map((p,i)=>`<div><span style="color:${col[i]}">●</span> ${p.l}: <b>${p.v}</b></div>`).join('')}</div></div>`}

function ring(p){const r=58,C=2*Math.PI*r;return `<div class="ring"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#E6EBF2" stroke-width="12"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="#2563EB" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*p/100} ${C}" transform="rotate(-90 70 70)"><animate attributeName="stroke-dasharray" from="0 ${C}" to="${C*p/100} ${C}" dur="1s"/></circle></svg><b>${p}%</b></div>`}

const skb=(k,v)=>`<div style="margin:9px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${k}</span><b>${v}%</b></div><div class="bar"><i style="width:${v}%"></i></div></div>`;

const kpi=(i,v,l)=>`<div class="card kpi"><div class="ic">${ico(i)}</div><div><b>${v}</b><span>${l}</span></div></div>`;
// nav config

const NAV={student:[['dash','','Dashboard'],['profile','','Profile & Skills'],['assess','','Skill Assessment'],['gap','','Gap Analysis'],['portfolio','','Portfolio'],['market','','Internships'],['track','','My Applications'],['account','','Account & Privacy']],
recruiter:[['dash','','Dashboard'],['company','','Company Profile'],['listings','','Manage Listings'],['search','','Find Students'],['apps','','Applications'],['account','','Account & Privacy']],
faculty:[['dash','','Dashboard'],['monitor','','Skill Monitoring'],['fdp','','FDP Programs'],['train','','Industrial Training'],['research','','Joint Research'],['reports','','Progress Reports'],['account','','Account & Privacy']],
admin:[['dash','','Overview'],['analytics','','Cohort Analytics'],['demand','','Regional Demand'],['data','','Data & Settings'],['account','','Account & Privacy']]};

const TITLE={student:'Student Portal',recruiter:'Recruiter Portal',faculty:'Faculty Portal',admin:'Institutional Admin'};

const WHO={student:()=>[stu(SID).name,stu(SID).branch+' · Year '+stu(SID).year],recruiter:()=>[USER().name,'Recruiter · '+CO().name],faculty:()=>[USER().name,'Faculty · Demo Institute'],admin:()=>[USER().name,'Training & Placement Cell']};
let PAGE='dash';

function go(role,page){if(!USER()||USER().role!==role){location.hash='#/login/'+role;return}PAGE=page||'dash';location.hash='#/'+role+'/'+PAGE}

function doRoute0(){const h=location.hash.split('/');
if((h[1]=='login'||h[1]=='signup')&&NAV[h[2]]){ROLE=h[2];renderAuth(h[1],h[2])}
else if(h[1]&&NAV[h[1]]){if(!USER()||USER().role!==h[1]){location.hash='#/login/'+h[1];return}ROLE=h[1];PAGE=h[2]||'dash';if(ROLE=='student')SID=USER().ref;renderApp()}
else{ROLE='';renderLanding()}window.scrollTo(0,0)}
function doRoute(){doRoute0();try{renderDock()}catch(e){}}
const PNAME={student:'Student',recruiter:'Recruiter',faculty:'Faculty',admin:'Admin'};
let CURP=null;
const portalOf=h=>((h[1]=='login'||h[1]=='signup')&&NAV[h[2]])?h[2]:(NAV[h[1]]?h[1]:'');
function showLoader(p,cb){const o=document.createElement('div');o.className='ldr';
o.innerHTML=`<div class="ldr-box"><div class="ldr-wrap"><span class="orbit"><s></s></span><div class="ldr-orb"><i class="l1"></i><i class="l2"></i><u></u></div></div><b>Opening ${PNAME[p]} portal</b><span>Preparing your workspace…</span><div class="ldr-bar"><i></i></div></div>`;
document.body.append(o);setTimeout(()=>{cb();o.style.opacity=0;setTimeout(()=>o.remove(),380)},800)}
let LASTPG=null;
function sheen(dir){const s=document.createElement('div');s.className='pgsheen'+(dir<0?' rev':'');document.body.append(s);setTimeout(()=>s.remove(),950)}
function route(){const hs=location.hash.split('/'),p=portalOf(hs),el=document.documentElement;
if(CURP!==null&&p&&p!==CURP&&!document.querySelector('.ldr')){CURP=p;LASTPG=null;showLoader(p,doRoute);return}
const role=hs[1],pg=hs[2]||'dash',isApp=!!(NAV[role]&&role===CURP&&LASTPG!==null&&pg!==LASTPG);
let dir=0,rm=false;try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
if(isApp){const ids=NAV[role].map(n=>n[0]);dir=ids.indexOf(pg)>=ids.indexOf(LASTPG)?1:-1}
CURP=p;LASTPG=NAV[role]?pg:null;
if(el&&el.style)el.style.setProperty('--dir',rm?0:dir);
if(isApp&&!rm){sheen(dir);
if(document.startViewTransition){el.classList.add('vt-page');const t=document.startViewTransition(()=>doRoute());const done=()=>el.classList.remove('vt-page');t.finished.then(done,done)}
else doRoute()}
else doRoute()}
window.onhashchange=route;

function renderLanding(){$('#root').innerHTML=`<div class="land"><div class="nav"><div class="logo">${LOGO}SKILLO</div><div class="links"><a href="#features" onclick="document.getElementById('features').scrollIntoView({behavior:'smooth'});return false">Features</a>${['student','recruiter','faculty','admin'].map(r=>`<a onclick="go('${r}')">${r[0].toUpperCase()+r.slice(1)}</a>`).join('')}${soundBtn('ghost')}${themeBtn('ghost')}<span class="demo">DEMO MODE</span></div></div>
<div class="hero"><div><span class="pill">CH-06 · Academia–Industry Collaboration Portal</span> <span class="pill"> Learn ·  Apply ·  Grow</span><h1>Bridge Your Skills. <span>Build Your Future.</span></h1><p>One platform connecting students, faculty, colleges and employers — with AI-assisted skill mapping, smart internship matching and placement analytics.</p><button class="btn pill-btn" onclick="go('student')">Launch Student Demo ${ico('arrow')}</button> <button class="btn ghost pill-btn" onclick="go('admin')">View Admin Analytics</button><div style="margin-top:22px">${BRANCHES.map(b=>`<span class="pill" style="margin:3px">${b}</span>`).join('')}</div></div>
<div class="mock"><b>Live match preview</b>${DB.interns.slice(0,3).map(j=>{const m=match(stu('s1'),j);return `<div class="row"><span>${j.title}<br><small style="color:#94A3B8">${j.company}</small></span><b style="color:#0EA5E9">${m}% match</b></div>`}).join('')}<div class="row"><span>Career readiness</span><b style="color:#0EA5E9">${readiness(stu('s1'))}%</b></div></div></div>
<div class="roles">${[['student','profile','Student','Assess skills, close gaps, apply to internships.'],['recruiter','company','Recruiter','Post roles, find matched talent, shortlist.'],['faculty','fdp','Faculty','Monitor progress, FDPs, research projects.'],['admin','analytics','Institution Admin','Placement stats and demand insights.']].map(r=>`<div class="rcard" onclick="go('${r[0]}')"><div class="ic">${ico(r[1])}</div><h3>${r[2]} Portal</h3><p>${r[3]}</p><span class="go">Enter portal ${ico('arrow')}</span></div>`).join('')}</div>
<div class="stats"><div><b>${DB.students.length}</b><span>Sample students</span></div><div><b>${new Set(DB.interns.map(i=>i.cid)).size}</b><span>Sample companies</span></div><div><b>${DB.interns.length}</b><span>Sample internships</span></div><div><b>${DB.apps.length}</b><span>Sample applications</span></div></div></div>
<div class="feat" id="features"><h2>Everything academia and industry need</h2><div class="fg">${[['assess','AI-assisted skill mapping','Rule-based assessments, scores and gap analysis against role benchmarks.'],['gap','Transparent matching','Match % compares student skill levels with each internship\'s required levels.'],['track','Live application tracking','Shortlist or reject and watch status update across portals.'],['fdp','Faculty collaboration','FDPs, industrial training and joint research in one place.'],['analytics','Placement analytics','Cohort growth, readiness and regional employer demand.'],['account','Offline demo','Runs entirely in your browser with local storage. No API keys.']].map(f=>`<div><span class="fi">${ico(f[0])}</span><b>${f[1]}</b><p>${f[2]}</p></div>`).join('')}</div></div>
<footer>SKILLO — hackathon prototype. DEMO MODE: all students, companies and internships are fictional sample data and are not verified real opportunities.</footer>`}

function renderApp(){const w=WHO[ROLE]();$('#root').innerHTML=`<div class="app"><aside class="side" id="side"><div class="logo" onclick="location.hash=''">${LOGO}SKILLO</div><div class="who"><span style="color:#0EA5E9;font-weight:700;font-size:11px">${TITLE[ROLE].toUpperCase()}</span><b>${esc(w[0])}</b>${esc(w[1])}</div>${NAV[ROLE].map(n=>`<a class="${n[0]==PAGE?'on':''}" onclick="go('${ROLE}','${n[0]}')"><span>${ico(n[0])}</span>${n[2]}</a>`).join('')}</aside>
<div class="main"><div class="top"><div style="display:flex;gap:10px;align-items:center"><button class="btn sec sm menu" onclick="$('#side').classList.toggle('open')">☰</button><span class="demo">DEMO MODE</span><span style="color:var(--mut);font-size:13px">Sample data only</span></div><div style="display:flex;gap:8px;align-items:center">${soundBtn('sec')}${themeBtn('sec')}<span class="usr"> ${esc(USER().email)}</span><button class="btn sec sm" onclick="logout()">Log out</button></div></div><div class="page" id="page"></div></div></div>`;

const f=V[ROLE+'_'+PAGE];$('#page').innerHTML=f?f():'';document.getElementById('side').onclick=e=>{if(e.target.closest('a'))$('#side').classList.remove('open')}}

const rer=()=>{save();const p=$('#page');const y=window.scrollY;if(p){p.innerHTML=V[ROLE+'_'+PAGE]();window.scrollTo(0,y)}};

const head=(t,s)=>`<h1>${t}</h1><p class="sub">${s}</p>`;
// state for filters
let F={jq:'',jloc:'',jmin:0,sq:'',sskill:'',scgpa:0,sbranch:'',sjob:'',aq:'',jstat:'',mon:'',rep:'s1'};

let _ft;function setF(k,v){F[k]=v;clearTimeout(_ft);_ft=setTimeout(()=>{rer();const el=document.querySelector('[data-f="'+k+'"]');if(el&&el.tagName=='INPUT'&&el.type=='text'){el.focus();el.setSelectionRange(99,99)}},90)}

const inp=(k,ph)=>`<input type="text" data-f="${k}" placeholder="${ph}" value="${esc(F[k])}" oninput="setF('${k}',this.value)">`;

const V={};
// ---------- STUDENT

V.student_dash=()=>{const s=stu(SID),r=readiness(s),my=DB.apps.filter(a=>a.sid==SID),top=DB.interns.filter(j=>j.open).map(j=>({j,m:match(s,j)})).sort((a,b)=>b.m-a.m).slice(0,3),g=gaps(s).filter(x=>x.gap>0).slice(0,3);
return head('Welcome back, '+esc(s.name.split(' ')[0])+' ','Your career readiness at a glance.')+`<div class="grid g4">${kpi('gap',r+'%','Career readiness')}${kpi('assess',s.assessed?'Done':'Pending','Skill assessment')}${kpi('track',my.length,'Applications')}${kpi('star',my.filter(a=>a.status=='Shortlisted').length,'Shortlisted')}</div>
<div class="grid g3" style="margin-top:16px"><div class="card"><h3>Career readiness</h3>${ring(r)}<p class="sub" style="text-align:center;margin:8px 0 0">Goal: ${s.goal}</p></div><div class="card"><h3>Readiness trend (6 mo)</h3>${lines(['Jul','Aug','Sep','Oct','Nov','Dec'],[{n:'You',v:s.hist}])}</div><div class="card"><h3>Top skill gaps</h3>${g.length?g.map(x=>skb(x.k+' (target '+x.t+')',x.cur)).join(''):'<p>No gaps — great work!</p>'}<button class="btn sm" onclick="go('student','gap')">Learning plan →</button></div></div>
<div class="card" style="margin-top:16px"><h3>Best internship matches</h3><div class="grid g3">${top.map(x=>`<div class="card jc"><div class="hd"><b>${x.j.title}</b><span class="match">${x.m}%</span></div><small>${x.j.company} · ${x.j.loc}</small><div class="bar"><i style="width:${x.m}%"></i></div><button class="btn sm" onclick="applyJob('${x.j.id}')">Apply</button></div>`).join('')}</div></div>`}

V.student_profile=()=>{const s=stu(SID);return head('Profile & Skills','Academic details and technical / soft skill profiles.')+`<div class="grid g2"><div class="card"><h3>Academic details</h3><label>Full name</label><input id="pn" value="${esc(s.name)}"><label>Email</label><input id="pe" readonly title="Your login email" value="${esc(s.email)}"><label>College</label><input id="pc" value="${esc(s.college)}"><div class="fl"><div><label>Branch</label><select id="pb">${BRANCHES.map(b=>`<option ${b==s.branch?'selected':''}>${b}</option>`).join('')}</select></div><div><label>Year</label><input id="py" type="number" min="1" max="4" value="${s.year}"></div><div><label>CGPA</label><input id="pg" type="number" step="0.1" max="10" value="${s.cgpa}"></div></div><label>Career goal</label><select id="pgoal">${Object.keys(BENCH).map(b=>`<option ${b==s.goal?'selected':''}>${b}</option>`).join('')}</select><br><br><button class="btn" onclick="saveProfile()">Save profile</button></div>
<div class="card"><h3>Technical skills <small style="color:var(--mut)">(self-rating)</small></h3>${TECH.map(k=>skSlider(s,k)).join('')}<h3 style="margin-top:16px">Soft skills</h3>${SOFT.map(k=>skSlider(s,k)).join('')}</div></div>`}

const skSlider=(s,k)=>`<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${k}</span><b id="sv_${k.replace(/\W/g,'')}">${s.skills[k]||0}%</b></div><input type="range" min="0" max="100" value="${s.skills[k]||0}" oninput="document.getElementById('sv_${k.replace(/\W/g,'')}').textContent=this.value+'%'" onchange="setSkill('${k}',+this.value)"></div>`;

function setSkill(k,v){stu(SID).skills[k]=v;save();toast(k+' updated to '+v+'%')}

function saveProfile(){const s=stu(SID);s.name=$('#pn').value||s.name;s.email=$('#pe').value;s.college=$('#pc').value;s.branch=$('#pb').value;s.year=+$('#py').value;s.cgpa=Math.min(10,+$('#pg').value||s.cgpa);s.goal=$('#pgoal').value;save();toast('Profile saved');renderApp()}

const QS=[['Python','What is the output of len([1,2,[3,4]]) in Python?',['2','3','4','Error'],1],['Python','Which keyword defines a function in Python?',['func','define','def','fn'],2],
['JavaScript','Which method adds an element to the end of an array?',['push()','pop()','shift()','concat()'],0],['JavaScript','What does "===" check?',['Value only','Type only','Value and type','Reference only'],2],
['SQL','Which clause filters grouped results?',['WHERE','HAVING','ORDER BY','LIMIT'],1],['SQL','Which JOIN returns only matching rows from both tables?',['LEFT JOIN','FULL JOIN','INNER JOIN','CROSS JOIN'],2],
['Data Structures','Which structure follows LIFO order?',['Queue','Stack','Heap','Graph'],1],['Data Structures','Average time complexity of binary search?',['O(n)','O(n²)','O(log n)','O(1)'],2],
['Communication','A stakeholder disagrees with your approach. Best first step?',['Ignore it','Listen, clarify concerns, then respond with data','Escalate immediately','Agree to avoid conflict'],1],['Communication','Best way to present a technical update to non-technical managers?',['Use jargon','Share raw logs','Lead with outcomes and simple visuals','Send a long email'],2]];
let AS={i:0,a:[],done:false};

V.student_assess=()=>{const s=stu(SID);if(AS.done)return assessResult();const q=QS[AS.i];return head('Skill Assessment','10 interactive questions · scores update your skill profile.')+`<div class="card" style="max-width:720px"><div style="display:flex;justify-content:space-between"><span class="tag">${q[0]}</span><b>Question ${AS.i+1} / 10</b></div><div class="step">${QS.map((_,i)=>`<span class="${i<=AS.i?'d':''}"></span>`).join('')}</div><h3 style="font-size:18px;margin:14px 0">${q[1]}</h3>${q[2].map((o,i)=>`<label class="opt ${AS.a[AS.i]===i?'sel':''}" style="font-size:15px;color:var(--tx);margin:8px 0;font-weight:inherit"><input type="radio" style="width:auto;margin-right:8px" name="q" ${AS.a[AS.i]===i?'checked':''} onclick="AS.a[AS.i]=${i};rer()">${esc(o)}</label>`).join('')}<div style="display:flex;justify-content:space-between;margin-top:14px"><button class="btn sec" ${AS.i?'':'disabled'} onclick="AS.i--;rer()">← Back</button>${AS.i<9?`<button class="btn" ${AS.a[AS.i]==null?'disabled':''} onclick="AS.i++;rer()">Next →</button>`:`<button class="btn grn" ${AS.a.filter(x=>x!=null).length<10?'disabled':''} onclick="finishAssess()">Submit & score</button>`}</div></div>`}

function finishAssess(){const s=stu(SID),res={};QS.forEach((q,i)=>{res[q[0]]=(res[q[0]]||0)+(AS.a[i]===q[3]?50:0)});AS.res=res;AS.total=QS.filter((q,i)=>AS.a[i]===q[3]).length;Object.keys(res).forEach(k=>{s.skills[k]=s.skills[k]!=null?Math.round((s.skills[k]+res[k])/2):res[k]});s.assessed=true;s.hist[5]=readiness(s);AS.done=true;save();rer()}

function assessResult(){const s=stu(SID);return head('Assessment Results','Your scores were blended into your skill profile.')+`<div class="grid g2"><div class="card"><h3>Overall score</h3>${ring(AS.total*10)}<p class="sub" style="text-align:center">${AS.total} / 10 correct</p></div><div class="card"><h3>Score by skill</h3>${Object.keys(AS.res).map(k=>skb(k,AS.res[k])).join('')}</div></div><div style="margin-top:16px;display:flex;gap:10px"><button class="btn" onclick="go('student','gap')">View gap analysis</button><button class="btn sec" onclick="AS={i:0,a:[],done:false};rer()">Retake</button></div>`}

const RES={Python:['Python for Everybody (self-paced track)','Daily 30-min LeetCode-style practice'],JavaScript:['Modern JS fundamentals + 3 mini-projects','Build a REST-connected to-do app'],React:['Build a dashboard in React with hooks','Contribute a component to an open-source UI kit'],SQL:['Practice joins & window functions on sample datasets','Design a normalized schema for a project'],'Data Structures':['Revise arrays, trees, graphs; solve 50 problems','Mock coding interviews with peers'],'Machine Learning':['Train 3 models on public datasets','Kaggle beginner competition'],Cloud:['Cloud fundamentals certification path','Deploy a project on a free-tier cloud'],Java:['Core Java + collections practice','Build a Spring-style REST service'],Communication:['Present a project demo to your peers','Join a debate / toastmasters-style club'],Teamwork:['Take a role in a hackathon team','Pair-program weekly'],'Problem Solving':['Solve 2 puzzles/problems a day','Break a project into milestones'],Leadership:['Lead a student club project','Mentor a junior student']};

V.student_gap=()=>{const s=stu(SID),r=readiness(s),g=gaps(s),all=Object.entries(s.skills).sort((a,b)=>b[1]-a[1]);
return head('Skill-Gap Analysis','Compared with the benchmark for: '+s.goal)+`<div class="grid g3"><div class="card"><h3>Career readiness</h3>${ring(r)}<p style="font-size:12px;color:var(--mut);text-align:center">60% skills · 20% CGPA · 20% portfolio</p></div><div class="card" style="grid-column:span 2"><h3>Current vs target</h3>${g.map(x=>`<div style="margin:9px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${x.k}</span><span><b>${x.cur}%</b> / ${x.t}% ${x.gap?`<span class="tag bad">gap ${x.gap}</span>`:'<span class="tag ok">met</span>'}</span></div><div class="bar" style="position:relative"><i style="width:${x.cur}%"></i><u style="position:absolute;left:${x.t}%;top:-3px;height:14px;border-left:2px solid var(--navy)"></u></div></div>`).join('')}</div></div>
<div class="grid g2" style="margin-top:16px"><div class="card"><h3>All skill scores</h3>${bars(all.map(x=>({l:x[0].split(' ')[0],v:x[1]})),100)}</div><div class="card"><h3> AI-assisted learning plan</h3><p class="sub" style="font-size:13px">Generated by rule-based logic from your largest gaps (demo — no external AI).</p>${g.filter(x=>x.gap>0).slice(0,4).map((x,i)=>`<div style="margin-bottom:12px"><b>${i+1}. ${x.k}</b> <span class="tag warn">~${Math.ceil(x.gap/5)} weeks</span><ul style="padding-left:20px;font-size:13px;color:var(--mut)">${RES[x.k].map(t=>`<li>${t}</li>`).join('')}</ul></div>`).join('')||'<p>You meet every benchmark. Try advanced projects!</p>'}</div></div>`}

V.student_portfolio=()=>{const s=stu(SID);return head('Digital Portfolio','Showcase projects and certificates to recruiters.')+`<div class="grid g2"><div class="card"><h3>Projects (${s.projects.length})</h3>${s.projects.map((p,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;gap:8px"><div><b>${esc(p.t)}</b><br><small style="color:var(--mut)">${esc(p.d)}</small></div><button class="btn sec sm" onclick="delItem('projects',${i})">Remove</button></div>`).join('')}<label>Title</label><input id="pjt"><label>Description</label><textarea id="pjd" rows="2"></textarea><br><br><button class="btn" onclick="addProject()">+ Add project</button></div>
<div class="card"><h3>Certificates (${s.certs.length})</h3>${s.certs.map((p,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;gap:8px"><div><b> ${esc(p.t)}</b><br><small style="color:var(--mut)">${esc(p.by)}</small></div><button class="btn sec sm" onclick="delItem('certs',${i})">Remove</button></div>`).join('')}<label>Certificate</label><input id="ct"><label>Issuer</label><input id="cb"><br><br><button class="btn" onclick="addCert()">+ Add certificate</button></div></div>`}

function addProject(){if(!$('#pjt').value)return toast('Enter a title');stu(SID).projects.push({t:$('#pjt').value,d:$('#pjd').value||'—'});save();toast('Project added');rer()}

function addCert(){if(!$('#ct').value)return toast('Enter a name');stu(SID).certs.push({t:$('#ct').value,by:$('#cb').value||'—'});save();toast('Certificate added');rer()}

function delItem(k,i){stu(SID)[k].splice(i,1);save();rer()}

V.student_market=()=>{const s=stu(SID);let L=DB.interns.filter(j=>j.open&&(j.title+j.company+Object.keys(j.req).join()).toLowerCase().includes(F.jq.toLowerCase())&&(!F.jloc||j.region==F.jloc)).map(j=>({j,m:match(s,j)})).filter(x=>x.m>=F.jmin).sort((a,b)=>b.m-a.m);
return head('Internship Marketplace','Sorted by your matching percentage.')+`<div class="note"> DEMO MODE: companies and internships below are fictional samples, not verified real opportunities.</div><div class="fl">${inp('jq','Search title, company, skill…')}<select onchange="setF('jloc',this.value)"><option value="">All regions</option>${['North','South','East','West','Remote'].map(r=>`<option ${F.jloc==r?'selected':''}>${r}</option>`).join('')}</select><select onchange="setF('jmin',+this.value)">${[[0,'Any match'],[50,'50%+'],[70,'70%+'],[85,'85%+']].map(o=>`<option value="${o[0]}" ${F.jmin==o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>
<div class="grid g3">${L.map(x=>{const j=x.j,ap=DB.apps.find(a=>a.sid==SID&&a.iid==j.id),ms=missing(s,j);return `<div class="card jc"><div class="hd"><div><b>${j.title}</b><br><small>${j.company} · ${j.loc}</small></div><span class="match" style="font-size:20px">${x.m}%</span></div><div class="bar"><i style="width:${x.m}%"></i></div><div>${Object.entries(j.req).map(([k,v])=>`<span class="tag ${(s.skills[k]||0)>=v?'ok':'bad'}">${k} ${v}</span>`).join('')}</div><small style="color:var(--mut)">₹${j.stipend.toLocaleString()}/mo · ${ms.length?'Gaps: '+ms.join(', '):'You meet all requirements'}</small><div>${ap?stTag(ap.status):`<button class="btn sm" onclick="applyJob('${j.id}')">Apply now</button>`} <button class="btn sec sm" onclick="jobInfo('${j.id}')">Details</button></div></div>`}).join('')||'<div class="card">No internships match your filters.</div>'}</div>`}

function jobInfo(id){const j=job(id),s=stu(SID);modal(`<h2>${j.title}</h2><p>${j.company} · ${j.loc} · ₹${j.stipend.toLocaleString()}/mo</p><p style="margin:10px 0">${j.desc}</p><p class="note">Sample listing — not a verified opportunity.</p><b>Your match: ${match(s,j)}%</b>${Object.entries(j.req).map(([k,v])=>skb(k+' (need '+v+')',s.skills[k]||0)).join('')}`)}

function applyJob(id){if(DB.apps.find(a=>a.sid==SID&&a.iid==id))return toast('Already applied');DB.apps.push({id:'a'+Date.now(),sid:SID,iid:id,status:'Applied'});save();toast('Application submitted ✓');if(ROLE=='student'&&PAGE=='dash')go('student','track');else rer()}

V.student_track=()=>{const my=DB.apps.filter(a=>a.sid==SID);const st=['Applied','Under Review','Shortlisted','Rejected'];return head('My Applications','Track every application in real time.')+`<div class="grid g4">${st.map(x=>kpi('dot',my.filter(a=>a.status==x).length,x)).join('')}</div><div class="card tw" style="margin-top:16px"><table><tr><th>Role</th><th>Company</th><th>Match</th><th>Status</th><th></th></tr>${my.map(a=>{const j=job(a.iid);return `<tr><td><b>${j.title}</b></td><td>${j.company}</td><td class="match">${match(stu(SID),j)}%</td><td>${stTag(a.status)}</td><td>${a.status=='Applied'||a.status=='Under Review'?`<button class="btn sec sm" onclick="withdraw('${a.id}')">Withdraw</button>`:''}</td></tr>`}).join('')||'<tr><td colspan=5>No applications yet. Visit the marketplace.</td></tr>'}</table></div>`}

function withdraw(id){DB.apps=DB.apps.filter(a=>a.id!=id);save();toast('Application withdrawn');rer()}
// ---------- RECRUITER

const myJobs=()=>DB.interns.filter(j=>j.cid==CID()),myApps=()=>DB.apps.filter(a=>job(a.iid).cid==CID());

V.recruiter_dash=()=>{const A=myApps();return head('Recruiter Dashboard',CO().name+' · hiring overview')+`<div class="grid g4">${kpi('track',myJobs().filter(j=>j.open).length,'Open listings')}${kpi('inbox',A.length,'Applications')}${kpi('star',A.filter(a=>a.status=='Shortlisted').length,'Shortlisted')}${kpi('users',DB.students.length,'Searchable students')}</div><div class="grid g2" style="margin-top:16px"><div class="card"><h3>Applications by status</h3>${donut(['Applied','Under Review','Shortlisted','Rejected'].map(s=>({l:s,v:A.filter(a=>a.status==s).length})))}</div><div class="card"><h3>Applications per listing</h3>${bars(myJobs().map(j=>({l:j.title.split(' ')[0],v:A.filter(a=>a.iid==j.id).length})),null)}</div></div>`}

V.recruiter_company=()=>{const c=CO();return head('Company Profile','Visible to students (demo).')+`<div class="card" style="max-width:640px"><div class="note">Fictional demo company — not verified.</div>${[['cn','Company name',c.name],['ci','Industry',c.industry],['cs','Size',c.size],['cl','Location',c.loc],['cw','Website',c.web]].map(f=>`<label>${f[1]}</label><input id="${f[0]}" value="${esc(f[2])}">`).join('')}<label>About</label><textarea id="ca" rows="3">${esc(c.about)}</textarea><br><br><button class="btn" onclick="saveCo()">Save profile</button></div>`}

function saveCo(){Object.assign(CO(),{name:$('#cn').value,industry:$('#ci').value,size:$('#cs').value,loc:$('#cl').value,web:$('#cw').value,about:$('#ca').value});DB.interns.filter(j=>j.cid==CID()).forEach(j=>j.company=CO().name);save();toast('Company profile saved')}

V.recruiter_listings=()=>head('Manage Listings','Create, close or delete internship openings.')+`<div class="grid g2"><div class="card"><h3>New internship</h3><label>Title</label><input id="nt"><div class="fl"><div><label>Location</label><input id="nl" value="Bengaluru"></div><div><label>Region</label><select id="nr">${['North','South','East','West','Remote'].map(r=>`<option>${r}</option>`).join('')}</select></div></div><label>Stipend (₹/month)</label><input id="ns" type="number" value="15000"><label>Required skills (select, min level)</label><div class="fl" style="margin:0">${[1,2,3].map(i=>`<div style="display:flex;gap:4px"><select id="nk${i}"><option value="">—</option>${[...TECH,...SOFT].map(k=>`<option>${k}</option>`).join('')}</select><input id="nv${i}" type="number" value="60" style="width:70px"></div>`).join('')}</div><label>Description</label><textarea id="nd" rows="2"></textarea><br><br><button class="btn" onclick="addJob()">Publish listing</button></div>
<div class="card tw"><h3>Your listings</h3><table><tr><th>Role</th><th>Apps</th><th>Status</th><th></th></tr>${myJobs().map(j=>`<tr><td><b>${j.title}</b><br><small>${Object.keys(j.req).join(', ')}</small></td><td>${DB.apps.filter(a=>a.iid==j.id).length}</td><td>${j.open?'<span class="tag ok">Open</span>':'<span class="tag gray">Closed</span>'}</td><td><button class="btn sec sm" onclick="toggleJob('${j.id}')">${j.open?'Close':'Reopen'}</button> <button class="btn red sm" onclick="delJob('${j.id}')">Delete</button></td></tr>`).join('')}</table></div></div>`;

function addJob(){const req={};[1,2,3].forEach(i=>{const k=$('#nk'+i).value;if(k)req[k]=+$('#nv'+i).value});if(!$('#nt').value||!Object.keys(req).length)return toast('Add a title and at least one skill');DB.interns.push({id:'i'+Date.now(),title:$('#nt').value,company:CO().name,cid:CID(),loc:$('#nl').value,region:$('#nr').value,stipend:+$('#ns').value,req,desc:$('#nd').value||'—',open:true,posted:new Date().toISOString().slice(0,10)});save();toast('Listing published');rer()}

function toggleJob(id){const j=job(id);j.open=!j.open;save();rer()}

function delJob(id){if(!confirm('Delete this listing and its applications?'))return;DB.interns=DB.interns.filter(j=>j.id!=id);DB.apps=DB.apps.filter(a=>a.iid!=id);save();rer()}

V.recruiter_search=()=>{const jb=F.sjob||(myJobs()[0]||{}).id,j=job(jb);let L=DB.students.filter(s=>s.visible!==false&&(s.name+s.branch).toLowerCase().includes(F.sq.toLowerCase())&&(!F.sskill||(s.skills[F.sskill]||0)>=50)&&s.cgpa>=F.scgpa&&(!F.sbranch||s.branch==F.sbranch)).map(s=>({s,m:j?match(s,j):0})).sort((a,b)=>b.m-a.m);
return head('Find Students','Filter by skills and academics; match is computed against the selected listing.')+`<div class="fl">${inp('sq','Search name / branch')}<select onchange="setF('sskill',this.value)"><option value="">Any skill (≥50)</option>${[...TECH,...SOFT].map(k=>`<option ${F.sskill==k?'selected':''}>${k}</option>`).join('')}</select><select onchange="setF('scgpa',+this.value)">${[0,7,8,9].map(v=>`<option value="${v}" ${F.scgpa==v?'selected':''}>${v?'CGPA ≥ '+v:'Any CGPA'}</option>`).join('')}</select><select onchange="setF('sbranch',this.value)"><option value="">All branches</option>${BRANCHES.map(b=>`<option ${F.sbranch==b?'selected':''}>${b}</option>`).join('')}</select><select onchange="setF('sjob',this.value)">${myJobs().map(x=>`<option value="${x.id}" ${x.id==jb?'selected':''}>Match for: ${x.title}</option>`).join('')}</select></div>
<div class="card tw"><table><tr><th>Student</th><th>Branch</th><th>CGPA</th><th>Top skills</th><th>Match</th><th>Status</th><th>Actions</th></tr>${L.map(({s,m})=>{const a=DB.apps.find(x=>x.sid==s.id&&x.iid==jb);return `<tr><td><b>${s.name}</b></td><td>${s.branch} Y${s.year}</td><td>${s.cgpa}</td><td>${Object.entries(s.skills).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>`<span class="tag">${x[0]}</span>`).join('')}</td><td class="match">${m}%</td><td>${a?stTag(a.status):'<span class="tag gray">Not applied</span>'}</td><td style="white-space:nowrap"><button class="btn sec sm" onclick="viewPf('${s.id}')">Portfolio</button> <button class="btn grn sm" onclick="setStatus('${s.id}','${jb}','Shortlisted')">Shortlist</button> <button class="btn red sm" onclick="setStatus('${s.id}','${jb}','Rejected')">Reject</button></td></tr>`}).join('')||'<tr><td colspan=7>No students match.</td></tr>'}</table></div>`}

function viewPf(id){const s=stu(id);modal(`<h2>${s.name}</h2><p>${s.branch} · Year ${s.year} · CGPA ${s.cgpa} · ${s.college}</p><p style="margin:6px 0">Career readiness: <b>${readiness(s)}%</b></p><h3>Skills</h3>${Object.entries(s.skills).map(([k,v])=>skb(k,v)).join('')}<h3 style="margin-top:12px">Projects</h3>${s.projects.map(p=>`<p><b>${esc(p.t)}</b> — ${esc(p.d)}</p>`).join('')}<h3 style="margin-top:12px">Certificates</h3>${s.certs.map(p=>`<p> ${esc(p.t)} (${esc(p.by)})</p>`).join('')}`)}

function setStatus(sid,iid,st){let a=DB.apps.find(x=>x.sid==sid&&x.iid==iid);if(a)a.status=st;else DB.apps.push({id:'a'+Date.now(),sid,iid,status:st});save();toast(stu(sid).name+' → '+st);rer()}

V.recruiter_apps=()=>{let L=myApps().filter(a=>(!F.jstat||a.status==F.jstat)&&(stu(a.sid).name+job(a.iid).title).toLowerCase().includes(F.aq.toLowerCase()));return head('Application Tracking','Review and update candidate status.')+`<div class="fl">${inp('aq','Search candidate or role')}<select onchange="setF('jstat',this.value)"><option value="">All statuses</option>${['Applied','Under Review','Shortlisted','Rejected'].map(s=>`<option ${F.jstat==s?'selected':''}>${s}</option>`).join('')}</select></div><div class="card tw"><table><tr><th>Candidate</th><th>Role</th><th>Match</th><th>Status</th><th>Actions</th></tr>${L.map(a=>{const s=stu(a.sid),j=job(a.iid);return `<tr><td><b>${s.name}</b></td><td>${j.title}</td><td class="match">${match(s,j)}%</td><td>${stTag(a.status)}</td><td style="white-space:nowrap"><button class="btn sec sm" onclick="viewPf('${s.id}')">View</button> <button class="btn sec sm" onclick="setStatus('${s.id}','${j.id}','Under Review')">Review</button> <button class="btn grn sm" onclick="setStatus('${s.id}','${j.id}','Shortlisted')">Shortlist</button> <button class="btn red sm" onclick="setStatus('${s.id}','${j.id}','Rejected')">Reject</button></td></tr>`}).join('')||'<tr><td colspan=5>No applications.</td></tr>'}</table></div>`}
// ---------- FACULTY

const cohort=()=>DB.students;

V.faculty_dash=()=>{const C=cohort(),rd=C.map(readiness),risk=C.filter(s=>readiness(s)<55);return head('Faculty Dashboard','Student skill development and collaboration at a glance.')+`<div class="grid g4">${kpi('users',C.length,'Students mentored')}${kpi('monitor',Math.round(avg(rd))+'%','Avg readiness')}${kpi('alert',risk.length,'Need support')}${kpi('fdp',DB.fdp.filter(f=>f.reg).length,'FDPs registered')}</div><div class="grid g2" style="margin-top:16px"><div class="card"><h3>Average skill levels</h3>${bars([...TECH.slice(0,6),...SOFT.slice(0,2)].map(k=>({l:k.split(' ')[0],v:Math.round(avg(C.map(s=>s.skills[k]||0)))})),100)}</div><div class="card"><h3>Students needing support</h3>${risk.map(s=>`<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--bd)"><span>${s.name} <small>(${s.branch})</small></span><span class="tag bad">${readiness(s)}%</span></div>`).join('')||'None '}</div></div>`}

V.faculty_monitor=()=>{const L=cohort().filter(s=>(s.name+s.branch).toLowerCase().includes(F.mon.toLowerCase()));return head('Skill Development Monitoring','Track growth and add mentoring notes.')+`<div class="fl">${inp('mon','Search student or branch')}</div><div class="card tw"><table><tr><th>Student</th><th>Branch</th><th>Readiness</th><th>6-mo growth</th><th>Weakest skill</th><th>Note</th></tr>${L.map(s=>{const w=Object.entries(s.skills).sort((a,b)=>a[1]-b[1])[0]||['—',0];return `<tr><td><b>${s.name}</b></td><td>${s.branch}</td><td style="min-width:120px">${readiness(s)}%<div class="bar"><i style="width:${readiness(s)}%"></i></div></td><td><span class="tag ok">+${s.hist[5]-s.hist[0]} pts</span></td><td>${w[0]} (${w[1]}%)</td><td><button class="btn sec sm" onclick="noteM('${s.id}')">${s.notes?'Edit note':'Add note'}</button></td></tr>`}).join('')}</table></div>`}

function noteM(id){const s=stu(id);modal(`<h3>Mentoring note — ${s.name}</h3><textarea id="nm" rows="4">${esc(s.notes)}</textarea><br><br><button class="btn" onclick="s_note('${id}')">Save note</button>`)}

function s_note(id){stu(id).notes=$('#nm').value;closeM();save();toast('Note saved');rer()}

const listPage=(t,sub,arr,key,flag,meta,on,off)=>head(t,sub)+`<div class="note">Sample opportunities (demo) — not verified.</div><div class="grid g2">${arr.map(x=>`<div class="card jc"><div class="hd"><b>${x.title}</b>${x[flag]?'<span class="tag ok">'+on+'</span>':''}</div><div style="color:var(--mut);font-size:13px">${meta(x)}</div><div><button class="btn ${x[flag]?'sec':''} sm" onclick="tog('${key}','${x.id}','${flag}')">${x[flag]?'Withdraw':off}</button></div></div>`).join('')}</div>`;

function tog(k,id,f){const x=DB[k].find(y=>y.id==id);x[f]=!x[f];save();toast(x[f]?'Done ✓':'Withdrawn');rer()}

V.faculty_fdp=()=>listPage('Faculty Development Programs','Upskill with industry-aligned programs.',DB.fdp,'fdp','reg',x=>` ${x.date} ·  ${x.dur} · ${x.mode}`,'Registered','Register');

V.faculty_train=()=>listPage('Industrial Training Opportunities','Faculty attachments and industry immersion.',DB.train,'train','applied',x=>` ${x.org} ·  ${x.dur} ·  ${x.loc}`,'Applied','Apply');

V.faculty_research=()=>listPage('Joint Research Projects','Collaborate with industry partners.',DB.research,'research','joined',x=>` ${x.partner} ·  Grant ${x.fund} · ${x.status}`,'Joined','Express interest');

V.faculty_reports=()=>{const s=stu(F.rep),r=readiness(s),a=DB.apps.filter(x=>x.sid==s.id);return head('Student Progress Reports','Select a student, then print or export.')+`<div class="fl"><select onchange="setF('rep',this.value)">${DB.students.map(x=>`<option value="${x.id}" ${x.id==s.id?'selected':''}>${x.name}</option>`).join('')}</select><button class="btn" style="flex:0" onclick="window.print()"> Print</button><button class="btn sec" style="flex:0" onclick="dlCsv()">CSV (all)</button></div><div class="grid g2"><div class="card"><h3>${s.name} — ${s.branch}, Year ${s.year}</h3><p>CGPA ${s.cgpa} · Readiness <b>${r}%</b> · Goal: ${s.goal}</p>${lines(['Jul','Aug','Sep','Oct','Nov','Dec'],[{n:'Readiness',v:s.hist}])}<p><b>Applications:</b> ${a.map(x=>job(x.iid).title+' ('+x.status+')').join('; ')||'none'}</p><p><b>Faculty note:</b> ${esc(s.notes||'—')}</p></div><div class="card"><h3>Skill profile</h3>${Object.entries(s.skills).map(([k,v])=>skb(k,v)).join('')}</div></div>`}

function dlCsv(){const rows=[['Name','Branch','Year','CGPA','Readiness']].concat(DB.students.map(s=>[s.name,s.branch,s.year,s.cgpa,readiness(s)]));const b=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='progress_report.csv';a.click()}
// ---------- ADMIN

const funnel=()=>['Applied','Under Review','Shortlisted','Rejected'].map(s=>({l:s,v:DB.apps.filter(a=>a.status==s).length}));

V.admin_dash=()=>{const C=DB.students,rd=C.map(readiness),band=[['<50',0,50],['50-60',50,60],['60-70',60,70],['70+',70,101]].map(b=>({l:b[0],v:rd.filter(x=>x>=b[1]&&x<b[2]).length}));
return head('Institution Overview','Placement readiness & collaboration KPIs.')+`<div class="grid g4">${kpi('fdp',C.length,'Registered students')}${kpi('company',new Set(DB.interns.map(i=>i.cid)).size,'Registered companies')}${kpi('market',DB.interns.filter(i=>i.open).length,'Open internships')}${kpi('inbox',DB.apps.length,'Total applications')}</div><div class="grid g3" style="margin-top:16px"><div class="card"><h3>Avg placement readiness</h3>${ring(Math.round(avg(rd)))}</div><div class="card"><h3>Readiness distribution</h3>${bars(band,null)}</div><div class="card"><h3>Application funnel</h3>${donut(funnel())}</div></div><div class="grid g2" style="margin-top:16px"><div class="card"><h3>Placement-ready (≥70%)</h3><b style="font-size:34px">${rd.filter(x=>x>=70).length}</b> of ${C.length} students<div class="bar" style="margin-top:8px"><i style="width:${rd.filter(x=>x>=70).length/C.length*100}%"></i></div></div><div class="card"><h3>Shortlist rate</h3><b style="font-size:34px">${Math.round(DB.apps.filter(a=>a.status=='Shortlisted').length/DB.apps.length*100)}%</b> of applications</div></div>`}

V.admin_analytics=()=>{const br=BRANCHES;const mo=['Jul','Aug','Sep','Oct','Nov','Dec'];return head('Cohort Skill Growth','Average readiness by branch over six months.')+`<div class="grid g2"><div class="card"><h3>Growth by branch</h3>${lines(mo,br.map(b=>({n:b,v:mo.map((_,i)=>Math.round(avg(DB.students.filter(s=>s.branch==b).map(s=>s.hist[i])))) })))}</div><div class="card"><h3>Skill supply (avg student level)</h3>${bars(TECH.map(k=>({l:k.split(' ')[0],v:Math.round(avg(DB.students.map(s=>s.skills[k]||0)))})),100)}</div></div><div class="card tw" style="margin-top:16px"><h3>Branch summary</h3><table><tr><th>Branch</th><th>Students</th><th>Avg CGPA</th><th>Avg readiness</th></tr>${br.map(b=>{const c=DB.students.filter(s=>s.branch==b);return `<tr><td>${b}</td><td>${c.length}</td><td>${avg(c.map(s=>s.cgpa)).toFixed(2)}</td><td>${Math.round(avg(c.map(readiness)))}%</td></tr>`}).join('')}</table></div>`}

V.admin_demand=()=>{const dem={};DB.interns.forEach(j=>Object.keys(j.req).forEach(k=>dem[k]=(dem[k]||0)+1));const top=Object.entries(dem).sort((a,b)=>b[1]-a[1]).slice(0,8);return head('Regional Employer Demand','Sample market-demand insights (illustrative data).')+`<div class="grid g2"><div class="card"><h3>Hiring demand by region (sample)</h3>${bars(DB.demand.map(d=>({l:d[0],v:d[1]})),null)}</div><div class="card"><h3>Most demanded skills (from listings)</h3>${bars(top.map(t=>({l:t[0].split(' ')[0],v:t[1]})),null)}</div></div><div class="card tw" style="margin-top:16px"><h3>Skill gap: demand vs supply</h3><table><tr><th>Skill</th><th>Listings requiring</th><th>Avg student level</th><th>Signal</th></tr>${top.map(t=>{const a=Math.round(avg(DB.students.map(s=>s.skills[t[0]]||0)));return `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${a}%</td><td>${a<55?'<span class="tag bad">Upskill priority</span>':'<span class="tag ok">Healthy</span>'}</td></tr>`}).join('')}</table></div>`}

V.admin_data=()=>head('Data & Settings','Manage the demo dataset.')+`<div class="card" style="max-width:560px"><p>All data lives in your browser's local storage. Nothing is sent anywhere.</p><br><button class="btn red" onclick="if(confirm('Reset all demo data?')){localStorage.removeItem(LS);DB=seed();AS={i:0,a:[],done:false};toast('Demo data reset');renderApp()}">Reset demo data</button> <button class="btn sec" onclick="dlCsv()">Export students CSV</button></div>`;


// ---------- AUTH (demo: client-side only)
const AUTHINFO={student:['profile','Student','Assess your skills, close gaps and apply to internships that fit.','aarav@demo-college.edu',['AI-assisted skill-gap analysis','Transparent internship matching','Live application tracking']],recruiter:['company','Recruiter','Post roles, search talent and shortlist the best matches.','recruiter@novatech.demo',['Match % on every candidate','Skill and academic filters','One-click shortlisting']],faculty:['fdp','Faculty','Monitor student progress and collaborate with industry.','faculty@demo-college.edu',['Cohort skill monitoring','FDPs and industrial training','Joint research listings']],admin:['analytics','Institution Admin','Placement readiness and employer demand at a glance.','admin@demo-college.edu',['Cohort growth analytics','Regional demand insights','Placement readiness statistics']]};
function renderAuth(mode,role){const a=AUTHINFO[role],login=mode=='login',canSign=role!='admin';
$('#root').innerHTML=`<div class="authwrap"><div class="authside"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><div class="gridov"></div>
<div class="logo" onclick="location.hash=''" style="cursor:pointer">${LOGO}SKILLO</div>
<div class="auth-mid"><span class="demo">DEMO MODE</span><h2>${login?'Sign in to the':'Join the'} ${a[1]} portal</h2><p>${a[2]}</p><ul class="feats">${a[4].map((f,i)=>`<li style="--d:${.3+i*.15}s">${ico('check')}${f}</li>`).join('')}</ul><div class="floatcard"><small>Internship match</small><b>92%</b><div class="bar"><i style="width:92%"></i></div></div></div>
<div class="seg s4" style="--i:${Object.keys(AUTHINFO).indexOf(role)};--p:${LASTI.r}"><span class="ind"></span>${Object.keys(AUTHINFO).map(r=>`<a class="${r==role?'on':''}" href="#/${mode}/${r}">${AUTHINFO[r][1]}</a>`).join('')}</div></div>
<div class="authform"><form class="card authcard" onsubmit="${login?`doLogin('${role}')`:`doSignup('${role}')`};return false"><div class="seg s2" style="--i:${login?0:1};--p:${LASTI.m}"><span class="ind"></span><a class="${login?'on':''}" href="#/login/${role}">Sign in</a>${canSign?`<a class="${login?'':'on'}" href="#/signup/${role}">Sign up</a>`:'<a class="dis">Sign up</a>'}</div><h2>${login?'Welcome back':'Create your account'}</h2><p class="sub">${login?'Enter your credentials to continue.':'Set up your private '+a[1]+' account.'}</p><div id="autherr"></div>
${login?'':`<label>Full name</label><div class="ig">${ico('profile')}<input id="au_name" required></div>${role=='recruiter'?'<label>Company name</label><div class="ig">'+ico('company')+'<input id="au_co" required></div>':''}${role=='student'?'<div class="fl"><div><label>Branch</label><select id="au_br">'+BRANCHES.map(b=>'<option>'+b+'</option>').join('')+'</select></div><div><label>Year</label><select id="au_yr"><option>1</option><option>2</option><option>3</option><option>4</option></select></div></div>':''}`}
<label>Email</label><div class="ig">${ico('mail')}<input id="au_email" type="email" required autocomplete="username" placeholder="you@institute.edu"></div>
<label>Password</label><div class="ig pw">${ico('account')}<input id="au_pw" type="password" required minlength="${login?1:6}" autocomplete="${login?'current-password':'new-password'}" placeholder="${login?'Your password':'At least 6 characters'}"><button type="button" class="eye" onclick="togglePw(this)">Show</button></div>
<br><button id="authbtn" data-t="${login?'Sign in':'Create account'}" class="btn big" type="submit">${login?'Sign in':'Create account'}</button>
<p style="text-align:center;margin-top:16px;font-size:14px">${login?(canSign?`New here? <a href="#/signup/${role}">Create an account</a>`:'Admin accounts are created by the institution.'):`Already registered? <a href="#/login/${role}">Sign in</a>`}</p>
${login?`<div class="note glassnote" style="margin-top:14px"><b>Demo credentials</b><br>${a[3]} · ${DEMO_PW}<br><button type="button" class="btn sec sm glassbtn" style="margin-top:8px" onclick="fillDemo('${role}')">Fill demo login</button></div>`:''}
<div class="sec-badge">${ico('shield')} Private to your account · Demo environment</div></form></div></div>`;LASTI.r=Object.keys(AUTHINFO).indexOf(role);LASTI.m=login?0:1}
function togglePw(b){const i=$('#au_pw');i.type=i.type=='password'?'text':'password';b.textContent=i.type=='password'?'Show':'Hide'}
function btnBusy(v){const b=$('#authbtn');if(b){b.disabled=v;b.innerHTML=v?'<span class="spin"></span> Signing in…':b.dataset.t}}
const fillDemo=r=>{$('#au_email').value=AUTHINFO[r][3];$('#au_pw').value=DEMO_PW};
const authErr=m=>{$('#autherr').innerHTML='<div class="note" style="background:rgba(220,38,38,.18);border-color:rgba(252,165,165,.5);color:#FECACA">'+m+'</div>';haptic('err');const c=$('.authcard');if(c){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}};
function startSession(u){SESSION={uid:u.id};localStorage.setItem(LS+'_session',JSON.stringify(SESSION));location.hash='#/'+u.role+'/dash';route()}
function doLogin(role){const now=Date.now();if(now<fails.until)return authErr('Too many attempts. Try again in '+Math.ceil((fails.until-now)/1000)+'s.');
const e=$('#au_email').value.trim().toLowerCase(),p=$('#au_pw').value,u=DB.users.find(x=>x.email.toLowerCase()==e&&x.role==role);
if(!u||u.ph!==pwHash(e,p)){if(++fails.n>=5){fails={n:0,until:now+30000};return authErr('Too many attempts. Locked for 30 seconds.')}return authErr('Incorrect email or password for the '+role+' portal.')}
fails.n=0;btnBusy(true);setTimeout(()=>startSession(u),700)}
function doSignup(role){const e=$('#au_email').value.trim().toLowerCase(),p=$('#au_pw').value,name=$('#au_name').value.trim();
if(p.length<6)return authErr('Password must be at least 6 characters.');if(DB.users.find(u=>u.email.toLowerCase()==e))return authErr('An account with this email already exists.');
const id='u'+Date.now();let ref='';
if(role=='student'){ref='s'+Date.now();DB.students.push({id:ref,name,branch:$('#au_br').value,year:+$('#au_yr').value,cgpa:7.0,email:e,college:'My Institute',skills:{},projects:[],certs:[],hist:[10,10,10,10,10,10],goal:'Full-Stack Developer',notes:'',assessed:false,visible:true})}
if(role=='recruiter'){ref='c'+Date.now();DB.companies[ref]={name:$('#au_co').value.trim(),industry:'-',size:'-',loc:'-',web:'-',about:'Add your company details (demo account).'}}
const u={id,role,email:e,name,ref,ph:pwHash(e,p)};DB.users.push(u);save();toast('Account created ✓');startSession(u)}
function logout(){SESSION=null;localStorage.removeItem(LS+'_session');location.hash='';route();toast('Logged out')}
const accountPage=()=>{const u=USER();return head('Account & Privacy','Manage your login and who can see your data.')+`<div class="grid g2"><div class="card"><h3>Login details</h3><p><b>${esc(u.name)}</b><br>${esc(u.email)}<br><span class="tag">${u.role}</span></p><label>Current password</label><input id="op" type="password"><label>New password (min 6)</label><input id="np" type="password"><br><br><button class="btn" onclick="changePw()">Update password</button> <button class="btn sec" onclick="logout()">Log out</button></div>
<div class="card"><h3>Preferences</h3><label style="display:flex;gap:10px;align-items:center;font-size:14px;color:var(--tx);font-weight:500"><input type="checkbox" style="width:auto" ${HAP?'checked':''} onchange="setHap(this.checked)"> Haptic feedback (mobile vibration)</label><label style="display:flex;gap:10px;align-items:center;font-size:14px;color:var(--tx);font-weight:500"><input type="checkbox" style="width:auto" ${SND?'checked':''} onchange="toggleSound()"> Sound effects</label><p style="font-size:12px;color:var(--mut);margin:6px 0 16px">Vibration works on Android browsers. iPhones don't support it for websites.</p><h3>Privacy controls</h3>${u.role=='student'?`<label style="display:flex;gap:10px;align-items:center;font-size:14px;color:var(--tx);font-weight:500"><input type="checkbox" style="width:auto" ${stu(SID).visible!==false?'checked':''} onchange="setVis(this.checked)"> Show my profile to recruiters</label><br><button class="btn red sm" onclick="delAccount()">Delete my account</button><br><br>`:''}<p style="font-size:14px;color:var(--mut)">Your portal opens only after you sign in, and each account sees only its own role's data.</p><div class="note" style="margin-top:12px">Demo note: login runs entirely in this browser (passwords are hashed and stored in local storage). A production deployment needs server-side authentication.</div></div></div>`};
V.student_account=V.recruiter_account=V.faculty_account=V.admin_account=accountPage;
function changePw(){const u=USER();if(u.ph!==pwHash(u.email,$('#op').value))return toast('Current password is incorrect');if($('#np').value.length<6)return toast('New password too short');u.ph=pwHash(u.email,$('#np').value);save();toast('Password updated ✓');rer()}
function setVis(v){stu(SID).visible=v;save();toast(v?'Profile visible to recruiters':'Profile hidden from recruiter search')}
function delAccount(){if(!confirm('Permanently delete your account and data?'))return;const u=USER();DB.apps=DB.apps.filter(a=>a.sid!=SID);DB.students=DB.students.filter(s=>s.id!=SID);DB.users=DB.users.filter(x=>x.id!=u.id);save();logout()}
if(document.addEventListener)document.addEventListener('keydown',e=>{
const t=e.target,typing=t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable);
const k=(e.key||'').toLowerCase();
if(k!=='d'||e.repeat)return;
if((!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey)||(e.altKey&&e.shiftKey)){e.preventDefault();toggleTheme()}});
if(document.addEventListener){
const RSEL='.btn,.side a,.rcard,.seg a,.di',SSEL=RSEL+',.opt';
const ripple=(t,x,y)=>{if(!t||t.disabled||(t.classList&&t.classList.contains('dis')))return;const r=t.getBoundingClientRect();
const s=Math.hypot(Math.max(x-r.left,r.right-x),Math.max(y-r.top,r.bottom-y))*2;
const o=document.createElement('span');o.className='ripple';o.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(x-r.left-s/2)+'px;top:'+(y-r.top-s/2)+'px';
t.appendChild(o);setTimeout(()=>o.remove(),850)};
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest(RSEL);if(t)ripple(t,e.clientX,e.clientY);const s=e.target.closest&&e.target.closest(SSEL);if(s&&!s.disabled){playClick();haptic('tap')}},{passive:true});
document.addEventListener('click',e=>{if(e.detail===0){const t=e.target.closest&&e.target.closest(RSEL);if(t){const r=t.getBoundingClientRect();ripple(t,r.left+r.width/2,r.top+r.height/2);if(!t.disabled){playClick();haptic('tap')}}}});
document.addEventListener('keydown',e=>{if((e.key||'').toLowerCase()==='m'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;toggleSound()}});
}
if(document.addEventListener){
let RM=false;try{RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
const SEL='.authcard,.rcard,.mock';let el=null,raf=0,inside=false;const tgt={x:0,y:0,rx:0,ry:0},cur={x:0,y:0,rx:0,ry:0};
function paint(){let d=0;for(const p in tgt){const v=tgt[p]-cur[p];cur[p]+=v*.16;d+=Math.abs(v)}
if(el){el.style.setProperty('--mx',cur.x.toFixed(1)+'px');el.style.setProperty('--my',cur.y.toFixed(1)+'px');if(!RM){el.style.setProperty('--rx',cur.rx.toFixed(2)+'deg');el.style.setProperty('--ry',cur.ry.toFixed(2)+'deg')}}
if(d>.05)raf=requestAnimationFrame(paint);else{raf=0;if(!inside&&el){el.classList.remove('tilting');el=null}}}
function reset(t){t.classList.remove('tilting');t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}
function leave(){if(!el)return;inside=false;tgt.rx=0;tgt.ry=0;if(!raf)raf=requestAnimationFrame(paint)}
document.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const t=e.target.closest&&e.target.closest(SEL);if(!t){leave();return}
const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
if(t!==el){if(el)reset(el);el=t;t.classList.add('tilt','tilting');cur.x=x;cur.y=y;cur.rx=cur.ry=0}
const max=t.classList.contains('authcard')?3.5:7;tgt.x=x;tgt.y=y;tgt.ry=(x/r.width-.5)*max*2;tgt.rx=-(y/r.height-.5)*max*2;inside=true;if(!raf)raf=requestAnimationFrame(paint)},{passive:true});
if(document.documentElement&&document.documentElement.addEventListener)document.documentElement.addEventListener('mouseleave',leave);
}

// ---------- Liquid glass dock + cursor light
const DOCK=document.createElement('div');DOCK.id='dock';document.body.append(DOCK);
let DOCKX=null;
const dsep='<i class="dsep"></i>';
const dItem=(i,l,a,on,cls)=>`<div class="dw" data-l="${l}"><button class="di ${on?'on':''} ${cls||''}" onclick="${a}" aria-label="${l}">${i}</button></div>`;
function renderDock(){const h=location.hash;
if(/^#\/(login|signup)/.test(h)){DOCK.style.display='none';return}
DOCK.style.display='';let items='';
const snd=dItem(`<span class="ti s-on">${ico('vol')}</span><span class="ti s-off">${ico('mute')}</span>`,'Sound','toggleSound()',false,'snd');
const thm=dItem(`<span class="ti sun">${ico('sun')}</span><span class="ti moon">${ico('moon')}</span>`,'Dark mode','toggleTheme(event)',false,'thm');
if(ROLE&&NAV[ROLE]&&USER()){items=dItem(ico('home'),'Home',"location.hash=''",false)+NAV[ROLE].filter(n=>n[0]!='account').map(n=>dItem(ico(n[0]),n[2],`go('${ROLE}','${n[0]}')`,PAGE==n[0])).join('')+dsep+snd+thm+dItem(ico('account'),'Account & Privacy',`go('${ROLE}','account')`,PAGE=='account')+dItem(ico('logout'),'Log out','logout()',false)}
else{items=dItem(ico('dash'),'Features',"document.getElementById('features').scrollIntoView({behavior:'smooth'})",false)+[['student','profile','Student'],['recruiter','company','Recruiter'],['faculty','fdp','Faculty'],['admin','analytics','Admin']].map(p=>dItem(ico(p[1]),p[2]+' portal',`go('${p[0]}')`,false)).join('')+dsep+snd+thm}
DOCK.innerHTML=`<div class="dock-in"><div class="dock-bg"></div><span class="dock-ind"></span>${items}</div>`;
try{const ind=DOCK.querySelector('.dock-ind'),on=DOCK.querySelector('.di.on');
if(on){const w=on.parentElement,x=w.offsetLeft;ind.style.width=w.offsetWidth+'px';ind.style.opacity=1;
if(DOCKX!=null&&DOCKX!==x){ind.style.transform='translate3d('+DOCKX+'px,0,0)';ind.getBoundingClientRect();requestAnimationFrame(()=>{ind.classList.add('go');ind.style.transform='translate3d('+x+'px,0,0)'})}
else ind.style.transform='translate3d('+x+'px,0,0)';DOCKX=x}else{ind.style.opacity=0;DOCKX=null}}catch(e){}}
if(document.addEventListener){let q=0,px=0;
DOCK.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;px=e.clientX;if(q)return;q=requestAnimationFrame(()=>{q=0;DOCK.querySelectorAll('.dw').forEach(w=>{const r=w.getBoundingClientRect(),dist=Math.abs(px-(r.left+r.width/2));w.style.setProperty('--s',(1+.5*Math.max(0,1-dist/120)).toFixed(3))})})},{passive:true});
DOCK.addEventListener('pointerleave',()=>{DOCK.querySelectorAll('.dw').forEach(w=>w.style.setProperty('--s',1))})}
const CL=document.createElement('div');CL.id='clight';document.body.append(CL);
if(document.addEventListener){let x=0,y=0,tx=0,ty=0,on=false,raf=0;
const tick=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;CL.style.transform='translate3d('+(x-200).toFixed(1)+'px,'+(y-200).toFixed(1)+'px,0)';raf=(Math.abs(tx-x)+Math.abs(ty-y)>.4)?requestAnimationFrame(tick):0};
document.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;if(!on){on=true;x=tx;y=ty;CL.style.opacity=1}if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
if(document.documentElement&&document.documentElement.addEventListener)document.documentElement.addEventListener('mouseleave',()=>{CL.style.opacity=0;on=false})}
route();
