import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/lib/products";
import {
  AGRICOLA_APP_URL,
  AGRICOLA_BETA_END_LABEL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Software su Misura e Gestionali per PMI",
  description:
    "Adekro sviluppa gestionali su misura, software gestionale per PMI, app web e mobile, automazioni e integrazioni API per aziende agricole, maneggi e imprese.",
  keywords: [
    "sviluppo software su misura",
    "gestionale su misura",
    "gestionali personalizzati ad hoc",
    "programmazione software",
    "sviluppo app web",
    "sviluppo app mobile",
    "software gestionale",
    "automazioni e integrazioni",
    "gestionale agricolo",
    "gestionale maneggio",
    "software su misura PMI",
    "gestionale maneggio e cavalli online",
    "gestionale agricolo con dati satellitari Copernicus",
  ],
  alternates: {
    canonical: "/",
  },
};

// Foto CC0 (Unsplash via Wikimedia Commons), nessuna attribuzione richiesta.
const heroChoices = [
  {
    title: "Azienda agricola",
    text: `Agricola: terreni, particelle e quaderno di campagna. Gratis fino al ${AGRICOLA_BETA_END_LABEL}.`,
    action: "Scopri Agricola",
    href: "/prodotti/agricola",
    image: "/hero/agricoltura.jpg",
  },
  {
    title: "Maneggio",
    text: "HorseHouse: cavalli, diete, trattamenti e allenamenti.",
    action: "Scopri HorseHouse",
    href: "/prodotti/horsehouse",
    image: "/hero/maneggio.jpg",
  },
  {
    title: "Altra impresa",
    text: "Gestionale, app web o mobile costruiti sul tuo modo di lavorare.",
    action: "Parlaci del tuo progetto",
    href: "/contatti",
    image: "/hero/officina.jpg",
  },
];

const professionalSlugs = ["horsehouse", "agricola", "gestionali-su-misura"];
const eventSlugs = ["siplanner"];

function productsIn(slugs: string[]) {
  return products.filter((product) => slugs.includes(product.slug));
}

function DimensionLine({ count }: { count: number }) {
  // A dimension measures a group: a single item has nothing to measure.
  if (count < 2) return null;
  return (
    <div className="dimension-line" aria-hidden="true">
      <span className="dimension-line-rule dimension-line-rule-start" />
      <span className="dimension-line-value">
        {count} {count === 1 ? "soluzione" : "soluzioni"}
      </span>
      <span className="dimension-line-rule dimension-line-rule-end" />
    </div>
  );
}

function ProductPreview({ slug }: { slug: Product["slug"] }) {
  if (slug === "siplanner") {
    return (
      <div className="preview-wedding" aria-hidden="true">
        <div className="wedding-rings">
          <span />
          <span />
        </div>
        <div className="wedding-row">
          <span>Invitati</span>
          <b>142</b>
        </div>
        <div className="wedding-row">
          <span>Budget</span>
          <b>OK</b>
        </div>
      </div>
    );
  }

  if (slug === "gestionali-su-misura") {
    return (
      <div className="preview-custom" aria-hidden="true">
        <div className="blueprint-line blueprint-line-one" />
        <div className="blueprint-line blueprint-line-two" />
        <div className="blueprint-node">Analisi</div>
        <div className="blueprint-node blueprint-node-active">Sviluppo</div>
      </div>
    );
  }

  if (slug === "agricola") {
    return (
      <div className="preview-farm" aria-hidden="true">
        <div className="field field-one" />
        <div className="field field-two" />
        <div className="field field-three" />
        <div className="map-label">PARCELLA 18</div>
        <div className="map-label">FOGLIO 3</div>
        <div className="satellite-dot" />
      </div>
    );
  }

  return (
    <div className="preview-horse" aria-hidden="true">
      <div className="horse-mark">H</div>
      <div className="care-list">
        <span>
          Dieta <b>OK</b>
        </span>
        <span>
          Trattamento <b>oggi</b>
        </span>
        <span>
          Allenamento <b>16:30</b>
        </span>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  headingLevel,
}: {
  product: Product;
  headingLevel: "h3" | "h4";
}) {
  const Heading = headingLevel;
  return (
    <article className={`product-card product-card-${product.slug}`}>
      <ProductPreview slug={product.slug} />
      <div className="product-card-copy">
        <Image
          alt={`Logo di ${product.name}, ${product.category}`}
          className={`product-logo product-logo-${product.slug}`}
          height={80}
          src={product.logo}
          width={80}
        />
        <span className="sheet-tab sheet-tab-inline">{product.category}</span>
        <Heading>{product.name}</Heading>
        <p>{product.shortDescription}</p>
        <Link href={`/prodotti/${product.slug}`} className="product-link">
          Scopri {product.name} <b aria-hidden="true">&rarr;</b>
        </Link>
      </div>
    </article>
  );
}

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Adekro",
    url: SITE_URL,
    description:
      "Sviluppo software su misura, app web e mobile, gestionali, automazioni e prodotti digitali per PMI.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <section className="hero-stage" aria-labelledby="hero-title">
        <div className="container">
          <header className="hero-intro">
            <h1 id="hero-title">Software gestionale per la tua attività.</h1>
            <p>
              Scegli il tuo caso. Hai un gestionale già pronto, oppure lo
              costruiamo su misura con te.
            </p>
          </header>
          <ul className="hero-choices">
            {heroChoices.map((choice, i) => (
              <li key={choice.href}>
                <Link href={choice.href} className="hero-choice">
                  <Image
                    src={choice.image}
                    alt=""
                    width={720}
                    height={450}
                    sizes="(max-width: 900px) 100vw, 360px"
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                  />
                  <h2>{choice.title}</h2>
                  <p>{choice.text}</p>
                  <span className="hero-choice-action">
                    {choice.action} <b aria-hidden="true">&rarr;</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-accent" aria-labelledby="agricola-beta">
        <div className="container">
          <div className="section-shell">
            <span className="sheet-tab">Free beta · fino al {AGRICOLA_BETA_END_LABEL}</span>
            <div className="section-header">
              <h2 id="agricola-beta">
                Prova Agricola gratis fino al{" "}
                {AGRICOLA_BETA_END_LABEL}.
              </h2>
              <p className="section-lead">
                Gestisci terreni, particelle e quaderno di campagna. Consulta la mappa catastale e gli indici NDVI da satellite Copernicus. Registrati e ricevi subito il coupon per l&apos;abbonamento Pro.
              </p>
            </div>
            <div className="cta-row">
              <a
                href={AGRICOLA_APP_URL}
                className="btn btn-primary"
                target="_blank"
                rel="noopener"
              >
                Prova Agricola gratis
              </a>
              <Link href="/prodotti/agricola" className="btn btn-secondary">
                Scopri cosa include
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section products-section">
        <div className="container">
          <div className="products-heading">
            <h2>I prodotti Adekro</h2>
          </div>
          <div className="product-category-group product-category-group-professional">
            <DimensionLine count={productsIn(professionalSlugs).length} />
            <div className="product-category-heading">
              <h3>Gestisci il tuo maneggio o la tua azienda agricola.</h3>
              <p>
                Scegli un gestionale pronto. Se hai esigenze diverse, lo costruiamo con te.
              </p>
            </div>
            <div className="product-grid product-grid-featured">
              {productsIn(professionalSlugs).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  headingLevel="h4"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section products-section products-section-events">
        <div className="container">
          <div className="product-category-group product-category-group-events">
            <DimensionLine count={productsIn(eventSlugs).length} />
            <div className="product-category-heading">
              <h2>Organizza il tuo matrimonio.</h2>
              <p>Segui invitati, budget e fornitori in un solo posto.</p>
            </div>
            <div className="product-grid">
              {productsIn(eventSlugs).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  headingLevel="h3"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section operational-section">
        <div className="container">
          <div className="operational-grid">
            <div>
              <h2>Gestionali, app e automazioni su misura per la tua PMI.</h2>
            </div>
            <div className="operational-copy">
              <p>
                Raccontaci come lavori. Progettiamo il software gestionale, le app e le integrazioni API che ti servono.
              </p>
              <Link href="/contatti" className="btn btn-primary">
                Richiedi un preventivo
              </Link>
            </div>
            <ul className="service-list">
              <li>
                <h3>Gestionali su misura</h3>
                <p>
                  Riunisci dati, attività e persone in un solo flusso.
                </p>
              </li>
              <li>
                <h3>Web app e app mobile</h3>
                <p>
                  Lavora da browser e da smartphone.
                </p>
              </li>
              <li>
                <h3>Automazioni e integrazioni API</h3>
                <p>
                  Elimina i passaggi manuali. Collega i sistemi che usi già.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
