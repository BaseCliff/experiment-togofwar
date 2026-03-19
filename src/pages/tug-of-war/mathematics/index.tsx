import { createSignal, Show, createEffect, onCleanup } from "solid-js";
import { createStore } from "solid-js/store";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  House,
  Trophy,
  Check,
  Clock,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-solid";
import OnboardStep1 from "./components/onboardstep1";
import OnboardStep2 from "./components/onboardstep2";
import OnboardStep3 from "./components/onboardstep3";
import TeamPanel from "./components/teampanel";
import CenterStage from "./components/centerstage";
import { A } from "@solidjs/router";
import { generateQuestion, MathQuestion } from "./lib/math-utils";

interface GameSettings {
  operations: string[];
  difficulty: "easy" | "medium" | "hard" | null;
  team1Name: string;
  team2Name: string;
}

export default function MathematicsGame() {
  const [isSetupComplete, setIsSetupComplete] = createSignal(false);
  const [currentStep, setCurrentStep] = createSignal(1);

  const [settings, setSettings] = createStore<GameSettings>({
    operations: [],
    difficulty: null,
    team1Name: "",
    team2Name: "",
  });

  const [team1Score, setTeam1Score] = createSignal(0);
  const [team2Score, setTeam2Score] = createSignal(0);

  const [team1Question, setTeam1Question] = createSignal<MathQuestion | null>({
    text: "Ready?",
    answer: 0,
  });
  const [team2Question, setTeam2Question] = createSignal<MathQuestion | null>({
    text: "Ready?",
    answer: 0,
  });

  const [timeElapsed, setTimeElapsed] = createSignal(0);
  const [ropePosition, setRopePosition] = createSignal(0);
  const [gameState, setGameState] = createSignal<"playing" | "finished">(
    "playing"
  );
  const [isMuted, setIsMuted] = createSignal(false);
  let bgMusicRef: HTMLAudioElement | undefined;

  createEffect(() => {
    if (isSetupComplete() && gameState() === "playing") {
      const timer = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
      onCleanup(() => clearInterval(timer));
    }
  });

  const resetGame = () => {
    setTimeElapsed(0);
    setTeam1Score(0);
    setTeam2Score(0);
    setRopePosition(0);
    setGameState("playing");
    setTeam1Question(
      generateQuestion(settings.operations, settings.difficulty)
    );
    setTeam2Question(
      generateQuestion(settings.operations, settings.difficulty)
    );
    if (bgMusicRef) {
      bgMusicRef.currentTime = 0;
      bgMusicRef.play().catch((e) => console.log("Audio blocked:", e));
    }
  };

  const toggleOperation = (opId: string) => {
    setSettings("operations", (prev) =>
      prev.includes(opId) ? prev.filter((id) => id !== opId) : [...prev, opId]
    );
  };

  const setDifficulty = (diff: "easy" | "medium" | "hard") => {
    setSettings("difficulty", diff);
  };
  const setTeam1Name = (name: string) => setSettings("team1Name", name);
  const setTeam2Name = (name: string) => setSettings("team2Name", name);

  const handleNext = () => {
    if (currentStep() < 3) {
      setCurrentStep((prev) => prev + 1);
    } else {
      if (!settings.team1Name.trim()) setSettings("team1Name", "Team 1 (Blue)");
      if (!settings.team2Name.trim()) setSettings("team2Name", "Team 2 (Red)");
      setTeam1Question(
        generateQuestion(settings.operations, settings.difficulty)
      );
      setTeam2Question(
        generateQuestion(settings.operations, settings.difficulty)
      );

      if (bgMusicRef) {
        bgMusicRef.volume = 0.5;
        bgMusicRef.play().catch((e) => console.log("Audio blocked:", e));
      }
      setIsSetupComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep() > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const isNextDisabled = () => {
    if (currentStep() === 1) return settings.operations.length === 0;
    if (currentStep() === 2) return settings.difficulty === null;
    if (currentStep() === 3) return false;
    return false;
  };

  const handleTeam1Submit = (answer: number) => {
    if (gameState() !== "playing") return false;
    const currentQ = team1Question();

    if (currentQ && answer === currentQ.answer) {
      setTeam1Score((s) => s + 1);
      setRopePosition((p) => {
        const newPos = p - 10;
        if (newPos <= -100) {
          setGameState("finished");
          if (bgMusicRef) bgMusicRef.pause();
        }
        return newPos;
      });
      setTeam1Question(
        generateQuestion(settings.operations, settings.difficulty)
      );
      return true;
    }
    return false;
  };

  const handleTeam2Submit = (answer: number) => {
    if (gameState() !== "playing") return false;
    const currentQ = team2Question();

    if (currentQ && answer === currentQ.answer) {
      setTeam2Score((s) => s + 1);
      setRopePosition((p) => {
        const newPos = p + 10;
        if (newPos >= 100) {
          setGameState("finished");
          if (bgMusicRef) bgMusicRef.pause();
        }
        return newPos;
      });
      setTeam2Question(
        generateQuestion(settings.operations, settings.difficulty)
      );
      return true;
    }
    return false;
  };
  const winnerId = () => {
    if (ropePosition() <= -100) return "team1";
    if (ropePosition() >= 100) return "team2";
    if (team1Score() > team2Score()) return "team1";
    if (team2Score() > team1Score()) return "team2";
    return "tie";
  };
  const winnerName = () =>
    winnerId() === "team1"
      ? settings.team1Name || "Team Blue"
      : winnerId() === "team2"
      ? settings.team2Name || "Team Red"
      : "It's a Tie!";
  const winningScore = () =>
    winnerId() === "team1"
      ? team1Score()
      : winnerId() === "team2"
      ? team2Score()
      : team1Score();
  const formattedTime = () => {
    const mins = Math.floor(timeElapsed() / 60);
    const secs = timeElapsed() % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <main class="min-h-screen bg-[var(--bg-main)] relative overflow-hidden font-sans text-[var(--text-main)] flex flex-col">
      <div
        class={`transition-all duration-700 w-full flex-1 flex flex-col p-6 pt-8 ${
          !isSetupComplete()
            ? "scale-[0.98] opacity-60 pointer-events-none"
            : "scale-100 opacity-100"
        }`}
      >
        <header class="relative flex items-center justify-center w-full max-w-[1600px] mx-auto z-10">
          <A
            href="/"
            class="absolute left-0 flex items-center gap-2 bg-white px-5 py-2.5 rounded-full font-black text-[var(--cheerful-blue)] shadow-sm hover:shadow-md transition-all text-sm uppercase tracking-widest"
          >
            <House class="w-5 h-5" /> HOME
          </A>

          <h1 class="text-2xl lg:text-3xl font-black text-[var(--cheerful-blue)] uppercase tracking-wide text-center">
            Tug of War: Mathematics
          </h1>

          <button
            onClick={() => setIsMuted(!isMuted())}
            class="absolute right-0 flex items-center gap-2 bg-white px-5 py-2.5 rounded-full font-black shadow-sm hover:shadow-md transition-all text-sm uppercase tracking-widest cursor-pointer text-gray-500"
          >
            <Show
              when={!isMuted()}
              fallback={
                <>
                  <VolumeX class="w-5 h-5 text-gray-400" />{" "}
                  <span class="text-gray-400">MUTED</span>
                </>
              }
            >
              <Volume2 class="w-5 h-5 text-[var(--cheerful-blue)]" />{" "}
              <span class="text-[var(--text-main)]">MUSIC</span>
            </Show>
          </button>
        </header>

        <div class="flex-1 flex flex-col justify-center mt-6">
          <div class="w-full max-w-[1800px] mx-auto flex gap-6 h-[60vh] min-h-[600px]">
            <div class="w-[420px] shrink-0 h-full">
              <Show when={team1Question()}>
                <TeamPanel
                  teamName={settings.team1Name || "Team Blue"}
                  color="blue"
                  score={team1Score()}
                  question={team1Question()!.text}
                  onSubmitAnswer={handleTeam1Submit}
                />
              </Show>
            </div>

            <div class="flex-1 flex flex-col items-center justify-center h-full relative z-10">
              <CenterStage
                timeElapsed={timeElapsed()}
                ropePosition={ropePosition()}
                team1Score={team1Score()}
                team2Score={team2Score()}
                team1Name={settings.team1Name || "Team Blue"}
                team2Name={settings.team2Name || "Team Red"}
                gameState={gameState()}
              />
            </div>

            <div class="w-[420px] shrink-0 h-full">
              <Show when={team2Question()}>
                <TeamPanel
                  teamName={settings.team2Name || "Team Red"}
                  color="red"
                  score={team2Score()}
                  question={team2Question()!.text}
                  onSubmitAnswer={handleTeam2Submit}
                />
              </Show>
            </div>
          </div>
        </div>
      </div>

      {/* --- FULL PAGE SUCCESS MODAL --- */}
      {/* --- FULL PAGE SUCCESS MODAL --- */}
      <Show when={isSetupComplete() && gameState() === "finished"}>
        <div class="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm z-0"></div>

          <div class="relative z-10 w-full max-w-[500px] aspect-square rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center animate-in zoom-in duration-300">
            {/* NO VIDEO HERE AT ALL. JUST THE DARK BACKGROUND */}
            <div class="absolute inset-0 bg-black/10 z-10"></div>

            <div class="relative z-20 flex flex-col items-center justify-center text-white p-6">
              <Trophy class="w-20 h-20 text-white mb-2" strokeWidth={1.5} />
              <h2 class="text-4xl font-black mb-1 drop-shadow-md">
                {winnerName()}
              </h2>
              <p class="text-lg font-medium mb-8 text-gray-200">Winner!</p>

              <div class="flex items-center gap-12 mb-10">
                <div class="flex flex-col items-center">
                  <div class="bg-white rounded-full w-6 h-6 flex items-center justify-center mb-2 shadow-sm">
                    <Check class="w-4 h-4 text-black" strokeWidth={4} />
                  </div>
                  <span class="text-4xl font-black drop-shadow-md">
                    {winningScore()}
                  </span>
                  <span class="text-[10px] font-bold uppercase tracking-wider mt-1 text-gray-300">
                    correct answers
                  </span>
                </div>
                <div class="flex flex-col items-center">
                  <div class="bg-white rounded-full w-6 h-6 flex items-center justify-center mb-2 shadow-sm">
                    <Clock class="w-4 h-4 text-black" strokeWidth={3} />
                  </div>
                  <span class="text-4xl font-black drop-shadow-md">
                    {formattedTime()}
                  </span>
                  <span class="text-[10px] font-bold uppercase tracking-wider mt-1 text-gray-300">
                    time
                  </span>
                </div>
              </div>

              <button
                onClick={resetGame}
                class="flex items-center gap-2 px-8 py-3 bg-[#0088cc] text-white rounded-xl font-black text-sm hover:bg-[#0077b3] transition-colors shadow-lg active:scale-95 uppercase tracking-wide"
              >
                <RotateCcw class="w-5 h-5" strokeWidth={2.5} /> PLAY AGAIN
              </button>
            </div>
          </div>
        </div>
      </Show>
      <Show when={!isSetupComplete()}>
        <div class="absolute inset-0 bg-black/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div class="bg-[var(--surface-bg)] p-4 rounded-2xl w-full max-w-3xl overflow-hidden flex flex-col h-[480px]">
            <div class="text-center">
              <h2 class="text-2xl font-black text-[var(--cheerful-blue)] uppercase tracking-wide mb-4">
                Prepare Your Teams
              </h2>
              <div class="flex items-center justify-center gap-6 text-xl font-bold">
                <div
                  class={`flex flex-col items-center gap-2 ${
                    currentStep() >= 1
                      ? "text-[var(--cheerful-blue)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <div
                    class={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      currentStep() >= 1
                        ? "border-[var(--cheerful-blue)] bg-[var(--cheerful-blue)]/10"
                        : "border-[var(--border-light)]"
                    }`}
                  >
                    1
                  </div>
                  <span class="text-xs">Operations</span>
                </div>
                <div class="w-12 h-[2px] bg-[var(--border-light)] mb-5"></div>
                <div
                  class={`flex flex-col items-center gap-2 ${
                    currentStep() >= 2
                      ? "text-[var(--cheerful-blue)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <div
                    class={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      currentStep() >= 2
                        ? "border-[var(--cheerful-blue)] bg-[var(--cheerful-blue)]/10"
                        : "border-[var(--border-light)]"
                    }`}
                  >
                    2
                  </div>
                  <span class="text-xs">Difficulty</span>
                </div>
                <div class="w-12 h-[2px] bg-[var(--border-light)] mb-5"></div>
                <div
                  class={`flex flex-col items-center gap-2 ${
                    currentStep() >= 3
                      ? "text-[var(--cheerful-blue)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <div
                    class={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      currentStep() >= 3
                        ? "border-[var(--cheerful-blue)] bg-[var(--cheerful-blue)]/10"
                        : "border-[var(--border-light)]"
                    }`}
                  >
                    3
                  </div>
                  <span class="text-xs">Teams</span>
                </div>
              </div>
            </div>

            <div class="flex-1 pt-4 flex flex-col items-center justify-center">
              <Show when={currentStep() === 1}>
                <OnboardStep1
                  selectedOperations={settings.operations}
                  onToggle={toggleOperation}
                />
              </Show>
              <Show when={currentStep() === 2}>
                <OnboardStep2
                  selectedDifficulty={settings.difficulty}
                  onSelect={setDifficulty}
                />
              </Show>
              <Show when={currentStep() === 3}>
                <OnboardStep3
                  team1Name={settings.team1Name}
                  team2Name={settings.team2Name}
                  onTeam1Change={setTeam1Name}
                  onTeam2Change={setTeam2Name}
                />
              </Show>
            </div>

            <div class="flex justify-center gap-3 mt-6">
              <Show when={currentStep() > 1}>
                <button
                  onClick={handleBack}
                  class="px-8 py-3 flex items-center justify-center gap-3 cursor-pointer rounded-xl font-bold bg-[var(--surface-bg)] border border-[var(--border-light)] text-[var(--text-main)] transition-colors"
                >
                  <ArrowLeft class="w-5 h-5" strokeWidth={2.5} />
                  <span>BACK</span>
                </button>
              </Show>

              <button
                onClick={handleNext}
                disabled={isNextDisabled()}
                class={`px-10 py-3 rounded-xl font-bold text-white shadow-md transition-all ${
                  isNextDisabled()
                    ? "bg-[var(--cheerful-blue)]/60 cursor-not-allowed"
                    : "bg-[var(--cheerful-blue)] hover:opacity-90 cursor-pointer"
                }`}
              >
                <Show
                  when={currentStep() === 3}
                  fallback={
                    <div class="flex items-center justify-center gap-3">
                      <span>NEXT</span>
                      <ArrowRight class="w-5 h-5" strokeWidth={2.5} />
                    </div>
                  }
                >
                  <div class="flex items-center justify-center gap-3">
                    <Play class="w-5 h-5" fill="currentColor" strokeWidth={0} />
                    <span>START GAME</span>
                  </div>
                </Show>
              </button>
            </div>
          </div>
        </div>
      </Show>
      <audio
        ref={bgMusicRef}
        src="/src/assets/audio.mp3"
        loop
        muted={isMuted()}
      />
    </main>
  );
}
