{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

// The glossary is a page like any other, placed first in Basics.
const terms={id:'glossary',title:'Key terms',part:'Basics',group:'Terminology',ids:[],html:
  '<p>Open a term to see its definition and any extra notes. Follow the topic link for a full explanation.</p><p><input id="filter" type="search" placeholder="Filter terms" aria-label="Filter terms"></p>'+
  TERMS.map((g,i)=>`<div class="tg"><h2 id="terms-${i}">${esc(g.group)}</h2><div class="term-list">${g.terms.map(([t,a,d,more])=>`<details class="term"><summary>${esc(t)}</summary><div class="term-body"><p>${esc(d)}</p>${more?`<p>${esc(more)}</p>`:''}<a href="#${a}">Read full explanation</a></div></details>`).join('')}</div></div>`).join('')};
const all=[terms,...PAGES], byId={}, where={};
all.forEach(p=>{byId[p.id]=p;p.ids.forEach(i=>where[i]??=p.id)});
let done=new Set(store.get('sdp-done',[])), now=null;

// ---- sidebar
const parts=[...new Set(all.map(p=>p.part))];
const groups=part=>[...new Set(all.filter(p=>p.part===part).map(p=>p.group))];
const inGroup=(part,g)=>all.filter(p=>p.part===part&&p.group===g);
// Dropdowns: sections start open, groups start closed; the reader's choices are remembered.
const open=store.get('sdp-open',{}), isOpen=(k,d)=>(open[k]??d)?' open':'';
function nav(){
  const n=all.filter(p=>done.has(p.id)).length;
  $('#nav').innerHTML=`<a href="#home"${now?'':' aria-current="page"'}>Home</a><div class="bar"><i style="width:${n/all.length*100}%"></i></div><p class="count">${n} of ${all.length} pages done</p>`+
    parts.map(pt=>`<details class="part" data-k="${pt}"${isOpen(pt,true)}><summary>${pt}</summary>`+groups(pt).map(g=>{const ps=inGroup(pt,g);return `<details data-k="${pt}/${g}"${isOpen(pt+'/'+g,false)}><summary>${g}<span aria-label="${ps.filter(p=>done.has(p.id)).length} of ${ps.length} done">${ps.filter(p=>done.has(p.id)).length}/${ps.length}</span></summary>`+ps.map(p=>`<a href="#${p.id}" class="${done.has(p.id)?'done':''}"${p===now?' aria-current="page"':''}>${esc(p.title)}</a>`).join('')+'</details>'}).join('')+'</details>').join('');
}
$('#nav').addEventListener('click',e=>{const s=e.target.closest('summary');if(s){open[s.parentNode.dataset.k]=!s.parentNode.open;store.set('sdp-open',open)}});
const menu=o=>{$('#nav').classList.toggle('open',o);$('#menu').setAttribute('aria-expanded',o)};
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));

// ---- home: follow a request
const TIERS=[['Client',[['user','Browser or app','client-caching']]],
 ['Edge',[['dns','DNS','domain-name-system'],['cdn','CDN','content-delivery-network']]],
 ['Traffic',[['lb','Load balancer','load-balancer'],['rp','Reverse proxy','reverse-proxy-web-server']]],
 ['Application',[['app','App servers','application-layer'],['queue','Message queue','message-queues'],['work','Workers','task-queues']]],
 ['Data',[['cache','Cache','cache'],['sql','SQL database','database'],['nosql','NoSQL store','nosql']]]];
const start=[['user','You ask for a page'],['dns','The domain name becomes an IP address'],['lb','The request goes to a healthy server'],['rp','The web server forwards it inside']];
const ROUTES=[['Cache miss',[...start,['app','The app looks in the cache first'],['cache','The entry is not there'],['sql','The entry is loaded from the database'],['cache','The entry is added for next time, then returned']]],
 ['Cache hit',[...start,['app','The app looks in the cache first'],['cache','The entry is found, so the database is never touched']]],
 ['Static file',[['user','You ask for an image'],['dns','The domain name becomes an IP address'],['cdn','A nearby location serves it, and your servers do no work']]],
 ['Slow job',[...start,['app','The app publishes a job and replies right away'],['queue','The queue holds the message'],['work','A worker picks up the job and processes it'],['nosql','The result is stored']]]];
$('#pic').innerHTML=TIERS.map(([t,ns],i)=>`<div class="tier t${i}"><span>${t}</span><div>${ns.map(([k,l,a])=>`<a href="#${a}" data-k="${k}">${l}<em></em></a>`).join('')}</div></div>`).join('');
$('#routes').innerHTML=ROUTES.map((r,i)=>`<button data-r="${i}">${r[0]}</button>`).join('');
function route(i){
  document.querySelectorAll('#routes button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('#steps').innerHTML=ROUTES[i][1].map(s=>`<li>${s[1]}</li>`).join('');
  document.querySelectorAll('#pic a').forEach(a=>{const n=ROUTES[i][1].flatMap((s,j)=>s[0]===a.dataset.k?[j+1]:[]);a.classList.toggle('lit',n.length>0);a.querySelector('em').innerHTML=n.map(x=>`<b class="n">${x}</b>`).join('')});
}
$('#routes').onclick=e=>{const b=e.target.closest('button');if(b)route(+b.dataset.r)}; route(0);
const list=ps=>`<ul>${ps.map(p=>`<li><a href="#${p.id}">${esc(p.title)}</a></li>`).join('')}</ul>`;
const ABOUT={Basics:'The vocabulary and the parts. Start here if system design is new to you.','Interview practice':'Worked solutions with diagrams and code, plus flashcards.',Reference:'Numbers, real systems and engineering blogs to look things up in.'};
$('#parts').innerHTML=parts.map(pt=>`<div><h2>${pt}</h2><p>${ABOUT[pt]}</p>${pt==='Basics'?'<a class="big" href="#glossary">Learn the key terms</a>':''}${groups(pt).filter(g=>g!=='Terminology').map(g=>`<h3>${g}</h3>${list(inGroup(pt,g))}`).join('')}</div>`).join('');

// ---- pages
function show(p){
  now=p; const i=all.indexOf(p), a=$('#page'), prev=all[i-1], next=all[i+1];
  a.innerHTML=`<p class="crumb">${p.part} / ${p.group}</p><h1 id="${p.id}">${esc(p.title)}</h1>${p.id==='anki-flashcards'?'<div class="deck" id="deck">Loading the cards</div>':''}${p.html}
   <div class="end">${prev?`<a href="#${prev.id}"><span>Previous</span>${esc(prev.title)}</a>`:''}<button id="done"></button>${next?`<a href="#${next.id}"><span>Next</span>${esc(next.title)}</a>`:''}</div>`;
  a.querySelectorAll('pre').forEach(x=>{const d=document.createElement('div');d.className='pre';x.replaceWith(d);d.append(x);x.tabIndex=0;const b=document.createElement('button');b.textContent='Copy';b.onclick=()=>navigator.clipboard.writeText(x.textContent).then(()=>b.textContent='Copied',()=>b.textContent='Press Ctrl+C').then(()=>setTimeout(()=>b.textContent='Copy',1500));d.append(b)});
  a.querySelectorAll('img').forEach(m=>{m.tabIndex=0;m.setAttribute('role','button')});
  const mark=()=>{const on=done.has(p.id);$('#done').textContent=on?'Done ✓':'Mark as done';$('#done').setAttribute('aria-pressed',on)};
  $('#done').onclick=()=>{done.has(p.id)?done.delete(p.id):done.add(p.id);store.set('sdp-done',[...done]);mark();nav()}; mark();
  const hs=[...a.querySelectorAll('h2[id],h3[id]')];
  $('#toc').innerHTML=hs.length?'<p>On this page</p>'+hs.map(h=>`<a class="l${h.tagName[1]}" href="#${h.id}">${esc(h.textContent)}</a>`).join(''):'';
  if(p===terms)$('#filter').oninput=e=>{const q=e.target.value.toLowerCase();a.querySelectorAll('.term').forEach(t=>t.hidden=!t.textContent.toLowerCase().includes(q));a.querySelectorAll('.tg').forEach(g=>g.hidden=!g.querySelector('.term:not([hidden])'))};
  if(p.id==='anki-flashcards')deck();
}
function go(){
  let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}
  if(h==='main'){$('#main').focus();return}
  const p=byId[h]||byId[where[h]]||(h.startsWith('terms-')?terms:null);
  menu(false);$('#hits').hidden=true;$('#q').value='';
  document.body.classList.toggle('read',!!p);$('#home').hidden=!!p;$('#page').hidden=!p;
  const same=p&&p===now;
  if(p&&!same)show(p); if(!p){now=null;$('#toc').innerHTML=''}
  document.title=p?p.title+' | System design primer':'System design primer';
  if(p&&!same){open[p.part]=open[p.part+'/'+p.group]=true;store.set('sdp-open',open)}
  if(!same)nav();
  $('#nav [aria-current]')?.scrollIntoView({block:'nearest'});
  const t=p&&p.id!==h&&document.getElementById(h);
  if(t)t.scrollIntoView();else scrollTo(0,0);
}
addEventListener('hashchange',go);
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(a&&a.getAttribute('href')===location.hash){e.preventDefault();go()}
  if(!e.target.closest('.find'))$('#hits').hidden=true;
  if(!e.target.closest('#nav,#menu'))menu(false);
  if(e.target.matches('article img'))zoom(e.target);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){menu(false);$('#hits').hidden=true}
  if(e.target.matches('article img')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();zoom(e.target)}
  if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();$('#q').focus()}
});
const zoom=m=>{$('#big').src=m.src;$('#big').alt=m.alt;$('#zoom').showModal()};
$('#unzoom').onclick=()=>$('#zoom').close(); $('#zoom').onclick=e=>{if(e.target===$('#zoom'))$('#zoom').close()};

// ---- search over every section of every page
const norm=s=>s.toLowerCase().replace(/-/g,' ');
let index;
function build(){index=[];const dp=new DOMParser();
  for(const p of all){const d=dp.parseFromString(p.html,'text/html');let s={p,id:p.id,h:p.title,t:''};index.push(s);
    const walk=n=>{for(const c of n.childNodes){if(/^H[2-6]$/.test(c.nodeName)&&c.id){s={p,id:c.id,h:c.textContent,t:''};index.push(s)}else if(c.nodeType===3)s.t+=c.data;else if(c.childNodes.length){walk(c);s.t+=' '}}};walk(d.body)}
  index.forEach(s=>{s.t=s.t.replace(/\s+/g,' ').trim();s.l=norm(s.h+' '+s.p.title+' '+s.t)})}
$('#q').onfocus=()=>{if(!index)build()};
$('#q').oninput=()=>{ if(!index)build();
  const q=norm($('#q').value).trim(), ws=q.split(/\s+/).filter(Boolean), box=$('#hits'); if(!q){box.hidden=true;return}
  const score=s=>{const h=norm(s.h);return (h===q?100:0)+(h.startsWith(q)?40:0)+(h.includes(q)?25:0)+(norm(s.p.title).includes(q)?8:0)+(norm(s.t).includes(q)?10:0)+(s.id===s.p.id?4:0)+(s.p.part==='Basics'?5:0)};
  const r=index.filter(s=>ws.every(w=>s.l.includes(w))).map(s=>[score(s),s]).sort((a,b)=>b[0]-a[0]).slice(0,25);
  const hit=(s)=>{const l=norm(s.t);let i=l.indexOf(q);if(i<0)i=Math.max(0,l.indexOf(ws[0]));const a=Math.max(0,i-40),t=s.t.slice(a,a+140);const w=l.includes(q)?q:ws[0],k=norm(t).indexOf(w);return k<0?esc(t):esc(t.slice(0,k))+'<mark>'+esc(t.slice(k,k+w.length))+'</mark>'+esc(t.slice(k+w.length))};
  box.innerHTML=r.length?r.map(([,s])=>`<a href="#${s.id}"><b>${esc(s.h)}</b><span>${esc(s.p.title)}</span><span>${hit(s)}</span></a>`).join(''):'<p>No page mentions that. Try a shorter word.</p>'; box.hidden=false;
};
$('#q').onkeydown=e=>{if(e.key==='Enter'){const a=$('#hits a');if(a&&!$('#hits').hidden)a.click()}if(e.key==='ArrowDown'){e.preventDefault();$('#hits a')?.focus()}};
$('#hits').onkeydown=e=>{const a=document.activeElement;if(e.key==='ArrowDown'){e.preventDefault();a.nextElementSibling?.focus()}if(e.key==='ArrowUp'){e.preventDefault();(a.previousElementSibling||$('#q')).focus()}};

// ---- flashcards
let d=0,c=0,flip=false;
function deck(){
  if(!window.DECKS){const s=document.createElement('script');s.src='cards.js';s.onload=()=>$('#deck')&&deck();s.onerror=()=>{if($('#deck'))$('#deck').textContent='The cards did not load. Reload the page to try again.'};document.body.append(s);return}
  const known=new Set(store.get('sdp-known',[])), D=DECKS[d], card=D.cards[c], key=D.name+'|'+card[0], got=D.cards.filter(x=>known.has(D.name+'|'+x[0])).length;
  $('#deck').innerHTML=`<div class="tabs">${DECKS.map((x,i)=>`<button data-d="${i}" aria-pressed="${i===d}">${esc(x.name)} (${x.cards.length})</button>`).join('')}</div>
   <div class="card" tabindex="0"><h2>${esc(card[0])}</h2>${flip?card[1]:'<p>Say what you remember, then show the answer.</p>'}</div>
   <div class="row"><button data-a="flip" class="go">${flip?'Hide answer':'Show answer'}</button><button data-a="know" aria-pressed="${known.has(key)}">${known.has(key)?'Known ✓':'I know this'}</button><button data-a="prev">Previous</button><button data-a="next">Next</button><button data-a="mix">Shuffle</button><span>Card ${c+1} of ${D.cards.length}, ${got} known</span></div>`;
  $('#deck').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=D.cards.length,a=b.dataset.a;
    if(b.dataset.d){d=+b.dataset.d;c=0;flip=false}
    else if(a==='flip')flip=!flip; else if(a==='know'){known.has(key)?known.delete(key):known.add(key);store.set('sdp-known',[...known])}
    else if(a==='mix'){for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[D.cards[i],D.cards[j]]=[D.cards[j],D.cards[i]]}c=0;flip=false}
    else{c=(c+(a==='next'?1:n-1))%n;flip=false}
    deck();$(b.dataset.d?`#deck [data-d="${b.dataset.d}"]`:`#deck [data-a="${a}"]`)?.focus({preventScroll:true})};
}
go();
}
