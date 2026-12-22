"use client";
import { primary } from "@/components/ui";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="p-20 text-center"><p className="mb-5">Something went wrong.</p><button className={primary} onClick={reset}>Try again</button></div>;
}
