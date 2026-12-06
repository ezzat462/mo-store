import { Link } from "react-router-dom";
import { brand } from "../brand.js";
import { products, categories } from "../catalog.js";
import ProductCard from "../components/ProductCard.jsx";

const catPhoto = {
  hoodies: "/img/hoodie-pullover-olive-500.webp",
  sweats: "/img/crew-burgundy-500.webp",
  jackets: "/img/bomber-black-500.webp",
  sneakers: "/img/samba-pair-500.webp",
  accessories: "/img/store-shelf-500.webp",
};

export default function Home() {
  const featured = products.filter((p) => p.new).slice(0, 4);

  return (
    <>
      <section className="hero">
        <picture className="hero__media">
          <source srcSet={brand.hero.webp} type="image/webp" />
          <img
            src={brand.hero.jpg}
            alt={brand.hero.alt}
            width="720"
            height="1280"
            fetchPriority="high"
          />
        </picture>

        <div className="hero__copy">
          <p className="hero__eyebrow">محل MO · الجلاتمة</p>
          <h1 className="hero__h">ستايل مش محتاج كلام</h1>
          <p className="hero__sub">
            هوديز وسويت شيرت وجاكيتات وسنيكرز، كل قطعة اختارناها بإيد من مخزون المحل.
            اطلب في دقيقة على واتساب.
          </p>
          <div className="hero__cta">
            <Link className="btn btn--accent" to="/shop">
              تسوق الآن
            </Link>
            <Link className="btn btn--ghost" to="/contact">
              المحل فين
            </Link>
          </div>
        </div>
      </section>

      <div className="ticker" role="presentation">
        <div className="ticker__track" dir="ltr">
          <span>
            هوديز • سويت شيرت • جاكيتات • سنيكرز • إكسسوارات • اطلب على واتساب •
            محل MO — الجلاتمة •
          </span>
          <span aria-hidden="true">
            هوديز • سويت شيرت • جاكيتات • سنيكرز • إكسسوارات • اطلب على واتساب •
            محل MO — الجلاتمة •
          </span>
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
