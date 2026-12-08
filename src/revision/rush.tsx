import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Volume2 } from "lucide-react";
import {
  CHAPTERS,
  LETTERS,
  samePick,
  targets,
  type Chapter,
  type MultiQ,
  type Slide,
} from "@/revision/chapters";
import { useStudy } from "@/revision/store";

const BLOCK = 10 * 60;

type Step = { kind: "slide"; slide: Slide } | { kind: "q"; q: MultiQ };

const primaryBtn =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pine px-4 py-3 text-lg font-bold text-on-pine disabled:opacity-50";
const ghostBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-3 text-lg font-bold text-ink disabled:opacity-50";

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function msUntilExam(now = new Date()): number {
  const bag: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now)) {
    bag[part.type] = part.value;
  }
  const passed = (Number(bag.hour) * 3600 + Number(bag.minute) * 60 + Number(bag.second)) * 1000;
  return Math.max(0, 19 * 3600 * 1000 - passed);
}

export function formatLeft(ms: number): string {
  const total = Math.ceil(ms / 60000);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours <= 0) return `${minutes} min`;
  return `${hours} h ${String(minutes).padStart(2, "0")}`;
}

export function nextChapterTitle(known: Record<string, boolean>): string {
  const open = CHAPTERS.find((chapter) => chapter.questions.some((q) => known[`multi:${q.id}`] !== true));
  return open ? open.title : "Revoir un piège";
}

export function ExamClock() {
  const [ms, setMs] = useState(() => msUntilExam());
  useEffect(() => {
    const id = window.setInterval(() => setMs(msUntilExam()), 30000);
    return () => window.clearInterval(id);
  }, []);
  if (ms === 0) {
    return <p className="text-lg font-bold text-ink">19 h. Une respiration, puis tu y vas.</p>;
  }
  return <p className="text-lg font-bold tabular-nums text-ink">Examen à 19 h · il reste {formatLeft(ms)}</p>;
}

function burstFor(known: Record<string, boolean>): { chapter: Chapter; steps: Step[]; review: boolean } {
  const open = CHAPTERS.find((chapter) => chapter.questions.some((q) => known[`multi:${q.id}`] !== true));
  const chapter = open ?? CHAPTERS[0]!;
  const slide = chapter.slides.find((item) => item.trap) ?? chapter.slides[0]!;
  const fresh = chapter.questions.filter((q) => known[`multi:${q.id}`] !== true);
  const questions = (fresh.length > 0 ? fresh : chapter.questions).slice(0, 2);
  return {
    chapter,
    review: !open,
    steps: [{ kind: "slide", slide }, ...questions.map((q) => ({ kind: "q" as const, q }))],
  };
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export function Rush({ onHome }: { onHome: () => void }) {
  const known = useStudy((s) => s.known);
  const mark = useStudy((s) => s.mark);
  const [burst, setBurst] = useState(() => burstFor(useStudy.getState().known));
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(BLOCK);
  const [phase, setPhase] = useState<"work" | "done">("work");
  const [endedBy, setEndedBy] = useState<"time" | "steps">("steps");
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (phase !== "work") return;
    const id = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setEndedBy("time");
          setPhase("done");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, burst.chapter.id]);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function finishSteps() {
    window.speechSynthesis?.cancel();
    setEndedBy("steps");
    setPhase("done");
  }

  function again() {
    window.speechSynthesis?.cancel();
    setBurst(burstFor(useStudy.getState().known));
    setAt(0);
    setLeft(BLOCK);
    setPicked([]);
    setLocked(false);
    setEndedBy("steps");
    setPhase("work");
  }

  const step = burst.steps[at];
  const minutes = String(Math.floor(left / 60));
  const seconds = String(left % 60).padStart(2, "0");
  const following = CHAPTERS.find(
    (chapter) => chapter.id !== burst.chapter.id && chapter.questions.some((q) => known[`multi:${q.id}`] !== true),
  );

  if (phase === "done" || !step) {
    return (
      <div className="space-y-6">
        <button type="button" onClick={onHome} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Accueil
        </button>
        <header className="space-y-3">
          <p className="text-sm font-bold text-pine">{burst.chapter.title}</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">
            {endedBy === "time" ? "Stop. Le bloc est fini." : "Bloc clos."}
          </h1>
          <p className="text-lg leading-relaxed">
            {endedBy === "time"
              ? "Même si tu n’as pas fini. Lève-toi, bois de l’eau, deux minutes."
              : "Une diapo, deux questions. C’est assez pour ce tour."}
          </p>
          <p className="text-lg font-bold">
            {following ? `Prochain bloc : ${following.title}.` : "Les quatre chapitres ont au moins été touchés. Tu peux rejouer un piège."}
          </p>
        </header>
        <button type="button" className={primaryBtn} onClick={again}>
          Encore 10 minutes
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-40">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onHome} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Stopper
        </button>
        <p className="text-sm font-bold text-pine">{burst.chapter.title}</p>
      </div>
      <div className="rounded-3xl border border-line bg-sheet px-5 py-4 md:px-8">
        <p className="text-sm font-bold text-muted">Ce bloc seulement, pas l’examen</p>
        <p className="font-display text-4xl tabular-nums md:text-5xl">
          {minutes}:{seconds}
        </p>
        <div className="mt-3 h-2 w-full rounded-full bg-line" role="progressbar" aria-valuenow={left} aria-valuemin={0} aria-valuemax={BLOCK}>
          <div className="h-full rounded-full bg-pine" style={{ width: `${(left / BLOCK) * 100}%` }} />
        </div>
        {burst.review && <p className="mt-3 text-base font-bold text-pine">Révision : tu as déjà vu ce chapitre.</p>}
      </div>

      {step.kind === "slide" ? (
        <SlideStep
          slide={step.slide}
          onNext={() => {
            window.speechSynthesis?.cancel();
            setAt((value) => value + 1);
          }}
        />
      ) : (
        <QuestionStep
          q={step.q}
          picked={picked}
          locked={locked}
          onToggle={(index) => {
            if (locked) return;
            setPicked((list) => {
              if (list.includes(index)) return list.filter((n) => n !== index);
              if (list.length >= 4) return list;
              return [...list, index];
            });
          }}
          onCheck={() => {
            const ok = samePick(picked, targets(step.q));
            setLocked(true);
            mark(`multi:${step.q.id}`, ok);
          }}
          onNext={() => {
            setPicked([]);
            setLocked(false);
            if (at + 1 >= burst.steps.length) finishSteps();
            else setAt((value) => value + 1);
          }}
          last={at + 1 >= burst.steps.length}
        />
      )}
    </div>
  );
}

function SlideStep({ slide, onNext }: { slide: Slide; onNext: () => void }) {
  return (
    <div className="space-y-5">
      <article className="space-y-4 rounded-3xl border border-line bg-sheet px-5 py-6 md:px-12 md:py-10">
        <p className="text-sm font-bold tracking-wide text-pine">{slide.kicker}</p>
        <h1 className="font-display text-3xl leading-tight md:text-5xl">{slide.title}</h1>
        <div className="space-y-4 text-lg leading-relaxed md:text-xl">
          {slide.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {slide.trap && (
          <aside className="rounded-2xl border border-clay bg-clay-soft px-4 py-4 text-clay">
            <p className="text-sm font-bold">Le piège à retenir</p>
            <p className="mt-2 text-lg leading-relaxed">{slide.trap}</p>
          </aside>
        )}
      </article>
      <button
        type="button"
        className={ghostBtn}
        onClick={() => speak(`${slide.title}. ${slide.lines.join(" ")} ${slide.trap ?? ""}`)}
      >
        <Volume2 className="size-5" aria-hidden />
        Écouter
      </button>
      <button type="button" className={primaryBtn} onClick={onNext}>
        J’ai lu. Deux questions.
        <ArrowRight className="ml-auto size-5" aria-hidden />
      </button>
    </div>
  );
}

function QuestionStep({
  q,
  picked,
  locked,
  onToggle,
  onCheck,
  onNext,
  last,
}: {
  q: MultiQ;
  picked: number[];
  locked: boolean;
  onToggle: (index: number) => void;
  onCheck: () => void;
  onNext: () => void;
  last: boolean;
}) {
  const expected = targets(q);
  const ok = locked && samePick(picked, expected);
  return (
    <div className="space-y-4">
      <p className="text-sm font-bold text-ink">
        {q.ask === "bonnes" ? "Coche les bonnes réponses. Jusqu’à 4." : "Coche les pièges, les phrases fausses. Jusqu’à 4."}
      </p>
      <h1 className="font-display text-2xl leading-tight md:text-4xl">{q.prompt}</h1>
      <div className="flex flex-col gap-3">
        {q.options.map((choice, index) => {
          const on = picked.includes(index);
          const isTarget = expected.includes(index);
          const state = !locked ? (on ? "on" : "idle") : isTarget ? "good" : on ? "bad" : "dim";
          return (
            <button
              key={choice}
              type="button"
              disabled={locked}
              onClick={() => onToggle(index)}
              className={cx(
                "flex min-h-14 items-start gap-3 rounded-2xl border px-4 py-3 text-left text-lg font-bold leading-snug",
                state === "idle" && "border-line bg-sheet text-ink",
                state === "on" && "border-pine bg-pine-soft text-ink",
                state === "good" && "border-pine bg-pine-soft text-pine",
                state === "bad" && "border-clay bg-clay-soft text-clay",
                state === "dim" && "border-line bg-sheet text-muted",
              )}
            >
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-current text-sm">
                {LETTERS[index]}
              </span>
              <span>{choice}</span>
            </button>
          );
        })}
      </div>
      {locked && (
        <div role="status" className={cx("rounded-2xl border px-4 py-3", ok ? "border-pine bg-pine-soft" : "border-clay bg-clay-soft")}>
          <p className="font-bold">{ok ? "Juste." : `Pas tout à fait. Lettres : ${expected.map((n) => LETTERS[n]).join(", ")}.`}</p>
          <p className="mt-1 text-base leading-relaxed">{q.why}</p>
        </div>
      )}
      {!locked ? (
        <button type="button" className={primaryBtn} disabled={picked.length === 0} onClick={onCheck}>
          Valider
        </button>
      ) : (
        <button type="button" className={primaryBtn} onClick={onNext}>
          {last ? "Fermer le bloc" : "Question suivante"}
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
