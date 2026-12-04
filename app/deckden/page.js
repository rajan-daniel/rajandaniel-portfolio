"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "../../components/Button";
import Facts from "../../components/Facts";
import PageHead from "../../components/PageHead";
import Prose from "../../components/Prose";
import Tags from "../../components/Tags";
import { deckden } from "../../data";

const corners = [
  "left-3.5 top-3.5 border-l-2 border-t-2",
  "right-3.5 top-3.5 border-r-2 border-t-2",
  "bottom-3.5 left-3.5 border-b-2 border-l-2",
  "bottom-3.5 right-3.5 border-b-2 border-r-2",
];

const arrow =
  "absolute top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center border border-line-strong bg-surface/80 font-mono text-[14px] text-accent hover:border-accent md:h-10 md:w-10 md:text-[16px]";

export default function DeckDen() {
  const { title, summary, tags, preview, facts, overview, links } = deckden;
  const [current, setCurrent] = useState(0);
  const total = preview.images.length;

  return (
    <section className="page flex flex-col gap-4">
      <PageHead title={title} intro={summary} className="pb-4" />

      <div className="box">
        <div className="mb-5 flex justify-between font-mono text-[11px] uppercase tracking-[.08em] text-faint">
          <span>{preview.label}</span>
          <span>
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <div className="relative aspect-video overflow-hidden border border-line-strong">
          {preview.images.map(({ src, alt }, i) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              loading={i === 0 ? "eager" : "lazy"}
              sizes="(min-width: 821px) 70vw, 100vw"
              className={`object-cover transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {corners.map((corner) => (
            <span key={corner} className={`absolute h-5 w-5 border-accent ${corner}`} />
          ))}
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => setCurrent((current - 1 + total) % total)}
            className={`${arrow} left-3.5`}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setCurrent((current + 1) % total)}
            className={`${arrow} right-3.5`}
          >
            →
          </button>
        </div>
      </div>

      <div className="grid items-start gap-4 md:grid-cols-[.78fr_1.22fr]">
        <Facts items={facts} />
        <div className="box">
          <Prose paragraphs={overview} />
          <Tags items={tags} className="my-8" />
          <div className="flex flex-col gap-3.5 md:flex-row">
            {links.map(({ label, href }, i) => (
              <Button key={label} primary={i === 0} href={href}>
                {label} <span className="font-mono text-[13px]">↗</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
