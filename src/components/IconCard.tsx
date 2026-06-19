import * as Icons from "lucide-react";
import type { Feature } from "@/types";

export function IconCard({ item }: { item: Feature }) {
  const Icon = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
  return <article className="card group"><div className="mb-5 grid size-12 place-items-center rounded-2xl bg-cream text-leaf transition group-hover:bg-leaf group-hover:text-white">{Icon && <Icon className="size-5" />}</div><h3 className="font-serif text-xl text-pine">{item.title}</h3><p className="mt-2 text-sm leading-6 text-ink/60">{item.description}</p></article>;
}
