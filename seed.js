'use strict';
const AD42='ad42', P='Dossier de préparation AD42, 24/12/2026 — récapitulatif de travail, non inventaire officiel.';
const institutionsSeed=[
{id:AD42,name:'Archives départementales de la Loire',abbr:'AD42',type:'Archives départementales',url:'https://archives.loire.fr/',address:'6 rue Barrouin, 42000 Saint-Étienne',email:'archives@loire.fr',phone:'04 77 93 58 78',catalog:'https://archives.loire.fr/',source:'https://www.loire.fr/jcms/lw_1334387/fr/les-archives-departementales-de-la-loire',notes:'État civil, registres paroissiaux, successions, cadastre, notaires. Vérifier les horaires avant une visite.'},
{id:'ad69',name:'Archives départementales et métropolitaines du Rhône',abbr:'AD69',type:'Archives départementales',url:'https://archives.rhone.fr/',address:'34 rue Général Mouton-Duvernet, 69003 Lyon',email:'archives@rhone.fr',phone:'04 72 35 35 00',catalog:'https://archives.rhone.fr/',source:'https://www.lyon.fr/lieu/archives/archives-departementales-et-metropolitaines',notes:'Archives du Rhône et de la métropole de Lyon.'},
{id:'adlyon',name:'Archives historiques du diocèse de Lyon',abbr:'Diocèse Lyon',type:'Archives diocésaines',url:'https://archives-lyon.catholique.fr/',address:'7 place Saint-Irénée, 69321 Lyon Cedex 05',email:'archives@lyon.catholique.fr',phone:'04 26 20 52 03',catalog:'https://lyon.catholique.fr/infos-utiles/demarches-administratives/',source:'https://archives-lyon.catholique.fr/',notes:'Registres de catholicité ; accès sur demande selon les conditions de communication.'},
{id:'memo',name:'Mémo — Bibliothèque numérique de Roanne',abbr:'Mémo Roanne',type:'Bibliothèque',url:'https://memo-roanne.fr/',address:'30 avenue de Paris, 42300 Roanne',phone:'04 77 23 71 50',catalog:'https://memo-roanne.fr/decouvrir_fonds.php?id_fonds=85',source:'https://memo-roanne.fr/decouvrir_fonds.php?id_fonds=85',notes:'Fonds patrimoniaux complémentaires des archives municipales.'},
{id:'amroanne',name:'Archives municipales de Roanne',abbr:'AM Roanne',type:'Archives municipales',url:'',catalog:'',address:'Centre administratif Paul Pillet, Roanne',email:'amcr@roannais-agglomeration.fr',phone:'04 77 23 47 25',source:'https://www.aggloroanne.fr/fileadmin/Aggloroanne.fr/6_Documents/Actualites/2025/12_-_D%C3%A9cembre_2025/2025_11_MAG_VILLE_D%C3%89CEMBRE_OK_DIFF_planche.pdf#page=12',notes:'Consultations sur rendez-vous ; vérifier les modalités avant déplacement.'},
{id:'an',name:'Archives nationales',abbr:'AN',type:'Archives nationales',url:'https://www.archives-nationales.culture.gouv.fr/',catalog:'https://www.archives-nationales.culture.gouv.fr/',source:'https://www.archives-nationales.culture.gouv.fr/'},
{id:'shd',name:'Service historique de la Défense',abbr:'SHD',type:'Archives militaires',url:'https://www.servicehistorique.sga.defense.gouv.fr/',catalog:'https://www.servicehistorique.sga.defense.gouv.fr/',source:'https://www.servicehistorique.sga.defense.gouv.fr/',notes:'Ressources militaires ; coordonnées à compléter.'},
{id:'bnf',name:'Bibliothèque nationale de France',abbr:'BnF',type:'Bibliothèque',url:'https://www.bnf.fr/',catalog:'https://gallica.bnf.fr/',source:'https://gallica.bnf.fr/accueil/fr/html/a-propos',notes:'Gallica : presse, livres, cartes et images.'},
{id:'ign',name:'Institut national de l’information géographique et forestière',abbr:'IGN',type:'Cartographie',url:'https://www.ign.fr/',catalog:'https://remonterletemps.ign.fr/',notes:'Remonter le temps : cartes et photographies aériennes historiques.'}
];
const S='Saint-Just-la-Pendue';
const seedCote=(id,code,title,type,commune,start,end,notes='',status='À vérifier')=>({id:'c-'+id,code,title,type,commune,start,end,notes,status,institution:AD42,source:P,access:'À préciser',url:'',project:'',tags:'',checkedDate:''});
const cotesSeed=[
{...seedCote('bms1765','','Registre BMS de 1765 — recherche à compléter','BMS',S,1765,1765,'Année recherchée, et non dates extrêmes du registre. Cote non confirmée ; consulter l’inventaire officiel.','À identifier'),source:'Demande de recherche ; aucune cote confirmée.'},
seedCote('1963','3 P 1963','État de sections','Cadastre',S,1834,1834,'Repère de travail pour le cadastre de Pomeys, Villard et Valentin.'),
seedCote('1964','3 P 1964','Matrice ancienne — folios 1 à 540','Cadastre',S,'','','Dates extrêmes à relever.'),
seedCote('1965','3 P 1965','Matrice ancienne — folios 541 à 1060','Cadastre',S,'',''),
seedCote('1966','3 P 1966','Matrice ancienne — folios 1061 à 1460','Cadastre',S,'',''),
...['1967','1968','1969'].map(n=>seedCote(n,'3 P '+n,'Matrice des propriétés non bâties','Cadastre',S,'','','Ensemble de matrices : 1913–1969. Dates propres à cette cote à vérifier.')),
...['1970','1971'].map(n=>seedCote(n,'3 P '+n,'Matrice des propriétés bâties','Cadastre',S,'','','Ensemble de matrices : 1911–1969. Dates propres à cette cote à vérifier.')),
seedCote('plans','1712 VT 33','Plans cadastraux — repère de fonds','Cadastre',S,'','','Repères numériques 33_42, 33_49 à 33_51 à vérifier.'),
seedCote('9721','4 Q 9721','Indicateur des hypothèques de Roanne','Hypothèques','Roanne','',''),
seedCote('9737','4 Q 9737','Table des hypothèques de Roanne','Hypothèques','Roanne','','','Vue 22 ; repère de recherche.'),
...['16625','16626','16627'].map(n=>seedCote(n,'3 Q '+n,'Table de successions et absences','Successions','Saint-Symphorien-de-Lay','','','Cote de la table, pas du registre de déclarations de mutation par décès.')),
...['325','381','385','395','399'].map(n=>seedCote('not'+n,'5 E 28/'+n,'Minutes notariales — piste de recherche','Notariat','','','','Contenu et dates extrêmes à confirmer auprès de l’inventaire.')),
seedCote('203','3 R 203','Dossiers du combattant — piste de recherche','Archives militaires','','','','Vérifier l’intitulé et la couverture de la cote.'),
];
const initialState=()=>({version:1,institutions:structuredClone(institutionsSeed),cotes:structuredClone(cotesSeed),refs:[],projects:['Anatomie d’une vie','Visages de la Grande Guerre','Histoire locale','GénéaIkare'],visits:[]});
