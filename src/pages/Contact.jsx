import { brand } from "../brand.js";

export default function Contact() {
  return (
    <div className="wrap page">
      <h1 className="h1">المحل والتواصل</h1>
      <p className="lede">
        تعال شوف القطع على الطبيعة، أو كلّمنا وهنبعتلك اللي محتاجه.
      </p>

      <div className="contact">
        <div className="contact__card">
          <h2 className="h3">العنوان</h2>
          <p className="contact__big">{brand.address}</p>
          <p className="muted ltr">{brand.addressLatin}</p>
          <a className="btn btn--ghost" href={brand.mapsUrl} target="_blank" rel="noreferrer">
            افتح الموقع على الخريطة
          </a>
        </div>

        <div className="contact__card">
          <h2 className="h3">كلّمنا</h2>
          <a className="contact__row" href={`tel:${brand.phone}`}>
            <span className="contact__k">موبايل</span>
            <span className="contact__v ltr">{brand.phone}</span>
          </a>
          <a
            className="contact__row"
            href={`https://wa.me/${brand.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact__k">واتساب</span>
            <span className="contact__v ltr">+{brand.whatsapp}</span>
          </a>
          <a className="contact__row" href={`mailto:${brand.email}`}>
            <span className="contact__k">إيميل</span>
            <span className="contact__v ltr">{brand.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
