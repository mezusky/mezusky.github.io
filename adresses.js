/* Les vraies adresses du hub. Chargé après contenu.js, par le site et par la mise en ligne (serveur/pages.mjs).
   PUB : nom interne -> { p: adresse, t: titre Google, d: description Google, h, i: titre et phrase de la page (comparatifs) }
   Une page « par besoin » n'existe que si au moins deux sites la remplissent. */
const PUB=(()=>{
const TX=typeof TXA=='undefined'?null:TXA,pre=TX?.pre||'';/* TXA : les textes anglais (serveur/en.mjs) */
const P=TX?TX.P:{
accueil:{p:'/',t:'Mezusky : les meilleurs sites et outils DOFUS et WoW',d:'Trouve le bon site pour une quête DOFUS, un build WoW ou un skin. Choisis ta version et garde tes sites préférés en favoris.'},
dofus:{p:'/dofus/',t:'DOFUS 3 : les meilleurs sites pour tes quêtes et ton stuff',d:'Quête bloquée, stuff à préparer ou skin à créer ? Les sites et outils DOFUS 3 classés par besoin, de Dofus pour les Noobs à Barbofus.'},
'dofus-retro':{p:'/dofus-retro/',t:'DOFUS Rétro : les meilleurs sites et outils',d:'Carte interactive, quêtes, stuffs, skins et chances de drop : les sites qui servent vraiment sur DOFUS Rétro, classés par besoin.'},
wow:{p:'/wow-forever/',t:'WoW Forever : les meilleurs sites, builds et addons',d:'Un build, un objet, un addon ou un journal de raid ? Les sites utiles pour WoW Forever, et ceux qui existent en français.'},
'wow-retail':{p:'/wow-retail/',t:'WoW Retail : les meilleurs sites, builds et outils de raid',d:'Guides de classe, simulations, score Mythique+, addons et transmo : les sites WoW Retail classés selon ce que tu cherches.'},
mezusky:{p:'/mezusky/',t:'Mezusky : mes créations, mes vidéos et mes lives',d:'Passe-Mondes, Mon type, l\'extension Mezusky, et mes vidéos sur World of Warcraft et DOFUS : tout ce que je crée est ici.'},
proposer:{p:'/proposer-un-site/',t:'Proposer un site DOFUS ou WoW à Mezusky',d:'Tu connais un bon site DOFUS ou WoW, ou tu en as créé un ? Propose-le : chaque demande est testée avant d\'être ajoutée.'}};
/* Les comparatifs : catégorie|version */
const C=TX?TX.C:{
'dofus-cosmetiques|DOFUS 3':['skins','Skin DOFUS 3 : créer et essayer sa tenue','Quel site pour créer un skin DOFUS 3 ?','Une galerie pour trouver une idée, ou un perso à habiller toi-même : ces deux sites ne servent pas à la même chose.','Barbofus ou DofusTeam ? Trouve une idée de skin DOFUS 3 ou essaie un cosmétique avant de l\'acheter. Leurs forces et leurs limites.'],
'dofus-stuffs|DOFUS 3':['stuffs','Stuff DOFUS 3 : quel site pour le créer ou le copier ?','Quel site pour faire son stuff DOFUS 3 ?','Construire ton stuff, en copier un qui marche, ou voir ce qu\'il tape : choisis selon ce que tu veux faire.','DofusBook, Huzounet, DofusRoom, DoPoutch ou DofusCollection ? Compare les sites de stuff DOFUS 3 et choisis selon ton besoin.'],
'dofus-quetes|DOFUS 3':['quetes','Quêtes DOFUS 3 : quel guide choisir ?','Quel guide pour tes quêtes DOFUS 3 ?','Un guide à lire, une fenêtre par-dessus le jeu, ou une liste à cocher : ils se complètent.','Dofus pour les Noobs, Ganymède, DofusGuide, Tougli ou Nokazu ? Compare les guides de quêtes DOFUS 3 et trouve celui qui te va.'],
'dofus-combats|DOFUS 3':['combats','Monstres DOFUS 3 : sorts des boss et Dofus Ocre','Quel site pour les monstres de DOFUS 3 ?','L\'un te dit ce que fait le monstre, l\'autre t\'aide à trouver celui qui te manque.','DoFensive pour les sorts des monstres et des boss, Metamob pour échanger tes archimonstres et avancer le Dofus Ocre.'],
'dofus-encyclo|Rétro':['objets','DOFUS Rétro : carte interactive, objets et drops','Quel site pour les objets et les drops de DOFUS Rétro ?','Une carte pour savoir où aller, un bestiaire pour les drops, ou une boîte à petits outils.','Dofus Retro Tools, Solomonk ou Teckium ? Carte interactive, chances de drop et outils : compare les sites pour DOFUS Rétro.'],
'wow-guides|Forever':['guides','WoW Forever : objets, quêtes et guides, quel site ?','Quel site pour une info sur WoW Forever ?','Les deux ont la base d\'objets. Ce qui change : la langue et les outils à côté.','Wowhead ou WoW Forever Database ? Compare les deux bases d\'objets, de quêtes et de talents pour WoW Forever.'],
'wow-builds|Forever':['builds','Builds WoW Forever : où trouver talents et équipement','Quel site pour ton build WoW Forever ?','Un guide à suivre, l\'équipement niveau par niveau, ou un simulateur pour départager deux objets.','ForeverSpec, Mobalytics, The Forever Era, WoWSims ou MythicSim ? Compare les sites de builds WoW Forever, dont deux en français.'],
'wow-or|Forever':['hotel-des-ventes','Prix de l\'hôtel des ventes WoW Forever','Quel site pour les prix de WoW Forever ?','Regarde le prix et son évolution avant d\'acheter ou de vendre.','AHledger ou Undermine Exchange ? Compare les deux sites qui suivent les prix de l\'hôtel des ventes sur WoW Forever.'],
'wow-guides|Retail':['guides','Guides WoW Retail : Wowhead ou Icy Veins ?','Wowhead ou Icy Veins pour WoW Retail ?','L\'un a tout, l\'autre va plus vite à l\'essentiel.','Wowhead pour chercher un objet ou une quête, Icy Veins pour reprendre une classe : leurs forces et leurs limites sur WoW Retail.'],
'wow-builds|Retail':['builds','Builds WoW Retail : Raidbots ou Murlok ?','Quel site pour ton build WoW Retail ?','Raidbots calcule pour ton perso, Murlok montre ce que jouent les meilleurs.','Simule ton équipement avec Raidbots, ou regarde les talents des meilleurs joueurs sur Murlok : lequel choisir sur WoW Retail.'],
'wow-raids|Retail':['raids','Raid et Mythique+ WoW : Warcraft Logs ou Raider.IO ?','Quel site pour le raid et le Mythique+ ?','L\'un analyse tes combats, l\'autre résume ton niveau.','Warcraft Logs pour comprendre un combat, Raider.IO pour ton score Mythique+ : à quoi sert chaque site sur WoW Retail.']};
const V=TX?TX.V:{'DOFUS 3':['/dofus/',0,'DOFUS 3'],'Rétro':['/dofus-retro/',1,'DOFUS Rétro'],Forever:['/wow-forever/',0,'WoW Forever'],Retail:['/wow-retail/',1,'WoW Retail']},vu={};
const T=U.flatMap(u=>u.c.flatMap(c=>c.s)),memes=s=>T.filter(x=>x[2]==s[2]).length>1,slug=n=>n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,m=>/^[\u0300-\u036f]+$/.test(m)?'':'-').replace(/^-|-$/g,''),bas=t=>/^\S*[A-Z]\S*[A-Z]|^\w+[A-Z]/.test(t.split(' ')[0])?t:t[0].toLowerCase()+t.slice(1),phr=(d,L)=>{let r=d;for(const f of L)if((r+f).length<156)r+=f+'. ';return r.trim()};
for(const u of U)for(const c of u.c){
 for(const v in V){const x=C[c.id+'|'+v];if(!x||c.s.filter(s=>s[3]==v).length<2)continue;
  P[c.id+(V[v][1]?(u.id=='wow'?'-retail':'-retro'):'')]={p:V[v][0]+x[0]+'/',t:x[1],h:x[2],i:x[3],d:x[4],c:c.id,v}}
 for(const s of c.s){const j=V[s[3]][2],suf=/^(DOFUS 3|Retail)$/.test(s[3])?'':s[3]=='Forever'?'-forever':'-retro',a=slug(s[0]),o={s:s[1],v:s[3]};
  const deja=vu[s[2]];/* un même site dans deux versions : une seule page pour Google */
  o.p=`${pre}/sites/${a+(deja?(s[3]=='Retail'?'-retail':'-retro'):/-[fr]$/.test(s[1])&&!memes(s)?suf:'')}/`;
  if(deja)o.k=deja.p;else vu[s[2]]=o;
  o.t=`${s[0]}${TX?': ':' : '}${bas(s[5])} (${memes(s)?u.id=='wow'?'WoW':TX?TX.deux:'DOFUS 3 et Rétro':j})`;o.d=phr(`${s[0]}${TX?' for ':', pour '}${j}. `,s[6]);P['site-'+s[1]]=o}}
for(const s of MOI)P['site-'+s[1]]={p:`${pre}/mezusky/${{pm:'passe-mondes',mt:'mon-type',xt:'extension'}[s[1]]||s[1]}/`,t:`${s[0]}${TX?': ':' : '}${bas(s[5])}`,d:phr('',s[6]),s:s[1]};
for(const k in P)P[k].k??=P[k].p;
return P})();
const NOMP=Object.fromEntries(Object.entries(PUB).map(([n,o])=>[o.p,n]));
