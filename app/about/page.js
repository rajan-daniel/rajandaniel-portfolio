import Image from "next/image";
import Facts from "../../components/Facts";
import Prose from "../../components/Prose";
import Tags from "../../components/Tags";
import { about } from "../../data";

export default function About() {
  const { photo, facts, bio, skills, education } = about;

  return (
    <section className="page grid items-start gap-4 md:grid-cols-[.78fr_1.22fr]">
      <div>
        <div className="relative aspect-[9/16] overflow-hidden border border-line bg-surface">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 821px) 40vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
        <span className="block bg-accent px-[18px] py-[9px] font-mono text-[11.5px] font-medium uppercase tracking-[.06em] text-black">
          {photo.caption}
        </span>
        <Facts items={facts} className="border-t-0" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="box">
          <Prose paragraphs={bio} lead={false} />
        </div>

        <div className="box">
          <div className="border-b border-line pb-4">
            <div className="font-mono text-[12px] uppercase tracking-[.14em] text-soft">{skills.title}</div>
          </div>
          {skills.groups.map(({ label, items }) => (
            <div key={label} className="mt-8">
              <h3 className="font-mono text-[12px] font-bold uppercase tracking-[.14em] text-accent">{label}</h3>
              <Tags items={items} className="mt-4" />
            </div>
          ))}
        </div>

        <div className="box">
          <div className="border-b border-line pb-4">
            <div className="font-mono text-[12px] uppercase tracking-[.14em] text-soft">{education.title}</div>
          </div>
          {education.items.map(({ name, year, tags }) => (
            <div key={name} className="mt-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-bold text-muted">{name}</h3>
                <span className="shrink-0 font-mono text-[12px] text-faint">{year}</span>
              </div>
              {tags && <Tags items={tags} className="mt-3" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
