import { profile } from "@/data/profile";
import { resumeEducation, type ResumeVariant } from "@/data/resumes";

/**
 * A printable, paper-style resume. Always light (like a real document),
 * independent of the site theme, and sized for A4 when printed.
 */
export function ResumeSheet({ resume }: { resume: ResumeVariant }) {
  const site = profile.siteUrl.includes("localhost")
    ? undefined
    : profile.siteUrl;
  const contacts = [
    profile.location,
    profile.email,
    site?.replace(/^https?:\/\//, ""),
    profile.social.linkedin?.replace(/^https?:\/\/(www\.)?/, ""),
    profile.social.github?.replace(/^https?:\/\/(www\.)?/, ""),
  ].filter((v): v is string => Boolean(v));

  return (
    <article
      className="resume-sheet mx-auto w-full max-w-[52rem] bg-white px-7 py-9 text-[#1b1c1a] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/5 sm:px-12 sm:py-12 print:max-w-none print:p-0 print:shadow-none print:ring-0"
      aria-label={`${profile.name} — ${resume.title} resume`}
    >
      {/* Header */}
      <header className="border-b-2 border-[#1b1c1a] pb-5">
        <h1 className="text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.4rem]">
          {profile.name}
        </h1>
        <p className="mt-2 text-[1.05rem] font-medium text-[#3d6200]">
          {resume.title}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.82rem] text-[#55584f]">
          {contacts.map((c, i) => (
            <span key={c} className="flex items-center gap-3">
              {i > 0 ? (
                <span aria-hidden="true" className="text-[#b0b2aa]">
                  •
                </span>
              ) : null}
              {c}
            </span>
          ))}
        </p>
      </header>

      <Section title="Summary">
        <p className="text-[0.9rem] leading-relaxed text-[#33352f]">
          {resume.summary}
        </p>
      </Section>

      <Section title="Skills">
        <dl className="grid gap-y-1.5 text-[0.86rem]">
          {resume.skills.map((s) => (
            <div
              key={s.label}
              className="grid gap-x-3 sm:grid-cols-[7.5rem_1fr] print:grid-cols-[7.5rem_1fr]"
            >
              <dt className="font-semibold">{s.label}</dt>
              <dd className="text-[#33352f]">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience">
        <div className="space-y-4">
          {resume.experience.map((e) => (
            <div key={e.title + e.organization} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[0.95rem] font-semibold">
                  {e.title}{" "}
                  <span className="font-normal text-[#55584f]">
                    — {e.organization}
                  </span>
                </h3>
                {e.period ? (
                  <span className="text-[0.8rem] text-[#55584f]">
                    {e.period}
                  </span>
                ) : null}
              </div>
              {e.context ? (
                <p className="mt-0.5 text-[0.8rem] italic text-[#55584f]">
                  {e.context}
                </p>
              ) : null}
              <Bullets items={e.bullets} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Selected Projects">
        <div className="space-y-4">
          {resume.projects.map((p) => (
            <div key={p.name} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[0.95rem] font-semibold">{p.name}</h3>
                <span className="text-[0.75rem] uppercase tracking-[0.08em] text-[#55584f]">
                  {p.status}
                </span>
              </div>
              <p className="mt-0.5 text-[0.8rem] text-[#55584f]">
                <span className="font-medium text-[#33352f]">Role:</span>{" "}
                {p.role}
                <span aria-hidden="true" className="mx-2 text-[#b0b2aa]">
                  |
                </span>
                <span className="font-mono text-[0.72rem] text-[#3d6200]">
                  {p.stack}
                </span>
              </p>
              <Bullets items={p.bullets} />
            </div>
          ))}
        </div>
      </Section>

      {resume.additional.length > 0 ? (
        <Section title="Additional Projects & Explorations">
          <ul className="grid gap-x-8 gap-y-2 text-[0.84rem] sm:grid-cols-2 print:grid-cols-2">
            {resume.additional.map((a) => (
              <li key={a.name} className="break-inside-avoid">
                <span className="font-semibold">{a.name}</span>{" "}
                <span className="text-[0.7rem] uppercase tracking-[0.08em] text-[#55584f]">
                  · {a.status}
                </span>
                <span className="block leading-snug text-[#33352f]">
                  {a.note}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title="Education">
        <div className="space-y-3">
          {resumeEducation.map((e) => (
            <div key={e.organization}>
              <h3 className="text-[0.95rem] font-semibold">
                {e.organization}{" "}
                <span className="font-normal text-[#55584f]">— {e.title}</span>
              </h3>
              {e.bullets.length > 0 ? <Bullets items={e.bullets} /> : null}
            </div>
          ))}
        </div>
      </Section>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h2 className="mb-2.5 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1b1c1a]">
        {title}
        <span aria-hidden="true" className="h-px flex-1 bg-[#dcdcd4]" />
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 space-y-1 text-[0.86rem] leading-relaxed text-[#33352f]">
      {items.map((b) => (
        <li
          key={b}
          className="relative pl-4 before:absolute before:left-0 before:top-[0.62em] before:h-1 before:w-1 before:rounded-full before:bg-[#3d6200]"
        >
          {b}
        </li>
      ))}
    </ul>
  );
}
