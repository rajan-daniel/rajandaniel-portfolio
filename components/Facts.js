import Link from "next/link";

export default function Facts({ items, className = "" }) {
  return (
    <div className={`border border-line bg-surface ${className}`}>
      {items.map(({ label, value, href }, i) => (
        <div
          key={label}
          className={`flex justify-between gap-4 border-line px-[18px] py-3.5 font-mono text-[12.5px] ${i ? "border-t" : ""}`}
        >
          <span className="text-[11.5px] uppercase tracking-[.1em] text-fg">{label}</span>
          {href ? (
            <Link href={href} target="_blank" rel="noreferrer" className="text-right text-faint hover:text-fg">
              {value}
            </Link>
          ) : (
            <b className="text-right font-normal text-faint">{value}</b>
          )}
        </div>
      ))}
    </div>
  );
}
