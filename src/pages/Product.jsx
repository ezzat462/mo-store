import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { brand, money, whatsappLink } from "../brand.js";
import { getProduct, categories } from "../catalog.js";
import { useCart } from "../cart.jsx";

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProduct(slug);
  const { add } = useCart();

  const [ci, setCi] = useState(0);
  const [size, setSize] = useState("");
  const [shot, setShot] = useState(0);
  const [added, setAdded] = useState(false);
  const [touched, setTouched] = useState(false);
  const buyRef = useRef(null);
  const [barOn, setBarOn] = useState(false);

  useEffect(() => {
    setCi(0);
    setSize("");
    setShot(0);
    setAdded(false);
    setTouched(false);
  }, [slug]);

  useEffect(() => {
    if (!product) return;
    const el = buyRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => setBarOn(!e.isIntersecting && e.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);

  if (!product) {
    return (
      <div className="wrap page">
        <h1 className="h1">القطعة مش موجودة</h1>
        <Link className="btn btn--accent" to="/shop">
          شوف المنتجات
        </Link>
      </div>
    );
  }

  const colour = product.colours[ci];
  const photos = useMemo(
    () => [
      { src: colour.photo.src, srcset: colour.photo.srcset, alt: `${product.name} — ${colour.name}` },
      ...(product.gallery || []).map((g) => ({ src: g.src, srcset: g.srcset, alt: g.alt })),
    ],
    [product, colour]
  );

  const needSize = product.sizes.length > 0;
  const canAdd = !needSize || Boolean(size);
  const catName = categories.find((c) => c.id === product.cat)?.name || "";

  const onAdd = () => {
    if (!canAdd) {
      setTouched(true);
      return;
    }
    add(product.slug, colour.id, size || "-", 1);
    setAdded(true);
  };

  const ask = whatsappLink(
    `السلام عليكم، عايز أسأل على ${product.name} لون ${colour.name}${size ? ` مقاس ${size}` : ""}`
  );

  return (
    <div className="pdp">
      <div className="wrap">
        <nav className="crumbs" aria-label="مسار">
          <Link to="/">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?cat=${product.cat}`}>{catName}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp__grid">
          <div className="pdp__media">
            <div className="pdp__main">
              <img
                src={photos[shot].src}
                srcSet={photos[shot].srcset}
                sizes="(max-width: 860px) 92vw, 520px"
                alt={photos[shot].alt}
                width="1000"
                height="1250"
                fetchPriority="high"
              />
            </div>
            {photos.length > 1 && (
              <div className="thumbs" role="group" aria-label="صور القطعة">
                {photos.map((p, i) => (
                  <button
                    key={p.src + i}
                    type="button"
                    className={`thumb ${i === shot ? "is-on" : ""}`}
                    onClick={() => setShot(i)}
                    aria-pressed={i === shot}
                  >
                    <img src={p.src} alt="" width="1000" height="1250" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp__info">
            <h1 className="pdp__name">{product.name}</h1>
            <p className="pdp__line">{product.line}</p>
            <p className="pdp__price">
              {brand.showPrices && product.price ? money(product.price) : "السعر عند الطلب"}
            </p>

            <div className="opt">
              <div className="opt__head">
                <span className="opt__label">اللون</span>
                <span className="opt__value">{colour.name}</span>
              </div>
              <div className="swatches swatches--big" role="group" aria-label="اختيار اللون">
                {product.colours.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`sw sw--big ${i === ci ? "is-on" : ""}`}
                    style={{ "--sw": c.hex }}
                    aria-label={c.name}
                    aria-pressed={i === ci}
                    onClick={() => {
                      setCi(i);
                      setShot(0);
                      setAdded(false);
                    }}
                  />
                ))}
              </div>
            </div>

            {needSize && (
              <div className="opt">
                <div className="opt__head">
                  <span className="opt__label">المقاس</span>
                  <span className="opt__value">{size || "اختار مقاسك"}</span>
                </div>
                <div className="sizes" role="group" aria-label="اختيار المقاس">
                  {product.sizes.map((s) => {
                    const out = (product.out || []).includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        className={`size ${size === s ? "is-on" : ""}`}
                        disabled={out}
                        aria-pressed={size === s}
                        onClick={() => {
                          setSize(s);
                          setTouched(false);
                          setAdded(false);
                        }}
                      >
                        {s}
                        {out && <span className="sr"> (خلص)</span>}
                      </button>
                    );
                  })}
                </div>
                {touched && !size && <p className="hint hint--warn">اختار المقاس الأول.</p>}
              </div>
            )}

            <div className="pdp__buy" ref={buyRef}>
              <button
                type="button"
                className="btn btn--accent btn--block"
                onClick={onAdd}
                aria-disabled={!canAdd}
              >
                ضيف للسلة
              </button>
              {added && (
                <div className="added" role="status">
                  <span>ضفناها في السلة.</span>
                  <Link to="/cart" className="added__link">
                    روح للسلة
                  </Link>
                </div>
              )}
            </div>

            {ask && (
              <a className="btn btn--ghost btn--block pdp__ask" href={ask} target="_blank" rel="noreferrer">
                اسأل على القطعة دي
              </a>
            )}

            <div className="acc">
              <details open>
                <summary>التفاصيل</summary>
                <p>{product.desc}</p>
              </details>
              <details>
                <summary>المقاسات</summary>
                <p>
                  {needSize
                    ? `المتاح من ${product.sizes[0]} لـ ${product.sizes[product.sizes.length - 1]}.`
                    : "مقاس واحد، اسأل على المتاح."}
                </p>
              </details>
              <details>
                <summary>الطلب والتوصيل</summary>
                <p>
                  الطلب بيتبعت على واتساب المحل، وهنأكد معاك المقاس والتفاصيل قبل ما يتحرك.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <div className={barOn ? "buybar buybar--on" : "buybar"}>
        <div className="buybar__in">
          <span className="buybar__price">
            {brand.showPrices && product.price ? money(product.price) : "السعر عند الطلب"}
          </span>
          <button type="button" className="btn btn--accent" onClick={onAdd}>
            {!canAdd ? "اختار المقاس" : added ? "اتضافت ✓" : "ضيف للسلة"}
          </button>
        </div>
      </div>
    </div>
  );
}
