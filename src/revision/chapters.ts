import type { TopicId } from "@/revision/content";
import { PLUS, type VraiFaux } from "@/revision/vingt";

export type Slide = {
  id: string;
  kicker: string;
  title: string;
  lines: string[];
  code?: string;
  trap?: string;
};

export type MultiAsk = "bonnes" | "pieges";

export type MultiQ = {
  id: string;
  ask: MultiAsk;
  prompt: string;
  options: [string, string, string, string, string, string];
  /** Indices des énoncés vrais. Entre 2 et 4, pour que l’inverse (les pièges) soit aussi entre 2 et 4. */
  trueIdx: number[];
  trapIdx: number[];
  why: string;
};

export type Chapter = {
  id: TopicId;
  title: string;
  blurb: string;
  slides: Slide[];
  questions: MultiQ[];
  vf: VraiFaux[];
};

export const LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

export function targets(q: MultiQ): number[] {
  if (q.ask === "bonnes") return [...q.trueIdx].sort((a, b) => a - b);
  return [0, 1, 2, 3, 4, 5].filter((i) => !q.trueIdx.includes(i));
}

export function samePick(picked: number[], expected: number[]): boolean {
  if (picked.length !== expected.length) return false;
  const set = new Set(expected);
  return picked.every((n) => set.has(n));
}

const RAW: Array<Omit<Chapter, "vf">> = [
  {
    id: "www",
    title: "Web et Internet",
    blurb: "1 ou 2 questions simples annoncées. Le piège classique : Web = Internet.",
    slides: [
      {
        id: "www-1",
        kicker: "Diapo 1",
        title: "Internet est le réseau",
        lines: [
          "Internet relie des millions d’ordinateurs, dans plus de 100 pays, pour échanger données, actualités et opinions.",
          "C’est un réseau de réseaux : des réseaux branchés à d’autres réseaux.",
          "Personne ne le possède et personne ne le contrôle en entier.",
          "C’est autant une idée qu’une infrastructure physique : câbles et machines, pas un seul ordinateur central.",
        ],
      },
      {
        id: "www-2",
        kicker: "Diapo 2",
        title: "Le Web n’est pas Internet",
        lines: [
          "WWW, le Web ou W3 : trois noms pour la même chose.",
          "Un système de documents hypertextes reliés entre eux, accessibles via Internet.",
          "Document statique : préparé et stocké d’avance. Document dynamique : il change selon ce que l’utilisateur envoie.",
          "Le Web est un moyen, parmi d’autres, de faire circuler l’information. Il est construit par-dessus Internet.",
          "Tim Berners-Lee le crée en 1991. Le CERN renonce ensuite à ses droits : on peut utiliser, copier, modifier et redistribuer le code.",
        ],
        trap: "La diapo « VRAI ou FAUX » écrit Web = Internet. La réponse du cours est FAUX. Les deux mots ne sont pas synonymes.",
      },
      {
        id: "www-3",
        kicker: "Diapo 3",
        title: "HTTP porte les pages",
        lines: [
          "HTTP signifie Hypertext Transfer Protocol.",
          "Protocole d’application pour des systèmes d’information distribués, collaboratifs et hypermédia.",
          "C’est le fondement de la communication de données du World Wide Web.",
          "Surfer, dans ce cours : le navigateur demande un document, HTTP transporte l’échange, Internet est le réseau qui le porte.",
        ],
        trap: "HTTP n’est ni un langage de mise en forme, ni un synonyme d’Internet, ni le nom du créateur du Web.",
      },
    ],
    questions: [
      {
        id: "w1",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur Internet.",
        options: [
          "Internet est un réseau de réseaux.",
          "Une seule organisation possède Internet en entier.",
          "Personne ne contrôle Internet dans son intégralité.",
          "Internet repose sur une infrastructure physique.",
          "Web et Internet sont des synonymes.",
          "HTML est le propriétaire du réseau.",
        ],
        trueIdx: [0, 2, 3],
        trapIdx: [1, 4],
        why: "Réseau de réseaux, sans propriétaire unique, porté par une infrastructure. Web ≠ Internet, et HTML ne possède rien.",
      },
      {
        id: "w2",
        ask: "pieges",
        prompt: "Vice versa : coche seulement les énoncés FAUX.",
        options: [
          "Tim Berners-Lee crée le Web en 1991.",
          "WWW, le Web et W3 sont trois noms pour la même chose.",
          "Un document statique change selon ce que l’utilisateur envoie.",
          "Un document dynamique est préparé d’avance et ne change pas.",
          "Le Web est construit par-dessus Internet.",
          "Le CERN a interdit de copier le code du Web.",
        ],
        trueIdx: [0, 1, 4],
        trapIdx: [2, 3, 5],
        why: "Statique = stocké d’avance. Dynamique = ça change. Le CERN a libéré le code, il ne l’a pas interdit.",
      },
      {
        id: "w3",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur HTTP.",
        options: [
          "HTTP signifie Hypertext Transfer Protocol.",
          "HTTP est un langage pour mettre le texte en gras.",
          "HTTP fonde la communication de données du Web.",
          "HTTP est un synonyme d’Internet.",
          "Le navigateur demande un document, HTTP transporte l’échange.",
          "Le créateur du Web s’appelle HTTP.",
        ],
        trueIdx: [0, 2, 4],
        trapIdx: [3],
        why: "HTTP est un protocole, pas un langage, pas Internet, pas une personne. Berners-Lee a créé le Web en 1991.",
      },
      {
        id: "w4",
        ask: "pieges",
        prompt: "Coche les pièges : jusqu’à 4 énoncés sont faux.",
        options: [
          "Le Web est une partie d’Internet, pas un autre mot pour Internet.",
          "La diapo « Web = Internet » se répond Vrai.",
          "2014 est l’année de création du Web dans le cours.",
          "Un document hypertexte statique est préparé et stocké d’avance.",
          "Tim Berners-Lee a créé Internet en 2014.",
          "Le Wi-Fi de l’UQO est la définition d’Internet dans le cours.",
        ],
        trueIdx: [0, 3],
        trapIdx: [1, 2],
        why: "Web = Internet est FAUX. 1991 = création du Web. 2014 = HTML 5.0, pas la naissance du Web.",
      },
      {
        id: "w5",
        ask: "bonnes",
        prompt: "Quatre énoncés peuvent être justes. Coche tous les bons.",
        options: [
          "Internet sert à échanger des données entre des ordinateurs.",
          "Personne ne possède Internet dans son intégralité.",
          "Le Web est un moyen, parmi d’autres, de faire circuler l’information.",
          "Le code du Web a été libéré : on peut l’utiliser et le redistribuer.",
          "Internet est un seul ordinateur central au CERN.",
          "W3 est un protocole de courriel.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4],
        why: "Quatre vrais. Internet n’est pas une machine unique, et W3 est un autre nom du Web.",
      },
    ],
  },
  {
    id: "html",
    title: "HTML",
    blurb: "Dates, squelette, entités, images, et le piège colspan / rowspan.",
    slides: [
      {
        id: "html-1",
        kicker: "Diapo 1",
        title: "Contenu et structure",
        lines: [
          "Au départ, HTML décrivait le contenu, la structure et la présentation.",
          "Nouvelle règle : avec HTML tu précises le contenu et la structure. Tu laisses tomber la présentation.",
          "Le look vit dans CSS. HTML 3.2 mettait polices et couleurs dans la page : un cauchemar à maintenir.",
          "Une page du cours = code HTML5 + code CSS.",
        ],
      },
      {
        id: "html-2",
        kicker: "Diapo 2",
        title: "Les dates à réciter",
        lines: [
          "1995 : HTML 2.0.",
          "1997 : HTML 3.2, au moment des guerres de navigateurs.",
          "1999 : HTML 4.0, beaucoup de nouveautés, et les feuilles de style en cascade.",
          "2000 : XHTML 1.0. 2001 : XHTML 1.1, version modularisée, les cadres (frames) disparaissent.",
          "2009 : XHTML 2.0 est arrêté. Le W3C reprend HTML5.",
          "2014 : HTML 5.0, pensé pour le Web d’aujourd’hui et de demain.",
          "XHTML est plus strict : documents clairs, qu’on peut valider. Un petit appareil n’a souvent pas la puissance pour deviner un mauvais balisage.",
        ],
        trap: "2009 n’est pas la publication de HTML5. C’est l’arrêt de XHTML 2. HTML 5.0, dans le cours, c’est 2014.",
      },
      {
        id: "html-3",
        kicker: "Diapo 3",
        title: "Balises, squelette, texte",
        lines: [
          "Balise normale : <p> … </p>. Sans contenu : <br />.",
          "Un attribut se pose sur la balise ouvrante. Commentaire HTML : <!-- … -->. Le navigateur l’ignore.",
          "Il ignore aussi les balises inconnues, les sauts de ligne et les espaces en double. Sauf dans <pre>.",
          "Le document commence par <!DOCTYPE html>, puis <html lang=\"…\">. title et meta charset sont dans head. Le visible est dans body.",
          "h1 à h6 : titres. strong remplace b. em remplace i. sub indice, sup exposant, code un fragment de code.",
          "hr en HTML5 est un saut thématique, plus seulement un trait. Le look se fait en CSS.",
        ],
        code: "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <title>Document</title>\n  <meta charset=\"utf-8\" />\n</head>\n<body>\n  <p>Hello</p>\n</body>\n</html>",
        trap: "b et i s’affichent encore, mais le cours demande strong et em. </br> n’est pas la forme vide du cours.",
      },
      {
        id: "html-4",
        kicker: "Diapo 4",
        title: "Entités, images, liens",
        lines: [
          "Un caractère spécial s’écrit &nom; . amp affiche &, lt affiche <, gt affiche >, quot un guillemet, nbsp un espace insécable, copy ©, euro €.",
          "img a besoin de src et de alt. width et height sont en pixels.",
          "GIF : 256 couleurs. JPEG : environ 16 millions, avec perte. PNG : sans perte, souvent plus lourd.",
          "a href est obligatoire. Quatre formes : adresse absolue, chemin relatif, ancre #id, mailto:.",
        ],
        trap: "< affiche le caractère <, pas le mot lt. L’esperluette commence, le point-virgule finit.",
      },
      {
        id: "html-5",
        kicker: "Diapo 5",
        title: "Listes et tableaux",
        lines: [
          "ul : puces. ol : numéros. Chaque item est dans li.",
          "Liste de définitions : dl, terme dans dt, définition dans dd.",
          "Un tableau se construit ligne par ligne. table, caption, tr, th, td. thead, tbody, tfoot. Sa taille se calcule, elle n’est pas fixée.",
          "colspan fusionne des colonnes : la cellule s’élargit. rowspan fusionne des lignes : la cellule s’allonge vers le bas.",
        ],
        trap: "Sur la diapo, la phrase qui définit rowspan et colspan est inversée. Retiens le mot : col = colonnes (horizontal), row = lignes (vertical).",
      },
    ],
    questions: [
      {
        id: "h1",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur le rôle de HTML.",
        options: [
          "En nouveau mode, HTML précise le contenu et la structure.",
          "La présentation se fait en CSS.",
          "Une page du cours = HTML5 + CSS.",
          "HTML 3.2 mélangeait polices et couleurs dans la page.",
          "Le cours recommande de mettre les couleurs dans les balises HTML.",
          "HTML sert seulement à jouer des vidéos.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4],
        why: "Quatre vrais. Les couleurs dans les balises, c’est l’ancien cauchemar, pas la règle du cours.",
      },
      {
        id: "h2",
        ask: "pieges",
        prompt: "Coche les dates et les phrases FAUSSES.",
        options: [
          "HTML 2.0 date de 1995.",
          "HTML 3.2 date de 1997.",
          "HTML 4.0 date de 1999 et amène les feuilles de style.",
          "HTML 5.0 est publié en 1999.",
          "XHTML 2.0 devient le standard en 2009.",
          "XHTML 1.1, en 2001, retire les frames.",
        ],
        trueIdx: [0, 1, 2, 5],
        trapIdx: [3, 4],
        why: "1999 = HTML 4, pas HTML5. En 2009, XHTML 2 est arrêté. HTML 5.0 = 2014.",
      },
      {
        id: "h3",
        ask: "bonnes",
        prompt: "Coche les écritures justes, selon le cours.",
        options: [
          "Une balise vide s’écrit <br />.",
          "Un commentaire HTML s’écrit <!-- … -->.",
          "Le navigateur ignore les espaces doubles, sauf dans pre.",
          "Un attribut se pose sur la balise ouvrante.",
          "La forme </br> est celle du cours pour un saut de ligne.",
          "La balise title se place dans body.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4],
        why: "Quatre vrais. </br> n’est pas la forme vide. title est dans head, avec le meta charset.",
      },
      {
        id: "h4",
        ask: "pieges",
        prompt: "Quatre pièges se cachent ici. Coche les FAUX.",
        options: [
          "strong remplace b.",
          "hr en HTML5 est un saut thématique.",
          "em remplace b.",
          "b et i sont la bonne forme demandée par le cours.",
          "colspan allonge la cellule vers le bas, sur des lignes.",
          "GIF affiche environ 16 millions de couleurs.",
        ],
        trueIdx: [0, 1],
        trapIdx: [2, 3, 4, 5],
        why: "em remplace i, pas b. colspan = colonnes. Les 16 millions, c’est JPEG. GIF = 256 couleurs.",
      },
      {
        id: "h5",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur les images et les tableaux.",
        options: [
          "img exige src et alt.",
          "JPEG compresse avec perte.",
          "PNG est sans perte, souvent plus lourd que JPEG.",
          "href n’est pas obligatoire sur un lien a.",
          "Un tableau se construit colonne par colonne.",
          "rowspan fusionne des colonnes.",
        ],
        trueIdx: [0, 1, 2],
        trapIdx: [4, 5],
        why: "src et alt sont exigés. href est obligatoire. Le tableau se lit en lignes. rowspan = lignes, colspan = colonnes.",
      },
      {
        id: "h6",
        ask: "pieges",
        prompt: "Vice versa : coche seulement ce qui est faux.",
        options: [
          "ul = puces, ol = numéros, chaque item dans li.",
          "dl, dt et dd forment une liste de définitions.",
          "tr est une ligne, td une donnée, th un en-tête.",
          "La taille d’un tableau est fixée d’avance et ne se calcule pas.",
          "colspan élargit la cellule sur des colonnes.",
          "< affiche le mot lt, pas le caractère <.",
        ],
        trueIdx: [0, 1, 2, 4],
        trapIdx: [5],
        why: "La taille du tableau se calcule. < affiche le caractère <.",
      },
    ],
  },
  {
    id: "forms",
    title: "Formulaires et médias",
    blurb: "action, cols, radio contre checkbox, et le tableau des navigateurs.",
    slides: [
      {
        id: "fo-1",
        kicker: "Diapo 1",
        title: "À quoi sert le formulaire",
        lines: [
          "Un formulaire sert à interagir : le visiteur envoie des informations.",
          "La balise seule ne traite pas la commande. Il faut souvent un langage comme JavaScript ou PHP.",
          "form est le contenant. action dit ce qui se passe à l’envoi.",
          "label est l’étiquette. input collecte une donnée.",
        ],
        trap: "action, pas href et pas alt. href est pour les liens, alt pour les images.",
      },
      {
        id: "fo-2",
        kicker: "Diapo 2",
        title: "Les contrôles",
        lines: [
          "Texte : input type=\"text\". Mot de passe : type=\"password\", la saisie n’est pas montrée en clair.",
          "Plusieurs lignes : textarea, avec rows et cols.",
          "Menu : select et option. Le visiteur lit le texte. La valeur envoyée est l’attribut value, qui peut être différent.",
          "checkbox : plusieurs choix. radio : un seul choix du groupe qui partage le même name. checked=\"checked\" pré-coche.",
          "submit envoie. reset réinitialise.",
        ],
        trap: "La diapo écrit column sur textarea. L’attribut réel, celui qu’il faut retenir, est cols.",
      },
      {
        id: "fo-3",
        kicker: "Diapo 3",
        title: "Audio et vidéo",
        lines: [
          "Avant HTML5, le son et la vidéo passaient par un plugin. HTML5 ajoute audio et video.",
          "Plusieurs source : le navigateur prend le premier fichier qu’il sait lire. Sinon, il affiche le texte de repli.",
          "Audio : MP3, Wav, Ogg. Selon le cours, Internet Explorer ne lit que le MP3. Safari ne lit pas le Ogg.",
          "Vidéo : MP4, WebM, Ogg. Selon le cours, IE et Safari ne lisent que le MP4. Opera ne lit pas le MP4.",
          "controls=\"controls\" affiche lecture, pause, durée, volume.",
          "preload vaut none (rien avant la lecture), metadata (durée, taille, première image) ou auto (chargement tout de suite).",
        ],
        trap: "Safari lit le MP3 et le Wav, pas l’Ogg audio. Ne inverse pas les colonnes du tableau du cours.",
      },
      {
        id: "fo-4",
        kicker: "Diapo 4",
        title: "Valider",
        lines: [
          "Les navigateurs avalent beaucoup d’erreurs. Il faut quand même valider.",
          "L’outil du cours : validator.w3.org.",
        ],
      },
    ],
    questions: [
      {
        id: "f1",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur form.",
        options: [
          "form est le contenant du formulaire.",
          "action dit quoi faire à l’envoi.",
          "JavaScript ou PHP sert souvent à traiter ce qui est envoyé.",
          "label est l’étiquette, input collecte une donnée.",
          "La balise form seule exécute la commande sur le serveur.",
          "href remplace action sur un formulaire.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [5],
        why: "Quatre vrais. La balise ne traite rien toute seule. L’attribut du cours est action.",
      },
      {
        id: "f2",
        ask: "pieges",
        prompt: "Coche les pièges de la diapo des contrôles.",
        options: [
          "Le mot de passe utilise type=\"password\".",
          "checkbox permet plusieurs choix.",
          "submit envoie, reset réinitialise.",
          "L’attribut de colonnes du textarea s’appelle column.",
          "Des boutons radio du même name peuvent rester cochés ensemble.",
          "La value envoyée est toujours le texte visible de l’option.",
        ],
        trueIdx: [0, 1, 2],
        trapIdx: [3, 4, 5],
        why: "cols, pas column. radio = un seul du groupe. value peut différer du texte affiché (reg / Régulier).",
      },
      {
        id: "f3",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur audio et vidéo.",
        options: [
          "Avant HTML5, le son passait souvent par un plugin.",
          "Avec plusieurs source, le navigateur prend le premier format qu’il sait lire.",
          "preload accepte none, metadata ou auto.",
          "Selon le cours, Internet Explorer ne lit que le MP3 en audio.",
          "Safari lit l’audio Ogg.",
          "Selon le cours, Opera lit la vidéo MP4.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4, 5],
        why: "Quatre vrais. Safari ne lit pas l’Ogg audio. Opera, dans le cours, ne lit pas le MP4.",
      },
      {
        id: "f4",
        ask: "pieges",
        prompt: "Vice versa : coche les deux énoncés faux.",
        options: [
          "controls=\"controls\" affiche lecture, pause et volume.",
          "Si aucun format n’est lu, le texte dans la balise sert de repli.",
          "On valide une page sur validator.w3.org.",
          "preload=\"none\" charge toute la vidéo avant le clic.",
          "Selon le cours, IE et Safari ne lisent que le MP4 en vidéo.",
          "checked=\"checked\" empêche de cocher la case.",
        ],
        trueIdx: [0, 1, 2, 4],
        trapIdx: [3],
        why: "none = rien avant la lecture. auto = chargement tout de suite. checked pré-coche, il n’empêche pas.",
      },
      {
        id: "f5",
        ask: "bonnes",
        prompt: "Seulement deux énoncés sont justes. Les quatre autres sont des pièges.",
        options: [
          "rows et cols règlent un textarea.",
          "type=\"reset\" efface les champs.",
          "type=\"radio\" avec le même name autorise plusieurs réponses en même temps.",
          "column=\"20\" est l’attribut écrit correctement dans le cours.",
          "autoplay est une des trois valeurs de preload.",
          "alt est l’attribut qui envoie le formulaire.",
        ],
        trueIdx: [0, 1],
        trapIdx: [3, 4],
        why: "Deux vrais seulement. preload = none, metadata, auto. L’envoi, c’est submit et action, pas alt.",
      },
    ],
  },
  {
    id: "css",
    title: "CSS",
    blurb: "Trois niveaux, sélecteurs, 1.5em, et l’ordre LoVe HAte.",
    slides: [
      {
        id: "css-1",
        kicker: "Diapo 1",
        title: "Pourquoi CSS existe",
        lines: [
          "CSS décrit l’apparence. Il sépare le contenu de la présentation.",
          "HTML n’a pas été conçu pour le formatage. Il définit le contenu : h1, p, et le reste.",
          "Avantages : le même style sert partout, on change d’habillage en changeant de feuille, les corrections sont au même endroit.",
          "Trois niveaux. En ligne, style=\"…\" sur une seule balise : à éviter. Le W3C l’a déconseillé en XHTML 1.1.",
          "Dans le document : une balise style dans head. Externe : un fichier .css lié depuis head, réutilisable.",
        ],
        code: "<link rel=\"stylesheet\" type=\"text/css\" href=\"monstyle.css\" />",
      },
      {
        id: "css-2",
        kicker: "Diapo 2",
        title: "Sélecteurs",
        lines: [
          "Forme : sélecteur { propriété: valeur; }. Chaque déclaration finit par un point-virgule.",
          "Commentaire CSS : /* … */, pas comme en HTML.",
          "On groupe des sélecteurs : h1, h2, h3 { color: green; }.",
          "Une classe se réutilise : .warning, ou p.warning. Dans le HTML : class=\"warning\".",
          "Un id est unique : #section14. h2#section14 ne vise qu’un h2. p#section14 ne colore pas un h2.",
        ],
        trap: "p#section14 est le sélecteur incorrect du cours quand l’id est posé sur un h2.",
      },
      {
        id: "css-3",
        kicker: "Diapo 3",
        title: "Unités et polices",
        lines: [
          "Jamais d’espace entre le nombre et l’unité : 1.5em est bon, 1.5 em est illégal.",
          "Unités fixes : px, pt, in, mm, cm, pc. Unités qui suivent le texte : em (taille de police actuelle), ex (hauteur du x), %.",
          "Les mots-clés (left, small, red) ignorent les majuscules.",
          "font-style : italic, oblique, normal. font-weight : normal, bold, ou un multiple de 100. 400 = normal, 700 = gras.",
          "Le raccourci font suit cet ordre : style, graisse, taille, famille. Exemple : font: italic bold 14pt Arial, serif.",
          "Familles génériques : serif, sans-serif, monospace.",
        ],
        trap: "Une diapo écrit font-weight: border. C’est une faute de frappe. La valeur est bold.",
      },
      {
        id: "css-4",
        kicker: "Diapo 4",
        title: "L’ordre des liens",
        lines: [
          "a:link — pas encore visité.",
          "a:visited — déjà visité.",
          "a:hover — le pointeur est dessus.",
          "a:active — le moment du clic.",
          "L’ordre est obligatoire. hover après link et visited. active après hover.",
          "Mémo : LoVe HAte. Pour enlever le soulignement : text-decoration: none.",
        ],
        trap: "Si active est écrit avant hover, ou hover avant link, la règle du cours est ratée.",
      },
    ],
    questions: [
      {
        id: "c1",
        ask: "bonnes",
        prompt: "Coche tout ce qui est vrai sur CSS.",
        options: [
          "CSS sépare le contenu de la présentation.",
          "Le style en ligne est à éviter.",
          "Une feuille externe se lie avec link dans head.",
          "La même feuille peut servir à plusieurs pages.",
          "Le commentaire CSS s’écrit <!-- … -->.",
          "HTML a été conçu d’abord pour le formatage visuel fin.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4],
        why: "Quatre vrais. Le commentaire CSS est /* */. HTML décrit le contenu, pas le décor.",
      },
      {
        id: "c2",
        ask: "pieges",
        prompt: "Coche les trois pièges.",
        options: [
          ".warning est une classe réutilisable.",
          "Un id est unique dans la page.",
          "On peut écrire h1, h2, h3 { color: green; }.",
          "p#section14 colore un h2 qui porte cet id.",
          "1.5 em, avec une espace, est une longueur légale.",
          "font-weight: border est la bonne valeur du cours.",
        ],
        trueIdx: [0, 1, 2],
        trapIdx: [3, 4, 5],
        why: "p#id ne touche pas un h2. Pas d’espace dans 1.5em. border est la coquille : on écrit bold.",
      },
      {
        id: "c3",
        ask: "bonnes",
        prompt: "Coche les quatre valeurs et ordres justes.",
        options: [
          "1.5em est une longueur légale.",
          "font-weight: bold est correct.",
          "400 veut dire normal, 700 veut dire gras.",
          "Le raccourci font suit : style, graisse, taille, famille.",
          "font-weight: border est la valeur enseignée.",
          "font: 14pt italic Arial respecte l’ordre du cours.",
        ],
        trueIdx: [0, 1, 2, 3],
        trapIdx: [4, 5],
        why: "Quatre vrais. Le style vient avant la taille. italic bold 14pt, pas 14pt italic.",
      },
      {
        id: "c4",
        ask: "pieges",
        prompt: "Quatre énoncés sont faux. Coche-les.",
        options: [
          "L’ordre exigé est link, visited, hover, active.",
          "Le mémo du cours est LoVe HAte.",
          "active vient avant hover.",
          "hover vient avant link.",
          "a:link désigne un lien déjà visité.",
          "Pour enlever le soulignement : text-decoration: underline.",
        ],
        trueIdx: [0, 1],
        trapIdx: [2, 3],
        why: "link puis visited puis hover puis active. a:link = pas encore visité. Pour enlever : none, pas underline.",
      },
      {
        id: "c5",
        ask: "bonnes",
        prompt: "Vice versa du QCM plein : seulement deux bonnes réponses.",
        options: [
          "em suit la taille de police actuelle.",
          "Les mots-clés comme red ignorent les majuscules.",
          "ex est une unité fixe, comme cm.",
          "serif n’est pas une famille générique.",
          "a:visited se place après a:active.",
          "Le W3C recommande le style en ligne depuis XHTML 1.1.",
        ],
        trueIdx: [0, 1],
        trapIdx: [4, 5],
        why: "Deux vrais. ex et % suivent le texte. serif est générique. Le style en ligne est déconseillé. visited est avant active.",
      },
    ],
  },
];

export const CHAPTERS: Chapter[] = RAW.map((chapter) => ({
  ...chapter,
  questions: [...chapter.questions, ...PLUS[chapter.id].qcm],
  vf: PLUS[chapter.id].vf,
}));

if (import.meta.env.DEV) {
  for (const chapter of CHAPTERS) {
    if (chapter.questions.length !== 15 || chapter.vf.length !== 10) {
      throw new Error(`Chapitre incomplet : ${chapter.id}`);
    }
    for (const q of chapter.questions) {
      const n = new Set(q.trueIdx).size;
      const bad =
        q.options.length !== 6 ||
        n !== q.trueIdx.length ||
        n < 2 ||
        n > 4 ||
        q.trueIdx.some((i) => i < 0 || i > 5);
      if (bad) throw new Error(`QCM mal construit : ${q.id}`);
    }
  }
}
