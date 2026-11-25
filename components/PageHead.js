export default function PageHead({ title, intro, className = "" }) {
  return (
    <div className={className}>
      <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.05] tracking-[-.035em] md:text-[48px]">
        {title}
      </h2>
      {intro && <p className="mt-6 max-w-[640px] text-[17px] leading-[1.55] text-muted md:text-[20px]">{intro}</p>}
    </div>
  );
}
