import Image from "next/image";

const purposeItems = [
  {
    id: "mission",
    title: "Our Mission",
    statement:
      "To turn compassion into meaningful action by addressing the needs of underserved communities.",
    description:
      "Through education, healthcare, food support and social welfare, we work to make essential support more accessible — because every individual deserves dignity and opportunity.",
    tags: [
      "Education",
      "Healthcare",
      "Food Support",
      "Social Welfare",
    ],
    icon: "/images/icons/mission-icon.png",
  },
  {
    id: "vision",
    title: "Our Vision",
    statement:
      "A society where compassion leads to action, opportunities are accessible to all, and every individual can live with dignity, security and hope.",
    description:
      "We envision communities where children pursue education, families access healthcare and food support, and kindness becomes a collective responsibility.",
    tags: [
      "Dignity",
      "Security",
      "Hope",
      "Inclusion",
    ],
    icon: "/images/icons/vision-icon.png",
  },
] as const;

export default function MissionVisionSection() {
  return (
    <section
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
      className="
        relative isolate w-full
        overflow-hidden scroll-mt-8
        bg-primary pt-6
        pb-[clamp(1.5rem,3vw,3rem)]
      "
    >
      {/* Main section container */}
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-gutter
        "
      >
        {/* Section introduction */}
        <div
          className="
            mb-[clamp(1.5rem,2.5vw,2.5rem)]
            grid items-end gap-5
            lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]
            lg:gap-12
          "
        >
          <div className="min-w-0">
            {/* Section label */}
            <p
              className="
                mb-4 flex items-center gap-3
                text-xs font-semibold uppercase
                tracking-[0.25em] text-background
                sm:text-sm
              "
            >
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-accent"
              />

              Our Purpose
            </p>

            {/* Section heading */}
            <h2
              id="mission-vision-heading"
              className="
                text-[clamp(1.875rem,3.2vw,3.5rem)]
                font-bold leading-[1.15]
                tracking-tight text-background
              "
            >
              Mission &amp; Vision
            </h2>
          </div>

          {/* Supporting description */}
          <p
            className="
              max-w-[28rem]
              font-serif italic
              text-[clamp(1rem,1.4vw,1.5rem)]
              leading-relaxed text-background
              lg:justify-self-end
            "
          >
            Guided by humanity, dignity and social
            responsibility.
          </p>
        </div>

        {/* Mission and Vision cards */}
        <div
          className="
            grid grid-cols-1
            gap-[clamp(1rem,2vw,2rem)]
            md:grid-cols-2
          "
        >
          {purposeItems.map((item) => (
            <article
              key={item.id}
              aria-labelledby={`${item.id}-heading`}
              className="
                flex min-w-0 flex-col
                rounded-card bg-background
                p-[clamp(1.2rem,2.56vw,3rem)]
                shadow-card
              "
            >
              {/* Circular icon */}
              <div
                className="
                  relative flex shrink-0
                  items-center justify-center
                  size-[clamp(2.6rem,3.6vw,4.2rem)]
                  rounded-full bg-accent
                "
              >
                <Image
                  src={item.icon}
                  alt=""
                  fill
                  sizes="68px"
                  className="object-contain p-[20%]"
                />
              </div>

              {/* Card heading */}
              <h3
                id={`${item.id}-heading`}
                className="
                  mt-[clamp(1.2rem,2vw,2.2rem)]
                  text-[clamp(1.25rem,1.6vw,1.8rem)]
                  font-bold leading-tight
                  text-foreground
                "
              >
                {item.title}
              </h3>

              {/* Mission or Vision statement */}
              <p
                className="
                  mt-[clamp(0.8rem,1.2vw,1.6rem)]
                  font-serif italic
                  text-[clamp(1rem,1.2vw,1.3rem)]
                  leading-relaxed text-primary
                "
              >
                {item.statement}
              </p>

              {/* Detailed description */}
              <p
                className="
                  mt-4
                  text-[clamp(0.9375rem,1vw,1.125rem)]
                  leading-relaxed text-muted
                "
              >
                {item.description}
              </p>

              {/* Purpose categories */}
              <ul
                aria-label={`${item.title} focus areas`}
                className="
                  mt-auto flex flex-wrap
                  gap-2
                  pt-[clamp(1.2rem,1.6vw,1.6rem)]
                "
              >
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="
                      rounded-full
                      border border-accent/70
                      bg-background-alt
                      px-3 py-1.5
                      text-sm leading-snug
                      text-foreground
                    "
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div
          className="
            mx-auto
            mt-[clamp(1.5rem,3vw,3rem)]
            max-w-[65rem] text-center
          "
        >
          {/* Decorative golden line */}
          <span
            aria-hidden="true"
            className="
              mx-auto mb-4 block
              h-px w-16 bg-accent
            "
          />

          <p
            className="
              font-serif italic
              text-[clamp(1.125rem,1.5vw,1.75rem)]
              leading-relaxed text-background
              text-balance
            "
          >
            With a mission rooted in humanity, dignity
            and social responsibility, we continue to
            bring care, hope and support to communities.
          </p>
        </div>
      </div>
    </section>
  );
}