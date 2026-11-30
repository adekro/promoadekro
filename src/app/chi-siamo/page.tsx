import Link from "next/link";
import type { Metadata } from "next";
import { LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sviluppo Software e Programmazione per PMI",
  description:
    "Adekro e partner per lo sviluppo software su misura: gestionali personalizzati, app web e mobile, automazioni e integrazioni per PMI, maneggi e agricoltura.",
  keywords: [
    "azienda sviluppo software",
    "programmazione software PMI",
    "sviluppo gestionali su misura",
    "sviluppo app web",
    "sviluppo app mobile",
    "consulenza software",
    "sviluppo gestionali personalizzati ad hoc",
  ],
  alternates: {
    canonical: "/chi-siamo",
  },
};

const phases = [
  {
    title: "Analisi del contesto",
    text: "Guardiamo gli strumenti che usi, dove il lavoro si inceppa, gli obiettivi e le priorità del team.",
  },
  {
    title: "Progettazione",
    text: "Disegniamo schermate, flussi e contenuti che chi lavora ogni giorno capisce e usa con facilità.",
  },
  {
    title: "Integrazione",
    text: "Colleghiamo il software ai tuoi processi e agli strumenti che hai già, senza complicarli.",
  },
  {
    title: "Crescita nel tempo",
    text: "Partiamo da una base stabile e aggiungiamo funzioni e automazioni quando ti servono.",
  },
];

const reasons = [
  "Ti serve un sito o un software che parli la lingua della tua impresa.",
  "Vuoi ridurre attività manuali, fogli sparsi e passaggi poco controllati.",
  "Cerchi un partner tecnico che spieghi scelte e priorità in modo semplice.",
  "Vuoi far crescere il progetto per gradi, senza ripartire ogni volta da zero.",
];

export default function ChiSiamoPage() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero-grid">
          <header>
            <h1 id="about-title">
              Sviluppiamo software su misura per come lavori davvero.
            </h1>
            <p>
              Adekro realizza gestionali, app web e mobile, automazioni e
              integrazioni per le PMI. Ascoltiamo, traduciamo le esigenze in un
              percorso chiaro e misurabile e programmiamo strumenti utili ogni
              giorno.
            </p>
            <div className="cta-row">
              <Link href="/contatti" className="btn btn-primary">
                Parliamo del tuo progetto
              </Link>
              <Link href="/prodotti" className="btn btn-secondary">
                Esplora le soluzioni
              </Link>
            </div>
          </header>
          <dl className="title-block">
            <div className="title-block-wide">
              <dt>Studio</dt>
              <dd className="title-block-name">{LEGAL.name}</dd>
            </div>
            <div>
              <dt>Sede</dt>
              <dd>Voghera (PV)</dd>
            </div>
            <div>
              <dt>Per chi</dt>
              <dd>PMI, aziende agricole, maneggi</dd>
            </div>
            <div>
              <dt>Prodotti</dt>
              <dd>
                <Link href="/prodotti/agricola">Agricola</Link>
                <Link href="/prodotti/horsehouse">HorseHouse</Link>
              </dd>
            </div>
            <div>
              <dt>Contatto</dt>
              <dd>
                <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="about-method" aria-labelledby="about-method-title">
        <div className="container about-method-grid">
          <div className="about-method-heading">
            <h2 id="about-method-title">
              Prima capiamo il problema, poi costruiamo la soluzione.
            </h2>
            <div className="dimension-line" aria-hidden="true">
              <span className="dimension-line-rule dimension-line-rule-start" />
              <span className="dimension-line-value">{phases.length} fasi</span>
              <span className="dimension-line-rule dimension-line-rule-end" />
            </div>
          </div>
          <ol className="about-track">
            {phases.map((phase, i) => (
              <li key={phase.title}>
                <span aria-hidden="true">0{i + 1}</span>
                <h3>{phase.title}</h3>
                <p>{phase.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-fit" aria-labelledby="about-fit-title">
        <div className="container about-fit-grid">
          <div>
            <h2 id="about-fit-title">Siamo la scelta giusta se:</h2>
            <p>Uniamo le esigenze della tua attività allo sviluppo.</p>
            <Link href="/contatti" className="btn btn-primary">
              Raccontaci il tuo caso
            </Link>
          </div>
          <ul>
            {reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
