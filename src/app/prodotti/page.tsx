import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductPreview from "@/components/ProductPreview";
import { products } from "@/lib/products";
import { AGRICOLA_APP_URL, AGRICOLA_BETA_END_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agricola, HorseHouse e Gestionali su Misura",
  description:
    "Catalogo Adekro: gestionali su misura costruiti con i nostri esperti, gestionale agricolo con dati Copernicus e software per la gestione del maneggio.",
  keywords: [
    "gestionale su misura",
    "gestionali personalizzati ad hoc",
    "gestionale agricolo Copernicus",
    "gestionale maneggio",
    "software gestione cavalli",
    "gestionale agricolo con dati satellitari Copernicus",
    "scheda digitale cura cavalli maneggio",
  ],
  alternates: {
    canonical: "/prodotti",
  },
};

// Order on the page: the product in free beta first, the service last.
const catalog = ["agricola", "horsehouse", "gestionali-su-misura"]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is (typeof products)[number] => Boolean(product));

export default function ProdottiPage() {
  return (
    <>
      <section className="catalog-hero" aria-labelledby="catalog-title">
        <div className="container catalog-hero-grid">
          <header>
            <h1 id="catalog-title">
              Gestionali per aziende agricole, maneggi e imprese.
            </h1>
            <p>
              Agricola e HorseHouse sono già pronti. Se il tuo lavoro è diverso,
              costruiamo il gestionale con te. Agricola è gratis fino al{" "}
              {AGRICOLA_BETA_END_LABEL}.
            </p>
            <div className="cta-row">
              <a
                href={AGRICOLA_APP_URL}
                className="btn btn-primary"
                target="_blank"
                rel="noopener"
              >
                Prova Agricola gratis
              </a>
              <Link href="/contatti" className="btn btn-secondary">
                Richiedi un preventivo
              </Link>
            </div>
          </header>
          <nav aria-label="Indice dei prodotti">
            <ul className="catalog-index">
              {catalog.map((product) => (
                <li key={product.slug}>
                  <a href={`#${product.slug}`}>
                    <Image alt="" src={product.logo} width={56} height={56} />
                    <span>
                      <strong>{product.name}</strong>
                      {product.category}
                    </span>
                    <b aria-hidden="true">&darr;</b>
                  </a>
                </li>
              ))}
            </ul>
            <div className="dimension-line" aria-hidden="true">
              <span className="dimension-line-rule dimension-line-rule-start" />
              <span className="dimension-line-value">
                {catalog.length} soluzioni
              </span>
              <span className="dimension-line-rule dimension-line-rule-end" />
            </div>
          </nav>
        </div>
      </section>

      {catalog.map((product) => (
        <section
          key={product.slug}
          id={product.slug}
          className={`catalog-row catalog-row-${product.slug}`}
          aria-labelledby={`${product.slug}-title`}
        >
          <div className="container catalog-row-grid">
            <div className="catalog-copy">
              <h2 id={`${product.slug}-title`}>{product.name}</h2>
              <p className="catalog-category">{product.category}</p>
              <p>{product.shortDescription}</p>
              <ul className="catalog-benefits">
                {product.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <div className="cta-row">
                <Link
                  href={`/prodotti/${product.slug}`}
                  className="btn btn-secondary"
                >
                  Scopri {product.name}
                </Link>
              </div>
            </div>
            {product.process ? (
              <ol className="catalog-process">
                {product.process.map((step, i) => (
                  <li key={step.title}>
                    <span aria-hidden="true">0{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="catalog-visual">
                <ProductPreview slug={product.slug} />
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
