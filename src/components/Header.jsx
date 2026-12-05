import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { brand } from "../brand.js";
import { categories } from "../catalog.js";
import { useCart } from "../cart.jsx";

const mainLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/shop", label: "المنتجات" },
  { to: "/contact", label: "المحل والتواصل" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={scrolled ? "hdr hdr--scrolled" : "hdr"}>
        <div className="hdr__in wrap">
          <Link to="/" className="hdr__logo" aria-label="MO — الصفحة الرئيسية">
            <img src="/img/logo.png" alt="MO" width="1135" height="575" />
          </Link>

          <nav className="hdr__nav" aria-label="القايمة">
            {mainLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className="hdr__link" end={l.to === "/"}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hdr__actions">
            <Link to="/cart" className="hdr__cart" aria-label={`السلة، ${count} قطعة`}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path
                  d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Zm3 0a3 3 0 1 1 6 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {count > 0 && <span className="hdr__badge">{count}</span>}
            </Link>

            <button
              type="button"
              className="hdr__menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(true)}
            >
              <span className="sr">القايمة</span>
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu"
        className={`menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <div className="menu__panel" role="dialog" aria-modal="true" aria-label="القايمة">
          <div className="menu__top">
            <img src="/img/logo.png" alt="MO" className="menu__logo" />
            <button type="button" className="menu__close" onClick={() => setOpen(false)}>
              <span className="sr">اقفل القايمة</span>
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="menu__nav" aria-label="أقسام المحل">
            {mainLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className="menu__link" end={l.to === "/"}>
                {l.label}
              </NavLink>
            ))}
            <span className="menu__sep" />
            {categories
              .filter((c) => c.id !== "all")
              .map((c) => (
                <Link key={c.id} to={`/shop?cat=${c.id}`} className="menu__link menu__link--sub">
                  {c.name}
                </Link>
              ))}
            <span className="menu__sep" />
            <Link to="/cart" className="menu__link">
              السلة {count > 0 ? `(${count})` : ""}
            </Link>
          </nav>

          <div className="menu__foot">
            <a className="btn btn--accent btn--block" href={`tel:${brand.phone}`}>
              كلّم المحل
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
