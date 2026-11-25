import Button from "../components/Button";
import Rich from "../components/Rich";
import { hero, stats } from "../data";

const color = {
  accent: "text-accent",
  faint: "text-faint",
  fg: "text-fg",
  muted: "text-muted",
  cursor: "inline-block h-[17px] w-[9px] bg-accent align-[-3px]",
};

export default function Home() {
  return (
    <section className="page flex flex-col gap-4">
      <div className="flex w-fit items-center gap-2.5 border border-line-strong px-3.5 py-2 font-mono text-[12px] text-soft">
        <span className="h-[7px] w-[7px] bg-accent" />
        {hero.status}
      </div>

      <div className="grid gap-4 md:grid-cols-[1.1fr_.9fr]">
        <div className="box flex flex-col justify-center">
          <h1 className="mb-6 text-[36px] font-bold leading-[1.05] tracking-[-.04em] md:mb-8 md:text-[48px] 2xl:text-[56px]">
            {hero.title} <em className="not-italic text-accent">{hero.accent}</em>
          </h1>
          <p className="max-w-[520px] whitespace-pre-line text-[17px] leading-[1.55] text-muted md:text-[20px]">
            <Rich text={hero.lede} />
          </p>
          <div className="mt-10 flex flex-col gap-3.5 md:flex-row">
            <Button primary href={hero.primary.href}>
              {hero.primary.label} <span className="font-mono text-[13px]">{hero.primary.suffix}</span>
            </Button>
            <Button href={hero.secondary.href}>
              {hero.secondary.label} <span className="font-mono text-[13px]">{hero.secondary.suffix}</span>
            </Button>
          </div>
          <div className="mt-10 flex flex-col gap-2 font-mono text-[12.5px] text-faint md:flex-row md:gap-7">
            {hero.meta.map((item) => (
              <span key={item} className="before:text-accent before:content-['›_']">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col overflow-hidden border border-line bg-surface">
          <div className="flex items-center gap-2 border-b border-line px-[18px] py-3.5">
            <i className="h-2.5 w-2.5 border border-line-strong" />
            <i className="h-2.5 w-2.5 border border-line-strong" />
            <i className="h-2.5 w-2.5 border border-line-strong" />
            <span className="ml-3 font-mono text-[12px] text-faint">{hero.terminalTitle}</span>
          </div>
          <pre className="flex-1 whitespace-pre-wrap p-[18px] font-mono text-[11.5px] leading-[1.75] text-soft md:px-6 md:pb-[26px] md:pt-[22px] md:text-[13.5px]">
            {hero.terminal.map((line, i) => (
              <div key={i} className="min-h-lh">
                {line.map(([c, text], j) => (
                  <span key={j} className={color[c]}>
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ value, unit, label }) => (
          <div key={label} className="border border-line bg-surface p-5 md:p-6">
            <b className="block text-[34px] font-medium leading-none tracking-[-.04em] md:text-[40px] 2xl:text-[56px]">
              {value}
              {unit && <sup className="relative top-1.5 ml-0.5 align-top text-[24px] leading-none text-accent">{unit}</sup>}
            </b>
            <span className="mt-3.5 block font-mono text-[12px] uppercase tracking-[.1em] text-faint">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
