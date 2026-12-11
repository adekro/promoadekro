import type { MetadataRoute } from "next";
import { news } from "@/lib/news";
import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date reali: l'ultima novita aggiorna home e indice novita; il resto
  // cambia di rado, quindi usa una data fissa da aggiornare a mano.
  const latestNews = new Date(news[0].date);
  const lastModified = new Date("2026-10-20");
  const legalModified = new Date("2026-10-01");
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: latestNews,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/chi-siamo`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/prodotti`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contatti`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/novita`,
      lastModified: latestNews,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: legalModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/cookie-policy`,
      lastModified: legalModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const priorityProducts = ["gestionali-su-misura", "agricola", "horsehouse"];
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/prodotti/${product.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: priorityProducts.includes(product.slug) ? 0.9 : 0.7,
  }));

  const newsRoutes: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${SITE_URL}/novita/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...newsRoutes];
}
