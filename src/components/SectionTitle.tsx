export function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">{eyebrow}</p><h2 className={`section-title ${light ? "text-white" : ""}`}>{title}</h2>{text && <p className={`mt-4 leading-7 ${light ? "text-white/65" : "text-ink/60"}`}>{text}</p>}</div>;
}
