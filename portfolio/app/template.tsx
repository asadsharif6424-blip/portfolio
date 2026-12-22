import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
export default function Template({ children }: { children: ReactNode }) { return <Reveal>{children}</Reveal>; }
