import type { Metadata } from "next";
import Image from "next/image";
import type { Locale } from "@/content/types";
import { company } from "@/content/global/company";
import { pageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { withBasePath } from "@/lib/site/basePath";

const timeline = [
  {
    date: { en: "2019", da: "2019" },
    title: { en: "The idea begins", da: "Idéen opstår" },
    body: {
      en: "Martin, Alfred and Tan start shaping a parking platform after parking fines in Aarhus.",
      da: "Martin, Alfred og Tan begynder at forme en parkeringsplatform efter p-bøder i Aarhus."
    },
    image: "/images/about/timeline-idea.webp"
  },
  {
    date: { en: "2020", da: "2020" },
    title: { en: "The phone app", da: "Appen til telefonen" },
    body: {
      en: "Active development starts with an app that helps drivers find parking.",
      da: "Den aktive udvikling går i gang med en app, der hjælper bilister med at finde parkering."
    },
    image: "/images/about/timeline-insights.webp"
  },
  {
    date: { en: "2021", da: "2021" },
    title: { en: "Data integration and AI", da: "Dataintegration og AI" },
    body: {
      en: "Live parking data and AI forecasting move from idea to active development.",
      da: "Live parkeringsdata og AI-prognoser går fra idé til aktiv udvikling."
    },
    image: "/images/corporate/insights-laptop.webp"
  },
  {
    date: { en: "2022", da: "2022" },
    title: { en: "IoT research and investment", da: "IoT-undersøgelse og -investering" },
    body: {
      en: "Investment and early municipal tests turn sensor data into a real product track.",
      da: "Investering og tidlige kommunale tests gør sensordata til et konkret produktspor."
    },
    image: "/images/about/timeline-iot.webp"
  },
  {
    date: { en: "2023", da: "2023" },
    title: { en: "Papp Insights launches", da: "Papp Insights lanceres" },
    body: {
      en: "Our data platform brings sensor, parking-house and external data together.",
      da: "Vores dataplatform samler sensor-, parkeringshus- og eksterne data."
    },
    image: "/images/corporate/insights-screen.webp"
  },
  {
    date: { en: "2025", da: "2025" },
    title: { en: "Vehicle database integration", da: "Integration af bildatabase" },
    body: {
      en: "Vehicle type, fuel and brand become part of the data.",
      da: "Biltype, drivmiddel og mærke bliver en del af datagrundlaget."
    },
    image: "/images/about/timeline-camera.webp"
  },
  {
    date: { en: "2026", da: "2026" },
    title: { en: "A broader portfolio", da: "En bredere portefølje" },
    body: {
      en: "An intelligent, battery-powered camera solution can run almost anywhere for weeks, with no permanent installation.",
      da: "En intelligent, batteridrevet kameraløsning kan køre næsten hvor som helst i ugevis uden permanent installation."
    },
    image: "/images/camera/battery-solution.webp"
  },
  {
    date: { en: "January 2027", da: "Januar 2027" },
    title: { en: "Our own sensors", da: "Vores egne sensorer" },
    body: {
      en: "Parking sensors designed in-house join the portfolio.",
      da: "Parkeringssensorer, designet af os selv, bliver en del af porteføljen."
    },
    image: "/images/corporate/parking-sensor-hand.webp"
  },
  {
    date: { en: "Now", da: "Nu" },
    title: { en: "More partners, more ways to measure", da: "Flere partnere, flere måder at måle på" },
    body: {
      en: "With partners across industries, we count parked cars by driving past, count people and explore new ways to manage traffic. It all comes together in Insights 2.0, with live data, forecasts and report writing.",
      da: "Sammen med partnere på tværs af brancher tæller vi parkerede biler ved at køre forbi, tæller mennesker og undersøger nye måder at styre trafik på. Det hele samles i Insights 2.0 med live data, prognoser og rapportskrivning."
    },
    image: "/images/corporate/parking-tablet-review.webp"
  },
  {
    date: { en: "2027", da: "2027" },
    title: { en: "Closer to you", da: "Tættere på jer" },
    body: {
      en: "We are opening new offices in Horsens, Aarhus and Copenhagen to cover more of Denmark.",
      da: "Vi åbner nye kontorer i Horsens, Aarhus og København for at dække mere af Danmark."
    },
    image: "/images/corporate/insights-meeting-city.webp"
  }
];

function linkedinSearch(name: string) {
  return `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${name} Papp Mobility`)}`;
}

const teamMembers = [
  {
    name: "Tan Minh Nguyen Tran",
    role: { en: "CEO", da: "CEO" },
    email: "tan.tran@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/tanminhnguyentran/",
    image: "/images/team/tan.webp"
  },
  {
    name: "Martin Holk Rasmussen",
    role: { en: "Data Specialist", da: "Data Specialist" },
    email: "martin.rasmussen@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/martinholk/",
    image: "/images/team/martin.webp"
  },
  {
    name: "Alfred Röttger Rydahl",
    role: { en: "Software Developer", da: "Softwareudvikler" },
    email: "alfred.rydahl@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/alfred-r%C3%B6ttger-rydahl-8a6707a2/",
    image: "/images/team/alfred.webp"
  },
  {
    name: "Martine Winther",
    role: { en: "Development Consultant", da: "Udviklingskonsulent" },
    email: "martine.winther@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/martine-winther-54b29696/",
    image: "/images/team/martine.webp"
  },
  {
    name: "Felix Henderson",
    role: { en: "Project Manager", da: "Projektleder" },
    linkedinUrl: linkedinSearch("Felix Henderson"),
    image: "/images/team/felix.webp"
  },
  {
    name: "Maxim Zavidei",
    role: { en: "Backend Software Engineer", da: "Backend-softwareingeniør" },
    email: "maxim.zavidei@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/v1max/",
    image: "/images/team/maxim.webp"
  },
  {
    name: "Radim Theiner",
    role: { en: "Product Lead", da: "Product Lead" },
    email: "radim.theiner@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/therad/",
    image: "/images/team/radim.webp"
  },
  {
    name: "Henrik Gade Hyldgaard",
    role: { en: "Electrical Engineer", da: "Elektroingeniør" },
    email: "henrik.hyldgaard@pappmobility.com",
    linkedinUrl: "https://www.linkedin.com/in/henrik-gade-hyldgaard-17233240/",
    image: "/images/team/henrik.webp"
  }
];

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(
    locale,
    {
      title: { en: "About | Papp Mobility", da: "Om os | Papp Mobility" },
      description: {
        en: "Learn how Papp Mobility connects data collection, analysis and advisory work.",
        da: "Læs hvordan Papp Mobility forbinder dataindsamling, analyse og rådgivning."
      }
    },
    "/about"
  );
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <Section className="about-hero-section">
        <div className="about-hero-block">
          <SectionHeading
            align="center"
            eyebrow={locale === "da" ? "Om Papp" : "About Papp"}
            title={locale === "da" ? "Mød holdet bag Papp Mobility." : "Meet the team behind Papp Mobility."}
            body={
              locale === "da"
                ? "Ingeniører, dataspecialister og rådgivere, der gør parkering og trafik lettere at forstå."
                : "Engineers, data specialists and consultants who make parking and traffic easier to understand."
            }
          />
        </div>
      </Section>
      <Section className="about-team-section">
        <div className="about-team-layout">
          <div className="team-grid">
            {teamMembers.map((member) => (
              <a
                className="team-card"
                href={member.linkedinUrl ?? linkedinSearch(member.name)}
                key={member.name}
                rel="noreferrer"
                target="_blank"
                aria-label={`${member.name} on LinkedIn`}
              >
                <span className="team-card__portrait" aria-hidden="true">
                  <Image src={withBasePath(member.image)} alt="" width={800} height={1000} sizes="(max-width: 768px) 46vw, 22vw" />
                </span>
                <span className="team-card__content">
                  <h3>{member.name}</h3>
                  <p>{member.role[locale]}</p>
                  <span>{member.email ?? company.email}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Section>
      <Section className="about-timeline-section">
        <div className="about-timeline-layout">
          <SectionHeading
            align="center"
            eyebrow={locale === "da" ? "Vores historie" : "Our story"}
            title={locale === "da" ? "Fra en p-bøde til en mobilitetsplatform." : "From a parking fine to a mobility platform."}
          />
          <AboutTimeline items={timeline} locale={locale} />
        </div>
      </Section>
    </>
  );
}
