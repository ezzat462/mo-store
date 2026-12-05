import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { brand, money, whatsappLink } from "../brand.js";
import { useCart } from "../cart.jsx";

export default function Checkout() {
  const { lines, count, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const priced = brand.showPrices && lines.every((l) => l.product.price);
  const total = priced ? lines.reduce((s, l) => s + l.product.price * l.qty, 0) : null;

  const message = useMemo(() => {
    const rows = lines
      .map(
        (l) =>
          `• ${l.product.name} — ${l.colour.name}${l.size && l.size !== "-" ? ` — مقاس ${l.size}` : ""} × ${l.qty}`
      )
      .join("\n");
    const moneyLine = total !== null ? `\nالإجمالي: ${money(total)}` : "";
    return `طلب جديد من موقع ${brand.name}\n\n${rows}${moneyLine}\n\nالاسم: ${form.name}\nالموبايل: ${form.phone}\nالعنوان: ${form.address}${form.note ? `\nملاحظات: ${form.note}` : ""}`;
  }, [lines, total, form]);

  if (!lines.length && !sent) {
    return (
      <div className="wrap page">
        <h1 className="h1">السلة فاضية</h1>
        <p className="lede">مفيش حاجة تتبعت. اختار قطعة الأول.</p>
        <Link className="btn btn--accent" to="/shop">
          شوف المنتجات
        </Link>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 3) err.name = "اكتب اسمك.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) err.phone = "اكتب رقم موبايل صح.";
    if (form.address.trim().length < 8) err.address = "اكتب العنوان بالتفصيل.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const link = whatsappLink(message);
    setSent(true);
    if (link) window.open(link, "_blank", "noopener");
  };

  if (sent) {
    return (
      <div className="wrap page">
        <h1 className="h1">الطلب جاهز</h1>
        <p className="lede">
          لو الواتساب مفتحش لوحده، دوس على الزر تحت. الطلب بيتبعت للمحل وهنأكده معاك.
        </p>
        <div className="msg">
          <pre>{message}</pre>
        </div>
        <a className="btn btn--accent btn--block" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          ابعت الطلب على واتساب
        </a>
        <button
          type="button"
          className="sum__clear"
          onClick={() => {
            clear();
            navigate("/shop");
          }}
        >
          ابدأ طلب جديد
        </button>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <h1 className="h1">كمّل الطلب</h1>
      <p className="count">{count} قطعة</p>

      <div className="co">
        <form className="co__form" onSubmit={submit} noValidate>
          <label className="field">
            <span>الاسم</span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <em className="hint hint--warn">{errors.name}</em>}
          </label>

          <label className="field">
            <span>الموبايل</span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              inputMode="tel"
              autoComplete="tel"
              placeholder="01xxxxxxxxx"
              dir="ltr"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <em className="hint hint--warn">{errors.phone}</em>}
          </label>

          <label className="field">
            <span>العنوان</span>
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows="3"
              autoComplete="street-address"
              aria-invalid={Boolean(errors.address)}
            />
            {errors.address && <em className="hint hint--warn">{errors.address}</em>}
          </label>

          <label className="field">
            <span>ملاحظات (اختياري)</span>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows="2"
            />
          </label>

          <button type="submit" className="btn btn--accent btn--block">
            ابعت الطلب على واتساب
          </button>
          <p className="hint">
            الطلب مش بيتم على السايت. هيتفتح واتساب المحل برسالة فيها طلبك، وهنأكده معاك.
          </p>
        </form>

        <aside className="co__sum">
          <h2 className="h3">طلبك</h2>
          <ul>
            {lines.map((l) => (
              <li key={`${l.slug}-${l.colour.id}-${l.size}`}>
                <span>
                  {l.product.name} — {l.colour.name}
                  {l.size && l.size !== "-" ? ` — ${l.size}` : ""} × {l.qty}
                </span>
                <span>{priced ? money(l.product.price * l.qty) : ""}</span>
              </li>
            ))}
          </ul>
          <div className="co__total">
            <span>الإجمالي</span>
            <strong>{total !== null ? money(total) : "عند التأكيد"}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}
