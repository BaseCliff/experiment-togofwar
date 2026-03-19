import { Users } from "lucide-solid";

interface OnboardStep3Props {
  team1Name: string;
  team2Name: string;
  onTeam1Change: (name: string) => void;
  onTeam2Change: (name: string) => void;
}

export default function OnboardStep3(props: OnboardStep3Props) {
  return (
    <div class="w-full">
      <div class="text-center mb-8">
        <h3 class="text-xl font-extrabold text-[var(--text-heading)] mb-2">
          Teams
        </h3>
        <p class="text-sm font-medium text-[var(--text-muted)]">
          Enter the names of the competing teams
        </p>
      </div>

      <div class="flex items-center justify-between gap-4 w-full mx-auto h-[144px]">
        <div class="flex-1 flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 border-[var(--cheerful-blue)] bg-white shadow-sm h-full">
          <Users class="w-8 h-8 text-[var(--cheerful-blue)]" strokeWidth={2} />
          <span class="font-black text-sm text-[var(--text-heading)] uppercase tracking-wide">
            Team 1 (Blue)
          </span>
          <input
            type="text"
            placeholder="Team name"
            value={props.team1Name}
            onInput={(e) => props.onTeam1Change(e.currentTarget.value)}
            class="w-full mt-1 px-4 py-2 text-center text-sm font-bold border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--cheerful-blue)] focus:ring-2 focus:ring-[var(--cheerful-blue)]/20 transition-all text-[var(--text-main)]"
          />
        </div>

        <div class="font-black text-2xl text-[var(--cheerful-blue)] shrink-0 px-2">
          VS
        </div>

        <div class="flex-1 flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 border-[var(--firey-red)] bg-white shadow-sm h-full">
          <Users class="w-8 h-8 text-[var(--firey-red)]" strokeWidth={2} />
          <span class="font-black text-sm text-[var(--text-heading)] uppercase tracking-wide">
            Team 2 (Red)
          </span>
          <input
            type="text"
            placeholder="Team name"
            value={props.team2Name}
            onInput={(e) => props.onTeam2Change(e.currentTarget.value)}
            class="w-full mt-1 px-4 py-2 text-center text-sm font-bold border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--firey-red)] focus:ring-2 focus:ring-[var(--firey-red)]/20 transition-all text-[var(--text-main)]"
          />
        </div>
      </div>
    </div>
  );
}
