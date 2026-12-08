import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Check, c as ArrowLeft, i as Layers, o as BookOpen, r as RotateCcw, s as ArrowRight, t as X } from "../_libs/lucide-react.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CqlxMCbt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOPICS = [
	{
		id: "www",
		label: "Web et Internet",
		hint: "Le prof a annoncé 1 ou 2 questions simples"
	},
	{
		id: "html",
		label: "HTML",
		hint: "Squelette, balises, liens, tableaux"
	},
	{
		id: "forms",
		label: "Formulaires et médias",
		hint: "Inputs, audio, vidéo"
	},
	{
		id: "css",
		label: "CSS",
		hint: "Sélecteurs, unités, ordre des liens"
	}
];
var LESSONS = [
	{
		id: "www-net",
		topic: "www",
		title: "Internet est le réseau",
		points: [
			"Internet relie des millions d’ordinateurs, dans plus de 100 pays, pour échanger données, actualités et opinions.",
			"C’est un réseau de réseaux : des réseaux branchés à d’autres réseaux.",
			"Personne ne le possède et personne ne le contrôle en entier. C’est autant une idée qu’une infrastructure physique."
		],
		check: {
			kind: "choice",
			prompt: "Qui possède Internet ?",
			choices: [
				"Une seule entreprise américaine",
				"Le CERN",
				"Personne ne le possède en entier",
				"Tim Berners-Lee"
			],
			answer: 2,
			why: "Le cours est net : aucune personne ni organisation ne contrôle Internet dans son intégralité."
		}
	},
	{
		id: "www-web",
		topic: "www",
		title: "Le Web n’est pas Internet",
		points: [
			"WWW, le Web ou W3 : un système de documents hypertextes reliés entre eux, accessibles via Internet.",
			"Un document peut être statique (préparé et stocké d’avance) ou dynamique (il change selon ce que l’utilisateur envoie).",
			"Le Web est un moyen, parmi d’autres, de faire circuler l’information. Il est construit par-dessus Internet.",
			"Tim Berners-Lee le crée en 1991. Le CERN renonce ensuite à ses droits : n’importe qui peut utiliser, copier, modifier et redistribuer le code. Le Web est libre et ouvert."
		],
		trap: "La diapo « VRAI ou FAUX » montre Web = Internet. La réponse du cours est FAUX. Les deux mots ne sont pas synonymes.",
		check: {
			kind: "choice",
			prompt: "Web = Internet. Vrai ou faux ?",
			choices: ["Vrai", "Faux"],
			answer: 1,
			why: "Faux. Le Web est une grande partie d’Internet, pas Internet lui-même. Il circule dessus."
		}
	},
	{
		id: "www-http",
		topic: "www",
		title: "HTTP porte les pages",
		points: [
			"HTTP signifie Hypertext Transfer Protocol.",
			"C’est un protocole d’application pour des systèmes d’information distribués, collaboratifs et hypermédia.",
			"C’est le fondement de la communication de données du World Wide Web.",
			"Surfer, dans ce cours : ton navigateur demande un document, HTTP transporte l’échange, Internet est le réseau qui le porte."
		],
		check: {
			kind: "choice",
			prompt: "HTTP est…",
			choices: [
				"Un langage qui met le texte en gras",
				"Le protocole de base du Web",
				"Un synonyme de Internet",
				"Le créateur du Web"
			],
			answer: 1,
			why: "HTTP est le protocole qui fonde la communication de données du World Wide Web."
		}
	},
	{
		id: "html-role",
		topic: "html",
		title: "HTML : contenu et structure",
		points: [
			"Au départ, HTML décrivait le contenu, la structure et la présentation.",
			"Nouvelle règle du cours : avec HTML tu précises le contenu et la structure. Tu laisses tomber les détails de présentation.",
			"Pourquoi : le look vit dans CSS. HTML 3.2 ajoutait polices et couleurs dans la page, un cauchemar à maintenir.",
			"Une page du cours = code HTML5 + code CSS."
		],
		check: {
			kind: "choice",
			prompt: "En HTML « nouveau mode », on spécifie…",
			choices: [
				"Seulement les couleurs",
				"Le contenu et la structure, pas la présentation",
				"Uniquement JavaScript",
				"La présentation, pas le contenu"
			],
			answer: 1,
			why: "HTML porte le contenu et la structure. La présentation va dans CSS."
		}
	},
	{
		id: "html-hist",
		topic: "html",
		title: "De HTML 2 à HTML5",
		points: [
			"1995 HTML 2.0. 1997 HTML 3.2, au moment des guerres de navigateurs.",
			"1999 HTML 4.0 : beaucoup de nouveautés, et les feuilles de style en cascade.",
			"2000 XHTML 1.0. 2001 XHTML 1.1 : version modularisée, les cadres (frames) disparaissent.",
			"2009 : XHTML 2.0 est arrêté. Le W3C reprend HTML5. 2014 : HTML 5.0, pensé pour le Web d’aujourd’hui et de demain.",
			"XHTML est plus strict que HTML : documents clairs, qu’on peut valider, mieux compris d’un navigateur à l’autre. Un petit appareil n’a souvent pas la puissance pour deviner un mauvais balisage."
		],
		check: {
			kind: "choice",
			prompt: "Selon le cours, HTML 5.0 est publié en…",
			choices: [
				"1999",
				"2001",
				"2009",
				"2014"
			],
			answer: 3,
			why: "2014. 2009 est l’année où XHTML 2.0 s’arrête et où le W3C passe à HTML5. La publication indiquée est 2014."
		}
	},
	{
		id: "html-syntax",
		topic: "html",
		title: "Ouvrir, fermer, commenter",
		points: [
			"Une balise normale s’ouvre, contient quelque chose, et se ferme : <p> … </p>.",
			"Sans contenu, elle se ferme toute seule : <br />.",
			"Un attribut se pose sur la balise ouvrante : <html lang=\"fr\">.",
			"Un commentaire s’écrit <!-- … -->. Le navigateur l’ignore.",
			"Il ignore aussi les balises qu’il ne connaît pas, les sauts de ligne, les espaces en double et les tabulations. Sauf dans <pre>, qui garde le formatage."
		],
		code: `<p>Un paragraphe</p>\n<br />\n<!-- Ceci est un commentaire -->`,
		check: {
			kind: "choice",
			prompt: "Quelle écriture est une balise vide correcte dans le cours ?",
			choices: [
				"<br>",
				"<br />",
				"</br>",
				"<break></break>"
			],
			answer: 1,
			why: "Sans contenu, la forme du cours est <br />. Le / est avant le chevron fermant."
		}
	},
	{
		id: "html-skel",
		topic: "html",
		title: "Le squelette d’une page",
		points: [
			"Tout document commence par <!DOCTYPE html>, puis <html lang=\"…\">.",
			"<head> contient <title> et <meta charset=\"utf-8\" />. <body> contient ce qui s’affiche.",
			"Le texte courant va dans <p>. Cette balise coupe la ligne et insère une ligne vide. </p> est obligatoire en XHTML, pas en HTML.",
			"Les métadonnées sont des données sur le document, souvent pour les moteurs de recherche. La balise <meta /> est dans <head>, avec name et content."
		],
		code: `<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <title>Le premier document HTML</title>\n  <meta charset="utf-8" />\n</head>\n<body>\n  <p>Hello World!</p>\n</body>\n</html>`,
		check: {
			kind: "choice",
			prompt: "Où place-t-on <title> ?",
			choices: [
				"Dans <body>",
				"Dans <head>",
				"Après </html>",
				"Dans un fichier .css"
			],
			answer: 1,
			why: "Le titre du document est dans head, avec le meta charset. Le corps visible est dans body."
		}
	},
	{
		id: "html-text",
		topic: "html",
		title: "Titres, emphase, ligne",
		points: [
			"<h1> à <h6> sont les niveaux de titre. <blockquote> est une longue citation, en retrait des deux côtés.",
			"<b> et <i> sont une mauvaise forme ici. On écrit <strong> (emphase forte, en général gras) et <em> (emphase, en général italique).",
			"<sub> met en indice, <sup> en exposant. <code> marque un fragment de code.",
			"<hr /> en HTML5 est un saut thématique, plus seulement un trait. Le look de ce trait se fait en CSS : les attributs de présentation ont été retirés."
		],
		trap: "<b> et <i> s’affichent encore, mais le cours demande strong et em.",
		check: {
			kind: "choice",
			prompt: "Par quoi remplace-t-on <b> ?",
			choices: [
				"<em>",
				"<strong>",
				"<bold>",
				"<h1>"
			],
			answer: 1,
			why: "strong pour l’emphase forte. em remplace i, pas b."
		}
	},
	{
		id: "html-ent",
		topic: "html",
		title: "Les caractères spéciaux",
		points: [
			"Un caractère spécial s’écrit &nom; ou &#nombre;.",
			"amp affiche &, lt affiche <, gt affiche >, quot un guillemet, apos une apostrophe.",
			"nbsp est l'espace insécable, copy le ©, euro le €, deg le °, frac14 le ¼.",
			"On écrit &amp; &lt; &gt; &quot; &nbsp; : perluète au début, point-virgule à la fin."
		],
		reveal: {
			code: "Esperluette &amp;<br />\n&frac14; &lt; &frac34;",
			out: "Esperluette &\n¼ < ¾"
		},
		check: {
			kind: "choice",
			prompt: "Que voit-on à l'écran pour &lt; ?",
			choices: [
				"Le mot lt",
				"Le texte &lt; tel quel",
				"Le caractère <",
				"Une erreur"
			],
			answer: 2,
			why: "&lt; est l'entité plus petit que. Le navigateur affiche le caractère <."
		}
	},
	{
		id: "html-media-links",
		topic: "html",
		title: "Images et liens",
		points: [
			"<img /> a besoin de src (le fichier) et de alt (le texte si l’image ne s’affiche pas). width et height sont en pixels.",
			"GIF : 8 bits, 256 couleurs. JPEG : 24 bits, environ 16 millions de couleurs, compression plus forte mais avec perte. PNG : sans perte, fichiers plus gros que le JPEG, prévu pour remplacer GIF et JPEG. Autres formats cités : BMP, TIF, EPS.",
			"Le lien est <a href=\"…\">. href est obligatoire. Quatre formes : adresse http absolue, chemin relatif, ancre interne #id, et mailto:.",
			"L’ancre interne vise un id déjà posé sur la cible. Depuis une autre page : fichier.html#id."
		],
		code: `<img src="photo.jpg" alt="Mon café" width="200" height="200" />\n<a href="http://www.uqo.ca">UQO</a>\n<a href="#menu">Aller au menu</a>\n<a href="mailto:nom@xyz.com">Écrire</a>`,
		check: {
			kind: "choice",
			prompt: "Quels attributs le cours exige sur <img /> ?",
			choices: [
				"title et href",
				"src et alt",
				"class et id",
				"width seulement"
			],
			answer: 1,
			why: "src dit où est le fichier. alt est le texte de remplacement. Les deux sont demandés."
		}
	},
	{
		id: "html-lists",
		topic: "html",
		title: "Listes et tableaux",
		points: [
			"<ul> est une liste à puces, <ol> une liste numérotée. Chaque item est dans <li>.",
			"Une liste de définitions : <dl>, le terme dans <dt>, la définition dans <dd>.",
			"Un tableau se construit ligne par ligne, pas colonne par colonne. <table>, <caption> pour le titre, <tr> une ligne, <th> une cellule d’en-tête, <td> une donnée. <thead>, <tbody> et <tfoot> découpent le tableau. Sa taille n’est pas fixée : elle se calcule.",
			"colspan fusionne des colonnes (la cellule s’élargit). rowspan fusionne des lignes (la cellule s’allonge vers le bas)."
		],
		code: `<ul>\n  <li>Terme 1</li>\n  <li>Terme 2</li>\n</ul>\n<dl>\n  <dt>Mon nom</dt>\n  <dd>Mohamed Taleb</dd>\n</dl>`,
		trap: "Sur la diapo, la phrase qui définit rowspan et colspan est inversée. Retiens le mot : col = colonnes (horizontal), row = lignes (vertical).",
		check: {
			kind: "choice",
			prompt: "colspan=\"2\" veut dire…",
			choices: [
				"La cellule prend 2 lignes de haut",
				"La cellule prend 2 colonnes de large",
				"Le tableau a 2 légendes",
				"La bordure fait 2 pixels"
			],
			answer: 1,
			why: "colspan élargit sur des colonnes. rowspan allonge sur des lignes."
		}
	},
	{
		id: "form-base",
		topic: "forms",
		title: "À quoi sert un formulaire",
		points: [
			"Un formulaire sert à interagir : le visiteur envoie des informations.",
			"Pour qu’il fasse vraiment quelque chose côté serveur, il faut un langage comme JavaScript ou PHP. La balise seule ne traite pas la commande.",
			"<form> … </form> est le contenant. action dit ce qui se passe à l’envoi.",
			"<label> est l’étiquette. <input> collecte une donnée."
		],
		code: `<form action="">\n  <label>Nom</label>\n  <input type="text" name="usrNm" />\n</form>`,
		check: {
			kind: "choice",
			prompt: "Quel attribut dit ce qui se passe quand on envoie le formulaire ?",
			choices: [
				"method",
				"action",
				"href",
				"alt"
			],
			answer: 1,
			why: "action indique quoi faire à la soumission. href est pour les liens, alt pour les images."
		}
	},
	{
		id: "form-controls",
		topic: "forms",
		title: "Tous les contrôles",
		points: [
			"Texte : <input type=\"text\" name=\"…\" id=\"…\" />. On peut préremplir avec value.",
			"Mot de passe : type=\"password\". Le texte tapé n’est pas montré en clair.",
			"Plusieurs lignes : <textarea name=\"address\" rows=\"3\" cols=\"20\">. L’attribut s’appelle cols, pas column.",
			"Menu : <select> et des <option value=\"reg\">Régulier</option>. Le visiteur lit Régulier. La valeur envoyée est reg.",
			"Cases à cocher : type=\"checkbox\", plusieurs choix possibles. Boutons radio : type=\"radio\", un seul choix du groupe (même name). checked=\"checked\" pré-coche.",
			"type=\"submit\" envoie. type=\"reset\" réinitialise."
		],
		lab: "form",
		trap: "La diapo écrit column sur textarea. L’attribut réel, celui qu’il faut retenir, est cols.",
		check: {
			kind: "choice",
			prompt: "Le client peut choisir plusieurs cafés en même temps. Quel contrôle ?",
			choices: [
				"radio",
				"checkbox",
				"submit",
				"password"
			],
			answer: 1,
			why: "checkbox = plusieurs cases. radio = un seul choix dans le groupe qui partage le même name."
		}
	},
	{
		id: "media",
		topic: "forms",
		title: "Audio, vidéo, validation",
		points: [
			"Avant HTML5, le son et la vidéo passaient par un plugin (Flash, lecteur Windows). HTML5 ajoute <audio> et <video>.",
			"On met plusieurs <source> dedans. Le navigateur prend le premier fichier qu’il sait lire et ignore le reste. Sinon, il affiche le texte de repli écrit dans la balise.",
			"Audio : MP3, Wav, Ogg. Selon le cours, Internet Explorer ne lit que le MP3. Safari ne lit pas le Ogg.",
			"Vidéo : MP4, WebM, Ogg. Selon le cours, IE et Safari ne lisent que le MP4. Opera ne lit pas le MP4.",
			"controls=\"controls\" affiche lecture, pause, durée, volume. Pour la vidéo : autoplay, loop, muted, poster, width, height, src. preload vaut none (rien avant la lecture), metadata (durée, taille, première image) ou auto (chargement tout de suite).",
			"Les navigateurs avalent beaucoup d’erreurs. Il faut quand même valider sur validator.w3.org."
		],
		check: {
			kind: "choice",
			prompt: "Selon le cours, Safari lit-il un fichier audio Ogg ?",
			choices: ["Oui", "Non"],
			answer: 1,
			why: "Non. Safari : MP3 oui, Wav oui, Ogg non. Chrome, Firefox et Opera lisent les trois."
		}
	},
	{
		id: "css-why",
		topic: "css",
		title: "Pourquoi CSS existe",
		points: [
			"CSS décrit l’apparence. Il sépare le contenu de la présentation et accroche des styles aux balises.",
			"HTML n’a pas été conçu pour le formatage. Il définit le contenu : h1, p, et le reste.",
			"Avantages : le même style sert partout, on peut changer d’habillage en changeant de feuille, les corrections sont au même endroit, et les données restent lisibles sans le décor.",
			"Trois niveaux. En ligne, avec style=\"…\" sur une seule balise : à éviter, ça défait l’intérêt d’une feuille commune, et le W3C l’a déconseillé en XHTML 1.1. Dans le document : une balise <style> dans head. Externe : un fichier .css lié depuis head, réutilisable sur autant de pages qu’on veut."
		],
		code: `<head>\n  <link rel="stylesheet" type="text/css" href="monstyle.css" />\n</head>`,
		check: {
			kind: "choice",
			prompt: "Quel niveau de style le cours déconseille ?",
			choices: [
				"La feuille externe",
				"La balise style dans head",
				"Le style en ligne",
				"Aucun, les trois se valent"
			],
			answer: 2,
			why: "Le style en ligne ne vise qu’une balise. Il casse l’uniformité. Le W3C l’a déconseillé dès XHTML 1.1."
		}
	},
	{
		id: "css-sel",
		topic: "css",
		title: "Sélecteurs",
		points: [
			"Forme : sélecteur { propriété: valeur; }. Chaque déclaration finit par un point-virgule. Un commentaire CSS s’écrit /* … */, pas comme en HTML.",
			"On peut grouper des sélecteurs : h1, h2, h3 { color: green; }. Et grouper des déclarations : h1 { color: white; background-color: black; }.",
			"Une classe se réutilise : .warning, ou p.warning si ça ne doit toucher que les paragraphes. Dans le HTML : class=\"warning\".",
			"Un id est unique : #section14. h2#section14 ne vise qu’un h2 qui porte cet id. p#section14 ne colore pas un h2."
		],
		lab: "selector",
		check: {
			kind: "choice",
			prompt: "Le id section14 est sur un h2. Quelle règle le cours marque comme incorrecte ?",
			choices: [
				"#section14",
				"h2#section14",
				"p#section14",
				".warning"
			],
			answer: 2,
			why: "p#section14 exigerait un paragraphe. L’élément réel est un h2, donc ce sélecteur ne le touche pas."
		}
	},
	{
		id: "css-values",
		topic: "css",
		title: "Unités, couleurs, polices",
		points: [
			"Sept familles de propriétés : polices, listes, alignement du texte, marges, couleurs, arrière-plans, bordures.",
			"Les mots-clés (left, small, red) ignorent les majuscules. Jamais d’espace entre le nombre et l’unité : 1.5em est bon, 1.5 em est illégal.",
			"Unités fixes : px, pt, in, mm, cm, pc. Unités qui suivent la taille du texte : em (la taille de police actuelle), ex (la hauteur du x), %.",
			"Couleurs : un nom, rgb(…), ou #XXXXXX. Une adresse d’image s’écrit url(…).",
			"font-family : une liste, le navigateur prend la première qu’il a. Familles génériques : serif, sans-serif, monospace.",
			"font-size : une longueur, un %, un em, ou un nom de xx-small à xx-large. font-style : italic, oblique, normal. font-weight : normal, bold, lighter, bolder, ou un multiple de 100 de 100 à 900 (400 normal, 700 gras). font-variant : normal ou small-caps.",
			"Le raccourci font suit cet ordre : style, graisse, taille, famille. Exemple : font: italic bold 14pt Arial, serif. text-decoration : underline, overline, line-through, none."
		],
		trap: "Une diapo écrit font-weight: border. C’est une faute de frappe. La valeur est bold.",
		check: {
			kind: "choice",
			prompt: "Laquelle est une valeur CSS légale ?",
			choices: [
				"1.5 em",
				"1.5em",
				"1.5 ems",
				"em 1.5"
			],
			answer: 1,
			why: "Pas d’espace entre le nombre et l’unité. 1.5em est valide. 1.5 em ne l’est pas."
		}
	},
	{
		id: "css-links",
		topic: "css",
		title: "L’ordre des liens",
		points: [
			"a:link — lien normal, pas encore visité.",
			"a:visited — lien déjà visité.",
			"a:hover — le pointeur est dessus.",
			"a:active — le moment du clic.",
			"L’ordre est obligatoire. hover vient après link et visited. active vient après hover. Moyen mémo : LoVe HAte.",
			"Pour enlever le soulignement : a:link { text-decoration: none; }."
		],
		check: {
			kind: "order",
			prompt: "Remets les quatre états dans l’ordre exigé par le cours.",
			items: [
				"a:active",
				"a:link",
				"a:hover",
				"a:visited"
			],
			answer: [
				"a:link",
				"a:visited",
				"a:hover",
				"a:active"
			],
			why: "link, puis visited, puis hover, puis active. hover après les deux premiers, active en dernier. Mémo : LoVe HAte."
		}
	}
];
var QUIZ = [
	{
		id: "q1",
		topic: "www",
		prompt: "Le World Wide Web est…",
		choices: [
			"Le réseau physique mondial",
			"Un système de documents hypertextes accessibles via Internet",
			"Un protocole de courriel",
			"Le propriétaire d’Internet"
		],
		answer: 1,
		why: "Le Web est le système de documents. Internet est le réseau qui permet d’y accéder."
	},
	{
		id: "q2",
		topic: "www",
		prompt: "En quelle année le cours place la création du Web ?",
		choices: [
			"1989",
			"1991",
			"1999",
			"2014"
		],
		answer: 1,
		why: "Tim Berners-Lee, 1991. 2014 est la date de HTML 5.0 dans le cours."
	},
	{
		id: "q3",
		topic: "www",
		prompt: "Qui a rendu le code du Web libre ?",
		choices: [
			"Microsoft",
			"Le W3C en 2014",
			"Le CERN, en renonçant à ses droits",
			"UQO"
		],
		answer: 2,
		why: "Le CERN abandonne les droits sur le code source et binaire : utiliser, dupliquer, modifier, redistribuer."
	},
	{
		id: "q4",
		topic: "www",
		prompt: "Un document dynamique, c’est…",
		choices: [
			"Un fichier préparé et stocké d’avance",
			"Un document qui évolue selon les entrées de l’utilisateur",
			"Une image GIF",
			"Un commentaire HTML"
		],
		answer: 1,
		why: "Statique = préparé d’avance. Dynamique = il change en réponse à l’utilisateur."
	},
	{
		id: "q5",
		topic: "html",
		prompt: "XHTML 1.1, selon le cours…",
		choices: [
			"Ajoute les cadres",
			"Modularise XHTML 1.0 et supprime les cadres",
			"Est arrêté en 2009",
			"Invente CSS"
		],
		answer: 1,
		why: "2001 : XHTML 1.1 modularise 1.0 et retire les frames. C’est XHTML 2.0 qui est arrêté en 2009."
	},
	{
		id: "q6",
		topic: "html",
		prompt: "Que fait le navigateur avec <!-- note --> ?",
		choices: [
			"Il l’affiche en gras",
			"Il l’ignore",
			"Il le valide",
			"Il le transforme en titre"
		],
		answer: 1,
		why: "Un commentaire HTML n’est pas affiché. Le navigateur ignore aussi balises inconnues, retours à la ligne et espaces multiples."
	},
	{
		id: "q7",
		topic: "html",
		prompt: "<pre> sert à…",
		choices: [
			"Mettre en exposant",
			"Garder espaces et sauts de ligne, par exemple pour du code",
			"Créer un lien",
			"Valider la page"
		],
		answer: 1,
		why: "Sans pre, les espaces multiples deviennent un seul espace. pre demande au navigateur de ne pas faire ça."
	},
	{
		id: "q8",
		topic: "html",
		prompt: "Quelle entité affiche un espace insécable ?",
		choices: [
			"&amp;",
			"&nbsp;",
			"&copy;",
			"&deg;"
		],
		answer: 1,
		why: "&nbsp; est l'espace insécable. &amp; affiche &, &copy; le copyright, &deg; le degré."
	},
	{
		id: "q9",
		topic: "html",
		prompt: "JPEG, dans le cours…",
		choices: [
			"256 couleurs, sans perte",
			"Environ 16 millions de couleurs, compression avec perte",
			"Un format audio",
			"Remplace toujours PNG car il est plus lourd"
		],
		answer: 1,
		why: "JPEG : 24 bits, compression meilleure que GIF, mais avec perte. PNG est sans perte et plus volumineux."
	},
	{
		id: "q10",
		topic: "html",
		prompt: "Un lien vers un endroit de la même page s’écrit…",
		choices: [
			"<a href=\"#menu\">",
			"<a src=\"#menu\">",
			"<link href=\"menu\">",
			"<a id=\"menu\"> seulement"
		],
		answer: 0,
		why: "href=\"#id\" vise l’élément qui a id=\"menu\". src est pour les images et les médias."
	},
	{
		id: "q11",
		topic: "html",
		prompt: "Dans une liste de définitions, <dd> contient…",
		choices: [
			"Le terme",
			"La définition",
			"Le titre du tableau",
			"Une puce numérotée"
		],
		answer: 1,
		why: "dt = terme. dd = définition. dl entoure le tout. ul/ol utilisent li."
	},
	{
		id: "q12",
		topic: "html",
		prompt: "rowspan=\"2\" fait…",
		choices: [
			"Fusionner 2 colonnes",
			"Fusionner 2 lignes",
			"Créer 2 tableaux",
			"Mettre une bordure double"
		],
		answer: 1,
		why: "row = lignes, vers le bas. col = colonnes, en largeur. Ne suis pas la phrase inversée de la diapo."
	},
	{
		id: "q13",
		topic: "forms",
		prompt: "Pourquoi le cours parle de JavaScript et PHP avec les formulaires ?",
		choices: [
			"Pour colorer les boutons",
			"Parce que la balise form seule ne traite pas vraiment les données",
			"Parce que HTML5 les interdit",
			"Pour remplacer l’attribut action"
		],
		answer: 1,
		why: "form transporte les informations. Pour les traiter, il faut un langage comme JavaScript ou PHP."
	},
	{
		id: "q14",
		topic: "forms",
		prompt: "Dans <option value=\"lat\">Latté</option>, qu’est-ce qui est envoyé ?",
		choices: [
			"Latté",
			"lat",
			"option",
			"select"
		],
		answer: 1,
		why: "Le texte visible est Latté. La valeur transmise est celle de value, ici lat."
	},
	{
		id: "q15",
		topic: "forms",
		prompt: "Deux boutons radio du même groupe doivent…",
		choices: [
			"Avoir le même name",
			"Avoir des name tous différents",
			"Être des checkbox",
			"Être dans <head>"
		],
		answer: 0,
		why: "Le name commun fait le groupe : un seul peut être choisi. Des checkbox partagent parfois un name mais permettent plusieurs choix."
	},
	{
		id: "q16",
		topic: "forms",
		prompt: "preload=\"metadata\" sur une vidéo…",
		choices: [
			"Ne télécharge rien du tout, même pas la durée",
			"Télécharge quelques infos : durée, taille, première image",
			"Lance la lecture tout de suite",
			"Coupe le son"
		],
		answer: 1,
		why: "none = seulement au moment de lire. metadata = quelques données. auto = chargement du fichier."
	},
	{
		id: "q17",
		topic: "forms",
		prompt: "Selon le tableau du cours, quel format vidéo IE et Safari lisent-ils ?",
		choices: [
			"Ogg seulement",
			"WebM seulement",
			"MP4",
			"Aucun"
		],
		answer: 2,
		why: "IE et Safari : MP4 oui, WebM non, Ogg non. Opera, dans ce tableau : MP4 non, WebM et Ogg oui."
	},
	{
		id: "q18",
		topic: "forms",
		prompt: "Où valider une page HTML, selon le cours ?",
		choices: [
			"validator.w3.org",
			"google.com",
			"Dans la balise <hr>",
			"Ce n’est pas demandé"
		],
		answer: 0,
		why: "Le cours dit de toujours valider sur http://validator.w3.org/."
	},
	{
		id: "q19",
		topic: "css",
		prompt: "Page Web, selon la diapo CSS…",
		choices: [
			"HTML seulement",
			"CSS seulement",
			"HTML5 + CSS",
			"JavaScript + PHP"
		],
		answer: 2,
		why: "La formule du cours : Page Web = code HTML5 + code CSS."
	},
	{
		id: "q20",
		topic: "css",
		prompt: "Un commentaire CSS s’écrit…",
		choices: [
			"<!-- … -->",
			"/* … */",
			"// …",
			"# …"
		],
		answer: 1,
		why: "/* … */ en CSS. <!-- … --> est le commentaire HTML."
	},
	{
		id: "q21",
		topic: "css",
		prompt: "Quelle règle colore tous les h1, h2 et h3 en vert ?",
		choices: [
			"h1 h2 h3 { color: green; }",
			"h1, h2, h3 { color: green; }",
			".h1 + h2 { color: green; }",
			"#h1 { color: green; }"
		],
		answer: 1,
		why: "Les sélecteurs groupés sont séparés par des virgules."
	},
	{
		id: "q22",
		topic: "css",
		prompt: ".vente peut s’appliquer…",
		choices: [
			"Seulement à un p",
			"À n’importe quel élément qui a class=\"vente\"",
			"À un seul élément de la page",
			"Seulement dans une feuille externe"
		],
		answer: 1,
		why: "Sans nom de balise devant, la classe est générique. p.vente ne viserait que les paragraphes. L’id, lui, est unique."
	},
	{
		id: "q23",
		topic: "css",
		prompt: "Dans le raccourci font, l’ordre est…",
		choices: [
			"famille, taille, graisse, style",
			"style, graisse, taille, famille",
			"taille, couleur, famille",
			"graisse seulement"
		],
		answer: 1,
		why: "font: italic bold 14pt Arial, serif. Style, poids, taille, puis le ou les noms."
	},
	{
		id: "q24",
		topic: "css",
		prompt: "font-weight: 700 correspond à…",
		choices: [
			"normal",
			"gras",
			"italique",
			"une erreur"
		],
		answer: 1,
		why: "400 est normal, 700 est gras. On peut aussi écrire bold. border n’est pas une valeur : c’est la faute de frappe de la diapo."
	},
	{
		id: "q25",
		topic: "css",
		prompt: "a:hover doit être écrit…",
		choices: [
			"Avant a:link",
			"Après a:link et a:visited, et avant a:active",
			"Après a:active",
			"Uniquement en ligne"
		],
		answer: 1,
		why: "Ordre LoVe HAte : link, visited, hover, active. active après hover."
	},
	{
		id: "q26",
		topic: "css",
		prompt: "1em veut dire…",
		choices: [
			"1 pixel",
			"1 pouce",
			"La taille de police actuelle",
			"12 points"
		],
		answer: 2,
		why: "em suit la police actuelle. ex est la hauteur du x. pc est le pica, 12 points. px est le pixel."
	},
	{
		id: "q27",
		topic: "html",
		prompt: "<hr> en HTML5 décrit…",
		choices: [
			"Un lien",
			"Un saut thématique",
			"Une image",
			"Un formulaire"
		],
		answer: 1,
		why: "En HTML 4 c’était une règle horizontale. En HTML5 c’est sémantique : un changement de thème. Le trait visuel se fait en CSS."
	},
	{
		id: "q28",
		topic: "forms",
		prompt: "L’attribut controls sur <audio>…",
		choices: [
			"Cache le lecteur",
			"Affiche lecture, pause, progression et volume",
			"Choisit le format Ogg",
			"Valide le HTML"
		],
		answer: 1,
		why: "controls=\"controls\" crée les boutons du lecteur. Le format, lui, dépend des balises source."
	}
];
var CARDS = [
	{
		id: "c1",
		topic: "www",
		q: "Internet, en une phrase ?",
		a: "Un réseau de réseaux. Personne ne le possède en entier."
	},
	{
		id: "c2",
		topic: "www",
		q: "Web et Internet, synonymes ?",
		a: "Non. Le Web est un service de documents hypertextes, construit sur Internet."
	},
	{
		id: "c3",
		topic: "www",
		q: "Créateur du Web et année ?",
		a: "Tim Berners-Lee, 1991. Le CERN a ensuite libéré le code."
	},
	{
		id: "c4",
		topic: "www",
		q: "HTTP ?",
		a: "Hypertext Transfer Protocol. Protocole qui fonde la communication du Web."
	},
	{
		id: "c5",
		topic: "html",
		q: "HTML sert à quoi, dans le cours ?",
		a: "Contenu et structure. Pas la présentation : ça, c’est CSS."
	},
	{
		id: "c6",
		topic: "html",
		q: "Dates à retenir ?",
		a: "HTML 4 en 1999. XHTML 1.1 en 2001 (plus de frames). XHTML 2 arrêté en 2009. HTML5 en 2014."
	},
	{
		id: "c7",
		topic: "html",
		q: "Commentaire HTML vs CSS ?",
		a: "HTML : <!-- … -->. CSS : /* … */."
	},
	{
		id: "c8",
		topic: "html",
		q: "b et i ?",
		a: "Mauvaise forme. strong à la place de b, em à la place de i."
	},
	{
		id: "c9",
		topic: "html",
		q: "img obligatoire ?",
		a: "src et alt."
	},
	{
		id: "c10",
		topic: "html",
		q: "Quatre liens ?",
		a: "URL absolue, chemin relatif, #ancre, mailto:."
	},
	{
		id: "c11",
		topic: "html",
		q: "colspan / rowspan ?",
		a: "colspan = colonnes (largeur). rowspan = lignes (hauteur). La phrase de la diapo est inversée."
	},
	{
		id: "c12",
		topic: "forms",
		q: "action ?",
		a: "Attribut de <form> qui dit quoi faire à l’envoi."
	},
	{
		id: "c13",
		topic: "forms",
		q: "radio ou checkbox ?",
		a: "radio = un seul. checkbox = plusieurs. Le texte d’une option n’est pas forcément la value envoyée."
	},
	{
		id: "c14",
		topic: "forms",
		q: "Audio : qui ne lit pas le Ogg ?",
		a: "Safari, et Internet Explorer ne lit que le MP3 (pas Wav, pas Ogg)."
	},
	{
		id: "c15",
		topic: "forms",
		q: "preload ?",
		a: "none, metadata ou auto."
	},
	{
		id: "c16",
		topic: "css",
		q: "Trois niveaux de CSS ?",
		a: "En ligne (à éviter), dans <style> du head, ou fichier externe via <link>."
	},
	{
		id: "c17",
		topic: "css",
		q: "Classe vs id ?",
		a: ".classe se réutilise. #id est unique. p#id ne vise pas un h2."
	},
	{
		id: "c18",
		topic: "css",
		q: "Espace dans 1.5 em ?",
		a: "Illégal. On écrit 1.5em, collé."
	},
	{
		id: "c19",
		topic: "css",
		q: "Ordre de font: ?",
		a: "style, graisse, taille, famille. Ex. italic bold 14pt Arial, serif."
	},
	{
		id: "c20",
		topic: "css",
		q: "Ordre des liens ?",
		a: "a:link, a:visited, a:hover, a:active. Mémo : LoVe HAte."
	}
];
var SHEET = [
	{
		title: "Web",
		rows: [
			["Internet", "Réseau de réseaux. Aucun propriétaire unique."],
			["Web", "Documents hypertextes via Internet. Pas un synonyme."],
			["Statique / dynamique", "Préparé d’avance / change avec l’utilisateur."],
			["1991", "Berners-Lee. Puis le CERN libère le code."],
			["HTTP", "Protocole de communication du Web."]
		]
	},
	{
		title: "HTML",
		rows: [
			["Rôle", "Contenu + structure. Présentation = CSS."],
			["Repères", "1997 : 3.2. 1999 : 4.0. 2001 : XHTML 1.1 sans frames. 2009 : XHTML 2 arrêté. 2014 : HTML5."],
			["Vide", "<br />, <hr />, <img />, <meta />"],
			["Ignoré", "Commentaires, balises inconnues, espaces doubles. Pas dans <pre>."],
			["Emphase", "strong, pas b. em, pas i."],
			["hr", "Saut thématique en HTML5."],
			["Entités", "&amp; &lt; &gt; &quot; &nbsp; &copy; &euro;"],
			["Image", "src + alt. GIF 256 couleurs. JPEG avec perte. PNG sans perte."],
			["Lien", "href absolu, relatif, #id, mailto:"],
			["Listes", "ul / ol + li. dl + dt + dd."],
			["Tableau", "tr ligne, th tête, td donnée. colspan largeur, rowspan hauteur."]
		]
	},
	{
		title: "Formulaires et médias",
		rows: [
			["form", "Contenant. action = à l’envoi. JS ou PHP pour traiter."],
			["Champs", "text, password, textarea rows/cols, select/option."],
			["Choix", "checkbox plusieurs. radio un seul (même name)."],
			["Boutons", "submit envoie. reset efface."],
			["value", "Ce qui part au serveur, pas forcément le texte visible."],
			["audio", "MP3, Wav, Ogg. IE : MP3 seul. Safari : pas Ogg."],
			["video", "MP4, WebM, Ogg. IE et Safari : MP4. Opera du cours : pas MP4."],
			["preload", "none, metadata, auto."],
			["Valider", "validator.w3.org"]
		]
	},
	{
		title: "CSS",
		rows: [
			["Formule", "Page = HTML5 + CSS."],
			["Niveaux", "En ligne (éviter), <style>, fichier .css + link."],
			["Syntaxe", "selecteur { prop: valeur; }  /* commentaire */"],
			["Groupe", "h1, h2, h3 { color: green; }"],
			["Classe / id", ".nom réutilisable. #nom unique."],
			["Unités", "Pas d’espace : 1.5em. em = police actuelle."],
			["font", "style, graisse, taille, famille. 400 normal, 700 gras."],
			["Liens", "link, visited, hover, active. LoVe HAte."]
		]
	}
];
function lessonsFor(topic) {
	return topic === "all" ? LESSONS : LESSONS.filter((lesson) => lesson.topic === topic);
}
function quizKey(id) {
	return `q:${id}`;
}
function shuffle(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		const current = copy[i];
		copy[i] = copy[j];
		copy[j] = current;
	}
	return copy;
}
function buildSprint(known, n = 8) {
	const missed = QUIZ.filter((q) => known[quizKey(q.id)] === false);
	const rest = QUIZ.filter((q) => known[quizKey(q.id)] !== false);
	return [...shuffle(missed), ...shuffle(rest)].slice(0, n);
}
var memoryStorage = {
	getItem: () => null,
	setItem: () => void 0,
	removeItem: () => void 0
};
var useStudy = create()(persist((set) => ({
	known: {},
	mark: (id, ok) => set((state) => ({ known: {
		...state.known,
		[id]: ok
	} })),
	reset: () => set({ known: {} })
}), {
	name: "livre-ferme-v1",
	storage: createJSONStorage(() => typeof window === "undefined" ? memoryStorage : window.localStorage),
	skipHydration: true,
	partialize: (state) => ({ known: state.known })
}));
function cx(...parts) {
	return parts.filter(Boolean).join(" ");
}
function StudyApp() {
	const [view, setView] = (0, import_react.useState)("home");
	const [topic, setTopic] = (0, import_react.useState)("all");
	const [quiz, setQuiz] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		useStudy.persist.rehydrate();
	}, []);
	function goHome() {
		setView("home");
		setQuiz(null);
	}
	function openLearn(next) {
		setTopic(next);
		setView("learn");
	}
	function startSprint() {
		setQuiz(buildSprint(useStudy.getState().known));
		setView("quiz");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-paper text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-xl px-4 py-6",
			children: [
				view === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home, {
					onLearn: openLearn,
					onSprint: startSprint,
					onCards: () => setView("cards"),
					onSheet: () => setView("sheet")
				}),
				view === "learn" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Learn, {
					topic,
					onHome: goHome
				}, topic),
				view === "cards" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cards, { onHome: goHome }),
				view === "quiz" && quiz && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {
					questions: quiz,
					onHome: goHome,
					onAgain: startSprint
				}, quiz.map((q) => q.id).join("|")),
				view === "sheet" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, { onHome: goHome })
			]
		})
	});
}
function Home({ onLearn, onSprint, onCards, onSheet }) {
	const known = useStudy((s) => s.known);
	const reset = useStudy((s) => s.reset);
	const [armReset, setArmReset] = (0, import_react.useState)(false);
	const mastered = LESSONS.filter((l) => known[l.id] === true).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "space-y-3 border-l-4 border-pine pl-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold tracking-wide text-pine",
						children: "INF4123 · livre fermé · 8 décembre"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl text-ink sm:text-5xl",
						children: "Tu cliques, ça répond."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-lg leading-relaxed text-muted",
						children: [LESSONS.length, " écrans tirés de tes notes : Web, HTML, formulaires, CSS. Chaque écran se termine par une question."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-bold tabular-nums text-ink",
						children: [
							mastered,
							" / ",
							LESSONS.length,
							" écrans acquis"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 w-full rounded-full bg-line",
						role: "progressbar",
						"aria-valuenow": mastered,
						"aria-valuemin": 0,
						"aria-valuemax": LESSONS.length,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-pine",
							style: { width: `${mastered / LESSONS.length * 100}%` }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onLearn("all"),
						className: primaryBtn,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "size-5",
								"aria-hidden": true
							}),
							"Parcours guidé",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "ml-auto size-5",
								"aria-hidden": true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onSprint,
							className: ghostBtn,
							children: "Sprint de 8"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onSheet,
							className: ghostBtn,
							children: "Fiche éclair"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onCards,
						className: cx(ghostBtn, "w-full"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
							className: "size-5",
							"aria-hidden": true
						}), "Cartes mémoire"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Ou un seul bloc"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: TOPICS.map((item) => {
						const total = LESSONS.filter((l) => l.topic === item.id).length;
						const done = LESSONS.filter((l) => l.topic === item.id && known[l.id] === true).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onLearn(item.id),
							className: rowBtn,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-base font-bold",
										children: item.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm leading-snug text-muted",
										children: item.hint
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 text-sm font-bold tabular-nums",
									children: [
										done,
										"/",
										total
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "size-5 shrink-0",
									"aria-hidden": true
								})
							]
						}) }, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "rounded-2xl border border-line bg-sheet px-4 py-4 text-sm leading-relaxed text-muted",
				children: "Tes PDF couvrent le Web, HTML et CSS. Excel et PowerPoint sont au plan de cours, mais pas dans ces fichiers : garde tes notes de classe pour ces deux-là."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					if (!armReset) {
						setArmReset(true);
						return;
					}
					reset();
					setArmReset(false);
				},
				className: "text-sm font-bold text-muted underline decoration-line underline-offset-4",
				children: armReset ? "Confirmer : effacer ma progression" : "Effacer ma progression"
			})
		]
	});
}
function Learn({ topic, onHome }) {
	const known = useStudy((s) => s.known);
	const mark = useStudy((s) => s.mark);
	const base = lessonsFor(topic);
	const [limit, setLimit] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(() => {
		const gap = base.findIndex((lesson) => known[lesson.id] !== true);
		return gap === -1 ? 0 : gap;
	});
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [ordered, setOrdered] = (0, import_react.useState)(null);
	const followRef = (0, import_react.useRef)(null);
	const deck = limit ? limit.map((id) => base.find((lesson) => lesson.id === id)).filter((lesson) => Boolean(lesson)) : base;
	const lesson = deck[index];
	const answered = lesson ? lesson.check.kind === "choice" ? picked !== null : ordered !== null : false;
	(0, import_react.useEffect)(() => {
		if (!answered) return;
		followRef.current?.scrollIntoView({ block: "nearest" });
	}, [answered, index]);
	if (!lesson) {
		const missed = base.filter((item) => known[item.id] === false).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl",
					children: "Bloc terminé."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg text-muted",
					children: missed === 0 ? "Rien à revoir ici. Enchaîne avec un sprint pour mélanger les questions." : `${missed} écran${missed > 1 ? "s" : ""} à revoir dans ce bloc.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [missed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: primaryBtn,
						onClick: () => {
							setLimit(base.filter((item) => useStudy.getState().known[item.id] === false).map((item) => item.id));
							setIndex(0);
							setPicked(null);
							setOrdered(null);
						},
						children: "Revoir les ratés"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: ghostBtn,
						onClick: onHome,
						children: "Retour à l’accueil"
					})]
				})
			]
		});
	}
	const label = topic === "all" ? "Parcours" : TOPICS.find((item) => item.id === topic)?.label ?? "Cours";
	function advance() {
		setIndex((value) => value + 1);
		setPicked(null);
		setOrdered(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-bold tabular-nums text-muted",
					children: [
						index + 1,
						" / ",
						deck.length
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold text-pine",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: lesson.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 text-lg leading-relaxed",
				children: lesson.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: point }, point))
			}),
			lesson.code && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { code: lesson.code }),
			lesson.reveal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				code: lesson.reveal.code,
				out: lesson.reveal.out
			}),
			lesson.lab === "form" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormLab, {}),
			lesson.lab === "selector" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectorLab, {}),
			lesson.trap && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-clay",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: "Piège de diapo"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-base leading-relaxed",
					children: lesson.trap
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4 border-t border-line pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: lesson.check.prompt
					}),
					lesson.check.kind === "choice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
						check: lesson.check,
						picked,
						onPick: (choice) => {
							if (picked !== null) return;
							setPicked(choice);
							mark(lesson.id, choice === lesson.check.answer);
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderPrompt, {
						check: lesson.check,
						onSolve: (ok) => {
							setOrdered(ok);
							mark(lesson.id, ok);
						}
					}, lesson.id),
					answered && lesson.check.kind === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feedback, {
						ok: picked === lesson.check.answer,
						why: lesson.check.why
					}),
					answered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: followRef,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: primaryBtn,
							onClick: advance,
							children: ["Continuer", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "ml-auto size-5",
								"aria-hidden": true
							})]
						})
					}),
					!answered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Choisis une réponse. Le bouton Continuer apparaît ensuite."
					})
				]
			})
		]
	});
}
function Cards({ onHome }) {
	const mark = useStudy((s) => s.mark);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [round, setRound] = (0, import_react.useState)(0);
	const card = CARDS[index];
	if (!card) return null;
	function grade(ok) {
		mark(`card:${card.id}`, ok);
		setFlipped(false);
		setIndex((value) => (value + 1) % CARDS.length);
		if (index === CARDS.length - 1) setRound((value) => value + 1);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-bold tabular-nums text-muted",
					children: [
						index + 1,
						" / ",
						CARDS.length,
						round > 0 ? ` · tour ${round + 1}` : ""
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Cartes"
			}),
			!flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setFlipped(true),
				className: faceBtn,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold text-pine",
						children: "Question"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-3xl leading-tight",
						children: card.q
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold text-muted",
						children: "Toucher pour la réponse"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-2xl border border-pine bg-pine-soft px-5 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-pine",
						children: "Réponse"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl leading-tight text-ink",
						children: card.a
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: clayBtn,
							onClick: () => grade(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								"aria-hidden": true
							}), "À revoir"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: primaryBtn,
							onClick: () => grade(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-5",
								"aria-hidden": true
							}), "Je sais"]
						})]
					})
				]
			})
		]
	});
}
function Quiz({ questions, onHome, onAgain }) {
	const mark = useStudy((s) => s.mark);
	const [at, setAt] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [score, setScore] = (0, import_react.useState)(0);
	const [misses, setMisses] = (0, import_react.useState)([]);
	const followRef = (0, import_react.useRef)(null);
	const current = questions[at];
	(0, import_react.useEffect)(() => {
		if (picked === null) return;
		followRef.current?.scrollIntoView({ block: "nearest" });
	}, [picked, at]);
	if (!current) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl tabular-nums",
				children: [
					score,
					" / ",
					questions.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg text-muted",
				children: score === questions.length ? "Rien à reprendre. Refais un sprint ou ouvre la fiche." : "Les ratées sont en bas, avec la correction."
			}),
			misses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: misses.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-clay",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: item.q.prompt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm",
							children: ["Ton choix : ", item.q.choices[item.picked]]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm",
							children: ["Réponse : ", item.q.choices[item.q.answer]]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base leading-relaxed text-ink",
							children: item.q.why
						})
					]
				}, item.q.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: primaryBtn,
				onClick: onAgain,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
					className: "size-5",
					"aria-hidden": true
				}), "Nouveau sprint"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: ghostBtn,
				onClick: onHome,
				children: "Accueil"
			})
		]
	});
	const ok = picked === current.answer;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-bold tabular-nums text-muted",
					children: [
						at + 1,
						" / ",
						questions.length
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold text-pine",
				children: "Sprint"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: current.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
				check: {
					kind: "choice",
					prompt: current.prompt,
					choices: current.choices,
					answer: current.answer,
					why: current.why
				},
				picked,
				onPick: (choice) => {
					if (picked !== null) return;
					setPicked(choice);
					const correct = choice === current.answer;
					mark(quizKey(current.id), correct);
					if (correct) setScore((value) => value + 1);
					else setMisses((list) => [...list, {
						q: current,
						picked: choice
					}]);
				}
			}),
			picked !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feedback, {
				ok,
				why: current.why
			}),
			picked !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: followRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: primaryBtn,
					onClick: () => {
						setAt((value) => value + 1);
						setPicked(null);
					},
					children: [at + 1 === questions.length ? "Voir le score" : "Question suivante", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "ml-auto size-5",
						"aria-hidden": true
					})]
				})
			}),
			picked === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Une réponse, puis la correction s’affiche."
			})
		]
	});
}
function Sheet({ onHome }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onHome }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold text-pine",
					children: "Cinq minutes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl",
					children: "Fiche éclair"
				})]
			}),
			SHEET.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: block.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "divide-y divide-line overflow-hidden rounded-2xl border border-line bg-sheet",
					children: block.rows.map(([term, def]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1 px-4 py-3 sm:grid-cols-[8rem_1fr] sm:gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm font-bold text-pine",
							children: term
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-base leading-relaxed",
							children: def
						})]
					}, term))
				})]
			}, block.title))
		]
	});
}
function Choices({ check, picked, onPick }) {
	const sideBySide = check.choices.length === 2 && check.choices.every((choice) => choice.length < 16);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: sideBySide ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3",
		role: "group",
		"aria-label": "Réponses",
		children: check.choices.map((choice, index) => {
			const state = picked === null ? "idle" : index === check.answer ? "good" : index === picked ? "bad" : "dim";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: picked !== null,
				onClick: () => onPick(index),
				className: cx("flex min-h-14 items-start gap-3 rounded-2xl border px-4 py-3 text-left text-base font-bold leading-snug", state === "idle" && "border-line bg-sheet text-ink hover:border-pine", state === "good" && "border-pine bg-pine-soft text-pine", state === "bad" && "border-clay bg-clay-soft text-clay", state === "dim" && "border-line bg-sheet text-muted"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-current text-sm tabular-nums",
					"aria-hidden": true,
					children: state === "good" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : state === "bad" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }) : index + 1
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: choice })]
			}, choice);
		})
	});
}
function OrderPrompt({ check, onSolve }) {
	const [seq, setSeq] = (0, import_react.useState)([]);
	const [verdict, setVerdict] = (0, import_react.useState)(null);
	const left = check.items.filter((item) => !seq.includes(item));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-16 rounded-2xl border border-dashed border-line bg-sheet px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold text-muted",
					children: "Ton ordre"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: [seq.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Touche les états dans le bon ordre."
					}), seq.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-pine-soft px-3 py-2 text-sm font-bold text-pine",
						children: [
							index + 1,
							". ",
							item
						]
					}, item))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: left.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: verdict !== null,
					onClick: () => setSeq((list) => [...list, item]),
					className: ghostBtn,
					children: item
				}, item))
			}),
			verdict === null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: ghostBtn,
					onClick: () => setSeq([]),
					disabled: seq.length === 0,
					children: "Recommencer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: primaryBtn,
					disabled: seq.length !== check.answer.length,
					onClick: () => {
						const ok = seq.every((item, index) => item === check.answer[index]);
						setVerdict(ok);
						onSolve(ok);
					},
					children: "Vérifier"
				})]
			}),
			verdict !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feedback, {
				ok: verdict,
				why: `${check.why} Ordre juste : ${check.answer.join(" → ")}.`
			})
		]
	});
}
function Feedback({ ok, why }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: cx("rounded-2xl border px-4 py-3", ok ? "border-pine bg-pine-soft text-pine" : "border-clay bg-clay-soft text-clay"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-bold",
			children: ok ? "Juste." : "Pas tout à fait."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-base leading-relaxed text-ink",
			children: why
		})]
	});
}
function Reveal({ code, out }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { code }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: ghostBtn,
				onClick: () => setOpen((value) => !value),
				children: open ? "Cacher le rendu" : "Voir ce que le navigateur affiche"
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "whitespace-pre-wrap rounded-2xl bg-ink px-4 py-4 text-lg text-on-pine",
				children: out
			})
		]
	});
}
function FormLab() {
	const [name, setName] = (0, import_react.useState)("");
	const [coffee, setCoffee] = (0, import_react.useState)("reg");
	const [shot, setShot] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-4 rounded-2xl border border-line bg-sheet p-4",
		onSubmit: (event) => {
			event.preventDefault();
			setSent(`usrNm=${name || "(vide)"} · coffee=${coffee} · shot=${shot ? "oui" : "non"}`);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold text-pine",
				children: "Essaie le formulaire. Rien n’est envoyé hors de la page."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm font-bold",
				children: ["Nom", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (event) => setName(event.target.value),
					className: "mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-base font-normal"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-bold",
					children: "Café (radio, un seul)"
				}), [
					["reg", "Régulier"],
					["lat", "Latté"],
					["choc", "Mocha"]
				].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-3 text-base font-normal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "coffee",
							value,
							checked: coffee === value,
							onChange: () => setCoffee(value)
						}),
						label,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm text-muted",
							children: ["value=", value]
						})
					]
				}, value))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex min-h-11 items-center gap-3 text-base font-normal",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: shot,
					onChange: (event) => setShot(event.target.checked)
				}), "Shot supplémentaire (checkbox)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: primaryBtn,
					children: "Envoyer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: ghostBtn,
					onClick: () => {
						setName("");
						setCoffee("reg");
						setShot(false);
						setSent(null);
					},
					children: "Réinitialiser"
				})]
			}),
			sent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: "rounded-xl bg-pine-soft px-3 py-3 text-sm font-bold text-pine",
				children: ["Reçu : ", sent]
			})
		]
	});
}
function SelectorLab() {
	const [mode, setMode] = (0, import_react.useState)("element");
	const look = mode === "element" ? "text-ink" : mode === "class" ? "font-bold text-clay" : "bg-ink px-2 text-on-pine";
	const rule = mode === "element" ? "p { color: ink; }" : mode === "class" ? ".warning { color: clay; }" : "#section14 { background: ink; }";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-2xl border border-line bg-sheet p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold text-pine",
				children: "Clique un sélecteur. Le paragraphe change."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					["element", "p"],
					["class", ".warning"],
					["id", "#section14"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": mode === id,
					onClick: () => setMode(id),
					className: cx(ghostBtn, mode === id && "border-pine bg-pine-soft text-pine"),
					children: label
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cx("rounded-xl border border-line bg-paper px-3 py-4 text-lg", look),
				children: "Cet élément réagit au sélecteur."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-muted",
				children: rule
			})
		]
	});
}
function CodeBlock({ code }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: "overflow-x-auto rounded-2xl bg-ink p-4 text-sm leading-relaxed text-on-pine",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: code })
	});
}
function Back({ onHome }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onHome,
		className: "inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
			className: "size-4",
			"aria-hidden": true
		}), "Accueil"]
	});
}
var primaryBtn = "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pine px-4 py-3 text-base font-bold text-on-pine disabled:opacity-50";
var ghostBtn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-3 text-base font-bold text-ink disabled:opacity-50";
var clayBtn = "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-base font-bold text-clay";
var rowBtn = "flex w-full min-h-16 items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-4 text-left hover:border-pine";
var faceBtn = "flex min-h-64 w-full flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-sheet px-5 py-6 text-left hover:border-pine";
var SplitComponent = StudyApp;
//#endregion
export { SplitComponent as component };
