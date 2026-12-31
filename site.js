// Reads content.txt and builds the page. You do not need to edit this file.
{
const KEYS=['name','photo','role','place','intro','now','linkedin','github','email','cv','title','authors','link','code','paper','press','demo','award','date','summary','figure','figure note','built with','image','caption','list'];

// content.txt -> [{name:'Projects', items:[{title:'...'}]}]
function read(text){
  const parts=[]; let part,item,last;
  for(const raw of text.replace(/\r/g,'').split('\n')){
    const line=raw.trim();
    if(!line||line.startsWith('//'))continue;
    if(line.startsWith('#')){part={name:line.replace(/^#+\s*/,''),items:[]};parts.push(part);item=last=null;continue}
    if(!part)continue;
    const m=line.match(/^([A-Za-z ]+?)\s*:\s*(.*)$/),key=m&&m[1].toLowerCase();
    if(key&&KEYS.includes(key)){
      if(!item||key==='title'){item={};part.items.push(item)}
      item[key]=m[2]; last=key;
    }else if(item&&last)item[last]+=' '+line;   // a long text may continue on the next line
  }
  return parts;
}
const $=i=>document.getElementById(i);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const safe=u=>/^(https?:|mailto:)/i.test(u)||!/^[a-z]+:/i.test(u)?u:'#';
const link=(u,text)=>{const a=el('a','',text);a.href=safe(u);return a};
const heading=(tag,it)=>{const h=el(tag);h.append(it.link?link(it.link,it.title):it.title||'');return h};
const joined=(...a)=>a.filter(Boolean).join(', ');
const idOf=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
let me={};

function interests(box,p){const g=el('div','three');for(const it of p.items){const x=el('div');x.append(heading('h3',it));if(it.summary)x.append(el('p','',it.summary));g.append(x)}box.append(g)}
function news(box,p){const g=el('div','three');for(const it of p.items){const x=el('div');if(it.date)x.append(el('time','',it.date));const t=el('p','item');t.append(it.link?link(it.link,it.title):it.title||'');x.append(t);g.append(x)}box.append(g)}
function papers(box,p){for(const it of p.items){
  const a=el('article','paper');a.append(heading('h3',it));
  if(it.authors){const q=el('p'),[x,...y]=it.authors.split(me.name||'\n');q.append(x);if(y.length)q.append(el('b','',me.name),y.join(me.name));a.append(q)}
  if(it.place||it.role)a.append(el('p','meta',joined(it.place,it.role)));
  if(it.award)a.append(el('p','award',it.award));
  if(it.summary)a.append(el('p','',it.summary));
  if(it.paper||it.code||it.press){const g=el('p','go');if(it.paper)g.append(link(it.paper,'Read the paper'));if(it.code)g.append(link(it.code,'Code and results'));if(it.press)g.append(link(it.press,'University news'));a.append(g)}
  if(it.image){const f=el('figure','shot'),i=el('img'),k=link(it.image,'');i.src=safe(it.image);i.alt=it.caption||'Picture for '+it.title;i.loading='lazy';k.append(i);f.append(k);if(it.caption)f.append(el('figcaption','',it.caption));const t=el('div');t.append(...a.childNodes);a.append(t,f);a.classList.add('has-shot')}
  if(it.demo){const d=$('demo');d.hidden=false;a.append(d)}
  box.append(a)}}
function projects(box,p){const g=el('div','grid');for(const it of p.items){
  const a=el('article','project'),d=el('div'),pic=el('div','pic'+(it.image?'':' none'));
  if(it.image){const i=el('img');i.src=safe(it.image);i.alt='Picture of '+it.title;i.loading='lazy';pic.append(i)}else pic.textContent=it['built with']||it.title;
  d.append(heading('h3',it));
  if(it['built with'])d.append(el('p','meta',it['built with']));
  if(it.summary)d.append(el('p','',it.summary));
  a.append(pic,d);g.append(a)}box.append(g)}
function other(box,p){for(const it of p.items){
  const r=el('div','row');r.append(heading('h3',it));
  if(it.date)r.append(el('time','',it.date));
  const d=el('div');
  if(it.place||it.role)d.append(el('p','meta',joined(it.role,it.place)));
  if(it.list)d.append(el('p','',it.list));
  if(it.summary)d.append(el('p','',it.summary));
  if(d.childNodes.length)r.append(d);
  if(it.image){const k=link(it.image,''),i=el('img');k.className='thumb';i.src=safe(it.image);i.alt='Certificate: '+it.title;i.loading='lazy';k.append(i);r.append(k);r.classList.add('has-thumb')}
  box.append(r)}}
const draw={'research interests':interests,news,publications:papers,research:papers,projects};

function build(parts){
  me=(parts.find(p=>/^about$/i.test(p.name))?.items||[])[0]||{};
  if(me.name){$('name').textContent=me.name;document.title=me.name}
  for(const k of['role','place','intro'])if(me[k])$(k).textContent=me[k];
  if(me.photo){if($('photo').getAttribute('src')!==me.photo)$('photo').src=safe(me.photo)}else $('photo').remove();
  $('now').textContent=$('ask').textContent=me.now||'';
  for(const id of['links','links2']){
    if(me.email)$(id).append(link('mailto:'+me.email,id==='links'?'Email me':me.email));
    if(me.cv)$(id).append(link(me.cv,'CV (PDF)'));
    if(me.linkedin)$(id).append(link(me.linkedin,'LinkedIn'));
    if(me.github)$(id).append(link(me.github,'GitHub'));
  }
  const main=$('main'),nav=$('nav');let before='';
  for(const p of parts){
    const kind=p.name.toLowerCase();
    if(kind==='about'||!p.items.length)continue;
    const f=draw[kind],s=el('section','part'+(f===interests||f===news?' band':f?'':' plain'+(before==='plain'?'':' start'))),w=el('div','wrap');
    s.id=idOf(p.name);w.append(el('h2','',p.name));
    if(f)f(w,p);else{w.classList.add('rows');const l=el('div');other(l,p);w.append(l)}
    before=f?'special':'plain';
    s.append(w);main.append(s);
    if(['publications','research','projects','experience'].includes(kind))nav.append(link('#'+s.id,p.name));
  }
  nav.append(link('#contact','Contact'));
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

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
  .catch(()=>{const p=el('p','','The text of this page could not be loaded. Please reload, or visit ');p.append(link('https://github.com/siam1234-Brand','my GitHub profile'),'.');const w=el('div','wrap part');w.append(p);$('main').append(w)});
}
