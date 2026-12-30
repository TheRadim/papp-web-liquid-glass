import type { Locale, LocalisedText } from "@/content/types";
import { pick } from "@/lib/i18n/locales";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { MeetingRequest } from "@/components/contact/MeetingRequest";
import { Camera, ChartNoAxesCombined, Database, Plug, type LucideIcon } from "lucide-react";

interface FlowStep {
  icon: LucideIcon;
  title: LocalisedText;
  body: LocalisedText;
  /** What is handed over to the next step. */
  passes?: LocalisedText;
  onRequest?: boolean;
}

// Number plates are kept for a limited time under GDPR: never write that they are
// deleted at once or not stored.
// Custom work, not a finished product: keep the wording modest and avoid
// listing endpoints, response formats or service levels here.
const flow: FlowStep[] = [
  {
    icon: Camera,
    title: { en: "Camera", da: "Kamera" },
    body: { en: "Registers a passing car and reads its number plate.", da: "Registrerer en bil, der kører forbi, og læser nummerpladen." },
    passes: { en: "Plate lookup", da: "Opslag på nummerplade" }
  },
  {
    icon: Database,
    title: { en: "Vehicle database", da: "Bildatabase" },
    body: { en: "Tells us the type of vehicle, its fuel and its brand.", da: "Fortæller os køretøjets type, drivmiddel og mærke." },
    passes: { en: "Anonymised details", da: "Anonymiserede data" }
  },
  {
    icon: ChartNoAxesCombined,
    title: { en: "Papp Insights", da: "Papp Insights" },
    body: { en: "Gathers the results into counts, length of stay and patterns over time.", da: "Samler resultaterne til tællinger, opholdstid og mønstre over tid." },
    passes: { en: "If you need it", da: "Hvis I har brug for det" }
  },
  {
    icon: Plug,
    title: { en: "Your system", da: "Jeres system" },
    body: { en: "We can look at building a connection to the tools you already use.", da: "Vi kan se på at bygge en forbindelse til de værktøjer, I allerede bruger." },
    onRequest: true
  }
];

const steps: { title: LocalisedText; body: LocalisedText }[] = [
  {
    title: { en: "Tell us what you need", da: "Fortæl os, hvad I har brug for" },
    body: { en: "Which data, which system, and what you want to use it for.", da: "Hvilke data, hvilket system, og hvad I vil bruge det til." }
  },
  {
    title: { en: "We look at what is possible", da: "Vi ser på, hvad der er muligt" },
    body: { en: "You get an honest answer, also when the answer is no.", da: "I får et ærligt svar, også når svaret er nej." }
  },
  {
    title: { en: "We build it with you", da: "Vi bygger det sammen med jer" },
    body: { en: "If it makes sense, we agree on the scope and make it for your case.", da: "Hvis det giver mening, aftaler vi omfanget og laver det til jeres behov." }
  }
];

export function ApiProduct({ locale }: { locale: Locale }) {
  const da = locale === "da";

  return (
    <div className="api-page">
      <section className="subpage-hero api-hero">
        <div className="container">
          <h1>Papp API</h1>
          <p className="hero-lead">
            {da ? "Har I brug for vores data i jeres eget system? Måske kan vi hjælpe." : "Need our data in your own system? Maybe we can help."}
          </p>
          <p>
            {da
              ? "Vi har bygget dataforbindelser til nogle af vores kunder, og vi er gode til software. Det er ikke en færdig løsning, men noget vi laver efter behov."
              : "We have built data connections for some of our clients, and we are good with software. It is not an off-the-shelf product, but something we make on request."}
          </p>
          <div className="pp-hero__actions">
            <Button href="#book">{da ? "Fortæl os om jeres behov" : "Tell us what you need"}</Button>
          </div>
        </div>
      </section>

      <Section className="api-flow-section" tone="soft">
        <h2>{da ? "Sådan bevæger data sig." : "How the data moves."}</h2>
        <ol className="data-flow" role="list">
          {flow.map((step) => {
            const Icon = step.icon;
            return (
              <li className={step.onRequest ? "data-flow__step data-flow__step--request" : "data-flow__step"} key={step.title.en}>
                <div className="data-flow__card">
                  <Icon aria-hidden="true" size={26} strokeWidth={1.7} />
                  <h3>{pick(locale, step.title)}</h3>
                  <p>{pick(locale, step.body)}</p>
                </div>
                {step.passes ? <span className="data-flow__passes">{pick(locale, step.passes)}</span> : null}
              </li>
            );
          })}
        </ol>
      </Section>

      <Section>
        <div className="api-steps">
          <h2>{da ? "Sådan griber vi det an." : "How we go about it."}</h2>
          <ol role="list">
            {steps.map((step) => (
              <li key={step.title.en}>
                <h3>{pick(locale, step.title)}</h3>
                <p>{pick(locale, step.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="service-meeting-section">
        <div id="book"><MeetingRequest locale={locale} source="api" /></div>
      </Section>
    </div>
  );
}
