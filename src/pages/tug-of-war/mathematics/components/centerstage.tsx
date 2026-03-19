import { Show } from "solid-js";
import { Timer } from "lucide-solid";

interface CenterStageProps {
  timeElapsed: number;
  ropePosition: number;
  team1Score: number;
  team2Score: number;
  team1Name: string;
  team2Name: string;
  gameState: "playing" | "finished";
}

export default function CenterStage(props: CenterStageProps) {
  const formattedTime = () => {
    const mins = Math.floor(props.timeElapsed / 60);
    const secs = props.timeElapsed % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const winnerId = () => {
    if (props.ropePosition <= -100) return "team1";
    if (props.ropePosition >= 100) return "team2";
    if (props.team1Score > props.team2Score) return "team1";
    if (props.team2Score > props.team1Score) return "team2";
    return "tie";
  };

  return (
    <div class="w-full h-full flex flex-col relative rounded-3xl overflow-hidden bg-[#f4f5f7] p-4 gap-4">
      <div class="px-6 pt-2 pb-1 flex justify-between items-center z-10">
        <div class="text-center">
          <p class="text-sm font-bold text-[var(--text-heading)] mb-1">
            {props.team1Name}
          </p>
          <p class="text-4xl font-black text-[var(--cheerful-blue)] leading-none">
            {props.team1Score}
          </p>
        </div>
        <div class="flex items-center gap-2 font-black text-2xl text-[var(--cheerful-blue)]">
          <Timer class="w-6 h-6" strokeWidth={3} />
          <span class="tracking-widest">{formattedTime()}</span>
        </div>
        <div class="text-center">
          <p class="text-sm font-bold text-[var(--text-heading)] mb-1">
            {props.team2Name}
          </p>
          <p class="text-4xl font-black text-[var(--cheerful-blue)] leading-none">
            {props.team2Score}
          </p>
        </div>
      </div>

      <div class="flex-1 relative flex items-center justify-center overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-100">
        <Show when={props.gameState === "playing"}>
          <div class="absolute inset-y-0 left-1/2 w-[2px] bg-transparent border-l-2 border-dashed border-gray-400 -translate-x-1/2 z-20 pointer-events-none"></div>
          <div
            class="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out z-10"
            style={{ transform: `translateX(${props.ropePosition}px)` }}
          >
            <video
              src="/src/assets/vids/main.mp4"
              class="w-full object-contain pointer-events-none"
              autoplay
              loop
              muted
              playsinline
            />
          </div>
        </Show>
        <Show when={props.gameState === "finished"}>
          <video
            src={
              winnerId() === "team1"
                ? "/src/assets/vids/win_blue.mp4"
                : "/src/assets/vids/win_red.mp4"
            }
            class="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            autoplay
            loop
            muted
            playsinline
          />
        </Show>
      </div>
    </div>
  );
}
