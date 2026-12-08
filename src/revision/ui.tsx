import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check as CheckIcon,
  Layers,
  Lock,
  RotateCcw,
  Volume2,
  X,
} from "lucide-react";
import {
  CHAPTERS,
  LETTERS,
  samePick,
  targets,
  type Chapter,
  type MultiQ,
} from "@/revision/chapters";
import {
  CARDS,
  LESSONS,
  SHEET,
  TOPICS,
  buildSprint,
  lessonsFor,
  quizKey,
  type Check,
  type Lesson,
  type QuizQ,
  type TopicId,
} from "@/revision/content";
import { useStudy } from "@/revision/store";
import { ExamClock, nextChapterTitle, Rush } from "@/revision/rush";
import { Calm, Memo, ProfSheets, Room } from "@/revision/tools";

type View = "home" | "learn" | "cards" | "quiz" | "sheet" | "exam" | "rush" | "memo" | "calm" | "room" | "prof";

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function StudyApp() {
  const [view, setView] = useState<View>("home");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [quiz, setQuiz] = useState<QuizQ[] | null>(null);

  useEffect(() => {
    void useStudy.persist.rehydrate();
  }, []);

  function goHome() {
    setView("home");
    setQuiz(null);
  }

  function openLearn(next: TopicId | "all") {
    setTopic(next);
    setView("learn");
  }

  function startSprint() {
    setQuiz(buildSprint(useStudy.getState().known));
    setView("quiz");
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <div className="screen mx-auto w-full max-w-xl md:max-w-3xl">
        {view === "home" && (
          <Home
            onLearn={openLearn}
            onSprint={startSprint}
            onCards={() => setView("cards")}
            onSheet={() => setView("sheet")}
            onExam={() => setView("exam")}
            onRush={() => setView("rush")}
            onMemo={() => setView("memo")}
            onCalm={() => setView("calm")}
            onRoom={() => setView("room")}
            onProf={() => setView("prof")}
          />
        )}
        {view === "prof" && <ProfSheets onHome={goHome} />}
        {view === "rush" && <Rush onHome={goHome} />}
        {view === "memo" && <Memo onHome={goHome} onRush={() => setView("rush")} />}
        {view === "calm" && <Calm onHome={goHome} onRush={() => setView("rush")} />}
        {view === "room" && <Room onHome={goHome} />}
        {view === "learn" && <Learn key={topic} topic={topic} onHome={goHome} />}
        {view === "cards" && <Cards onHome={goHome} />}
        {view === "quiz" && quiz && (
          <Quiz key={quiz.map((q) => q.id).join("|")} questions={quiz} onHome={goHome} onAgain={startSprint} />
        )}
        {view === "sheet" && <Sheet onHome={goHome} />}
        {view === "exam" && <Exam onHome={goHome} />}
      </div>
    </div>
  );
}

function Home({
  onLearn,
  onSprint,
  onCards,
  onSheet,
  onExam,
  onRush,
  onMemo,
  onCalm,
  onRoom,
  onProf,
}: {
  onLearn: (topic: TopicId | "all") => void;
  onSprint: () => void;
  onCards: () => void;
  onSheet: () => void;
  onExam: () => void;
  onRush: () => void;
  onMemo: () => void;
  onCalm: () => void;
  onRoom: () => void;
  onProf: () => void;
}) {
  const known = useStudy((s) => s.known);
  const reset = useStudy((s) => s.reset);
  const [armReset, setArmReset] = useState(false);
  const mastered = LESSONS.filter((l) => known[l.id] === true).length;

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-l-4 border-pine pl-4">
        <p className="text-sm font-bold tracking-wide text-pine">INF4123 · livre fermé · 8 décembre</p>
        <h1 className="font-display text-3xl leading-tight text-ink md:text-5xl">Avant 19 h, un bloc à la fois.</h1>
        <ExamClock />
        <p className="text-lg leading-relaxed text-muted">
          10 minutes : une diapo, deux questions, puis tu t’arrêtes. Les 100 questions sont dans Diapos : 15 QCM et 10 vrai ou faux par chapitre.
        </p>
      </header>

      <section className="space-y-4 rounded-3xl border border-line bg-sheet px-5 py-5 md:px-8">
        <p className="text-lg font-bold text-pine">Prochain bloc : {nextChapterTitle(known)}</p>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {CHAPTERS.map((chapter) => {
            const done = chapter.questions.every((q) => known[`multi:${q.id}`] === true);
            return (
              <li
                key={chapter.id}
                className={cx(
                  "rounded-2xl border px-3 py-3 text-sm font-bold",
                  done ? "border-pine bg-pine-soft text-pine" : "border-line bg-paper text-ink",
                )}
              >
                {done ? "Fait" : "25 questions"}
                <span className="mt-1 block text-base leading-snug">{chapter.title}</span>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={onRush} className={primaryBtn}>
          10 minutes maintenant
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
        <button type="button" onClick={onProf} className={primaryBtn}>
          Fiche du prof : WWW
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
        <button type="button" onClick={onExam} className={ghostBtn}>
          4 chapitres, 25 questions
        </button>
        <div className="grid gap-3 md:grid-cols-3">
          <button type="button" onClick={onMemo} className={ghostBtn}>
            1. Mémo rapide
          </button>
          <button type="button" onClick={onCalm} className={ghostBtn}>
            2. Calmer le stress
          </button>
          <button type="button" onClick={onRoom} className={ghostBtn}>
            3. Dans la salle
          </button>
        </div>
      </section>

      <details className="rounded-2xl border border-line bg-sheet px-4 py-4">
        <summary className="cursor-pointer text-lg font-bold">Tout le reste</summary>
        <div className="mt-4 space-y-3">
          <p className="text-sm font-bold tabular-nums text-ink">
            {mastered} / {LESSONS.length} écrans acquis
          </p>
          <button type="button" onClick={onExam} className={primaryBtn}>
            <BookOpen className="size-5" aria-hidden />
            Diapos, puis QCM A à F
            <ArrowRight className="ml-auto size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => onLearn("all")} className={ghostBtn}>
            Parcours guidé
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={onSprint} className={ghostBtn}>
              Sprint de 8
            </button>
            <button type="button" onClick={onSheet} className={ghostBtn}>
              Fiche éclair
            </button>
          </div>
          <button type="button" onClick={onCards} className={cx(ghostBtn, "w-full")}>
            <Layers className="size-5" aria-hidden />
            Cartes mémoire
          </button>
          <ul className="space-y-3">
            {TOPICS.map((item) => {
              const total = LESSONS.filter((l) => l.topic === item.id).length;
              const done = LESSONS.filter((l) => l.topic === item.id && known[l.id] === true).length;
              return (
                <li key={item.id}>
                  <button type="button" onClick={() => onLearn(item.id)} className={rowBtn}>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-bold">{item.label}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted">{item.hint}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold tabular-nums">
                      {done}/{total}
                    </span>
                    <ArrowRight className="size-5 shrink-0" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </details>

      <aside className="rounded-2xl border border-line bg-sheet px-4 py-4 text-sm leading-relaxed text-muted">
        Tes PDF couvrent le Web, HTML et CSS. Excel et PowerPoint sont au plan de cours, mais pas dans ces fichiers : garde tes notes de classe pour ces deux-là.
      </aside>

      <button
        type="button"
        onClick={() => {
          if (!armReset) {
            setArmReset(true);
            return;
          }
          reset();
          setArmReset(false);
        }}
        className="text-sm font-bold text-muted underline decoration-line underline-offset-4"
      >
        {armReset ? "Confirmer : effacer ma progression" : "Effacer ma progression"}
      </button>
    </div>
  );
}

function Learn({ topic, onHome }: { topic: TopicId | "all"; onHome: () => void }) {
  const known = useStudy((s) => s.known);
  const mark = useStudy((s) => s.mark);
  const base = lessonsFor(topic);
  const [limit, setLimit] = useState<string[] | null>(null);
  const [index, setIndex] = useState(() => {
    const gap = base.findIndex((lesson) => known[lesson.id] !== true);
    return gap === -1 ? 0 : gap;
  });
  const [picked, setPicked] = useState<number | null>(null);
  const [ordered, setOrdered] = useState<boolean | null>(null);
  const followRef = useRef<HTMLDivElement>(null);

  const deck = limit
    ? limit
        .map((id) => base.find((lesson) => lesson.id === id))
        .filter((lesson): lesson is Lesson => Boolean(lesson))
    : base;
  const lesson = deck[index];
  const answered = lesson ? (lesson.check.kind === "choice" ? picked !== null : ordered !== null) : false;

  useEffect(() => {
    if (!answered) return;
    followRef.current?.scrollIntoView({ block: "nearest" });
  }, [answered, index]);

  if (!lesson) {
    const missed = base.filter((item) => known[item.id] === false).length;
    return (
      <div className="space-y-6">
        <Back onHome={onHome} />
        <h1 className="font-display text-3xl leading-tight sm:text-4xl">Bloc terminé.</h1>
        <p className="text-lg text-muted">
          {missed === 0
            ? "Rien à revoir ici. Enchaîne avec un sprint pour mélanger les questions."
            : `${missed} écran${missed > 1 ? "s" : ""} à revoir dans ce bloc.`}
        </p>
        <div className="space-y-3">
          {missed > 0 && (
            <button
              type="button"
              className={primaryBtn}
              onClick={() => {
                setLimit(base.filter((item) => useStudy.getState().known[item.id] === false).map((item) => item.id));
                setIndex(0);
                setPicked(null);
                setOrdered(null);
              }}
            >
              Revoir les ratés
            </button>
          )}
          <button type="button" className={ghostBtn} onClick={onHome}>
            Diapos à l’accueil
          </button>
        </div>
      </div>
    );
  }

  const label = topic === "all" ? "Parcours" : (TOPICS.find((item) => item.id === topic)?.label ?? "Cours");

  function advance() {
    setIndex((value) => value + 1);
    setPicked(null);
    setOrdered(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Back onHome={onHome} />
        <p className="text-sm font-bold tabular-nums text-muted">
          {index + 1} / {deck.length}
        </p>
      </div>
      <p className="text-sm font-bold text-pine">{label}</p>
      <h1 className="font-display text-3xl leading-tight sm:text-4xl">{lesson.title}</h1>
      <div className="space-y-3 text-lg leading-relaxed">
        {lesson.points.map((point) => (
          <p key={point}>{point}</p>
        ))}
      </div>
      {lesson.code && <CodeBlock code={lesson.code} />}
      {lesson.reveal && <Reveal code={lesson.reveal.code} out={lesson.reveal.out} />}
      {lesson.lab === "form" && <FormLab />}
      {lesson.lab === "selector" && <SelectorLab />}
      {lesson.trap && (
        <aside className="rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-clay">
          <p className="text-sm font-bold">Piège de diapo</p>
          <p className="mt-1 text-base leading-relaxed">{lesson.trap}</p>
        </aside>
      )}
      <section className="space-y-4 border-t border-line pt-6">
        <h2 className="font-display text-2xl">{lesson.check.prompt}</h2>
        {lesson.check.kind === "choice" ? (
          <Choices
            check={lesson.check}
            picked={picked}
            onPick={(choice) => {
              if (picked !== null) return;
              setPicked(choice);
              mark(lesson.id, choice === lesson.check.answer);
            }}
          />
        ) : (
          <OrderPrompt
            key={lesson.id}
            check={lesson.check}
            onSolve={(ok) => {
              setOrdered(ok);
              mark(lesson.id, ok);
            }}
          />
        )}
        {answered && lesson.check.kind === "choice" && (
          <Feedback ok={picked === lesson.check.answer} why={lesson.check.why} />
        )}
        {answered && (
          <div ref={followRef}>
            <button type="button" className={primaryBtn} onClick={advance}>
              Continuer
              <ArrowRight className="ml-auto size-5" aria-hidden />
            </button>
          </div>
        )}
        {!answered && <p className="text-sm text-muted">Choisis une réponse. Le bouton Continuer apparaît ensuite.</p>}
      </section>
    </div>
  );
}

function Cards({ onHome }: { onHome: () => void }) {
  const mark = useStudy((s) => s.mark);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [round, setRound] = useState(0);
  const card = CARDS[index];
  if (!card) return null;

  function grade(ok: boolean) {
    mark(`card:${card.id}`, ok);
    setFlipped(false);
    setIndex((value) => (value + 1) % CARDS.length);
    if (index === CARDS.length - 1) setRound((value) => value + 1);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Back onHome={onHome} />
        <p className="text-sm font-bold tabular-nums text-muted">
          {index + 1} / {CARDS.length}
          {round > 0 ? ` · tour ${round + 1}` : ""}
        </p>
      </div>
      <h1 className="font-display text-3xl leading-tight sm:text-4xl">Cartes</h1>
      {!flipped ? (
        <button type="button" onClick={() => setFlipped(true)} className={faceBtn}>
          <span className="text-sm font-bold text-pine">Question</span>
          <span className="font-display text-3xl leading-tight">{card.q}</span>
          <span className="text-sm font-bold text-muted">Toucher pour la réponse</span>
        </button>
      ) : (
        <div className="space-y-4 rounded-2xl border border-pine bg-pine-soft px-5 py-6">
          <p className="text-sm font-bold text-pine">Réponse</p>
          <p className="font-display text-3xl leading-tight text-ink">{card.a}</p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button type="button" className={clayBtn} onClick={() => grade(false)}>
              <X className="size-5" aria-hidden />
              À revoir
            </button>
            <button type="button" className={primaryBtn} onClick={() => grade(true)}>
              <CheckIcon className="size-5" aria-hidden />
              Je sais
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Quiz({
  questions,
  onHome,
  onAgain,
}: {
  questions: QuizQ[];
  onHome: () => void;
  onAgain: () => void;
}) {
  const mark = useStudy((s) => s.mark);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState<Array<{ q: QuizQ; picked: number }>>([]);
  const followRef = useRef<HTMLDivElement>(null);
  const current = questions[at];

  useEffect(() => {
    if (picked === null) return;
    followRef.current?.scrollIntoView({ block: "nearest" });
  }, [picked, at]);

  if (!current) {
    return (
      <div className="space-y-6">
        <Back onHome={onHome} />
        <h1 className="font-display text-3xl leading-tight sm:text-4xl tabular-nums">
          {score} / {questions.length}
        </h1>
        <p className="text-lg text-muted">
          {score === questions.length ? "Rien à reprendre. Refais un sprint ou ouvre la fiche." : "Les ratées sont en bas, avec la correction."}
        </p>
        {misses.length > 0 && (
          <ul className="space-y-3">
            {misses.map((item) => (
              <li key={item.q.id} className="rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-clay">
                <p className="font-bold">{item.q.prompt}</p>
                <p className="mt-2 text-sm">Ton choix : {item.q.choices[item.picked]}</p>
                <p className="mt-1 text-sm">Réponse : {item.q.choices[item.q.answer]}</p>
                <p className="mt-2 text-base leading-relaxed text-ink">{item.q.why}</p>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className={primaryBtn} onClick={onAgain}>
          <RotateCcw className="size-5" aria-hidden />
          Nouveau sprint
        </button>
        <button type="button" className={ghostBtn} onClick={onHome}>
          Accueil
        </button>
      </div>
    );
  }

  const ok = picked === current.answer;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Back onHome={onHome} />
        <p className="text-sm font-bold tabular-nums text-muted">
          {at + 1} / {questions.length}
        </p>
      </div>
      <p className="text-sm font-bold text-pine">Sprint</p>
      <h1 className="font-display text-2xl leading-tight sm:text-3xl">{current.prompt}</h1>
      <Choices
        check={{ kind: "choice", prompt: current.prompt, choices: current.choices, answer: current.answer, why: current.why }}
        picked={picked}
        onPick={(choice) => {
          if (picked !== null) return;
          setPicked(choice);
          const correct = choice === current.answer;
          mark(quizKey(current.id), correct);
          if (correct) setScore((value) => value + 1);
          else setMisses((list) => [...list, { q: current, picked: choice }]);
        }}
      />
      {picked !== null && <Feedback ok={ok} why={current.why} />}
      {picked !== null && (
        <div ref={followRef}>
          <button
            type="button"
            className={primaryBtn}
            onClick={() => {
              setAt((value) => value + 1);
              setPicked(null);
            }}
          >
            {at + 1 === questions.length ? "Voir le score" : "Question suivante"}
            <ArrowRight className="ml-auto size-5" aria-hidden />
          </button>
        </div>
      )}
      {picked === null && <p className="text-sm text-muted">Une réponse, puis la correction s’affiche.</p>}
    </div>
  );
}

function Sheet({ onHome }: { onHome: () => void }) {
  return (
    <div className="space-y-8">
      <Back onHome={onHome} />
      <header className="space-y-2">
        <p className="text-sm font-bold text-pine">Cinq minutes</p>
        <h1 className="font-display text-3xl leading-tight sm:text-4xl">Fiche éclair</h1>
      </header>
      {SHEET.map((block) => (
        <section key={block.title} className="space-y-3">
          <h2 className="font-display text-2xl">{block.title}</h2>
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-sheet">
            {block.rows.map(([term, def]) => (
              <div key={term} className="grid gap-1 px-4 py-3 sm:grid-cols-[8rem_1fr] sm:gap-3">
                <dt className="text-sm font-bold text-pine">{term}</dt>
                <dd className="text-base leading-relaxed">{def}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

function Exam({ onHome }: { onHome: () => void }) {
  const read = useStudy((s) => s.read);
  const [chapterId, setChapterId] = useState<TopicId | null>(null);
  const [phase, setPhase] = useState<"slides" | "pick" | "qcm" | "vf">("slides");
  const chapter = CHAPTERS.find((item) => item.id === chapterId) ?? null;

  if (!chapter) {
    return (
      <div className="space-y-6">
        <Back onHome={onHome} />
        <header className="space-y-2">
          <p className="text-sm font-bold text-pine">4 chapitres · 25 questions chacun</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">Lis la diapo. Puis tu réponds.</h1>
          <p className="text-lg leading-relaxed text-muted">
            15 QCM, lettres A à F. Ensuite 10 vrai ou faux. Une explication courte à chaque fois.
          </p>
        </header>
        <ul className="space-y-3">
          {CHAPTERS.map((item) => {
            const unlocked = read?.[item.id] === true;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setChapterId(item.id);
                    setPhase("slides");
                  }}
                  className={rowBtn}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-bold">{item.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">
                      {item.slides.length} diapos · 15 QCM · 10 vrai ou faux
                    </span>
                  </span>
                  {unlocked ? (
                    <span className="shrink-0 text-sm font-bold text-pine">Ouvert</span>
                  ) : (
                    <Lock className="size-5 shrink-0 text-muted" aria-hidden />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (phase === "slides") {
    return (
      <SlideDeck
        chapter={chapter}
        alreadyRead={read?.[chapter.id] === true}
        onBack={() => setChapterId(null)}
        onQuiz={() => setPhase("pick")}
      />
    );
  }

  if (phase === "pick") {
    return (
      <div className="space-y-6">
        <button type="button" onClick={() => setPhase("slides")} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Diapos
        </button>
        <header className="space-y-2">
          <p className="text-sm font-bold text-pine">{chapter.title}</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">25 questions. Un seul mode à la fois.</h1>
        </header>
        <button type="button" className={primaryBtn} onClick={() => setPhase("qcm")}>
          15 QCM, A à F
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
        <button type="button" className={ghostBtn} onClick={() => setPhase("vf")}>
          10 vrai ou faux
        </button>
      </div>
    );
  }

  if (phase === "vf") {
    return <VraiQuiz chapter={chapter} onPick={() => setPhase("pick")} />;
  }

  return <MultiQuiz chapter={chapter} onSlides={() => setPhase("pick")} onChapters={() => setChapterId(null)} />;
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function SlideDeck({
  chapter,
  alreadyRead,
  onBack,
  onQuiz,
}: {
  chapter: Chapter;
  alreadyRead: boolean;
  onBack: () => void;
  onQuiz: () => void;
}) {
  const markRead = useStudy((s) => s.markRead);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const slide = chapter.slides[index]!;
  const last = index === chapter.slides.length - 1;
  const allSeen = seen.length === chapter.slides.length;

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function go(next: number) {
    setIndex(next);
    setSeen((list) => (list.includes(next) ? list : [...list, next]));
  }

  function openQuiz() {
    markRead(chapter.id);
    window.speechSynthesis?.cancel();
    onQuiz();
  }

  return (
    <div className="space-y-6 pb-48">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Chapitres
        </button>
        <p className="text-sm font-bold tabular-nums text-muted">
          {index + 1} / {chapter.slides.length}
        </p>
      </div>
      <article className="space-y-5 rounded-3xl border border-line bg-sheet px-5 py-6 md:px-12 md:py-12">
        <p className="text-sm font-bold tracking-wide text-pine">
          {chapter.title} · {slide.kicker}
        </p>
        <h1 className="font-display text-3xl leading-tight md:text-5xl">{slide.title}</h1>
        <p className="text-xl font-bold leading-snug md:text-2xl">{slide.lines[0]}</p>
        <div className="space-y-4 text-lg leading-relaxed md:text-xl md:leading-8">
          {slide.lines.slice(1).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {slide.code && <CodeBlock code={slide.code} />}
        {slide.trap && (
          <aside className="rounded-2xl border border-clay bg-clay-soft px-4 py-4 text-clay md:px-6">
            <p className="text-sm font-bold">Piège de diapo</p>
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
        Écouter cette diapo
      </button>
      <div className="thumb">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-3 md:max-w-3xl">
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className={ghostBtn} disabled={index === 0} onClick={() => go(index - 1)}>
              <ArrowLeft className="size-5" aria-hidden />
              Précédente
            </button>
            {!last && (
              <button type="button" className={primaryBtn} onClick={() => go(index + 1)}>
                Suivante
                <ArrowRight className="ml-auto size-5" aria-hidden />
              </button>
            )}
          </div>
          {last && (
            <button type="button" className={primaryBtn} disabled={!allSeen && !alreadyRead} onClick={openQuiz}>
              J’ai lu. 15 QCM ou 10 vrai ou faux
              <ArrowRight className="ml-auto size-5" aria-hidden />
            </button>
          )}
          {!allSeen && !alreadyRead && (
            <p className="text-sm text-muted">Le QCM reste fermé tant que chaque diapo n’a pas été affichée.</p>
          )}
          {alreadyRead && !last && (
            <button type="button" onClick={openQuiz} className="text-sm font-bold text-pine underline decoration-line underline-offset-4">
              Déjà lu : aller au QCM
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function VraiQuiz({ chapter, onPick }: { chapter: Chapter; onPick: () => void }) {
  const mark = useStudy((s) => s.mark);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const current = chapter.vf[at];

  if (!current) {
    return (
      <div className="space-y-6">
        <button type="button" onClick={onPick} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Choisir
        </button>
        <h1 className="font-display text-3xl leading-tight md:text-5xl tabular-nums">
          {score} / {chapter.vf.length}
        </h1>
        <p className="text-lg leading-relaxed">
          {score === chapter.vf.length ? "Les 10 sont justes." : "Relis la phrase en rouge dans ta tête, puis passe aux QCM si tu veux."}
        </p>
        <button type="button" className={primaryBtn} onClick={onPick}>
          Retour au choix
        </button>
      </div>
    );
  }

  const ok = picked !== null && picked === current.answer;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onPick} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Choisir
        </button>
        <p className="text-sm font-bold tabular-nums text-muted">
          Vrai ou faux {at + 1} / {chapter.vf.length}
        </p>
      </div>
      <p className="text-sm font-bold text-pine">{chapter.title}</p>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">{current.prompt}</h1>
      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((value) => {
          const label = value ? "Vrai" : "Faux";
          const state =
            picked === null ? "idle" : value === current.answer ? "good" : value === picked ? "bad" : "dim";
          return (
            <button
              key={label}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(value);
                const correct = value === current.answer;
                mark(`vf:${current.id}`, correct);
                if (correct) setScore((n) => n + 1);
              }}
              className={cx(
                "min-h-16 rounded-2xl border text-xl font-bold",
                state === "idle" && "border-line bg-sheet text-ink",
                state === "good" && "border-pine bg-pine-soft text-pine",
                state === "bad" && "border-clay bg-clay-soft text-clay",
                state === "dim" && "border-line bg-sheet text-muted",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div role="status" className={cx("rounded-2xl border px-4 py-3", ok ? "border-pine bg-pine-soft" : "border-clay bg-clay-soft")}>
          <p className="font-bold">{ok ? "Juste." : current.answer ? "C’était vrai." : "C’était faux."}</p>
          <p className="mt-1 text-lg leading-relaxed">{current.why}</p>
        </div>
      )}
      {picked !== null && (
        <button
          type="button"
          className={primaryBtn}
          onClick={() => {
            setAt((n) => n + 1);
            setPicked(null);
          }}
        >
          {at + 1 === chapter.vf.length ? "Voir le score" : "Phrase suivante"}
          <ArrowRight className="ml-auto size-5" aria-hidden />
        </button>
      )}
    </div>
  );
}

function MultiQuiz({
  chapter,
  onSlides,
  onChapters,
}: {
  chapter: Chapter;
  onSlides: () => void;
  onChapters: () => void;
}) {
  const mark = useStudy((s) => s.mark);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState<Array<{ q: MultiQ; picked: number[] }>>([]);
  const followRef = useRef<HTMLDivElement>(null);
  const current = chapter.questions[at];

  useEffect(() => {
    if (!locked) return;
    followRef.current?.scrollIntoView({ block: "nearest" });
  }, [locked, at]);

  if (!current) {
    return (
      <div className="space-y-6">
        <button type="button" onClick={onChapters} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Chapitres
        </button>
        <h1 className="font-display text-3xl leading-tight sm:text-4xl tabular-nums">
          {score} / {chapter.questions.length}
        </h1>
        <p className="text-lg text-muted">
          {score === chapter.questions.length
            ? "Chapitre propre. Ouvre le suivant, ou relis les diapos."
            : "Les ratées sont en bas, avec les lettres justes."}
        </p>
        {misses.length > 0 && (
          <ul className="space-y-3">
            {misses.map((item) => {
              const good = targets(item.q);
              return (
                <li key={item.q.id} className="rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-clay">
                  <p className="font-bold">{item.q.prompt}</p>
                  <p className="mt-2 text-sm">
                    Tes coches : {item.picked.length === 0 ? "aucune" : item.picked.map((n) => LETTERS[n]).join(", ")}
                  </p>
                  <p className="mt-1 text-sm">Lettres justes : {good.map((n) => LETTERS[n]).join(", ")}</p>
                  <p className="mt-2 text-base leading-relaxed text-ink">{item.q.why}</p>
                </li>
              );
            })}
          </ul>
        )}
        <button type="button" className={ghostBtn} onClick={onSlides}>
          Relire les diapos
        </button>
      </div>
    );
  }

  const expected = targets(current);
  const ok = locked && samePick(picked, expected);
  const askLabel =
    current.ask === "bonnes"
      ? "Coche les BONNES réponses. Il peut y en avoir jusqu’à 4."
      : "Vice versa : coche les PIÈGES, les énoncés faux. Jusqu’à 4.";

  function toggle(index: number) {
    if (locked) return;
    setPicked((list) => {
      if (list.includes(index)) return list.filter((n) => n !== index);
      if (list.length >= 4) return list;
      return [...list, index];
    });
  }

  return (
    <div className="space-y-6 pb-36">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onSlides} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Retour
        </button>
        <p className="text-sm font-bold tabular-nums text-muted">
          QCM {at + 1} / {chapter.questions.length}
        </p>
      </div>
      <p className="text-sm font-bold text-pine">{chapter.title}</p>
      <p className="text-sm font-bold text-ink">{askLabel}</p>
      <h1 className="font-display text-2xl leading-tight sm:text-3xl">{current.prompt}</h1>
      <div className="flex flex-col gap-3" role="group" aria-label="Choix A à F">
        {current.options.map((choice, index) => {
          const on = picked.includes(index);
          const isTarget = expected.includes(index);
          const state = !locked ? (on ? "on" : "idle") : isTarget ? "good" : on ? "bad" : "dim";
          const showTrap = locked && current.trapIdx.includes(index);
          return (
            <button
              key={choice}
              type="button"
              aria-pressed={on}
              disabled={locked}
              onClick={() => toggle(index)}
              className={cx(
                "flex min-h-14 items-start gap-3 rounded-2xl border px-4 py-3 text-left text-lg font-bold leading-snug break-words",
                state === "idle" && "border-line bg-sheet text-ink hover:border-pine",
                state === "on" && "border-pine bg-pine-soft text-ink",
                state === "good" && "border-pine bg-pine-soft text-pine",
                state === "bad" && "border-clay bg-clay-soft text-clay",
                state === "dim" && "border-line bg-sheet text-muted",
              )}
            >
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-current text-sm" aria-hidden>
                {state === "good" ? <CheckIcon className="size-4" /> : state === "bad" ? <X className="size-4" /> : LETTERS[index]}
              </span>
              <span className="min-w-0 flex-1">
                {choice}
                {showTrap && <span className="mt-1 block text-sm font-bold">Piège de diapo</span>}
              </span>
            </button>
          );
        })}
      </div>
      {locked && (
        <Feedback
          ok={ok}
          why={`${ok ? "" : `Lettres justes : ${expected.map((n) => LETTERS[n]).join(", ")}. `}${current.why}`}
        />
      )}
      <div className="thumb">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-3 md:max-w-3xl">
          {!locked && (
            <p className="text-sm font-bold tabular-nums text-muted">
              {picked.length} / 4 coches
              {picked.length >= 4 ? " · maximum atteint" : ""}
            </p>
          )}
          {!locked && (
            <button
              type="button"
              className={primaryBtn}
              disabled={picked.length === 0}
              onClick={() => {
                const correct = samePick(picked, expected);
                setLocked(true);
                mark(`multi:${current.id}`, correct);
                if (correct) setScore((value) => value + 1);
                else setMisses((list) => [...list, { q: current, picked }]);
              }}
            >
              Valider mes coches
            </button>
          )}
          {locked && (
            <div ref={followRef}>
              <button
                type="button"
                className={primaryBtn}
                onClick={() => {
                  setAt((value) => value + 1);
                  setPicked([]);
                  setLocked(false);
                }}
              >
                {at + 1 === chapter.questions.length ? "Voir le score" : "Question suivante"}
                <ArrowRight className="ml-auto size-5" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Choices({
  check,
  picked,
  onPick,
}: {
  check: Extract<Check, { kind: "choice" }>;
  picked: number | null;
  onPick: (index: number) => void;
}) {
  const sideBySide = check.choices.length === 2 && check.choices.every((choice) => choice.length < 16);
  return (
    <div className={sideBySide ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3"} role="group" aria-label="Réponses">
      {check.choices.map((choice, index) => {
        const state = picked === null ? "idle" : index === check.answer ? "good" : index === picked ? "bad" : "dim";
        return (
          <button
            key={choice}
            type="button"
            disabled={picked !== null}
            onClick={() => onPick(index)}
            className={cx(
              "flex min-h-14 items-start gap-3 rounded-2xl border px-4 py-3 text-left text-lg font-bold leading-snug break-words",
              state === "idle" && "border-line bg-sheet text-ink hover:border-pine",
              state === "good" && "border-pine bg-pine-soft text-pine",
              state === "bad" && "border-clay bg-clay-soft text-clay",
              state === "dim" && "border-line bg-sheet text-muted",
            )}
          >
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-current text-sm tabular-nums" aria-hidden>
              {state === "good" ? <CheckIcon className="size-4" /> : state === "bad" ? <X className="size-4" /> : index + 1}
            </span>
            <span>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}

function OrderPrompt({
  check,
  onSolve,
}: {
  check: Extract<Check, { kind: "order" }>;
  onSolve: (ok: boolean) => void;
}) {
  const [seq, setSeq] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const left = check.items.filter((item) => !seq.includes(item));

  return (
    <div className="space-y-4">
      <div className="min-h-16 rounded-2xl border border-dashed border-line bg-sheet px-3 py-3">
        <p className="text-sm font-bold text-muted">Ton ordre</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {seq.length === 0 && <span className="text-sm text-muted">Touche les états dans le bon ordre.</span>}
          {seq.map((item, index) => (
            <span key={item} className="rounded-full bg-pine-soft px-3 py-2 text-sm font-bold text-pine">
              {index + 1}. {item}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {left.map((item) => (
          <button
            key={item}
            type="button"
            disabled={verdict !== null}
            onClick={() => setSeq((list) => [...list, item])}
            className={ghostBtn}
          >
            {item}
          </button>
        ))}
      </div>
      {verdict === null && (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className={ghostBtn} onClick={() => setSeq([])} disabled={seq.length === 0}>
            Recommencer
          </button>
          <button
            type="button"
            className={primaryBtn}
            disabled={seq.length !== check.answer.length}
            onClick={() => {
              const ok = seq.every((item, index) => item === check.answer[index]);
              setVerdict(ok);
              onSolve(ok);
            }}
          >
            Vérifier
          </button>
        </div>
      )}
      {verdict !== null && (
        <Feedback
          ok={verdict}
          why={`${check.why} Ordre juste : ${check.answer.join(" → ")}.`}
        />
      )}
    </div>
  );
}

function Feedback({ ok, why }: { ok: boolean; why: string }) {
  return (
    <div role="status" className={cx("rounded-2xl border px-4 py-3", ok ? "border-pine bg-pine-soft text-pine" : "border-clay bg-clay-soft text-clay")}>
      <p className="font-bold">{ok ? "Juste." : "Pas tout à fait."}</p>
      <p className="mt-1 text-base leading-relaxed text-ink">{why}</p>
    </div>
  );
}

function Reveal({ code, out }: { code: string; out: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <CodeBlock code={code} />
      <button type="button" className={ghostBtn} onClick={() => setOpen((value) => !value)}>
        {open ? "Cacher le rendu" : "Voir ce que le navigateur affiche"}
      </button>
      {open && <p className="whitespace-pre-wrap rounded-2xl bg-ink px-4 py-4 text-lg text-on-pine">{out}</p>}
    </div>
  );
}

function FormLab() {
  const [name, setName] = useState("");
  const [coffee, setCoffee] = useState("reg");
  const [shot, setShot] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const coffees = [
    ["reg", "Régulier"],
    ["lat", "Latté"],
    ["choc", "Mocha"],
  ] as const;

  return (
    <form
      className="space-y-4 rounded-2xl border border-line bg-sheet p-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(`usrNm=${name || "(vide)"} · coffee=${coffee} · shot=${shot ? "oui" : "non"}`);
      }}
    >
      <p className="text-sm font-bold text-pine">Essaie le formulaire. Rien n’est envoyé hors de la page.</p>
      <label className="block text-sm font-bold">
        Nom
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-base font-normal"
        />
      </label>
      <fieldset className="space-y-2">
        <legend className="text-sm font-bold">Café (radio, un seul)</legend>
        {coffees.map(([value, label]) => (
          <label key={value} className="flex min-h-11 items-center gap-3 text-base font-normal">
            <input type="radio" name="coffee" value={value} checked={coffee === value} onChange={() => setCoffee(value)} />
            {label}
            <span className="text-sm text-muted">value={value}</span>
          </label>
        ))}
      </fieldset>
      <label className="flex min-h-11 items-center gap-3 text-base font-normal">
        <input type="checkbox" checked={shot} onChange={(event) => setShot(event.target.checked)} />
        Shot supplémentaire (checkbox)
      </label>
      <div className="grid grid-cols-2 gap-3">
        <button type="submit" className={primaryBtn}>
          Envoyer
        </button>
        <button
          type="button"
          className={ghostBtn}
          onClick={() => {
            setName("");
            setCoffee("reg");
            setShot(false);
            setSent(null);
          }}
        >
          Réinitialiser
        </button>
      </div>
      {sent && (
        <p role="status" className="rounded-xl bg-pine-soft px-3 py-3 text-sm font-bold text-pine">
          Reçu : {sent}
        </p>
      )}
    </form>
  );
}

function SelectorLab() {
  const [mode, setMode] = useState<"element" | "class" | "id">("element");
  const look =
    mode === "element"
      ? "text-ink"
      : mode === "class"
        ? "font-bold text-clay"
        : "bg-ink px-2 text-on-pine";
  const rule =
    mode === "element" ? "p { color: ink; }" : mode === "class" ? ".warning { color: clay; }" : "#section14 { background: ink; }";

  return (
    <div className="space-y-3 rounded-2xl border border-line bg-sheet p-4">
      <p className="text-sm font-bold text-pine">Clique un sélecteur. Le paragraphe change.</p>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["element", "p"],
            ["class", ".warning"],
            ["id", "#section14"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
            className={cx(ghostBtn, mode === id && "border-pine bg-pine-soft text-pine")}
          >
            {label}
          </button>
        ))}
      </div>
      <p className={cx("rounded-xl border border-line bg-paper px-3 py-4 text-lg", look)}>Cet élément réagit au sélecteur.</p>
      <p className="font-mono text-sm text-muted">{rule}</p>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-ink p-4 text-base leading-relaxed text-on-pine md:p-6 md:text-lg">
      <code>{code}</code>
    </pre>
  );
}

function Back({ onHome }: { onHome: () => void }) {
  return (
    <button type="button" onClick={onHome} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink">
      <ArrowLeft className="size-4" aria-hidden />
      Accueil
    </button>
  );
}

const primaryBtn =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pine px-4 py-3 text-lg font-bold text-on-pine disabled:opacity-50";
const ghostBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-3 text-lg font-bold text-ink disabled:opacity-50";
const clayBtn =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border border-clay bg-clay-soft px-4 py-3 text-lg font-bold text-clay";
const rowBtn =
  "flex w-full min-h-16 items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-4 text-left text-lg hover:border-pine";
const faceBtn =
  "flex min-h-64 w-full flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-sheet px-5 py-6 text-left hover:border-pine";
