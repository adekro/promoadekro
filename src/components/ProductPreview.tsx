import type { Product } from "@/lib/products";

// Drawn sheets with sample data: illustrations, hidden from assistive tech.
export default function ProductPreview({ slug }: { slug: Product["slug"] }) {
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
