import { Link } from "react-router-dom";
import { brand, money } from "../brand.js";
import { useCart } from "../cart.jsx";

export default function Cart() {
  const { lines, count, setQty, remove, clear } = useCart();
  const priced = brand.showPrices && lines.every((l) => l.product.price);
  const total = priced
    ? lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
    : null;

  if (!lines.length) {
    return (
      <div className="wrap page">
        <h1 className="h1">السلة فاضية</h1>
        <p className="lede">لسه مفيش حاجة في السلة. شوف اللي وصل حديثاً وابدأ من هناك.</p>
        <Link className="btn btn--accent" to="/shop">
          شوف المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <h1 className="h1">السلة</h1>
      <p className="count">{count} قطعة</p>

      <ul className="lines">
        {lines.map((l) => (
          <li key={`${l.slug}-${l.colour.id}-${l.size}`} className="line">
            <Link to={`/p/${l.slug}`} className="line__media">
              <img
                src={l.colour.photo.srcset.split(",")[0].trim().split(" ")[0]}
                alt=""
                width="500"
                height="625"
                loading="lazy"
              />
            </Link>

            <div className="line__body">
              <Link to={`/p/${l.slug}`} className="line__name">
                {l.product.name}
              </Link>
              <p className="line__meta">
                {l.colour.name}
                {l.size && l.size !== "-" ? ` · مقاس ${l.size}` : ""}
              </p>

              <p className="line__price">
                {priced ? money(l.product.price * l.qty) : "السعر عند الطلب"}
              </p>

              <div className="line__row">
                <div className="qty" role="group" aria-label={`كمية ${l.product.name}`}>
                  <button type="button" onClick={() => setQty(l.slug, l.colour.id, l.size, l.qty - 1)} aria-label="قلّل">
                    −
                  </button>
                  <span key={l.qty} className="qty__n" aria-live="polite">{l.qty}</span>
                  <button type="button" onClick={() => setQty(l.slug, l.colour.id, l.size, l.qty + 1)} aria-label="زوّد">
                    +
                  </button>
                </div>
                <button type="button" className="line__del" onClick={() => remove(l.slug, l.colour.id, l.size)}>
                  شيلها
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="sum">
        <div className="sum__row">
          <span>الإجمالي</span>
          <strong>{total !== null ? money(total) : "هنأكده معاك على واتساب"}</strong>
        </div>
        <Link className="btn btn--accent btn--block" to="/checkout">
          كمّل الطلب
        </Link>
        <button type="button" className="sum__clear" onClick={clear}>
          فضّي السلة
        </button>
      </div>
    </div>
  );
}
