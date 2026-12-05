import { Link } from "react-router-dom";
import { brand } from "../brand.js";
import { categories } from "../catalog.js";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__top">
          <div className="ftr__brand">
            <img src="/img/logo.png" alt="MO" className="ftr__logo" />
            <p className="ftr__tag">{brand.taglineAr}</p>
            <p className="ftr__en ltr">{brand.taglineEn}</p>
          </div>

          <div className="ftr__col">
            <h2 className="ftr__h">المنتجات</h2>
            {categories
              .filter((c) => c.id !== "all")
              .map((c) => (
                <Link key={c.id} to={`/shop?cat=${c.id}`} className="ftr__link">
                  {c.name}
                </Link>
              ))}
          </div>

          <div className="ftr__col">
            <h2 className="ftr__h">المحل</h2>
            <p className="ftr__text">{brand.address}</p>
            <a className="ftr__link" href={brand.mapsUrl} target="_blank" rel="noreferrer">
              الموقع على الخريطة
            </a>
            <a className="ftr__link ltr" href={`tel:${brand.phone}`}>
              {brand.phone}
            </a>
            <a className="ftr__link ltr" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>
          </div>
        </div>

        <div className="ftr__bottom">
          <span>© {new Date().getFullYear()} MO</span>
          <Link to="/contact" className="ftr__link">
            تواصل معانا
          </Link>
        </div>
      </div>
    </footer>
  );
}
