"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/types";
import type { SensorPartName } from "./SensorScene";

// The 3D engine is large, so it loads separately and never holds up the page text.
const SensorScene = dynamic(() => import("./SensorScene"), { ssr: false });

interface SensorStep {
  part: SensorPartName;
  title: string;
  body: string;
}

const copy: Record<Locale, { eyebrow: string; title: string; intro: string; statementTitle: string; statementBody: string; steps: SensorStep[] }> = {
  en: {
    eyebrow: "Sensor Hardware",
    title: "A parking sensor designed as part of the full data chain.",
    intro:
      "The sensor is the physical starting point: a compact unit that can sit in a parking space, collect occupancy signals and feed them into Papp Insights.",
    statementTitle: "Precise occupancy data, built from the ground up.",
    statementBody:
      "Papp sensors are developed in-house for projects where every space matters. They are designed for reliable spot-level measurement, smaller coverage areas and locations where teams need to understand exactly which bays are used, when pressure builds and how behaviour changes over time.",
    steps: [
      {
        part: "core",
        title: "Core",
        body:
          "The sealed core combines energy-efficient vehicle detection and connectivity in one protected unit. Its robust exterior works with the base to withstand weather and daily vehicle traffic."
      },
      {
        part: "base",
        title: "Base",
        body: "The base holds the whole sensor in place, designed to be sturdy yet flexible through daily pressure, weather and installation conditions."
      }
    ]
  },
  da: {
    eyebrow: "Sensorhardware",
    title: "En parkeringssensor designet som del af hele datakæden.",
    intro:
      "Sensoren er det fysiske udgangspunkt: en kompakt enhed, der kan sidde i en parkeringsplads, indsamle belægningssignaler og sende dem videre til Papp Insights.",
    statementTitle: "Præcise belægningsdata, bygget fra bunden.",
    statementBody:
      "Papps sensorer er udviklet internt til projekter, hvor hver enkelt plads betyder noget. De er skabt til stabil punktmåling, mindre dækningsområder og steder, hvor teams skal forstå præcist hvilke pladser der bruges, hvornår presset opstår, og hvordan adfærden ændrer sig over tid.",
    steps: [
      {
        part: "core",
        title: "Kerne",
        body:
          "Den forseglede kerne samler energieffektiv bilregistrering og forbindelse i én beskyttet enhed. Den robuste overflade arbejder sammen med basen for at modstå vejr og daglig trafik."
      },
      {
        part: "base",
        title: "Base",
        body: "Basen holder hele sensoren på plads og er designet til at være robust, men fleksibel under daglig belastning, vejr og installation."
      }
    ]
  }
};

export function SensorAssemblySection({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const clearHoverFrame = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [highlightedPart, setHighlightedPart] = useState<SensorPartName | null>(null);
  const highlightedStep = highlightedPart ? text.steps.findIndex((step) => step.part === highlightedPart) : -1;
  const activeStep = highlightedStep;

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      frame = 0;
      const stage = stageRef.current;
      const layout = layoutRef.current ?? sectionRef.current;
      if (!stage || !layout) return;

      const stageRect = stage.getBoundingClientRect();
      const layoutRect = layout.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const stageTopRatio = stageRect.top / viewportHeight;
      const layoutBottomRatio = layoutRect.bottom / viewportHeight;
      const opening = 1 - smoothstep(0.32, 0.42, stageTopRatio);
      const closing = smoothstep(0.54, 0.74, layoutBottomRatio);
      const nextProgress = Math.min(opening, closing);
      setProgress(nextProgress);
    }

    function requestUpdate() {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  const setSensorHighlight = useCallback((part: SensorPartName | null) => {
    if (clearHoverFrame.current) {
      window.clearTimeout(clearHoverFrame.current);
      clearHoverFrame.current = null;
    }

    if (part) {
      setHighlightedPart(part === "lid" ? "core" : part);
      return;
    }

    clearHoverFrame.current = window.setTimeout(() => {
      setHighlightedPart(null);
      clearHoverFrame.current = null;
    }, 60);
  }, []);

  useEffect(
    () => () => {
      if (clearHoverFrame.current) window.clearTimeout(clearHoverFrame.current);
    },
    []
  );

  return (
    <section className="sensor-product-lab papp-section" ref={sectionRef}>
      <div className="container">
        <div className="sensor-product-lab__heading section-heading section-heading--center">
          <p className="eyebrow">{text.eyebrow}</p>
          <h2>{text.title}</h2>
          <p>{text.intro}</p>
        </div>
        <div className="sensor-product-lab__layout" ref={layoutRef}>
          <div
            className="sensor-product-lab__stage"
            ref={stageRef}
            aria-label={locale === "da" ? "3D-model af Papp sensor" : "3D model of Papp sensor"}
          >
            <SensorScene activePart={highlightedPart} progress={progress} onPartHover={setSensorHighlight} />
          </div>
          <div className="sensor-product-lab__copy" onPointerLeave={() => setSensorHighlight(null)}>
            <ol role="list">
              {text.steps.map((step, index) => (
                <li className={activeStep === index ? "is-active" : ""} key={step.title}>
                  <button
                    type="button"
                    onBlur={() => setSensorHighlight(null)}
                    onClick={() => setSensorHighlight(step.part)}
                    onFocus={() => setSensorHighlight(step.part)}
                    onPointerEnter={() => setSensorHighlight(step.part)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="sensor-product-lab__statement">
          <h3>{text.statementTitle}</h3>
          <p>{text.statementBody}</p>
        </div>
      </div>
    </section>
  );
}

function smoothstep(start: number, end: number, value: number) {
  if (start === end) return value >= end ? 1 : 0;
  const amount = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return amount * amount * (3 - 2 * amount);
}
