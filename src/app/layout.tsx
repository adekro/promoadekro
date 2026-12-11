import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Merriweather, Space_Grotesk } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import NavLinks from "@/components/NavLinks";
import { LEGAL, SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adekro | Soluzioni Informatiche per PMI",
    template: "%s | Adekro",
  },
  description:
    "Adekro sviluppa software su misura, gestionali, app web e mobile, siti web, automazioni e integrazioni API per PMI.",
  openGraph: {
    title: "Software su Misura e Gestionali per PMI | Adekro",
    description:
      "Gestionali su misura per PMI, aziende agricole e maneggi, app web e mobile, automazioni e integrazioni API. Parlaci del tuo progetto: scrivi ad Adekro.",
    url: SITE_URL,
    siteName: "Adekro",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software su Misura e Gestionali per PMI | Adekro",
    description:
      "Gestionali su misura per PMI, aziende agricole e maneggi, app web e mobile, automazioni e integrazioni API. Parlaci del tuo progetto: scrivi ad Adekro.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Adekro",
    legalName: "Adekro di Emanuele Croce",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-web.png`,
    email: "info@adekro.com",
    description:
      "Sviluppo di software su misura, gestionali, app web e mobile, automazioni e integrazioni API per PMI italiane.",
    founder: { "@id": `${SITE_URL}/#emanuele-croce` },
    areaServed: [
      { "@type": "Country", name: "Italia" },
      { "@type": "AdministrativeArea", name: "Lombardia" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via F.lli Rosselli 84",
      postalCode: "27058",
      addressLocality: "Voghera",
      addressRegion: "PV",
      addressCountry: "IT",
    },
  };

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#emanuele-croce`,
    name: "Emanuele Croce",
    jobTitle: "Fondatore e sviluppatore software",
    worksFor: { "@type": "Organization", name: "Adekro", url: SITE_URL },
  };
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#studio`,
    name: "Adekro",
    url: SITE_URL,
    image: `${SITE_URL}/logo-web.png`,
    email: "info@adekro.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via F.lli Rosselli 84",
      postalCode: "27058",
      addressLocality: "Voghera",
      addressRegion: "PV",
      addressCountry: "IT",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Lombardia" },
      { "@type": "Country", name: "Italia" },
    ],
  };

  return (
    <html
      lang="it"
      className={`${spaceGrotesk.variable} ${merriweather.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <a href="#main-content" className="skip-to-content">
          Salta al contenuto principale
        </a>
        <header className="site-header">
          <div className="container nav-wrap">
            <div className="brand-block">
              <Link href="/" className="brand" aria-label="Adekro - Home">
                <Image
                  alt="Adekro Software Solutions"
                  className="brand-logo"
                  height={100}
                  priority
                  src="/logo.png"
                  width={180}
                />
              </Link>
            </div>
            <nav aria-label="Navigazione principale" className="site-nav">
              <NavLinks />
            </nav>
            <Link href="/contatti" className="btn btn-secondary header-cta">
              Parliamo del tuo progetto
            </Link>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <div className="container footer-grid">
            <div className="footer-intro">
              <h2>
                Ti seguiamo dal sito web al software gestionale.
              </h2>
              <p>
                Costruiamo il tuo sito, il tuo gestionale e le tue automazioni.
              </p>
            </div>
            <div className="footer-columns">
              <div className="footer-column">
                <h3>Esplora</h3>
                <Link href="/">Home</Link>
                <Link href="/chi-siamo">Chi siamo</Link>
                <Link href="/prodotti">Prodotti</Link>
                <Link href="/contatti">Contatti</Link>
              </div>
              <div className="footer-column">
                <h3>Ambiti</h3>
                <p>Siti web aziendali</p>
                <Link href="/prodotti/gestionali-su-misura">
                  Gestionali su misura
                </Link>
                <Link href="/prodotti/agricola">Gestionale agricolo</Link>
                <Link href="/prodotti/horsehouse">Gestionale per maneggi</Link>
                <p>Automazioni e integrazioni</p>
              </div>
              <div className="footer-column footer-contact">
                <h3>Contatto diretto</h3>
                <Link href="mailto:info@adekro.com">info@adekro.com</Link>
                <p>
                  Scrivici: partiamo dai tuoi obiettivi e dalle tue priorità.
                </p>
                <div className="cta-row footer-cta-row">
                  <Link href="/contatti" className="btn btn-primary">
                    Parliamo del tuo progetto
                  </Link>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="footer-company">
                <p>
                  {LEGAL.name} - Sviluppiamo software per piccole e medie imprese.
                </p>
                <p>
                  Sede: {LEGAL.address} · C.F. {LEGAL.fiscalCode} ·{" "}
                  {LEGAL.email}
                </p>
              </div>
              <div className="footer-legal-links">
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/cookie-policy">Cookie Policy</Link>
                <CookieSettingsButton />
              </div>
            </div>
          </div>
        </footer>
        <CookieConsent />
      </body>
    </html>
  );
}
