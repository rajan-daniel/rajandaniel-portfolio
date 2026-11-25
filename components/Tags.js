export default function Tags({ items, className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <span
          key={item}
          className="border border-line-strong bg-surface-2 px-2.5 py-[5px] font-mono text-[12px] text-faint"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
