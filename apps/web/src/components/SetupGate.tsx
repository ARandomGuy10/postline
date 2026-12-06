import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { Sk } from "./ui";
import { useSetup } from "../lib/queries";

/** Sends a workspace that hasn't finished setup to /setup before any screen loads. */
export function SetupGate({ children }: { children: ReactNode }) {
  const setup = useSetup();
  if (setup.isPending) return <div className="pl-gate" aria-busy="true"><Sk w={220} h={28} /></div>;
  if (setup.data && !setup.data.completed) return <Navigate to="/setup" replace />;
  return children;
}
