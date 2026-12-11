import { news } from "@/lib/news";
import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const services = products.filter((p) => p.kind === "servizio");
  const apps = products.filter((p) => p.kind === "prodotto");
  const line = (name: string, path: string, text: string) =>
    `- [${name}](${SITE_URL}${path}): ${text}`;

  const body = [
    "# Adekro",
    "",
    "> Adekro (Adekro di Emanuele Croce, Voghera, Lombardia, Italia) sviluppa software su misura, gestionali, app web e mobile, automazioni e integrazioni API per piccole e medie imprese italiane.",
    "",
    "## Servizi",
    "",
    ...services.map((p) =>
      line(p.name, `/prodotti/${p.slug}`, p.shortDescription),
    ),
    "",
    "## Prodotti",
    "",
    ...apps.map((p) => line(p.name, `/prodotti/${p.slug}`, p.shortDescription)),
    "",
    "## Novità",
    "",
    ...news.map((n) => line(n.title, `/novita/${n.slug}`, n.summary)),
    "",
    "## Altre pagine",
    "",
    `- [Chi siamo](${SITE_URL}/chi-siamo)`,
    `- [FAQ](${SITE_URL}/faq)`,
    `- [Contatti](${SITE_URL}/contatti)`,
    "",
    "## Testo completo",
    "",
    `- [llms-full.txt](${SITE_URL}/llms-full.txt): schede complete di servizi, prodotti, FAQ e novità in testo semplice.`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
