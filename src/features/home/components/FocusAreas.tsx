const focusAreas = [
  {
    id: "education",
    title: "Mission Vidya",
    description: [
      "School Bags, Books &",
      "Learning Support.",
    ],
    icon: (
      <>
        <path d="M12 7v14" />
        <path d="M3 5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z" />
      </>
    ),
  },
  {
    id: "medical",
    title: "Medical Camp",
    description: [
      "Health Check-ups, Screenings",
      "& Medical Assistance.",
    ],
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </>
    ),
  },
  {
    id: "food",
    title: "Food Seva",
    description: [
      "Meals & Food Distribution",
      "for Those in Need.",
    ],
    icon: (
      <>
        <path d="M3 12h18a9 9 0 0 1-18 0Z" />
        <path d="M8 21h8" />
        <path d="M8 3c2 2-2 4 0 6" />
        <path d="M12 3c2 2-2 4 0 6" />
        <path d="M16 3c2 2-2 4 0 6" />
      </>
    ),
  },
  {
    id: "culture",
    title: "Temple Welfare",
    description: [
      "Supporting Temple Services",
      "& Spiritual Activities.",
    ],
    icon: (
      <>
        <path d="M12 2c-1 3-4 5-4 8a4 4 0 0 0 8 0c0-3-3-5-4-8Z" />
        <path d="M3 16h18a9 9 0 0 1-18 0Z" />
        <path d="M8 22h8" />
      </>
    ),
  },
] as const;

export default function FocusAreas() {
  return (
   <section
  aria-label="Our focus areas"
  className="w-full bg-background"
>
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-3 py-4
          sm:px-4
          xl:px-5
        "
      >
        <ul
          className="
            grid w-full grid-cols-1
            gap-y-4
            min-[480px]:grid-cols-2
            xl:grid-cols-4
            xl:gap-y-0
          "
        >
          {focusAreas.map((area) => (
            <li
              key={area.id}
              className="
                flex min-w-0 items-start
                justify-start
                gap-3 px-3 py-2
                xl:gap-[clamp(0.75rem,1vw,1.25rem)]
                xl:px-[clamp(0.75rem,1vw,1.25rem)]
                xl:border-r xl:border-border
                xl:last:border-r-0
              "
            >
              {/* Focus area icon */}
              <div
                className="
                  flex shrink-0 self-center
                  items-center justify-center
                  rounded-full bg-primary
                  text-background
                  size-[clamp(2.75rem,3.2vw,3.75rem)]
                "
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {area.icon}
                </svg>
              </div>

              {/* Focus area content */}
              <div className="min-w-0 flex-1">
                <h3
                  className="
                    font-bold leading-snug
                    text-secondary
                    text-[clamp(1rem,1.1vw,1.25rem)]
                    wrap-break-word
                  "
                >
                  {area.title}
                </h3>

                <p
                  className="
                    mt-1 leading-[1.5]
                    text-muted
                    text-[clamp(0.875rem,0.9vw,1rem)]
                    wrap-break-word
                  "
                >
                  <span className="block">
                    {area.description[0]}
                  </span>

                  <span className="block">
                    {area.description[1]}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}