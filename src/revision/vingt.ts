import type { TopicId } from "@/revision/content";
import type { MultiAsk, MultiQ } from "@/revision/chapters";

export type VraiFaux = {
  id: string;
  prompt: string;
  answer: boolean;
  why: string;
};

function q(
  id: string,
  ask: MultiAsk,
  prompt: string,
  options: [string, string, string, string, string, string],
  trueIdx: number[],
  trapIdx: number[],
  why: string,
): MultiQ {
  return { id, ask, prompt, options, trueIdx, trapIdx, why };
}

function v(id: string, prompt: string, answer: boolean, why: string): VraiFaux {
  return { id, prompt, answer, why };
}

const wwwQ: MultiQ[] = [
  q("w6", "bonnes", "Coche ce qui est vrai sur Internet.", [
    "Plus de 100 pays échangent des données.",
    "C’est un réseau de réseaux.",
    "Personne ne le possède en entier.",
    "Il repose sur des câbles et des machines.",
    "C’est un seul ordinateur au CERN.",
    "HTML en est le propriétaire.",
  ], [0, 1, 2, 3], [4], "Quatre vrais. Pas une machine unique, et HTML ne possède rien."),
  q("w7", "pieges", "Coche seulement les phrases fausses.", [
    "WWW, le Web et W3 sont le même système.",
    "Un document statique est stocké d’avance.",
    "Un document dynamique change selon l’utilisateur.",
    "Un document statique change à chaque clic.",
    "Web et Internet sont des synonymes.",
    "W3 est un protocole de courriel.",
  ], [0, 1, 2], [4, 5], "Statique = déjà prêt. Web n’est pas Internet. W3 est un nom du Web."),
  q("w8", "bonnes", "Coche ce qui est juste sur la naissance du Web.", [
    "Tim Berners-Lee crée le Web en 1991.",
    "Le CERN libère le code source et le code binaire.",
    "On peut copier, modifier et redistribuer ce code.",
    "Le Web naît en 2014.",
    "Le CERN interdit de redistribuer le code.",
    "Microsoft a libéré le code du Web.",
  ], [0, 1, 2], [3, 4], "1991, et le CERN ouvre le code. 2014, c’est HTML 5."),
  q("w9", "pieges", "Coche les pièges sur HTTP.", [
    "HTTP signifie Hypertext Transfer Protocol.",
    "HTTP porte les échanges du Web.",
    "HTTP sert aux systèmes hypermédia.",
    "HTTP est un langage pour mettre en gras.",
    "HTTP est un autre mot pour Internet.",
    "Le créateur du Web s’appelle HTTP.",
  ], [0, 1, 2], [3, 5], "HTTP est un protocole. Pas un langage, pas Internet, pas une personne."),
  q("w10", "bonnes", "Deux phrases seulement sont justes.", [
    "Le Web est le seul moyen de diffuser l’information.",
    "Le Web est un moyen parmi d’autres.",
    "Le Web est construit par-dessus Internet.",
    "Surfer veut dire posséder le réseau.",
    "Intranet est un autre nom d’Internet.",
    "Le Webopedia possède Internet.",
  ], [1, 2], [0, 4], "Le Web est un service au-dessus d’Internet, pas le seul canal."),
  q("w11", "pieges", "Coche les deux énoncés faux.", [
    "Personne ne contrôle Internet en entier.",
    "Internet relie des millions d’ordinateurs.",
    "On y échange données, actualités et opinions.",
    "C’est autant une idée qu’une infrastructure.",
    "Une seule organisation contrôle tout Internet.",
    "HTML possède le réseau.",
  ], [0, 1, 2, 3], [4, 5], "Deux faux : un propriétaire unique, et HTML propriétaire."),
  q("w12", "bonnes", "Coche ce qui suit les diapos d’introduction.", [
    "La diapo Vrai ou Faux se répond : Web n’est pas Internet.",
    "Le Web est une partie d’Internet.",
    "Berners-Lee a créé le Web en 1991.",
    "Le prof annonce 1 ou 2 questions simples sur ce fichier.",
    "Web = Internet est la bonne réponse de la diapo.",
    "2014 est l’année de création du Web.",
  ], [0, 1, 2, 3], [4], "Quatre vrais. La diapo piège se répond faux. 2014 n’est pas la naissance du Web."),
  q("w13", "bonnes", "Coche les vrais rôles.", [
    "Internet est le réseau.",
    "Le Web est le système de documents.",
    "HTTP transporte la demande de page.",
    "Le navigateur affiche le document.",
    "HTTP met le texte en italique.",
    "Le Web est le câble sous l’océan.",
  ], [0, 1, 2, 3], [5], "Réseau, documents, protocole, navigateur. Quatre rôles différents."),
  q("w14", "pieges", "Coche les phrases fausses sur le code du Web.", [
    "Le CERN renonce à ses droits.",
    "On peut utiliser le code.",
    "On peut le modifier.",
    "On peut le redistribuer.",
    "Le code reste secret.",
    "Seul le CERN a le droit de le copier.",
  ], [0, 1, 2, 3], [4, 5], "Le CERN a ouvert le code. Le secret et l’interdiction sont faux."),
  q("w15", "bonnes", "Coche les documents bien nommés.", [
    "Statique : préparé et stocké d’avance.",
    "Dynamique : il change avec ce que l’utilisateur envoie.",
    "Hypertexte : des documents reliés entre eux.",
    "Un document statique est recréé à chaque visite.",
    "Un document dynamique ne change jamais.",
    "Hypertexte veut dire courriel.",
  ], [0, 1, 2], [3, 4], "Retiens les trois mots : statique, dynamique, hypertexte."),
];

const wwwV: VraiFaux[] = [
  v("wv1", "Internet est un réseau de réseaux.", true, "Oui. Des réseaux branchés à d’autres réseaux."),
  v("wv2", "Une seule organisation possède Internet.", false, "Non. Personne ne le possède en entier."),
  v("wv3", "Le Web et Internet sont deux mots pour la même chose.", false, "Non. Le Web est un service construit sur Internet."),
  v("wv4", "WWW, le Web et W3 sont le même système.", true, "Oui. Trois noms, une seule chose."),
  v("wv5", "Tim Berners-Lee crée le Web en 1991.", true, "Oui. 2014, c’est HTML 5, pas la naissance du Web."),
  v("wv6", "Le CERN a interdit de copier le code du Web.", false, "Non. Il a renoncé à ses droits."),
  v("wv7", "Un document statique change selon le clic de l’utilisateur.", false, "Non. Statique = stocké d’avance. Dynamique = ça change."),
  v("wv8", "HTTP signifie Hypertext Transfer Protocol.", true, "Oui. C’est le protocole qui porte les pages."),
  v("wv9", "HTTP est un langage pour mettre le texte en gras.", false, "Non. HTTP transporte. Le gras, c’est HTML ou CSS."),
  v("wv10", "Le Web est un moyen parmi d’autres de faire circuler l’information.", true, "Oui. Il est construit par-dessus Internet."),
];

const htmlQ: MultiQ[] = [
  q("h7", "bonnes", "Coche les dates justes.", [
    "1995 : HTML 2.0.",
    "1997 : HTML 3.2, guerres de navigateurs.",
    "1999 : HTML 4.0.",
    "2014 : HTML 5.0.",
    "HTML 5.0 sort en 1997.",
    "XHTML 1.0 date de 2014.",
  ], [0, 1, 2, 3], [4], "Quatre dates. HTML 5 est en 2014, pas en 1997."),
  q("h8", "pieges", "Coche les phrases fausses sur XHTML.", [
    "XHTML 1.1 date de 2001.",
    "XHTML 1.1 enlève les frames.",
    "XHTML 2.0 est arrêté en 2009.",
    "XHTML 1.1 ajoute les frames.",
    "HTML 5 sort en 2001.",
    "XHTML 2.0 a remplacé HTML 5.",
  ], [0, 1, 2], [3, 5], "1.1 enlève les frames. HTML 5 arrive en 2014, XHTML 2 s’arrête."),
  q("h9", "bonnes", "Pourquoi XHTML, selon le cours ?", [
    "Les petits appareils lisent mal un mauvais balisage.",
    "HTML a des règles lâches.",
    "XHTML est plus strict.",
    "On peut valider un document XHTML.",
    "Un téléphone préfère un document bâclé.",
    "XHTML interdit la validation.",
  ], [0, 1, 2, 3], [4], "Strict, clair, validable. Les petits écrans n’aiment pas le bâclé."),
  q("h10", "bonnes", "Coche les formes justes.", [
    "Une ouvrante s’écrit <nom>.",
    "Une fermante s’écrit </nom>.",
    "Une balise vide s’écrit <br />.",
    "Un commentaire HTML s’écrit <!-- … -->.",
    "Un commentaire HTML s’écrit /* … */.",
    "La fermeture d’un paragraphe s’écrit <p/>.",
  ], [0, 1, 2, 3], [4], "/* */ est le commentaire CSS. <p/> n’est pas la fermeture d’un paragraphe."),
  q("h11", "pieges", "Coche ce que le navigateur ne fait pas.", [
    "Il ignore les commentaires.",
    "Il ignore une balise inconnue.",
    "Il réduit les espaces multiples.",
    "Il ignore les tabulations.",
    "Il affiche le texte du commentaire.",
    "Une balise inconnue bloque toute la page.",
  ], [0, 1, 2, 3], [4, 5], "Il ignore commentaire, balise inconnue, espaces et tabs. Il ne plante pas."),
  q("h12", "bonnes", "Coche ce qui est à la bonne place.", [
    "Le fichier commence par <!DOCTYPE html>.",
    "title est dans head.",
    "charset utf-8 est dans head.",
    "Le texte visible est dans body.",
    "title est dans body.",
    "Le DOCTYPE s’écrit à la fin.",
  ], [0, 1, 2, 3], [4], "Titre et charset dans head. Le visible est dans body."),
  q("h13", "bonnes", "Coche les remplacements demandés par le cours.", [
    "b se remplace par strong.",
    "i se remplace par em.",
    "strong se voit en général en gras.",
    "em se voit en général en italique.",
    "em remplace b.",
    "Le cours recommande encore la balise b.",
  ], [0, 1, 2, 3], [4], "strong = gras. em = italique. b et i sont une mauvaise forme."),
  q("h14", "pieges", "Coche les pièges sur les balises de texte.", [
    "sub met en indice.",
    "sup met en exposant.",
    "Les titres vont de h1 à h6.",
    "blockquote est une citation en retrait des deux côtés.",
    "sub met en exposant.",
    "h6 est plus important que h1.",
  ], [0, 1, 2, 3], [4, 5], "sub en bas, sup en haut. h1 est le plus gros titre."),
  q("h15", "bonnes", "Coche ce qui est vrai sur images, liens et tableaux.", [
    "img exige src et alt.",
    "JPEG compresse avec perte.",
    "PNG est sans perte.",
    "colspan élargit sur des colonnes.",
    "rowspan élargit sur des colonnes.",
    "Un tableau se construit colonne par colonne.",
  ], [0, 1, 2, 3], [4], "col = colonnes. row = lignes. Le tableau se lit en lignes."),
];

const htmlV: VraiFaux[] = [
  v("hv1", "En nouveau mode, HTML sert au contenu et à la structure.", true, "Oui. La présentation, c’est CSS."),
  v("hv2", "HTML 5.0 est publié en 2014 dans le cours.", true, "Oui. 1991, c’est le Web. 2014, c’est HTML 5."),
  v("hv3", "XHTML 1.1 ajoute les frames.", false, "Non. XHTML 1.1 les enlève."),
  v("hv4", "</p> est exigé en XHTML.", true, "Oui. En HTML ancien, la fermeture n’était pas obligatoire."),
  v("hv5", "Le navigateur affiche le texte des commentaires.", false, "Non. Il ignore <!-- … -->."),
  v("hv6", "< affiche le caractère <.", true, "Oui. Ce n’est pas le mot lt."),
  v("hv7", "href est facultatif sur un lien a.", false, "Non. href est obligatoire."),
  v("hv8", "ul donne des puces, ol des numéros.", true, "Oui. Chaque item est dans li."),
  v("hv9", "rowspan fusionne des colonnes.", false, "Non. rowspan = lignes. colspan = colonnes."),
  v("hv10", "En HTML5, hr est un saut thématique.", true, "Oui. En HTML 4.01, c’était surtout un trait."),
];

const formsQ: MultiQ[] = [
  q("f6", "bonnes", "Coche ce qui est vrai sur un formulaire.", [
    "form est le contenant.",
    "action dit quoi faire à l’envoi.",
    "label est l’étiquette.",
    "La balise seule ne traite pas la commande sur le serveur.",
    "href remplace action.",
    "alt envoie le formulaire.",
  ], [0, 1, 2, 3], [4], "action pour l’envoi. href est un lien. alt est une image."),
  q("f7", "pieges", "Coche les contrôles mal décrits.", [
    "type text collecte une ligne.",
    "type password cache ce qui est tapé.",
    "textarea sert à plusieurs lignes.",
    "rows et cols règlent un textarea.",
    "L’attribut de largeur s’écrit column.",
    "password affiche le mot en clair.",
  ], [0, 1, 2, 3], [4, 5], "On écrit cols, pas column. Le mot de passe n’est pas montré en clair."),
  q("f8", "bonnes", "Coche les vrais choix.", [
    "radio : un seul choix dans le groupe.",
    "Les radios d’un groupe ont le même name.",
    "checkbox permet plusieurs choix.",
    "checked pré-coche.",
    "radio autorise toutes les cases du groupe en même temps.",
    "checked empêche de cocher.",
  ], [0, 1, 2, 3], [4], "Même name = un seul radio. checkbox = plusieurs. checked pré-coche."),
  q("f9", "bonnes", "Coche ce qui part vraiment vers le serveur.", [
    "Dans option, value est envoyée.",
    "Le texte visible de l’option n’est pas forcément la value.",
    "submit envoie.",
    "reset efface les champs.",
    "Le visiteur envoie le texte affiché, jamais la value.",
    "reset envoie la commande.",
  ], [0, 1, 2, 3], [4], "value part. Le texte est pour l’humain. reset n’envoie pas."),
  q("f10", "pieges", "Coche les pièges sur audio et vidéo.", [
    "Avant HTML5, il fallait souvent un plugin.",
    "Le navigateur prend le premier fichier qu’il sait lire.",
    "Sinon, il montre le texte de repli.",
    "Il joue tous les source en même temps.",
    "Flash est encore obligatoire en HTML5.",
    "Sans format lisible, la page reste vide de message.",
  ], [0, 1, 2], [3, 4], "Un seul fichier, le premier lisible. Le texte dans la balise sert de repli."),
  q("f11", "bonnes", "Audio, selon le tableau du cours. Coche les vrais.", [
    "Les trois formats cités sont MP3, Wav et Ogg.",
    "Internet Explorer ne lit que le MP3.",
    "Safari ne lit pas l’Ogg audio.",
    "Chrome lit les trois.",
    "Safari ne lit pas le MP3.",
    "Internet Explorer lit l’Ogg.",
  ], [0, 1, 2, 3], [4], "IE : MP3 seul. Safari : MP3 et Wav, pas Ogg."),
  q("f12", "bonnes", "Vidéo, selon le tableau du cours. Coche les vrais.", [
    "Les formats sont MP4, WebM et Ogg.",
    "IE ne lit que le MP4.",
    "Safari ne lit que le MP4.",
    "Opera ne lit pas le MP4.",
    "Opera ne lit que le MP4.",
    "Safari lit le WebM.",
  ], [0, 1, 2, 3], [4], "IE et Safari : MP4 seulement. Opera : WebM et Ogg, pas MP4."),
  q("f13", "pieges", "Coche les phrases fausses sur preload et les attributs.", [
    "preload none : rien avant la lecture.",
    "preload metadata : durée, taille, première image.",
    "preload auto : chargement tout de suite.",
    "none charge toute la vidéo avant le clic.",
    "autoplay est une valeur de preload.",
    "metadata veut dire ne jamais télécharger.",
  ], [0, 1, 2], [3, 4], "Trois valeurs : none, metadata, auto. autoplay est un autre attribut."),
  q("f14", "bonnes", "Coche les attributs vidéo bien décrits.", [
    "controls affiche lecture, pause et volume.",
    "loop rejoue en boucle.",
    "muted démarre sans son.",
    "poster est l’image d’attente.",
    "muted met le son au maximum.",
    "poster est le fichier vidéo.",
  ], [0, 1, 2, 3], [4], "muted = silence. poster = image avant la lecture."),
  q("f15", "bonnes", "Deux phrases seulement sont justes.", [
    "On valide sur validator.w3.org.",
    "Les navigateurs avalent beaucoup d’erreurs, il faut quand même valider.",
    "Une page avec des erreurs est toujours refusée par le navigateur.",
    "Valider est inutile si la page s’affiche.",
    "Le validateur du cours est un logiciel Word.",
    "validator.w3.org sert à compresser les images.",
  ], [0, 1], [2, 3], "Le navigateur pardonne. Toi, tu valides quand même."),
];

const formsV: VraiFaux[] = [
  v("fv1", "action dit ce qui se passe à l’envoi du formulaire.", true, "Oui. href est pour les liens."),
  v("fv2", "La balise form, seule, exécute la commande sur le serveur.", false, "Non. Il faut souvent JavaScript ou PHP."),
  v("fv3", "Deux radios du même name peuvent être cochés ensemble.", false, "Non. Même name = un seul choix."),
  v("fv4", "Une checkbox permet plusieurs réponses.", true, "Oui. Radio = un seul, checkbox = plusieurs."),
  v("fv5", "Dans une option, c’est value qui est envoyée.", true, "Oui. Le texte visible peut être différent."),
  v("fv6", "L’attribut correct du textarea est column.", false, "Non. On écrit cols. column est le piège de la diapo."),
  v("fv7", "Safari lit un fichier audio Ogg.", false, "Non. Safari lit MP3 et Wav, pas Ogg."),
  v("fv8", "preload metadata télécharge seulement quelques infos, pas tout le fichier.", true, "Oui. Durée, taille, première image."),
  v("fv9", "Selon le cours, Opera lit le MP4 en vidéo.", false, "Non. Opera lit WebM et Ogg, pas le MP4."),
  v("fv10", "Le cours demande de valider sur validator.w3.org.", true, "Oui. Même si le navigateur affiche la page."),
];

const cssQ: MultiQ[] = [
  q("c6", "bonnes", "Coche les avantages du CSS cités au cours.", [
    "Le même style sert à plusieurs éléments.",
    "On peut changer l’habillage en changeant une feuille.",
    "Les corrections sont au même endroit.",
    "Le contenu reste lisible sans le décor.",
    "CSS mélange le texte et la couleur dans chaque balise.",
    "Il faut recopier le style dans chaque page, sans fichier.",
  ], [0, 1, 2, 3], [4], "Réutiliser, centraliser, séparer. C’est tout l’intérêt."),
  q("c7", "pieges", "Coche les niveaux mal décrits.", [
    "Le style en ligne ne vise qu’une balise.",
    "Le W3C le déconseille en XHTML 1.1.",
    "Le style du document est dans head.",
    "Une feuille externe se lie avec link.",
    "Le style en ligne est recommandé depuis 2001.",
    "La feuille externe ne sert qu’à une seule page.",
  ], [0, 1, 2, 3], [4, 5], "En ligne = à éviter. Externe = autant de pages qu’on veut."),
  q("c8", "bonnes", "Coche la syntaxe juste.", [
    "La forme est sélecteur { propriété: valeur; }.",
    "Chaque déclaration finit par un point-virgule.",
    "Un commentaire CSS s’écrit /* … */.",
    "On peut grouper h1, h2, h3.",
    "Un commentaire CSS s’écrit <!-- … -->.",
    "La déclaration se termine par une virgule.",
  ], [0, 1, 2, 3], [4], "Point-virgule, et /* */. Les <!-- --> sont du HTML."),
  q("c9", "bonnes", "Le id section14 est sur un h2. Coche les sélecteurs qui peuvent le viser.", [
    "#section14 vise cet id.",
    "h2#section14 vise ce h2.",
    ".warning vise les éléments de cette classe.",
    "Une classe peut se réutiliser.",
    "p#section14 vise ce h2.",
    "Un id se réutilise sur dix balises.",
  ], [0, 1, 2, 3], [4], "p#section14 veut un paragraphe. Ici c’est un h2. Un id est unique."),
  q("c10", "pieges", "Coche les unités ou les écritures fausses.", [
    "px, pt, in, mm, cm et pc sont fixes.",
    "em suit la taille de police actuelle.",
    "ex suit la hauteur du x.",
    "% suit la taille du texte.",
    "1.5 em est une écriture légale.",
    "On met un espace entre le nombre et l’unité.",
  ], [0, 1, 2, 3], [4, 5], "Collé : 1.5em. L’espace rend la valeur illégale."),
  q("c11", "bonnes", "Coche les façons justes d’écrire une couleur ou une adresse.", [
    "Un nom : red.",
    "rgb avec des nombres.",
    "Une forme #XXXXXX.",
    "Une image s’écrit url(…).",
    "Les noms de couleurs tiennent compte des majuscules.",
    "On écrit couleur(rouge).",
  ], [0, 1, 2, 3], [4], "Nom, rgb ou hex. Les mots-clés ignorent les majuscules."),
  q("c12", "bonnes", "Coche ce qui est vrai sur les polices.", [
    "font-family : le navigateur prend la première police qu’il a.",
    "serif, sans-serif et monospace sont génériques.",
    "font-style peut valoir italic, oblique ou normal.",
    "font-variant peut valoir small-caps.",
    "oblique est la seule valeur de font-style.",
    "cursive est la famille générique citée avec serif.",
  ], [0, 1, 2, 3], [4], "Trois familles du cours : serif, sans-serif, monospace."),
  q("c13", "pieges", "Coche les pièges sur font-weight et le raccourci.", [
    "400 est le poids normal.",
    "700 est le gras.",
    "Les poids vont de 100 à 900, de 100 en 100.",
    "Le raccourci suit : style, graisse, taille, famille.",
    "font-weight: border est correct.",
    "Le raccourci commence par le nom de la police.",
  ], [0, 1, 2, 3], [4], "border est une faute de frappe sur la diapo. La valeur est bold."),
  q("c14", "bonnes", "Coche les text-decoration justes.", [
    "underline souligne.",
    "overline met un trait au-dessus.",
    "line-through barre le texte.",
    "none enlève le décor, donc le soulignement.",
    "none ajoute un soulignement.",
    "border est une valeur de text-decoration.",
  ], [0, 1, 2, 3], [4], "Pour enlever le soulignement des liens : none."),
  q("c15", "pieges", "Coche les ordres de liens qui sont faux.", [
    "L’ordre exigé est link, visited, hover, active.",
    "Le mémo est LoVe HAte.",
    "hover vient après link et visited.",
    "active vient après hover.",
    "active vient avant hover.",
    "a:link désigne un lien déjà visité.",
  ], [0, 1, 2, 3], [4, 5], "link, visited, hover, active. link = pas encore visité."),
];

const cssV: VraiFaux[] = [
  v("cv1", "CSS sert à séparer le contenu de la présentation.", true, "Oui. HTML porte le contenu. CSS porte l’apparence."),
  v("cv2", "Le style en ligne est recommandé par le W3C.", false, "Non. Il est déconseillé depuis XHTML 1.1."),
  v("cv3", "Une feuille externe se lie avec link dans head.", true, "Oui. rel stylesheet, et href vers le fichier .css."),
  v("cv4", "Un commentaire CSS s’écrit <!-- … -->.", false, "Non. En CSS c’est /* … */."),
  v("cv5", "p#section14 colore un h2 qui a cet id.", false, "Non. p# veut un paragraphe. Le h2 n’est pas touché."),
  v("cv6", "1.5em est légal, 1.5 em ne l’est pas.", true, "Oui. Pas d’espace entre le nombre et l’unité."),
  v("cv7", "em est une unité fixe, comme cm.", false, "Non. em suit la taille du texte. cm est fixe."),
  v("cv8", "font-weight: border est la bonne écriture du cours.", false, "Non. C’est une faute sur la diapo. On écrit bold."),
  v("cv9", "Le raccourci font commence par le style, puis la graisse.", true, "Oui. Ensuite la taille, puis la famille."),
  v("cv10", "a:hover doit être écrit avant a:link.", false, "Non. hover vient après link et visited. Mémo : LoVe HAte."),
];

export const PLUS: Record<TopicId, { qcm: MultiQ[]; vf: VraiFaux[] }> = {
  www: { qcm: wwwQ, vf: wwwV },
  html: { qcm: htmlQ, vf: htmlV },
  forms: { qcm: formsQ, vf: formsV },
  css: { qcm: cssQ, vf: cssV },
};

const NEED: Record<TopicId, number> = { www: 10, html: 9, forms: 10, css: 10 };

for (const id of Object.keys(PLUS) as TopicId[]) {
  const pack = PLUS[id];
  if (pack.qcm.length !== NEED[id]) throw new Error(`QCM ${id} : ${pack.qcm.length}`);
  if (pack.vf.length !== 10) throw new Error(`VF ${id} : ${pack.vf.length}`);
  for (const item of pack.qcm) {
    const n = new Set(item.trueIdx).size;
    const bad =
      item.options.length !== 6 ||
      new Set(item.options).size !== 6 ||
      n !== item.trueIdx.length ||
      n < 2 ||
      n > 4 ||
      item.trueIdx.some((i) => i < 0 || i > 5);
    if (bad) throw new Error(`QCM mal construit : ${item.id}`);
  }
}
