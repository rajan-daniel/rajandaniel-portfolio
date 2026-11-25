import Link from "next/link";
import PageHead from "../../components/PageHead";
import { writing } from "../../data";

export default function Writing() {
  return (
    <section className="page flex flex-col gap-4">
      <PageHead title={writing.title} className="pb-4" />

      {writing.posts.map(({ date, title, time, href }) => (
        <Link
          key={href}
          href={href}
          className="grid grid-cols-[1fr_24px] items-baseline gap-x-3 gap-y-1.5 border border-line bg-surface px-5 py-6 md:grid-cols-[140px_1fr_110px_30px] md:gap-6 md:px-8"
        >
          <span className="col-span-full font-mono text-[13px] text-faint md:col-auto">{date}</span>
          <h5 className="text-[20px] font-medium tracking-[-.02em] text-fg md:text-[24px]">{title}</h5>
          <span className="hidden text-right font-mono text-[12px] text-faint md:block">{time}</span>
          <span className="text-right font-mono text-accent">→</span>
        </Link>
      ))}
    </section>
  );
}
