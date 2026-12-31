/* Version anglaise : les noms d'objets, les classes et les dates restent en français dans les données (le même espace dans les deux langues), et passent en anglais à l'affichage */
const MT=@@MOTS@@;let NOM={n:{},p:{},s:{}},NMP=null;const own=(o,k)=>Object.hasOwn(o,k)?o[k]:null;
const MOIS={janvier:'January','février':'February',mars:'March',avril:'April',mai:'May',juin:'June',juillet:'July','août':'August',septembre:'September',octobre:'October',novembre:'November','décembre':'December'},RMO=new RegExp('(?:(1er|\\d{1,2}) )?('+Object.keys(MOIS).join('|')+')(?= \\d{4}|,|$)','g');
const MOTIF=[[/^(\d+) x (.+)$/s,(a,b)=>a+' x '+NE(b)],[/^Niveau (\d+)$/,a=>'Level '+a],[/^Succès « (.+) »$/,a=>`Achievement called “${a}” in French`],[/^Quête « (.+) »$/,a=>`Quest called “${a}” in French`],
 [/^(.+) (is in your showcase\.|is no longer in your showcase\.|is removed\.|is yours!)$/,(a,b)=>NE(a)+' '+b],[/^(.+)(\. Drag, or use the arrow keys, to rotate\.)$/,(a,b)=>NE(a)+b],[/^(.+) (has a note\.)$/,(a,b)=>NE(a)+' '+b],[/^(.+) : (in your showcase|in your items|in "What I want")\.$/,(a,b)=>NE(a)+': '+b+'.'],[/^(Replace|Copy|Add) (.+)$/,(a,b)=>NE(b)==b?null:a+' '+NE(b)],
 [/^[Mm]ise à jour (.+)$/,a=>'Update '+NE(a)],[/^vers (\d{4})$/,a=>'around '+a],[/^avant (\d{4})$/,a=>'before '+a],[/^entre (\d+) et (\d+)$/,(a,b)=>`between ${a} and ${b}`],[/^avec (.+)$/,a=>'with '+NE(a)]];
const NE=t=>{const k=t.replace(/\u00a0/g,' ').trim();if(k.length<2||!/\p{L}/u.test(k)||ESP?.persos?.some(p=>p.n==k))return t;let r=own(MT,k)??own(NOM.n,k)??own(NOM.p,k);
 if(r==null)for(const [m,f] of MOTIF){const x=m.exec(k);if(x){r=f(...x.slice(1));if(r!=null)break}}
 if(r==null&&k.includes(', ')){const L=k.split(', '),V=L.map(NE);if(V.some((v,i)=>v!=L[i]))r=V.join(', ')}
 if(r==null||r==k){const d=(r??k).replace(RMO,(_,j,m)=>(j?(j=='1er'?1:j)+' ':'')+MOIS[m]);if(d!=k)r=d}
 return r==null||r==k?t:t.replace(t.trim(),()=>r)};
const chNOM=()=>NMP??=fetch('objets/en.json?v=@@V@@').then(r=>r.json()).then(j=>{NOM=j;traE(document.body)}).catch(()=>{NMP=null});
const LIS=['title','aria-label','placeholder','alt'],traT=n=>{if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName))return;const v=NE(n.data);if(v!==n.data)n.data=v},traA=e=>{for(const a of LIS){const x=e.getAttribute(a);if(x){const v=NE(x);if(v!==x)e.setAttribute(a,v)}}};
const traE=r=>{if(r.nodeType==3)return traT(r);if(r.nodeType!=1)return;traA(r);const w=document.createTreeWalker(r,5);for(let n;n=w.nextNode();)n.nodeType==3?traT(n):traA(n)};
new MutationObserver(L=>{for(const m of L)if(m.type=='childList')m.addedNodes.forEach(traE);else if(m.type=='attributes')traA(m.target);else traT(m.target)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:LIS});
