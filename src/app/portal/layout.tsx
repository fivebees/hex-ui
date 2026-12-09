import { Funnel_Display } from "next/font/google";
import type { ReactNode } from "react";
import "../../themes/fivebees.css";
import "../../themes/honey.css";
import "../../themes/solver.css";
import "../../portal/portal.css";

const funnel = Funnel_Display({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-funnel",
});

export default function PortalLayout({ children }: { children: ReactNode }) {
  return <div className={funnel.variable}>{children}</div>;
}
