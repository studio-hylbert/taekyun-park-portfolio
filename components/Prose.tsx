export default function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="max-w-[38rem] space-y-6 text-[1.125rem] leading-[1.75] text-ink-soft">
      {paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? "text-ink" : undefined}>
          {p}
        </p>
      ))}
    </div>
  );
}
