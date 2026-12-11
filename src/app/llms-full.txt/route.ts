import { news } from "@/lib/news";
import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const productBlocks = products.flatMap((p) => [
    `### ${p.name}`,
    `URL: ${SITE_URL}/prodotti/${p.slug}`,
    `Tipo: ${p.kind} · Categoria: ${p.category}`,
    "",
    p.longDescription,
    "",
    `Ideale per: ${p.idealFor}`,
    "",
    "Vantaggi:",
    ...p.benefits.map((b) => `- ${b}`),
    "",
    "Domande frequenti:",
    ...p.faqs.flatMap((f) => [`D: ${f.question}`, `R: ${f.answer}`, ""]),
  ]);

  const newsBlocks = news.flatMap((n) => [
    `### ${n.title}`,
    `URL: ${SITE_URL}/novita/${n.slug}`,
    `Data: ${n.date} · Autore: Emanuele Croce`,
    "",
    ...n.body.flatMap((paragraph) => [paragraph, ""]),
  ]);

  const body = [
    "# Adekro - testo completo",
    "",
    "> Adekro (Adekro di Emanuele Croce, Via F.lli Rosselli 84, 27058 Voghera PV, Italia, info@adekro.com) sviluppa software su misura, gestionali, app web e mobile, automazioni e integrazioni API per PMI italiane. Opera in tutta Italia, con base in Lombardia.",
    "",
    "## Servizi e prodotti",
    "",
    ...productBlocks,
    "## Novità",
    "",
    ...newsBlocks,
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
