import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { products, categories } from "../catalog.js";
import ProductCard from "../components/ProductCard.jsx";

const TICKER_PHRASE =
  "هوديز • سويت شيرت • جاكيتات • سنيكرز • إكسسوارات • اطلب على واتساب • محل MO — الجلاتمة • ";
const TICKER_COPIES = 8;
const TICKER_SPEED = 25; // px per second

const heroSlides = [
  { src: "/img/hero-crew-grey.jpg", alt: "سويت شيرت رمادي — موديل M-2025-203" },
  { src: "/img/hero-crew-blue.jpg", alt: "سويت شيرت أزرق — موديل M-2025-203" },
  { src: "/img/hero-crew-white.jpg", alt: "سويت شيرت أبيض — موديل M-2025-203" },
];

const catPhoto = {
  hoodies: "/img/hoodie-pullover-olive-500.webp",
  sweats: "/img/crew-burgundy-500.webp",
  jackets: "/img/bomber-black-500.webp",
  sneakers: "/img/samba-pair-500.webp",
  accessories: "/img/store-shelf-500.webp",
};

export default function Home() {
  const featured = products.filter((p) => p.new).slice(0, 4);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const tickerRef = useRef(null);
  const tickerHover = useRef(false);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // شريط متحرك بجافاسكربت: كل جملة عنصر مستقل بيتزاح بالبكسل،
  // فالشريط مش معتمد على تراك طويل واحد ولا على أنيميشن CSS.
  useLayoutEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll(".ticker__item"));
    if (!spans.length) return;
    let w = spans[0].getBoundingClientRect().width || 600;
    const place = (offset) => {
      spans.forEach((s, i) => {
        s.style.transform = `translateX(${i * w - offset}px)`;
      });
    };
    const measure = () => {
      const nw = spans[0].getBoundingClientRect().width;
      if (nw > 0) w = nw;
      place(0);
    };
    measure();
    if (reduced) return; // بدون حركة
    let raf = 0;
    let last = performance.now();
    let offset = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!tickerHover.current) {
        offset = (offset + TICKER_SPEED * dt) % w;
        place(offset);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(
      () => setSlide((s) => (s + 1) % heroSlides.length),
      4000
    );
    return () => clearInterval(id);
  }, [reduced, paused]);

  return (
    <>
      <section
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero__media">
          {heroSlides.map((s, i) => (
            <div
              key={s.src}
              className={
                "hero__slide" + (i === slide ? " hero__slide--active" : "")
              }
              aria-hidden={i !== slide}
            >
              <img
                src={s.src}
                alt={s.alt}
                width="768"
                height="960"
                fetchPriority={i === 0 ? "high" : undefined}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="hero__copy">
          <p className="hero__brand">MO</p>
          <h1 className="hero__h">ستايل مش محتاج كلام</h1>
          <p className="hero__sub">
            هوديز وسويت شيرت وجاكيتات وسنيكرز، كل قطعة اختارناها بإيد من مخزون المحل.
            اطلب في دقيقة على واتساب.
          </p>
          <div className="hero__cta">
            <Link className="btn btn--accent" to="/shop">
              تسوق الآن
            </Link>
            <Link className="btn btn--light" to="/contact">
              المحل فين
            </Link>
          </div>
        </div>

        <div className="hero__dots" aria-label="صور الهيرو">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={
                "hero__dot" + (i === slide ? " hero__dot--active" : "")
              }
              aria-label={`الصورة ${i + 1}`}
              aria-current={i === slide}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </section>

      <div
        className="ticker"
        role="presentation"
        onMouseEnter={() => {
          tickerHover.current = true;
        }}
        onMouseLeave={() => {
          tickerHover.current = false;
        }}
      >
        <div className="ticker__track ticker__track--js" ref={tickerRef}>
          {Array.from({ length: TICKER_COPIES }).map((_, i) => (
            <span key={i} className="ticker__item" aria-hidden={i > 0}>
              {TICKER_PHRASE}
            </span>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head">
            <h2 className="h2">اختار القسم</h2>
            <Link className="sec__all" to="/shop">
              كل المنتجات
            </Link>
          </div>
          <div className="cats">
            {categories
              .filter((c) => c.id !== "all")
              .map((c) => (
                <Link key={c.id} to={`/shop?cat=${c.id}`} className="cat">
                  <span className="cat__media">
                    <img
                      src={catPhoto[c.id]}
                      alt=""
                      width="500"
                      height="625"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="cat__name">{c.name}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <div className="sec__head">
            <h2 className="h2">وصل حديثاً</h2>
            <Link className="sec__all" to="/shop">
              شوف الكل
            </Link>
          </div>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="stock">
            <div className="stock__text">
              <h2 className="h2">من مخزون المحل</h2>
              <p className="lede">
                كل قطعة في السايت موجودة عندنا في المحل. تقدر تشوفها على الطبيعة،
                ولو محتاج مقاس أو لون معين كلّمنا وهنظبطه معاك.
              </p>
              <Link className="btn btn--ghost" to="/contact">
                عنوان المحل
              </Link>
            </div>
            <div className="stock__pics">
              <img
                src="/img/store-wall-adidas-500.webp"
                alt="رفوف السنيكرز في المحل"
                width="500"
                height="625"
                loading="lazy"
              />
              <img
                src="/img/store-shelf-500.webp"
                alt="كابات وأحزمة على رف المحل"
                width="500"
                height="625"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--cta">
        <div className="wrap steps">
          <h2 className="h2">اطلب في دقيقة</h2>
          <ol className="steps__list">
            <li>
              <span className="steps__n">1</span>
              <span>اختار القطعة واللون والمقاس</span>
            </li>
            <li>
              <span className="steps__n">2</span>
              <span>ضيفها في السلة</span>
            </li>
            <li>
              <span className="steps__n">3</span>
              <span>ابعت الطلب على واتساب وهنأكده معاك</span>
            </li>
          </ol>
          <Link className="btn btn--light" to="/shop">
            ابدأ من هنا
          </Link>
        </div>
      </section>
    </>
  );
}
