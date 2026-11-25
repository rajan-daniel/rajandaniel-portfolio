import PageHead from "../../components/PageHead";
import Tags from "../../components/Tags";
import { utilities } from "../../data";

export default function Utilities() {
  return (
    <section className="page flex flex-col gap-4">
      <PageHead title={utilities.title} intro={utilities.intro} className="pb-4" />

      {utilities.groups.map(({ label, items }) => (
        <div key={label} className="box grid items-baseline gap-3 md:grid-cols-[140px_1fr] md:gap-6">
          <div className="font-mono text-[12px] uppercase tracking-[.14em] text-accent">{label}</div>
          <Tags items={items} />
        </div>
      ))}
    </section>
  );
}
