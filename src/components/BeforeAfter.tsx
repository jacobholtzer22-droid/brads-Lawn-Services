import Image from "next/image";
import { getImage } from "../../content/images";
import { beforeAfterPairs } from "../../content/gallery";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/Icons";

/**
 * Before / after pairs, side by side.
 *
 * Server component — no JS, no slider. A drag-slider looks clever but hides
 * half the evidence until the visitor discovers it; showing both frames at
 * once means the proof lands even on a fast scroll, and it degrades to two
 * stacked photos on mobile with no interaction to learn.
 *
 * Pairs come from content/gallery.ts, which is generated from the photo
 * manifest, so adding a pair there makes it appear here automatically.
 */
export function BeforeAfter({
  limit,
  heading = "Before and after",
  eyebrow = "The difference",
  intro = "The same property photographed before we started and after we finished.",
  filterLabel,
}: {
  limit?: number;
  heading?: string;
  eyebrow?: string;
  intro?: string;
  /** Restrict to one category, e.g. "Leaf Cleanup". */
  filterLabel?: string;
}) {
  const pairs = (
    filterLabel
      ? beforeAfterPairs.filter((p) => p.label === filterLabel)
      : beforeAfterPairs
  ).slice(0, limit ?? beforeAfterPairs.length);

  if (!pairs.length) return null;

  return (
    <section className="band bg-surface-tint">
      <div className="section">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-brand-700">{eyebrow}</p>
          <h2 className="display-2 mt-3 text-ink">{heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">{intro}</p>
        </Reveal>

        {/*
          Two-up on large screens whenever there is more than one pair. Full
          width, a portrait photo at its natural height made each card ~700px
          tall. A lone pair is capped at max-w-3xl for the same reason.
        */}
        <ul
          className={
            pairs.length > 1
              ? "mt-12 grid gap-6 lg:grid-cols-2"
              : "mt-12 max-w-3xl"
          }
        >
          {pairs.map((pair, i) => {
            const before = getImage(pair.before);
            const after = getImage(pair.after);
            if (!before || !after) return null;

            return (
              <Reveal as="li" key={pair.after} delay={(i % 2) * 70}>
                <div className="card flex h-full flex-col overflow-hidden p-3 sm:p-5">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4">
                    {[
                      { img: before, tag: "Before", tone: "bg-ink/80" },
                      { img: after, tag: "After", tone: "bg-brand-600" },
                    ].map(({ img, tag, tone }) => (
                      <figure key={tag} className="relative">
                        {/*
                          Fixed 4:5 frame for both halves. The photos arrive as
                          a mix of portrait and landscape; at natural size the
                          two halves rendered at different heights and the
                          portraits ran enormous. object-cover keeps the
                          subject centred.
                        */}
                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-brand-50">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            loading="lazy"
                            quality={62}
                            sizes="(min-width: 1024px) 24vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption
                          className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] sm:left-3 sm:top-3 sm:px-3 sm:text-xs font-bold uppercase tracking-wide text-white ${tone}`}
                        >
                          {tag}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <p className="mt-auto flex flex-wrap pt-4 items-center gap-x-3 gap-y-1 px-1 text-sm text-ink-muted">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                      {pair.label}
                    </span>
                    {after.alt}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>

        {limit && limit < beforeAfterPairs.length && (
          <Reveal className="mt-10">
            <a href="/gallery" className="btn-secondary">
              See the full gallery
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
