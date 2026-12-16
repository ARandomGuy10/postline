import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { APP_NAME } from "@postline/shared";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/geist";
import "@fontsource-variable/jetbrains-mono";
import "./styles/themes.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/glass.css";
import "./styles/wallpaper.css";
import { Shell } from "./components/layout/Shell";
import { Wallpaper } from "./components/layout/Wallpaper";
import { Toaster } from "./components/ui";
import { Home } from "./screens/Home";
import { Review } from "./screens/Review";
import { Ideas } from "./screens/Ideas";
import { Library } from "./screens/Library";
import { Make } from "./screens/Make";
import { Plan } from "./screens/Plan";
import { Learn } from "./screens/Learn";
import { Moved } from "./screens/Moved";
import { MOVED } from "./lib/nav";
import { Settings } from "./screens/Settings";
import { initAppearance } from "./lib/theme";
import { Setup } from "./screens/Setup";
import { Connect } from "./screens/Connect";
import { SetupGate } from "./components/SetupGate";
import { CaptureRedirect } from "./components/capture/CaptureRedirect";

document.title = APP_NAME;
initAppearance();

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: true, staleTime: 15_000 } },
});

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/p/all/home" replace /> },
  {
    path: "/p/:slug",
    element: (
      <SetupGate>
        <Shell />
      </SetupGate>
    ),
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <Home /> },
      { path: "review", element: <Review /> },
      { path: "ideas", element: <Ideas /> },
      { path: "library", element: <Library /> },
      { path: "make", element: <Make /> },
      { path: "plan", element: <Plan /> },
      { path: "learn", element: <Learn /> },
      { path: "settings", element: <Settings /> },
      ...MOVED.map((section) => ({ path: section, element: <Moved section={section} /> })),
    ],
  },
  // The Android share sheet (manifest share_target) and the "Catch an idea" app shortcut land here.
  { path: "/capture", element: <CaptureRedirect /> },
  { path: "/setup", element: <Setup /> },
  { path: "/connect/:id", element: <Connect /> },
  { path: "*", element: <Navigate to="/p/all/home" replace /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Wallpaper />
      <RouterProvider router={router} />
      <Toaster />
    </QueryClientProvider>
  </StrictMode>,
);
