import { createSignal, For } from "solid-js";
import { X, Check } from "lucide-solid";

interface TeamPanelProps {
  teamName: string;
  color: "blue" | "red";
  score: number;
  question: string;
  onSubmitAnswer: (answer: number) => boolean;
}

export default function TeamPanel(props: TeamPanelProps) {
  const [currentInput, setCurrentInput] = createSignal("");
  const [feedback, setFeedback] = createSignal<"none" | "correct" | "wrong">(
    "none"
  );

  const handleKeyClick = (val: string) => {
    if (feedback() !== "none") {
      setFeedback("none");
      setCurrentInput(val);
    } else {
      setCurrentInput((prev) => prev + val);
    }
  };

  const handleClear = () => {
    setCurrentInput("");
    setFeedback("none");
  };

  const handleSubmit = () => {
    if (currentInput() === "") return;

    const isCorrect = props.onSubmitAnswer(Number(currentInput()));

    if (isCorrect) {
      setFeedback("correct");
    } else {
      setFeedback("wrong");
    }
    setTimeout(() => {
      setFeedback("none");
      setCurrentInput("");
    }, 500);
  };

  const theme = () =>
    props.color === "blue"
      ? { bg: "bg-[var(--cheerful-blue)]", text: "text-[var(--cheerful-blue)]" }
      : { bg: "bg-[var(--firey-red)]", text: "text-[var(--firey-red)]" };

  return (
    <div class="flex flex-col bg-white rounded-3xl shadow-sm border border-[var(--border-light)] overflow-hidden h-full">
      <div
        class={`${
          theme().bg
        } text-white px-6 py-4 flex justify-between items-center`}
      >
        <h3 class="font-bold text-lg">{props.teamName}</h3>
        <div class="bg-white text-black font-black w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-inner">
          {props.score}
        </div>
      </div>

      <div class="p-6 flex flex-col flex-1">
        <div
          class={`text-4xl font-black text-center mb-6 transition-colors duration-300 ${
            theme().text
          }`}
        >
          {props.question}
        </div>

        <div
          class={`w-full h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold mb-6 shadow-inner tracking-widest transition-colors duration-300 ${
            feedback() === "correct"
              ? "bg-green-100 border-green-500 text-green-700"
              : feedback() === "wrong"
              ? "bg-red-100 border-red-500 text-red-700"
              : "bg-gray-50 border-gray-200 text-[var(--text-heading)]"
          }`}
        >
          {currentInput() || <span class="text-gray-300">...</span>}
        </div>

        <div class="grid grid-cols-3 gap-3 flex-1">
          <For each={["1", "2", "3", "4", "5", "6", "7", "8", "9"]}>
            {(num) => (
              <button
                onClick={() => handleKeyClick(num)}
                class="bg-white border-2 border-gray-100 rounded-xl font-bold text-2xl text-[var(--text-heading)] shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center min-h-[60px] active:scale-95"
              >
                {num}
              </button>
            )}
          </For>

          <button
            onClick={handleClear}
            class="bg-[var(--firey-red)] rounded-xl flex items-center justify-center shadow-sm hover:opacity-90 text-white active:scale-95"
          >
            <X class="w-8 h-8" strokeWidth={3} />
          </button>

          <button
            onClick={() => handleKeyClick("0")}
            class="bg-white border-2 border-gray-100 rounded-xl font-bold text-2xl text-[var(--text-heading)] shadow-sm hover:bg-gray-50 flex items-center justify-center min-h-[60px] active:scale-95"
          >
            0
          </button>

          <button
            onClick={handleSubmit}
            class="bg-[var(--cheerful-blue)] rounded-xl flex items-center justify-center shadow-sm hover:opacity-90 text-white active:scale-95"
          >
            <Check class="w-8 h-8" strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}
