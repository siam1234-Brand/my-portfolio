// Reads content.txt and builds the page. You do not need to edit this file.
{
const FACTS={problem:'Problem',architecture:'Architecture',impact:'Impact',datasets:'Datasets',encoders:'Encoders',aggregation:'Aggregation'};
const KEYS=['name','tagline','summary','badges','badge link','photo','available','email','github','linkedin','scholar','orcid','whatsapp','teams','facebook','academic cv','resume','bank resume',
  'intro','title','link','status','venue','award','authors','conference','location','year','month','tags','code','doi','press','certificate','cite as','demo',
  'context','note','image','place','date','languages','tools','methods','list',...Object.keys(FACTS)];

// content.txt -> [{name:'Projects', intro:'', items:[{title:'...'}]}]
function read(text){
  const parts=[]; let part,item,last;
  for(const raw of text.replace(/\r/g,'').split('\n')){
    const line=raw.trim();
    if(!line||line.startsWith('//'))continue;
    if(line.startsWith('#')){part={name:line.replace(/^#+\s*/,''),items:[]};parts.push(part);item=last=null;continue}
    if(!part)continue;
    const m=line.match(/^([A-Za-z ]+?)\s*:\s*(.*)$/),key=m&&m[1].toLowerCase();
    if(key&&KEYS.includes(key)){
      if(key==='intro'){part.intro=m[2];item=part;last=key;continue}
      if(!item||item===part||key==='title'){item={};part.items.push(item)}
      item[key]=m[2]; last=key;
    }else if(item&&last)item[last]+=' '+line;   // a long text may continue on the next line
  }
  return parts;
}
const $=i=>document.getElementById(i);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const safe=u=>/^(https?:|mailto:)/i.test(u)||!/^[a-z]+:/i.test(u)?u:'#';
// Links to other pages and files open in a new tab. Links inside this page and email links do not.
const link=(u,text,cls)=>{const a=el('a',cls,text);a.href=safe(u);if(!/^(#|mailto:)/i.test(u)){a.target='_blank';a.rel='noopener'}return a};
const split=(s,by=',')=>s.split(by).map(x=>x.trim()).filter(Boolean);
const heading=it=>{const h=el('h3'),u=it.link||'';h.append(u?link(u,it.title):it.title||'');return h};
const tags=s=>{const u=el('ul','tags');for(const t of split(s))u.append(el('li','',t));return u};
const picture=(src,alt)=>{const a=link(src,'','pic'),i=el('img');i.src=safe(src);i.alt=alt;i.loading='lazy';a.append(i);return a};
const facts=it=>{const d=el('dl','facts');for(const k in FACTS)if(it[k])d.append(el('dt','',FACTS[k]),el('dd','',it[k]));return d};
const idOf=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ICON={
  email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  github:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  linkedin:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  scholar:'<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5"/>',
  orcid:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c1-2 5-2 6 0M15 10h3M15 14h3"/>',
  whatsapp:'<path d="M12 4a8 8 0 0 0-7 12l-1 4 4-1a8 8 0 1 0 4-15z"/><path d="M9 11h6M9 14h4"/>',
  teams:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2.3.8 3.5 3 3.5 6"/>',
  facebook:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18"/>'};
const icon=k=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=ICON[k];return s};
let me={};

// BibTeX is made from the lines of the paper in content.txt
function bibtex(it){
  const row=(k,v)=>v?`  ${k} = {${v}},\n`:'';
  return `@inproceedings{${it['cite as']||'siam'+(it.year||'')},\n`+row('title',`{${it.title}}`)+row('author',split(it.authors||'').join(' and '))+row('booktitle',it.conference||it.venue)
    +row('address',it.location)+(it.month?`  month = ${it.month},\n`:'')+row('year',it.year)
    +(it.doi?row('doi',it.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//,'')):row('note','Accepted and presented; to appear'))+'}';
}
function showBib(it){$('bibtext').textContent=bibtex(it);$('copy').textContent='Copy BibTeX';$('bib').showModal()}
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('bibtext').textContent);$('copy').textContent='Copied'}
  catch{getSelection().selectAllChildren($('bibtext'));$('copy').textContent='Selected, now press copy'}};
$('bib').onclick=e=>{if(e.target===$('bib'))$('bib').close()};

const draw={
  research(box,p){for(const it of p.items){
    const a=el('article','card settle'+(it.status?' first':''));
    if(it.status||it.venue||it.award){const b=el('p','badges');if(it.status)b.append(el('span','badge',it.status));if(it.venue)b.append(el('span','badge',it.venue));if(it.award)b.append(el('span','badge gold',it.award));a.append(b)}
    a.append(heading(it));
    if(it.authors){const q=el('p','meta'),[x,...y]=it.authors.split(me.name||'\n');q.append(x);if(y.length)q.append(el('b','',me.name),y.join(me.name));a.append(q)}
    if(it.summary)a.append(el('p','',it.summary));
    const f=facts(it);if(f.childNodes.length)a.append(f);
    if(it.tags)a.append(tags(it.tags));
    if(it.conference||it.code||it.doi){const g=el('p','go');
      if(it.doi)g.append(link(it.doi,'Paper (DOI)','btn'));
      if(it.code)g.append(link(it.code,'Code','btn'));
      if(it.conference){const b=el('button','btn','BibTeX');b.type='button';b.onclick=()=>showBib(it);g.append(b)}
      if(it.press)g.append(link(it.press,'University news','btn'));
      if(it.certificate)g.append(link(it.certificate,'Certificate','btn'));
      if(it.conference&&!it.doi)g.append(el('span','wait','DOI to follow'));
      a.append(g)}
    if(it.demo){const d=$('demo');d.hidden=false;a.append(d)}
    box.append(a)}},
  projects(box,p){let rows;for(const it of p.items){
    if(it.problem||it.architecture||it.impact){
      const a=el('article','card settle');a.append(heading(it));
      if(it.context)a.append(el('p','meta',it.context));
      a.append(facts(it));
      if(it.tags)a.append(tags(it.tags));
      if(it.code||it.note){const g=el('p','go');if(it.code)g.append(link(it.code,'Code on GitHub','btn'));if(it.note)g.append(el('span','wait',it.note));a.append(g)}
      box.append(a);continue}
    if(!rows){rows=el('div','rows');box.append(el('h3','sub','More projects'),rows)}
    const r=el('article','row settle'),d=el('div');d.append(heading({...it,link:it.link||it.code}));
    if(it.summary)d.append(el('p','',it.summary));if(it.tags)d.append(tags(it.tags));
    r.append(d);if(it.image)r.append(picture(it.image,'Picture of '+it.title));rows.append(r)}},
  skills(box,p){const t=el('table','matrix'),h=el('tr'),b=el('tbody'),cols=[['languages','Languages and platforms'],['tools','Libraries and tools'],['methods','Methods']];
    h.append(el('th','','Area'),...cols.map(c=>el('th','',c[1])));for(const c of h.children)c.scope='col';const th=el('thead');th.append(h);
    for(const it of p.items){const r=el('tr','settle'),n=el('th','',it.title);n.scope='row';r.append(n);
      for(const[k,label]of cols){const d=el('td');d.dataset.label=label;if(it[k])d.append(tags(it[k]));r.append(d)}b.append(r)}
    t.append(th,b);box.append(t)},
  awards(box,p){const g=el('div','awards');for(const it of p.items){const d=el('div','settle');
    if(it.image)d.append(picture(it.image,'Certificate: '+it.title));d.append(heading(it));
    const m=[it.place,it.date].filter(Boolean).join(', ');if(m)d.append(el('p','meta',m));
    if(it.summary)d.append(el('p','meta',it.summary));g.append(d)}box.append(g)},
  other(box,p){const u=el('ul','line');for(const it of p.items){const r=el('li','settle');r.append(heading(it));
    if(it.date)r.append(el('time','',it.date));
    for(const[k,c]of[['place','meta'],['list',''],['summary','']])if(it[k])r.append(el('p',c,it[k]));u.append(r)}box.append(u)}
};

function build(parts){
  me=(parts.find(p=>/^about$/i.test(p.name))?.items||[])[0]||{};
  if(me.name)$('name').textContent=me.name;
  for(const k of['tagline','summary'])if(me[k])$(k).textContent=me[k];
  $('available').textContent=me.available||'';
  if(!me.photo)$('photo').remove();else if($('photo').getAttribute('src')!==me.photo)$('photo').src=safe(me.photo);
  split(me.badges||'',';').forEach((b,i)=>$('badges').append(i||!me['badge link']?el('span','badge'+(i?'':' gold'),b):link(me['badge link'],b,'badge gold')));
  if(me.email){const m=$('mail');m.href='mailto:'+me.email;m.textContent=me.email}
  const url={email:v=>'mailto:'+v,whatsapp:v=>/^https?:/.test(v)?v:'https://wa.me/'+v.replace(/^@/,'').toLowerCase(),teams:v=>/^https?:/.test(v)?v:'https://teams.microsoft.com/l/chat/0/0?users='+encodeURIComponent(v)};
  const show=(id,list)=>{for(const[k,label]of list)if(me[k]){const a=link((url[k]||(v=>v))(me[k]),'');a.append(icon(k),k==='whatsapp'&&!/^https?:/.test(me[k])?label+' '+me[k]:label);$(id).append(a)}};
  const web=[['github','GitHub'],['linkedin','LinkedIn'],['scholar','Google Scholar'],['orcid','ORCID']];
  show('profiles',[['email','Email'],...web]);show('profiles2',[...web,['whatsapp','WhatsApp'],['teams','Microsoft Teams'],['facebook','Facebook']]);
  const cvs=[['academic cv','Academic CV','For Master’s and research applications'],['resume','Software/ML Resume','For software and ML jobs'],['bank resume','Bank IT Resume','For bank and IT support jobs']].filter(c=>me[c[0]]);
  for(const id of['cvmenu','herocv']){const m=$(id);if(!cvs.length){m.remove();continue}
    for(const[k,t,s]of cvs){const a=link(me[k],t);a.append(el('span','',s));m.lastElementChild.append(a)}}
  $('fine').textContent='© '+new Date().getFullYear()+' '+(me.name||'');

  const main=$('main'),nav=$('nav'),seen=[];main.replaceChildren();
  for(const p of parts){
    const kind=p.name.toLowerCase();if(kind==='about'||!p.items.length)continue;
    const s=el('section','part'),w=el('div','wrap'),box=el('div','body');s.id=idOf(p.name);
    if(p.intro)box.append(el('p','lead',p.intro));
    (draw[kind.startsWith('award')?'awards':kind]||draw.other)(box,p);
    w.append(el('h2','',p.name),box);s.append(w);main.append(s);
    if(['research','projects','experience','education'].includes(kind)){const a=link('#'+s.id,p.name);nav.append(a);seen.push([s,a])}
  }
  nav.append(link('#contact','Contact'));
  // Marks the section that is on the screen
  const io=new IntersectionObserver(es=>{for(const e of es)seen.find(x=>x[0]===e.target)[1].toggleAttribute('aria-current',e.isIntersecting)},{rootMargin:'-30% 0px -65% 0px'});
  seen.forEach(x=>io.observe(x[0]));
  if(location.hash)$(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

// Menus and the light or dark button
const nav=$('nav'),burger=$('burger'),open=v=>{nav.classList.toggle('open',v);burger.setAttribute('aria-expanded',v)};
burger.onclick=()=>open(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))open(false)};
document.addEventListener('click',e=>{for(const m of document.querySelectorAll('.menu[open]'))if(!m.contains(e.target)||e.target.closest('.sheet a'))m.open=false;if(!e.target.closest('.bar'))open(false)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;open(false);for(const m of document.querySelectorAll('.menu[open]')){m.open=false;m.firstElementChild.focus()}});
$('theme').onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=dark?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch{}};

// The small example: the same made-up points on every visit
let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647,near=()=>(rnd()+rnd()+rnd()+rnd()-2)/2;
const NS='http://www.w3.org/2000/svg',svg=$('plot'),cut=$('cut'),dots=[];
const add=(tag,style,o)=>{const e=document.createElementNS(NS,tag);for(const k in o)e.setAttribute(k,o[k]);e.style.cssText=style;svg.append(e);return e};
const keep=x=>Math.min(604,Math.max(16,x));
for(let i=0;i<70;i++){
  let x=keep(185+near()*330),y=16+rnd()*298;dots.push({x,bad:false,e:add('circle','fill:var(--safe)',{cx:x,cy:y,r:6.5})});
  x=keep(445+near()*330);y=16+rnd()*298;dots.push({x,bad:true,e:add('rect','fill:var(--bait)',{x:x-6,y:y-6,width:12,height:12})});
}
const bar=add('line','stroke:var(--ink)',{y1:0,y2:330,'stroke-width':2.5});
function move(){const v=+cut.value;bar.setAttribute('x1',v);bar.setAttribute('x2',v);let ok=0;
  for(const d of dots){const r=(d.x>v)===d.bad;ok+=r;d.e.setAttribute('opacity',r?1:.28)}
  $('score').value=Math.round(100*ok/dots.length)+'%'}
cut.addEventListener('input',move);move();

fetch('content.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>build(read(t)))
  .catch(()=>{if($('main').children.length)return;const p=el('p','wrap','The text of this page could not be loaded. Please reload, or visit ');p.append(link('https://github.com/siam1234-Brand','my GitHub profile'),'.');$('main').append(p)});
}
