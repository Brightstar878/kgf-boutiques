export default function Marquee({
  items, className = "bg-lime text-ink", speed = 28, big = false,
}: { items: string[]; className?: string; speed?: number; big?: boolean }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={big ? "display text-[12vw] md:text-[9vw] px-6 leading-[1.05]" : "eyebrow px-6"}>{t}</span>
          <span aria-hidden className={big ? "text-[5vw]" : "text-xs"}>✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${big ? "py-2" : "py-3"} ${className}`} aria-label={items.join(", ")}>
      <div className="marquee-track flex w-max" style={{ ["--marquee-speed" as string]: `${speed}s` }} aria-hidden>
        {row}
        {row}
      </div>
    </div>
  );
}
