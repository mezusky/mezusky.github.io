/* Tout le contenu du hub est ici. C'est le seul fichier à modifier pour ajouter un site ou une vidéo.
   Attention : dans un texte entre '...', écris l'apostrophe \' */
/* ---------- Contenu : ajoute ici une catégorie ou un site ----------
   Site : [nom, image, lien, version, langue, en une ligne, [forces], à savoir, « prends-le si… »]
   Image : img/nom.webp, en 800 x 450 */
const U=[
{id:'dofus',n:'DOFUS',c:[
 {id:'dofus-cosmetiques',n:"Choisir un skin",i:'Essaie un skin avant de dépenser tes kamas.',s:[
  ['Barbofus','barbofus','https://barbofus.com/fr','DOFUS 3','Français','La plus grande galerie de skins',['Plus de 106 000 skins postés par des joueurs','Le Skinator, pour créer le tien','Un concours de skins'],'Ici, on parle de looks, pas de stats.','tu cherches une idée déjà toute faite.'],
  ['DofusTeam','dofusteam','https://www.dofusteam.fr/skin-builder','DOFUS 3','Français','Essaie un look avant de l\'acheter',['Ton perso en grand, dans 290 poses','Corps, visage, couleurs, objets et monture','L\'image de ton look à enregistrer'],'C\'est pour DOFUS 3. Sur Rétro, prends Rétroskin.','tu veux voir un cosmétique porté avant de le payer.'],
  ['Rétroskin','retroskin','https://xixou.io/retroskin/','Rétro','Français','Le plus complet pour Rétro',['1 338 objets, uniquement de Rétro','Familiers et montures compris','Ton perso vu sous huit angles'],'Rien pour DOFUS 3 : c\'est 100 % Rétro.','tu joues sur Rétro et tu veux tout essayer.']]},
 {id:'dofus-stuffs',n:"Trouver un stuff",i:'Copie un stuff qui marche, ou fabrique le tien.',s:[
  ['DofusBook','dofusbook','https://www.dofusbook.net/fr/','DOFUS 3','Français','Le créateur de stuff classique',['Ton stuff avec ses stats et ses dégâts','Le Stuffminator, pour comparer deux stuffs','Le Cacminator, pour trouver la meilleure arme'],'Il y a de la pub sur le site.','tu aimes construire et comparer toi-même.'],
  ['Huzounet','huzounet','https://huzounet.fr/','DOFUS 3','Français','Des stuffs prêts à jouer',['1 947 stuffs PvM et PvP','Des guides à côté','Les monstres et le marché'],'C\'est fait pour copier un stuff, plus que pour le construire.','tu veux un stuff qui marche sans te prendre la tête.'],
  ['DofusRoom','dofusroom','https://www.dofusroom.com/','DOFUS 3','Français','Dégâts et lignes de vue',['Les lignes de vue testées sur les cartes','Les dégâts de tes sorts','Un optimiseur de combos'],'L\'optimiseur est encore en bêta, et il y a de la pub.','tu prépares du Kolizéum ou un donjon précis.'],
  ['DoPoutch','dopoutch','https://dopoutch.fr/','DOFUS 3','Français','Teste ton stuff sur un poutch',['Un vrai combat, avec les sorts, les animations et les sons du jeu','Ton stuff DofusBook collé en deux gestes','Gratuit, sans pub'],'Le site est encore en accès anticipé. Il refuse les connexions par VPN.','tu veux voir ce que ton stuff tape avant de l\'acheter.'],
  ['DofusCollection','dofuscollection','https://www.dofuscollection.com/accueil','DOFUS 3','Français','Un stuff avec les objets que tu as',['Ta collection d\'objets, avec ta vraie forgemagie','Les dégâts de tes sorts, tour par tour','Le Bellaphone et les Dracorunes de la 3.8 y sont déjà'],'Il faut d\'abord y entrer tes objets.','tu veux jouer avec ce que tu possèdes déjà.'],
  ['DofusBook Rétro','dofusbookretro','https://retro.dofusbook.net/','Rétro','Français','DofusBook, version Rétro',['La même prise en main que DofusBook','Les objets de Rétro','La comparaison de stuffs et la recherche d\'arme'],'Il y a de la pub sur le site.','tu connais déjà DofusBook.']]},
 {id:'dofus-quetes',n:"Faire une quête",i:'Pour ne plus rester bloqué.',s:[
  ['Dofus pour les Noobs','dpln','https://www.dofuspourlesnoobs.com/','DOFUS 3','Français','Tout expliqué pas à pas',['Quêtes et donjons étape par étape','Un outil pour les chasses au trésor','Le site DOFUS le plus visité : 4,8 millions de visites en novembre 2026'],'Il y a de la pub sur le site.','tu es bloqué sur une quête ou un boss.'],
  ['Ganymède','ganymede','https://ganymede-app.com/','DOFUS 3','Français','Le guide par-dessus ton jeu',['Du niveau 1 à 200, jusqu\'au dernier Dofus','Une fenêtre qui reste sur le jeu, étape par étape','Déjà 182 000 téléchargements'],'Le plus confortable est l\'application, à installer sur ordinateur.','tu ne veux plus changer de fenêtre à chaque quête.'],
  ['DofusGuide','dofusguide','https://dofusguide.fr/','DOFUS 3','Français','Le guide et l\'overlay, affiliés à Ankama',['Un guide principal du niveau 1 à 200, étape par étape','13 outils : succès, métiers, chasse au trésor, Almanax','Déjà 171 000 téléchargements'],'C\'est une application à installer, sur Windows, macOS ou Linux.','tu veux ton guide et tes outils au même endroit.'],
  ['Tougli','tougli','https://tougli.barbofus.com/','DOFUS 3','Français','Les guides de Barbofus, à cocher',['Des guides pour chaque Dofus, à cocher au fur et à mesure','Une petite fenêtre qui reste sur le jeu, sans rien installer','Tes avis de recherche et tes archimonstres suivis à part'],'Sans compte, tu suis un seul perso. Un compte Barbofus en suit plusieurs.','tu veux cocher tes étapes depuis ton navigateur.'],
   ['Nokazu','nokazu','https://nokazu.com/','DOFUS 3','Français','Coche tout ce que tu as fini',['11 965 objectifs à cocher : succès, Dofus, donjons','Tes stats, à comparer avec tes amis','À jour de la 3.8, et 17 087 membres'],'Il faut un compte, et tout cocher soi-même au début.','tu veux savoir ce qu\'il te reste à faire.'],
  ['Dotrofus','dotrofus','https://www.dotrofus.com/','Rétro','Français','Les quêtes de Rétro expliquées',['Un tutoriel pour chaque quête','Les donjons et leurs boss','Un suivi de tes quêtes, avec un compte'],'Le site date de 2019 et bouge peu.','tu bloques sur une quête Rétro.']]},
 {id:'dofus-combats',n:"Préparer un combat",i:'Sache ce qui t\'attend avant de lancer le combat.',s:[
  ['DoFensive','dofensive','https://dofensive.com/fr','DOFUS 3','Français','Tous les sorts des monstres',['5 204 monstres et 133 donjons','Ce que fait chaque sort ennemi','Un calculateur de dégâts à côté'],'Il affichait encore les données de la 3.7 à notre passage.','tu prépares un boss qui te résiste.'],
  ['Metamob','metamob','https://www.metamob.fr/','DOFUS 3','Français','L\'échange de monstres',['Pour la quête du Dofus Ocre','Trouve qui a le monstre qui te manque','Propose tes doubles en échange'],'C\'est de l\'échange entre joueurs : tout dépend de qui est sur ton serveur.','tu avances le Dofus Ocre.'],
  ['Metamob','metamob-r','https://www.metamob.fr/','Rétro','Français','L\'échange de monstres',['Pour la quête du Dofus Ocre, sur Rétro aussi','Trouve qui a le monstre qui te manque','Propose tes doubles en échange'],'C\'est de l\'échange entre joueurs : tout dépend de qui est sur ton serveur.','tu avances le Dofus Ocre sur Rétro.']]},
 {id:'dofus-encyclo',n:"Chercher un objet",i:'Où trouver quoi, et avec quelles chances.',s:[
  ['Teckium','teckium','https://teckium.fr/dofus-3/','DOFUS 3','Français','L\'encyclopédie et ses outils',['18 458 objets et 2 465 monstres, avec les taux de drop','L\'Almanax, les donjons et les archimonstres','37 outils gratuits, sans compte'],'Il y a de la pub sur le site.','tu cherches où trouver un objet, ou un petit outil précis.'],
  ['Dofus Retro Tools','retrotools','https://dofusretrotools.com/','Rétro','Français','La carte interactive de Rétro',['Monstres, donjons, zaaps et ressources sur une carte','Le suivi de la quête Ocre','Ta collection de cartes TTG'],'Seulement pour Rétro.','tu veux savoir où aller sur Rétro.'],
  ['Solomonk','solomonk','https://solomonk.fr/fr/','Rétro','Français','Le bestiaire de Rétro',['Les monstres et leurs chances de drop','Équipements, sorts, maisons et enclos','Une carte du monde'],'Certaines chances de drop sont estimées, le site le dit lui-même. Il y a de la pub.','tu cherches quel monstre donne une ressource.'],
  ['Teckium','teckium-r','https://teckium.fr/retro/','Rétro','Français','Une boîte à outils gratuite',['35 outils pour Rétro, sans compte','Les placements sur les cartes de combat','Le prix des paquets de cartes, par serveur'],'Il y a de la pub sur le site.','tu cherches un petit outil précis.']]},
 {id:'dofus-kamas',n:"Gagner des kamas",i:'Vérifie que ça rapporte avant de te lancer.',s:[
  ['Monifus','monifus','https://monifus.fr/','DOFUS 3','Français','Ton carnet d\'achat et revente',['Ton profit et ta marge calculés','La taxe de l\'hôtel de vente comprise','Gratuit et sans pub'],'Il faut un compte, et c\'est toi qui notes tes achats.','tu fais de l\'achat-revente.']]}]},
{id:'wow',n:'World of Warcraft',c:[
 {id:'wow-guides',n:"Trouver une info",i:'La réponse à presque toutes tes questions.',s:[
  ['Wowhead','wowhead-f','https://www.wowhead.com/forever/fr','Forever','En partie français','La référence, version Forever',['Tous les objets, quêtes et sorts','Des guides pour chaque classe','Le site WoW le plus visité : environ 43 millions de visites par mois'],'Les menus et les objets sont en français, mais beaucoup de guides restent en anglais. Il y a beaucoup de pub.','tu veux une info sur Forever, n\'importe laquelle.'],
  ['WoW Forever Database','foreverdb','https://wow-forever.gg/','Forever','Anglais','Talents et base d\'objets',['24 458 objets et 30 604 sorts','Un calculateur de talents','Un atlas et les prix de l\'hôtel des ventes'],'En anglais, et il faut un compte pour commenter.','tu cherches une info précise sur un objet.'],
  ['Wowhead','wowhead','https://www.wowhead.com/fr','Retail','En partie français','La référence de WoW',['Tous les objets, quêtes et sorts','Des guides pour chaque classe','Le site WoW le plus visité : environ 43 millions de visites par mois'],'Beaucoup de guides sont en anglais. Il y a beaucoup de pub.','tu cherches un objet, une quête ou une actu.'],
  ['Icy Veins','icyveins','https://www.icy-veins.com/wow/','Retail','Anglais','Des guides de classe clairs',['Un guide pour chaque classe','Des classements par rôle','Une liste de choses à faire chaque semaine'],'Le site est en anglais.','tu reprends une classe et tu veux aller à l\'essentiel.']]},
 {id:'wow-transmog',n:"Trouver une tenue",i:'Trouve un look, et l\'endroit où tombent les pièces.',s:[
  ['Warcraft Maps','warcraftmaps','https://warcraftmaps.com/transmog','Forever','Anglais','Des tenues en 3D',['119 tenues prêtes et 145 ensembles complets','À voir en 3D, triées par classe','L\'endroit où tombe chaque pièce'],'La page des tenues est en anglais.','tu veux un look précis sur Forever.'],
  ['Hall of Mogs','hallofmogs','https://hallofmogs.com/','Retail','Anglais','Les looks des joueurs',['Des looks postés par des joueurs','Un filtre par classe ou type d\'armure','Les pièces de chaque tenue'],'Le site est en anglais.','tu cherches de l\'inspiration pour Retail.']]},
 {id:'wow-builds',n:"Faire un build",i:'Ta BiS, tes talents et ton build.',s:[
  ['Mobalytics','mobalytics','https://mobalytics.gg/wow-forever','Forever','Anglais','Les guides de classe des gros joueurs',['Un guide 1-60 pour chaque classe','Les listes d\'équipement et un calculateur de talents','Des guides écrits par la guilde Progress'],'Le site est entièrement en anglais, et il y a beaucoup de pub.','tu veux le guide complet de ta classe.'],
  ['ForeverSpec','foreverspec','https://foreverspec.com/fr/','Forever','Français','Un build pour chaque spé',['Les 27 spécialisations','Un planificateur de talents niveau par niveau','Des guides de raid'],'Le guide de montée de niveau est encore en bêta.','tu veux un build à suivre de A à Z.'],
  ['The Forever Era','foreverera','https://theforeverera.com/fr/','Forever','Français','Le meilleur équipement par niveau',['L\'équipement par classe, spé et niveau','Une carte interactive','Tout ce qui change par rapport à Classic'],'Une partie du butin de raid attend encore d\'être vérifiée en jeu.','tu montes de niveau et tu veux savoir quoi garder.'],
  ['WoWSims','wowsims','https://www.wowsims.com/forever/','Forever','Anglais','Le simulateur de Forever',['Les neuf classes, soigneurs et tanks compris','Teste ton équipement, tes talents et tes buffs','Gratuit, et il existe aussi pour toutes les versions de Classic'],'Les simulateurs de Forever sont encore en alpha. Il faut un petit addon pour y copier ton perso.','tu hésites entre deux objets ou deux talents.'],
  ['MythicSim','mythicsim','https://mythicsim.com/wow-forever/sim','Forever','Anglais','La simulation en un clic',['Tu colles ton perso, il te donne tes dégâts','Il cherche ton meilleur équipement et tes meilleurs enchantements','Des classements par spé'],'Il faut son addon, et un compte pour chercher ton meilleur équipement. Les soigneurs sont encore à l\'essai.','tu veux une réponse rapide sans tout régler.'],
  ['Raidbots','raidbots','https://www.raidbots.com/simbot','Retail','Anglais','Simule ton perso',['Compare ton équipement','Trouve la meilleure pièce à aller chercher','Estime tes dégâts'],'En gratuit, il y a une file d\'attente. Premium permet de la passer.','tu hésites entre deux objets sur Retail.'],
  ['Murlok','murlok','https://murlok.io/','Retail','Anglais','Ce que jouent les meilleurs',['Les 50 meilleurs joueurs de chaque spé','PvP et Mythique+','Mis à jour toutes les 8 heures'],'En anglais, et il y a de la pub.','tu veux copier les talents et l\'équipement du moment.']]},
 {id:'wow-raids',n:"Préparer un raid",i:'Vois où tu en es, et ce que font les meilleurs.',s:[
  ['Warcraft Logs','warcraftlogs-f','https://forever.warcraftlogs.com/','Forever','Anglais','Tes combats de raid à la loupe',['Les dégâts et les soins de chaque combat','Les classements par spé et par boss','Hyjal Summit, Barrow Deeps et Onyxia'],'Il faut que quelqu\'un du raid envoie le journal de combat.','tu veux comprendre pourquoi vous êtes morts.'],
  ['Warcraft Logs','warcraftlogs','https://www.warcraftlogs.com/','Retail','Anglais','Tes combats à la loupe',['Les dégâts et les soins de chaque combat','Les classements par spé et par boss','Raids et Mythique+'],'Il faut que quelqu\'un du groupe envoie le journal de combat.','tu veux progresser en raid.'],
  ['Raider.IO','raiderio','https://raider.io/','Retail','Anglais','Ton score Mythique+',['Le score de chaque joueur','L\'avancée des guildes en raid','La course au premier mondial'],'Beaucoup de groupes regardent ce score avant d\'inviter.','tu fais du Mythique+.']]},
 {id:'wow-or',n:"Acheter et vendre",i:'Connais le vrai prix avant de vendre.',s:[
  ['AHledger','ahledger','https://ahledger.com/','Forever','Anglais','Les prix et leur historique',['Le prix de chaque objet et son évolution','Le rythme des ventes','Un addon gratuit qui affiche les prix en jeu'],'En anglais. Les prix datent du dernier scan des joueurs.','tu veux vendre au bon moment.'],
  ['Undermine Exchange','undermine-f','https://undermine.exchange/','Forever','Français','L\'hôtel des ventes en mieux',['Les prix de chaque objet','Des graphiques pour suivre les prix','Le même site pour Retail'],'Certains filtres sont réservés aux abonnés Patreon.','tu joues aussi à Retail et tu veux un seul outil.'],
  ['Undermine Exchange','undermine','https://undermine.exchange/','Retail','Français','L\'hôtel des ventes en mieux',['Les prix de chaque objet','Des graphiques pour suivre les prix','Le prix du jeton WoW'],'Certains filtres sont réservés aux abonnés Patreon.','tu veux surveiller un objet avant d\'acheter.']]},
 {id:'wow-addons',n:"Installer des addons",i:'Ce qu\'il faut installer, et ce qui marche vraiment sur Forever.',s:[
  ['CurseForge','curseforge-f','https://www.curseforge.com/wow','Forever','Anglais','Là où on télécharge les addons',['Plus de 55 000 projets pour WoW','Questie, Details! et Auctionator y sont','Une application qui les met à jour'],'Vérifie que « Forever » est bien écrit dans les versions de l\'addon.','tu sais déjà quel addon tu veux.'],
  ['CurseForge','curseforge','https://www.curseforge.com/wow','Retail','Anglais','Là où on télécharge les addons',['Plus de 55 000 projets pour WoW','Details!, RareScanner et Auctionator y sont','Une application qui les met à jour'],'Le site est en anglais.','tu veux installer ou mettre à jour tes addons.']]}]}];
/* Colle ici l'adresse de ta fiche Chrome Web Store. Si c'est vide, le bouton affiche « Bientôt » */
/* Traduction des sites WoW dans l'extension : passer à true quand la version 1.6 est validée sur le Chrome Web Store */
const TRAD_EN_LIGNE=false;
/* Les sites que l'extension traduit */
const TRADUITS=['wowhead','mobalytics','icyveins','foreverdb','murlok','curseforge','raidbots','warcraftmaps','hallofmogs','ahledger'];
const EXTENSION='https://chromewebstore.google.com/detail/mezusky/fkjkfnndmphbkacfjgolifngcpeogkne';
const MOI=[
 ['Passe-Mondes','pm','https://mezusky.com/passe-mondes/','Mon jeu','Gratuit','Un seul boss, toute la commu contre lui',['30 attaques pour faire mal au boss','Un héros à faire grandir et du butin à gagner','Gratuit, rien à installer'],'Il y a aussi des boss surprises pendant mes lives.','tu veux jouer deux minutes avec la commu.'],
 ['Mon type','mt','https://cestmontype.com/','Mon quiz','Gratuit','L\'amour est aveugle. Visiblement, pas toi.',['Tu choisis tes critères','Tu regardes l\'amphi se vider','Tu vois combien de personnes correspondent en France'],'C\'est une estimation pour rire, faite avec des statistiques publiques.','tu veux savoir si tu es trop difficile.'],
 ['L\'extension Mezusky','xt',EXTENSION,'Mon extension','Gratuit',TRAD_EN_LIGNE?'Les faux sites bloqués, les sites WoW en français':'Elle bloque les faux sites Ankama et Blizzard',['Les faux sites Ankama et Blizzard arrêtés avant que tu tapes tes identifiants',TRAD_EN_LIGNE?'Les sites WoW en anglais traduits, avec les vrais noms des sorts':'Bientôt : les sites WoW en anglais traduits, avec les vrais noms des sorts','Ma dernière vidéo, le boss de Passe-Mondes et un bloc-notes dans la barre de ton navigateur'],'Elle s\'installe sur ordinateur, avec Chrome, Edge, Opera, Brave ou Vivaldi, mais pas sur Firefox ni Safari. Tout se passe chez toi : les sites que tu visites ne sont ni gardés ni envoyés.','tu joues à DOFUS ou à WoW et tu tiens à ton compte.']];
const RES=[['YouTube','https://www.youtube.com/@MezuskyGaming'],['Twitch','https://www.twitch.tv/mezusky_'],['X','https://x.com/mezusky_'],['Instagram','https://www.instagram.com/mezuskygaming'],['TikTok','https://www.tiktok.com/@mezuskygaming']];
/* Tes vidéos : [titre, identifiant YouTube, jeu]. La plus récente en premier. Une fois en ligne, la toute dernière arrive seule (voir « direct ») */
const VID=[["Le nouveau directeur de DOFUS a un PLAN : bonne nouvelle ou MAUVAIS signe ?", "Z6ib7etsTJU", "dofus"],["BLIZZARD BUFFE LE MAGE… ET LUI RETIRE SES FARMS D'OR ! WoW Forever",'kBW_c68RjUo','wow'],['WOW FOREVER : BLIZZARD PROMET DE SE CALMER AVANT LE HARDCORE !','fq07B3UEV5w','wow'],['DOFUS : pourquoi la COMMUNAUTÉ est en GUERRE contre Ankama ?','I9Bcz6jkL04','dofus'],['BLIZZARD AVOUE : LES RAIDS DE WOW FOREVER SONT RATÉS !','8BM2n80s31M','wow'],["DOFUS : ZUHUL en BUTIN 8, ERREUR d'Ankama ou bonne idée ?",'dHo8vlgfUDk','dofus'],['BLIZZARD A CÉDÉ EN 5 JOURS : TOUT CHANGE SUR WOW FOREVER !','tLDMMK9UmhE','wow']];
/* Tes guides de classe 1-60, dans la couleur de chaque classe */
const GUIDES=[['Guerrier','8oogOsBk2qg','#c69b6d'],['Paladin','v0UNXW0LBrg','#f48cba'],['Chasseur','U9cwYAppaDU','#aad372'],['Voleur','JGaFROYtN4w','#fff468'],['Prêtre','PKzCaWymdAU','#ffffff'],['Mage','vvN8bKvXhYE','#3fc7eb'],['Démoniste','g-Cq3gKzlEI','#a3a4f5'],['Druide','Erq2mybHrIQ','#ff9338']];
/* Les six sites qui flottent sur l'accueil : trois DOFUS à gauche, trois WoW à droite */
const PHARES={dofus:['dpln','ganymede','barbofus'],wow:['wowhead-f','mobalytics','warcraftlogs-f']};

/* Ce que le joueur veut faire, écrit au-dessus de chaque site. Clé : le nom de l'image du site */
const BESOINS={
 "barbofus": "Pioche une idée dans 106 000 skins",
 "dofusteam": "Essaie un objet avant de l'acheter",
 "retroskin": "Essaie tous les objets",
 "dofusbook": "Construis ton stuff toi-même",
 "huzounet": "Copie un stuff qui marche",
 "dofusroom": "Prépare un combat précis",
 "dopoutch": "Teste tes dégâts sur un poutch",
 "dofuscollection": "Construis avec tes propres objets",
 "dofusbookretro": "Construis ton stuff toi-même",
 "nokazu": "Vois ce qu'il te reste à faire",
 "dpln": "Débloque une quête ou un donjon",
 "ganymede": "Suis un guide sans quitter le jeu",
 "dofusguide": "Suis un guide et tes outils en jeu",
 "tougli": "Coche les étapes de chaque Dofus",
 "dotrofus": "Fais une quête pas à pas",
 "dofensive": "Connais les sorts d'un monstre",
 "metamob": "Échange tes monstres pour l'Ocre",
 "metamob-r": "Échange tes monstres pour l'Ocre",
 "teckium": "Trouve où tombe un objet",
 "teckium-r": "Pioche un outil gratuit",
 "retrotools": "Repère-toi sur la carte",
 "solomonk": "Trouve quel monstre donne quoi",
 "monifus": "Suis tes achats et reventes",
 "wowhead-f": "Cherche n'importe quelle info",
 "foreverdb": "Fouille les objets et les talents",
 "wowhead": "Cherche n'importe quelle info",
 "icyveins": "Apprends à jouer ta classe",
 "warcraftmaps": "Trouve une tenue complète",
 "hallofmogs": "Inspire-toi des joueurs",
 "mobalytics": "Suis le guide de ta classe",
 "foreverspec": "Suis un build complet",
 "foreverera": "Choisis ton équipement par niveau",
 "wowsims": "Simule ton perso",
 "mythicsim": "Trouve ton meilleur équipement",
 "raidbots": "Simule ton perso",
 "murlok": "Copie les meilleurs joueurs",
 "warcraftlogs-f": "Analyse tes combats de raid",
 "warcraftlogs": "Analyse tes combats de raid",
 "raiderio": "Regarde ton score",
 "ahledger": "Suis le prix d'un objet",
 "undermine-f": "Surveille l'hôtel des ventes",
 "undermine": "Surveille l'hôtel des ventes",
 "curseforge-f": "Télécharge tes addons",
 "curseforge": "Télécharge tes addons"
};
/* Les incontournables de chaque version, dans l'ordre : c'est ici qu'on choisit les sites mis en avant */
const TOP={
 d3:['dpln','teckium','dofusbook','huzounet','barbofus','metamob','ganymede','dofusguide'],
 retro:['dotrofus','solomonk','dofusbookretro','metamob-r'],
 forever:['wowhead-f','curseforge-f','warcraftlogs-f','mobalytics','foreverdb'],
 retail:['wowhead','raiderio','warcraftlogs','icyveins','murlok','raidbots','curseforge']};
/* La question en bas de « Mon espace » */
const VOTE=['Un décor qui grandit avec mes objets','Suivre toute ma collection','Partager ma page'];
