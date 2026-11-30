import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contatti per Sviluppo Software, App e Gestionali",
  description:
    "Contatta Adekro per sviluppo software su misura, programmazione di app web e mobile, software gestionali, automazioni e integrazioni API.",
  keywords: [
    "preventivo sviluppo software",
    "sviluppatore software PMI",
    "sviluppo app su misura",
    "sviluppo gestionale aziendale",
    "automazioni aziendali",
    "integrazioni API",
  ],
  alternates: {
    canonical: "/contatti",
  },
};

const requests = [
  {
    title: "Nuovo sito o restyling",
    text: "La tua presenza online non rappresenta più l'azienda o non porta contatti utili. Progettiamo una base più efficace.",
  },
  {
    title: "Gestione interna dispersiva",
    text: "Dati e attività sono sparsi tra fogli, chat e strumenti scollegati. Definiamo un flusso più ordinato e controllabile.",
  },
  {
    title: "Automazioni e integrazioni",
    text: "Vuoi ridurre i passaggi manuali o collegare strumenti che usi già. Individuiamo dove intervenire prima.",
  },
  {
    title: "Prodotti da personalizzare",
    text: "Una soluzione Adekro è già vicina a quello che ti serve. La adattiamo al tuo lavoro con tempi più rapidi.",
  },
];

const details = [
  "Che progetto hai in mente: sito, gestionale, app o automazione.",
  "Quali problemi vuoi risolvere subito e quali attività ti fanno perdere tempo.",
  "Quali strumenti vuoi tenere, collegare o sostituire.",
  "Tempi desiderati, vincoli operativi e obiettivi principali.",
];

const mail = (subject: string) =>
  `mailto:${LEGAL.email}?subject=${encodeURIComponent(subject)}`;

export default function ContattiPage() {
  return (
    <>
      <section className="about-hero" aria-labelledby="contact-title">
        <div className="container about-hero-grid">
          <header>
            <h1 id="contact-title">
              Parliamo del tuo prossimo progetto software.
            </h1>
            <p>
              Software su misura, app web o mobile, gestionale, sito o
              integrazione: scrivici e partiamo dai tuoi obiettivi, dalle
              difficoltà e dalle priorità.
            </p>
            <div className="cta-row">
              <a href={`mailto:${LEGAL.email}`} className="btn btn-primary">
                Scrivi a {LEGAL.email}
              </a>
              <Link href="/prodotti" className="btn btn-secondary">
                Guarda le soluzioni
              </Link>
            </div>
          </header>
          {/* Foto CC0 (Unsplash via Wikimedia Commons). */}
          <Image
            className="about-photo"
            src="/hero/contatti.jpg"
            alt="Scrivania vista dall'alto con portatile, telefono, quaderni e lampada"
            width={1200}
            height={960}
            sizes="(max-width: 900px) 100vw, 540px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="contact-requests" aria-labelledby="requests-title">
        <div className="container">
          <h2 id="requests-title">Di cosa hai bisogno?</h2>
          <ul>
            {requests.map((request) => (
              <li key={request.title}>
                <h3>{request.title}</h3>
                <p>{request.text}</p>
                <a
                  href={mail(request.title)}
                  aria-label={`Scrivi un'email: ${request.title}`}
                >
                  Scrivici <b aria-hidden="true">&rarr;</b>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-method" aria-labelledby="details-title">
        <div className="container about-method-grid">
          <div className="contact-details-heading">
            <h2 id="details-title">Cosa scriverci nell&apos;email.</h2>
            <p>Più cose ci dici, prima possiamo aiutarti.</p>
            <a href={mail("Richiesta di progetto")} className="btn btn-primary">
              Prepara l&apos;email
            </a>
          </div>
          <ul className="contact-details">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
