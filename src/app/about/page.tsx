import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getFounder } from "@/features/about/services/founderService";
import { getInitiatives } from "@/features/initiatives/services/initiativeService";
import LatestNewsSection from "@/features/news/components/LatestNewsSection";
export const metadata = createPageMetadata({
  title: "Our Story",
  description: `Discover the story, founder and community initiatives of ${siteConfig.name}.`,
  path: "/about/",
});

const educationTimeline = [
  {
    year: "2023",
    description:
      "In 2023, Mission Vidya activities included school-support programmes in Hyderabad and other locations. On 17 June 2023, school bags and notebooks were distributed to approximately 1,200 students from eight schools in the Dhoolpet and Gangabowli areas. Educational materials were also distributed at G.H. Goshacut Government School in Hyderabad and schools in Neknampur. The initiative extended beyond Telangana, reaching students at Tuljapur Khurd Municipal School in Maharashtra, where 250 students received school bags and educational materials. Support was also extended to students at a government school in Manchirevula.",
  },
  {
    year: "2024",
    description:
      "In 2024, Mission Vidya continued across government schools in Hyderabad and surrounding areas. On 5 July, educational materials, including notebooks, school bags and uniforms, were distributed to students at schools in Goshamahal. On 8 July, school bags and notebooks were distributed at primary schools in Bandlaguda Jagir. Later, on 27 August, the initiative reached four villages in Shamshabad mandal, where around 1,000 students received school bags, notebooks and stationery.",
  },
  {
    year: "2025",
    description:
      "In 2025, Mission Vidya distributions continued at schools in Goshamahal and Begum Bazar during July. The programme also reached Government High School, Sitarambagh, and Government Primary School, Mallepally, in August, providing students with educational essentials.",
  },
  {
    year: "2026",
    description:
      "In 2026, the initiative continued across government schools in Goshamahal, reaching students in Goudmatam, Rampura and Lower Dhoolpet. School bags and stationery were distributed to support students in their educational journey.",
  },
];

function StoryHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="
        relative isolate mb-3 flex items-center gap-3
        overflow-hidden rounded-lg border-l-4 border-accent
        bg-linear-to-r from-secondary to-primary
        px-4 py-2.5 sm:px-5
        font-heading font-bold text-white
        text-[clamp(1.5rem,2.2vw,2rem)] leading-snug
      "
    >
      <span className="relative z-10 min-w-0">{children}</span>

      {/* Decorative olive ribbon pattern */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 overflow-hidden sm:w-40"
      >
        <span className="absolute -right-4 -top-12 h-40 w-12 rotate-[30deg] bg-white/10" />
        <span className="absolute right-10 -top-12 h-40 w-6 rotate-[30deg] bg-white/10" />
        <span className="absolute right-20 -top-12 h-40 w-1 rotate-[30deg] bg-accent/60" />
      </span>
    </h2>
  );
}

function StoryImage({
  src,
  alt,
  position = "right",
}: {
  src?: string;
  alt: string;
  position?: "left" | "right";
}) {
  if (!src) {
    return null;
  }

  const alignment =
    position === "left"
      ? "md:float-left md:mr-5 lg:mr-6"
      : "md:float-right md:ml-5 lg:ml-6";

  return (
    <figure
      className={`
        relative mb-2
        aspect-video w-full
        overflow-hidden rounded-xl
        bg-background-alt
        md:w-[42%] lg:w-[46%] md:max-w-[35.1rem]
        ${alignment}
      `}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 42vw, (max-width: 1279px) 46vw, 562px"
        className="object-cover object-center"
      />
    </figure>
  );
}

function StorySection({
  title,
  children,
  balanced = false,
}: {
  title: string;
  children: ReactNode;
  balanced?: boolean;
}) {
  return (
    <section className="border-b border-border py-3">
      <StoryHeading>{title}</StoryHeading>

      <div
        className={balanced
          ? "grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,46%)] md:gap-6 [&>figure]:md:col-start-2 [&>figure]:md:row-start-1 [&>figure]:md:w-full [&>figure]:md:mx-0 [&>figure]:mb-0 [&>div]:md:col-start-1 [&>div]:md:row-start-1 [&:not(:has(figure))>div]:md:col-span-2"
          : "flow-root [&>p+p]:mt-2 [&>aside]:mt-2"}
      >
        {children}
      </div>
    </section>
  );
}

export default async function AboutPage() {
  const [founder, initiatives] = await Promise.all([
    getFounder(),
    getInitiatives(),
  ]);

  const education = initiatives.find(
    (initiative) => initiative.category === "Education"
  );

  const healthcare = initiatives.find(
    (initiative) => initiative.category === "Healthcare"
  );

  const food = initiatives.find(
    (initiative) => initiative.category === "Food Support"
  );

  const temple = initiatives.find(
    (initiative) => initiative.category === "Martial Arts"
  );

  const community = initiatives.find(
    (initiative) => initiative.category === "Culture"
  );

  return (
    <main className="w-full bg-background">
      <div
        className="
          mx-auto w-full max-w-[1320px]
          px-gutter py-4
        "
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-2 text-sm"
        >
          <Link
            href="/"
            className="text-primary hover:underline"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-muted"
          >
            Our Story
          </span>
        </nav>

        {/* Page heading */}
        <div
          className="
            mb-3 flex items-center
            justify-center gap-4
          "
        >
          <span
            aria-hidden="true"
            className="h-px max-w-20 flex-1 bg-primary/30"
          />

          <h1
            className="
              font-heading font-bold text-primary
              text-[clamp(1.5rem,2.5vw,2rem)]
              text-center leading-tight
            "
          >
            Our Story
          </h1>

          <span
            aria-hidden="true"
            className="h-px max-w-20 flex-1 bg-primary/30"
          />
        </div>

        {/* Complete foundation story */}
        <div
          className="
            text-sm
            leading-[1.65] text-foreground
            wrap-break-word
          "
        >
          {/* Founder introduction */}
          <section
            className="
              grid items-center gap-3 border-b
              border-border pb-3 md:gap-6
              md:grid-cols-[minmax(0,32%)_minmax(0,1fr)]
            "
          >
            {founder?.image && (
              <figure
                className="
                  relative mx-auto mb-2
                  aspect-[4/5]
                  w-full max-w-[21.45rem]
                  overflow-hidden
                  rounded-t-[45%] rounded-b-xl
                  bg-primary
                  md:mb-0 md:w-full md:max-w-[24.375rem]
                "
              >
                <Image
                  src={founder.image}
                  alt={founder.imageAlt || founder.name}
                  fill
                  sizes="(max-width: 767px) 343px, (max-width: 1279px) 32vw, 390px"
                  className="object-cover object-top"
                />
              </figure>
            )}

            <div className={`min-w-0 md:text-base ${founder?.image ? "md:col-start-2" : "md:col-span-2"}`}>
            <h2
              className="
                font-heading font-bold text-primary
                text-[clamp(1.25rem,2vw,1.75rem)]
                leading-tight
              "
            >
              Thakur Gopal Singh
            </h2>

            <p
              className="
                mb-2 mt-1
                text-sm font-medium text-primary
              "
            >
              Founder &amp; Chairman
            </p>

            <div className="space-y-2">
              <p>
                Thakur Gopal Singh is the Founder and Chairman of
                Satya Sundar Helping Hands Foundation, established
                in 2023 with a commitment to supporting communities
                through education, healthcare, food assistance and
                social welfare.
              </p>

              <p>
                Through the Foundation, he has been associated with
                initiatives that address essential needs and create
                opportunities for individuals and families in
                underserved communities.
              </p>

              <p>
                The Foundation&apos;s work reflects a continued
                effort to support people through practical community
                initiatives, with a focus on education, access to
                healthcare, nourishment and the development of
                community spaces.
              </p>
            </div>
            </div>
          </section>

          {/* Mission Vidya */}
          <StorySection title="Mission Vidya">
            <StoryImage
              src={education?.image}
              alt={education?.imageAlt || "Mission Vidya"}
              position="right"
            />

            <p>
              Education is one of the central areas of the
              Foundation&apos;s work. Through Mission Vidya,
              Thakur Gopal Singh has supported schoolchildren
              by facilitating the distribution of school bags,
              notebooks, stationery and other educational
              essentials.
            </p>

            <p>
              The initiative aims to help students access the
              resources they need for their education and
              encourage them to continue learning.
            </p>

            {/* Year-wise education timeline */}
            <div className="pt-1">
              <div className="[&>div+div]:border-t [&>div+div]:border-border">
                {educationTimeline.map(
                  ({ year, description }) => (
                    <div
                      key={year}
                      className="
                        py-2
                      "
                    >
                      <div
                        className="
                          float-left mr-3 mb-1 w-fit min-w-[4.25rem]
                          bg-primary px-3 py-1
                          text-center text-sm
                          font-heading font-bold text-white
                          [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]
                        "
                      >
                        {year}
                      </div>

                      <p>{description}</p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Scholarship information */}
            <aside
              className="
                clear-both rounded-xl border-l-4 border-primary
                bg-primary/10 px-3 py-2
              "
            >
              <p>
                Alongside these school-support activities, Mission
                Vidya also includes scholarship assistance and
                educational support for students who need help
                continuing their studies.
              </p>

              <p className="mt-2">
                Through these efforts, the initiative seeks to make
                educational resources more accessible and encourage
                learning opportunities for children.
              </p>
            </aside>
          </StorySection>

          {/* Medical Camp */}
          <StorySection title="Medical Camp">
            <StoryImage
              src={healthcare?.image}
              alt={healthcare?.imageAlt || "Medical Camp"}
              position="left"
            />

            <p>
              Access to healthcare is another major focus of
              Thakur Gopal Singh&apos;s community initiatives.
              Through Satya Sundar Helping Hands Foundation,
              free medical camps have been organised to bring
              medical consultations, health check-ups and
              treatment support closer to communities.
            </p>

            <p>
              <strong className="font-semibold text-secondary">
                On 23 and 24 May 2025,
              </strong>{" "}
              the Foundation organised a two-day free mega
              medical camp at Ambedkar Bhavan, Rahimpura,
              Dhoolpet, Hyderabad.
            </p>

            <p>
              The camp offered consultations and health
              services across several medical specialities,
              including general medicine, ophthalmology, ENT,
              dermatology, gynaecology, paediatrics and
              orthopaedics.
            </p>

            <p>
              A cancer-screening facility for women was also
              made available, helping improve access to
              preventive healthcare and early screening.
            </p>

            <p>
              The Foundation continued its healthcare initiatives
              with another two-day mega medical camp on{" "}
              <strong className="font-semibold text-secondary">
                5 and 6 January 2026,
              </strong>{" "}
              at Sanatan Dharm Bhavan, Chudi Bazar, Begum Bazar.
              The camp provided medical consultations, diagnostic
              services and cancer-screening facilities.
            </p>

            <p>
              More than 2,000 people received medical attention
              across the two days, according to the reported camp
              figures. Patients requiring further medical care
              were referred for additional treatment.
            </p>

            <p>
              These camps covered a range of healthcare needs,
              including general health assessments, specialist
              consultations, diagnostic tests, cancer screening
              and treatment referrals. Through these programmes,
              the Foundation has continued its efforts to make
              healthcare services more accessible to people who
              may face difficulties obtaining medical attention.
            </p>
          </StorySection>

          {/* Food Seva */}
          <StorySection title="Food Seva" balanced>
            <StoryImage
              src={food?.image}
              alt={food?.imageAlt || "Food Seva"}
              position="right"
            />

            <div className="min-w-0 space-y-2 md:text-base">
            <p>
              Food Seva represents the Foundation&apos;s
              commitment to supporting people and families
              facing difficult circumstances. The initiative
              includes food distribution and nourishment-related
              assistance for individuals in need.
            </p>

            <p>
              Food assistance has been part of community-support
              activities, including during the COVID-19 period.
              These efforts have focused on helping people
              facing food-related difficulties and extending
              support to vulnerable sections of the community.
            </p>

            <p>
              Through Food Seva, Thakur Gopal Singh has
              continued to emphasise the importance of
              compassion, sharing and standing alongside people
              during challenging times.
            </p>
            </div>
          </StorySection>

          {/* Temple Welfare */}
          <StorySection title="Temple Welfare">
            <StoryImage
              src={temple?.image}
              alt={temple?.imageAlt || "Temple Welfare"}
              position="left"
            />

            <p>
              Temple welfare and development are another
              important part of Thakur Gopal Singh&apos;s
              community involvement.
            </p>

            <p>
              In 2025, he was elected Treasurer of the Sri
              Dattatreya Navagraha Temple in Asif Nagar,
              Hyderabad. Following this, the first phase of
              temple development was initiated, marking a step
              towards improving the temple&apos;s infrastructure
              and facilities.
            </p>

            <p>
              The development work has continued through
              subsequent phases. An important milestone was the
              successful completion of the second slab-laying
              work under Phase 2 of the Sri Dattatreya Swamy
              Temple development.
            </p>

            <p>
              This work contributes to strengthening the temple
              infrastructure, improving accessibility for
              devotees and preserving its spiritual heritage.
              With collective efforts and continued dedication,
              the development continues towards creating a
              better space for worship and devotion.
            </p>

            <p>
              His temple-related involvement also includes
              construction and renovation activities associated
              with Nallapochamma Temple in Nampally, as well as
              temples in Sadasivpet and Dhoolpet.
            </p>

            <p>
              Through these activities, he has contributed to
              the development and upkeep of places of worship
              and the preservation of religious and cultural
              spaces.
            </p>
          </StorySection>

          {/* Other community initiatives */}
          <StorySection title="Other Community and Social Initiatives">
            <StoryImage
              src={community?.image}
              alt={community?.imageAlt || "Community initiatives"}
              position="right"
            />

            <p>
              Beyond the Foundation&apos;s four main areas of
              work, Thakur Gopal Singh has been associated with
              several community-oriented and social initiatives.
              These activities reflect an interest in supporting
              community welfare, cultural participation,
              awareness and opportunities for people from
              different backgrounds.
            </p>

            <p>
              The Foundation&apos;s activities have included
              child labour awareness programmes, women&apos;s
              empowerment initiatives, International Day of Yoga
              observances, traditional martial arts training
              through Karra Samu, and participation in cultural
              occasions such as Bonalu and Telangana Formation
              Day.
            </p>

            <p>
              Environmental awareness activities, including
              those connected with World Environment Day, have
              also formed part of its community engagement.
            </p>

            <p>
              Thakur Gopal Singh has also participated in social
              awareness activities and community gatherings
              addressing issues affecting vulnerable people.
              These efforts form part of a broader commitment
              to encouraging social responsibility and community
              participation.
            </p>
          </StorySection>

          {/* Continuing the journey */}
          <section className="pt-3">
            <StoryHeading>Continuing the Journey</StoryHeading>

            <div className="space-y-2">
              <p>
                Through Satya Sundar Helping Hands Foundation,
                Thakur Gopal Singh continues to be associated with
                initiatives that bring together education,
                healthcare, food assistance, temple development
                and wider community welfare.
              </p>

              <p>
                From supporting schoolchildren through Mission
                Vidya to facilitating medical camps, extending food
                assistance and contributing to temple development,
                these activities reflect the Foundation&apos;s
                continued engagement with community needs.
              </p>

              <p>
                With a focus on service, participation and
                collective effort, the Foundation continues its
                work under the guiding message:
              </p>
            </div>

          </section>

          {/* News & Media Coverage */}
          <LatestNewsSection />

          {/* Foundation guiding message */}
          <blockquote
            className="
              mt-3 rounded-xl bg-primary
              px-4 py-2 text-center
              font-serif italic text-white
              text-[clamp(1rem,1.6vw,1.25rem)]
            "
          >
            “Together for Education, Care &amp; Change.”
          </blockquote>
        </div>

        {/* Back navigation */}
        <div className="mt-3 flex justify-center">
          <Link
            href="/"
            className="
              inline-flex min-h-11 items-center
              justify-center gap-3 rounded-full
              bg-primary px-5 py-2.5
              text-sm font-medium text-white
              transition-colors hover:bg-secondary
            "
          >
            <span aria-hidden="true">&larr;</span>
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}