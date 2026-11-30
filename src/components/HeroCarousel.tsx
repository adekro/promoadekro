"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Foto CC0 (Unsplash via Wikimedia Commons), nessuna attribuzione richiesta.
const slides = [
  {
    src: "/hero/agricoltura.jpg",
    alt: "Veduta aerea di particelle agricole coltivate",
    label: "Aziende agricole",
    text: "Gestisci terreni e particelle",
    href: "/prodotti/agricola",
  },
  {
    src: "/hero/maneggio.jpg",
    alt: "Campo in sabbia di un maneggio al tramonto, con recinto e scuderie",
    label: "Maneggi",
    text: "Segui cavalli, diete e allenamenti",
    href: "/prodotti/horsehouse",
  },
  {
    src: "/hero/officina.jpg",
    alt: "Artigiano al lavoro su un'auto in officina",
    label: "PMI",
    text: "Costruiamo il tuo gestionale",
    href: "/prodotti/gestionali-su-misura",
  },
];

const INTERVAL_MS = 6000;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (paused || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, held]);

  return (
    <div
      className="hero-carousel"
      role="region"
      aria-roledescription="carosello"
      aria-label="Settori per cui sviluppiamo software"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="hero-slides">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`hero-slide${i === active ? " is-active" : ""}`}
            inert={i !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
            />
            <Link href={slide.href} className="hero-slide-caption">
              <strong>{slide.label}</strong>
              <span>
                {slide.text} <b aria-hidden="true">&rarr;</b>
              </span>
            </Link>
          </div>
        ))}
      </div>
      <div className="hero-controls">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className="hero-control"
            aria-current={i === active}
            aria-label={`Mostra la diapositiva ${i + 1} di ${slides.length}: ${slide.label}`}
            onClick={() => setActive(i)}
          >
            <span aria-hidden="true">0{i + 1}</span>
            {slide.label}
          </button>
        ))}
        <button
          type="button"
          className="hero-control hero-control-pause"
          aria-label={
            paused ? "Riavvia lo scorrimento" : "Ferma lo scorrimento"
          }
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? "Avvia" : "Pausa"}
        </button>
      </div>
    </div>
  );
}
