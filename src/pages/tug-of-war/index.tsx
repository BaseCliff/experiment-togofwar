import { For, Show } from "solid-js";
import { A } from "@solidjs/router";
import { Motion } from "solid-motionone";
import { Calculator } from "lucide-solid";

const SUBJECTS = [
  {
    id: "mathematics",
    title: "Mathematics",
    description: "Tests on quick calculation, algebra and geometry.",
    bgClass: "bg-[var(--spicy-orange)]",
    route: "/tug-of-war/mathematics",
    icon: Calculator,
  },
];

export default function TugOfWar() {
  return (
    <main class="min-h-screen font-sans text-[var(--text-main)] bg-[var(--surface-bg)]">
      <div class="mx-auto w-full max-w-screen-2xl p-8 2xl:p-12 overflow-hidden">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 2xl:gap-10">
          <For each={SUBJECTS}>
            {(subject, index) => (
              <Motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index() * 0.1,
                  easing: "ease-out",
                }}
              >
                <A
                  href={subject.route}
                  class={`relative flex flex-col justify-between p-6 2xl:p-8 rounded-3xl text-white transition-transform hover:-translate-y-1 overflow-hidden min-h-[300px] 2xl:min-h-[360px] h-full ${subject.bgClass}`}
                >
                  <div class="absolute inset-0 bg-gradient-to-r from-white/10 to-black/10 z-[5] pointer-events-none" />{" "}
                  <div class="flex flex-col h-full z-10 relative">
                    <div class="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-black/20 flex items-center justify-center">
                      <Show when={subject.icon}>
                        <subject.icon
                          class="w-6 h-6 2xl:w-7 2xl:h-7 text-black/90"
                          strokeWidth={1.5}
                        />
                      </Show>
                    </div>
                    <div class="mt-auto">
                      <h2 class="text-2xl 2xl:text-3xl font-bold mb-2">
                        {subject.title}
                      </h2>
                      <p class="text-sm 2xl:text-base text-white/90 leading-snug font-medium line-clamp-3">
                        {subject.description}
                      </p>
                    </div>
                  </div>
                </A>
              </Motion.div>
            )}
          </For>
        </div>
      </div>
    </main>
  );
}
