import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductPreview from "@/components/ProductPreview";
import { products, type Product } from "@/lib/products";
import {
  AGRICOLA_APP_URL,
  AGRICOLA_BETA_END_LABEL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Software su Misura e Gestionali per PMI",
  description:
    "Gestionali su misura per PMI, aziende agricole e maneggi, app web e mobile, automazioni e integrazioni API. Parlaci del tuo progetto: scrivi ad Adekro.",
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
              Per aziende agricole e maneggi il gestionale è già pronto; per le altre imprese lo costruiamo su misura con te.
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
                Gestisci terreni, particelle e quaderno di campagna, con la mappa catastale e gli indici NDVI da satellite Copernicus. Quando ti registri ricevi subito il coupon per l&apos;abbonamento Pro.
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
                Puoi usare un gestionale già pronto oppure, se hai esigenze diverse, costruirne uno con noi.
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

      <section className="section operational-section">
        <div className="container">
          <div className="operational-grid">
            <div>
              <h2>Gestionali, app e automazioni su misura per la tua PMI.</h2>
            </div>
            <div className="operational-copy">
              <p>
                Raccontaci come lavori e progettiamo il software gestionale, le app e le integrazioni API che ti servono.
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
                  Colleghiamo i sistemi che usi già, così elimini i passaggi manuali.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
