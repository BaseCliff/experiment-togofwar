import { For, Show } from "solid-js";
import { A } from "@solidjs/router";
import { SendToBack } from "lucide-solid";
import { Motion } from "solid-motionone";

const GAMES = [
  {
    id: "tug-of-war",
    title: "Tug of war",
    description:
      "Review subjects in a fun way through a team question-and-answer format.",
    category: "ALL SUBJECTS",
    tags: [],
    bgClass: "bg-[var(--firey-red)]",
    route: "/tug-of-war",
    icon: SendToBack,
    image: "/src/assets/imgs/tug-of-war.png",
  },
];

export default function Home() {
  return (
    <main class="min-h-screen font-sans text-[var(--text-main)] bg-[var(--surface-bg)]">
      <div class="mx-auto w-full max-w-[1800px] p-8 2xl:p-12 overflow-hidden">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 2xl:gap-8">
          <For each={GAMES}>
            {(game, index) => (
              <Motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index() * 0.15,
                  easing: "ease-out",
                }}
              >
                <A
                  href={game.route}
                  class={`relative flex flex-col justify-between p-6 rounded-3xl text-white transition-transform hover:-translate-y-1 overflow-hidden min-h-[300px] 2xl:min-h-[360px] h-full ${game.bgClass}`}
                >
                  <Show when={game.image}>
                    <img
                      src={game.image}
                      alt={game.title}
                      class="absolute bottom-0 left-1/2 -translate-x-1/2 w-6/7 object-cover opacity-90 z-0 pointer-events-none"
                    />
                  </Show>
                  <div class="absolute inset-0 bg-gradient-to-r from-white/10 to-black/10 z-[5] pointer-events-none" />{" "}
                  <div class="flex flex-col h-full z-10 relative">
                    <div class="flex justify-between items-start">
                      <div class="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-black/20 flex items-center justify-center">
                        <Show when={game.icon}>
                          <game.icon
                            class="w-6 h-6 2xl:w-7 2xl:h-7 text-black/90"
                            strokeWidth={1.5}
                          />
                        </Show>
                      </div>
                      <div class="px-3 py-1.5 2xl:px-4 2xl:py-2 rounded-full text-black/90 bg-white/20 backdrop-blur-md border border-black/20 text-[10px] 2xl:text-xs font-bold tracking-wider uppercase">
                        {game.category}
                      </div>
                    </div>

                    <div class="mt-auto pt-6">
                      <h2 class="text-2xl 2xl:text-3xl font-bold mb-2 2xl:mb-3">
                        {game.title}
                      </h2>
                      <p class="text-sm 2xl:text-base text-white/90 leading-snug font-medium line-clamp-3">
                        {game.description}
                      </p>

                      <Show when={game.tags && game.tags.length > 0}>
                        <div class="mt-4 flex flex-wrap gap-2">
                          <For each={game.tags}>
                            {(tag) => (
                              <span class="px-3 py-1 2xl:px-4 2xl:py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs 2xl:text-sm font-semibold">
                                {tag}
                              </span>
                            )}
                          </For>
                        </div>
                      </Show>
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
