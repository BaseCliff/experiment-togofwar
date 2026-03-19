import { For } from "solid-js";
import { Lightbulb, Brain, Network } from "lucide-solid";

interface OnboardStep2Props {
  selectedDifficulty: "easy" | "medium" | "hard" | null;
  onSelect: (difficulty: "easy" | "medium" | "hard") => void;
}

const DIFFICULTIES = [
  { id: "easy", label: "Easy", icon: Lightbulb },
  { id: "medium", label: "Medium", icon: Brain },
  { id: "hard", label: "Hard", icon: Network },
] as const;

export default function OnboardStep2(props: OnboardStep2Props) {
  return (
    <div class="w-full">
      <div class="text-center mb-8">
        <h3 class="text-xl font-extrabold text-[var(--text-heading)] mb-2">
          Difficulty Level
        </h3>
        <p class="text-sm font-medium text-[var(--text-muted)]">
          Choose how challenging the math questions will be
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mx-auto">
        <For each={DIFFICULTIES}>
          {(diff) => {
            const isSelected = () => props.selectedDifficulty === diff.id;

            return (
              <button
                onClick={() => props.onSelect(diff.id)}
                class={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all cursor-pointer min-h-[140px] ${
                  isSelected()
                    ? "border-[var(--cheerful-blue)] bg-[var(--cheerful-blue)] text-white shadow-md"
                    : "border-transparent bg-gray-50 hover:bg-gray-100 hover:border-gray-200 text-[var(--text-main)]"
                }`}
              >
                <diff.icon
                  class={`w-8 h-8 ${
                    isSelected() ? "text-white" : "text-[var(--text-main)]"
                  }`}
                  strokeWidth={2}
                />
                <span class="font-bold text-lg">{diff.label}</span>
              </button>
            );
          }}
        </For>
      </div>
    </div>
  );
}
