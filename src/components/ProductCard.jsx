import { useState } from "react";
import { Link } from "react-router-dom";
import { brand, money } from "../brand.js";

export default function ProductCard({ product, priority = false }) {
  const [ci, setCi] = useState(0);
  const colour = product.colours[ci] || product.colours[0];

  return (
    <article className="card">
      <Link to={`/p/${product.slug}`} className="card__media" aria-label={product.name}>
        <img
          src={colour.photo.src}
          srcSet={colour.photo.srcset}
          sizes="(max-width: 720px) 46vw, 280px"
          alt={`${product.name} — ${colour.name}`}
          width="1000"
          height="1250"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </Link>

      <div className="card__body">
        <h3 className="card__name">
          <Link to={`/p/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="card__line">{product.line}</p>

        <div className="card__foot">
          <div className="swatches" role="group" aria-label={`ألوان ${product.name}`}>
            {product.colours.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className={`sw ${i === ci ? "is-on" : ""}`}
                style={{ "--sw": c.hex }}
                aria-label={c.name}
                aria-pressed={i === ci}
                onClick={() => setCi(i)}
              />
            ))}
          </div>
          <span className="card__price">
            {brand.showPrices && product.price ? money(product.price) : "السعر عند الطلب"}
          </span>
        </div>
      </div>
    </article>
  );
}
