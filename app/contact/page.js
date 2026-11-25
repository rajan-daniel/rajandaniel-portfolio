import Link from "next/link";
import Button from "../../components/Button";
import { contact } from "../../data";

export default function Contact() {
  return (
    <section className="page">
      <div className="border border-line bg-surface p-6 md:p-12">
        <h2 className="mb-12 max-w-[980px] text-balance text-[36px] font-bold leading-[1.05] tracking-[-.04em] md:text-[48px] 2xl:text-[56px]">
          {contact.title} <em className="inline-block not-italic text-accent">{contact.accent}</em>
        </h2>
        <div className="flex flex-wrap items-center gap-[18px]">
          <a
            href={`mailto:${contact.email}`}
            className="border-b border-accent pb-1.5 font-mono text-[15px] text-fg md:text-[22px]"
          >
            {contact.email}
          </a>
          <Button primary href={`mailto:${contact.email}`}>
            {contact.send.label} <span className="font-mono text-[13px]">{contact.send.hint}</span>
          </Button>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-6 gap-y-4 font-mono text-[13px] text-muted md:flex-nowrap md:gap-7">
          {contact.socials.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="before:text-accent before:content-['↗_']"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
