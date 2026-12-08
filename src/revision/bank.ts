export type BankQ = {
  id: string;
  topic: "www" | "html" | "forms" | "css";
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export const BANK: BankQ[] = [
  {
    "id": "b01",
    "topic": "www",
    "prompt": "Vrai ou faux. Internet est un réseau de réseaux.",
    "choices": [
      "Vrai",
      "Faux"
    ],
    "answer": 0,
    "why": "Vrai. La diapo dit : Internet est un réseau de réseaux, qui relie des réseaux entre eux."
  },
  {
    "id": "b02",
    "topic": "www",
    "prompt": "Vrai ou faux. Une personne ou une organisation possède Internet en entier.",
    "choices": [
      "Vrai",
      "Faux"
    ],
    "answer": 1,
    "why": "Faux. Personne ne possède Internet dans son intégralité, et personne ne le contrôle entièrement."
  },
  {
    "id": "b03",
    "topic": "www",
    "prompt": "Sur quoi repose Internet, selon le cours ?",
    "choices": [
      "Un seul ordinateur central",
      "Une infrastructure physique qui relie des réseaux",
      "Uniquement le Wi-Fi de l'UQO",
      "Le langage HTML"
    ],
    "answer": 1,
    "why": "Internet est plutôt un concept. Il repose sur des câbles et des machines qui connectent des réseaux à d'autres réseaux."
  },
  {
    "id": "b04",
    "topic": "www",
    "prompt": "Que signifie WWW ?",
    "choices": [
      "World Wide Web",
      "Wireless Web Window",
      "Web Without Wires",
      "Wide Web Windows"
    ],
    "answer": 0,
    "why": "WWW, le Web, ou W3 : trois noms pour la même chose."
  },
  {
    "id": "b05",
    "topic": "www",
    "prompt": "Vrai ou faux. Web et Internet sont des synonymes.",
    "choices": [
      "Vrai",
      "Faux"
    ],
    "answer": 1,
    "why": "Faux. C'est la phrase vraie ou fausse de la diapo. Le Web est une partie d'Internet, pas un autre mot pour Internet."
  },
  {
    "id": "b06",
    "topic": "www",
    "prompt": "Un document hypertexte statique, c'est…",
    "choices": [
      "Un document préparé et stocké d'avance",
      "Un document qui change selon l'utilisateur",
      "Une vidéo en direct",
      "Un commentaire"
    ],
    "answer": 0,
    "why": "Statique : prêt d'avance. Dynamique : il évolue selon ce que l'utilisateur fait."
  },
  {
    "id": "b07",
    "topic": "www",
    "prompt": "Le Web est construit…",
    "choices": [
      "À la place d'Internet",
      "Au-dessus d'Internet",
      "Sans aucun réseau",
      "Uniquement dans le navigateur Safari"
    ],
    "answer": 1,
    "why": "Le Web est un modèle de partage d'informations construit au-dessus d'Internet. C'est un moyen d'accéder à l'information via Internet."
  },
  {
    "id": "b08",
    "topic": "www",
    "prompt": "HTTP veut dire…",
    "choices": [
      "Hypertext Transfer Protocol",
      "High Transfer Text Page",
      "Home Tool Transfer Protocol",
      "Hyperlink Text Type"
    ],
    "answer": 0,
    "why": "Hypertext Transfer Protocol. C'est le fondement de la communication de données du World Wide Web."
  },
  {
    "id": "b09",
    "topic": "www",
    "prompt": "HTTP est décrit dans le cours comme un protocole…",
    "choices": [
      "De courrier électronique seulement",
      "D'application, pour des systèmes distribués, collaboratifs et hypermédia",
      "Qui remplace HTML",
      "Réservé aux images"
    ],
    "answer": 1,
    "why": "Retiens les trois mots : distribués, collaboratifs, hypermédia."
  },
  {
    "id": "b10",
    "topic": "www",
    "prompt": "Qui a créé le World Wide Web, et en quelle année, dans le cours ?",
    "choices": [
      "Bill Gates en 1995",
      "Tim Berners-Lee en 1991",
      "Le W3C en 2014",
      "Le CERN en 2009"
    ],
    "answer": 1,
    "why": "Sir Timothy Berners-Lee, 1991. 2014, c'est HTML5. 2009, c'est l'arrêt de XHTML 2."
  },
  {
    "id": "b11",
    "topic": "www",
    "prompt": "Que permet le CERN quand il libère le code du Web ?",
    "choices": [
      "Seulement le consulter",
      "L'utiliser, le dupliquer, le modifier et le redistribuer",
      "Le vendre sans le modifier",
      "L'utiliser seulement à l'université"
    ],
    "answer": 1,
    "why": "Le CERN renonce aux droits sur le code source et sur la forme binaire."
  },
  {
    "id": "b12",
    "topic": "www",
    "prompt": "Vrai ou faux. Le Web n'est qu'une toute petite partie sans importance d'Internet.",
    "choices": [
      "Vrai",
      "Faux"
    ],
    "answer": 1,
    "why": "Faux. La diapo dit qu'il en est une partie, bien qu'en grande partie. Mais ce n'est pas un synonyme."
  },
  {
    "id": "b13",
    "topic": "html",
    "prompt": "Au départ, HTML servait à préciser…",
    "choices": [
      "Seulement la couleur",
      "Le contenu, la structure et aussi la présentation",
      "Seulement les images",
      "Seulement CSS"
    ],
    "answer": 1,
    "why": "À l'origine : contenu, structure et présentation. La nouvelle façon : contenu et structure. La présentation se fait ailleurs, en CSS."
  },
  {
    "id": "b14",
    "topic": "html",
    "prompt": "HTML 2.0, dans la diapo, c'est…",
    "choices": [
      "1995",
      "1997",
      "1999",
      "2014"
    ],
    "answer": 0,
    "why": "1995 HTML 2. 1997 HTML 3.2. 1999 HTML 4. 2014 HTML 5."
  },
  {
    "id": "b15",
    "topic": "html",
    "prompt": "HTML 3.2 est associé, dans le cours, à…",
    "choices": [
      "La fin des cadres",
      "Les guerres de navigateurs",
      "L'invention de HTTP",
      "PNG"
    ],
    "answer": 1,
    "why": "1997 : HTML 3.2, guerres de navigateurs."
  },
  {
    "id": "b16",
    "topic": "html",
    "prompt": "Qu'est-ce que HTML 4.0 apporte, selon la diapo ?",
    "choices": [
      "Il supprime CSS",
      "Beaucoup de fonctions nouvelles, et les feuilles de style",
      "Il invente les formulaires radio seulement",
      "Il arrête XHTML"
    ],
    "answer": 1,
    "why": "1999. Les feuilles de style en cascade arrivent avec cette génération, pour sortir la présentation du HTML."
  },
  {
    "id": "b17",
    "topic": "html",
    "prompt": "XHTML 1.0 est placé en…",
    "choices": [
      "1995",
      "1999",
      "2000",
      "2014"
    ],
    "answer": 2,
    "why": "2000 : XHTML 1.0. 2001 : XHTML 1.1."
  },
  {
    "id": "b18",
    "topic": "html",
    "prompt": "XHTML 1.1, c'est…",
    "choices": [
      "XHTML 1.0 modularisé, et les cadres sont supprimés",
      "Le retour des frames",
      "HTML5",
      "Une feuille CSS"
    ],
    "answer": 0,
    "why": "2001. Modularisé, et plus de trames, donc plus de cadres."
  },
  {
    "id": "b19",
    "topic": "html",
    "prompt": "En 2009, que se passe-t-il ?",
    "choices": [
      "HTML5 sort",
      "XHTML 2.0 est arrêté et le W3C prend HTML5",
      "Internet est inventé",
      "CSS est interdit"
    ],
    "answer": 1,
    "why": "XHTML 2 s'arrête en 2009. HTML5, lui, est daté de 2014 dans le cours."
  },
  {
    "id": "b20",
    "topic": "html",
    "prompt": "HTML5 est décrit comme…",
    "choices": [
      "Conçu pour le web, maintenant et dans le futur",
      "Un remplacement de HTTP",
      "Un format d'image",
      "Une balise vide"
    ],
    "answer": 0,
    "why": "2014. Conçu pour le web d'aujourd'hui et de demain."
  },
  {
    "id": "b21",
    "topic": "html",
    "prompt": "Pourquoi le cours parle de XHTML et des petits appareils ?",
    "choices": [
      "Ils sont trop rapides",
      "Ils manquent souvent de ressources pour interpréter un mauvais balisage",
      "Ils ne lisent pas le texte",
      "Ils interdisent les titres"
    ],
    "answer": 1,
    "why": "Téléphones et petits appareils : un langage bâclé est trop lourd à comprendre. D'où une syntaxe plus stricte."
  },
  {
    "id": "b22",
    "topic": "html",
    "prompt": "Quel avantage du XHTML est cité ?",
    "choices": [
      "Une syntaxe plus stricte, des documents plus clairs, qu'on peut valider",
      "Aucune règle",
      "Il interdit les paragraphes",
      "Il mélange le CSS dans chaque mot"
    ],
    "answer": 0,
    "why": "HTML est laxiste. XHTML est plus strict. On peut vérifier l'exactitude, et les navigateurs s'entendent mieux."
  },
  {
    "id": "b23",
    "topic": "html",
    "prompt": "Une balise d'ouverture et de fermeture ressemble à…",
    "choices": [
      "nom et /nom entre chevrons",
      "seulement un point-virgule",
      "un commentaire CSS",
      "une classe avec un point"
    ],
    "answer": 0,
    "why": "Ouvre avec le nom, ferme avec le nom précédé d'un slash. Exemple du cours : un paragraphe."
  },
  {
    "id": "b24",
    "topic": "html",
    "prompt": "Une balise sans contenu s'écrit…",
    "choices": [
      "nom, slash, entre chevrons",
      "Toujours avec un texte au milieu",
      "Comme un commentaire",
      "Seulement dans CSS"
    ],
    "answer": 0,
    "why": "Forme vide : chevron, nom, espace, slash, chevron. L'exemple du cours est br."
  },
  {
    "id": "b25",
    "topic": "html",
    "prompt": "Un commentaire HTML s'écrit…",
    "choices": [
      "Entre chevrons, point d'exclamation, deux tirets",
      "Entre slash étoile",
      "Avec deux barres",
      "Avec un dièse"
    ],
    "answer": 0,
    "why": "Commentaire HTML : chevron, point d'exclamation, deux tirets, puis le texte, puis deux tirets et chevron. En CSS, c'est slash étoile."
  },
  {
    "id": "b26",
    "topic": "html",
    "prompt": "Le navigateur ignore tout ceci, sauf un cas. Lequel est ignoré ?",
    "choices": [
      "Un commentaire",
      "Le texte d'un titre h1",
      "Le alt d'une image",
      "Le href d'un lien"
    ],
    "answer": 0,
    "why": "Il ignore les commentaires, les balises inconnues, les sauts de ligne, les espaces multiples et les tabulations."
  },
  {
    "id": "b27",
    "topic": "html",
    "prompt": "Dans quelle balise les espaces et les sauts de ligne sont-ils gardés ?",
    "choices": [
      "pre",
      "br",
      "hr",
      "meta"
    ],
    "answer": 0,
    "why": "pre veut dire préformaté. Ailleurs, plusieurs espaces deviennent un seul espace."
  },
  {
    "id": "b28",
    "topic": "html",
    "prompt": "La balise p, selon le cours…",
    "choices": [
      "Rompt la ligne et insère une ligne vide",
      "Met le texte en gras",
      "Crée un lien",
      "Valide la page"
    ],
    "answer": 0,
    "why": "Le paragraphe casse la ligne actuelle, puis laisse une ligne vide avant la suite."
  },
  {
    "id": "b29",
    "topic": "html",
    "prompt": "La balise de fermeture du paragraphe…",
    "choices": [
      "Est obligatoire en XHTML, pas en HTML",
      "Est interdite",
      "Se met dans head",
      "Remplace doctype"
    ],
    "answer": 0,
    "why": "En XHTML, il faut fermer p. En HTML, le cours dit que ce n'est pas exigé."
  },
  {
    "id": "b30",
    "topic": "html",
    "prompt": "Dans le squelette du cours, meta charset vaut…",
    "choices": [
      "utf-8",
      "ascii",
      "latin-1 seulement",
      "png"
    ],
    "answer": 0,
    "why": "Dans head : title, puis meta charset utf-8. html a souvent lang."
  },
  {
    "id": "b31",
    "topic": "html",
    "prompt": "Jusqu'où vont les titres ?",
    "choices": [
      "h4 seulement",
      "h6",
      "h10",
      "h2"
    ],
    "answer": 1,
    "why": "h1, h2, h3, h4, et on peut aller jusqu'à h6."
  },
  {
    "id": "b32",
    "topic": "html",
    "prompt": "blockquote sert à…",
    "choices": [
      "Une longue citation, en retrait des deux côtés",
      "Une liste numérotée",
      "Une image",
      "Un mot de passe"
    ],
    "answer": 0,
    "why": "C'est un bloc de citation, pas un simple italique."
  },
  {
    "id": "b33",
    "topic": "html",
    "prompt": "Pourquoi le cours déconseille b et i ?",
    "choices": [
      "Ils sont une mauvaise forme. On utilise strong et em",
      "Ils sont interdits par HTTP",
      "Ils créent des tableaux",
      "Ils ne ferment jamais"
    ],
    "answer": 0,
    "why": "b met en gras, i en italique, mais c'est de la présentation. strong est l'emphase forte, em l'emphase normale."
  },
  {
    "id": "b34",
    "topic": "html",
    "prompt": "sub et sup veulent dire…",
    "choices": [
      "Indice et exposant",
      "Lien et image",
      "Gras et italique",
      "Ligne et colonne"
    ],
    "answer": 0,
    "why": "sub descend le texte, en indice. sup le monte, en exposant."
  },
  {
    "id": "b35",
    "topic": "html",
    "prompt": "hr en HTML5, c'est…",
    "choices": [
      "Un saut thématique",
      "Un lien mailto",
      "Une image obligatoire",
      "Un commentaire"
    ],
    "answer": 0,
    "why": "En HTML 4, hr était une ligne horizontale. En HTML5, c'est un changement de sujet. Le trait se stylise en CSS. Les attributs de présentation sont retirés."
  },
  {
    "id": "b36",
    "topic": "html",
    "prompt": "Une entité de caractère commence par…",
    "choices": [
      "Une esperluette et finit par un point-virgule",
      "Un dièse seul",
      "Une barre oblique",
      "Le mot css"
    ],
    "answer": 0,
    "why": "Forme : esperluette, puis un nom ou un numéro, puis point-virgule."
  },
  {
    "id": "b37",
    "topic": "html",
    "prompt": "L'entité quot et le numéro 34 affichent…",
    "choices": [
      "Un guillemet double",
      "Un espace",
      "Un euro",
      "Un degré"
    ],
    "answer": 0,
    "why": "Les deux écrivent le même caractère : le guillemet double. La diapo le montre avec quot et avec le numéro 34."
  },
  {
    "id": "b38",
    "topic": "html",
    "prompt": "Quelle entité affiche le signe plus petit que ?",
    "choices": [
      "lt",
      "gt",
      "amp",
      "nbsp"
    ],
    "answer": 0,
    "why": "lt : plus petit. gt : plus grand. amp : esperluette. nbsp : espace insécable."
  },
  {
    "id": "b39",
    "topic": "html",
    "prompt": "frac12 affiche…",
    "choices": [
      "Un demi",
      "Un quart",
      "Trois quarts",
      "Un degré"
    ],
    "answer": 0,
    "why": "frac14 un quart, frac12 un demi, frac34 trois quarts."
  },
  {
    "id": "b40",
    "topic": "html",
    "prompt": "L'entité copy représente…",
    "choices": [
      "Le copyright",
      "L'arobase",
      "Un euro",
      "Un espace"
    ],
    "answer": 0,
    "why": "copy veut dire copyright. La colonne de la diapo montre une arobase à côté : c'est une coquille. L'entité reste le symbole copyright."
  },
  {
    "id": "b41",
    "topic": "html",
    "prompt": "Que va-t-on voir avec le texte : Esperluette, puis l'entité amp ?",
    "choices": [
      "Esperluette, puis le signe &",
      "Le mot amp",
      "Rien",
      "Une erreur de page"
    ],
    "answer": 0,
    "why": "L'entité amp est remplacée par le caractère esperluette. Le navigateur n'affiche pas le mot amp."
  },
  {
    "id": "b42",
    "topic": "html",
    "prompt": "Les métadonnées, c'est…",
    "choices": [
      "Des données sur les données",
      "Le texte du paragraphe",
      "Une liste à puces",
      "Le protocole HTTP"
    ],
    "answer": 0,
    "why": "Souvent pour les moteurs de recherche. La balise meta vide se place dans head, avec name et content."
  },
  {
    "id": "b43",
    "topic": "html",
    "prompt": "Quels attributs une image doit-elle avoir ?",
    "choices": [
      "src et alt",
      "href et alt",
      "action et name",
      "rows et cols"
    ],
    "answer": 0,
    "why": "src : le fichier. alt : le texte si l'image ne s'affiche pas. width et height donnent la taille en pixels, mais src et alt sont obligatoires."
  },
  {
    "id": "b44",
    "topic": "html",
    "prompt": "GIF, dans le cours…",
    "choices": [
      "8 bits, 256 couleurs",
      "24 bits, 16 millions de couleurs",
      "Sans aucune compression",
      "Un format audio"
    ],
    "answer": 0,
    "why": "GIF : 256 couleurs. JPEG : 24 bits, environ 16 millions, compression plus forte, mais avec perte."
  },
  {
    "id": "b45",
    "topic": "html",
    "prompt": "PNG, selon la diapo…",
    "choices": [
      "Sans perte, souvent plus gros qu'un JPEG",
      "Toujours plus petit qu'un GIF et avec perte",
      "Un format de son",
      "Interdit en HTML5"
    ],
    "answer": 0,
    "why": "PNG est plus récent. Le cours dit qu'il devrait remplacer GIF et JPEG. Pas de données perdues, fichier plus volumineux qu'un JPEG."
  },
  {
    "id": "b46",
    "topic": "html",
    "prompt": "Quels autres formats d'image le cours cite-t-il, en plus de GIF, JPEG et PNG ?",
    "choices": [
      "BMP, TIF, EPS",
      "MP3, Wav, Ogg",
      "MP4, WebM",
      "PDF seulement"
    ],
    "answer": 0,
    "why": "BMP, TIF et EPS sont cités comme autres formats. Les trois formats normaux du cours restent GIF, JPEG et PNG."
  },
  {
    "id": "b47",
    "topic": "html",
    "prompt": "L'attribut obligatoire d'un lien a est…",
    "choices": [
      "href",
      "src",
      "alt",
      "action"
    ],
    "answer": 0,
    "why": "href dit où aller. Quatre formes : adresse complète, chemin relatif, dièse vers une ancre, mailto."
  },
  {
    "id": "b48",
    "topic": "html",
    "prompt": "Un lien relatif du cours ressemble à…",
    "choices": [
      "href égal à myimage.png, sans adresse http",
      "src égal à la page",
      "action égal à php",
      "link dans le head seulement"
    ],
    "answer": 0,
    "why": "Pas d'adresse complète : le fichier est à côté de la page. L'adresse complète commence par http."
  },
  {
    "id": "b49",
    "topic": "html",
    "prompt": "Pour une ancre interne, on crée d'abord…",
    "choices": [
      "Un id sur l'élément cible",
      "Une balise audio",
      "Un colspan",
      "Une classe vente"
    ],
    "answer": 0,
    "why": "Exemple : un titre avec id. Le lien utilise href égal dièse, puis ce même id."
  },
  {
    "id": "b50",
    "topic": "html",
    "prompt": "Un lien vers une ancre d'une autre page s'écrit…",
    "choices": [
      "nom du fichier, dièse, id",
      "seulement le dièse",
      "mailto deux-points id",
      "src dièse id"
    ],
    "answer": 0,
    "why": "Exemple du cours : myimage.html, dièse, myimage."
  },
  {
    "id": "b51",
    "topic": "html",
    "prompt": "mailto dans href sert à…",
    "choices": [
      "Ouvrir un courriel",
      "Afficher une image",
      "Valider le HTML",
      "Charger une feuille CSS"
    ],
    "answer": 0,
    "why": "Exemple : mailto, deux-points, puis l'adresse. Le texte du lien peut être : envoyez-moi vos questions."
  },
  {
    "id": "b52",
    "topic": "html",
    "prompt": "ul et ol…",
    "choices": [
      "ul est à puces, ol est numérotée. Les deux utilisent li",
      "ul est numérotée, ol est à puces",
      "Les deux utilisent dt",
      "ul remplace table"
    ],
    "answer": 0,
    "why": "li entoure chaque élément. dl est une autre liste : les définitions."
  },
  {
    "id": "b53",
    "topic": "html",
    "prompt": "Dans une liste de définitions…",
    "choices": [
      "dl entoure, dt est le terme, dd est la définition",
      "ul entoure, dt est la définition",
      "ol, puis caption",
      "table, puis li"
    ],
    "answer": 0,
    "why": "dt : le mot. dd : son explication. Attention, un exemple de diapo ferme un dt avec un li : c'est une erreur de frappe."
  },
  {
    "id": "b54",
    "topic": "html",
    "prompt": "Un tableau HTML se construit…",
    "choices": [
      "Ligne par ligne, pas colonne par colonne",
      "Colonne par colonne seulement",
      "Avec des li",
      "Dans le head"
    ],
    "answer": 0,
    "why": "table entoure. tr est une ligne. La taille n'est pas donnée : le navigateur la calcule."
  },
  {
    "id": "b55",
    "topic": "html",
    "prompt": "caption, th et td…",
    "choices": [
      "caption est le titre, th une cellule d'en-tête, td une donnée",
      "caption est une image, th un lien, td un son",
      "Les trois sont des listes",
      "td est le titre du document"
    ],
    "answer": 0,
    "why": "On peut aussi grouper avec thead, tbody et tfoot : en-tête, corps, pied."
  },
  {
    "id": "b56",
    "topic": "html",
    "prompt": "La diapo dit que rowspan suit le nombre de colonnes. Tu retiens…",
    "choices": [
      "C'est inversé. rowspan fusionne des lignes, vers le bas",
      "La diapo a raison",
      "rowspan veut dire couleur",
      "rowspan est interdit en HTML5"
    ],
    "answer": 0,
    "why": "row, ligne, hauteur. col, colonne, largeur. La phrase de la diapo est à l'envers. Ne la recopie pas."
  },
  {
    "id": "b57",
    "topic": "html",
    "prompt": "colspan égal 2 fait…",
    "choices": [
      "Une cellule large de 2 colonnes",
      "Une cellule haute de 2 lignes",
      "Deux tableaux",
      "Une bordure de 2 pixels"
    ],
    "answer": 0,
    "why": "colspan élargit. rowspan allonge. Dans un exemple, le texte dit 5 colonnes alors que le code met 4 : fie-toi au nombre écrit dans colspan."
  },
  {
    "id": "b58",
    "topic": "forms",
    "prompt": "À quoi sert un formulaire, dans le cours ?",
    "choices": [
      "À faire interagir l'utilisateur et envoyer des informations",
      "À changer la police de toute la page",
      "À commenter le CSS",
      "À remplacer HTTP"
    ],
    "answer": 0,
    "why": "form transmet des informations au serveur. Pour les traiter vraiment, le cours dit qu'il faut un langage comme JavaScript ou PHP."
  },
  {
    "id": "b59",
    "topic": "forms",
    "prompt": "La balise form est…",
    "choices": [
      "Le contenant des champs",
      "Une balise vide comme br",
      "Un sélecteur CSS",
      "Une entité"
    ],
    "answer": 0,
    "why": "Dedans : texte, mot de passe, zone multiligne, liste, cases, radios, boutons, étiquettes."
  },
  {
    "id": "b60",
    "topic": "forms",
    "prompt": "L'attribut action…",
    "choices": [
      "Dit ce qui se passe à l'envoi",
      "Donne la couleur du bouton",
      "Remplace label",
      "Choisit le format MP3"
    ],
    "answer": 0,
    "why": "Exemple du cours : form action égal guillemets vides. action indique quoi faire quand le formulaire est soumis."
  },
  {
    "id": "b61",
    "topic": "forms",
    "prompt": "label sert à…",
    "choices": [
      "Associer un texte explicatif à un champ",
      "Envoyer le formulaire",
      "Créer une ancre",
      "Valider sur le W3C"
    ],
    "answer": 0,
    "why": "C'est l'étiquette, le libellé. Le champ lui-même est souvent un input."
  },
  {
    "id": "b62",
    "topic": "forms",
    "prompt": "Un champ texte monoligne du cours utilise…",
    "choices": [
      "input type text, avec name et id",
      "textarea seulement",
      "select sans option",
      "img"
    ],
    "answer": 0,
    "why": "On peut ajouter value pour un texte déjà écrit, comme Enter your name dans la diapo."
  },
  {
    "id": "b63",
    "topic": "forms",
    "prompt": "type password…",
    "choices": [
      "Masque ce qui est tapé",
      "Affiche le mot en gras",
      "Envoie plusieurs cases",
      "Crée un titre h1"
    ],
    "answer": 0,
    "why": "Même idée qu'un champ texte, mais les caractères ne restent pas visibles. La diapo parle d'un libellé Password."
  },
  {
    "id": "b64",
    "topic": "forms",
    "prompt": "La diapo écrit column sur textarea. À l'examen, l'attribut juste est…",
    "choices": [
      "cols",
      "column",
      "colspan",
      "width"
    ],
    "answer": 0,
    "why": "rows donne le nombre de lignes. cols donne le nombre de colonnes. column, écrit tel quel sur la diapo, n'est pas le nom juste. Il manque aussi un chevron dans l'exemple."
  },
  {
    "id": "b65",
    "topic": "forms",
    "prompt": "Dans option value lat, texte Latté, qu'est-ce qui part au serveur ?",
    "choices": [
      "lat",
      "Latté",
      "select",
      "label"
    ],
    "answer": 0,
    "why": "Le visiteur lit Latté. La valeur envoyée est celle de value."
  },
  {
    "id": "b66",
    "topic": "forms",
    "prompt": "Une case à cocher, checkbox…",
    "choices": [
      "Permet plusieurs choix",
      "N'en permet qu'un dans le groupe",
      "Efface le formulaire",
      "Est un titre"
    ],
    "answer": 0,
    "why": "Plusieurs cases peuvent être cochées. checked égal checked en pré-coche une."
  },
  {
    "id": "b67",
    "topic": "forms",
    "prompt": "Des boutons radio du même choix doivent…",
    "choices": [
      "Partager le même name",
      "Avoir des name tous différents",
      "Être des textarea",
      "Être dans head"
    ],
    "answer": 0,
    "why": "Le name commun fait un groupe : un seul bouton reste choisi. Le texte affiché peut encore différer de value."
  },
  {
    "id": "b68",
    "topic": "forms",
    "prompt": "submit et reset…",
    "choices": [
      "submit envoie, reset efface",
      "Les deux effacent",
      "Les deux sont des images",
      "reset envoie au serveur"
    ],
    "answer": 0,
    "why": "Dans l'exemple café : Envoyer commande, et Réinitialiser commande."
  },
  {
    "id": "b69",
    "topic": "forms",
    "prompt": "Avant HTML5, pour jouer un son dans la page, il fallait…",
    "choices": [
      "Un plug-in, comme Flash ou le lecteur Microsoft",
      "La balise audio, déjà là",
      "Seulement CSS",
      "Une entité nbsp"
    ],
    "answer": 0,
    "why": "HTML5 ajoute la balise audio, puis une ou plusieurs balises source."
  },
  {
    "id": "b70",
    "topic": "forms",
    "prompt": "S'il y a plusieurs source dans audio, le navigateur…",
    "choices": [
      "Prend le premier fichier qu'il sait lire et ignore le reste",
      "Joue tous les fichiers en même temps",
      "Refuse la page",
      "Choisit toujours l'Ogg"
    ],
    "answer": 0,
    "why": "Mets le message de secours après les source, pour le navigateur qui ne sait pas lire l'élément."
  },
  {
    "id": "b71",
    "topic": "forms",
    "prompt": "Les trois formats audio du cours sont…",
    "choices": [
      "MP3, Wav et Ogg",
      "MP4, WebM et Ogg",
      "GIF, JPEG et PNG",
      "PNG, BMP et EPS"
    ],
    "answer": 0,
    "why": "Audio : MP3, Wav, Ogg. Vidéo : MP4, WebM, Ogg. Ne mélange pas les deux tableaux."
  },
  {
    "id": "b72",
    "topic": "forms",
    "prompt": "Internet Explorer, pour l'audio du cours…",
    "choices": [
      "Lit le MP3 seulement",
      "Lit tout",
      "Ne lit pas le MP3",
      "Lit seulement l'Ogg"
    ],
    "answer": 0,
    "why": "IE : MP3 oui, Wav non, Ogg non."
  },
  {
    "id": "b73",
    "topic": "forms",
    "prompt": "Safari, pour l'audio…",
    "choices": [
      "Ne lit pas l'Ogg",
      "Ne lit pas le MP3",
      "Ne lit que l'Ogg",
      "Ne lit aucun format"
    ],
    "answer": 0,
    "why": "Safari audio : MP3 oui, Wav oui, Ogg non. Chrome, Firefox et Opera lisent les trois, dans ce tableau."
  },
  {
    "id": "b74",
    "topic": "forms",
    "prompt": "controls égal controls sur audio crée…",
    "choices": [
      "Le lecteur : lecture, pause, progression, volume",
      "Un lien mailto",
      "Une liste ol",
      "La validation W3C"
    ],
    "answer": 0,
    "why": "Le cours ajoute : horloge, temps total, et pour la vidéo le plein écran si c'est disponible."
  },
  {
    "id": "b75",
    "topic": "forms",
    "prompt": "Quelle balise donne les différents fichiers d'un audio ou d'une vidéo ?",
    "choices": [
      "source",
      "img",
      "link",
      "meta"
    ],
    "answer": 0,
    "why": "audio ou video entoure. source désigne chaque fichier. Le texte qui suit est le message si rien ne marche."
  },
  {
    "id": "b76",
    "topic": "forms",
    "prompt": "Si aucune source vidéo n'est lisible…",
    "choices": [
      "Le navigateur affiche le texte de secours",
      "La page devient blanche sans message",
      "Il invente un MP4",
      "Il ouvre Photoshop"
    ],
    "answer": 0,
    "why": "Même idée que l'audio : le premier fichier lisible gagne. Sinon, on voit le texte mis dans l'élément."
  },
  {
    "id": "b77",
    "topic": "forms",
    "prompt": "Les trois formats vidéo du cours sont…",
    "choices": [
      "MP4, WebM et Ogg",
      "MP3, Wav et Ogg",
      "GIF, JPEG et PNG",
      "MIDI, WAV et PDF"
    ],
    "answer": 0,
    "why": "Vidéo : MP4, WebM, Ogg."
  },
  {
    "id": "b78",
    "topic": "forms",
    "prompt": "Internet Explorer et Safari, pour la vidéo…",
    "choices": [
      "Lisent le MP4, pas WebM ni Ogg",
      "Ne lisent que l'Ogg",
      "Lisent les trois",
      "Ne lisent rien"
    ],
    "answer": 0,
    "why": "Les deux : MP4 oui. WebM non. Ogg non."
  },
  {
    "id": "b79",
    "topic": "forms",
    "prompt": "Opera, dans le tableau vidéo du cours…",
    "choices": [
      "Ne lit pas le MP4. Lit WebM et Ogg",
      "Ne lit que le MP4",
      "Ne lit rien",
      "Lit seulement le MP3"
    ],
    "answer": 0,
    "why": "Chrome et Firefox lisent les trois. Opera : MP4 non, WebM oui, Ogg oui. C'est le tableau de la diapo, pas le web d'aujourd'hui."
  },
  {
    "id": "b80",
    "topic": "forms",
    "prompt": "autoplay veut dire…",
    "choices": [
      "La lecture démarre toute seule",
      "Le son est coupé",
      "Rien ne se télécharge",
      "La vidéo est cachée"
    ],
    "answer": 0,
    "why": "autoplay lance le média dès l'affichage. muted coupe le son au départ. loop recommence sans arrêt."
  },
  {
    "id": "b81",
    "topic": "forms",
    "prompt": "poster, sur une vidéo…",
    "choices": [
      "Une image affichée en attendant la lecture",
      "Le volume maximum",
      "Le titre de l'onglet",
      "La feuille CSS"
    ],
    "answer": 0,
    "why": "poster est l'adresse de cette image d'attente."
  },
  {
    "id": "b82",
    "topic": "forms",
    "prompt": "preload metadata…",
    "choices": [
      "Télécharge quelques infos : durée, taille, première image",
      "Ne télécharge rien",
      "Télécharge tout le fichier",
      "Efface le cache"
    ],
    "answer": 0,
    "why": "none : seulement quand on lance la lecture. auto : le fichier se charge tout seul. metadata : juste les informations."
  },
  {
    "id": "b83",
    "topic": "forms",
    "prompt": "La diapo dit que width donne la hauteur de la vidéo. Tu réponds…",
    "choices": [
      "Non. width est la largeur, height est la hauteur",
      "Oui, width veut dire hauteur",
      "width est un format audio",
      "width valide la page"
    ],
    "answer": 0,
    "why": "C'est une copie collée ratée. height : hauteur. width : largeur. Les deux sont en pixels."
  },
  {
    "id": "b84",
    "topic": "forms",
    "prompt": "preload égal preload, écrit dans un exemple du cours…",
    "choices": [
      "N'est pas une des trois valeurs prévues",
      "Veut dire metadata",
      "Est la valeur recommandée",
      "Remplace controls"
    ],
    "answer": 0,
    "why": "Les valeurs données sont none, metadata et auto. Le mot preload tout seul n'est pas dans cette liste."
  },
  {
    "id": "b85",
    "topic": "forms",
    "prompt": "Pourquoi beaucoup de pages du web ont des erreurs ?",
    "choices": [
      "Les navigateurs acceptent quand même le HTML bancal",
      "Le validateur invente des erreurs",
      "CSS interdit les titres",
      "HTTP efface les balises"
    ],
    "answer": 0,
    "why": "Les navigateurs sont faits pour être robustes. Le cours dit quand même de toujours valider sur validator.w3.org."
  },
  {
    "id": "b86",
    "topic": "forms",
    "prompt": "Où se trouve la liste de balises en fin de partie 2 ?",
    "choices": [
      "html, titres, listes, tableau, br, img, hr, strong, em, sub, sup, code, blockquote, pre",
      "Seulement audio et video",
      "Seulement les couleurs CSS",
      "Seulement form"
    ],
    "answer": 0,
    "why": "La diapo finale rappelle aussi meta, ul ol li, dl dt dd, table tr td th. code est dans cette liste."
  },
  {
    "id": "b87",
    "topic": "css",
    "prompt": "CSS sert à…",
    "choices": [
      "Décrire l'apparence et le format",
      "Remplacer tous les textes",
      "Créer le protocole HTTP",
      "Valider les images GIF"
    ],
    "answer": 0,
    "why": "On sépare le contenu de la présentation. HTML définit le contenu, par exemple h1 et p. Il n'a pas été fait pour porter tout le formatage."
  },
  {
    "id": "b88",
    "topic": "css",
    "prompt": "HTML 3.2 a posé problème parce que…",
    "choices": [
      "On a ajouté des balises de police et des couleurs dans le HTML",
      "Il interdisait les paragraphes",
      "Il supprimait Internet",
      "Il était trop strict"
    ],
    "answer": 0,
    "why": "Le cours appelle ça un cauchemar pour les développeurs. HTML 4 permet de sortir ce formatage dans un fichier css."
  },
  {
    "id": "b89",
    "topic": "css",
    "prompt": "La formule de la diapo est…",
    "choices": [
      "Page web égale HTML5 plus CSS",
      "Page web égale HTTP plus GIF",
      "Page web égale PHP seulement",
      "Page web égale une image JPEG"
    ],
    "answer": 0,
    "why": "Changer un seul fichier css peut changer l'apparence de toutes les pages du site."
  },
  {
    "id": "b90",
    "topic": "css",
    "prompt": "Un avantage du CSS cité au cours…",
    "choices": [
      "Le même style sert à beaucoup d'éléments et de pages",
      "Il faut recopier le style sur chaque mot",
      "On ne peut avoir qu'une seule apparence",
      "Le HTML devient illisible pour une machine"
    ],
    "answer": 0,
    "why": "Aussi : plusieurs feuilles, donc plusieurs habillages. Les erreurs de style sont plus faciles à trouver, car tout est au même endroit. Le contenu est plus simple à lire automatiquement."
  },
  {
    "id": "b91",
    "topic": "css",
    "prompt": "Dans une règle CSS…",
    "choices": [
      "Le sélecteur choisit l'élément. La déclaration est propriété, deux-points, valeur, point-virgule",
      "Le sélecteur est toujours un id",
      "La déclaration ne finit jamais",
      "On écrit la règle dans une entité"
    ],
    "answer": 0,
    "why": "Chaque déclaration se termine par un point-virgule. Le commentaire CSS est slash, étoile, texte, étoile, slash."
  },
  {
    "id": "b92",
    "topic": "css",
    "prompt": "Le style en ligne…",
    "choices": [
      "Ne vise qu'une balise et va contre le but d'un style commun",
      "Est la méthode préférée du W3C",
      "S'écrit dans un fichier .png",
      "Remplace le doctype"
    ],
    "answer": 0,
    "why": "Exemple : un p avec un attribut style. Le cours dit de l'utiliser avec modération. Le W3C le déconseille dans XHTML 1.1, en 2001."
  },
  {
    "id": "b93",
    "topic": "css",
    "prompt": "Une feuille de style de document…",
    "choices": [
      "Est écrite dans style, dans le head, et vaut pour cette page",
      "Vaut pour tout le site sans balise link",
      "Se met dans le pied de page seulement",
      "Est un format JPEG"
    ],
    "answer": 0,
    "why": "Elle ne concerne que le document où elle est écrite."
  },
  {
    "id": "b94",
    "topic": "css",
    "prompt": "Pour brancher un fichier monstyle.css, on écrit…",
    "choices": [
      "link rel stylesheet, dans le head, href vers le fichier",
      "img src monstyle.css",
      "audio controls",
      "meta name css"
    ],
    "answer": 0,
    "why": "link, rel stylesheet, type text/css, href vers le fichier. Le css lui-même contient les règles, pas la balise link."
  },
  {
    "id": "b95",
    "topic": "css",
    "prompt": "h1, h2, h3 avec des virgules…",
    "choices": [
      "Applique le même style aux trois",
      "Vise un h3 qui est dans un h2 qui est dans un h1",
      "Crée trois classes",
      "Est un commentaire"
    ],
    "answer": 0,
    "why": "La virgule groupe les sélecteurs. Sans virgule, ce n'est pas le même genre de règle. On peut aussi grouper plusieurs déclarations dans les mêmes accolades."
  },
  {
    "id": "b96",
    "topic": "css",
    "prompt": "p.warning vise…",
    "choices": [
      "Seulement les paragraphes de classe warning",
      "Tous les éléments de classe warning",
      "Un seul id",
      "Tous les h1"
    ],
    "answer": 0,
    "why": "Le nom de balise devant le point limite la classe. Un point seul, comme .vente, marche sur h1 ou p, du moment que la classe est vente."
  },
  {
    "id": "b97",
    "topic": "css",
    "prompt": "Un id…",
    "choices": [
      "Est unique. Le sélecteur commence par un dièse",
      "Se répète comme une classe",
      "S'écrit avec une esperluette",
      "Remplace html"
    ],
    "answer": 0,
    "why": "dièse section14 vise l'élément dont l'id est section14. h2 dièse section14 vise un h2 qui a cet id. p dièse section14 ne vise pas cet h2."
  },
  {
    "id": "b98",
    "topic": "css",
    "prompt": "Dans l'exemple, p dièse section14 est marqué d'une croix parce que…",
    "choices": [
      "L'élément qui a cet id est un h2, pas un p",
      "Les id sont interdits",
      "Le dièse est un commentaire",
      "Safari bloque les id"
    ],
    "answer": 0,
    "why": "Le sélecteur doit correspondre à la balise réelle. L'exemple du cours met l'id sur un h2."
  },
  {
    "id": "b99",
    "topic": "css",
    "prompt": "Les sept familles de propriétés citées sont…",
    "choices": [
      "Polices, listes, alignement, marges, couleurs, arrière-plans, bordures",
      "Audio, vidéo, image, lien, tableau, forme, meta",
      "HTTP, HTML, CSS, PHP, JS, GIF, PNG",
      "h1 jusqu'à h6, plus p"
    ],
    "answer": 0,
    "why": "Sept groupes : fonts, lists, alignment, margins, colors, backgrounds, borders."
  },
  {
    "id": "b100",
    "topic": "css",
    "prompt": "Un mot-clé CSS comme left ou small…",
    "choices": [
      "N'est pas sensible aux majuscules",
      "Doit être en majuscules",
      "Est interdit",
      "Remplace le point-virgule"
    ],
    "answer": 0,
    "why": "left ou LEFT, le cours dit que la casse ne compte pas pour ces mots-clés."
  },
  {
    "id": "b101",
    "topic": "css",
    "prompt": "Quelles unités ne suivent pas la taille du texte ?",
    "choices": [
      "px, pt, in, mm, cm et pc",
      "em, ex et le pourcentage",
      "seulement em",
      "seulement le pourcentage"
    ],
    "answer": 0,
    "why": "Non évolutives : pixels, points, pouces, millimètres, centimètres, picas. Évolutives : em, ex, pourcentage."
  },
  {
    "id": "b102",
    "topic": "css",
    "prompt": "Un pica, pc…",
    "choices": [
      "Vaut 12 points",
      "Vaut 1 pixel",
      "Est la hauteur du x",
      "Est un format vidéo"
    ],
    "answer": 0,
    "why": "pc est une unité typographique. 1 pc égale 12 pt."
  },
  {
    "id": "b103",
    "topic": "css",
    "prompt": "1em veut dire…",
    "choices": [
      "La taille de police actuelle",
      "Un pouce",
      "Un pixel",
      "La largeur de la page"
    ],
    "answer": 0,
    "why": "ex est la hauteur de la lettre x, souvent environ la moitié d'un em. Le pourcentage se rapporte aussi à la taille de police actuelle."
  },
  {
    "id": "b104",
    "topic": "css",
    "prompt": "Laquelle est légale ?",
    "choices": [
      "1.5em",
      "1.5 em",
      "1.5-em",
      "em 1.5"
    ],
    "answer": 0,
    "why": "Pas d'espace entre le nombre et l'unité. 1.5 em est illégal."
  },
  {
    "id": "b105",
    "topic": "css",
    "prompt": "Une couleur CSS peut s'écrire…",
    "choices": [
      "Par un nom, par rgb, ou en hexadécimal avec un dièse",
      "Seulement par un nom français",
      "Seulement en GIF",
      "Avec une balise font obligatoire"
    ],
    "answer": 0,
    "why": "Nom : red, green, pink. rgb : trois nombres, ou des pourcentages. Hexadécimal : dièse puis six symboles."
  },
  {
    "id": "b106",
    "topic": "css",
    "prompt": "font-family…",
    "choices": [
      "Donne une liste. Le navigateur prend la première police qu'il a",
      "Ne prend que la dernière",
      "Change la taille seulement",
      "Est un protocole"
    ],
    "answer": 0,
    "why": "Exemple : Arial, puis Arial Black entre guillemets parce que le nom a une espace, puis Futura, puis serif."
  },
  {
    "id": "b107",
    "topic": "css",
    "prompt": "Les familles génériques du cours sont…",
    "choices": [
      "serif, sans-serif et monospace",
      "gras, italique et souligné",
      "px, pt et em",
      "link, visited et hover"
    ],
    "answer": 0,
    "why": "Le navigateur a une police par défaut pour chacune. Le cours écrit aussi ces noms au pluriel dans les exemples, mais les mots CSS sont serif, sans-serif, monospace."
  },
  {
    "id": "b108",
    "topic": "css",
    "prompt": "font-size peut être…",
    "choices": [
      "Une longueur, un pourcentage, un em, ou un nom comme small ou xx-large",
      "Seulement en pouces",
      "Seulement bold",
      "Une couleur hexadécimale"
    ],
    "answer": 0,
    "why": "Noms cités : x-small, small, medium, large, x-large, xx-large. font-variant vaut normal, ou small-caps."
  },
  {
    "id": "b109",
    "topic": "css",
    "prompt": "font-style, selon le cours…",
    "choices": [
      "italic, oblique, ou normal. oblique est dit inutile",
      "seulement bold",
      "seulement underline",
      "une liste de polices"
    ],
    "answer": 0,
    "why": "italic pour l'italique. normal pour le droit. oblique est mentionné comme inutile."
  },
  {
    "id": "b110",
    "topic": "css",
    "prompt": "font-weight 400 et 700…",
    "choices": [
      "400 est normal, 700 est gras",
      "400 est gras, 700 est normal",
      "Les deux sont des couleurs",
      "700 est une erreur"
    ],
    "answer": 0,
    "why": "On peut écrire normal, bold, bolder, lighter, ou un multiple de 100 entre 100 et 900."
  },
  {
    "id": "b111",
    "topic": "css",
    "prompt": "La diapo écrit font-weight: border. Tu réponds…",
    "choices": [
      "C'est une faute de frappe. border n'est pas une graisse",
      "border veut dire gras",
      "border veut dire 400",
      "Il faut l'apprendre tel quel"
    ],
    "answer": 0,
    "why": "Les vraies valeurs : normal, bold, ou 700 pour le gras. border n'en fait pas partie."
  },
  {
    "id": "b112",
    "topic": "css",
    "prompt": "L'ordre du raccourci font est…",
    "choices": [
      "style, graisse, taille, famille",
      "famille, taille, graisse, style",
      "couleur, marge, police",
      "taille seulement"
    ],
    "answer": 0,
    "why": "Exemple du cours : italic, bolder, 14pt, Arial, serif."
  },
  {
    "id": "b113",
    "topic": "css",
    "prompt": "text-decoration peut valoir…",
    "choices": [
      "line-through, overline, underline ou none",
      "bold ou italic seulement",
      "serif ou sans-serif",
      "px ou em"
    ],
    "answer": 0,
    "why": "none enlève le soulignement d'un lien. Exemple : a link, text-decoration none."
  },
  {
    "id": "b114",
    "topic": "css",
    "prompt": "Les quatre états de lien, dans l'ordre obligatoire…",
    "choices": [
      "link, visited, hover, active",
      "active, hover, visited, link",
      "hover, link, active, visited",
      "visited, active, link, hover"
    ],
    "answer": 0,
    "why": "Mémo : love, hate. hover doit venir après link et visited. active doit venir après hover. La diapo écrit aussi actif en français : le vrai nom est active."
  },
  {
    "id": "b115",
    "topic": "css",
    "prompt": "Pourquoi l'ordre des liens est-il imposé ?",
    "choices": [
      "Parce que les règles se recouvrent. La dernière qui s'applique gagne",
      "Parce que HTML5 interdit hover",
      "Parce que le point-virgule change de sens",
      "Parce que id doit être en premier"
    ],
    "answer": 0,
    "why": "Si active est écrit avant hover, le moment du clic peut garder la couleur du survol. D'où l'ordre de la diapo."
  }
];

export const HTML_PAGES: { id: string; title: string; note: string; html: string }[] = [
  {
    "id": "hello",
    "title": "Squelette",
    "note": "Doctype, langue, head, titre, charset, body, paragraphe.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>Le premier document HTML</title>\n</head>\n<body>\n  <p>Hello World!</p>\n</body>\n</html>\n"
  },
  {
    "id": "texte",
    "title": "Texte",
    "note": "Titres, paragraphe, strong, em, saut, pre, saut thématique.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>Texte</title>\n</head>\n<body>\n  <h1>Titre de niveau 1</h1>\n  <p>Un paragraphe. Puis <strong>fort</strong> et <em>emphase</em>.</p>\n  <p>Ligne un<br />Ligne deux</p>\n  <pre>espaces    gardés\net le saut aussi</pre>\n  <hr />\n  <p>Après le saut thématique.</p>\n</body>\n</html>\n"
  },
  {
    "id": "entites",
    "title": "Entités",
    "note": "Compare le code et ce que le navigateur montre vraiment.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>Entités</title>\n</head>\n<body>\n  <p>Esperluette &amp;</p>\n  <p>&frac14; &lt; &frac34;</p>\n  <p>Espace&nbsp;&nbsp;&nbsp;insécable</p>\n  <p>&copy; &euro; &deg;</p>\n</body>\n</html>\n"
  },
  {
    "id": "listes",
    "title": "Listes",
    "note": "Puces, numéros, définition.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>Listes</title>\n</head>\n<body>\n  <ul>\n    <li>Terme 1 de la liste</li>\n    <li>Terme 2 de la liste</li>\n  </ul>\n  <ol>\n    <li>Premier</li>\n    <li>Deuxième</li>\n  </ol>\n  <dl>\n    <dt>Mon nom</dt>\n    <dd>Mohamed Taleb</dd>\n    <dt>INF4123</dt>\n    <dd>Outils informatiques</dd>\n  </dl>\n</body>\n</html>\n"
  },
  {
    "id": "tableau",
    "title": "Tableau",
    "note": "caption, th, et une cellule colspan sur 2 colonnes.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>Tableau</title>\n</head>\n<body>\n  <table border=\"1\">\n    <caption>Notes</caption>\n    <tr>\n      <th>Nom</th>\n      <th>Note</th>\n    </tr>\n    <tr>\n      <td colspan=\"2\">Ce titre couvre 2 colonnes</td>\n    </tr>\n    <tr>\n      <td>Ada</td>\n      <td>18</td>\n    </tr>\n  </table>\n</body>\n</html>\n"
  },
  {
    "id": "css",
    "title": "CSS dans la page",
    "note": "Règle dans head. Lien bleu, survol rose. Ordre link puis hover.",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"utf-8\" />\n  <title>CSS</title>\n  <style>\n    body { font-family: sans-serif; }\n    h1 { color: #0e6b52; }\n    p.warning { color: #9a3412; }\n    a:link { color: #083e75; }\n    a:visited { color: #0e6b52; }\n    a:hover { color: #9a3412; }\n    a:active { color: #000000; }\n  </style>\n</head>\n<body>\n  <h1>Page = HTML + CSS</h1>\n  <p class=\"warning\">Ce paragraphe a la classe warning.</p>\n  <p><a href=\"#bas\">Un lien interne</a></p>\n  <p id=\"bas\">Ancre, en bas de l'exemple.</p>\n</body>\n</html>\n"
  }
];

export const CLIPS: { id: string; title: string; file: string; blurb: string }[] = [
  {"id": "web", "title": "Web et Internet", "file": "audio/web.mp3", "blurb": "Les une ou deux questions simples annoncées par le prof."},
  {"id": "html", "title": "HTML", "file": "audio/html.mp3", "blurb": "Dates, balises, liens, listes, tableaux, et le piège rowspan."},
  {"id": "forms", "title": "Formulaires et médias", "file": "audio/forms.mp3", "blurb": "Champs, audio, vidéo, navigateurs, validation."},
  {"id": "css", "title": "CSS", "file": "audio/css.mp3", "blurb": "Trois niveaux, unités, font, et l'ordre des liens."},
];

