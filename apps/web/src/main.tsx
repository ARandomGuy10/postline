import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { APP_NAME } from "@postline/shared";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/geist";
import "./styles/themes.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/glass.css";
import { Shell } from "./components/layout/Shell";
import { Toaster } from "./components/ui";
import { Today } from "./screens/Today";
import { Review } from "./screens/Review";
import { Board } from "./screens/Board";
import { Studio } from "./screens/Studio";
import { Placeholder } from "./screens/Placeholder";
import { Settings } from "./screens/Settings";
import { initAppearance } from "./lib/theme";
import { Setup } from "./screens/Setup";
import { SetupGate } from "./components/SetupGate";

document.title = APP_NAME;
initAppearance();

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: true, staleTime: 15_000 } },
});

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/p/all/today" replace /> },
  {
    path: "/p/:slug",
    element: (
      <SetupGate>
        <Shell />
      </SetupGate>
    ),
    children: [
      { index: true, element: <Navigate to="today" replace /> },
      { path: "today", element: <Today /> },
      { path: "review", element: <Review /> },
      { path: "board", element: <Board /> },
      { path: "studio", element: <Studio /> },
      { path: "calendar", element: <Placeholder title="Calendar" milestone={5} what="A week view of what's scheduled and posted, with your scheduler's free slots." /> },
      { path: "results", element: <Placeholder title="Results" milestone={6} what="How each post did, weekly impressions per project, and the learnings behind them." /> },
      { path: "settings", element: <Settings /> },
    ],
  },
  { path: "/setup", element: <Setup /> },
  { path: "*", element: <Navigate to="/p/all/today" replace /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster />
    </QueryClientProvider>
  </StrictMode>,
);
