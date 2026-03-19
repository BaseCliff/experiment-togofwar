import { For } from "solid-js";
import { Plus, Minus, X, Divide } from "lucide-solid";

interface OnboardStep1Props {
  selectedOperations: string[];
  onToggle: (operation: string) => void;
}

const OPERATIONS = [
  { id: "addition", label: "Addition", icon: Plus },
  { id: "subtraction", label: "Subtraction", icon: Minus },
  { id: "multiplication", label: "Multiplication", icon: X },
  { id: "division", label: "Division", icon: Divide },
];

export default function OnboardStep1(props: OnboardStep1Props) {
  return (
    <div class="w-full">
      <div class="text-center mb-8">
        <h3 class="text-xl font-extrabold text-[var(--text-heading)] mb-2">
          Operations
        </h3>
        <p class="text-sm font-medium text-[var(--text-muted)]">
          Select one or more operations
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mx-auto">
        <For each={OPERATIONS}>
          {(op) => {
            const isSelected = () => props.selectedOperations.includes(op.id);

            return (
              <button
                onClick={() => props.onToggle(op.id)}
                class={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  isSelected()
                    ? "border-[var(--cheerful-blue)] bg-[var(--cheerful-blue)]/10"
                    : "border-transparent bg-gray-50 hover:bg-gray-100 hover:border-gray-200"
                }`}
              >
                {" "}
                <div
                  class={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected()
                      ? "bg-[var(--cheerful-blue)] text-white"
                      : "bg-white border border-[var(--border-light)] text-[var(--text-main)] shadow-sm"
                  }`}
                >
                  <op.icon class="w-5 h-5" strokeWidth={3} />
                </div>
                <span
                  class={`font-bold text-base ${
                    isSelected()
                      ? "text-[var(--text-heading)]"
                      : "text-[var(--text-main)]"
                  }`}
                >
                  {op.label}
                </span>
              </button>
            );
          }}
        </For>
      </div>
    </div>
  );
}
