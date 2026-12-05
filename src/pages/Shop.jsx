import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories } from "../catalog.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "all";
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim();
    return products.filter((p) => {
      const inCat = cat === "all" || p.cat === cat;
      const inQ =
        !needle ||
        p.name.includes(needle) ||
        p.line.includes(needle) ||
        p.colours.some((c) => c.name.includes(needle));
      return inCat && inQ;
    });
  }, [cat, q]);

  return (
    <div className="wrap page">
      <h1 className="h1">المنتجات</h1>
      <p className="lede">كل اللي عندنا في المحل، مقسّم بالأقسام. دوس على اللون تشوفه.</p>

      <div className="filters">
        <div className="chips" role="group" aria-label="الأقسام">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip ${cat === c.id ? "is-on" : ""}`}
              aria-pressed={cat === c.id}
              onClick={() => {
                if (c.id === "all") setParams({});
                else setParams({ cat: c.id });
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="search">
          <label className="sr" htmlFor="q">
            دوّر على حاجة
          </label>
          <input
            id="q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="دوّر على هودي، جاكيت، سنيكرز…"
          />
        </div>
      </div>

      <p className="count">{list.length} قطعة</p>

      {list.length ? (
        <div className="grid">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <p className="empty">مفيش حاجة بالاسم ده. جرّب كلمة تانية أو شوف كل الأقسام.</p>
      )}
    </div>
  );
}
