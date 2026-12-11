/* Non permettere che il sito venga mostrato dentro pagine altrui (clickjacking) */
try{if(window.top!==window.self)window.top.location.replace(window.self.location.href)}catch(e){document.documentElement.style.display='none'}

{
const PAGE=1123;
const IC={
  tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin:'<path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  cake:'<rect x="4" y="11" width="16" height="9" rx="1.5"/><path d="M4 15h16M12 7v4M12 3.5v.5"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/>',
  up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'
};
const svg=(k,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;

const PAL=[
  {n:'Salvia',t:'#eef3ee',l:'#cfdccf',a:'#4d6b55'},
  {n:'Cipria',t:'#f8eeec',l:'#ebd3ce',a:'#97564f'},
  {n:'Cielo',t:'#ecf3f8',l:'#cddfeb',a:'#3d6888'},
  {n:'Lavanda',t:'#f1eff8',l:'#dad5ed',a:'#5c538e'},
  {n:'Sabbia',t:'#f6f1e8',l:'#e6dbc7',a:'#83663b'},
  {n:'Perla',t:'#f1f2f3',l:'#d9dcdf',a:'#3c4650'}
];
const TPL=[
  {id:'classic',n:'Classico',d:'Barra laterale e titoli serif',m:'<i style="left:0;top:0;bottom:0;width:34%;background:var(--t)"></i><i style="left:9%;top:8%;width:16%;aspect-ratio:1;border-radius:50%;background:var(--l)"></i><i style="left:42%;top:10%;width:40%;height:9%;background:#4a4f4b"></i><i style="left:42%;top:24%;width:6%;height:3%;background:var(--a)"></i><i style="left:42%;top:36%;width:50%;height:4%"></i><i style="left:42%;top:46%;width:46%;height:4%"></i><i style="left:42%;top:60%;width:50%;height:4%"></i><i style="left:6%;top:42%;width:22%;height:4%;background:#c9cec9"></i><i style="left:6%;top:52%;width:20%;height:4%;background:#c9cec9"></i>'},
  {id:'modern',n:'Moderno',d:'Fascia in alto, due colonne',m:'<i style="left:0;right:0;top:0;height:32%;background:var(--t)"></i><i style="left:7%;top:7%;width:14%;aspect-ratio:1;border-radius:50%;background:var(--l)"></i><i style="left:27%;top:10%;width:38%;height:8%;background:#4a4f4b"></i><i style="left:27%;top:22%;width:24%;height:4%;background:var(--a)"></i><i style="left:7%;top:42%;width:56%;height:4%"></i><i style="left:7%;top:52%;width:52%;height:4%"></i><i style="left:7%;top:62%;width:56%;height:4%"></i><i style="left:70%;top:42%;width:23%;height:4%;background:var(--l)"></i><i style="left:70%;top:52%;width:20%;height:4%;background:var(--l)"></i>'},
  {id:'minimal',n:'Minimal',d:'Una colonna, filetti sottili',m:'<i style="left:8%;top:10%;width:40%;height:9%;background:#4a4f4b"></i><i style="left:66%;top:10%;width:26%;height:3%"></i><i style="left:66%;top:16%;width:22%;height:3%"></i><i style="left:8%;top:27%;right:8%;height:1px;background:#4a4f4b"></i><i style="left:8%;top:36%;width:14%;height:4%;background:var(--a)"></i><i style="left:30%;top:36%;width:60%;height:4%"></i><i style="left:30%;top:45%;width:56%;height:4%"></i><i style="left:8%;top:58%;width:14%;height:4%;background:var(--a)"></i><i style="left:30%;top:58%;width:60%;height:4%"></i>'},
  {id:'elegant',n:'Elegante',d:'Intestazione centrata, serif',m:'<i style="left:44%;top:6%;width:12%;aspect-ratio:1;border-radius:50%;background:var(--l)"></i><i style="left:28%;top:26%;width:44%;height:9%;background:#4a4f4b"></i><i style="left:8%;top:40%;right:8%;height:1px;background:var(--l)"></i><i style="left:8%;top:47%;right:8%;height:1px;background:var(--l)"></i><i style="left:8%;top:56%;width:20%;height:5%;background:var(--a)"></i><i style="left:8%;top:66%;width:84%;height:4%"></i><i style="left:8%;top:75%;width:78%;height:4%"></i>'}
];
const LEV=['Madrelingua','C2','C1','B2','B1','A2','A1'];
const LV={Madrelingua:6,C2:6,C1:5,B2:4,B1:3,A2:2,A1:1};

/* Dati di esempio (inventati): mostrati in grigio finché il campo è vuoto */
const P={
  nome:'Nome',cognome:'Cognome',titolo:'Qualifica o titolo di studio',
  nascita:'gg/mm/aaaa',telefono:'+39 000 000 0000',email:'nome.cognome@esempio.it',
  indirizzo:'Via e numero civico',citta:'CAP – Città',web:'linkedin.com/in/nome-cognome',patenti:'Patente di guida',
  about:'Una breve presentazione di te: chi sei, in cosa sei bravo e che tipo di lavoro cerchi. Bastano tre o quattro frasi, scritte in modo semplice e diretto.',
  interessi:'Sport, musica, lettura, volontariato',
  competenzeIntro:'Una frase facoltativa che introduce le competenze acquisite durante gli studi o il lavoro.',
  competenze:'Ciò che sai fare nel tuo settore\nStrumenti o attrezzature che sai usare\nAltre capacità pratiche',
  soft:'Lavoro di squadra\nProblem solving\nGestione del tempo',
  edu:[{periodo:'Anno inizio – anno fine',istituto:'Nome della scuola o università, città',titolo:'Titolo di studio conseguito',desc:'Indirizzo di studio, materie principali e voto finale.'}],
  exp:[{periodo:'Mese anno – mese anno',ruolo:'Ruolo o mansione',azienda:'Nome dell\'azienda, città',desc:'Le attività che svolgevi e i risultati ottenuti.'},
       {periodo:'Mese anno – oggi',ruolo:'Ruolo attuale',azienda:'Nome dell\'azienda, città',desc:'Le attività che svolgi.'}],
  cert:[{anno:'Anno',titolo:'Nome del corso o della certificazione',ente:'Ente che l\'ha rilasciata'},
        {anno:'Anno',titolo:'Premio, attestato o riconoscimento',ente:'Ente o organizzazione'}],
  lang:[{lingua:'Lingua madre',livello:'Madrelingua'},{lingua:'Seconda lingua',livello:'B2'}]
};
const PRIV='Autorizzo il trattamento dei miei dati personali ai sensi del D.Lgs. 196/2003 e dell\'art. 13 del Regolamento UE 2016/679 (GDPR).';
const BLANK=()=>({ex:true,tpl:'classic',pal:0,showPhoto:true,photo:'',nome:'',cognome:'',titolo:'',nascita:'',telefono:'',email:'',indirizzo:'',citta:'',web:'',patenti:'',about:'',interessi:'',competenzeIntro:'',competenze:'',soft:'',edu:[],exp:[],cert:[],lang:[],privacy:true,privTxt:PRIV,file:''});
let S=BLANK();
try{const r=localStorage.getItem('cv-draft-v1');if(r)S=Object.assign(BLANK(),JSON.parse(r))}catch(e){}
let saveT;const persist=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem('cv-draft-v1',JSON.stringify(S))}catch(e){}},300)};

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const br=s=>esc(s).replace(/\n/g,'<br>');
const filled=o=>Object.values(o).some(x=>String(x).trim());

/* ---------- Render del CV ---------- */
let EXP=false;
const NOPH=()=>EXP||S.ex===false;
const f=k=>{const x=String(S[k]||'').trim();if(x)return{t:x,ph:false};return NOPH()?null:{t:P[k]||'',ph:true}};
const h=k=>{const r=f(k);return r?`<span class="${r.ph?'ph':''}">${br(r.t)}</span>`:''};
const L=k=>{const a=S[k].filter(filled);if(a.length)return{a,ph:false};return NOPH()?null:{a:P[k],ph:true}};
const lines=k=>{const a=String(S[k]||'').split('\n').map(x=>x.trim()).filter(Boolean);if(a.length)return{a,ph:false};return NOPH()?null:{a:P[k].split('\n'),ph:true}};
const sec=(t,body,ph)=>body?`<section class="s${ph?' ph':''}"><h3>${t}</h3><div>${body}</div></section>`:'';
const item=(w,hd,org,ds)=>`<div class="it">${w?`<span class="when">${esc(w)}</span>`:''}<div>${hd?`<p class="hd">${esc(hd)}</p>`:''}${org?`<p class="org">${esc(org)}</p>`:''}${ds?`<p class="ds">${br(ds)}</p>`:''}</div></div>`;

const R={
  name(){const n=f('nome'),c=f('cognome');if(!n&&!c)return'';const ph=(!n||n.ph)&&(!c||c.ph);return`<h1 class="${ph?'ph':''}">${esc([n?.t,c?.t].filter(Boolean).join(' '))}</h1>`},
  role(){const r=f('titolo');return r?`<p class="role${r.ph?' ph':''}">${esc(r.t)}</p>`:''},
  pic(){if(!S.showPhoto)return'';if(S.photo&&/^data:image\/[a-z]+;base64,[A-Za-z0-9+\/]+=*$/.test(S.photo))return`<div class="pic" style="background-image:url('${S.photo}')"></div>`;return NOPH()?'':`<div class="pic ph" style="color:var(--l)">${svg('user',1.4).replace('<svg','<svg width="45%" height="45%"')}</div>`},
  contacts(){
    const addr=[S.indirizzo,S.citta].map(x=>String(x||'').trim()).filter(Boolean).join('\n');
    const rows=[['tel','telefono'],['mail','email'],['pin','__addr'],['web','web'],['cake','nascita'],['car','patenti']].map(([ic,k])=>{
      let r;if(k==='__addr'){r=addr?{t:addr,ph:false}:NOPH()?null:{t:P.indirizzo+'\n'+P.citta,ph:true}}else r=f(k);
      if(!r)return'';const t=k==='nascita'?'Nato/a il '+r.t:r.t;
      return`<li class="${r.ph?'ph':''}"><span class="ic">${svg(ic)}</span><span>${br(t)}</span></li>`}).join('');
    return rows?`<ul class="ct">${rows}</ul>`:''},
  about(t='Su di me'){const r=f('about');return r?sec(t,`<p>${br(r.t)}</p>`,r.ph):''},
  edu(){const r=L('edu');return r?sec('Istruzione e formazione',r.a.map(o=>item(o.periodo,o.titolo,o.istituto,o.desc)).join(''),r.ph):''},
  exp(){const r=L('exp');return r?sec('Esperienze lavorative',r.a.map(o=>item(o.periodo,o.ruolo,o.azienda,o.desc)).join(''),r.ph):''},
  cert(){const r=L('cert');return r?sec('Certificazioni e attestati',r.a.map(o=>item(o.anno,o.titolo,o.ente,'')).join(''),r.ph):''},
  skills(tags){const i=f('competenzeIntro');const r=lines('competenze'),s=lines('soft');if(!r&&!s&&!i)return'';
    const ph=(!r||r.ph)&&(!s||s.ph)&&(!i||i.ph);
    let b='';if(i)b+=`<p style="margin-bottom:8px;text-align:justify"${i.ph&&!ph?' class="ph"':''}>${br(i.t)}</p>`;
    if(r)b+=`<ul class="bl${r.ph&&!ph?' ph':''}">${r.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
    if(s)b+=`<p class="hd${s.ph&&!ph?' ph':''}" style="margin:12px 0 6px">Competenze trasversali</p><ul class="${tags?'tags':'bl'}${s.ph&&!ph?' ph':''}">${s.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
    return sec('Capacità e competenze',b,ph)},
  lang(){const r=L('lang');return r?sec('Lingue',`<ul class="lang">${r.a.map(o=>{const n=LV[o.livello]||0;return`<li><b>${esc(o.lingua)}</b><span style="display:flex;gap:8px;align-items:center">${esc(o.livello)}<span class="dots">${[1,2,3,4,5,6].map(j=>`<i class="${j<=n?'on':''}"></i>`).join('')}</span></span></li>`}).join('')}</ul>`,r.ph):''},
  int(){const r=f('interessi');return r?sec('Interessi',`<p>${br(r.t)}</p>`,r.ph):''},
  priv(){return S.privacy&&S.privTxt.trim()?`<p class="priv">${br(S.privTxt)}</p>`:''}
};
const LAY={
  classic:()=>`<aside>${R.pic()}${(c=>c?`<section class="s"><h3>Contatti e patenti</h3>${c}</section>`:'')(R.contacts())}${R.about()}${R.lang()}${R.int()}</aside><main>${R.name()}${R.role()}<i class="bar"></i>${R.edu()}${R.skills()}${R.exp()}${R.cert()}${R.priv()}</main>`,
  modern:()=>`<header>${R.pic()}<div>${R.name()}${R.role()}${R.contacts()}</div></header><div class="cols"><div>${R.about('Profilo')}${R.exp()}${R.edu()}${R.cert()}</div><div>${R.skills(true)}${R.lang()}${R.int()}</div></div>${R.priv()}`,
  minimal:()=>`<header>${R.pic()}<div class="nm">${R.name()}${R.role()}</div><div>${R.contacts()}</div></header>${R.about('Profilo')}${R.exp()}${R.edu()}${R.skills(true)}${R.cert()}${R.lang()}${R.int()}${R.priv()}`,
  elegant:()=>`<header>${R.pic()}${R.name()}${R.role()}${R.contacts()}</header>${R.about('Profilo')}${R.exp()}${R.edu()}<div class="two"><div>${R.skills()}</div><div>${R.lang()}${R.int()}</div></div>${R.cert()}${R.priv()}`
};
const cvHTML=exp=>{EXP=exp;const p=PAL[S.pal]||PAL[0];const out=`<div class="cv ${TPL.some(t=>t.id===S.tpl)?S.tpl:'classic'}" style="--t:${p.t};--l:${p.l};--a:${p.a}">${(LAY[S.tpl]||LAY.classic)()}</div>`;EXP=false;return out};

/* Impaginazione: le sezioni restano intere; quelle troppo lunghe si dividono solo tra una voce e l'altra, con il titolo ripetuto */
function paginate(cv){
  const sc=cv.getBoundingClientRect().height/cv.offsetHeight||1;
  const pos=el=>{const a=cv.getBoundingClientRect().top,r=el.getBoundingClientRect();return[(r.top-a)/sc,(r.bottom-a)/sc]};
  const cross=(t,b)=>Math.floor(t/PAGE)!==Math.floor((b-1)/PAGE);
  const push=(el,t)=>{el.style.marginTop=((parseFloat(el.style.marginTop)||0)+(Math.floor(t/PAGE)+1)*PAGE-t+40)+'px'};
  for(const s of cv.querySelectorAll('.s')){
    const[t,b]=pos(s);if(!cross(t,b))continue;
    if(b-t<=PAGE*.6){push(s,t);continue}
    const h=s.querySelector('h3'),first=s.querySelector('.it,li,div>p');
    if(h&&first){const[ht]=pos(h),[,fb]=pos(first);if(cross(ht,fb)){push(s,t);continue}}
    for(const el of s.querySelectorAll('.it,li,div>p')){
      const[et,eb]=pos(el);if(!cross(et,eb)||eb-et>PAGE*.6)continue;
      if(h&&(el.classList.contains('it')||el.matches('div>p'))){const c=document.createElement('h3');c.className='cont';c.innerHTML=h.innerHTML+' <span>(segue)</span>';el.before(c);push(c,et)}
      else push(el,et)}
  }
  for(const el of cv.querySelectorAll('.priv')){const[t,b]=pos(el);if(cross(t,b))push(el,t)}
  const pages=Math.max(1,Math.ceil((cv.offsetHeight-2)/PAGE));
  cv.style.minHeight=pages*PAGE+'px';return pages;
}

/* ---------- Anteprima ---------- */
const paper=document.getElementById('paper'),wrap=document.getElementById('wrap'),pinfo=document.getElementById('pinfo');
let rq=0;
function preview(){cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{
  paper.innerHTML=cvHTML(false);const cv=paper.firstElementChild;
  paper.style.transform='none';const n=paginate(cv);
  for(let i=1;i<n;i++)paper.insertAdjacentHTML('beforeend',`<div class="pb" style="top:${i*PAGE}px"><span>Pagina ${i+1}</span></div>`);
  pinfo.textContent=`Anteprima A4 · ${n} ${n>1?'pagine':'pagina'}`;fit();const hn=document.querySelector('.prev .hint');if(hn)hn.style.visibility=S.ex===false?'hidden':'visible'})}
function fit(){const w=wrap.clientWidth,s=Math.min(1,w/794),cv=paper.firstElementChild;if(!cv)return;
  paper.style.transform=`scale(${s})`;paper.style.left=Math.max(0,(w-794*s)/2)+'px';wrap.style.height=cv.offsetHeight*s+'px'}
const ro=new ResizeObserver(fit);ro.observe(wrap);
function applyAccent(){const p=PAL[S.pal]||PAL[0];const r=document.documentElement.style;r.setProperty('--a',p.a);r.setProperty('--t',p.t);r.setProperty('--l',p.l)}

/* ---------- Modulo a passi ---------- */
const STEPS=[
  {n:'Modello',t:'Scegli il modello',d:'Puoi cambiarlo in qualsiasi momento: i dati restano.'},
  {n:'Dati personali',t:'Dati personali e contatti',d:'Lascia vuoto ciò che non vuoi mostrare: nel PDF non comparirà.'},
  {n:'Profilo',t:'Su di te',d:'Poche righe che raccontano chi sei e cosa cerchi.'},
  {n:'Istruzione',t:'Istruzione e formazione',d:'Dal titolo più recente al più vecchio.'},
  {n:'Esperienze',t:'Esperienze lavorative',d:'Anche stage, PCTO, lavori stagionali e volontariato.'},
  {n:'Competenze',t:'Capacità e competenze',d:'Una competenza per riga.'},
  {n:'Certificazioni',t:'Certificazioni e attestati',d:'Corsi, certificati linguistici, premi e riconoscimenti.'},
  {n:'Lingue',t:'Lingue',d:'Livelli secondo il Quadro comune europeo (A1–C2).'},
  {n:'Scarica',t:'Controlla e scarica',d:'Ultimi dettagli, poi salva il tuo curriculum in PDF.'}
];
const LISTS={
  edu:{lbl:'titolo di studio',head:o=>o.titolo||o.istituto,f:[['periodo','Periodo','Anno inizio – anno fine'],['istituto','Scuola o istituto','Nome della scuola, città'],['titolo','Titolo di studio','Titolo conseguito o in corso',1],['desc','Dettagli','Indirizzo di studio, materie principali, voto finale…',1,'ta']]},
  exp:{lbl:'esperienza',head:o=>o.ruolo||o.azienda,f:[['periodo','Periodo','Mese anno – mese anno'],['ruolo','Ruolo','Ruolo o mansione'],['azienda','Azienda e luogo','Nome dell\'azienda, città',1],['desc','Attività svolte','Cosa facevi, risultati ottenuti…',1,'ta']]},
  cert:{lbl:'certificazione',head:o=>o.titolo,f:[['anno','Anno','Anno'],['ente','Ente','Ente o organizzazione'],['titolo','Titolo','Nome del corso, certificato o premio',1]]},
  lang:{lbl:'lingua',head:o=>o.lingua,f:[['lingua','Lingua','Nome della lingua'],['livello','Livello','',0,'sel']]}
};
let step=0;
try{step=Math.min(8,+sessionStorage.getItem('cv-step')||0)}catch(e){}
const pane=document.getElementById('pane'),stepsEl=document.getElementById('steps');

const fld=(k,l,ph,o={})=>`<div class="f"${o.full?'':''}><label for="i-${k}">${l}</label>${o.ta?`<textarea id="i-${k}" data-k="${k}" placeholder="${esc(ph)}" rows="${o.rows||4}">${esc(S[k])}</textarea>`:`<input id="i-${k}" data-k="${k}" type="${o.type||'text'}" placeholder="${esc(ph)}" value="${esc(S[k])}" ${o.ac?`autocomplete="${o.ac}"`:''}>`}${o.hint?`<small>${o.hint}</small>`:''}</div>`;

function listUI(key){const c=LISTS[key];
  return S[key].map((o,i)=>{const half=c.f.filter(x=>!x[3]),full=c.f.filter(x=>x[3]);
    const inp=([k,l,ph,_,t])=>{const id=`l-${key}-${i}-${k}`;
      const el=t==='ta'?`<textarea id="${id}" data-l="${key}" data-i="${i}" data-f="${k}" placeholder="${esc(ph)}" rows="3">${esc(o[k])}</textarea>`
       :t==='sel'?`<select id="${id}" data-l="${key}" data-i="${i}" data-f="${k}">${LEV.map(v=>`<option${o[k]===v?' selected':''}>${v}</option>`).join('')}<option value=""${o[k]?'':' selected'}>Non indicato</option></select>`
       :`<input id="${id}" data-l="${key}" data-i="${i}" data-f="${k}" placeholder="${esc(ph)}" value="${esc(o[k])}">`;
      return`<div class="f"><label for="${id}">${l}</label>${el}</div>`};
    return`<div class="card"><div class="ch"><b>${esc(c.head(o)||'Nuova voce')}</b>
      <button class="ib" type="button" data-mv="${key}:${i}:-1" aria-label="Sposta su" ${i?'':'disabled'}>${svg('up')}</button>
      <button class="ib" type="button" data-mv="${key}:${i}:1" aria-label="Sposta giù" ${i<S[key].length-1?'':'disabled'}>${svg('down')}</button>
      <button class="ib" type="button" data-rm="${key}:${i}" aria-label="Elimina">${svg('del')}</button></div>
      <div class="row2">${half.map(inp).join('')}</div>${full.map(inp).join('')}</div>`}).join('')
  +`<button class="btn ghost" type="button" data-add="${key}">+ Aggiungi ${c.lbl}</button>`}

function checklist(){const items=[['Nome e cognome',S.nome||S.cognome],['Contatti',S.email||S.telefono],['Profilo',S.about],['Istruzione',S.edu.some(filled)],['Esperienze',S.exp.some(filled)],['Competenze',S.competenze||S.soft],['Lingue',S.lang.some(filled)]];
  return`<ul class="check">${items.map(([n,ok])=>`<li class="${ok?'y':''}">${n}${ok?'':' — da completare (facoltativo)'}</li>`).join('')}</ul>`}

function body(){
  switch(step){
  case 0:return`<p class="lbl" style="margin:0 0 10px">Modello</p><div class="tpls">${TPL.map(t=>`<button type="button" class="tpl" data-tpl="${t.id}" aria-pressed="${S.tpl===t.id}"><div class="mini">${t.m}</div><b>${t.n}</b><span>${t.d}</span></button>`).join('')}</div>
    <p class="lbl" style="margin:0 0 10px">Colore</p><div class="sw">${PAL.map((p,i)=>`<button type="button" data-pal="${i}" aria-pressed="${S.pal===i}" aria-label="${p.n}" title="${p.n}" style="background:linear-gradient(135deg,${p.t} 50%,${p.a} 50%)"></button>`).join('')}</div>
    <label class="chk"><input type="checkbox" data-k="showPhoto" ${S.showPhoto?'checked':''}> Includi la foto nel curriculum</label>
    <div class="note"><p style="margin:0">Non sai da dove partire? Inserisci dati di esempio e poi sostituiscili con i tuoi.</p><button type="button" class="btn" id="sample" style="margin-top:10px">Compila con l'esempio</button>
    <div class="confirm" id="sc">I dati che hai già inserito verranno sostituiti. <button class="btn" type="button" id="scy">Sì, sostituisci</button><button class="btn" type="button" id="scn">Annulla</button></div></div>`;
  case 1:return`${S.showPhoto?`<div class="photo"><div class="av" id="av" style="${S.photo&&/^data:image\/[a-z]+;base64,[A-Za-z0-9+\/]+=*$/.test(S.photo)?`background-image:url('${S.photo}')`:''}">${S.photo?'':svg('user',1.5).replace('<svg','<svg width="34" height="34"')}</div><div><p class="lbl" style="margin:0 0 8px">Foto</p><div class="acts"><label class="btn" for="ph">${S.photo?'Cambia foto':'Carica foto'}</label>${S.photo?'<button class="btn" type="button" id="phx">Rimuovi</button>':''}</div><input type="file" id="ph" accept="image/*"></div></div>`:''}
    <div class="row2">${fld('nome','Nome','Il tuo nome',{ac:'given-name'})}${fld('cognome','Cognome','Il tuo cognome',{ac:'family-name'})}</div>
    ${fld('titolo','Titolo o qualifica','Es. diploma, laurea o professione',{hint:'Compare sotto il nome.'})}
    <div class="row2">${fld('telefono','Telefono','Numero di cellulare',{type:'tel',ac:'tel'})}${fld('email','Email','nome@esempio.it',{type:'email',ac:'email'})}</div>
    ${fld('indirizzo','Indirizzo','Via e numero civico',{ac:'street-address'})}
    <div class="row2">${fld('citta','CAP e città','CAP – Città')}${fld('nascita','Data di nascita','gg/mm/aaaa')}</div>
    <div class="row2">${fld('web','Sito o LinkedIn','Profilo LinkedIn o sito personale')}${fld('patenti','Patenti','Es. Patente B')}</div>`;
  case 2:return fld('about','Su di me','Descriviti in 3–5 frasi: carattere, passioni, obiettivi.',{ta:1,rows:7})+fld('interessi','Interessi e hobby','Sport, musica, volontariato…',{ta:1,rows:2});
  case 3:return listUI('edu');case 4:return listUI('exp');
  case 5:return fld('competenzeIntro','Introduzione (facoltativa)','Una frase che introduce le tue competenze',{ta:1,rows:3})+fld('competenze','Competenze professionali','Ciò che sai fare nel tuo settore\nStrumenti o attrezzature che sai usare\nAltre capacità pratiche',{ta:1,rows:6,hint:'Una per riga. Vale per qualsiasi settore: cucina, vendita, cura, edilizia, ufficio…'})+fld('soft','Competenze trasversali','Capacità relazionale\nCapacità organizzativa',{ta:1,rows:4,hint:'Una per riga.'});
  case 6:return listUI('cert');case 7:return listUI('lang');
  case 8:return`${checklist()}<label class="chk"><input type="checkbox" data-k="privacy" ${S.privacy?'checked':''}> Aggiungi l'autorizzazione al trattamento dei dati</label>
    ${S.privacy?fld('privTxt','Testo privacy','',{ta:1,rows:3}):''}
    ${fld('file','Nome del file','',{hint:'Senza estensione: aggiungiamo noi .pdf'})}
    <button class="btn pri" type="button" id="dl" style="width:100%;min-height:52px;font-size:16px">Scarica il curriculum in PDF</button>
    <p class="msg" id="msg" role="status"></p>
    <div style="border-top:1px solid var(--line);margin-top:18px;padding-top:14px"><p class="note" style="margin-bottom:12px">I dati restano salvati solo in questo browser. Se usi un computer condiviso (scuola, biblioteca, ufficio), dopo aver scaricato il CV cancellali.</p><button class="btn" type="button" id="reset">Cancella i miei dati e ricomincia</button>
    <div class="confirm" id="rc">Cancellare tutti i dati da questo dispositivo? <button class="btn" type="button" id="rcy" style="color:#a24a3f">Sì, cancella</button><button class="btn" type="button" id="rcn">Annulla</button></div></div>`;
  }}

function done(i){return[1,S.nome||S.cognome||S.email,S.about,S.edu.some(filled),S.exp.some(filled),S.competenze||S.soft,S.cert.some(filled),S.lang.some(filled),0][i]}
function draw(){
  stepsEl.innerHTML=STEPS.map((s,i)=>`<button type="button" data-go="${i}" class="${done(i)?'done':''}" ${i===step?'aria-current="step"':''}><i>${i+1}</i>${s.n}</button>`).join('');
  const s=STEPS[step];pane.innerHTML=`<h2>${s.t}</h2><p class="lead">${s.d}</p>${body()}`;
  if(step===8&&!S.file)document.getElementById('i-file').placeholder=fileName();
  document.getElementById('back').disabled=step===0;
  const nx=document.getElementById('next');nx.style.visibility=step===8?'hidden':'visible';nx.textContent=step===7?'Vai al download':'Avanti';
  stepsEl.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'center'});
  try{sessionStorage.setItem('cv-step',step)}catch(e){}
}
const go=i=>{step=Math.max(0,Math.min(8,i));draw();window.scrollTo({top:0});pane.scrollTop=0};
const update=()=>{persist();preview()};
const TXT=['nome','cognome','titolo','nascita','telefono','email','indirizzo','citta','web','patenti','about','interessi','competenzeIntro','competenze','soft'];
const hasData=()=>TXT.some(k=>String(S[k]||'').trim())||['edu','exp','cert','lang'].some(k=>S[k].some(filled));
const toastEl=document.getElementById('toast');let toastT;
const toast=t=>{toastEl.textContent=t;toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('on'),4000)};
function fillSample(){const keep={tpl:S.tpl,pal:S.pal,showPhoto:S.showPhoto,photo:S.photo};
  S=Object.assign(BLANK(),JSON.parse(JSON.stringify(P)),keep);update();go(1);
  toast('Esempio inserito: ora sostituisci i campi con i tuoi dati.')}

pane.addEventListener('input',e=>{const t=e.target;
  if(t.dataset.k){S[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;if(t.type==='checkbox'){draw()}update()}
  else if(t.dataset.l){S[t.dataset.l][+t.dataset.i][t.dataset.f]=t.value;const b=t.closest('.card').querySelector('.ch b');b.textContent=LISTS[t.dataset.l].head(S[t.dataset.l][+t.dataset.i])||'Nuova voce';update()}});
pane.addEventListener('change',e=>{const t=e.target;
  if(t.id==='ph'&&t.files[0]){const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const m=480,sc=Math.min(1,m/Math.min(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.photo=c.toDataURL('image/jpeg',.88);draw();update()};im.src=fr.result};fr.readAsDataURL(t.files[0])}
  else if(t.tagName==='SELECT'&&t.dataset.l){S[t.dataset.l][+t.dataset.i][t.dataset.f]=t.value;update()}});
pane.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tpl){S.tpl=d.tpl;draw();update()}
  else if(d.pal){S.pal=+d.pal;applyAccent();draw();update()}
  else if(d.add){const o={};LISTS[d.add].f.forEach(([k,,,,t])=>o[k]=t==='sel'?'B1':'');S[d.add].push(o);draw();update();
    const cards=pane.querySelectorAll('.card');cards[cards.length-1]?.querySelector('input')?.focus()}
  else if(d.rm){const[k,i]=d.rm.split(':');S[k].splice(+i,1);draw();update()}
  else if(d.mv){const[k,i,dir]=d.mv.split(':'),a=S[k],j=+i+ +dir;[a[+i],a[j]]=[a[j],a[+i]];draw();update()}
  else if(b.id==='sample'){if(hasData())document.getElementById('sc').classList.add('on');else fillSample()}
  else if(b.id==='scy')fillSample();
  else if(b.id==='scn')document.getElementById('sc').classList.remove('on');
  else if(b.id==='phx'){S.photo='';draw();update()}
  else if(b.id==='dl')askDonation(b);
  else if(b.id==='reset')document.getElementById('rc').classList.add('on');
  else if(b.id==='rcn')document.getElementById('rc').classList.remove('on');
  else if(b.id==='rcy'){wipeData();step=0;screen('home');toast('Dati cancellati da questo dispositivo.')}});
stepsEl.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
document.getElementById('back').onclick=()=>go(step-1);
document.getElementById('next').onclick=()=>go(step+1);
const app=document.getElementById('app'),vE=document.getElementById('vEdit'),vP=document.getElementById('vPrev');
const view=v=>{app.dataset.v=v;vE.setAttribute('aria-pressed',v==='edit');vP.setAttribute('aria-pressed',v==='prev');if(v==='prev')fit()};
const topEl=document.querySelector('.top');const ro2=new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',topEl.offsetHeight+'px'));ro2.observe(topEl);
vE.onclick=()=>view('edit');vP.onclick=()=>view('prev');
document.getElementById('goDl').onclick=()=>{view('edit');go(8)};

/* ---------- Importazione da PDF ---------- */
const PDFJS_SRC='lib/pdf.min.js',PDFJS_WK='lib/pdf.worker.min.js';
const loadScript=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error('script'));document.head.appendChild(s)});
let pdfReady=null;
/* Il "worker" di pdf.js viene caricato come script normale: così gira nella pagina stessa (i worker da altri siti sono bloccati) */
const loadPdfJs=()=>pdfReady||(pdfReady=(async()=>{if(!window.pdfjsWorker)await loadScript(PDFJS_WK);if(!window.pdfjsLib)await loadScript(PDFJS_SRC);window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WK;return window.pdfjsLib})().catch(e=>{pdfReady=null;throw e}));

const MON='(?:gen(?:naio)?|feb(?:braio|ruary)?|mar(?:zo|ch)?|apr(?:ile|il)?|mag(?:gio)?|giu(?:gno)?|lug(?:lio)?|ago(?:sto)?|set(?:tembre)?|ott(?:obre)?|nov(?:embre|ember)?|dic(?:embre)?|jan(?:uary)?|may|june?|july?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|dec(?:ember)?)\\.?';
const DT=`(?:(?:\\d{1,2}\\s*[\\/.-]\\s*){0,2}|${MON}\\s+)?(?:19|20)\\d{2}`;
const DATE_RE=new RegExp(`^(?:dal\\s+|da\\s+)?${DT}(?:\\s*(?:[-–—/]|al|a)\\s*(?:${DT}|oggi|presente|in corso|attuale|today|present|now))?(?=\\s*(?:[|:–—,-]|$)|\\s)`,'i');
const BUL=/^[•●▪◦■□·\-–*>✓✔➢►‣⁃]\s*/;
const HEADS=[
  ['lang',/^(lingu|conoscenz[ae] linguistic|competenz[ae] linguistic|language)/],
  ['soft',/^(competenz[ae] (trasversal|relazional|personal|organizzativ|comunicativ|social)|capacita (relazional|organizzativ|comunicativ|personal)|soft skill)/],
  ['skills',/^(capacita|competenz|skill|conoscenz[ae] (informatic|tecnic)|abilita|hard skill)/],
  ['edu',/^(istruzion|formazion|studi|titol[oi] di studio|percorso (scolastic|formativ|di studi)|education)/],
  ['exp',/^(esperienz|lavor|attivita (lavorativ|professional)|occupazion|work|experience|carriera|tirocini|stage)/],
  ['cert',/^(certificaz|attestat|cors[oi]|premi|riconosciment|qualifich|award)/],
  ['about',/^(su di me|profilo|chi sono|about|presentazion|obiettiv|sommario|summary)/],
  ['int',/^(interess|hobby|passion|tempo libero|attivita extra)/],
  ['contacts',/^(contatt|recapit|dati personali|informazioni personali|patent|anagrafic)/],
  ['priv',/^(privacy|trattamento dei dati|autorizzazione al trattamento)/]
];
const PRIV_RE=/autorizzo il trattamento|trattamento dei (miei )?dati|d\.?\s?lgs\.?\s?(n\.?\s?)?196|2016\/679|\bgdpr\b/i;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const titleCase=s=>s.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
const lower0=s=>/^[a-zà-ÿ(]/.test(s);
const joinTxt=a=>a.reduce((o,t)=>!o?t:/[a-zà-ÿ]-$/.test(o)&&lower0(t)?o.slice(0,-1)+t:o+' '+t,'').replace(/\s+/g,' ').trim();
const median=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[b.length>>1]:10};

function toLines(items){
  const L=[];
  for(const it of [...items].sort((a,b)=>a.y-b.y||a.x-b.x)){
    let ln=null;for(let i=L.length-1;i>=0&&i>=L.length-4;i--){if(Math.abs(L[i].y-it.y)<Math.max(it.size,L[i].size)*.6){ln=L[i];break}}
    if(!ln){ln={y:it.y,size:it.size,its:[]};L.push(ln)}ln.its.push(it);ln.size=Math.max(ln.size,it.size)}
  return L.map(l=>{const a=l.its.sort((p,q)=>p.x-q.x);let t='',prev=null;
    for(const it of a){if(prev){const gap=it.x-(prev.x+prev.w);t+=gap>l.size*2.2?' | ':gap>l.size*.12?' ':''}t+=it.s;prev=it}
    t=t.replace(/\s+/g,' ').replace(/\s*\|\s*(\|\s*)+/g,' | ').trim();
    return{t,x:a[0].x,r:Math.max(...a.map(i=>i.x+i.w)),y:l.y,size:l.size}}).filter(l=>l.t);
}
function isHeading(l,body){const n=norm(l.t);if(!n||n.length>60||/@|\d{4}/.test(l.t))return null;
  const key=(HEADS.find(([,re])=>re.test(n))||[])[0];
  const big=l.size>=body*1.22,caps=l.t===l.t.toUpperCase()&&/[A-Z]/.test(l.t)&&n.length<=40,colon=/:$/.test(l.t)&&n.length<=40;
  if(key&&(big||caps||colon))return key;
  if(big&&n.split(' ').length<=6)return'other';return null}

async function readPdf(file){
  const pdfjs=await loadPdfJs();
  const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
  /* PDF creato con questa app: ripristino completo */
  try{const m=await doc.getMetadata();const k=m&&m.info&&(m.info.Keywords||'');if(k.startsWith('CREACV1:')){return{full:JSON.parse(decodeURIComponent(escape(atob(k.slice(8)))))}}}catch(e){}
  const pages=[];let chars=0;
  for(let p=1;p<=Math.min(doc.numPages,4);p++){const pg=await doc.getPage(p),vp=pg.getViewport({scale:1}),tc=await pg.getTextContent();
    const items=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>{const[a,b,c,d,e,f]=i.transform;return{s:i.str,x:e,y:vp.height-f,w:i.width,size:Math.round(Math.hypot(c,d)*10)/10||10}});
    chars+=items.reduce((n,i)=>n+i.s.trim().length,0);pages.push({pg,vp,items})}
  if(chars<40)return{scan:true};
  const body=median(pages.flatMap(p=>p.items.map(i=>i.size)));
  /* righe in ordine di lettura, separando le due colonne se il CV ne ha */
  const lines=[];
  pages.forEach((P,pi)=>{const W=P.vp.width,its=P.items,bins=new Array(Math.ceil(W/2)+1).fill(0);
    for(const it of its)for(let b=Math.floor(it.x/2);b<=Math.floor((it.x+it.w)/2)&&b<bins.length;b++)bins[b]++;
    const thr=Math.max(1,Math.round(its.length*.02));let best=null,run=null;
    for(let b=Math.floor(W*.18/2);b<=Math.floor(W*.7/2);b++){if(bins[b]<=thr){run=run||{s:b,e:b};run.e=b;if(!best||run.e-run.s>best.e-best.s)best={...run}}else run=null}
    let groups=[its];
    if(best&&(best.e-best.s)*2>=10){const g=(best.s+best.e+1);const Lf=its.filter(i=>i.x+i.w<=g+1),R=its.filter(i=>!(i.x+i.w<=g+1));
      const hl=toLines(Lf).some(l=>isHeading(l,body)),hr=toLines(R).some(l=>isHeading(l,body));if(hl&&hr)groups=[Lf,R]}
    groups.forEach((g,gi)=>toLines(g).forEach(l=>lines.push({...l,pg:pi,col:gi})))});
  const out={edu:[],exp:[],cert:[],lang:[]},found=new Set(),other=[];
  /* contatti, ovunque si trovino */
  for(const l of lines){let t=l.t,used=false;const take=(re,k,fn)=>{if(out[k])return;const m=t.match(re);if(m){out[k]=fn?fn(m):m[0].trim();t=t.replace(m[0],' ');used=true}};
    take(/[\w.+-]+@[\w-]+(\.[\w-]+)+/,'email');
    if(!out.telefono){const m=t.match(/(?:\+|00)?\d[\d .\/-]{7,}\d/);if(m&&m[0].replace(/\D/g,'').length>=9&&!DATE_RE.test(t.trim())){out.telefono=m[0].trim();t=t.replace(m[0],' ');used=true}}
    take(/\b(?:https?:\/\/|www\.)\S+|\b(?:linkedin|github)\.com\/\S+/i,'web');
    take(/(?:nat[oa]\b[^\d]{0,30}|data di nascita:?\s*|nascita:?\s*)(\d{1,2}\s*[\/.-]\s*\d{1,2}\s*[\/.-]\s*\d{2,4}|\d{1,2}\s+\p{L}+\s+\d{4})/iu,'nascita',m=>m[1]);
    if(!out.patenti&&/\bpatent[ei]\b/i.test(t)&&t.length<50&&!isHeading(l,body)){out.patenti=cap(t.replace(/^[^\p{L}]+/u,'').trim());t='';used=true}
    if(!out.indirizzo&&/\b(via|viale|v\.le|piazza|p\.zza|piazzale|corso|c\.so|largo|vicolo|strada|contrada|localit[aà]|loc\.)\s+\S/i.test(t)&&t.length<70){out.indirizzo=t.replace(/^(indirizzo|residenza)\s*:?\s*/i,'').trim();t='';used=true}
    if(!out.citta&&/\b\d{5}\b/.test(t)&&/\p{L}{3}/u.test(t)&&t.length<45&&!DATE_RE.test(t)){out.citta=t.replace(/^(citt[aà]|cap)\s*:?\s*/i,'').trim();t='';used=true}
    if(used){const rest=t.replace(/\b(tel(efono)?|cell(ulare)?|e-?mail|mail|sito|web|linkedin|nato|nata|il)\b\.?:?/gi,'').replace(/[|,;:·•\-–\s]+/g,' ').trim();l.used=rest.length<3}}
  /* nome e titolo */
  const first=lines.filter(l=>l.pg===0&&!l.used);
  const nameL=first.filter(l=>{const h=isHeading(l,body);return!h||h==='other'}).filter(l=>!/[\d@]/.test(l.t)&&l.t.split(/\s+/).length<=4&&l.t.length<=40).sort((a,b)=>b.size-a.size)[0];
  if(nameL&&nameL.size>=body*1.3&&!(HEADS.some(([,re])=>re.test(norm(nameL.t))))){nameL.used=true;let nm=nameL.t;if(nm===nm.toUpperCase())nm=titleCase(nm);const w=nm.split(/\s+/);out.nome=w[0];out.cognome=w.slice(1).join(' ');
    const i=lines.indexOf(nameL),nx=lines[i+1];
    if(nx&&!nx.used&&nx.pg===0&&nx.col===nameL.col&&!isHeading(nx,body)&&nx.t.length<=80&&nx.size<nameL.size&&nx.y-nameL.y<nameL.size*3){out.titolo=nx.t;nx.used=true}}
  /* sezioni */
  const B={pre:[]};let cur='pre';
  for(const l of lines){if(l.used)continue;const h=isHeading(l,body);
    if(h){cur=h;if(h==='other')other.push(l.t);found.add(h);B[cur]=B[cur]||[];continue}
    if(PRIV_RE.test(l.t)&&cur!=='priv'){cur='priv';B.priv=B.priv||[]}
    (B[cur]=B[cur]||[]).push(l)}
  const merge=(arr,fill)=>{const mr=Math.max(0,...arr.map(l=>l.r));const o=[];
    for(const l of arr){const p=o[o.length-1];
      if(p&&!DATE_RE.test(l.t)&&!BUL.test(l.t)&&(lower0(l.t)||(fill&&p.r>=mr-25&&!/[.:;!?]$/.test(p.t)&&Math.abs(l.x-p.x)<4))){p.t=joinTxt([p.t,l.t]);p.r=l.r}
      else o.push({...l})}return o};
  const entries=arr=>{const E=[];let c=null;
    for(const l of merge(arr,true)){const m=l.t.match(DATE_RE);
      if(m){c={periodo:cap(m[0].replace(/\s*[-–—]\s*/,' – ').trim()),rest:[]};E.push(c);const r=l.t.slice(m[0].length).replace(/^[\s|:–—,-]+/,'').trim();if(r)c.rest.push(r)}
      else{if(!c){c={periodo:'',rest:[]};E.push(c)}c.rest.push(l.t.replace(BUL,''))}}return E};
  for(const e of entries(B.edu||[])){let[ist='',tit='',...d]=e.rest;
    if(/diplom|laurea|master|qualifica|licenza|dottorato/i.test(ist)&&!/diplom|laurea|master|qualifica|licenza|dottorato/i.test(tit)){[ist,tit]=[tit,ist]}
    let desc=d.join(' ');
    if(tit.length>70){const m=tit.slice(15).match(/\s+con\s+|,\s+|\s+presso\s+/);if(m){const k=15+m.index;desc=joinTxt([cap(tit.slice(k+m[0].length).trim()),desc]);tit=tit.slice(0,k)}}
    out.edu.push({periodo:e.periodo,istituto:ist,titolo:tit,desc})}
  for(const e of entries(B.exp||[])){let[a='',b='',...d]=e.rest,ruolo=a,az=b,desc=d.join(' ');
    const m=a.match(/(?:\bcome|in qualit[aà] di|ruolo(?: di)?:?|mansione:?)\s+(.+?)(?:\s+(?:presso|in un[oa']?|nel|nella|nello|all'interno d[ie]l?)\s+(.+))?$/i);
    if(m){ruolo=cap(m[1].replace(/[,.]$/,''));az=cap(m[2]||'');desc=joinTxt([b,desc])}
    else if(a.length>70){desc=joinTxt([a,b,desc]);ruolo='';az=''}
    out.exp.push({periodo:e.periodo,ruolo,azienda:az,desc})}
  for(const e of entries(B.cert||[])){let t=joinTxt(e.rest),ente='';const k=t.lastIndexOf(', ');
    if(k>15){const a=t.slice(k+2);if(/^\p{Lu}/u.test(a)&&a.split(/\s+/).length<=6){ente=a;t=t.slice(0,k)}}
    out.cert.push({anno:e.periodo,titolo:t,ente})}
  const LVL=[[/madrelingua|nativ[oa]|mother/i,'Madrelingua'],[/\bc2\b/i,'C2'],[/\bc1\b|ottim[oa]|avanzat[oa]|fluente|fluent/i,'C1'],[/\bb2\b|buon[oa]|intermedi[oa]/i,'B2'],[/\bb1\b|discret[oa]/i,'B1'],[/\ba2\b|scolastic[oa]|elementare/i,'A2'],[/\ba1\b|\bbase\b|basic/i,'A1']];
  for(const l of B.lang||[])for(const part of l.t.split(/[;•]|,(?![^(]*\))/)){const p=part.trim();if(!p)continue;
    const lv=LVL.find(([re])=>re.test(p));let name=p.split(/[:(|–—-]|\s+(?=livello|madrelingua|nativ|[abc][12]\b|ottim|buon|discret|scolastic|base|fluent|avanzat|intermed|elementare)/i)[0].replace(/^[^\p{L}]+/u,'').trim();
    const prev=out.lang[out.lang.length-1];
    if(!name){if(lv&&prev&&!prev.livello)prev.livello=lv[1];continue}
    if(name.length>25)continue;
    if(!lv&&/^(livello|comprensione|parlato|scritto)/i.test(name))continue;
    out.lang.push({lingua:cap(name),livello:lv?lv[1]:''})}
  const listOf=arr=>{const L=merge(arr,false),bx=Math.min(...L.map(l=>l.x)),items=[],intro=[];
    for(const l of L){const isB=BUL.test(l.t),t=l.t.replace(BUL,'').trim(),ind=l.x>bx+6;
      if(isB||ind)items.push(t);else if(!items.length)intro.push(t);else items.push(t)}
    if(!items.length&&intro.length>1&&intro.every(t=>t.length<=70))return{intro:'',items:intro};
    return{intro:joinTxt(intro),items}};
  if(B.skills){const s=listOf(B.skills);out.competenzeIntro=s.intro;out.competenze=s.items.join('\n')}
  if(B.soft){const s=listOf(B.soft);out.soft=[s.intro,...s.items].filter(Boolean).join('\n')}
  if(B.about)out.about=joinTxt(merge(B.about,true).map(l=>l.t));
  if(B.int){const a=B.int.map(l=>l.t.replace(BUL,''));out.interessi=a.every(t=>t.length<=40)?a.join(', '):joinTxt(a)}
  if(B.priv){out.privTxt=joinTxt(B.priv.map(l=>l.t));out.privacy=true}
  const pre=(B.pre||[]).map(l=>l.t).filter(t=>t.length>100);if(!out.about&&pre.length)out.about=joinTxt(pre);
  out.photo=await findPhoto(pdfjs,pages[0]).catch(()=>'');
  out.__other=other;
  return{data:out};
}

/* Foto: cerca l'immagine "da ritratto" più grande nella prima pagina e la ritaglia dal rendering */
async function findPhoto(pdfjs,P){
  const ops=await P.pg.getOperatorList(),O=pdfjs.OPS,U=pdfjs.Util;let ctm=[1,0,0,1,0,0];const st=[],cand=[];
  for(let i=0;i<ops.fnArray.length;i++){const fn=ops.fnArray[i],a=ops.argsArray[i];
    if(fn===O.save)st.push(ctm);else if(fn===O.restore)ctm=st.pop()||ctm;
    else if(fn===O.transform)ctm=U.transform(ctm,a);
    else if(fn===O.paintFormXObjectBegin){st.push(ctm);if(a&&a[0])ctm=U.transform(ctm,a[0])}
    else if(fn===O.paintFormXObjectEnd)ctm=st.pop()||ctm;
    else if(fn===O.paintImageXObject||fn===O.paintJpegXObject||fn===O.paintInlineImageXObject){
      const pts=[[0,0],[1,0],[0,1],[1,1]].map(p=>U.applyTransform(p,ctm)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
      const r=P.vp.convertToViewportRectangle([Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]);
      const x=Math.min(r[0],r[2]),y=Math.min(r[1],r[3]),w=Math.abs(r[2]-r[0]),h=Math.abs(r[3]-r[1]),A=w*h/(P.vp.width*P.vp.height);
      if(A>.006&&A<.25&&w/h>.6&&w/h<1.7)cand.push({x,y,w,h,A})}}
  if(!cand.length)return'';const b=cand.sort((p,q)=>q.A-p.A)[0];
  const sc=2.5,vp=P.pg.getViewport({scale:sc}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
  await P.pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
  const side=Math.min(480,Math.round(Math.max(b.w,b.h)*sc)),o=document.createElement('canvas');o.width=Math.round(side*b.w/Math.max(b.w,b.h));o.height=Math.round(side*b.h/Math.max(b.w,b.h));
  o.getContext('2d').drawImage(c,b.x*sc,b.y*sc,b.w*sc,b.h*sc,0,0,o.width,o.height);
  return o.toDataURL('image/jpeg',.9);
}

/* ---------- Esportazione PDF ---------- */
let DL=null;
(async()=>{try{if(window.claude&&window.claude.use)DL=await window.claude.use('downloads')}catch(e){DL=null}})();
const fileName=()=>{const n=[S.nome,S.cognome].map(x=>String(x||'').trim()).filter(Boolean).join(' ');return'CV '+(n||'curriculum')};
/* Livello di testo per i software di selezione (ATS): ogni riga del CV, nella stessa posizione, come testo invisibile sotto l'immagine */
const WIN='€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ';
const winAnsi=t=>[...t].map(c=>c.charCodeAt(0)<256||WIN.includes(c)?c:(c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\xff]/g,'')||'')).join('');
function collectText(cv){const base=cv.getBoundingClientRect(),out=[],rng=document.createRange();
  const tw=document.createTreeWalker(cv,NodeFilter.SHOW_TEXT);let n;
  while((n=tw.nextNode())){const t=n.nodeValue;if(!t||!t.trim())continue;const el=n.parentElement,cs=getComputedStyle(el);
    if(cs.visibility==='hidden'||cs.display==='none')continue;const fs=parseFloat(cs.fontSize)||12;let line=null,m;const re=/\S+/g;
    while((m=re.exec(t))){rng.setStart(n,m.index);rng.setEnd(n,m.index+m[0].length);const r=rng.getClientRects()[0];if(!r||!r.width)continue;
      const x=r.left-base.left,top=r.top-base.top;
      if(line&&Math.abs(top-line.top)<r.height*.5&&x>=line.r-1){line.t+=' '+m[0];line.r=x+r.width}
      else{if(line)out.push(line);line={t:m[0],x,top,r:x+r.width,h:r.height,fs}}}
    if(line)out.push(line)}
  return out}
function addTextLayer(pdf,lines,pages){const PX=210/794,PT=595.28/794;pdf.setFont('helvetica','normal');
  for(const l of lines){const p=Math.min(pages-1,Math.max(0,Math.floor((l.top+l.h/2)/PAGE)));const str=winAnsi(l.t).trim();if(!str)continue;
    const size=Math.max(4,l.fs*PT);pdf.setPage(p+1);pdf.setFontSize(size);
    const yb=(l.top-p*PAGE)+l.h/2+l.fs*.33,w=pdf.getTextWidth(str),target=(l.r-l.x)*PX;
    pdf.text(str,l.x*PX,yb*PX,{renderingMode:'invisible',horizontalScale:w>0?Math.min(4,Math.max(.25,target/w)):1})}}
async function exportPdf(btn){
  const msg=document.getElementById('msg');const say=(t,c='')=>{msg.textContent=t;msg.className='msg '+c};
  if(!window.html2canvas||!window.jspdf){say('Gli strumenti per il PDF non si sono caricati. Ricarica la pagina e riprova.','err');return}
  btn.classList.add('busy');const lbl=btn.textContent;btn.textContent='Creo il PDF…';say('Preparo il PDF…');
  const box=document.createElement('div');box.style.cssText='position:fixed;left:-10000px;top:0;width:794px;pointer-events:none';
  try{
    await document.fonts.ready;
    box.innerHTML=cvHTML(true);document.body.appendChild(box);const cv=box.firstElementChild;
    const pages=paginate(cv);
    const txt=collectText(cv);
    const can=await html2canvas(cv,{scale:2.5,backgroundColor:'#ffffff',logging:false,useCORS:true,windowWidth:900});
    const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
    const sh=Math.round(can.height/pages);
    for(let p=0;p<pages;p++){const c=document.createElement('canvas');c.width=can.width;c.height=sh;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,sh);x.drawImage(can,0,p*sh,can.width,sh,0,0,can.width,sh);
      if(p)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.94),'JPEG',0,0,210,297,undefined,'FAST')}
    try{addTextLayer(pdf,txt,pages)}catch(e){}
    const name=(String(S.file||'').trim()||fileName()).replace(/[^\p{L}\p{N} ._-]/gu,'').trim()+'.pdf';
    /* nel PDF si salvano solo i dati del CV: niente foto se l'utente ha scelto di non mostrarla, niente nome file */
    const snap={...S};delete snap.file;if(!S.showPhoto)snap.photo='';
    pdf.setProperties({title:name.replace(/\.pdf$/,''),subject:'Curriculum creato con FreeForAllCV',creator:'FreeForAllCV (freeforallcv.it)',keywords:'CREACV1:'+btoa(unescape(encodeURIComponent(JSON.stringify(snap))))});
    const blob=pdf.output('blob');
    if(DL){
      try{await DL.save({filename:name,data:blob});say('Fatto! Il PDF è stato salvato.','ok')}
      catch(err){const c=err&&err.code;
        say(c==='declined'?'Download annullato. Puoi riprovare quando vuoi.':c==='rate_limited'?'C\'è già una richiesta aperta: attendi un attimo e riprova.':c==='host_unavailable'?'Questa app non può salvare file: apri la pagina da un browser o da un computer.':'Non è stato possibile salvare il file qui. Prova ad aprire la pagina in un browser.','err')}
    }else if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[new File([blob],name,{type:'application/pdf'})]})){
      try{await navigator.share({files:[new File([blob],name,{type:'application/pdf'})],title:name});say('Fatto! Scegli "Salva su File" o l\'app dove salvarlo.','ok')}
      catch(e){if(e&&e.name==='AbortError')say('Condivisione annullata. Puoi riprovare quando vuoi.');else{pdf.save(name);say('Download avviato.','ok')}}
    }else{try{pdf.save(name);say('Download avviato: controlla la cartella Download.','ok')}catch(e){say('Il download non è consentito in questa vista. Apri la pagina in una nuova scheda del browser.','err')}}
  }catch(e){say('Qualcosa è andato storto nella creazione del PDF. Riprova.','err')}
  finally{box.remove();btn.classList.remove('busy');btn.textContent=lbl;if(/ok/.test(msg.className)){btn.classList.remove('ok-flash');void btn.offsetWidth;btn.classList.add('ok-flash')}}
}

/* ---------- Proposta di donazione prima del download ---------- */
const DONATE_URL='https://paypal.me/DavideCarbone2007'; // ← metti qui il tuo link: PayPal.me, Ko-fi, Buy Me a Coffee…
const donOk=()=>/^https:\/\//.test(DONATE_URL)&&!/TUONOME/.test(DONATE_URL);
const don=document.getElementById('don'),donGo=document.getElementById('donGo'),donNo=document.getElementById('donNo');
let donBtn=null,donPrevFocus=null;
let donAmt=5;
const amtIn=document.getElementById('amtIn');
const fmtEur=n=>n.toLocaleString('it-IT',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const amtFit=()=>{amtIn.style.width=Math.max(1.2,amtIn.value.length*.98+.3)+'ch'};
function donRefresh(){amtFit();const err=document.getElementById('amtErr'),ok=donAmt!==null&&donAmt>=1&&donAmt<=1000;
  document.querySelectorAll('[data-amt]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.amt===donAmt)));
  err.hidden=ok||donAmt===null;err.textContent='Puoi donare da 1 a 1000 €.';
  donGo.setAttribute('aria-disabled',String(!ok));
  donGo.textContent=donAmt===null?'Scrivi un importo':ok?`Dona ${fmtEur(donAmt)} € con PayPal`:'Importo non valido';
  donGo.href=ok&&donOk()?`${DONATE_URL.replace(/\/$/,'')}/${(Math.round(donAmt*100)/100).toFixed(2).replace(/\.00$/,'')}EUR`:'#'}
document.getElementById('amt').addEventListener('click',e=>{const b=e.target.closest('[data-amt]');if(!b)return;donAmt=+b.dataset.amt;amtIn.value=b.dataset.amt;donRefresh()});
amtIn.addEventListener('input',()=>{let v=amtIn.value.replace(/[^\d.,]/g,'');const m=v.match(/^(\d{0,4})(?:[.,](\d{0,2}))?/);v=m?(m[1]+(m[0].match(/[.,]/)?','+(m[2]||''):'')):'';amtIn.value=v;
  const n=parseFloat(v.replace(',','.'));donAmt=v===''||isNaN(n)?null:Math.round(n*100)/100;donRefresh()});
amtIn.addEventListener('focus',()=>setTimeout(()=>amtIn.select(),0));
donRefresh();
function donSet(thanks){document.getElementById('donT').textContent=thanks?'Grazie di cuore!':'Il tuo CV è pronto';
  document.getElementById('donP').textContent=thanks?'Il tuo sostegno aiuta a mantenere il sito gratuito per tutti. Ora puoi scaricare il tuo curriculum.':'Questo sito è gratuito e lo resterà. Se ti è stato utile, puoi lasciare una piccola donazione: aiuta a coprire i costi e a migliorare l\'app.';
  donGo.hidden=thanks;document.getElementById('amt').hidden=thanks;document.getElementById('donFine').hidden=thanks;document.getElementById('donNote').hidden=true;
  donNo.textContent=thanks?'Scarica il CV':'No grazie, scarica il CV';donNo.classList.toggle('pri',thanks)}
function askDonation(b){let seen=false;try{seen=sessionStorage.getItem('cv-don')==='1'}catch(e){}
  if(seen){exportPdf(b);return}
  donBtn=b;donPrevFocus=document.activeElement;donSet(false);don.hidden=false;setTimeout(()=>donGo.focus(),50)}
function donClose(){don.hidden=true;try{donPrevFocus&&donPrevFocus.focus()}catch(e){}}
const donSeen=()=>{try{sessionStorage.setItem('cv-don','1')}catch(e){}};
donGo.addEventListener('click',e=>{if(donGo.getAttribute('aria-disabled')==='true'){e.preventDefault();return}if(!donOk()){e.preventDefault();document.getElementById('donNote').hidden=false;return}donSeen();setTimeout(()=>donSet(true),300)});
donNo.addEventListener('click',()=>{donSeen();donClose();if(donBtn)exportPdf(donBtn)});
document.getElementById('donX').addEventListener('click',donClose);
don.addEventListener('click',e=>{if(e.target===don)donClose()});
document.addEventListener('keydown',e=>{if(don.hidden)return;if(e.key==='Escape')donClose();
  if(e.key==='Tab'){const f=[...don.querySelectorAll('button,a')].filter(x=>!x.hidden&&x.offsetParent);const i=f.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* ---------- Schermata iniziale ---------- */
const imsg=document.getElementById('imsg'),isum=document.getElementById('isum'),dropEl=document.getElementById('drop'),pdfIn=document.getElementById('pdfIn'),pdfBtn=document.getElementById('pdfBtn');
let pending=null;
function screen(n){document.body.dataset.screen=n;toastEl.classList.remove('on');if(n==='home')renderHome();else draw();window.scrollTo({top:0});try{sessionStorage.setItem('cv-screen',n)}catch(e){}}
function renderHome(){const r=document.getElementById('resume');document.getElementById('nc').classList.remove('on');
  if(hasData()){const n=[S.nome,S.cognome].filter(x=>String(x||'').trim()).join(' ');
    document.getElementById('rWho').innerHTML=`<b>Hai una bozza salvata</b><span>${esc(n||'Curriculum senza nome')}${S.titolo?' · '+esc(S.titolo):''}</span>`;r.classList.add('on')}else r.classList.remove('on')}
function wipeData(){S=BLANK();try{localStorage.removeItem('cv-draft-v1');['cv-step','cv-screen','cv-don'].forEach(k=>sessionStorage.removeItem(k))}catch(e){}applyAccent();preview()}
function startNew(){const keep={tpl:S.tpl,pal:S.pal};S=Object.assign(BLANK(),keep);update();step=0;screen('editor')}
const imsgSay=(t,c='')=>{imsg.textContent=t;imsg.className='imsg '+c};
async function handleFile(f){
  isum.classList.remove('on');pending=null;
  if(!f)return;
  if(!/\.pdf$/i.test(f.name)&&f.type!=='application/pdf'){imsgSay('Scegli un file PDF (.pdf).','err');return}
  pdfBtn.classList.add('busy');document.getElementById('pdfBtnT').textContent='Leggo il PDF…';imsgSay('');
  try{
    const res=await readPdf(f);
    if(res.scan){imsgSay('Questo PDF non contiene testo leggibile: probabilmente è una scansione o una foto. Puoi creare un nuovo CV e compilarlo a mano.','err');return}
    pending=res;showSummary(res,f.name);
  }catch(e){const n=e&&e.name;
    imsgSay(n==='PasswordException'?'Il PDF è protetto da password: rimuovi la protezione e riprova.':n==='InvalidPDFException'?'Il file non sembra un PDF valido.':e&&e.message==='script'?'Non riesco a caricare il lettore PDF. Controlla la connessione e riprova.':'Non sono riuscito a leggere questo PDF. Prova con un altro file.','err')}
  finally{pdfBtn.classList.remove('busy');document.getElementById('pdfBtnT').textContent='Carica il tuo CV';pdfIn.value=''}
}
function showSummary(res,name){
  const d=res.full||res.data,cnt=k=>(d[k]||[]).filter(filled).length,lines=k=>String(d[k]||'').split('\n').filter(x=>x.trim()).length;
  const contacts=['telefono','email','indirizzo','citta','web','nascita','patenti'].filter(k=>String(d[k]||'').trim()).length;
  const rows=[['Nome',[d.nome,d.cognome].filter(Boolean).join(' ')],['Titolo',d.titolo],['Contatti',contacts?contacts+' trovati':''],['Profilo',d.about?'trovato':''],
    ['Istruzione',cnt('edu')?cnt('edu')+(cnt('edu')>1?' voci':' voce'):''],['Esperienze',cnt('exp')?cnt('exp')+(cnt('exp')>1?' voci':' voce'):''],
    ['Competenze',lines('competenze')+lines('soft')?(lines('competenze')+lines('soft'))+' righe':''],['Certificazioni',cnt('cert')?cnt('cert')+(cnt('cert')>1?' voci':' voce'):''],
    ['Lingue',cnt('lang')?cnt('lang')+(cnt('lang')>1?' lingue':' lingua'):''],['Foto',d.photo?'trovata':'']];
  const other=(d.__other||[]).slice(0,4);
  isum.innerHTML=`<b class="t">${res.full?'CV creato con questa app: tutti i dati verranno ripristinati.':'Ecco cosa ho trovato in «'+esc(name)+'»'}</b>
    <ul>${rows.map(([k,v])=>`<li class="${v?'':'no'}"><span>${k}</span><span>${v?esc(v):'non trovato'}</span></li>`).join('')}</ul>
    ${other.length?`<p class="warn">Sezioni non riconosciute (da copiare a mano): ${other.map(esc).join(', ')}.</p>`:''}
    ${res.full?'':'<p class="warn">La lettura automatica può sbagliare: nell\'editor controlla ogni passo prima di scaricare.</p>'}
    ${hasData()?'<p class="warn">Aprendo questi dati, la bozza salvata verrà sostituita.</p>':''}
    <div class="acts" style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn pri" id="iOpen">Apri e modifica</button><button type="button" class="btn" id="iAgain">Scegli un altro PDF</button></div>`;
  isum.classList.add('on');imsgSay('');isum.scrollIntoView({block:'nearest',behavior:'smooth'})}
function applyImport(){if(!pending)return;
  if(pending.full){S=clean(pending.full)}
  else{const d={...pending.data};delete d.__other;for(const k of Object.keys(d))if(d[k]===undefined||d[k]==='')delete d[k];
    S=clean(Object.assign({},{tpl:S.tpl,pal:S.pal},d,{ex:false,showPhoto:!!d.photo||S.showPhoto}));}
  const was=!!pending.full;pending=null;isum.classList.remove('on');applyAccent();update();step=was?8:1;screen('editor');
  toast(was?'CV ripristinato con tutti i dati.':'CV importato: controlla ogni passo, la lettura automatica può sbagliare.')}
document.getElementById('home').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='cNew'){if(hasData())document.getElementById('nc').classList.add('on');else startNew()}
  else if(b.id==='ncNew')startNew();
  else if(b.id==='ncRes'||b.id==='rGo')screen('editor');
  else if(b.id==='rDel'){if(!b.dataset.armed){b.dataset.armed='1';b.textContent='Conferma eliminazione';b.style.color='#b0493d';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Elimina';b.style.color=''}},5000);return}
    wipeData();renderHome();toast('Bozza eliminata da questo dispositivo.')}
  else if(b.id==='iOpen')applyImport();
  else if(b.id==='iAgain'){isum.classList.remove('on');pending=null;pdfIn.click()}});
pdfIn.addEventListener('change',()=>handleFile(pdfIn.files[0]));
['dragenter','dragover'].forEach(t=>dropEl.addEventListener(t,e=>{e.preventDefault();dropEl.classList.add('over')}));
['dragleave','drop'].forEach(t=>dropEl.addEventListener(t,e=>{e.preventDefault();if(t==='dragleave'&&dropEl.contains(e.relatedTarget))return;dropEl.classList.remove('over')}));
dropEl.addEventListener('drop',e=>handleFile(e.dataTransfer&&e.dataTransfer.files[0]));
document.getElementById('homeBtn').onclick=()=>{view('edit');screen('home')};
/* ---------- Galleria dei modelli: CV di esempio con persone inventate ---------- */
function avatar(bg,skin,hair,shirt,long){const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d');
  x.fillStyle=bg;x.fillRect(0,0,240,240);
  x.fillStyle=shirt;x.beginPath();x.ellipse(120,262,98,84,0,Math.PI,0);x.fill();
  x.fillStyle=skin;x.fillRect(104,150,32,30);
  if(long){x.fillStyle=hair;x.beginPath();x.ellipse(120,118,58,72,0,0,Math.PI*2);x.fill()}
  x.fillStyle=skin;x.beginPath();x.ellipse(120,112,42,50,0,0,Math.PI*2);x.fill();
  x.fillStyle=hair;x.beginPath();x.ellipse(120,82,46,30,0,Math.PI,0);x.fill();x.beginPath();x.ellipse(120,74,44,22,0,0,Math.PI*2);x.fill();
  return c.toDataURL('image/png')}
const DEMO=[
 {tpl:'classic',pal:0,showPhoto:true,av:['#cfdccf','#e8c4a8','#5a3a28','#4d6b55',1],nome:'Sara',cognome:'Martini',titolo:'Addetta alle vendite',telefono:'+39 340 000 1122',email:'sara.martini@esempio.it',citta:'20121 – Milano',patenti:'Patente B',
  about:'Lavoro da tre anni nel commercio al dettaglio. Mi piace il contatto con i clienti e so mantenere ordine e calma anche nei giorni di maggiore affluenza.',
  edu:[{periodo:'2016 – 2021',istituto:'Istituto tecnico commerciale, Milano',titolo:'Diploma in Amministrazione, finanza e marketing',desc:''}],
  exp:[{periodo:'Marzo 2023 – oggi',ruolo:'Addetta alle vendite',azienda:'Boutique Aurora, Milano',desc:'Accoglienza e consulenza ai clienti, cassa e chiusure giornaliere, allestimento vetrine.'},{periodo:'Giugno 2021 – Febbraio 2023',ruolo:'Commessa',azienda:'Supermercato di quartiere, Milano',desc:'Rifornimento scaffali, banco gastronomia e gestione resi.'}],
  competenze:'Cassa e POS\nGestione del magazzino\nAllestimento vetrine',soft:'Lavoro di squadra\nGentilezza con il pubblico',lang:[{lingua:'Italiano',livello:'Madrelingua'},{lingua:'Inglese',livello:'B1'}],interessi:'Moda, fotografia, corsa'},
 {tpl:'modern',pal:2,showPhoto:true,av:['#cddfeb','#c99a7a','#2b2522','#3d6888',0],nome:'Luca',cognome:'Bianchi',titolo:'Cuoco capo partita',telefono:'+39 347 000 3344',email:'luca.bianchi@esempio.it',citta:'10121 – Torino',patenti:'Patente B',
  about:'Cuoco con sei anni di esperienza in ristoranti e hotel. Organizzato, attento all\'igiene e alla qualità delle materie prime, abituato a lavorare in brigata.',
  exp:[{periodo:'Aprile 2022 – oggi',ruolo:'Capo partita primi',azienda:'Ristorante Il Portico, Torino',desc:'Preparazione dei primi piatti, gestione degli ordini ai fornitori e formazione dei commis.'},{periodo:'Maggio 2019 – Marzo 2022',ruolo:'Commis di cucina',azienda:'Hotel Belvedere, Sestriere',desc:'Linea calda, preparazioni di base e stagioni invernali.'}],
  edu:[{periodo:'2014 – 2019',istituto:'Istituto alberghiero, Torino',titolo:'Diploma in Enogastronomia',desc:''}],
  cert:[{anno:'2023',titolo:'Attestato HACCP',ente:'Ente di formazione regionale'}],
  competenze:'Cucina tradizionale italiana\nPasta fresca\nGestione food cost',soft:'Resistenza allo stress\nPuntualità\nLavoro in brigata',lang:[{lingua:'Italiano',livello:'Madrelingua'},{lingua:'Inglese',livello:'A2'},{lingua:'Francese',livello:'A2'}]},
 {tpl:'minimal',pal:5,showPhoto:false,nome:'Elena',cognome:'Ricci',titolo:'Impiegata amministrativa',telefono:'+39 333 000 5566',email:'elena.ricci@esempio.it',citta:'40121 – Bologna',web:'linkedin.com/in/elena-ricci',
  about:'Impiegata con esperienza in contabilità di base, fatturazione e gestione dei documenti. Precisa e organizzata, abituata a rispettare le scadenze.',
  exp:[{periodo:'Settembre 2020 – oggi',ruolo:'Impiegata amministrativa',azienda:'Studio di consulenza, Bologna',desc:'Fatturazione, prima nota, archivio e rapporti con i clienti.'},{periodo:'Gennaio 2019 – Agosto 2020',ruolo:'Receptionist',azienda:'Centro medico, Bologna',desc:'Accoglienza, gestione appuntamenti e centralino.'}],
  edu:[{periodo:'2013 – 2018',istituto:'Liceo delle scienze umane, Bologna',titolo:'Diploma di liceo',desc:''}],
  competenze:'Fatturazione elettronica\nFogli di calcolo\nGestione archivio',soft:'Precisione\nRiservatezza',lang:[{lingua:'Italiano',livello:'Madrelingua'},{lingua:'Inglese',livello:'B2'}]},
 {tpl:'elegant',pal:3,showPhoto:true,av:['#dad5ed','#b98463','#1f1a17','#5c538e',0],nome:'Marco',cognome:'Esposito',titolo:'Operatore socio-sanitario (OSS)',telefono:'+39 349 000 7788',email:'marco.esposito@esempio.it',citta:'80121 – Napoli',patenti:'Patente B',
  about:'Operatore socio-sanitario con esperienza in residenze per anziani e assistenza domiciliare. Paziente, empatico e affidabile nei turni.',
  exp:[{periodo:'Ottobre 2021 – oggi',ruolo:'OSS',azienda:'Residenza per anziani, Napoli',desc:'Igiene e cura della persona, supporto ai pasti, collaborazione con il personale infermieristico.'},{periodo:'Febbraio 2020 – Settembre 2021',ruolo:'Assistente domiciliare',azienda:'Cooperativa sociale, Napoli',desc:'Assistenza a domicilio a persone non autosufficienti.'}],
  edu:[{periodo:'2019 – 2020',istituto:'Ente di formazione accreditato, Napoli',titolo:'Qualifica di Operatore socio-sanitario',desc:''}],
  competenze:'Mobilizzazione del paziente\nPrimo soccorso\nRilevazione parametri vitali',soft:'Empatia\nLavoro in équipe',lang:[{lingua:'Italiano',livello:'Madrelingua'},{lingua:'Inglese',livello:'A2'}],interessi:'Volontariato, calcio'}
];
function renderDemo(d){const keep=S;S=Object.assign(BLANK(),d,{ex:false,privacy:false});if(d.av)S.photo=avatar(...d.av);
  const h=cvHTML(true);S=keep;return h}
function drawGallery(){document.querySelectorAll('.gcard').forEach(card=>{const d=DEMO[+card.dataset.g],th=card.querySelector('.gthumb');th.innerHTML=renderDemo(d);
    const fit=()=>th.style.setProperty('--gs',(th.clientWidth/794).toFixed(4));fit();new ResizeObserver(fit).observe(th)})}
document.getElementById('gal').addEventListener('click',e=>{const card=e.target.closest('.gcard');if(!card)return;if(!e.target.closest('[data-use],.gthumb'))return;
  const d=DEMO[+card.dataset.g];S.tpl=d.tpl;S.pal=d.pal;applyAccent();
  if(hasData()){update();step=0;screen('editor');toast('Modello '+TPL.find(t=>t.id===d.tpl).n+' applicato alla tua bozza.')}else{startNew()}});
(document.fonts?document.fonts.ready:Promise.resolve()).then(drawGallery);
/* animazioni della copertina: scala dei fogli, colori che cambiano, comparsa delle sezioni */
{const art=document.querySelector('.art'),stage=document.getElementById('stage');
  const roA=new ResizeObserver(()=>{const w=art.clientWidth,cap=innerWidth<=640?.56:innerWidth<=900?.72:1;art.style.setProperty('--s',Math.min(cap,Math.max(.45,w/540)).toFixed(3))});roA.observe(art);
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!still){let k=3;setInterval(()=>{if(document.body.dataset.screen!=='home'||document.hidden)return;k=(k+1)%PAL.length;const p=PAL[k];
      stage.style.setProperty('--pt',p.t);stage.style.setProperty('--pl',p.l);stage.style.setProperty('--pa',p.a)},2600);
    if('IntersectionObserver' in window){document.documentElement.classList.add('js-rv');
      const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.15});
      document.querySelectorAll('.rv2').forEach(el=>io.observe(el))}}}

document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.ib,.tpl,.act,.steps button,.seg button,.sw button');if(!b||b.disabled)return;
  const r=b.getBoundingClientRect(),d=Math.hypot(r.width,r.height)*2,sp=document.createElement('span');sp.className='rp';
  sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(sp);setTimeout(()=>sp.remove(),650)},{passive:true});
/* Sicurezza: ogni dato che arriva da fuori (bozza salvata, PDF importato) passa da qui.
   Solo i campi previsti, solo testo, lunghezze limitate, modello/colore/livello da elenchi fissi, foto solo come immagine valida. */
function clean(o){const b=BLANK();if(!o||typeof o!=='object')return b;
  const str=(v,n)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n):'';
  for(const k of Object.keys(b)){if(!Object.prototype.hasOwnProperty.call(o,k))continue;const v=o[k];
    if(LISTS[k]){if(!Array.isArray(v))continue;const keys=LISTS[k].f.map(x=>x[0]);
      b[k]=v.slice(0,40).filter(x=>x&&typeof x==='object').map(x=>Object.fromEntries(keys.map(kk=>[kk,str(x[kk],3000)])));
      if(k==='lang')b[k].forEach(x=>{if(x.livello&&!LEV.includes(x.livello))x.livello=''})}
    else if(typeof b[k]==='boolean')b[k]=v===true;
    else if(k==='pal')b[k]=Math.min(PAL.length-1,Math.max(0,parseInt(v,10)||0));
    else if(k==='tpl')b[k]=TPL.some(t=>t.id===v)?v:'classic';
    else if(k==='photo')b[k]=typeof v==='string'&&v.length<4e6&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(v)?v:'';
    else b[k]=str(v,k==='about'||k==='privTxt'||k==='competenze'||k==='soft'||k==='competenzeIntro'?6000:300)}
  return b}
S=clean(S);
applyAccent();draw();preview();
let sc0='home';try{sc0=sessionStorage.getItem('cv-screen')||'home'}catch(e){}screen(sc0==='editor'?'editor':'home');
document.fonts&&document.fonts.ready.then(preview);
}

if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
