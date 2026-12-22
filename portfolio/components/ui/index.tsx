import type { ReactNode } from "react";

export const btn = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60";
export const primary = `${btn} bg-gradient-to-r from-blue to-violet text-bg hover:brightness-110`;
export const ghost = `${btn} glass !rounded-full hover:border-blue`;

export function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-muted">{intro}</p>
      <div className="mt-12">{children}</div>
    </div>
  );
}
export const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="glass lift p-6"><h2 className="mb-3 text-lg font-semibold">{title}</h2><div className="text-muted">{children}</div></section>
);
export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">{items.map((i) => <li key={i} className="rounded-full border border-white/10 px-3 py-1 text-sm text-ink">{i}</li>)}</ul>
);
