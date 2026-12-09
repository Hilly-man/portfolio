import { profile } from "@/data/profile";

/** Editorial band carrying the primary headline. Pure CSS animation. */
export function Marquee() {
  const phrases = profile.primaryHeadline.split(". ").map((p) => p.replace(/\.$/, ""));
  const sequence = [...phrases, ...phrases];

  return (
    <div className="relative overflow-hidden border-y border-line py-6 md:py-8" aria-label={profile.primaryHeadline}>
      <div className="flex w-max animate-marquee motion-reduce:animate-none" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {sequence.map((phrase, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span
                  className={
                    i % 2 === 1
                      ? "px-6 font-serif text-4xl italic text-fg-muted md:px-10 md:text-6xl"
                      : "px-6 text-4xl font-medium tracking-[-0.04em] md:px-10 md:text-6xl"
                  }
                >
                  {phrase}.
                </span>
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent-ink md:h-7 md:w-7" aria-hidden="true">
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}
