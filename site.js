// Reads content.txt and builds the page. You do not need to edit this file.
{
const KEYS=['name','photo','intro','now','linkedin','github','email','cv','title','link','place','role','award','date','summary','figure','figure note','built with','image','list'];

// content.txt -> [{name:'Papers', items:[{title:'...'}]}]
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
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const safe=u=>/^(https?:|mailto:)/i.test(u)||!/^[a-z]+:/i.test(u)?u:'#';
const link=(u,text)=>{const a=el('a','',text);a.href=safe(u);return a};
const heading=(tag,it)=>{const h=el(tag);h.append(it.link?link(it.link,it.title):it.title);return h};
const joined=(...a)=>a.filter(Boolean).join(', ');
const idOf=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

const draw={
  news(box,p){for(const it of p.items){const x=el('p');x.append(el('time','',it.date),it.link?link(it.link,it.title):it.title);box.append(x)}},
  research(box,p){for(const it of p.items){
    const a=el('article','paper'),d=el('div');
    d.append(heading('h3',it),el('p','meta',joined(it.place,it.role)));
    if(it.award)d.append(el('p','award',it.award));
    if(it.summary)d.append(el('p','',it.summary));
    a.append(d);
    if(it.figure){const s=el('aside');s.append(el('div','big',it.figure),el('div','bignote',it['figure note']));a.append(s)}
    box.append(a)}},
  projects(box,p){const g=el('div','grid');for(const it of p.items){
    const a=el('article','project'),d=el('div'),pic=el('div','pic'+(it.image?'':' none'));
    if(it.image){const i=el('img');i.src=safe(it.image);i.alt='Picture of '+it.title;i.loading='lazy';pic.append(i)}else pic.textContent=it['built with']||it.title;
    d.append(heading('h3',it));
    if(it['built with'])d.append(el('p','meta',it['built with']));
    if(it.summary)d.append(el('p','',it.summary));
    a.append(pic,d);g.append(a)}box.append(g)},
  other(box,p){for(const it of p.items){
    const r=el('div','row');r.append(heading('h3',it));
    if(it.date)r.append(el('time','',it.date));
    const d=el('div');
    if(it.place||it.role)d.append(el('p','meta',joined(it.role,it.place)));
    if(it.list)d.append(el('p','',it.list));
    if(it.summary)d.append(el('p','',it.summary));
    if(d.childNodes.length)r.append(d);
    box.append(r)}}
};

function build(parts){
  const me=(parts.find(p=>/^about$/i.test(p.name))?.items||[])[0]||{},$=i=>document.getElementById(i);
  if(me.name){$('name').textContent=me.name;document.title=me.name}
  if(me.photo){const i=el('img','face');i.src=safe(me.photo);i.alt='Photo of '+(me.name||'me');$('name').before(i);$('top').classList.add('with-photo')}
  if(me.intro)$('intro').textContent=me.intro;
  $('now').textContent=$('ask').textContent=me.now||'';
  for(const id of['links','links2']){
    if(me.linkedin)$(id).append(link(me.linkedin,'LinkedIn'));
    if(me.github)$(id).append(link(me.github,'GitHub'));
    if(me.email)$(id).append(link('mailto:'+me.email,me.email));
    if(me.cv)$(id).append(link(me.cv,'CV (PDF)'));
  }
  const main=$('main'),nav=$('nav');let first=true;
  for(const p of parts){
    const kind=p.name.toLowerCase();
    if(kind==='about'||!p.items.length)continue;
    const special=draw[kind]&&kind!=='other',s=el('section',kind==='news'?'news':'part'+(special||first?'':' tight')),w=el('div','wrap');
    s.id=idOf(p.name);w.append(el('h2','',p.name));
    if(special)draw[kind](w,p);
    else{w.classList.add('rows');const l=el('div');draw.other(l,p);w.append(l);first=false}
    s.append(w);main.append(s);
    if(['research','projects','experience','education'].includes(kind))nav.append(link('#'+s.id,p.name));
  }
  nav.append(link('#contact','Contact'));
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

// The picture at the top: the same made-up points on every visit
let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647,near=()=>(rnd()+rnd()+rnd()+rnd()-2)/2;
const NS='http://www.w3.org/2000/svg',svg=document.getElementById('plot'),cut=document.getElementById('cut'),dots=[];
const add=(tag,o)=>{const e=document.createElementNS(NS,tag);for(const k in o)e.setAttribute(k,o[k]);svg.append(e);return e};
const keep=x=>Math.min(604,Math.max(16,x));
for(let i=0;i<85;i++){
  let x=keep(185+near()*330),y=16+rnd()*368;dots.push({x,bad:false,e:add('circle',{cx:x,cy:y,r:6.5,fill:'#fff'})});
  x=keep(445+near()*330);y=16+rnd()*368;dots.push({x,bad:true,e:add('rect',{x:x-6,y:y-6,width:12,height:12,fill:'#FF9AA6'})});
}
const bar=add('line',{y1:0,y2:400,stroke:'#fff','stroke-width':2.5});
function move(){const v=+cut.value;bar.setAttribute('x1',v);bar.setAttribute('x2',v);let ok=0;
  for(const d of dots){const r=(d.x>v)===d.bad;ok+=r;d.e.setAttribute('opacity',r?1:.3)}
  document.getElementById('score').value=Math.round(100*ok/dots.length)+'%'}
cut.addEventListener('input',move);move();

fetch('content.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>build(read(t)))
  .catch(()=>{const p=el('p','','The text of this page could not be loaded. Please reload, or visit ');p.append(link('https://github.com/siam1234-Brand','my GitHub profile'),'.');const w=el('div','wrap part');w.append(p);document.getElementById('main').append(w)});
}
