import { Trophy, Check, Clock, RotateCcw } from "lucide-solid";

interface SuccessModalProps {
  timeElapsed: number;
  ropePosition: number;
  team1Score: number;
  team2Score: number;
  team1Name: string;
  team2Name: string;
  onRestart: () => void;
}

export default function SuccessModal(props: SuccessModalProps) {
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

  const winnerName = () =>
    winnerId() === "team1"
      ? props.team1Name
      : winnerId() === "team2"
      ? props.team2Name
      : "It's a Tie!";
  const winningScore = () =>
    winnerId() === "team1"
      ? props.team1Score
      : winnerId() === "team2"
      ? props.team2Score
      : props.team1Score;

  return (
    <div class="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div class="absolute inset-0 bg-black/80 backdrop-blur-sm z-0"></div>

      <div class="relative z-10 w-full max-w-[500px] aspect-square rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center animate-in zoom-in duration-300">
        <video
          src={
            winnerId() === "team1"
              ? "/src/assets/vids/win_blue.mp4"
              : "/src/assets/vids/win_red.mp4"
          }
          class="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          autoplay
          loop
          muted
          playsinline
        />
        <div class="absolute inset-0 bg-black/60 z-10"></div>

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
            onClick={props.onRestart}
            class="flex cursor-pointer items-center gap-2 px-8 py-3 bg-[#0088cc] text-white rounded-xl font-black text-sm hover:bg-[#0077b3] transition-colors shadow-lg active:scale-95 uppercase tracking-wide"
          >
            <RotateCcw class="w-5 h-5" strokeWidth={2.5} /> PLAY AGAIN
          </button>
        </div>
      </div>
    </div>
  );
}
