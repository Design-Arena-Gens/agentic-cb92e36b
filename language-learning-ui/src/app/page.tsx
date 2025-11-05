"use client";

import { useMemo, useState } from "react";
import { ProgressRing } from "@/components/ProgressRing";

type LessonTrack = {
  id: string;
  title: string;
  level: string;
  focus: string;
  duration: string;
  xp: number;
  description: string;
  highlights: string[];
  dialogue: { speaker: string; text: string }[];
  checkpoint: { title: string; description: string };
};

const lessonTracks: LessonTrack[] = [
  {
    id: "conversation",
    title: "Conversation Sprint",
    level: "Intermediate",
    focus: "Speaking · Listening",
    duration: "12 min goal",
    xp: 240,
    description:
      "Role-play a café scenario and practice pivoting between past and future tenses in natural speech.",
    highlights: [
      "Adaptive role-play with instant pronunciation feedback",
      "Focus on filler phrases to sound more natural",
      "Unlock travel vocabulary booster at 90% accuracy",
    ],
    dialogue: [
      { speaker: "Coach Leo", text: "Bienvenido. ¿Qué te gustaría ordenar hoy?" },
      { speaker: "You", text: "Hola, quiero un café con leche y una tostada, por favor." },
      {
        speaker: "Coach Leo",
        text: "Perfecto. ¿Has probado nuestras opciones veganas? Puedo recomendar una.",
      },
      {
        speaker: "You",
        text: "No aún, pero tengo curiosidad. ¿Qué me recomiendas?",
      },
    ],
    checkpoint: {
      title: "Real-World Checkpoint",
      description: "Record a voice memo ordering food for two with customizations.",
    },
  },
  {
    id: "listening",
    title: "Listening Lab",
    level: "Beginner · A2",
    focus: "Listening · Vocabulary",
    duration: "9 min goal",
    xp: 190,
    description:
      "Train your ear on fast native dialogue with adjustable playback tempo and keyword prompts.",
    highlights: [
      "Shadow native speakers at 0.75× speed",
      "Interactive comprehension checkpoints",
      "Unlock a bonus podcast snippet after mastering keywords",
    ],
    dialogue: [
      {
        speaker: "Narrator",
        text: "Hoy vamos a escuchar una conversación sobre planes para el fin de semana.",
      },
      {
        speaker: "Lucía",
        text: "¿Quieres ir de excursión mañana? El clima estará perfecto.",
      },
      { speaker: "Carlos", text: "Me encantaría, pero tengo que trabajar hasta las 2." },
      {
        speaker: "Narrator",
        text: "Selecciona la respuesta correcta: ¿Qué impide a Carlos salir temprano?",
      },
    ],
    checkpoint: {
      title: "Comprehension Check",
      description: "Summarize the dialogue in three emoji-enhanced sentences.",
    },
  },
  {
    id: "builder",
    title: "Grammar Builder",
    level: "Advanced · B2",
    focus: "Writing · Grammar",
    duration: "15 min goal",
    xp: 310,
    description:
      "Craft precise descriptions with the subjunctive mood and receive AI-powered corrections instantly.",
    highlights: [
      "Color-coded grammar nudges in real time",
      "Mini boss battle: transform 5 sentences to the subjunctive",
      "Unlock creative prompt pack after flawless run",
    ],
    dialogue: [
      {
        speaker: "Coach Maia",
        text: "Describe tu ciudad ideal usando dos cláusulas relativas y tres deseos.",
      },
      {
        speaker: "You",
        text: "Busco una ciudad que tenga cafés acogedores y que esté cerca del mar.",
      },
      {
        speaker: "Coach Maia",
        text: "Excelente. Ahora agrega un deseo que empiece con 'Ojalá'.",
      },
      {
        speaker: "You",
        text: "Ojalá haya teatros pequeños donde se presenten obras locales.",
      },
    ],
    checkpoint: {
      title: "Boss Battle",
      description: "Rewrite a travel blog post using advanced subjunctive structures.",
    },
  },
];

const exerciseDeck = [
  {
    id: "speed-match",
    title: "Speed Match",
    type: "Vocabulary Blitz",
    reward: "+65 XP",
    streak: "Streak ×8",
    progress: 72,
    description: "Pair audio prompts with flashcard tiles before the timer runs out.",
  },
  {
    id: "story-mode",
    title: "Story Mode",
    type: "Narrative Quest",
    reward: "+95 XP",
    streak: "Boost +2",
    progress: 54,
    description: "Choose-the-plot adventure that adapts to your grammar choices.",
  },
  {
    id: "daily-boss",
    title: "Boss Battle",
    type: "Pronunciation Duel",
    reward: "Epic Chest",
    streak: "Unlock in 2 wins",
    progress: 38,
    description: "Face off against an AI voice mentor and hit 90% accuracy to win.",
  },
];

const weeklyProgress = [
  { day: "Mon", xp: 210 },
  { day: "Tue", xp: 160 },
  { day: "Wed", xp: 300 },
  { day: "Thu", xp: 180 },
  { day: "Fri", xp: 260 },
  { day: "Sat", xp: 80 },
  { day: "Sun", xp: 0 },
];

const skillProgress = [
  { label: "Speaking", value: 82 },
  { label: "Grammar", value: 65 },
  { label: "Listening", value: 92 },
  { label: "Vocabulary", value: 74 },
];

const achievements = [
  {
    title: "Legendary Listener",
    detail: "Completed 5 podcasts without hints.",
    status: "Unlocked today",
  },
  {
    title: "Grammar Streak",
    detail: "Perfect subjunctive run this morning.",
    status: "Combo ×4",
  },
  {
    title: "Community MVP",
    detail: "Coached 3 learners in Duo Sessions.",
    status: "New badge",
  },
];

function classNames(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(" ");
}

export default function Home() {
  const [activeTrackId, setActiveTrackId] = useState<string>("conversation");
  const activeTrack = useMemo(
    () => lessonTracks.find((track) => track.id === activeTrackId) ?? lessonTracks[0],
    [activeTrackId],
  );
  const maxXp = Math.max(...weeklyProgress.map((item) => item.xp));

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 pb-16">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-80 w-80 rounded-full bg-sky-100 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] h-96 w-96 rounded-full bg-emerald-100 blur-[140px]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-10 lg:px-10 xl:px-12">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-[0_18px_60px_-40px_rgba(43,108,176,0.4)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-600 ring-1 ring-sky-200">
              LinguaQuest · Spanish Track
            </span>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
              Learn fearlessly with interactive missions and playful practice loops.
            </h1>
            <p className="mt-3 text-base text-slate-600 sm:max-w-xl">
              Your daily plan balances conversation confidence, listening agility, and grammar
              mastery. Complete today&apos;s quest to maintain your platinum streak.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-semibold uppercase text-slate-500">Streak</span>
                <span className="text-2xl font-semibold text-slate-900">23 days</span>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-600">
                +15 bonus XP
              </span>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:translate-y-0.5 hover:bg-slate-800">
              Start Daily Quest
              <span aria-hidden>→</span>
            </button>
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[1.9fr,1.2fr]">
          <section className="flex flex-col gap-6">
            <article className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-45px_rgba(14,116,144,0.45)] backdrop-blur">
              <div className="flex flex-wrap items-center gap-3">
                {lessonTracks.map((track) => (
                  <button
                    key={track.id}
                    onClick={() => setActiveTrackId(track.id)}
                    className={classNames(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                      activeTrackId === track.id
                        ? "border-sky-500 bg-sky-500/10 text-sky-700 shadow-sm"
                        : "border-transparent bg-slate-100 text-slate-600 hover:border-slate-200 hover:bg-white",
                    )}
                  >
                    {track.title}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-6 lg:flex-row">
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {activeTrack.level}
                    </span>
                    <span>{activeTrack.focus}</span>
                    <span>·</span>
                    <span>{activeTrack.duration}</span>
                    <span>·</span>
                    <span>{activeTrack.xp} XP</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {activeTrack.description}
                  </h2>
                  <ul className="space-y-3 text-sm text-slate-600">
                    {activeTrack.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex min-w-[240px] flex-col justify-between rounded-2xl border border-slate-100 bg-gradient-to-b from-white via-white to-sky-50 p-5">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                      Live Dialogue
                    </h3>
                    <div className="mt-4 space-y-3">
                      {activeTrack.dialogue.map((line, index) => (
                        <div
                          key={`${line.speaker}-${index}`}
                          className="rounded-2xl border border-slate-100 bg-white/90 p-3 text-sm text-slate-700 shadow-sm"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            {line.speaker}
                          </p>
                          <p className="mt-1">{line.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 rounded-xl bg-sky-100/80 p-3 text-xs text-sky-700">
                    <p className="font-semibold">{activeTrack.checkpoint.title}</p>
                    <p className="mt-1 text-sky-600">{activeTrack.checkpoint.description}</p>
                  </div>
                </div>
              </div>
            </article>

            <article className="grid gap-6 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-45px_rgba(99,102,241,0.35)] backdrop-blur md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Gamified Exercises
                </h3>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  Build momentum with adaptive challenges and real-time rewards.
                </p>
                <div className="mt-4 grid gap-3">
                  {exerciseDeck.map((exercise) => (
                    <div
                      key={exercise.id}
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-200/50"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          {exercise.type}
                        </p>
                        <h4 className="mt-1 text-base font-semibold text-slate-900">
                          {exercise.title}
                        </h4>
                        <p className="mt-2 text-sm text-slate-600">{exercise.description}</p>
                        <div className="mt-3 flex items-center gap-3 text-xs font-medium text-slate-500">
                          <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-600">
                            {exercise.reward}
                          </span>
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-600">
                            {exercise.streak}
                          </span>
                        </div>
                      </div>
                      <div className="flex w-20 flex-col items-end gap-2">
                        <span className="text-xs font-semibold text-slate-400">Progress</span>
                        <div className="h-14 w-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full w-full rounded-full bg-gradient-to-b from-sky-400 to-emerald-400"
                            style={{ height: `${exercise.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-5 rounded-2xl border border-slate-100 bg-gradient-to-b from-indigo-50 via-white to-sky-50 p-5">
                <div className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-sm">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Team Arena
                  </h4>
                  <p className="mt-2 text-lg font-semibold text-slate-900">
                    Squad Score · Week 12
                  </p>
                  <div className="mt-4 space-y-3">
                    {[
                      { team: "Voyagers", score: 1820 },
                      { team: "Polyglot Crew", score: 1640 },
                      { team: "Syntax Ninjas", score: 1525 },
                    ].map((entry, index) => (
                      <div key={entry.team} className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-slate-400">
                          #{index + 1}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                            <span>{entry.team}</span>
                            <span>{entry.score} pts</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-slate-100">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                              style={{
                                width: `${Math.min(100, (entry.score / 2000) * 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/60 bg-white/90 p-5 shadow-sm">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Daily Quests
                  </h4>
                  <div className="mt-3 flex flex-col gap-3 text-sm text-slate-600">
                    <QuestRow title="Reach 320 XP" reward="Mystery Streak Pack" done />
                    <QuestRow title="Share a voice memo" reward="+35 Influence" />
                    <QuestRow title="Help a teammate review" reward="+1 Mentor Star" />
                  </div>
                </div>
              </div>
            </article>
          </section>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-45px_rgba(16,185,129,0.35)] backdrop-blur">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Progress Dashboard
              </h3>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                Track your mastery across core skills.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {skillProgress.map((skill) => (
                  <div
                    key={skill.label}
                    className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between text-sm font-medium text-slate-500">
                      <span>{skill.label}</span>
                      <span>{skill.value}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400"
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                <ProgressRing
                  value={74}
                  label="Speaking Mission"
                  subtitle="Coach feedback at 90% accuracy unlocks streak boost"
                />
                <div className="flex-1 rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Weekly XP
                  </h4>
                  <div className="mt-4 flex items-end gap-3">
                    {weeklyProgress.map((day) => (
                      <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex h-24 w-full flex-col justify-end rounded-full bg-slate-100">
                          <div
                            className="rounded-full bg-gradient-to-t from-sky-500 to-emerald-400"
                            style={{ height: `${(day.xp / maxXp) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          {day.day}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-500">
                    Aim for 1,400 XP to hit this week&apos;s stretch goal. You&apos;re at{" "}
                    <span className="font-semibold text-slate-700">1,190 XP</span>.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_-45px_rgba(59,130,246,0.35)] backdrop-blur">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Achievement Feed
              </h3>
              <div className="mt-4 space-y-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.title}
                    className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-sm"
                  >
                    <p className="text-sm font-semibold text-slate-900">{achievement.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{achievement.detail}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-emerald-500">
                      {achievement.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

type QuestRowProps = {
  title: string;
  reward: string;
  done?: boolean;
};

function QuestRow({ title, reward, done }: QuestRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/80 bg-white/80 px-3 py-2">
      <div className="flex items-center gap-3">
        <span
          className={classNames(
            "flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold uppercase",
            done
              ? "border-emerald-300 bg-emerald-100 text-emerald-600"
              : "border-slate-200 bg-white text-slate-400",
          )}
        >
          {done ? "✓" : "·"}
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-700">{title}</span>
          <span className="text-xs text-slate-400">{reward}</span>
        </div>
      </div>
      <button className="text-xs font-semibold uppercase tracking-wide text-sky-500 transition hover:text-sky-600">
        {done ? "Claimed" : "Play"}
      </button>
    </div>
  );
}
