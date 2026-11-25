import Link from "next/link";
import PageHead from "../../components/PageHead";
import Tags from "../../components/Tags";
import { projects } from "../../data";

export default function Projects() {
  return (
    <section className="page flex flex-col gap-4">
      <PageHead title={projects.title} intro={projects.intro} className="pb-4" />

      {projects.items.map(({ name, text, tags, year, href }, i) => (
        <Link
          key={name}
          href={href}
          className="grid grid-cols-[36px_1fr_30px] items-center gap-3 border border-line bg-surface px-5 py-6 md:grid-cols-[64px_1fr_300px_70px_40px] md:gap-5 md:px-8"
        >
          <span className="font-mono text-[13px] text-accent">P.{String(i + 1).padStart(2, "0")}</span>
          <h4 className="text-[21px] font-medium tracking-[-.025em] md:text-[26px]">
            {name}
            <small className="mt-1 block font-sans text-[15px] font-normal tracking-normal text-muted">{text}</small>
          </h4>
          <Tags items={tags} className="hidden md:flex" />
          <span className="hidden text-right font-mono text-[13px] text-faint md:block">{year}</span>
          <span className="text-right font-mono text-muted">→</span>
        </Link>
      ))}
    </section>
  );
}
