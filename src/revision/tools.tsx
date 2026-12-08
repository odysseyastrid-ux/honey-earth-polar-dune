import { useState } from "react";
import { ArrowLeft, ArrowRight, Volume2 } from "lucide-react";

const primaryBtn =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pine px-4 py-3 text-lg font-bold text-on-pine disabled:opacity-50";
const ghostBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-3 text-lg font-bold text-ink disabled:opacity-50";

const HOOKS = [
  {
    name: "Découper en 4",
    say: "Web. HTML. Formulaires. CSS. Quatre tiroirs, pas vingt pages.",
    line: "Tu ne retiens pas le cours. Tu retiens quatre tiroirs. Si la question parle de lien, c’est CSS. Si elle parle de balise, c’est HTML.",
  },
  {
    name: "Le piège en une image",
    say: "Web n’est pas Internet. LoVe HAte. Colspan, ce sont les colonnes.",
    line: "Web et Internet : deux portes différentes. Les liens : link, visited, hover, active. Colspan élargit une case sur plusieurs colonnes.",
  },
  {
    name: "Dire, puis fermer",
    say: "Je le dis à voix haute, je ferme les yeux, je le redis sans regarder.",
    line: "Lis le piège une fois. Ferme les yeux. Redis-le. Si un mot manque, rouvre une seule fois. C’est plus fort que relire dix fois.",
  },
  {
    name: "Se tester tout de suite",
    say: "Une question maintenant vaut mieux qu’une relecture.",
    line: "Après deux phrases, tu réponds. Le cerveau retient ce qu’il a cherché, pas ce qu’il a vu défiler.",
  },
] as const;

const ROOM = [
  "Lis toute la question avant de regarder A, B, C, D, E, F.",
  "Cherche le mot piège : pas, seulement, toujours, jamais, Web égal Internet.",
  "Coche au plus 4 cases. Si on te demande les phrases fausses, tu coches les pièges, pas les vraies.",
  "Bloqué une minute : tu passes. Tu reviens à la fin.",
  "Une question à la fois. La suivante n’existe pas tant que celle-ci n’est pas cochée.",
] as const;

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function Back({ onHome, label }: { onHome: () => void; label: string }) {
  return (
    <button type="button" onClick={onHome} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
      <ArrowLeft className="size-4" aria-hidden />
      {label}
    </button>
  );
}

export function Memo({ onHome, onRush }: { onHome: () => void; onRush: () => void }) {
  const [at, setAt] = useState(0);
  const hook = HOOKS[at]!;
  const last = at === HOOKS.length - 1;
  return (
    <div className="space-y-6">
      <Back onHome={onHome} label="Accueil" />
      <p className="text-sm font-bold tabular-nums text-pine">
        Mémo {at + 1} / {HOOKS.length}
      </p>
      <article className="space-y-4 rounded-3xl border border-line bg-sheet px-5 py-6 md:px-12 md:py-10">
        <h1 className="font-display text-3xl leading-tight md:text-5xl">{hook.name}</h1>
        <p className="text-lg leading-relaxed md:text-xl">{hook.line}</p>
      </article>
      <button type="button" className={ghostBtn} onClick={() => speak(`${hook.name}. ${hook.say}`)}>
        <Volume2 className="size-5" aria-hidden />
        Écouter
      </button>
      {last ? (
        <button type="button" className={primaryBtn} onClick={onRush}>
          Je teste ça, 10 minutes
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      ) : (
        <button type="button" className={primaryBtn} onClick={() => setAt((n) => n + 1)}>
          Suivant
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}

const BREATH = ["Inspire par le nez.", "Une deuxième petite inspiration.", "Souffle longtemps par la bouche."] as const;

export function Calm({ onHome, onRush }: { onHome: () => void; onRush: () => void }) {
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(0);
  const done = round >= 4;
  function next() {
    if (step < 2) {
      setStep((n) => n + 1);
      return;
    }
    setStep(0);
    setRound((n) => n + 1);
  }
  return (
    <div className="space-y-6">
      <Back onHome={onHome} label="Accueil" />
      <article className="space-y-4 rounded-3xl border border-line bg-sheet px-5 py-8 md:px-12 md:py-12">
        <p className="text-sm font-bold text-pine">{done ? "C’est assez" : `Tour ${round + 1} / 4`}</p>
        <h1 className="font-display text-3xl leading-tight md:text-5xl">
          {done ? "Le stress dit que ça compte. Il ne choisit pas tes réponses." : BREATH[step]}
        </h1>
        {!done && <p className="text-lg leading-relaxed text-muted">Un seul geste. Pas besoin d’y croire.</p>}
      </article>
      {done ? (
        <button type="button" className={primaryBtn} onClick={onRush}>
          Retour au bloc de 10 minutes
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      ) : (
        <button type="button" className={primaryBtn} onClick={next}>
          C’est fait
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}

export function Room({ onHome }: { onHome: () => void }) {
  const [at, setAt] = useState(0);
  const last = at === ROOM.length - 1;
  return (
    <div className="space-y-6">
      <Back onHome={onHome} label="Accueil" />
      <p className="text-sm font-bold tabular-nums text-pine">
        Dans la salle · {at + 1} / {ROOM.length}
      </p>
      <article className="rounded-3xl border border-line bg-sheet px-5 py-8 md:px-12 md:py-12">
        <h1 className="font-display text-3xl leading-tight md:text-5xl">{ROOM[at]}</h1>
      </article>
      <button type="button" className={ghostBtn} onClick={() => speak(ROOM[at]!)}>
        <Volume2 className="size-5" aria-hidden />
        Écouter
      </button>
      {last ? (
        <button type="button" className={primaryBtn} onClick={onHome}>
          J’ai le plan
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      ) : (
        <button type="button" className={primaryBtn} onClick={() => setAt((n) => n + 1)}>
          Suivant
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
