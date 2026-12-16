import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { Sk } from "./ui";
import { useSetup } from "../lib/queries";
import { setDisplayTz } from "../lib/format";
import { keepOldLook } from "../lib/theme";

/** Sends a workspace that hasn't finished setup to /setup before any screen loads. */
export function SetupGate({ children }: { children: ReactNode }) {
  const setup = useSetup();
  if (setup.isPending) return <div className="pl-gate" aria-busy="true"><Sk w={220} h={28} /></div>;
  if (setup.data && !setup.data.completed) return <Navigate to="/setup" replace />;
  // Every screen formats dates in the workspace's zone; set it before they render.
  if (setup.data) setDisplayTz(setup.data.workspace.timeZone);
  // A workspace from before the wallpaper looks keeps the look it had in a browser that never changed it.
  if (setup.data) keepOldLook(setup.data.workspace.createdAt);
  return children;
}
