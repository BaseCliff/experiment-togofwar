import { lazy } from "solid-js";
import type { RouteDefinition } from "@solidjs/router";

import Home from "./pages/home";
import TugOfWar from "./pages/tug-of-war";
import MathematicsGame from "./pages/tug-of-war/mathematics";

export const routes: RouteDefinition[] = [
  {
    path: "/",
    component: Home,
  },
  {
    path: "/tug-of-war",
    component: TugOfWar,
  },
  {
    path: "/tug-of-war/mathematics",
    component: MathematicsGame,
  },
  {
    path: "**",
    component: lazy(() => import("./errors/404")),
  },
];
