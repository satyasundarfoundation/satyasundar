import Image from "next/image";

const focusAreas = [
  {
    id: "education",
    title: "Mission Vidya",
    description: [
      "School Bags, Books &",
      "Learning Support.",
    ],
    icon: "/images/icons/initiatives/mission-vidya.png",
  },
  {
    id: "medical",
    title: "Medical Camp",
    description: [
      "Health Check-ups, Screenings",
      "& Medical Assistance.",
    ],
    icon: "/images/icons/initiatives/medical-camp.png",
  },
  {
    id: "food",
    title: "Food Seva",
    description: [
      "Meals & Food Distribution",
      "for Those in Need.",
    ],
    icon: "/images/icons/initiatives/food-seva.png",
  },
  {
    id: "culture",
    title: "Temple Welfare",
    description: [
      "Supporting Temple Services",
      "& Spiritual Activities.",
    ],
    icon: "/images/icons/initiatives/temple-welfare.png",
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
                  relative shrink-0 self-center
                  overflow-hidden rounded-full
                  bg-background
                  size-[clamp(2.75rem,3.2vw,3.75rem)]
                "
              >
                <Image
                  src={area.icon}
                  alt=""
                  fill
                  sizes="60px"
                  className="rounded-full object-contain"
                />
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